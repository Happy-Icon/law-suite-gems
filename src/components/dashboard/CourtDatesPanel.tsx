import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Bell, ChevronDown, Loader2, MapPin, Plus, Trash2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type CourtDateUpdate = Database["public"]["Tables"]["court_dates"]["Update"];
type CourtDateInsert = Database["public"]["Tables"]["court_dates"]["Insert"];

type CourtDate = {
  id: string;
  matter_title: string;
  lawyer_id: string | null;
  scheduled_at: string;
  venue: string;
  notes: string;
  reminder_lead_hours: number;
  reminder_sent_at: string | null;
  lawyer: { full_name: string; email: string } | null;
};

type Lawyer = { id: string; full_name: string; email: string; title: string };

const emptyForm = {
  matter_title: "",
  lawyer_id: "",
  scheduled_at: "",
  venue: "",
  notes: "",
  reminder_lead_hours: 24,
};

const CourtDatesPanel = ({ isAdmin }: { isAdmin: boolean }) => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<"upcoming" | "past">("upcoming");
  const [form, setForm] = useState(emptyForm);
  const [formOpen, setFormOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["court-dates"],
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from("court_dates")
        .select("*, lawyer:lawyer_id ( full_name, email )")
        .order("scheduled_at", { ascending: true });
      if (error) throw error;
      return (rows ?? []) as unknown as CourtDate[];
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

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["court-dates"] });

  const create = useMutation({
    mutationFn: async (payload: CourtDateInsert) => {
      const { error } = await supabase.from("court_dates").insert(payload);
      if (error) throw error;
    },
    onSuccess: () => {
      invalidate();
      setFormOpen(false);
      setForm(emptyForm);
    },
  });

  const update = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: CourtDateUpdate }) => {
      const { error } = await supabase.from("court_dates").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      invalidate();
      setEditId(null);
      setForm(emptyForm);
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("court_dates").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const now = new Date();
  const filtered = useMemo(() => {
    const rows = data ?? [];
    return rows.filter((r) =>
      filter === "upcoming" ? new Date(r.scheduled_at) >= now : new Date(r.scheduled_at) < now
    );
  }, [data, filter]);

  const startEdit = (cd: CourtDate) => {
    setEditId(cd.id);
    setFormOpen(false);
    setForm({
      matter_title: cd.matter_title,
      lawyer_id: cd.lawyer_id ?? "",
      scheduled_at: format(new Date(cd.scheduled_at), "yyyy-MM-dd'T'HH:mm"),
      venue: cd.venue,
      notes: cd.notes,
      reminder_lead_hours: cd.reminder_lead_hours,
    });
  };

  const submit = (mode: "create" | "edit") => {
    if (!form.matter_title.trim() || !form.scheduled_at) return;
    const payload = {
      matter_title: form.matter_title.trim(),
      lawyer_id: form.lawyer_id || null,
      scheduled_at: new Date(form.scheduled_at).toISOString(),
      venue: form.venue,
      notes: form.notes,
      reminder_lead_hours: Number(form.reminder_lead_hours) || 24,
    };
    if (mode === "create") create.mutate(payload);
    else if (editId) update.mutate({ id: editId, patch: payload });
  };

  const inputClasses =
    "w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors";

  const renderForm = (mode: "create" | "edit") => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Matter / Case Title</label>
        <input
          type="text"
          value={form.matter_title}
          onChange={(e) => setForm({ ...form, matter_title: e.target.value })}
          className={inputClasses}
          placeholder="[Insert Case Title]"
        />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Date & Time</label>
          <input
            type="datetime-local"
            value={form.scheduled_at}
            onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })}
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Venue</label>
          <input
            type="text"
            value={form.venue}
            onChange={(e) => setForm({ ...form, venue: e.target.value })}
            className={inputClasses}
            placeholder="e.g. High Court, Nairobi"
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Assigned Lawyer</label>
          <div className="relative">
            <select
              value={form.lawyer_id}
              onChange={(e) => setForm({ ...form, lawyer_id: e.target.value })}
              className="appearance-none w-full pl-4 pr-8 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold"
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
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Reminder lead time (hours)</label>
          <input
            type="number"
            min={1}
            max={168}
            value={form.reminder_lead_hours}
            onChange={(e) => setForm({ ...form, reminder_lead_hours: Number(e.target.value) })}
            className={inputClasses}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Notes</label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          rows={3}
          className={`${inputClasses} resize-none`}
          placeholder="Optional notes for the team"
        />
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => submit(mode)}
          className="px-6 py-3 gold-gradient text-navy text-xs font-semibold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
        >
          {mode === "create" ? "Add Court Date" : "Save Changes"}
        </button>
        <button
          onClick={() => {
            setFormOpen(false);
            setEditId(null);
            setForm(emptyForm);
          }}
          aria-label="Close form"
          className="p-3 border border-border rounded-sm hover:border-gold transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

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
        <div className="flex gap-2">
          {(["upcoming", "past"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs font-sans font-semibold uppercase tracking-wider rounded-sm border transition-colors ${
                filter === f
                  ? "border-gold text-gold bg-gold/10"
                  : "border-border text-muted-foreground hover:border-gold/40 hover:text-gold"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        {isAdmin && !formOpen && editId === null && (
          <button
            onClick={() => setFormOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 gold-gradient text-navy text-xs font-semibold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            Add Court Date
          </button>
        )}
      </div>

      {(formOpen || editId) && (
        <div className="bg-card border border-border rounded-sm p-6 md:p-8 mb-8">
          <h3 className="font-serif text-xl font-semibold mb-6">
            {editId ? "Edit Court Date" : "New Court Date"}
          </h3>
          {renderForm(editId ? "edit" : "create")}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <p className="font-serif text-2xl mb-2">
            No {filter} court dates
          </p>
          <p className="text-sm">
            {isAdmin
              ? "Add hearings and appearances so the team gets reminders ahead of each one."
              : "Upcoming hearings added by the partners will appear here."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((cd) => (
            <div
              key={cd.id}
              className="bg-card border border-border rounded-sm p-6 hover:border-gold/30 transition-colors duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl font-semibold">{cd.matter_title}</h3>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      {cd.venue || "Venue to be confirmed"}
                    </span>
                    {cd.lawyer && (
                      <span>
                        {cd.lawyer.full_name}
                      </span>
                    )}
                  </div>
                  {cd.notes && (
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed border-l-2 border-gold/40 pl-4">
                      {cd.notes}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">
                    {format(new Date(cd.scheduled_at), "EEE d MMM yyyy · HH:mm")}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground inline-flex items-center gap-1.5">
                    <Bell className="h-3 w-3 text-gold" />
                    {cd.reminder_sent_at
                      ? "Reminder sent"
                      : `${cd.reminder_lead_hours}h reminder armed`}
                  </p>
                </div>
              </div>

              {isAdmin && (
                <div className="mt-5 pt-5 border-t border-border/60 flex gap-3">
                  <button
                    onClick={() => startEdit(cd)}
                    className="px-4 py-2 border border-border text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold hover:text-gold transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm("Delete this court date?")) remove.mutate(cd.id);
                    }}
                    aria-label="Delete court date"
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourtDatesPanel;
