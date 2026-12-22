-- NexBrief: catalogue schema with Row Level Security.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

create extension if not exists pgcrypto;

-- Admins are listed here. Only the database can grant admin rights.
create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_roles enable row level security;

drop policy if exists "admins read own role" on public.admin_roles;
create policy "admins read own role"
  on public.admin_roles for select
  using (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_roles where user_id = auth.uid());
$$;

create table if not exists public.movies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  year int check (year between 1880 and 2100),
  runtime int check (runtime > 0),
  language text,
  country text,
  director text,
  synopsis text,
  genres text[] not null default '{}',
  poster_url text,
  backdrop_url text,
  accent text not null default '#1f3a5f',
  rating numeric(3,1) check (rating between 0 and 10),
  popularity int not null default 0,
  is_featured boolean not null default false,
  download_url text check (download_url is null or download_url ~ '^https://'),
  download_provider text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists movies_popularity_idx on public.movies (popularity desc);
create index if not exists movies_year_idx on public.movies (year desc);

alter table public.movies enable row level security;

drop policy if exists "anyone reads movies" on public.movies;
create policy "anyone reads movies"
  on public.movies for select
  using (true);

drop policy if exists "admins insert movies" on public.movies;
create policy "admins insert movies"
  on public.movies for insert
  with check (public.is_admin());

drop policy if exists "admins update movies" on public.movies;
create policy "admins update movies"
  on public.movies for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins delete movies" on public.movies;
create policy "admins delete movies"
  on public.movies for delete
  using (public.is_admin());

-- After creating your admin user in Authentication > Users, run this with your email:
-- insert into public.admin_roles (user_id)
-- select id from auth.users where email = 'you@example.com'
-- on conflict do nothing;
