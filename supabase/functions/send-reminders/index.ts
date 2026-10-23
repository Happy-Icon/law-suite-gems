import { authenticateCronRequest } from "../_shared/cron-auth.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

// The firm operates on Nairobi time (UTC+3).
const FIRM_TZ_OFFSET_MINUTES = 180;
const APPOINTMENT_REMINDER_LEAD_HOURS = 24;

// Mirror of src/lib/reminder-window.ts — keep both in sync.
function appointmentInstantUtc(date: string, time: string | null): Date {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = (time ?? "09:00").split(":").map(Number);
  return new Date(Date.UTC(y, m - 1, d, hh, mm) - FIRM_TZ_OFFSET_MINUTES * 60_000);
}

function isDueForReminder(scheduledAt: Date, leadHours: number, now: Date): boolean {
  const windowStart = scheduledAt.getTime() - leadHours * 3_600_000;
  const t = now.getTime();
  return t >= windowStart && t < scheduledAt.getTime();
}

Deno.serve(async (req) => {
  const authFailure = authenticateCronRequest(req);
  if (authFailure) return authFailure;

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );
  const now = new Date();
  const sent: string[] = [];
  const skipped: { id: string; reason: string }[] = [];

  // ---- Client appointment reminders (confirmed appointments only) ----
  const { data: appointments, error: apptError } = await supabase
    .from("appointments")
    .select("id, client_name, client_email, practice_area, preferred_date, preferred_time, reminder_sent_at")
    .eq("status", "confirmed")
    .not("preferred_date", "is", null)
    .is("reminder_sent_at", null)
    .gte("preferred_date", new Date(now.getTime() - 48 * 3_600_000).toISOString().slice(0, 10))
    .lte("preferred_date", new Date(now.getTime() + 48 * 3_600_000).toISOString().slice(0, 10));

  if (apptError) {
    return Response.json({ error: apptError.message }, { status: 500 });
  }

  for (const a of appointments ?? []) {
    const instant = appointmentInstantUtc(a.preferred_date as string, a.preferred_time);
    if (!isDueForReminder(instant, APPOINTMENT_REMINDER_LEAD_HOURS, now)) continue;

    const { error: sendError } = await supabase.functions.invoke("send-transactional-email", {
      body: {
        templateName: "appointment-reminder",
        recipientEmail: a.client_email,
        idempotencyKey: `appointment-reminder-${a.id}`,
        templateData: {
          name: a.client_name,
          date: a.preferred_date,
          time: a.preferred_time ?? "09:00",
          practiceArea: a.practice_area ?? "General",
        },
      },
    });

    if (sendError) {
      skipped.push({ id: a.id, reason: sendError.message });
      continue;
    }

    await supabase.from("appointments").update({ reminder_sent_at: now.toISOString() }).eq("id", a.id);
    sent.push(a.id);
  }

  // ---- Lawyer court-date reminders ----
  const { data: courtDates, error: cdError } = await supabase
    .from("court_dates")
    .select("id, matter_title, scheduled_at, reminder_lead_hours, reminder_sent_at, lawyer:lawyer_id ( email, full_name )")
    .is("reminder_sent_at", null)
    .gte("scheduled_at", new Date(now.getTime() - 168 * 3_600_000).toISOString())
    .lte("scheduled_at", new Date(now.getTime() + 168 * 3_600_000).toISOString());

  if (cdError) {
    return Response.json({ error: cdError.message }, { status: 500 });
  }

  for (const cd of courtDates ?? []) {
    const email = (cd.lawyer as { email?: string } | null)?.email;
    if (!email) {
      skipped.push({ id: cd.id, reason: "no assigned lawyer email" });
      continue;
    }
    const instant = new Date(cd.scheduled_at);
    if (!isDueForReminder(instant, cd.reminder_lead_hours ?? 24, now)) continue;

    const { error: sendError } = await supabase.functions.invoke("send-transactional-email", {
      body: {
        templateName: "court-date-reminder",
        recipientEmail: email,
        idempotencyKey: `court-date-reminder-${cd.id}`,
        templateData: {
          name: (cd.lawyer as { full_name?: string } | null)?.full_name ?? "Counsel",
          matter: cd.matter_title,
          datetime: instant.toISOString(),
          venue: cd.venue ?? "To be confirmed",
        },
      },
    });

    if (sendError) {
      skipped.push({ id: cd.id, reason: sendError.message });
      continue;
    }

    await supabase.from("court_dates").update({ reminder_sent_at: now.toISOString() }).eq("id", cd.id);
    sent.push(cd.id);
  }

  return Response.json({ ok: true, sent, skipped }, { status: 200 });
});
