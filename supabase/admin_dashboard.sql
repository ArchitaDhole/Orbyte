-- Orbyte admin dashboard: database security migration
-- Run once in Supabase Dashboard > SQL Editor, BEFORE deploying the new website.
--
-- STEP 1 (optional but recommended): see what you have now, and save the output.
--   select policyname, cmd, roles, qual, with_check from pg_policies
--     where schemaname = 'public' and tablename = 'enquiries';
--   select status, count(*) from public.enquiries group by status;
--
-- What this changes:
--   * adds public.admin_users and public.is_admin()
--   * REPLACES every existing policy on public.enquiries
--   * visitors can only submit; only admins can read and change the status
--   * status becomes one of: New, Contacted, In Progress, Completed
-- It runs in one transaction: if anything fails, nothing changes.

begin;

-- Who may use the dashboard
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Remove old policies and old status rules
do $$
declare
  item record;
begin
  for item in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'enquiries'
  loop
    execute format('drop policy %I on public.enquiries', item.policyname);
  end loop;

  for item in
    select c.conname
    from pg_constraint c
    join pg_attribute a on a.attrelid = c.conrelid and a.attnum = any (c.conkey)
    where c.conrelid = 'public.enquiries'::regclass
      and c.contype = 'c' and a.attname = 'status'
  loop
    execute format('alter table public.enquiries drop constraint %I', item.conname);
  end loop;
end $$;

-- Status column
alter table public.enquiries add column if not exists status text;
alter table public.enquiries alter column status drop default;
alter table public.enquiries alter column status type text using status::text;

-- Tidy up spellings. Any other value is left alone and makes the migration
-- stop at the constraint below, so nothing is overwritten by guesswork.
update public.enquiries
set status = case lower(translate(coalesce(status, ''), '_-', '  '))
  when '' then 'New'
  when 'new' then 'New'
  when 'contacted' then 'Contacted'
  when 'in progress' then 'In Progress'
  when 'completed' then 'Completed'
  else status
end;

alter table public.enquiries alter column status set default 'New';
alter table public.enquiries alter column status set not null;
alter table public.enquiries
  add constraint enquiries_status_check
  check (status in ('New', 'Contacted', 'In Progress', 'Completed'));

-- Table privileges
alter table public.enquiries enable row level security;
revoke all on public.enquiries from public, anon, authenticated;

grant insert (name, email, phone, project_type, budget, message)
  on public.enquiries to anon, authenticated;
grant select on public.enquiries to authenticated;
grant update (status) on public.enquiries to authenticated;

-- Row Level Security
create policy "Anyone can submit an enquiry"
  on public.enquiries for insert to anon, authenticated
  with check (status = 'New');

create policy "Admins can read enquiries"
  on public.enquiries for select to authenticated
  using ((select public.is_admin()));

create policy "Admins can update enquiries"
  on public.enquiries for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- Authorize the admin account (the one the old /admin page allowed).
-- The user must already exist under Authentication > Users.
insert into public.admin_users (user_id)
select id from auth.users where lower(email) = 'architamdhole@gmail.com'
on conflict do nothing;

commit;

-- Check: this must return exactly your admin account.
select u.email from public.admin_users a join auth.users u on u.id = a.user_id;
