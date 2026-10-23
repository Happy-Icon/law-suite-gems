-- Roles
create type public.app_role as enum ('admin', 'lawyer', 'staff');
create type public.appointment_status as enum ('pending', 'confirmed', 'rescheduled', 'completed', 'cancelled');

-- Staff profiles (one row per auth account)
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  title text not null default '',
  created_at timestamptz not null default now()
);

-- Roles live in their own table, never on the profile row
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);

-- Security definer helpers (created before policies that use them)
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create or replace function public.is_staff(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id)
$$;

-- Appointments (public booking requests)
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_email text not null,
  client_phone text not null default '',
  practice_area text not null default '',
  preferred_date date,
  preferred_time time,
  notes text not null default '',
  status public.appointment_status not null default 'pending',
  assigned_lawyer uuid references public.profiles(id),
  confirmed_at timestamptz,
  confirmation_sent_at timestamptz,
  reminder_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Court dates (internal)
create table public.court_dates (
  id uuid primary key default gen_random_uuid(),
  matter_title text not null,
  lawyer_id uuid references public.profiles(id),
  scheduled_at timestamptz not null,
  venue text not null default '',
  notes text not null default '',
  reminder_lead_hours integer not null default 24,
  reminder_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index appointments_status_date_idx on public.appointments (status, preferred_date);
create index court_dates_scheduled_idx on public.court_dates (scheduled_at);

-- updated_at maintenance
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger appointments_touch_updated_at
before update on public.appointments
for each row execute function public.touch_updated_at();

create trigger court_dates_touch_updated_at
before update on public.court_dates
for each row execute function public.touch_updated_at();

-- Auto-create a profile row on signup (allowed auth lifecycle trigger)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(coalesce(new.email, ''), '@', 1)),
    coalesce(new.email, '')
  );
  return new;
end $$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- GRANTS (same migration as table creation)
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.appointments TO authenticated;
GRANT INSERT ON public.appointments TO anon;
GRANT ALL ON public.appointments TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.court_dates TO authenticated;
GRANT ALL ON public.court_dates TO service_role;

-- RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.court_dates ENABLE ROW LEVEL SECURITY;

-- profiles: staff see their own row; admins see all
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- user_roles: user reads own rows only
CREATE POLICY "Users can view own roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

-- appointments: anyone can request; staff read/update; admins delete
CREATE POLICY "Anyone can request an appointment"
  ON public.appointments FOR INSERT TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can request appointments"
  ON public.appointments FOR INSERT TO authenticated
  WITH CHECK (true);

CREATE POLICY "Staff can view appointments"
  ON public.appointments FOR SELECT TO authenticated
  USING (public.is_staff(auth.uid()));

CREATE POLICY "Staff can update appointments"
  ON public.appointments FOR UPDATE TO authenticated
  USING (public.is_staff(auth.uid()))
  WITH CHECK (public.is_staff(auth.uid()));

CREATE POLICY "Admins can delete appointments"
  ON public.appointments FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- court_dates: staff read; admins manage
CREATE POLICY "Staff can view court dates"
  ON public.court_dates FOR SELECT TO authenticated
  USING (public.is_staff(auth.uid()));

CREATE POLICY "Admins can create court dates"
  ON public.court_dates FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update court dates"
  ON public.court_dates FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete court dates"
  ON public.court_dates FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
