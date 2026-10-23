import { describe, expect, it } from "vitest";
import {
  APPOINTMENT_REMINDER_LEAD_HOURS,
  appointmentInstantUtc,
  isDueForReminder,
} from "@/lib/reminder-window";

const APPT = appointmentInstantUtc("2026-10-23", "09:00"); // 06:00 UTC
const HOUR = 3_600_000;

describe("reminder window rules", () => {
  it("sends client reminders within the 24 hours before the appointment", () => {
    expect(APPOINTMENT_REMINDER_LEAD_HOURS).toBe(24);
    expect(isDueForReminder({ scheduledAt: APPT, now: new Date(APPT.getTime() - 23 * HOUR) })).toBe(true);
  });

  it("does not send before the window opens", () => {
    expect(isDueForReminder({ scheduledAt: APPT, now: new Date(APPT.getTime() - 25 * HOUR) })).toBe(false);
  });

  it("does not send after the appointment has passed", () => {
    expect(isDueForReminder({ scheduledAt: APPT, now: new Date(APPT.getTime() + HOUR) })).toBe(false);
  });

  it("never sends twice", () => {
    expect(
      isDueForReminder({ scheduledAt: APPT, now: new Date(APPT.getTime() - HOUR), alreadySent: true })
    ).toBe(false);
  });

  it("respects a custom lead time for court dates", () => {
    expect(
      isDueForReminder({ scheduledAt: APPT, now: new Date(APPT.getTime() - 48 * HOUR), leadHours: 48 })
    ).toBe(true);
  });

  it("converts firm-local time to UTC", () => {
    expect(APPT.toISOString()).toBe("2026-10-23T06:00:00.000Z");
  });

  it("defaults to 9am when no time was given", () => {
    expect(appointmentInstantUtc("2026-10-23", null).toISOString()).toBe("2026-10-23T06:00:00.000Z");
  });
});
