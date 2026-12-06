import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { CalendarDays, ChevronDown, Clock, Loader2, Mail, Phone, Trash2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { appointmentInstantUtc } from "@/lib/reminder-window";

type AppointmentUpdate = Database["public"]["Tables"]["appointments"]["Update"];

type Appointment = {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  practice_area: string;
  preferred_date: string | null;
  preferred_time: string | null;
  notes: string;
  status: string;
  created_at: string;
  reminder_sent_at: string | null;
  assigned_lawyer: string | null;
  assigned_lawyer_profile: { full_name: string; email: string } | null;
};

type Lawyer = { id: string; full_name: string; email: string; title: string };

const STATUSES = ["All", "pending", "confirmed", "rescheduled", "completed", "cancelled"] as const;

const statusClasses: Record<string, string> = {
  pending: "border border-gold/40 text-gold bg-gold/10",
  confirmed: "bg-primary text-primary-foreground",
  rescheduled: "border border-border text-foreground bg-secondary",
  completed: "border border-border text-muted-foreground bg-secondary",
  cancelled: "border border-border text-muted-foreground bg-secondary opacity-70",
};

const AppointmentsPanel = ({ isAdmin }: { isAdmin: boolean }) => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<(typeof STATUSES)[number]>("All");
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["appointments"],
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from("appointments")
        .select("*, assigned_lawyer_profile:assigned_lawyer ( full_name, email )")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (rows ?? []) as unknown as Appointment[];
    },
  });

  const { data: lawyers } = useQuery({
    queryKey: ["lawyers"],
    queryFn: async () => {
      const { data: rows, error } = await supabase.rpc("list_lawyers");
      if (error) throw error;
      return (rows ?? []) as unknown as Lawyer[];
    },
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["appointments"] });

  const update = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: AppointmentUpdate }) => {
      const { error } = await supabase.from("appointments").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("appointments").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const filtered = useMemo(
    () => (data ?? []).filter((a) => filter === "All" || a.status === filter),
    [data, filter]
  );

  const pendingCount = (data ?? []).filter((a) => a.status === "pending").length;

  const submitReschedule = (id: string) => {
    if (!newDate) return;
    update.mutate({
      id,
      patch: {
        status: "rescheduled",
        preferred_date: newDate,
        preferred_time: newTime || null,
      },
    });
    setRescheduleId(null);
    setNewDate("");
    setNewTime("");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-6 w-6 text-gold animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 text-xs font-sans font-semibold uppercase tracking-wider rounded-sm border transition-colors ${
                filter === s
                  ? "border-gold text-gold bg-gold/10"
                  : "border-border text-muted-foreground hover:border-gold/40 hover:text-gold"
              }`}
            >
              {s}
              {s === "pending" && pendingCount > 0 ? ` (${pendingCount})` : ""}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "appointment" : "appointments"}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <p className="font-serif text-2xl mb-2">No appointments here</p>
          <p className="text-sm">New booking requests from the website will appear in this list.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((a) => {
            const scheduled = a.preferred_date
              ? appointmentInstantUtc(a.preferred_date, a.preferred_time)
              : null;
            return (
              <div
                key={a.id}
                className="bg-card border border-border rounded-sm p-6 hover:border-gold/30 transition-colors duration-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-serif text-xl font-semibold">{a.client_name}</h3>
                      <span
                        className={`px-3 py-1 text-[10px] font-sans font-semibold uppercase tracking-widest rounded-sm ${statusClasses[a.status] ?? statusClasses.rescheduled}`}
                      >
                        {a.status}
                      </span>
                      {a.reminder_sent_at && (
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                          Reminder sent
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-gold" />
                        <a href={`mailto:${a.client_email}`} className="hover:text-gold transition-colors">
                          {a.client_email}
                        </a>
                      </span>
                      {a.client_phone && (
                        <span className="inline-flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 text-gold" />
                          {a.client_phone}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="h-3.5 w-3.5 text-gold" />
                        Requested {format(new Date(a.created_at), "d MMM yyyy")}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs font-sans font-semibold uppercase tracking-widest text-gold mb-1">
                      {a.practice_area || "General"}
                    </p>
                    {a.preferred_date && (
                      <p className="text-sm text-foreground inline-flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        {format(new Date(a.preferred_date), "EEE d MMM yyyy")}
                        {a.preferred_time ? ` · ${a.preferred_time.slice(0, 5)}` : ""}
                      </p>
                    )}
                  </div>
                </div>

                {a.notes && (
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed border-l-2 border-gold/40 pl-4">
                    {a.notes}
                  </p>
                )}

                {/* Actions */}
                <div className="mt-5 pt-5 border-t border-border/60 flex flex-wrap items-center gap-3">
                  {a.status === "pending" && (
                    <button
                      onClick={() => update.mutate({ id: a.id, patch: { status: "confirmed", confirmed_at: new Date().toISOString() } })}
                      className="px-4 py-2 gold-gradient text-navy text-xs font-semibold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
                    >
                      Confirm
                    </button>
                  )}
                  {(a.status === "confirmed" || a.status === "pending" || a.status === "rescheduled") && (
                    <button
                      onClick={() => {
                        setRescheduleId(rescheduleId === a.id ? null : a.id);
                        setNewDate(a.preferred_date ?? "");
                        setNewTime(a.preferred_time?.slice(0, 5) ?? "");
                      }}
                      className="px-4 py-2 border border-border text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold hover:text-gold transition-colors"
                    >
                      {a.preferred_date ? "Reschedule" : "Set date"}
                    </button>
                  )}
                  {a.status !== "completed" && a.status !== "cancelled" && (
                    <>
                      <button
                        onClick={() => update.mutate({ id: a.id, patch: { status: "completed" } })}
                        className="px-4 py-2 border border-border text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold hover:text-gold transition-colors"
                      >
                        Mark completed
                      </button>
                      <button
                        onClick={() => update.mutate({ id: a.id, patch: { status: "cancelled" } })}
                        className="px-4 py-2 border border-border text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold hover:text-gold transition-colors"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {isAdmin && (
                    <button
                      onClick={() => {
                        if (window.confirm("Delete this appointment permanently?")) {
                          remove.mutate(a.id);
                        }
                      }}
                      aria-label="Delete appointment"
                      className="p-2 text-muted-foreground hover:text-destructive transition-colors ml-auto"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {rescheduleId === a.id && (
                  <div className="mt-4 bg-secondary border border-border rounded-sm p-4 flex flex-wrap items-end gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1 uppercase tracking-wide">New date</label>
                      <input
                        type="date"
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        className="px-3 py-2 bg-background border border-border rounded-sm text-sm focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1 uppercase tracking-wide">Time</label>
                      <input
                        type="time"
                        value={newTime}
                        onChange={(e) => setNewTime(e.target.value)}
                        className="px-3 py-2 bg-background border border-border rounded-sm text-sm focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => submitReschedule(a.id)}
                        className="px-4 py-2 gold-gradient text-navy text-xs font-semibold uppercase tracking-wider rounded-sm hover:opacity-90"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setRescheduleId(null)}
                        aria-label="Close reschedule"
                        className="p-2 border border-border rounded-sm hover:border-gold"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Assignment */}
                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                  <label className="text-xs font-sans font-semibold uppercase tracking-widest text-muted-foreground">
                    Assigned to
                  </label>
                  <div className="relative">
                    <select
                      value={a.assigned_lawyer ?? ""}
                      onChange={(e) =>
                        update.mutate({
                          id: a.id,
                          patch: { assigned_lawyer: e.target.value || null },
                        })
                      }
                      className="appearance-none pl-3 pr-8 py-2 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold"
                    >
                      <option value="">Unassigned</option>
                      {(lawyers ?? []).map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.full_name || l.email}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                  </div>
                  {a.assigned_lawyer_profile && (
                    <span className="text-muted-foreground">
                      {a.assigned_lawyer_profile.full_name}
                    </span>
                  )}
                  {scheduled && !a.reminder_sent_at && (
                    <span className="text-xs text-muted-foreground ml-auto">
                      Client reminder goes out within 24h of this appointment.
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AppointmentsPanel;
