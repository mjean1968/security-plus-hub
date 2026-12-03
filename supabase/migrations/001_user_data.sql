-- Per-account storage for the Security+ hub.
-- Row Level Security makes every row readable/writable ONLY by the account that owns it.

-- Small, frequently-updated state: section progress, quiz bests, question stats,
-- settings, and the in-progress exam (so a reload can't escape it).
create table if not exists public.user_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- One row per finished practice exam (score report + full review).
create table if not exists public.exam_attempts (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id         text not null,
  created_at timestamptz not null default now(),
  scaled     int not null,
  data       jsonb not null,
  primary key (user_id, id)
);

alter table public.user_data     enable row level security;
alter table public.exam_attempts enable row level security;

create policy "user_data: read own"   on public.user_data for select using ((select auth.uid()) = user_id);
create policy "user_data: insert own" on public.user_data for insert with check ((select auth.uid()) = user_id);
create policy "user_data: update own" on public.user_data for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "attempts: read own"   on public.exam_attempts for select using ((select auth.uid()) = user_id);
create policy "attempts: insert own" on public.exam_attempts for insert with check ((select auth.uid()) = user_id);
create policy "attempts: update own" on public.exam_attempts for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "attempts: delete own" on public.exam_attempts for delete using ((select auth.uid()) = user_id);
