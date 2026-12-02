create table public.offers (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  name text not null unique,
  category text not null check (
    category in ('Couple', 'Air-conditioned', 'Barkada', 'Special', 'Function hall', 'Cottage')
  ),
  offer_type text not null check (offer_type in ('room', 'cottage', 'function_hall')),
  side text check (side in ('right', 'left')),
  image_url text not null,
  description text not null,
  features text[] not null default array[]::text[],
  rate_amount integer not null check (rate_amount >= 0),
  rate_unit text not null check (rate_unit in ('night', 'day', 'event')),
  max_guests integer not null check (max_guests > 0),
  total_units integer not null check (total_units > 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cottage_side_required check (
    (offer_type = 'cottage' and side is not null)
    or (offer_type <> 'cottage' and side is null)
  )
);

create table public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  access_level text not null check (access_level in ('admin', 'staff')),
  created_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  offer_id text not null references public.offers (id),
  user_id uuid not null references auth.users (id) on delete cascade,
  check_in date not null,
  check_out date not null,
  guest_count integer not null check (guest_count > 0),
  status text not null default 'pending' check (
    status in ('pending', 'confirmed', 'cancelled')
  ),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint booking_dates_valid check (check_out > check_in),
  constraint pending_booking_expires check (status <> 'pending' or expires_at is not null)
);

create index bookings_offer_dates_idx
  on public.bookings (offer_id, check_in, check_out)
  where status in ('pending', 'confirmed');
create index bookings_user_created_idx
  on public.bookings (user_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = pg_catalog, public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger offers_set_updated_at
before update on public.offers
for each row execute function public.set_updated_at();

create trigger bookings_set_updated_at
before update on public.bookings
for each row execute function public.set_updated_at();

create or replace function public.has_staff_access()
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public, pg_temp
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and access_level in ('admin', 'staff')
  );
$$;

revoke all on function public.has_staff_access() from public;
grant execute on function public.has_staff_access() to anon, authenticated;

alter table public.offers enable row level security;
alter table public.user_roles enable row level security;
alter table public.bookings enable row level security;

grant usage on schema public to anon, authenticated;
revoke all on public.offers, public.user_roles, public.bookings from public, anon, authenticated;
grant select on public.offers to anon, authenticated;
grant insert, update, delete on public.offers to authenticated;
grant select on public.user_roles to authenticated;
grant select, insert, update on public.bookings to authenticated;

create policy "Anyone can read active offers; staff can read all"
  on public.offers for select
  to anon, authenticated
  using (is_active or public.has_staff_access());

create policy "Staff can manage offers"
  on public.offers for all
  to authenticated
  using (public.has_staff_access())
  with check (public.has_staff_access());

create policy "Users can read their own role; staff can read all roles"
  on public.user_roles for select
  to authenticated
  using (user_id = auth.uid() or public.has_staff_access());

create policy "Users can read their own bookings; staff can read all bookings"
  on public.bookings for select
  to authenticated
  using (user_id = auth.uid() or public.has_staff_access());

create policy "Users can cancel their own pending bookings"
  on public.bookings for update
  to authenticated
  using (user_id = auth.uid() and status = 'pending')
  with check (user_id = auth.uid() and status = 'cancelled');

create policy "Staff can manage bookings"
  on public.bookings for all
  to authenticated
  using (public.has_staff_access())
  with check (public.has_staff_access());

create or replace function public.get_offer_availability(
  p_check_in date,
  p_check_out date
)
returns table (offer_id text, available_units integer)
language plpgsql
stable
security definer
set search_path = pg_catalog, public, pg_temp
as $$
begin
  if p_check_in is null or p_check_out is null or p_check_in < current_date or p_check_out <= p_check_in then
    raise exception using
      errcode = '22023',
      message = 'Choose a future check-in date and a later check-out date.';
  end if;

  return query
    select
      o.id,
      greatest(0, o.total_units - count(b.id)::integer)
    from public.offers as o
    left join public.bookings as b
      on b.offer_id = o.id
      and b.check_in < p_check_out
      and p_check_in < b.check_out
      and (
        b.status = 'confirmed'
        or (b.status = 'pending' and b.expires_at > now())
      )
    where o.is_active
    group by o.id, o.total_units;
end;
$$;

create or replace function public.reserve_offer(
  p_offer_id text,
  p_check_in date,
  p_check_out date,
  p_guest_count integer
)
returns public.bookings
language plpgsql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_offer public.offers%rowtype;
  v_reserved_units integer;
  v_booking public.bookings%rowtype;
begin
  if v_user_id is null then
    raise exception using errcode = '28000', message = 'Sign in before creating a booking.';
  end if;

  if p_check_in is null
    or p_check_out is null
    or p_check_in < current_date
    or p_check_out <= p_check_in
    or p_guest_count is null
    or p_guest_count < 1
  then
    raise exception using errcode = '22023', message = 'The booking details are invalid.';
  end if;

  select *
    into v_offer
    from public.offers
    where id = p_offer_id and is_active
    for update;

  if not found then
    raise exception using errcode = 'P0002', message = 'This offer is not available.';
  end if;

  if p_guest_count > v_offer.max_guests then
    raise exception using errcode = '22023', message = 'The guest count exceeds this offer capacity.';
  end if;

  select count(*)::integer
    into v_reserved_units
    from public.bookings as b
    where b.offer_id = p_offer_id
      and b.check_in < p_check_out
      and p_check_in < b.check_out
      and (
        b.status = 'confirmed'
        or (b.status = 'pending' and b.expires_at > now())
      );

  if v_reserved_units >= v_offer.total_units then
    raise exception using errcode = 'P0001', message = 'No units remain for these dates.';
  end if;

  insert into public.bookings (
    offer_id,
    user_id,
    check_in,
    check_out,
    guest_count,
    status,
    expires_at
  )
  values (
    p_offer_id,
    v_user_id,
    p_check_in,
    p_check_out,
    p_guest_count,
    'pending',
    now() + interval '15 minutes'
  )
  returning * into v_booking;

  return v_booking;
end;
$$;

revoke all on function public.get_offer_availability(date, date) from public;
revoke all on function public.reserve_offer(text, date, date, integer) from public;
grant execute on function public.get_offer_availability(date, date) to anon, authenticated;
grant execute on function public.reserve_offer(text, date, date, integer) to authenticated;
