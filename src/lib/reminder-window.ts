// Reminder-window rules shared by the dashboard tests and the scheduled reminder job.

// The firm operates on Nairobi time (UTC+3).
export const FIRM_TZ_OFFSET_MINUTES = 180;

// Client appointment reminders go out within the 24 hours before the appointment.
export const APPOINTMENT_REMINDER_LEAD_HOURS = 24;

// Convert a firm-local date ("2026-10-23") and time ("09:00") to a UTC instant.
export function appointmentInstantUtc(
  date: string,
  time: string | null,
  tzOffsetMinutes: number = FIRM_TZ_OFFSET_MINUTES
): Date {
  const [y = 0, m = 1, d = 1] = date.split("-").map(Number);
  const [hh = 9, mm = 0] = (time ?? "09:00").split(":").map(Number);
  return new Date(Date.UTC(y, m - 1, d, hh, mm) - tzOffsetMinutes * 60_000);
}

export interface ReminderCheck {
  scheduledAt: Date;
  now?: Date;
  leadHours?: number;
  alreadySent?: boolean;
}

// A reminder is due when "now" has entered the lead window before the event
// and the event itself has not yet passed.
export function isDueForReminder({ scheduledAt, now, leadHours, alreadySent }: ReminderCheck): boolean {
  if (alreadySent) return false;
  const at = now ?? new Date();
  const lead = leadHours ?? APPOINTMENT_REMINDER_LEAD_HOURS;
  const windowStart = scheduledAt.getTime() - lead * 3_600_000;
  const t = at.getTime();
  return t >= windowStart && t < scheduledAt.getTime();
}
