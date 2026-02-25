import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, adminProcedure, router } from "./_core/trpc";
import {
  getAllServices, getServiceById, createService, updateService, deleteService,
  getAllAppointments, getAppointmentsForClient, getUpcomingAppointments, getAppointmentById,
  createAppointment, updateAppointment, cancelAppointment, getAppointmentsNeedingReminder, markReminderSent,
  getSetting, setSetting, getAllSettings,
  getAllClients, updateUserProfile,
} from "./db";
import { storagePut } from "./storage";
import { nanoid } from "nanoid";
import nodemailer from "nodemailer";

// ==================== EMAIL HELPER ====================

async function sendEmail(to: string, subject: string, html: string) {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.warn("[Email] SMTP not configured, skipping email to:", to);
    return false;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"Carla Jans Pedicure" <${user}>`,
      to,
      subject,
      html,
    });
    return true;
  } catch (err) {
    console.error("[Email] Failed to send:", err);
    return false;
  }
}

// ==================== ROUTERS ====================

const servicesRouter = router({
  // Public: anyone can view active services
  list: publicProcedure.query(() => getAllServices(true)),

  // Admin: view all (including inactive)
  listAll: adminProcedure.query(() => getAllServices(false)),

  get: publicProcedure.input(z.object({ id: z.number() })).query(({ input }) =>
    getServiceById(input.id)
  ),

  create: adminProcedure
    .input(z.object({
      name: z.string().min(1),
      description: z.string().optional(),
      price: z.string().min(1),
      imageUrl: z.string().optional(),
      sortOrder: z.number().default(0),
      isActive: z.boolean().default(true),
    }))
    .mutation(async ({ input }) => {
      const id = await createService(input);
      return { id };
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      description: z.string().optional(),
      price: z.string().optional(),
      imageUrl: z.string().optional(),
      sortOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await updateService(id, data);
      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteService(input.id);
      return { success: true };
    }),

  uploadImage: adminProcedure
    .input(z.object({
      base64: z.string(),
      mimeType: z.string(),
      serviceId: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const ext = input.mimeType.split("/")[1] ?? "jpg";
      const key = `services/${nanoid()}.${ext}`;
      const buffer = Buffer.from(input.base64, "base64");
      const { url } = await storagePut(key, buffer, input.mimeType);
      return { url };
    }),
});

const appointmentsRouter = router({
  // Client: own appointments
  myAppointments: protectedProcedure.query(({ ctx }) =>
    getAppointmentsForClient(ctx.user.id)
  ),

  // Admin: all appointments
  all: adminProcedure.query(() => getAllAppointments()),

  upcoming: adminProcedure.query(() => getUpcomingAppointments()),

  clients: adminProcedure.query(() => getAllClients()),

  create: adminProcedure
    .input(z.object({
      clientId: z.number(),
      serviceId: z.number().optional(),
      date: z.date(),
      endTime: z.date().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const id = await createAppointment({ ...input, status: "scheduled", reminderSent: false });

      // Send confirmation email to client
      const clients = await getAllClients();
      const client = clients.find(c => c.id === input.clientId);
      if (client?.email) {
        const dateStr = input.date.toLocaleDateString("nl-NL", {
          weekday: "long", year: "numeric", month: "long", day: "numeric"
        });
        const timeStr = input.date.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
        await sendEmail(
          client.email,
          "Bevestiging afspraak – Carla Jans Pedicure",
          `<p>Beste ${client.name ?? "klant"},</p>
          <p>Uw afspraak bij Carla Jans Medisch Pedicure is bevestigd:</p>
          <p><strong>Datum:</strong> ${dateStr}<br>
          <strong>Tijd:</strong> ${timeStr}</p>
          <p>Adres: Velserbroek (adres ontvangt u na bevestiging)</p>
          <p>Met vriendelijke groet,<br>Carla Jans<br>Medisch Pedicure Velserbroek<br>Tel: 023-5381991</p>`
        );
      }

      return { id };
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      date: z.date().optional(),
      endTime: z.date().optional(),
      notes: z.string().optional(),
      status: z.enum(["scheduled", "completed", "cancelled"]).optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await updateAppointment(id, data);
      return { success: true };
    }),

  // Client cancel (only if setting allows it and >24h before)
  cancel: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const allowCancellation = await getSetting("allow_client_cancellation");
      if (allowCancellation !== "true") {
        throw new Error("Annuleren is momenteel niet mogelijk. Neem contact op met Carla.");
      }

      const appt = await getAppointmentById(input.id);
      if (!appt) throw new Error("Afspraak niet gevonden");
      if (appt.clientId !== ctx.user.id) throw new Error("Geen toegang");
      if (appt.status !== "scheduled") throw new Error("Afspraak kan niet meer worden geannuleerd");

      const hoursUntil = (appt.date.getTime() - Date.now()) / (1000 * 60 * 60);
      if (hoursUntil < 24) throw new Error("Annuleren is alleen mogelijk tot 24 uur voor de afspraak");

      await cancelAppointment(input.id, "client");

      // Notify Carla
      await sendEmail(
        "info@carlajans.nl",
        "Afspraak geannuleerd door klant",
        `<p>Klant ${ctx.user.name ?? ctx.user.email} heeft de afspraak van ${appt.date.toLocaleDateString("nl-NL")} geannuleerd.</p>`
      );

      return { success: true };
    }),

  // Admin cancel
  adminCancel: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const appt = await getAppointmentById(input.id);
      if (!appt) throw new Error("Afspraak niet gevonden");
      await cancelAppointment(input.id, "admin");

      // Notify client
      const clients = await getAllClients();
      const client = clients.find(c => c.id === appt.clientId);
      if (client?.email) {
        await sendEmail(
          client.email,
          "Uw afspraak is geannuleerd – Carla Jans Pedicure",
          `<p>Beste ${client.name ?? "klant"},</p>
          <p>Helaas moet uw afspraak van ${appt.date.toLocaleDateString("nl-NL")} worden geannuleerd.</p>
          <p>Neem contact op om een nieuwe afspraak te maken:<br>Tel: 023-5381991</p>
          <p>Met vriendelijke groet,<br>Carla Jans</p>`
        );
      }

      return { success: true };
    }),

  // Send reminders (called by cron/manual trigger)
  sendReminders: adminProcedure.mutation(async () => {
    const upcoming = await getAppointmentsNeedingReminder();
    let sent = 0;

    for (const appt of upcoming) {
      const clients = await getAllClients();
      const client = clients.find(c => c.id === appt.clientId);
      if (client?.email) {
        const dateStr = appt.date.toLocaleDateString("nl-NL", {
          weekday: "long", year: "numeric", month: "long", day: "numeric"
        });
        const timeStr = appt.date.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
        const ok = await sendEmail(
          client.email,
          "Herinnering: morgen afspraak bij Carla Jans Pedicure",
          `<p>Beste ${client.name ?? "klant"},</p>
          <p>Dit is een herinnering voor uw afspraak <strong>morgen</strong>:</p>
          <p><strong>Datum:</strong> ${dateStr}<br>
          <strong>Tijd:</strong> ${timeStr}</p>
          <p>Tot morgen!<br>Carla Jans<br>Tel: 023-5381991</p>`
        );
        if (ok) {
          await markReminderSent(appt.id);
          sent++;
        }
      }
    }

    return { sent };
  }),
});

const settingsRouter = router({
  // Public: read specific settings (e.g. banner visibility)
  get: publicProcedure
    .input(z.object({ key: z.string() }))
    .query(({ input }) => getSetting(input.key)),

  getAll: adminProcedure.query(() => getAllSettings()),

  set: adminProcedure
    .input(z.object({ key: z.string(), value: z.string() }))
    .mutation(async ({ input }) => {
      await setSetting(input.key, input.value);
      return { success: true };
    }),
});

const profileRouter = router({
  update: protectedProcedure
    .input(z.object({
      name: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      await updateUserProfile(ctx.user.id, input);
      return { success: true };
    }),
});

// Contact form (public, sends email)
const contactRouter = router({
  send: publicProcedure
    .input(z.object({
      name: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      message: z.string().min(10),
    }))
    .mutation(async ({ input }) => {
      await sendEmail(
        "info@carlajans.nl",
        `Contactformulier: bericht van ${input.name}`,
        `<p><strong>Naam:</strong> ${input.name}</p>
        <p><strong>E-mail:</strong> ${input.email}</p>
        <p><strong>Telefoon:</strong> ${input.phone ?? "-"}</p>
        <p><strong>Bericht:</strong></p>
        <p>${input.message.replace(/\n/g, "<br>")}</p>`
      );
      return { success: true };
    }),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  services: servicesRouter,
  appointments: appointmentsRouter,
  settings: settingsRouter,
  profile: profileRouter,
  contact: contactRouter,
});

export type AppRouter = typeof appRouter;
