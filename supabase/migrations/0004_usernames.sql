-- AI Explorers: students choose their own username instead of getting a random nickname.
-- Run after 0001-0003: Supabase -> SQL Editor -> New query -> paste -> Run.
-- The column keeps its old name, "nickname", so existing accounts keep working unchanged.

-- 1. Replace the old rule (two words from our lists + 3 digits) with the username rule:
--    3 to 16 letters, numbers or _. Existing nicknames like BraveOtter482 already fit it.
alter table public.children drop constraint if exists children_nickname_check;
alter table public.children add constraint children_username_format
  check (nickname ~ '^[A-Za-z0-9_]{3,16}$');

-- 2. Capital letters don't count: "Maya_Cat" and "maya_cat" are the same username.
--    The database keeps a lowercase copy and won't allow two of the same.
alter table public.children
  add column username_lower text generated always as (lower(nickname)) stored;
alter table public.children add constraint children_username_lower_unique unique (username_lower);
