-- Cloud-synced personal travel lists. Apply after 202612120001_member_system.sql.
create table if not exists public.member_saved_places (
  user_id uuid not null references auth.users(id) on delete cascade,
  destination_id text not null,
  visited boolean not null default false,
  saved_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, destination_id)
);
alter table public.member_saved_places enable row level security;
drop policy if exists "Members read own saved places" on public.member_saved_places;
create policy "Members read own saved places"
  on public.member_saved_places for select to authenticated
  using (auth.uid() = user_id);
drop policy if exists "Members insert own saved places" on public.member_saved_places;
create policy "Members insert own saved places"
  on public.member_saved_places for insert to authenticated
  with check (auth.uid() = user_id);
drop policy if exists "Members update own saved places" on public.member_saved_places;
create policy "Members update own saved places"
  on public.member_saved_places for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Members delete own saved places" on public.member_saved_places;
create policy "Members delete own saved places"
  on public.member_saved_places for delete to authenticated
  using (auth.uid() = user_id);
