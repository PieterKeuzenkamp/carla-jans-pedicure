/**
 * Klantenpaneel – Mijn Afspraken
 * Klanten kunnen hun afspraken inzien en (indien toegestaan) annuleren
 */

import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";
import { Calendar, ChevronLeft, LogOut, X, Clock, Phone } from "lucide-react";
import { useLocation } from "wouter";

type Appointment = {
  id: number;
  clientId: number;
  serviceId: number | null;
  date: Date;
  endTime: Date | null;
  notes: string | null;
  status: "scheduled" | "completed" | "cancelled";
  reminderSent: boolean;
};

function formatDate(d: Date) {
  return new Date(d).toLocaleDateString("nl-NL", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}
function formatTime(d: Date) {
  return new Date(d).toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
}

function statusBadge(status: string) {
  if (status === "scheduled") return <Badge className="bg-blue-100 text-blue-800 border-0">Gepland</Badge>;
  if (status === "completed") return <Badge className="bg-green-100 text-green-800 border-0">Afgerond</Badge>;
  return <Badge className="bg-red-100 text-red-800 border-0">Geannuleerd</Badge>;
}

export default function MijnAfspraken() {
  const { user, loading, logout } = useAuth();
  const [, navigate] = useLocation();
  const utils = trpc.useUtils();

  const { data: appointments = [], isLoading: apptLoading } = trpc.appointments.myAppointments.useQuery(
    undefined,
    { enabled: !!user }
  );

  const { data: services = [] } = trpc.services.list.useQuery();

  const { data: allowCancellation } = trpc.settings.get.useQuery(
    { key: "allow_client_cancellation" },
    { enabled: !!user }
  );

  const cancelMut = trpc.appointments.cancel.useMutation({
    onSuccess: () => {
      utils.appointments.myAppointments.invalidate();
      toast.success("Afspraak geannuleerd");
    },
    onError: (e) => toast.error(e.message),
  });

  const getServiceName = (id: number | null) => {
    if (!id) return null;
    return services.find((s: { id: number; name: string }) => s.id === id)?.name ?? null;
  };

  const canCancel = (appt: Appointment) => {
    if (allowCancellation !== "true") return false;
    if (appt.status !== "scheduled") return false;
    const hoursUntil = (new Date(appt.date).getTime() - Date.now()) / (1000 * 60 * 60);
    return hoursUntil >= 24;
  };

  // Not logged in
  if (!loading && !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-sm w-full text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground mb-2">Mijn Afspraken</h1>
          <p className="text-muted-foreground mb-6">
            Log in om uw afspraken bij Carla Jans Pedicure in te zien.
          </p>
          <Button
            className="w-full"
            onClick={() => window.location.href = getLoginUrl()}
          >
            Inloggen
          </Button>
          <Button variant="ghost" className="w-full mt-2" onClick={() => navigate("/")}>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Terug naar website
          </Button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  const upcoming = (appointments as Appointment[]).filter(a =>
    a.status === "scheduled" && new Date(a.date) >= new Date()
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const past = (appointments as Appointment[]).filter(a =>
    a.status !== "scheduled" || new Date(a.date) < new Date()
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-1">
              <ChevronLeft className="h-4 w-4" />
              Website
            </Button>
            <span className="text-muted-foreground">|</span>
            <span className="font-semibold">Mijn Afspraken</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:block">{user?.name}</span>
            <Button variant="ghost" size="sm" onClick={logout} className="gap-1">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Welcome */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/30 rounded-2xl p-5">
          <h1 className="text-xl font-display font-semibold text-foreground">
            Welkom, {user?.name?.split(" ")[0] ?? "klant"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Hier ziet u uw afspraken bij Carla Jans Medisch Pedicure.
          </p>
        </div>

        {/* Upcoming appointments */}
        <section>
          <h2 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            Aankomende afspraken ({upcoming.length})
          </h2>

          {apptLoading ? (
            <div className="text-center py-8 text-muted-foreground">Laden...</div>
          ) : upcoming.length === 0 ? (
            <div className="bg-white rounded-2xl border border-border p-6 text-center">
              <Calendar className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">U heeft geen aankomende afspraken.</p>
              <p className="text-sm text-muted-foreground mt-1">
                Bel Carla om een afspraak te maken: <strong>023-5381991</strong>
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map(appt => (
                <div key={appt.id} className="bg-white rounded-2xl border border-border p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-primary leading-none">
                          {new Date(appt.date).toLocaleDateString("nl-NL", { day: "numeric" })}
                        </span>
                        <span className="text-xs text-primary/70 leading-none">
                          {new Date(appt.date).toLocaleDateString("nl-NL", { month: "short" })}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-foreground">
                          {getServiceName(appt.serviceId) ?? "Pedicure behandeling"}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(appt.date)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatTime(appt.date)}
                        </div>
                        {appt.notes && (
                          <div className="text-xs text-muted-foreground mt-1 italic">{appt.notes}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {statusBadge(appt.status)}
                      {canCancel(appt) && (
                        <Button
                          size="sm" variant="outline"
                          className="text-red-600 border-red-200 hover:bg-red-50 gap-1 text-xs"
                          onClick={() => {
                            if (confirm("Weet u zeker dat u deze afspraak wilt annuleren?")) {
                              cancelMut.mutate({ id: appt.id });
                            }
                          }}
                          disabled={cancelMut.isPending}
                        >
                          <X className="h-3 w-3" />
                          Annuleren
                        </Button>
                      )}
                      {appt.status === "scheduled" && !canCancel(appt) && allowCancellation === "true" && (
                        <span className="text-xs text-muted-foreground">Annuleren niet meer mogelijk</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Past appointments */}
        {past.length > 0 && (
          <section>
            <h2 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              Eerdere afspraken ({past.length})
            </h2>
            <div className="space-y-2">
              {past.slice(0, 5).map(appt => (
                <div key={appt.id} className="bg-white rounded-xl border border-border p-3 flex items-center justify-between opacity-70">
                  <div>
                    <div className="text-sm font-medium">
                      {getServiceName(appt.serviceId) ?? "Pedicure behandeling"}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatDate(appt.date)} om {formatTime(appt.date)}
                    </div>
                  </div>
                  {statusBadge(appt.status)}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact card */}
        <div className="bg-white rounded-2xl border border-border p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Phone className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="font-medium text-sm">Afspraak maken of wijzigen?</div>
            <div className="text-sm text-muted-foreground">Bel Carla: <a href="tel:0235381991" className="text-primary font-medium">023-5381991</a></div>
          </div>
        </div>
      </main>
    </div>
  );
}
