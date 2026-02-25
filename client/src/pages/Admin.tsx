/**
 * Admin Paneel – Carla Jans Pedicure
 * Alleen toegankelijk voor gebruikers met rol "admin"
 * Tabs: Afspraken | Diensten | Instellingen | Klanten
 */

import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import {
  Calendar, Plus, Pencil, Trash2, X, CheckCircle, Clock,
  Users, Settings, Scissors, LogOut, ChevronLeft, RefreshCw, Mail
} from "lucide-react";
import { useLocation } from "wouter";

// ==================== TYPES ====================
type Service = {
  id: number; name: string; description: string | null;
  price: string; imageUrl: string | null; sortOrder: number; isActive: boolean;
};
type Appointment = {
  id: number; clientId: number; serviceId: number | null;
  date: Date; endTime: Date | null; notes: string | null;
  status: "scheduled" | "completed" | "cancelled"; reminderSent: boolean;
};
type Client = {
  id: number; name: string | null; email: string | null; phone: string | null;
};
type Setting = { id: number; key: string; value: string };

// ==================== HELPERS ====================
function formatDate(d: Date) {
  return new Date(d).toLocaleDateString("nl-NL", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });
}
function formatTime(d: Date) {
  return new Date(d).toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
}

// ==================== SERVICE FORM ====================
function ServiceForm({ service, onSave, onClose }: {
  service?: Service; onSave: () => void; onClose: () => void;
}) {
  const utils = trpc.useUtils();
  const [form, setForm] = useState({
    name: service?.name ?? "",
    description: service?.description ?? "",
    price: service?.price ?? "",
    imageUrl: service?.imageUrl ?? "",
    sortOrder: service?.sortOrder ?? 0,
    isActive: service?.isActive ?? true,
  });
  const [uploading, setUploading] = useState(false);

  const createMut = trpc.services.create.useMutation({
    onSuccess: () => { utils.services.listAll.invalidate(); onSave(); toast.success("Dienst aangemaakt"); },
    onError: (e) => toast.error(e.message),
  });
  const updateMut = trpc.services.update.useMutation({
    onSuccess: () => { utils.services.listAll.invalidate(); onSave(); toast.success("Dienst bijgewerkt"); },
    onError: (e) => toast.error(e.message),
  });
  const uploadMut = trpc.services.uploadImage.useMutation({
    onSuccess: (data) => { setForm(f => ({ ...f, imageUrl: data.url })); setUploading(false); },
    onError: (e) => { toast.error("Upload mislukt: " + e.message); setUploading(false); },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(",")[1];
      uploadMut.mutate({ base64, mimeType: file.type, serviceId: service?.id });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (service) {
      updateMut.mutate({ id: service.id, ...form });
    } else {
      createMut.mutate(form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="svc-name">Naam</Label>
        <Input id="svc-name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
      </div>
      <div>
        <Label htmlFor="svc-desc">Beschrijving</Label>
        <Textarea id="svc-desc" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} />
      </div>
      <div>
        <Label htmlFor="svc-price">Prijs (bijv. "€ 35,00")</Label>
        <Input id="svc-price" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} required />
      </div>
      <div>
        <Label htmlFor="svc-order">Volgorde</Label>
        <Input id="svc-order" type="number" value={form.sortOrder} onChange={e => setForm(f => ({ ...f, sortOrder: parseInt(e.target.value) }))} />
      </div>
      <div>
        <Label htmlFor="svc-img">Afbeelding uploaden</Label>
        <Input id="svc-img" type="file" accept="image/*" onChange={handleImageChange} disabled={uploading} />
        {uploading && <p className="text-sm text-muted-foreground mt-1">Uploaden...</p>}
        {form.imageUrl && <img src={form.imageUrl} alt="preview" className="mt-2 h-24 w-auto rounded-lg object-cover" />}
      </div>
      <div className="flex items-center gap-2">
        <Switch id="svc-active" checked={form.isActive} onCheckedChange={v => setForm(f => ({ ...f, isActive: v }))} />
        <Label htmlFor="svc-active">Actief (zichtbaar op website)</Label>
      </div>
      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={createMut.isPending || updateMut.isPending || uploading}>
          {service ? "Opslaan" : "Aanmaken"}
        </Button>
        <Button type="button" variant="outline" onClick={onClose}>Annuleren</Button>
      </div>
    </form>
  );
}

// ==================== APPOINTMENT FORM ====================
function AppointmentForm({ onSave, onClose, clients, services }: {
  onSave: () => void; onClose: () => void;
  clients: Client[]; services: Service[];
}) {
  const utils = trpc.useUtils();
  const [form, setForm] = useState({
    clientId: "",
    serviceId: "",
    date: "",
    time: "",
    notes: "",
  });

  const createMut = trpc.appointments.create.useMutation({
    onSuccess: () => { utils.appointments.all.invalidate(); onSave(); toast.success("Afspraak ingepland"); },
    onError: (e) => toast.error(e.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.clientId || !form.date || !form.time) {
      toast.error("Vul alle verplichte velden in");
      return;
    }
    const dateObj = new Date(`${form.date}T${form.time}`);
    createMut.mutate({
      clientId: parseInt(form.clientId),
      serviceId: form.serviceId ? parseInt(form.serviceId) : undefined,
      date: dateObj,
      notes: form.notes || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="appt-client">Klant *</Label>
        <select
          id="appt-client"
          value={form.clientId}
          onChange={e => setForm(f => ({ ...f, clientId: e.target.value }))}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          required
        >
          <option value="">Selecteer klant...</option>
          {clients.map(c => (
            <option key={c.id} value={c.id}>{c.name ?? c.email ?? `Klant #${c.id}`}</option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="appt-service">Behandeling</Label>
        <select
          id="appt-service"
          value={form.serviceId}
          onChange={e => setForm(f => ({ ...f, serviceId: e.target.value }))}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="">Geen specifieke behandeling</option>
          {services.map(s => (
            <option key={s.id} value={s.id}>{s.name} – {s.price}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="appt-date">Datum *</Label>
          <Input id="appt-date" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required />
        </div>
        <div>
          <Label htmlFor="appt-time">Tijd *</Label>
          <Input id="appt-time" type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} required />
        </div>
      </div>
      <div>
        <Label htmlFor="appt-notes">Notities</Label>
        <Textarea id="appt-notes" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} rows={2} placeholder="Bijzonderheden, aandachtspunten..." />
      </div>
      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={createMut.isPending}>Inplannen</Button>
        <Button type="button" variant="outline" onClick={onClose}>Annuleren</Button>
      </div>
    </form>
  );
}

// ==================== MAIN ADMIN PAGE ====================
export default function Admin() {
  const { user, loading, logout } = useAuth();
  const [, navigate] = useLocation();
  const [serviceDialog, setServiceDialog] = useState(false);
  const [editService, setEditService] = useState<Service | undefined>();
  const [apptDialog, setApptDialog] = useState(false);

  // Redirect if not admin
  useEffect(() => {
    if (!loading && user && user.role !== "admin") navigate("/");
    if (!loading && !user) navigate("/");
  }, [user, loading, navigate]);

  const utils = trpc.useUtils();

  // Data queries
  const { data: allServices = [] } = trpc.services.listAll.useQuery();
  const { data: allAppointments = [], isLoading: apptLoading } = trpc.appointments.all.useQuery();
  const { data: clients = [] } = trpc.appointments.clients.useQuery();
  const { data: allSettings = [] } = trpc.settings.getAll.useQuery();

  // Mutations
  const deleteSvcMut = trpc.services.delete.useMutation({
    onSuccess: () => { utils.services.listAll.invalidate(); toast.success("Dienst verwijderd"); },
    onError: (e) => toast.error(e.message),
  });
  const adminCancelMut = trpc.appointments.adminCancel.useMutation({
    onSuccess: () => { utils.appointments.all.invalidate(); toast.success("Afspraak geannuleerd"); },
    onError: (e) => toast.error(e.message),
  });
  const completeMut = trpc.appointments.update.useMutation({
    onSuccess: () => { utils.appointments.all.invalidate(); toast.success("Afspraak afgerond"); },
    onError: (e) => toast.error(e.message),
  });
  const setSettingMut = trpc.settings.set.useMutation({
    onSuccess: () => { utils.settings.getAll.invalidate(); toast.success("Instelling opgeslagen"); },
    onError: (e) => toast.error(e.message),
  });
  const sendRemindersMut = trpc.appointments.sendReminders.useMutation({
    onSuccess: (d) => toast.success(`${d.sent} herinnering(en) verstuurd`),
    onError: (e) => toast.error(e.message),
  });

  const getSettingValue = (key: string, defaultVal = "") =>
    allSettings.find((s: Setting) => s.key === key)?.value ?? defaultVal;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user || user.role !== "admin") return null;

  const upcoming = allAppointments.filter((a: Appointment) =>
    a.status === "scheduled" && new Date(a.date) >= new Date()
  ).sort((a: Appointment, b: Appointment) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const past = allAppointments.filter((a: Appointment) =>
    a.status !== "scheduled" || new Date(a.date) < new Date()
  ).sort((a: Appointment, b: Appointment) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getClientName = (id: number) => {
    const c = clients.find((c: Client) => c.id === id);
    return c?.name ?? c?.email ?? `Klant #${id}`;
  };

  const getServiceName = (id: number | null) => {
    if (!id) return "–";
    return allServices.find((s: Service) => s.id === id)?.name ?? "–";
  };

  const statusBadge = (status: string) => {
    if (status === "scheduled") return <Badge className="bg-blue-100 text-blue-800">Gepland</Badge>;
    if (status === "completed") return <Badge className="bg-green-100 text-green-800">Afgerond</Badge>;
    return <Badge className="bg-red-100 text-red-800">Geannuleerd</Badge>;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-1">
              <ChevronLeft className="h-4 w-4" />
              Website
            </Button>
            <span className="text-muted-foreground">|</span>
            <span className="font-semibold text-foreground">Admin Paneel</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:block">{user.name}</span>
            <Button variant="ghost" size="sm" onClick={logout} className="gap-1">
              <LogOut className="h-4 w-4" />
              Uitloggen
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Aankomende afspraken", value: upcoming.length, icon: Calendar, color: "text-blue-600" },
            { label: "Actieve diensten", value: allServices.filter((s: Service) => s.isActive).length, icon: Scissors, color: "text-primary" },
            { label: "Klanten", value: clients.length, icon: Users, color: "text-forest" },
            { label: "Totaal afspraken", value: allAppointments.length, icon: CheckCircle, color: "text-green-600" },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-border p-4">
              <stat.icon className={`h-5 w-5 ${stat.color} mb-2`} />
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <Tabs defaultValue="appointments">
          <TabsList className="mb-4">
            <TabsTrigger value="appointments" className="gap-1">
              <Calendar className="h-4 w-4" />Afspraken
            </TabsTrigger>
            <TabsTrigger value="services" className="gap-1">
              <Scissors className="h-4 w-4" />Diensten
            </TabsTrigger>
            <TabsTrigger value="clients" className="gap-1">
              <Users className="h-4 w-4" />Klanten
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1">
              <Settings className="h-4 w-4" />Instellingen
            </TabsTrigger>
          </TabsList>

          {/* ===== AFSPRAKEN TAB ===== */}
          <TabsContent value="appointments" className="space-y-4">
            <div className="flex flex-wrap gap-2 justify-between items-center">
              <h2 className="text-lg font-semibold">Afspraken</h2>
              <div className="flex gap-2">
                <Button
                  variant="outline" size="sm"
                  onClick={() => sendRemindersMut.mutate()}
                  disabled={sendRemindersMut.isPending}
                  className="gap-1"
                >
                  <Mail className="h-4 w-4" />
                  Herinneringen sturen
                </Button>
                <Dialog open={apptDialog} onOpenChange={setApptDialog}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-1">
                      <Plus className="h-4 w-4" />Nieuwe afspraak
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Nieuwe afspraak inplannen</DialogTitle>
                    </DialogHeader>
                    <AppointmentForm
                      onSave={() => setApptDialog(false)}
                      onClose={() => setApptDialog(false)}
                      clients={clients}
                      services={allServices.filter((s: Service) => s.isActive)}
                    />
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Upcoming */}
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Aankomend ({upcoming.length})</h3>
              {apptLoading ? (
                <div className="text-center py-8 text-muted-foreground">Laden...</div>
              ) : upcoming.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground bg-white rounded-xl border border-border">
                  Geen aankomende afspraken
                </div>
              ) : (
                <div className="space-y-2">
                  {upcoming.map((appt: Appointment) => (
                    <div key={appt.id} className="bg-white rounded-xl border border-border p-4 flex flex-wrap gap-3 items-start justify-between">
                      <div>
                        <div className="font-medium text-foreground">{getClientName(appt.clientId)}</div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(appt.date)} om {formatTime(appt.date)}
                        </div>
                        {appt.serviceId && (
                          <div className="text-sm text-muted-foreground">{getServiceName(appt.serviceId)}</div>
                        )}
                        {appt.notes && <div className="text-xs text-muted-foreground mt-1 italic">{appt.notes}</div>}
                        {appt.reminderSent && <Badge variant="outline" className="text-xs mt-1">Herinnering verstuurd</Badge>}
                      </div>
                      <div className="flex gap-2 items-center">
                        {statusBadge(appt.status)}
                        <Button
                          size="sm" variant="outline"
                          onClick={() => completeMut.mutate({ id: appt.id, status: "completed" })}
                          disabled={completeMut.isPending}
                          title="Markeer als afgerond"
                        >
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </Button>
                        <Button
                          size="sm" variant="outline"
                          onClick={() => { if (confirm("Afspraak annuleren?")) adminCancelMut.mutate({ id: appt.id }); }}
                          disabled={adminCancelMut.isPending}
                          title="Annuleer afspraak"
                        >
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Past */}
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Geschiedenis ({past.length})</h3>
              <div className="space-y-2">
                {past.slice(0, 10).map((appt: Appointment) => (
                  <div key={appt.id} className="bg-white rounded-xl border border-border p-3 flex flex-wrap gap-3 items-start justify-between opacity-70">
                    <div>
                      <div className="font-medium text-sm">{getClientName(appt.clientId)}</div>
                      <div className="text-xs text-muted-foreground">{formatDate(appt.date)} om {formatTime(appt.date)}</div>
                    </div>
                    {statusBadge(appt.status)}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* ===== DIENSTEN TAB ===== */}
          <TabsContent value="services" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Diensten & Prijzen</h2>
              <Dialog open={serviceDialog} onOpenChange={(o) => { setServiceDialog(o); if (!o) setEditService(undefined); }}>
                <DialogTrigger asChild>
                  <Button size="sm" className="gap-1">
                    <Plus className="h-4 w-4" />Nieuwe dienst
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editService ? "Dienst bewerken" : "Nieuwe dienst"}</DialogTitle>
                  </DialogHeader>
                  <ServiceForm
                    service={editService}
                    onSave={() => { setServiceDialog(false); setEditService(undefined); }}
                    onClose={() => { setServiceDialog(false); setEditService(undefined); }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {allServices.map((svc: Service) => (
                <div key={svc.id} className={`bg-white rounded-xl border p-4 ${!svc.isActive ? "opacity-50 border-dashed" : "border-border"}`}>
                  <div className="flex gap-3">
                    {svc.imageUrl && (
                      <img src={svc.imageUrl} alt={svc.name} className="h-16 w-16 rounded-lg object-cover flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-medium text-foreground">{svc.name}</div>
                          <div className="text-sm font-semibold text-primary">{svc.price}</div>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          <Button
                            size="sm" variant="ghost"
                            onClick={() => { setEditService(svc); setServiceDialog(true); }}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm" variant="ghost"
                            onClick={() => { if (confirm(`"${svc.name}" verwijderen?`)) deleteSvcMut.mutate({ id: svc.id }); }}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      {svc.description && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{svc.description}</p>}
                      {!svc.isActive && <Badge variant="outline" className="text-xs mt-1">Inactief</Badge>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* ===== KLANTEN TAB ===== */}
          <TabsContent value="clients" className="space-y-4">
            <h2 className="text-lg font-semibold">Klanten ({clients.length})</h2>
            <div className="bg-white rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-3 font-medium">Naam</th>
                    <th className="text-left p-3 font-medium hidden sm:table-cell">E-mail</th>
                    <th className="text-left p-3 font-medium hidden md:table-cell">Telefoon</th>
                    <th className="text-left p-3 font-medium">Afspraken</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c: Client) => {
                    const clientAppts = allAppointments.filter((a: Appointment) => a.clientId === c.id);
                    return (
                      <tr key={c.id} className="border-t border-border hover:bg-muted/20">
                        <td className="p-3 font-medium">{c.name ?? "–"}</td>
                        <td className="p-3 text-muted-foreground hidden sm:table-cell">{c.email ?? "–"}</td>
                        <td className="p-3 text-muted-foreground hidden md:table-cell">{c.phone ?? "–"}</td>
                        <td className="p-3">{clientAppts.length}</td>
                      </tr>
                    );
                  })}
                  {clients.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-muted-foreground">Nog geen klanten</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* ===== INSTELLINGEN TAB ===== */}
          <TabsContent value="settings" className="space-y-4">
            <h2 className="text-lg font-semibold">Instellingen</h2>
            <div className="space-y-4 max-w-xl">

              {/* Beschikbaarheid banner */}
              <div className="bg-white rounded-xl border border-border p-4">
                <h3 className="font-medium mb-3">Beschikbaarheid voor nieuwe klanten</h3>
                <div className="flex items-center gap-3">
                  <Switch
                    id="accept-clients"
                    checked={getSettingValue("accepting_new_clients", "true") === "true"}
                    onCheckedChange={v => setSettingMut.mutate({ key: "accepting_new_clients", value: v ? "true" : "false" })}
                  />
                  <Label htmlFor="accept-clients">
                    {getSettingValue("accepting_new_clients", "true") === "true"
                      ? "✅ Ik neem nieuwe klanten aan"
                      : "🚫 Ik neem momenteel geen nieuwe klanten aan"}
                  </Label>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Als uitgeschakeld, verschijnt er een melding bovenaan de website.
                </p>
              </div>

              {/* Annulering door klanten */}
              <div className="bg-white rounded-xl border border-border p-4">
                <h3 className="font-medium mb-3">Annulering door klanten</h3>
                <div className="flex items-center gap-3">
                  <Switch
                    id="allow-cancel"
                    checked={getSettingValue("allow_client_cancellation", "true") === "true"}
                    onCheckedChange={v => setSettingMut.mutate({ key: "allow_client_cancellation", value: v ? "true" : "false" })}
                  />
                  <Label htmlFor="allow-cancel">
                    Klanten mogen afspraken annuleren (tot 24 uur van tevoren)
                  </Label>
                </div>
              </div>

              {/* SMTP instellingen */}
              <div className="bg-white rounded-xl border border-border p-4">
                <h3 className="font-medium mb-1">E-mail instellingen</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  SMTP-gegevens worden ingesteld via de Secrets-sectie in het beheerplatform.
                  Gebruik de Hostinger SMTP-gegevens: host, poort, gebruikersnaam en wachtwoord.
                </p>
                <div className="text-xs bg-muted/50 rounded p-3 space-y-1 font-mono">
                  <div>SMTP_HOST = mail.hostinger.com</div>
                  <div>SMTP_PORT = 587</div>
                  <div>SMTP_USER = info@carlajans.nl</div>
                  <div>SMTP_PASS = [uw wachtwoord]</div>
                </div>
                <Button
                  variant="outline" size="sm" className="mt-3 gap-1"
                  onClick={() => sendRemindersMut.mutate()}
                  disabled={sendRemindersMut.isPending}
                >
                  <RefreshCw className="h-4 w-4" />
                  Herinneringen nu versturen
                </Button>
              </div>

            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
