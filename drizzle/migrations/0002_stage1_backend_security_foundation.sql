-- ============ Court-date multi-reminder support (7/3/1 day defaults live in app_settings) ============
CREATE TABLE public.court_date_reminders (
  id uuid primary key default gen_random_uuid(),
  court_date_id uuid not null references public.court_dates(id) on delete cascade,
  lead_hours integer not null default 24 check (lead_hours between 1 and 336),
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  unique (court_date_id, lead_hours)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.court_date_reminders TO authenticated;
GRANT ALL ON public.court_date_reminders TO service_role;
ALTER TABLE public.court_date_reminders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff can view court date reminders" ON public.court_date_reminders FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Admins can manage court date reminders" ON public.court_date_reminders FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

-- ============ Lawyer weekly availability (foundation for real availability checks) ============
CREATE TABLE public.lawyer_availability (
  id uuid primary key default gen_random_uuid(),
  lawyer_id uuid not null references public.profiles(id) on delete cascade,
  day_of_week integer not null check (day_of_week between 0 and 6),
  start_time time not null,
  end_time time not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (start_time < end_time),
  unique (lawyer_id, day_of_week, start_time)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lawyer_availability TO authenticated;
GRANT ALL ON public.lawyer_availability TO service_role;
ALTER TABLE public.lawyer_availability ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff can view lawyer availability" ON public.lawyer_availability FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Admins can manage lawyer availability" ON public.lawyer_availability FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE TRIGGER lawyer_availability_touch_updated_at BEFORE UPDATE ON public.lawyer_availability FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- ============ Configurable settings (reminder timings etc, admin-editable) ============
CREATE TABLE public.app_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
GRANT SELECT, UPDATE ON public.app_settings TO authenticated;
GRANT ALL ON public.app_settings TO service_role;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage app settings" ON public.app_settings FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE TRIGGER app_settings_touch_updated_at BEFORE UPDATE ON public.app_settings FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- ============ Audit log (append-only; staff actions and role grants recorded) ============
CREATE TABLE public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor uuid,
  action text not null,
  entity text not null,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
GRANT SELECT ON public.audit_log TO authenticated;
GRANT ALL ON public.audit_log TO service_role;
ALTER TABLE public.audit_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can view audit log" ON public.audit_log FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::app_role));
CREATE INDEX idx_audit_log_created_at ON public.audit_log (created_at desc);

CREATE OR REPLACE FUNCTION public.record_audit() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE actor_uuid uuid := auth.uid();
BEGIN
  IF TG_OP = 'DELETE' THEN
    INSERT INTO public.audit_log (actor, action, entity, entity_id, details)
    VALUES (actor_uuid, TG_OP, TG_TABLE_NAME, OLD.id, to_jsonb(OLD));
    RETURN OLD;
  ELSE
    INSERT INTO public.audit_log (actor, action, entity, entity_id, details)
    VALUES (actor_uuid, TG_OP, TG_TABLE_NAME, NEW.id, to_jsonb(NEW));
    RETURN NEW;
  END IF;
END $$;

CREATE TRIGGER appointments_audit AFTER INSERT OR UPDATE OR DELETE ON public.appointments FOR EACH ROW EXECUTE FUNCTION public.record_audit();
CREATE TRIGGER court_dates_audit AFTER INSERT OR UPDATE OR DELETE ON public.court_dates FOR EACH ROW EXECUTE FUNCTION public.record_audit();
CREATE TRIGGER user_roles_audit AFTER INSERT OR DELETE ON public.user_roles FOR EACH ROW EXECUTE FUNCTION public.record_audit();

-- ============ Server-side validation + abuse protection on bookings ============
CREATE OR REPLACE FUNCTION public.validate_appointment() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  NEW.client_name := btrim(NEW.client_name);
  NEW.client_email := lower(btrim(NEW.client_email));
  NEW.client_phone := coalesce(btrim(NEW.client_phone), '');
  NEW.practice_area := coalesce(btrim(NEW.practice_area), '');
  NEW.notes := coalesce(NEW.notes, '');

  IF length(NEW.client_name) < 2 OR length(NEW.client_name) > 120 THEN
    RAISE EXCEPTION 'Please provide your full name (2-120 characters).';
  END IF;
  IF NEW.client_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(NEW.client_email) > 255 THEN
    RAISE EXCEPTION 'Please provide a valid email address.';
  END IF;
  IF length(NEW.client_phone) > 40 THEN
    RAISE EXCEPTION 'Phone number is too long.';
  END IF;
  IF length(NEW.practice_area) > 120 THEN
    RAISE EXCEPTION 'Practice area is too long.';
  END IF;
  IF length(NEW.notes) > 4000 THEN
    RAISE EXCEPTION 'Message is too long (maximum 4000 characters).';
  END IF;

  -- Visitors cannot request appointments in the past.
  IF TG_OP = 'INSERT' AND auth.uid() IS NULL AND NEW.preferred_date IS NOT NULL AND NEW.preferred_date < CURRENT_DATE THEN
    RAISE EXCEPTION 'Please choose a date in the future.';
  END IF;

  -- Abuse protection: at most 5 pending requests per email address per 24 hours.
  IF TG_OP = 'INSERT' THEN
    IF (SELECT count(*) FROM public.appointments
        WHERE client_email = NEW.client_email
          AND status = 'pending'
          AND created_at > now() - interval '24 hours') >= 5 THEN
      RAISE EXCEPTION 'Too many booking requests from this email in the last 24 hours. Please call the firm instead.';
    END IF;
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER appointments_validate BEFORE INSERT OR UPDATE ON public.appointments FOR EACH ROW EXECUTE FUNCTION public.validate_appointment();

-- ============ Double-booking guard on confirmed/rescheduled slots ============
CREATE OR REPLACE FUNCTION public.guard_appointment_slot() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF NEW.status IN ('confirmed','rescheduled') AND NEW.assigned_lawyer IS NOT NULL
     AND NEW.preferred_date IS NOT NULL AND NEW.preferred_time IS NOT NULL THEN
    IF EXISTS (
      SELECT 1 FROM public.appointments a
      WHERE a.id <> NEW.id
        AND a.status IN ('confirmed','rescheduled')
        AND a.assigned_lawyer = NEW.assigned_lawyer
        AND a.preferred_date = NEW.preferred_date
        AND a.preferred_time = NEW.preferred_time
    ) THEN
      RAISE EXCEPTION 'That time slot is already booked with the assigned lawyer.';
    END IF;
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER appointments_slot_guard BEFORE INSERT OR UPDATE ON public.appointments FOR EACH ROW EXECUTE FUNCTION public.guard_appointment_slot();

CREATE INDEX idx_appointments_slot_guard ON public.appointments (assigned_lawyer, preferred_date, preferred_time) WHERE status IN ('confirmed','rescheduled');
CREATE INDEX idx_appointments_rate_limit ON public.appointments (client_email, created_at) WHERE status = 'pending';