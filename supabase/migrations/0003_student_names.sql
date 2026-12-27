-- AI Explorers: optional first names for student accounts.
-- Run after 0001 and 0002: Supabase -> SQL Editor -> New query -> paste -> Run.
--
-- Names live in their own table, apart from `children` (which the browser can read).
-- The name is encrypted by our server before it gets here, with a key the database never sees,
-- so even someone looking at this table sees scrambled text.
-- Under 13: only a parent can add the name, after agreeing to the notice. 13+: the student can.

create table public.student_names (
  child_id uuid primary key references public.children (id) on delete cascade,
  name_encrypted text not null check (length(name_encrypted) < 300),
  updated_at timestamptz not null default now()
);

-- Row-level security on, with no policies on purpose: no browser (student, parent or visitor)
-- can read or change this table. Only our server, using the service-role key, can.
alter table public.student_names enable row level security;
revoke all on public.student_names from anon, authenticated;

-- Deleting a child account (by a parent, by a 13+ student, or by the 1-year cleanup job)
-- deletes the name too, through "on delete cascade" above.
