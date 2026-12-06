# Project Notes

## Stack
React 18 + Vite 5 SPA (React Router), Tailwind v3, TanStack Query. Backend is Lovable Cloud (managed Supabase).

- Backend client: `import { supabase } from "@/integrations/supabase/client"` — never edit `src/integrations/supabase/*` (auto-generated).
- Public website pages/design are fixed by the client; all new functionality must be additive (new routes/pages only).
- Public firm and advocate email addresses and inquiry subjects are centralized in `src/lib/email-config.ts` to keep contact recipients consistent.

## Access control
- Roles live ONLY in `public.user_roles` (enum `app_role`: admin/lawyer/staff), checked through the security-definer functions `public.has_role()` and `public.is_staff()`. Never store roles on `profiles` or derive them from user metadata.
- `appointments`: visitors (anon) may insert only — do NOT chain `.select()` onto an anon insert (PostgREST `return=representation` re-checks SELECT under RLS and fails 401/42501). Staff read/update via `is_staff`; delete is admin-only.
- `court_dates`: read via `is_staff`; insert/update/delete admin-only. Multi-reminder support lives in `court_date_reminders` (one row per lead window, unique per court date + lead hours); the send-reminders job migrates to it in the reminders stage.
- Server-side booking protection (triggers on `appointments`): `validate_appointment` (name/email/length checks, past-date block for anon, max 5 pending requests per email per 24h) and `guard_appointment_slot` (blocks two confirmed/rescheduled appointments with the same lawyer, date and time). Keep error messages client-friendly.
- `lawyer_availability` (weekly windows per lawyer, staff read / admin write), `app_settings` (admin-only key/value config for reminder timings), `audit_log` (append-only, admin read, populated by the `record_audit` security-definer trigger on appointments, court_dates and user_roles).
- Granting admin/lawyer/staff roles is a database operation (`user_roles`), done from chat or the backend UI, not from client code.

## Scheduled reminders
- Logic lives in `src/lib/reminder-window.ts` (unit-tested) and is mirrored inside `supabase/functions/send-reminders/index.ts` — keep the two in sync. Firm time is Nairobi (UTC+3); client appointment reminders fire within 24h before a confirmed appointment; court-date reminders use each row's `reminder_lead_hours`.
- The reminder job runs hourly as a managed HTTP schedule (`send-reminders-hourly` → edge function `send-reminders`), marked per-row with `reminder_sent_at` only after the email invoke succeeds.
- Emails go through `send-transactional-email` with templates `booking-confirmation`, `appointment-reminder`, `court-date-reminder` (templates pending email-domain setup). Confirmation-email invokes from the booking form are fire-and-forget and must never block or fail a booking.

## Deployment
- `vercel.json` holds the SPA rewrite (`/(.*) → /index.html`) so deep links like `/dashboard` and `/reset-password` work on Vercel — preserve it.
- Vercel needs the two public env vars (project URL + publishable key) for the live site to reach the backend.
