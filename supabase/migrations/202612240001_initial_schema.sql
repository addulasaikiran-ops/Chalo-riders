-- Chalo Riders initial schema. Review and apply manually only to the approved Supabase project.
-- Additive migration: no existing rows or tables are dropped.
create table if not exists public.admin_users(user_id uuid primary key references auth.users(id) on delete cascade,role text not null default 'admin' check(role in('owner','admin','manager')),display_name text,created_at timestamptz not null default now());
create table if not exists public.vehicles(id text primary key,name text not null,category text not null,status text not null default 'available' check(status in('available','maintenance','unavailable')),sort_order integer not null default 0,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table if not exists public.bookings(id uuid primary key default gen_random_uuid(),customer_name text not null,customer_phone text not null,vehicle_id text references public.vehicles(id) on delete set null,vehicle_name text not null,start_date date not null,end_date date not null,status text not null default 'pending' check(status in('pending','confirmed','rejected','completed','cancelled')),notes text,created_at timestamptz not null default now(),constraint booking_dates_valid check(end_date>=start_date));
create index if not exists bookings_status_created_at_idx on public.bookings(status,created_at desc);
create index if not exists bookings_vehicle_dates_idx on public.bookings(vehicle_id,start_date,end_date);
alter table public.admin_users enable row level security;alter table public.vehicles enable row level security;alter table public.bookings enable row level security;
drop policy if exists "Admins can read own access record" on public.admin_users;
create policy "Admins can read own access record" on public.admin_users for select to authenticated using((select auth.uid())=user_id);
drop policy if exists "Anyone can view available vehicles" on public.vehicles;
create policy "Anyone can view available vehicles" on public.vehicles for select to anon,authenticated using(status='available');
drop policy if exists "Admins can manage vehicles" on public.vehicles;
create policy "Admins can manage vehicles" on public.vehicles for all to authenticated using(exists(select 1 from public.admin_users a where a.user_id=(select auth.uid()))) with check(exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
drop policy if exists "Admins can manage bookings" on public.bookings;
create policy "Admins can manage bookings" on public.bookings for all to authenticated using(exists(select 1 from public.admin_users a where a.user_id=(select auth.uid()))) with check(exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
insert into public.vehicles(id,name,category,status,sort_order) values('suzuki-scooter-01','Suzuki Scooter','Scooter','available',1),('suzuki-scooter-02','Suzuki Scooter','Scooter','available',2),('suzuki-scooter-03','Suzuki Scooter','Scooter','available',3),('pulsar-bike-01','Bajaj Pulsar','Motorcycle','available',4),('thar-jeep-01','Mahindra Thar','Jeep','available',5) on conflict(id) do nothing;
-- After creating the owner in Supabase Auth, add the user's UUID here manually:
-- insert into public.admin_users(user_id,role,display_name) values('AUTH_USER_UUID','owner','Chalo Riders Owner');
