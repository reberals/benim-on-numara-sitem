-- World Places member system. Run once in the Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.member_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  email_culture boolean not null default false,
  email_news boolean not null default false,
  push_culture boolean not null default false,
  push_news boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.member_questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  topic text not null,
  message text not null check (char_length(message) between 10 and 5000),
  status text not null default 'new' check (status in ('new','reviewing','answered','closed')),
  created_at timestamptz not null default now()
);
create index if not exists member_questions_user_created_idx on public.member_questions(user_id, created_at desc);

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions(user_id);

create table if not exists public.site_updates (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('culture','news')),
  title text not null check (char_length(title) between 5 and 120),
  summary text not null check (char_length(summary) between 15 and 300),
  body text not null check (char_length(body) between 30 and 6000),
  source_url text not null,
  created_by uuid references auth.users(id) on delete set null,
  published_at timestamptz not null default now()
);
create index if not exists site_updates_published_idx on public.site_updates(published_at desc);

create or replace function public.handle_new_member()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.member_profiles(user_id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', 'Traveler'))
  on conflict (user_id) do update set email = excluded.email;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_member on auth.users;
create trigger on_auth_user_created_member after insert on auth.users
for each row execute procedure public.handle_new_member();

alter table public.member_profiles enable row level security;
alter table public.member_questions enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.site_updates enable row level security;

drop policy if exists "Members read own profile" on public.member_profiles;
create policy "Members read own profile" on public.member_profiles for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Members insert own profile" on public.member_profiles;
create policy "Members insert own profile" on public.member_profiles for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Members update own profile" on public.member_profiles;
create policy "Members update own profile" on public.member_profiles for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Members read own questions" on public.member_questions;
create policy "Members read own questions" on public.member_questions for select to authenticated using (auth.uid() = user_id);
-- No browser insert/update/delete policy for questions. send-question Edge Function validates the session and inserts server-side.

drop policy if exists "Members read own push subscriptions" on public.push_subscriptions;
create policy "Members read own push subscriptions" on public.push_subscriptions for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Members register own push subscriptions" on public.push_subscriptions;
create policy "Members register own push subscriptions" on public.push_subscriptions for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Members update own push subscriptions" on public.push_subscriptions;
create policy "Members update own push subscriptions" on public.push_subscriptions for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Members remove own push subscriptions" on public.push_subscriptions;
create policy "Members remove own push subscriptions" on public.push_subscriptions for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "Anyone reads published member updates" on public.site_updates;
create policy "Anyone reads published member updates" on public.site_updates for select to anon, authenticated using (true);
-- Only the Edge Function using the server secret inserts updates. Never expose a service-role key in browser files.
