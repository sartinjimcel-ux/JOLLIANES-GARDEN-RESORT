-- Demonstration values only. Confirm all rates, capacities, inventory, and photos before production.
insert into public.offers (
  id, name, category, offer_type, side, image_url, description, features,
  rate_amount, rate_unit, max_guests, total_units
)
values
  (
    'couple-room-1', 'COUPLE ROOM 1', 'Couple', 'room', null,
    '/couple-room-1.png',
    'A cozy room with 1 bed, good for 2 guests and suitable for up to 5 guests.',
    array['1 bed', 'Up to 5 guests', 'Private room'], 1200, 'night', 5, 2
  ),
  (
    'couple-room-2', 'COUPLE ROOM 2', 'Couple', 'room', null,
    '/couple-room-2.jpg',
    'A private couple room with a calm setting for two.',
    array['2 guests', 'Private room', 'Comfort bed'], 1200, 'night', 2, 1
  ),
  (
    'ac-room-1', 'AC ROOM 1', 'Air-conditioned', 'room', null,
    '/ac-room-1.png',
    'A bright, air-conditioned room with a comfortable bed, good for 2 and suitable for up to 7 guests. Free breakfast is included for 2 guests.',
    array['Up to 7 guests', 'Free breakfast for 2', 'Air-conditioned'], 1600, 'night', 7, 1
  ),
  (
    'ac-room-2', 'AC ROOM 2', 'Air-conditioned', 'room', null,
    '/ac-room-2.png',
    'A bright air-conditioned room with comfortable beds, good for 2 and suitable for up to 7 guests. Free breakfast is included for 2 guests.',
    array['Up to 7 guests', 'Free breakfast for 2', 'Air-conditioned'], 1600, 'night', 7, 1
  ),
  (
    'ac-room-3', 'AC ROOM 3', 'Air-conditioned', 'room', null,
    '/ac-room-3.png',
    'A comfortable air-conditioned room, good for 2 and suitable for up to 7 guests. Free breakfast is included for 2 guests.',
    array['Up to 7 guests', 'Free breakfast for 2', 'Air-conditioned'], 1600, 'night', 7, 1
  ),
  (
    'ac-room-4', 'AC ROOM 4', 'Air-conditioned', 'room', null,
    'https://picsum.photos/seed/jgr-ac-room-4/1000/700',
    'An air-conditioned room with practical comforts for an overnight stay.',
    array['Up to 3 guests', 'Air-conditioned', 'Private bath'], 2800, 'night', 3, 1
  ),
  (
    'ac-room-5', 'AC ROOM 5', 'Air-conditioned', 'room', null,
    '/ac-room-5.png',
    'A bright, air-conditioned room with a comfortable bed, good for 2 and suitable for up to 7 guests. Free breakfast is included for 2 guests.',
    array['Up to 7 guests', 'Free breakfast for 2', 'Air-conditioned'], 1600, 'night', 7, 1
  ),
  (
    'barkada-room-1', 'ADELFA 1', 'Barkada', 'room', null,
    '/adelfa-1.png',
    'A spacious room good for 6 guests and suitable for up to 10. Includes free breakfast for 2 and limited entrance for 5.',
    array['Good for 6 guests', 'Up to 10 guests', 'Free breakfast for 2', 'Limited entrance for 5'], 1000, 'night', 10, 1
  ),
  (
    'barkada-room-2', 'ADELFA 2', 'Barkada', 'room', null,
    '/adelfa-2.png',
    'A tidy twin room good for 6 guests and suitable for up to 10. Includes free breakfast for 2 and limited entrance for 5.',
    array['Good for 6 guests', 'Up to 10 guests', 'Free breakfast for 2', 'Limited entrance for 5'], 1000, 'night', 10, 1
  ),
  (
    'barkada-room-3', 'ADELFA 3', 'Barkada', 'room', null,
    '/adelfa-3.png',
    'A bright dorm-style room good for 6 guests and suitable for up to 10. Includes free breakfast for 2 and limited entrance for 5.',
    array['Good for 6 guests', 'Up to 10 guests', 'Free breakfast for 2', 'Limited entrance for 5'], 1000, 'night', 10, 1
  ),
  (
    'barkada-room-4', 'ADELFA 4', 'Barkada', 'room', null,
    '/adelfa-4.png',
    'A room with navy mattresses and a patterned curtain, good for 6 guests and suitable for up to 10. Includes free breakfast for 2 and limited entrance for 5.',
    array['Good for 6 guests', 'Up to 10 guests', 'Free breakfast for 2', 'Limited entrance for 5'], 1000, 'night', 10, 1
  ),
  (
    'pinocchio-1', 'PINOCCHIO 1', 'Special', 'room', null,
    '/pinocchio-1.jpg',
    'A spacious room good for 6 guests and suitable for up to 15. Includes free breakfast for 2 and limited entrance for 5.',
    array['Good for 6 guests', 'Up to 15 guests', 'Free breakfast for 2', 'Limited entrance for 5'], 2000, 'night', 15, 1
  ),
  (
    'kurumi-room-1', 'KURUMI ROOM 1', 'Special', 'room', null,
    '/kurumi-room-1.jpg',
    'A welcoming room with comfortable space for family or friends.',
    array['Up to 6 guests', 'Private room', 'Extra space'], 2000, 'night', 6, 1
  ),
  (
    'function-hall-1', 'FUNCTION HALL 1', 'Function hall', 'function_hall', null,
    'https://picsum.photos/seed/jgr-function-hall-1/1000/700',
    'A flexible function hall for celebrations, gatherings, and special events.',
    array['Up to 120 guests', 'Event space', 'By reservation'], 18500, 'event', 120, 1
  ),
  (
    'function-hall-2', 'FUNCTION HALL 2', 'Function hall', 'function_hall', null,
    'https://picsum.photos/seed/jgr-function-hall-2/1000/700',
    'A welcoming hall for family occasions, meetings, and group celebrations.',
    array['Up to 80 guests', 'Event space', 'By reservation'], 15000, 'event', 80, 1
  ),
  (
    'cottage-1', 'COTTAGE 1', 'Cottage', 'cottage', 'right',
    '/cottage-1-6.png',
    'A cottage on the right side of the resort, good for 10 guests and suitable for up to 15.',
    array['Good for 10 guests', 'Up to 15 guests', 'Right side', 'Day use'], 500, 'day', 15, 1
  ),
  (
    'cottage-2', 'COTTAGE 2', 'Cottage', 'cottage', 'right',
    '/cottage-1-6.png',
    'A cottage on the right side of the resort, good for 10 guests and suitable for up to 15.',
    array['Good for 10 guests', 'Up to 15 guests', 'Right side', 'Day use'], 500, 'day', 15, 1
  ),
  (
    'cottage-3', 'COTTAGE 3', 'Cottage', 'cottage', 'right',
    '/cottage-1-6.png',
    'A cottage on the right side of the resort, good for 10 guests and suitable for up to 15.',
    array['Good for 10 guests', 'Up to 15 guests', 'Right side', 'Day use'], 500, 'day', 15, 1
  ),
  (
    'cottage-4', 'COTTAGE 4', 'Cottage', 'cottage', 'right',
    '/cottage-1-6.png',
    'A cottage on the right side of the resort, good for 10 guests and suitable for up to 15.',
    array['Good for 10 guests', 'Up to 15 guests', 'Right side', 'Day use'], 500, 'day', 15, 1
  ),
  (
    'cottage-5', 'COTTAGE 5', 'Cottage', 'cottage', 'right',
    '/cottage-1-6.png',
    'A cottage on the right side of the resort, good for 10 guests and suitable for up to 15.',
    array['Good for 10 guests', 'Up to 15 guests', 'Right side', 'Day use'], 500, 'day', 15, 1
  ),
  (
    'cottage-6', 'COTTAGE 6', 'Cottage', 'cottage', 'right',
    '/cottage-1-6.png',
    'A cottage on the right side of the resort, good for 10 guests and suitable for up to 15.',
    array['Good for 10 guests', 'Up to 15 guests', 'Right side', 'Day use'], 500, 'day', 15, 1
  ),
  (
    'cottage-7', 'COTTAGE 7', 'Cottage', 'cottage', 'left',
    '/cottage-7-11.png',
    'A cottage on the left side of the resort, good for 20 guests and suitable for up to 25',
    array['Good for 20 guests', 'Up to 25 guests', 'Left side', 'Day use'], 800, 'day', 25, 1
  ),
  (
    'cottage-8', 'COTTAGE 8', 'Cottage', 'cottage', 'left',
    '/cottage-7-11.png',
    'A cottage on the left side of the resort, good for 20 guests and suitable for up to 25',
    array['Good for 20 guests', 'Up to 25 guests', 'Left side', 'Day use'], 800, 'day', 25, 1
  ),
  (
    'cottage-9', 'COTTAGE 9', 'Cottage', 'cottage', 'left',
    '/cottage-7-11.png',
    'A cottage on the left side of the resort, good for 20 guests and suitable for up to 25',
    array['Good for 20 guests', 'Up to 25 guests', 'Left side', 'Day use'], 800, 'day', 25, 1
  ),
  (
    'cottage-10', 'COTTAGE 10', 'Cottage', 'cottage', 'left',
    '/cottage-7-11.png',
    'A cottage on the left side of the resort, good for 20 guests and suitable for up to 25',
    array['Good for 20 guests', 'Up to 25 guests', 'Left side', 'Day use'], 800, 'day', 25, 1
  ),
  (
    'cottage-11', 'COTTAGE 11', 'Cottage', 'cottage', 'left',
    '/cottage-7-11.png',
    'A cottage on the left side of the resort, good for 20 guests and suitable for up to 25',
    array['Good for 20 guests', 'Up to 25 guests', 'Left side', 'Day use'], 800, 'day', 25, 1
  )
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  offer_type = excluded.offer_type,
  side = excluded.side,
  image_url = excluded.image_url,
  description = excluded.description,
  features = excluded.features,
  rate_amount = excluded.rate_amount,
  rate_unit = excluded.rate_unit,
  max_guests = excluded.max_guests,
  total_units = excluded.total_units,
  is_active = true;
