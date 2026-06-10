-- Migration: five daily challenges per day ("slots" 0–4).
-- Results are now unique per (date, slot, device); aggregates are per slot.
-- Apply after 0001_results.sql.

alter table public.results
  add column if not exists slot smallint not null default 0 check (slot between 0 and 4);

alter table public.results
  drop constraint if exists results_puzzle_date_device_id_key;

alter table public.results
  add constraint results_date_slot_device_key unique (puzzle_date, slot, device_id);

-- Replace the write RPC with a slot-aware version.
drop function if exists public.record_result(date, uuid, boolean, smallint);
create or replace function public.record_result(
  p_date date,
  p_slot smallint,
  p_device uuid,
  p_won boolean,
  p_hints smallint
) returns void
language sql
security definer
set search_path = public
as $$
  insert into public.results (puzzle_date, slot, device_id, won, hints_used)
  select p_date, least(greatest(p_slot, 0), 4), p_device, p_won, least(greatest(p_hints, 1), 5)
  where p_date = (now() at time zone 'utc')::date
  on conflict (puzzle_date, slot, device_id) do nothing;
$$;

-- Replace the read RPC with a slot-aware version.
drop function if exists public.daily_aggregate(date);
create or replace function public.daily_aggregate(p_date date, p_slot smallint)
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
  ) from public.results where puzzle_date = p_date and slot = p_slot;
$$;

grant execute on function public.record_result(date, smallint, uuid, boolean, smallint) to anon;
grant execute on function public.daily_aggregate(date, smallint) to anon;
