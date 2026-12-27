-- AI Explorers: let students 13 and older make their own account (no parent needed).
-- Run once, after 0001, in the Supabase SQL Editor (paste the contents of this file, then Run).

-- 1. A student account with no parent is a 13+ account. Under-13 accounts still always have one.
--    (Row-level security is unchanged: "parent sees own children" never matches a missing parent.)
alter table public.children alter column parent_id drop not null;

-- 2. Counter for new 13+ accounts per network address (stored scrambled, never the real address).
--    Only the server reads or writes it: RLS on, no policies = no access for anyone else.
create table public.signup_limits (
  key text primary key,
  count int not null default 0,
  window_start timestamptz not null default now()
);
alter table public.signup_limits enable row level security;
