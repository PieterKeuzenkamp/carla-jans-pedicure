/**
 * Tests voor de Carla Jans tRPC routes
 * Test: services.list, settings.get, contact.send (mock)
 */
import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock database helpers to avoid real DB calls in tests
vi.mock("./db", () => ({
  getAllServices: vi.fn().mockResolvedValue([
    { id: 1, name: "Medische Pedicure", description: "Basis behandeling", price: "€ 35,00", imageUrl: null, sortOrder: 0, isActive: true, createdAt: new Date(), updatedAt: new Date() }
  ]),
  getServiceById: vi.fn().mockResolvedValue(null),
  createService: vi.fn().mockResolvedValue(1),
  updateService: vi.fn().mockResolvedValue(undefined),
  deleteService: vi.fn().mockResolvedValue(undefined),
  getAllAppointments: vi.fn().mockResolvedValue([]),
  getAppointmentsForClient: vi.fn().mockResolvedValue([]),
  getUpcomingAppointments: vi.fn().mockResolvedValue([]),
  getAppointmentById: vi.fn().mockResolvedValue(null),
  createAppointment: vi.fn().mockResolvedValue(1),
  updateAppointment: vi.fn().mockResolvedValue(undefined),
  cancelAppointment: vi.fn().mockResolvedValue(undefined),
  getAppointmentsNeedingReminder: vi.fn().mockResolvedValue([]),
  markReminderSent: vi.fn().mockResolvedValue(undefined),
  getSetting: vi.fn().mockResolvedValue(null),
  setSetting: vi.fn().mockResolvedValue(undefined),
  getAllSettings: vi.fn().mockResolvedValue([]),
  getAllClients: vi.fn().mockResolvedValue([]),
  updateUserProfile: vi.fn().mockResolvedValue(undefined),
  upsertUser: vi.fn().mockResolvedValue(undefined),
  getUserByOpenId: vi.fn().mockResolvedValue(null),
}));

// Mock nodemailer to avoid real SMTP calls
vi.mock("nodemailer", () => ({
  default: {
    createTransport: vi.fn().mockReturnValue({
      sendMail: vi.fn().mockResolvedValue({ messageId: "test-id" }),
    }),
  },
}));

// Mock storage
vi.mock("./storage", () => ({
  storagePut: vi.fn().mockResolvedValue({ key: "test-key", url: "https://example.com/test.jpg" }),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

function createAdminContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "admin-open-id",
      email: "info@carlajans.nl",
      name: "Carla Jans",
      loginMethod: "google",
      role: "admin",
      phone: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

describe("services router", () => {
  it("list returns active services for public users", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.services.list();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0]).toHaveProperty("name");
    expect(result[0]).toHaveProperty("price");
  });
});

describe("settings router", () => {
  it("get returns null for non-existent setting", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.settings.get({ key: "accepting_new_clients" });
    expect(result).toBeNull();
  });

  it("set requires admin role", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.settings.set({ key: "test", value: "true" })
    ).rejects.toThrow();
  });

  it("admin can set a setting", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    const result = await caller.settings.set({ key: "accepting_new_clients", value: "true" });
    expect(result).toEqual({ success: true });
  });
});

describe("contact router", () => {
  it("send accepts valid contact form data", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.contact.send({
      name: "Test Klant",
      email: "test@example.com",
      phone: "06-12345678",
      message: "Dit is een testbericht voor de contactpagina.",
    });
    expect(result).toEqual({ success: true });
  });

  it("send rejects invalid email", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.contact.send({
        name: "Test",
        email: "geen-geldig-email",
        message: "Dit is een testbericht.",
      })
    ).rejects.toThrow();
  });

  it("send rejects too short message", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.contact.send({
        name: "Test",
        email: "test@example.com",
        message: "Kort",
      })
    ).rejects.toThrow();
  });
});

describe("auth router", () => {
  it("me returns null for unauthenticated users", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.auth.me();
    expect(result).toBeNull();
  });

  it("me returns user for authenticated users", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    const result = await caller.auth.me();
    expect(result).not.toBeNull();
    expect(result?.role).toBe("admin");
  });
});
