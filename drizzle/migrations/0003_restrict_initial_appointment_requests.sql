DROP POLICY IF EXISTS "Anyone can request an appointment" ON public.appointments;
CREATE POLICY "Anyone can request an appointment"
ON public.appointments
FOR INSERT
TO anon
WITH CHECK (
  status = 'pending'::public.appointment_status
  AND assigned_lawyer IS NULL
  AND confirmed_at IS NULL
  AND confirmation_sent_at IS NULL
  AND reminder_sent_at IS NULL
);

DROP POLICY IF EXISTS "Authenticated users can request appointments" ON public.appointments;
CREATE POLICY "Authenticated users can request appointments"
ON public.appointments
FOR INSERT
TO authenticated
WITH CHECK (
  status = 'pending'::public.appointment_status
  AND assigned_lawyer IS NULL
  AND confirmed_at IS NULL
  AND confirmation_sent_at IS NULL
  AND reminder_sent_at IS NULL
);