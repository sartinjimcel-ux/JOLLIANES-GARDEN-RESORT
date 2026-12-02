# Supabase setup

This project currently has no live backend connection. These files prepare the database schema and sample inventory for a Supabase project.

## Create the database

1. Create a Supabase project.
2. In the Supabase Dashboard, open **SQL Editor**.
3. Run [`migrations/20261125150000_resort_inventory.sql`](./migrations/20261125150000_resort_inventory.sql).
4. Run [`seed.sql`](./seed.sql).
5. In **Authentication → Users**, create or invite the account that should manage the resort.
6. Copy that user's UUID and grant the admin role from SQL Editor:

   ```sql
   insert into public.user_roles (user_id, access_level)
   values ('AUTH_USER_UUID', 'admin')
   on conflict (user_id) do update set access_level = excluded.access_level;
   ```

The database exposes `get_offer_availability(check_in, check_out)` for date-based counts and `reserve_offer(offer_id, check_in, check_out, guest_count)` for a signed-in user's atomic 15-minute pending reservation. A confirmed booking blocks its dates; expired pending reservations do not.

## Security notes

- Offers are publicly readable while active. Only users granted the `admin` or `staff` role can manage offers and bookings.
- Customers can only read their own bookings and cancel their own pending booking.
- Reservation creation is done through the database function so concurrent requests cannot reserve the same final unit.
- Do not put a Supabase `service_role` key in the browser or commit it to the repository. The frontend should use only the project URL and publishable/anon key, with Row Level Security enabled.

## Before connecting the frontend

The seed data is illustrative: prices, capacities, inventory counts, and Picsum image URLs must be confirmed or replaced with the resort's actual values and photos. The current frontend still uses browser-local demo inventory and is not connected to these tables. Configure Supabase Auth and provide the project URL plus publishable/anon key before wiring the frontend to live data.
