create extension if not exists "pgcrypto";

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  audience text not null,
  message text not null,
  author_id uuid references auth.users(id) on delete set null,
  author_email text,
  created_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  class_name text not null,
  resource_type text not null,
  description text not null,
  link_url text,
  author_id uuid references auth.users(id) on delete set null,
  author_email text,
  created_at timestamptz not null default now()
);

alter table public.announcements enable row level security;
alter table public.resources enable row level security;

drop policy if exists "Teachers can read announcements" on public.announcements;
drop policy if exists "Teachers can create announcements" on public.announcements;
drop policy if exists "Teachers can delete own announcements" on public.announcements;
drop policy if exists "Teachers can read resources" on public.resources;
drop policy if exists "Teachers can create resources" on public.resources;
drop policy if exists "Teachers can delete own resources" on public.resources;

create policy "Teachers can read announcements"
on public.announcements for select
to authenticated
using (true);

create policy "Teachers can create announcements"
on public.announcements for insert
to authenticated
with check (auth.uid() = author_id);

create policy "Teachers can delete own announcements"
on public.announcements for delete
to authenticated
using (auth.uid() = author_id);

create policy "Teachers can read resources"
on public.resources for select
to authenticated
using (true);

create policy "Teachers can create resources"
on public.resources for insert
to authenticated
with check (auth.uid() = author_id);

create policy "Teachers can delete own resources"
on public.resources for delete
to authenticated
using (auth.uid() = author_id);

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'announcements'
  ) then
    alter publication supabase_realtime add table public.announcements;
  end if;

  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'resources'
  ) then
    alter publication supabase_realtime add table public.resources;
  end if;
end $$;
