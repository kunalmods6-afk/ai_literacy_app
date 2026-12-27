-- AI Explorers: student accounts with parental consent.
-- Run this once in the Supabase dashboard (SQL Editor -> New query -> paste -> Run).
--
-- Who is who:
--   * A PARENT is a Supabase Auth user who signed in with an email link.
--   * A CHILD is a Supabase Auth user the server creates for the parent. It has no real email
--     (a made-up address that can never receive mail) and signs in with nickname + PIN.
-- Row-level security (RLS) is on for every table: a parent sees only their own children,
-- a child sees only their own data. Creating, deleting and PIN changes go through the server.

-- 1. Parent consent records (a legal record of who agreed, to which notice, and when).
create table public.parent_consents (
  parent_id uuid primary key references auth.users (id) on delete cascade,
  notice_version text not null,
  consented_at timestamptz not null default now()
);

-- 2. Child profiles. No name, birthday, school or email: just the site-picked nickname.
create table public.children (
  id uuid primary key references auth.users (id) on delete cascade,
  parent_id uuid not null references auth.users (id) on delete cascade,
  nickname text not null unique check (nickname ~ '^[A-Z][a-z]+[A-Z][a-z]+[1-9][0-9]{2}$'),
  created_at timestamptz not null default now(),
  last_active_at timestamptz not null default now()
);
create index children_parent_idx on public.children (parent_id);

-- 3. Each child's saved progress, quiz scores and streak, as one small JSON document.
create table public.saved_data (
  child_id uuid primary key references public.children (id) on delete cascade,
  data jsonb not null default '{}'::jsonb check (octet_length(data::text) < 20000),
  updated_at timestamptz not null default now()
);

-- 4. Wrong-PIN counter per nickname. Only the server reads or writes it (no policies = no access).
create table public.login_locks (
  nickname text primary key,
  failures int not null default 0,
  locked_until timestamptz
);

alter table public.parent_consents enable row level security;
alter table public.children enable row level security;
alter table public.saved_data enable row level security;
alter table public.login_locks enable row level security;

-- True when the signed-in user is a child account (children can't act as parents).
create function public.is_child() returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.children where id = auth.uid()) $$;

-- parent_consents: a parent can read and record their own consent. Children can't.
create policy "parent reads own consent" on public.parent_consents
  for select to authenticated using (parent_id = auth.uid());
create policy "parent records own consent" on public.parent_consents
  for insert to authenticated with check (parent_id = auth.uid() and not public.is_child());
create policy "parent updates own consent" on public.parent_consents
  for update to authenticated using (parent_id = auth.uid()) with check (parent_id = auth.uid());

-- children: a parent sees their children; a child sees their own profile. Changes: server only.
create policy "parent sees own children" on public.children
  for select to authenticated using (parent_id = auth.uid());
create policy "child sees own profile" on public.children
  for select to authenticated using (id = auth.uid());

-- saved_data: a child reads and writes their own; a parent can review their child's.
create policy "child reads own data" on public.saved_data
  for select to authenticated using (child_id = auth.uid());
create policy "child creates own data" on public.saved_data
  for insert to authenticated with check (child_id = auth.uid());
create policy "child updates own data" on public.saved_data
  for update to authenticated using (child_id = auth.uid()) with check (child_id = auth.uid());
create policy "parent reviews child data" on public.saved_data
  for select to authenticated
  using (exists (select 1 from public.children c where c.id = child_id and c.parent_id = auth.uid()));

-- Saving data marks the child as active (used by the delete-after-a-year rule below).
create function public.touch_child() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  new.updated_at := now();
  update public.children set last_active_at = now() where id = new.child_id;
  return new;
end $$;
create trigger saved_data_touch before insert or update on public.saved_data
  for each row execute function public.touch_child();

-- Data retention (see the privacy policy). Both delete Auth users, which cascades to every table.
-- a) A parent who signed in but never gave consent: delete their email after 7 days.
create function public.purge_unconsented_parents() returns void
language sql security definer set search_path = public, auth
as $$
  delete from auth.users u
  where u.created_at < now() - interval '7 days'
    and not exists (select 1 from public.parent_consents c where c.parent_id = u.id)
    and not exists (select 1 from public.children k where k.id = u.id);
$$;

-- b) A child account nobody has used for a year: delete it and its data.
create function public.purge_inactive_children() returns void
language sql security definer set search_path = public, auth
as $$
  delete from auth.users u
  using public.children k
  where k.id = u.id and k.last_active_at < now() - interval '1 year';
$$;

-- Only the server (service role) may run the purge functions.
revoke execute on function public.purge_unconsented_parents() from public, anon, authenticated;
revoke execute on function public.purge_inactive_children() from public, anon, authenticated;

-- To run them every night automatically: Dashboard -> Database -> Extensions -> enable "pg_cron",
-- then run these two lines once:
--   select cron.schedule('purge-unconsented-parents', '0 8 * * *', 'select public.purge_unconsented_parents()');
--   select cron.schedule('purge-inactive-children',   '15 8 * * *', 'select public.purge_inactive_children()');
