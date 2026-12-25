-- Editable prices and public availability. Run after the initial schema.
create table if not exists public.model_rates(
  model text primary key,
  weekday_rate integer check(weekday_rate between 1 and 100000),
  weekend_rate integer check(weekend_rate between 1 and 100000),
  updated_at timestamptz not null default now(),
  constraint both_rates_or_neither check((weekday_rate is null)=(weekend_rate is null))
);
alter table public.model_rates enable row level security;
grant select on public.model_rates to anon, authenticated;
grant insert, update on public.model_rates to authenticated;
drop policy if exists "Anyone can read rates" on public.model_rates;
create policy "Anyone can read rates" on public.model_rates for select to anon,authenticated using(true);
drop policy if exists "Admins can manage rates" on public.model_rates;
create policy "Admins can manage rates" on public.model_rates for all to authenticated
  using(exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())))
  with check(exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
insert into public.model_rates(model,weekday_rate,weekend_rate) values
  ('Suzuki Scooter',80,100),('Bajaj Pulsar',100,120),('Mahindra Thar',null,null)
on conflict(model) do nothing;

-- Returns only vehicle ids and dates, never customer details.
create or replace function public.busy_dates()
returns table(vehicle_id text, start_date date, end_date date)
language sql stable security definer set search_path = ''
as $$
  select b.vehicle_id, b.start_date, b.end_date from public.bookings b
  where b.status in ('pending','confirmed')
    and b.end_date >= (now() at time zone 'Asia/Kolkata')::date
$$;
revoke all on function public.busy_dates() from public;
grant execute on function public.busy_dates() to anon, authenticated;
