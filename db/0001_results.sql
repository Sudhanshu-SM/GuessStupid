-- Applied to Supabase project "guessstupid" on 2026-06-10 (migration: results_and_aggregates).
-- Kept in-repo as the source of truth for the schema.

create table if not exists public.results (
  id bigint generated always as identity primary key,
  puzzle_date date not null,
  device_id uuid not null,
  won boolean not null,
  hints_used smallint not null check (hints_used between 1 and 5),
  created_at timestamptz not null default now(),
  unique (puzzle_date, device_id)
);

alter table public.results enable row level security;

-- Write path: only via RPC, only for today's puzzle (UTC). Idempotent per device/day.
create or replace function public.record_result(
  p_date date,
  p_device uuid,
  p_won boolean,
  p_hints smallint
) returns void
language sql
security definer
set search_path = public
as $$
  insert into public.results (puzzle_date, device_id, won, hints_used)
  select p_date, p_device, p_won, least(greatest(p_hints, 1), 5)
  where p_date = (now() at time zone 'utc')::date
  on conflict (puzzle_date, device_id) do nothing;
$$;

-- Read path: aggregates only; individual rows are never exposed.
create or replace function public.daily_aggregate(p_date date)
returns json
language sql
stable
security definer
set search_path = public
as $$
  select json_build_object(
    'players', count(*),
    'wins', count(*) filter (where won),
    'dist', json_build_array(
      count(*) filter (where won and hints_used = 1),
      count(*) filter (where won and hints_used = 2),
      count(*) filter (where won and hints_used = 3),
      count(*) filter (where won and hints_used = 4),
      count(*) filter (where won and hints_used = 5)
    )
  ) from public.results where puzzle_date = p_date;
$$;

revoke all on table public.results from anon, authenticated;
grant execute on function public.record_result(date, uuid, boolean, smallint) to anon;
grant execute on function public.daily_aggregate(date) to anon;
