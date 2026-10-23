-- Staff-facing directory of assignable lawyers (readable by any staff member)
create or replace function public.list_lawyers()
returns table (id uuid, full_name text, email text, title text)
language sql
stable
security definer
set search_path = public
as $$
  select p.id, p.full_name, p.email, p.title
  from public.profiles p
  join public.user_roles ur on ur.user_id = p.user_id
  where public.is_staff(auth.uid())
  order by p.full_name
$$;

GRANT EXECUTE ON FUNCTION public.list_lawyers() TO authenticated;
