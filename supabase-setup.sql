-- VEXA ESPORTS: Supabase setup
-- Run this entire script in Supabase SQL Editor.
-- Then create two Auth users for Tati and werbygod in Authentication > Users.
-- Add their UUIDs to public.admins below (replace the two placeholders).

create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  team_name text not null,
  captain text not null,
  contact text not null,
  steam_url text not null,
  player1 text not null,
  player2 text not null,
  player3 text not null,
  player4 text not null,
  player5 text not null,
  player6 text,
  player7 text,
  status text not null default 'pending' check (status in ('pending','approved','rejected'))
);

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null
);

alter table public.applications enable row level security;
alter table public.admins enable row level security;

create or replace function public.is_vexa_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

grant execute on function public.is_vexa_admin() to authenticated;

-- Anyone may submit an application. Public visitors cannot read applications.
drop policy if exists "Public can submit applications" on public.applications;
create policy "Public can submit applications"
on public.applications for insert
to anon, authenticated
with check (status = 'pending');

-- Only the two explicitly listed admins may view and manage submissions.
drop policy if exists "Admins can read applications" on public.applications;
create policy "Admins can read applications"
on public.applications for select
to authenticated
using (public.is_vexa_admin());

drop policy if exists "Admins can update applications" on public.applications;
create policy "Admins can update applications"
on public.applications for update
to authenticated
using (public.is_vexa_admin())
with check (public.is_vexa_admin());

drop policy if exists "Admins can read admin list" on public.admins;
create policy "Admins can read admin list"
on public.admins for select
to authenticated
using (user_id = auth.uid());

-- After creating the two Auth users, run:
-- insert into public.admins (user_id, display_name)
-- values ('UUID_OF_TATI', 'Tati'), ('UUID_OF_WERBYGOD', 'werbygod');
