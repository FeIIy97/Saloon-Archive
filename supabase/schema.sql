-- Jürgens Musik-Saloon: records table and access policies
create extension if not exists pgcrypto;

create table if not exists public.records (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  barcode text,
  format text not null check (format in ('Vinyl', 'CD')),
  title text not null,
  artist text not null,
  year integer,
  label text,
  catno text,
  cover_url text,
  tracklist jsonb not null default '[]'::jsonb check (jsonb_typeof(tracklist) = 'array'),
  storage_location text not null default '',
  loaned_to text,
  notes text
);

create index if not exists records_artist_title_idx on public.records (lower(artist), lower(title));
create index if not exists records_barcode_idx on public.records (barcode) where barcode is not null;
create index if not exists records_tracklist_gin_idx on public.records using gin (tracklist jsonb_path_ops);

alter table public.records enable row level security;
-- Table privileges are required in addition to the row-level security policies below.
grant select on public.records to anon, authenticated;
grant insert, update, delete on public.records to authenticated;
drop policy if exists "Public can read records" on public.records;
create policy "Public can read records" on public.records for select to anon, authenticated using (true);
drop policy if exists "Authenticated users can add records" on public.records;
create policy "Authenticated users can add records" on public.records for insert to authenticated with check (true);
drop policy if exists "Authenticated users can update records" on public.records;
create policy "Authenticated users can update records" on public.records for update to authenticated using (true) with check (true);
drop policy if exists "Authenticated users can delete records" on public.records;
create policy "Authenticated users can delete records" on public.records for delete to authenticated using (true);
