import { useEffect, useMemo, useState } from "react";

type Page = "home" | "stays" | "booking" | "dashboard" | "feedback" | "auth";
type AuthMode = "signin" | "signup";
type PaymentMethod = "Card" | "GCash" | "PayMaya";
type DemoUser = { name: string; email: string };
type DemoAccount = DemoUser & { password: string };
type Reservation = {
  id: string;
  stayId: number;
  checkIn: string;
  checkOut: string;
  confirmation: string;
  guestCount?: number;
  guestName?: string;
  guestEmail?: string;
  cancelled?: boolean;
};
type InventoryState = {
  reservations: Reservation[];
  error: string;
};
type SearchCriteria = {
  checkIn: string;
  checkOut: string;
  guests: number;
};
type Stay = {
  id: number;
  name: string;
  category:
    | "Couple"
    | "Air-conditioned"
    | "Barkada"
    | "Special"
    | "Function hall"
    | "Cottage";
  side?: "Right" | "Left";
  type: "Room" | "Cottage" | "Convention hall";
  image: string;
  price: number;
  unit: string;
  guests: number;
  remaining: number;
  description: string;
  features: string[];
};

const photos = {
  hero: "/pool-resort-background.jpg",
  room: "https://picsum.photos/seed/garden-deluxe-room/1000/700",
  cottage: "https://picsum.photos/seed/tropical-day-cottage/1000/700",
  hall: "https://picsum.photos/seed/palmera-convention-hall/1000/700",
  pool: "https://picsum.photos/seed/jolliannes-pool/1000/700",
};

// Sample inventory for this front-end prototype; live availability requires a booking service.
const stays: Stay[] = [
  {
    id: 1,
    name: "COUPLE ROOM 1",
    category: "Couple",
    type: "Room",
    image: "/couple-room-1.png",
    price: 1200,
    unit: "night",
    guests: 5,
    remaining: 2,
    description: "A cozy room with 1 bed, good for 2 guests and suitable for up to 5 guests.",
    features: ["1 bed", "Up to 5 guests", "Private room"],
  },
  {
    id: 2,
    name: "COUPLE ROOM 2",
    category: "Couple",
    type: "Room",
    image: "/couple-room-2.jpg",
    price: 1200,
    unit: "night",
    guests: 2,
    remaining: 1,
    description: "A private couple room with a calm setting for two.",
    features: ["2 guests", "Private room", "Comfort bed"],
  },
  {
    id: 3,
    name: "AC ROOM 1",
    category: "Air-conditioned",
    type: "Room",
    image: "/ac-room-1.png",
    price: 1600,
    unit: "night",
    guests: 7,
    remaining: 1,
    description: "A bright, air-conditioned room with a comfortable bed, good for 2 and suitable for up to 7 guests. Free breakfast is included for 2 guests.",
    features: ["Up to 7 guests", "Free breakfast for 2", "Air-conditioned"],
  },
  {
    id: 4,
    name: "AC ROOM 2",
    category: "Air-conditioned",
    type: "Room",
    image: "/ac-room-2.png",
    price: 1600,
    unit: "night",
    guests: 7,
    remaining: 1,
    description: "A bright air-conditioned room with comfortable beds, good for 2 and suitable for up to 7 guests. Free breakfast is included for 2 guests.",
    features: ["Up to 7 guests", "Free breakfast for 2", "Air-conditioned"],
  },
  {
    id: 5,
    name: "AC ROOM 3",
    category: "Air-conditioned",
    type: "Room",
    image: "/ac-room-3.png",
    price: 1600,
    unit: "night",
    guests: 7,
    remaining: 1,
    description: "A comfortable air-conditioned room, good for 2 and suitable for up to 7 guests. Free breakfast is included for 2 guests.",
    features: ["Up to 7 guests", "Free breakfast for 2", "Air-conditioned"],
  },
  {
    id: 6,
    name: "AC ROOM 4",
    category: "Air-conditioned",
    type: "Room",
    image: "https://picsum.photos/seed/jgr-ac-room-4/1000/700",
    price: 2800,
    unit: "night",
    guests: 3,
    remaining: 1,
    description: "An air-conditioned room with practical comforts for an overnight stay.",
    features: ["Up to 3 guests", "Air-conditioned", "Private bath"],
  },
  {
    id: 7,
    name: "AC ROOM 5",
    category: "Air-conditioned",
    type: "Room",
    image: "/ac-room-5.png",
    price: 1600,
    unit: "night",
    guests: 7,
    remaining: 1,
    description: "A bright, air-conditioned room with a comfortable bed, good for 2 and suitable for up to 7 guests. Free breakfast is included for 2 guests.",
    features: ["Up to 7 guests", "Free breakfast for 2", "Air-conditioned"],
  },
  ...(["ADELFA 1", "ADELFA 2", "ADELFA 3", "ADELFA 4"].map(
    (name, index): Stay => ({
      id: 8 + index,
      name,
      category: "Barkada",
      type: "Room",
      image:
        index === 0
          ? "/adelfa-1.png"
          : index === 1
            ? "/adelfa-2.png"
            : index === 2
              ? "/adelfa-3.png"
              : "/adelfa-4.png",
      price: 1000,
      unit: "night",
      guests: 10,
      remaining: 1,
      description:
        index === 0
          ? "A spacious room good for 6 guests and suitable for up to 10. Includes free breakfast for 2 and limited entrance for 5."
          : index === 1
            ? "A tidy twin room good for 6 guests and suitable for up to 10. Includes free breakfast for 2 and limited entrance for 5."
            : index === 2
              ? "A bright dorm-style room good for 6 guests and suitable for up to 10. Includes free breakfast for 2 and limited entrance for 5."
              : "A room with navy mattresses and a patterned curtain, good for 6 guests and suitable for up to 10. Includes free breakfast for 2 and limited entrance for 5.",
      features: ["Good for 6 guests", "Up to 10 guests", "Free breakfast for 2", "Limited entrance for 5"],
    }),
  )),
  {
    id: 12,
    name: "PINOCCHIO 1",
    category: "Special",
    type: "Room",
    image: "/pinocchio-1.jpg",
    price: 2000,
    unit: "night",
    guests: 15,
    remaining: 1,
    description: "A spacious room good for 6 guests and suitable for up to 15. Includes free breakfast for 2 and limited entrance for 5.",
    features: ["Good for 6 guests", "Up to 15 guests", "Free breakfast for 2", "Limited entrance for 5"],
  },
  {
    id: 13,
    name: "KURUMI ROOM 1",
    category: "Special",
    type: "Room",
    image: "/kurumi-room-1.jpg",
    price: 2000,
    unit: "night",
    guests: 6,
    remaining: 1,
    description: "A welcoming room with comfortable space for family or friends.",
    features: ["Up to 6 guests", "Private room", "Extra space"],
  },
  {
    id: 14,
    name: "FUNCTION HALL 1",
    category: "Function hall",
    type: "Convention hall",
    image: "https://picsum.photos/seed/jgr-function-hall-1/1000/700",
    price: 18500,
    unit: "event",
    guests: 120,
    remaining: 1,
    description: "A flexible function hall for celebrations, gatherings, and special events.",
    features: ["Up to 120 guests", "Event space", "By reservation"],
  },
  {
    id: 15,
    name: "FUNCTION HALL 2",
    category: "Function hall",
    type: "Convention hall",
    image: "https://picsum.photos/seed/jgr-function-hall-2/1000/700",
    price: 15000,
    unit: "event",
    guests: 80,
    remaining: 1,
    description: "A welcoming hall for family occasions, meetings, and group celebrations.",
    features: ["Up to 80 guests", "Event space", "By reservation"],
  },
  ...Array.from({ length: 11 }, (_, index): Stay => {
    const side = index < 6 ? "Right" : "Left";
    const number = index + 1;
    return {
      id: 16 + index,
      name: `COTTAGE ${number}`,
      category: "Cottage",
      side,
      type: "Cottage",
      image:
        index < 6
          ? "/cottage-1-6.png"
          : "/cottage-7-11.png",
      price: index < 6 ? 500 : 800,
      unit: "day",
      guests: index < 6 ? 15 : 25,
      remaining: 1,
      description:
        index < 6
          ? `A cottage on the ${side.toLowerCase()} side of the resort, good for 10 guests and suitable for up to 15.`
          : `A cottage on the ${side.toLowerCase()} side of the resort, good for 20 guests and suitable for up to 25`,
      features:
        index < 6
          ? ["Good for 10 guests", "Up to 15 guests", `${side} side`, "Day use"]
          : ["Good for 20 guests", "Up to 25 guests", `${side} side`, "Day use"],
    };
  }),
];

const inventoryStorageKey = "jolliannes-demo-reservations";

function getDefaultSearchCriteria(): SearchCriteria {
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 1);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkOut.getDate() + 2);
  const toDateInput = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  return { checkIn: toDateInput(checkIn), checkOut: toDateInput(checkOut), guests: 2 };
}

function loadInventory(): InventoryState {
  try {
    const saved = window.localStorage.getItem(inventoryStorageKey);
    if (!saved) return { reservations: [], error: "" };
    const parsed: unknown = JSON.parse(saved);
    if (
      !Array.isArray(parsed) ||
      parsed.some(
        (reservation) =>
          typeof reservation.id !== "string" ||
          typeof reservation.stayId !== "number" ||
          typeof reservation.checkIn !== "string" ||
          typeof reservation.checkOut !== "string" ||
          typeof reservation.confirmation !== "string" ||
          (reservation.guestCount !== undefined && typeof reservation.guestCount !== "number") ||
          (reservation.guestName !== undefined && typeof reservation.guestName !== "string") ||
          (reservation.guestEmail !== undefined && typeof reservation.guestEmail !== "string") ||
          (reservation.cancelled !== undefined && typeof reservation.cancelled !== "boolean"),
      )
    ) {
      throw new Error("Saved demo availability has an invalid format.");
    }
    return { reservations: parsed as Reservation[], error: "" };
  } catch (error) {
    console.error("Could not load demo availability.", error);
    return {
      reservations: [],
      error: "Demo availability could not be loaded. Please refresh the page and try again.",
    };
  }
}

function availableUnits(stay: Stay, criteria: SearchCriteria, reservations: Reservation[]) {
  const reserved = reservations.filter(
    (reservation) =>
      reservation.stayId === stay.id &&
      reservation.checkIn < criteria.checkOut &&
      criteria.checkIn < reservation.checkOut,
  ).length;
  return Math.max(0, stay.remaining - reserved);
}

function formatDateRange(criteria: SearchCriteria) {
  const formatter = new Intl.DateTimeFormat("en-PH", { month: "short", day: "numeric" });
  const checkIn = new Date(`${criteria.checkIn}T12:00:00`);
  const checkOut = new Date(`${criteria.checkOut}T12:00:00`);
  return `${formatter.format(checkIn)}–${formatter.format(checkOut)}, ${checkIn.getFullYear()}`;
}

function isValidCardNumber(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let doubleDigit = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    doubleDigit = !doubleDigit;
  }
  return sum % 10 === 0;
}

function isFutureExpiry(value: string) {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.7-3.7" />
      </>
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" />
        <path d="M9 3v15M15 6v15" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    x: <path d="m6 6 12 12M18 6 6 18" />,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" />,
    upload: (
      <>
        <path d="M12 16V4m-4 4 4-4 4 4" />
        <path d="M5 15v4h14v-4" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 4C10 4 4 9 4 17c4-4 8-6 14-7" />
        <path d="M4 20c3-7 8-10 16-16" />
      </>
    ),
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    message: (
      <>
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Header({
  page,
  navigate,
  onAuth,
  user,
  onSignOut,
}: {
  page: Page;
  navigate: (p: Page) => void;
  onAuth: (mode: AuthMode) => void;
  user: DemoUser | null;
  onSignOut: () => void;
}) {
  const [open, setOpen] = useState(false);
  const links: [Page, string][] = [
    ["home", "Home"],
    ["stays", "Stay & gather"],
    ["dashboard", "My bookings"],
    ["feedback", "Feedback"],
  ];
  return (
    <header className="header">
      <div className="nav-shell">
        <button
          className="brand"
          onClick={() => navigate("home")}
          aria-label="Jollianes Garden Resort home"
        >
          <span className="brand-mark">
            <Icon name="leaf" size={22} />
          </span>
          <span>
            <b>Jollianes</b>
            <small>GARDEN RESORT</small>
          </span>
        </button>
        <nav className={open ? "nav-links open" : "nav-links"} id="primary-navigation">
          {links.map(([key, label]) => (
            <button
              key={key}
              className={page === key ? "active" : ""}
              onClick={() => {
                navigate(key);
                setOpen(false);
              }}
            >
              {label}
            </button>
          ))}
          {user ? (
            <>
              <span className="nav-user">Hi, {user.name.split(" ")[0]}</span>
              <button
                className="auth-link"
                onClick={() => {
                  onSignOut();
                  setOpen(false);
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <button
                className="auth-link"
                onClick={() => {
                  onAuth("signin");
                  setOpen(false);
                }}
              >
                Sign in
              </button>
              <button
                className="auth-signup"
                onClick={() => {
                  onAuth("signup");
                  setOpen(false);
                }}
              >
                Create account
              </button>
            </>
          )}
          <button
            className="nav-cta"
            onClick={() => {
              navigate("stays");
              setOpen(false);
            }}
          >
            Check availability
          </button>
        </nav>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <Icon name={open ? "x" : "menu"} />
        </button>
      </div>
    </header>
  );
}

function SearchBar({
  onSearch,
  criteria,
  compact = false,
}: {
  onSearch: (criteria: SearchCriteria) => void;
  criteria: SearchCriteria;
  compact?: boolean;
}) {
  const [checkIn, setCheckIn] = useState(criteria.checkIn);
  const [checkOut, setCheckOut] = useState(criteria.checkOut);
  const [guests, setGuests] = useState(criteria.guests);
  return (
    <form
      className={compact ? "search-bar compact" : "search-bar"}
      aria-label="Search resort availability"
      onSubmit={(event) => {
        event.preventDefault();
        if (checkOut <= checkIn) {
          const checkoutInput = event.currentTarget.elements.namedItem(
            "checkOut",
          ) as HTMLInputElement | null;
          checkoutInput?.setCustomValidity("Choose a checkout date after check-in.");
          checkoutInput?.reportValidity();
          return;
        }
        onSearch({ checkIn, checkOut, guests });
      }}
    >
      <label>
        <span>Check in</span>
        <div>
          <Icon name="calendar" size={18} />
          <input
            type="date"
            name="checkIn"
            value={checkIn}
            min={getDefaultSearchCriteria().checkIn}
            max={checkOut}
            required
            onChange={(event) => {
              setCheckIn(event.target.value);
              event.target.setCustomValidity("");
            }}
          />
        </div>
      </label>
      <label>
        <span>Check out</span>
        <div>
          <Icon name="calendar" size={18} />
          <input
            type="date"
            name="checkOut"
            value={checkOut}
            min={checkIn}
            required
            onChange={(event) => {
              setCheckOut(event.target.value);
              event.target.setCustomValidity("");
            }}
          />
        </div>
      </label>
      <label>
        <span>Guests</span>
        <div>
          <Icon name="users" size={18} />
          <select value={guests} onChange={(event) => setGuests(Number(event.target.value))}>
            <option value={2}>2 guests</option>
            <option value={4}>4 guests</option>
            <option value={8}>8 guests</option>
            <option value={12}>12+ guests</option>
          </select>
        </div>
      </label>
      <button className="primary search-submit" type="submit">
        <Icon name="search" size={18} />
        <span>Search stays</span>
      </button>
    </form>
  );
}

function Home({
  navigate,
  criteria,
  onSearch,
}: {
  navigate: (p: Page) => void;
  criteria: SearchCriteria;
  onSearch: (criteria: SearchCriteria) => void;
}) {
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(7,39,32,.78) 0%, rgba(7,39,32,.35) 52%, rgba(7,39,32,.08) 100%), url("${photos.hero}")`,
        }}
      >
        <div className="hero-content">
          <div className="hero-copy">
            <span className="eyebrow light">TARINGTING, DALIPE, SAN JOSE, ANTIQUE</span>
            <h1>
              JOLLIANES
              <br />
              <em>GARDEN RESORT</em>
            </h1>
            <p>OPEN DAILY 7:00AM–11:00PM</p>
          </div>
          <SearchBar
            criteria={criteria}
            onSearch={(search) => {
              onSearch(search);
              navigate("stays");
            }}
          />
          <div className="trust-row">
            <span>
              <Icon name="check" size={16} /> Demo booking flow
            </span>
            <span>
              <Icon name="check" size={16} /> Sample resort rates
            </span>
            <span>
              <Icon name="check" size={16} /> Browser-only inventory
            </span>
          </div>
        </div>
        <div className="scroll-note">
          SCROLL TO EXPLORE <span>↓</span>
        </div>
      </section>

      <section className="section intro-section">
        <div>
          <span className="eyebrow">Welcome to Jollianes</span>
          <h2>
            A garden hideaway
            <br />
            in the heart of Antique.
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            Thoughtful stays, refreshing pools, and garden spaces set the scene for the moments that
            matter—whether it’s a quiet weekend or your biggest celebration yet.
          </p>
          <button className="text-link" onClick={() => navigate("stays")}>
            Discover the resort <Icon name="arrow" size={18} />
          </button>
        </div>
      </section>

      <section className="entrance-fee-section">
        <div className="section entrance-fee-content">
          <div className="add-on-heading">
            <span className="eyebrow">Plan your visit</span>
            <h2>Entrance fees.</h2>
            <p>Our entrance rates for day visitors.</p>
          </div>
          <div className="fee-grid">
            {[
              ["Children 3 years old and below", "Free"],
              ["Birthday celebrant", "Free"],
              ["Guests 4 years old and above", "₱50 per head"],
              ["Senior citizens", "₱40 per head"],
            ].map(([label, price]) => (
              <article className="fee-card" key={label}>
                <h3>{label}</h3>
                <strong>{price}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section experience-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Made for every moment</span>
            <h2>Stay, gather, celebrate.</h2>
          </div>
          <button className="outline-button" onClick={() => navigate("stays")}>
            View all spaces <Icon name="arrow" size={17} />
          </button>
        </div>
        <div className="experience-grid">
          {stays.slice(0, 3).map((stay, i) => (
            <article className={`experience-card card-${i}`} key={stay.id}>
              <img src={stay.image} alt={stay.name} />
              <div className="image-shade" />
              <div className="card-content">
                <span>0{i + 1}</span>
                <h3>
                  {stay.type === "Room"
                    ? "Rest easy"
                    : stay.type === "Cottage"
                      ? "Gather together"
                      : "Celebrate fully"}
                </h3>
                <p>{stay.type}s</p>
                <button aria-label={`Explore ${stay.type}`} onClick={() => navigate("stays")}>
                  <Icon name="arrow" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section amenity-section">
        <div className="amenity-photo">
          <img src={photos.pool} alt="Pool surrounded by tropical greenery" />
          <span className="photo-caption">A refreshing escape, all year round</span>
        </div>
        <div className="amenity-copy">
          <span className="eyebrow">More than a stay</span>
          <h2>
            Everything you need,
            <br />
            <em>naturally.</em>
          </h2>
          <div className="amenity-list">
            {[
              ["leaf", "Lush garden setting", "A tranquil green space to pause and reconnect."],
              ["users", "Family-friendly pool", "Safe, refreshing fun for guests of all ages."],
              ["map", "Accessible location", "Only minutes from San Jose town proper."],
            ].map(([icon, title, text]) => (
              <div key={title}>
                <span>
                  <Icon name={icon} />
                </span>
                <div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section add-on-section">
        <div className="add-on-heading">
          <span className="eyebrow">Make the most of your visit</span>
          <h2>Additional charges &amp; rentals.</h2>
          <p>Optional refreshments, equipment, and activity-area rentals.</p>
        </div>
        <div className="add-on-grid">
          {[
            ["Liquor", "₱30–₱100 / bottle"],
            ["Speaker rental", "₱30 / day"],
            ["Soft drinks", "₱30 / bottle"],
            ["Karaoke", "₱800 / day"],
            ["Billiard", "₱100 / hour"],
            ["Pickleball area", "₱50 / hour", "Good for 4 players"],
            ["Electric charge", "₱50–₱100 / day"],
            ["Round table", "₱300", "Seats 3–4 people"],
          ].map(([name, price, note]) => (
            <article className="add-on-card" key={name}>
              <h3>{name}</h3>
              <strong>{price}</strong>
              {note && <p>{note}</p>}
            </article>
          ))}
        </div>
      </section>

    </>
  );
}

function AvailabilityStatus({
  criteria,
  reservations,
  inventoryError,
  onRefresh,
  onReset,
}: {
  criteria: SearchCriteria;
  reservations: Reservation[];
  inventoryError: string;
  onRefresh: () => void;
  onReset: () => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <div className="availability-status">
      <div>
        <span className="live-dot" />
        <div>
          <strong>Demo availability</strong>
          <span>{formatDateRange(criteria)}</span>
          <small>
            Sample inventory only; local demo bookings sync across tabs in this browser and are not
            connected to the resort.
          </small>
        </div>
      </div>
      <button className="outline-button" type="button" onClick={onRefresh}>
        Refresh availability
      </button>
      {(reservations.length > 0 || inventoryError) && (
        <div className="availability-reset">
          {confirmReset ? (
            <>
              <span>
                {inventoryError
                  ? "Clear saved demo data and start fresh?"
                  : `Clear ${reservations.length} local demo ${reservations.length === 1 ? "booking" : "bookings"}?`}
              </span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
              >
                Clear demo data
              </button>
              <button type="button" onClick={() => setConfirmReset(false)}>
                Keep bookings
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setConfirmReset(true)}>
              Reset demo inventory
            </button>
          )}
        </div>
      )}
      {inventoryError && <p role="alert">{inventoryError}</p>}
    </div>
  );
}

function StaysPage({
  onBook,
  criteria,
  onSearch,
  reservations,
  onReset,
  inventoryError,
  onRefresh,
}: {
  onBook: (stay: Stay) => void;
  criteria: SearchCriteria;
  onSearch: (criteria: SearchCriteria) => void;
  reservations: Reservation[];
  onReset: () => void;
  inventoryError: string;
  onRefresh: () => void;
}) {
  const [filter, setFilter] = useState("All offers");
  const [sort, setSort] = useState("Recommended");
  const visible = stays
    .map((stay) => ({ ...stay, available: availableUnits(stay, criteria, reservations) }))
    .filter(
      (stay) =>
        (filter === "All offers" ||
          (filter === "Rooms" && stay.type === "Room") ||
          (filter === "Function halls" && stay.category === "Function hall") ||
          (filter === "Cottages" && stay.category === "Cottage") ||
          (filter === "Right-side cottages" && stay.side === "Right") ||
          (filter === "Left-side cottages" && stay.side === "Left")) &&
        stay.guests >= criteria.guests,
    )
    .sort((a, b) => {
      if (sort === "Price: low to high") return a.price - b.price;
      if (sort === "Most capacity") return b.guests - a.guests;
      return a.id - b.id;
    });
  const offerGroups = [
    { title: "Function halls", stays: visible.filter((stay) => stay.category === "Function hall") },
    { title: "Rooms", stays: visible.filter((stay) => stay.type === "Room") },
    {
      title: "Cottages · Right side (1–6)",
      stays: visible.filter((stay) => stay.category === "Cottage" && stay.side === "Right"),
    },
    {
      title: "Cottages · Left side (7–11)",
      stays: visible.filter((stay) => stay.category === "Cottage" && stay.side === "Left"),
    },
  ].filter((group) => group.stays.length > 0);
  const availableOfferCount = visible.filter((stay) => stay.available > 0).length;
  const availableUnitCount = visible.reduce((total, stay) => total + stay.available, 0);
  return (
    <main className="page-shell stays-page">
      <div className="page-intro">
        <span className="eyebrow">Resort offers · date-based availability</span>
        <h1>Find your place to stay, gather, or celebrate.</h1>
        <p>
          Compare all 26 sample offers, each with its own photo and availability for your selected
          dates. Bookings in this preview are demonstrations and are not connected to the resort.
        </p>
      </div>
      <SearchBar compact criteria={criteria} onSearch={onSearch} />
      <AvailabilityStatus
        criteria={criteria}
        reservations={reservations}
        inventoryError={inventoryError}
        onRefresh={onRefresh}
        onReset={onReset}
      />
      <div className="offer-availability-summary" role="status">
        <span className="live-dot" />
        <strong>{availableOfferCount} of {visible.length} offers available</strong>
        <span>{availableUnitCount} units for {formatDateRange(criteria)}</span>
      </div>
      <div className="filter-row">
        <div>
          {[
            "All offers",
            "Rooms",
            "Function halls",
            "Cottages",
            "Right-side cottages",
            "Left-side cottages",
          ].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={filter === f ? "active" : ""}>
              {f}
            </button>
          ))}
        </div>
        <select
          aria-label="Sort stays"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option>Recommended</option>
          <option>Price: low to high</option>
          <option>Most capacity</option>
        </select>
      </div>
      {offerGroups.length ? (
        offerGroups.map((group) => (
          <section className="offer-group" key={group.title}>
            <div className="offer-group-heading">
              <h2>{group.title}</h2>
              <span>{group.stays.length} {group.stays.length === 1 ? "offer" : "offers"}</span>
            </div>
            <div className="stay-list">
              {group.stays.map((stay) => (
                <article className="stay-card" key={stay.id}>
                  <div className="stay-image">
                    <img src={stay.image} alt={`${stay.name} photo`} />
                    <span className="type-pill">
                      {stay.category === "Function hall" ? "Function hall" : stay.type}
                    </span>
                    {stay.side && <span className="side-pill">{stay.side} side</span>}
                  </div>
                  <div className="stay-info">
                    <div className="stay-title">
                      <div>
                        <h3>{stay.name}</h3>
                        <span>
                          <Icon name="users" size={15} /> Up to {stay.guests} guests
                        </span>
                      </div>
                    </div>
                    <p>{stay.description}</p>
                    <div className="feature-row">
                      {stay.features.map((feature) => (
                        <span key={feature}>
                          <Icon name="check" size={14} />
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="stay-bottom">
                      <div>
                        <span>Sample rate from</span>
                        <strong>₱{stay.price.toLocaleString()}</strong>
                        <small> / {stay.unit}</small>
                      </div>
                      <div
                        className={
                          stay.available === 0
                            ? "remaining unavailable"
                            : stay.available === 1
                              ? "remaining urgent"
                              : "remaining"
                        }
                        aria-live="polite"
                      >
                        <span className="live-dot" />
                        {stay.available === 0
                          ? "Unavailable for these dates"
                          : `${stay.available} ${stay.available === 1 ? "unit" : "units"} available`}
                      </div>
                      <button
                        className="primary"
                        disabled={stay.available === 0 || Boolean(inventoryError)}
                        onClick={() => onBook(stay)}
                      >
                        Select offer <Icon name="arrow" size={17} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="empty-state" role="status">
          <Icon name="search" size={34} />
          <h3>No offers fit your search</h3>
          <p>Try fewer guests or choose a different offer category.</p>
        </div>
      )}
    </main>
  );
}

function BookingFlow({
  stay,
  user,
  criteria,
  reservations,
  inventoryError,
  onRefresh,
  onConfirm,
  navigate,
}: {
  stay: Stay;
  user: DemoUser;
  criteria: SearchCriteria;
  reservations: Reservation[];
  inventoryError: string;
  onRefresh: () => void;
  onConfirm: (stay: Stay, criteria: SearchCriteria) => Promise<string | null>;
  navigate: (p: Page) => void;
}) {
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Card");
  const [paymentState, setPaymentState] = useState<"form" | "wallet" | "processing">("form");
  const [paymentFeedback, setPaymentFeedback] = useState("");
  const [firstName, setFirstName] = useState(user.name.split(" ")[0] ?? "");
  const [lastName, setLastName] = useState(user.name.split(" ").slice(1).join(" "));
  const [email, setEmail] = useState(user.email);
  const [mobile, setMobile] = useState("+63 917 123 4567");
  const [acceptedPolicies, setAcceptedPolicies] = useState(true);
  const [cardholder, setCardholder] = useState("Ana Santos");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [walletNumber, setWalletNumber] = useState("+63 917 123 4567");
  const [unavailable, setUnavailable] = useState(false);
  const available = availableUnits(stay, criteria, reservations);
  const nights = Math.max(
    1,
    Math.round(
      (new Date(`${criteria.checkOut}T12:00:00`).getTime() -
        new Date(`${criteria.checkIn}T12:00:00`).getTime()) /
        86_400_000,
    ),
  );
  const chargeUnits = stay.unit === "night" ? nights : 1;
  const total = stay.price * chargeUnits + 320;
  const stayDates = formatDateRange(criteria);

  const processPayment = async () => {
    setPaymentState("processing");
    setPaymentFeedback("");
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    if (paymentMethod === "Card" && cardNumber.replace(/\D/g, "").endsWith("0002")) {
      setPaymentState("form");
      setPaymentFeedback(
        "Your card was declined by the demo processor. Check the details or try another method.",
      );
      return;
    }
    try {
      const code = await onConfirm(stay, criteria);
      if (!code) {
        setPaymentState("form");
        setUnavailable(true);
        return;
      }
      setConfirmationCode(code);
      setConfirmed(true);
    } catch (error) {
      console.error("Could not complete the demo payment.", error);
      setPaymentState("form");
      setPaymentFeedback(
        "We couldn't save this demo booking. Your payment was not processed; please retry.",
      );
    }
  };

  const submitPayment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPaymentFeedback("");
    if (paymentMethod === "Card") {
      if (!isValidCardNumber(cardNumber)) {
        setPaymentFeedback(
          "Enter a valid card number. Use the demo card shown below to test a successful payment.",
        );
        return;
      }
      if (!isFutureExpiry(cardExpiry)) {
        setPaymentFeedback("Enter a valid future expiry date in MM/YY format.");
        return;
      }
      if (!/^\d{3,4}$/.test(cardCvv)) {
        setPaymentFeedback("Enter a 3- or 4-digit security code.");
        return;
      }
      void processPayment();
      return;
    }
    setPaymentState("wallet");
  };

  if (confirmed)
    return (
      <main className="page-shell confirmation-page">
        <div className="confirmation-card">
          <div className="success-mark">
            <Icon name="check" size={34} />
          </div>
          <span className="eyebrow">Booking confirmed</span>
          <h1>Your garden escape is set.</h1>
          <p>
            Your demo booking is confirmed. A receipt preview is ready for <b>{email}</b>.
          </p>
          <div className="confirmation-detail">
            <img src={stay.image} alt={stay.name} />
            <div>
              <small>CONFIRMATION NO.</small>
              <strong>{confirmationCode}</strong>
              <h3>{stay.name}</h3>
              <span>
                {stayDates} · {firstName} {lastName}
              </span>
            </div>
          </div>
          <p className="demo-disclaimer">
            Demo only — no real payment was taken and this booking is stored in this browser.
          </p>
          <button className="primary" onClick={() => navigate("dashboard")}>
            View my booking <Icon name="arrow" size={17} />
          </button>
        </div>
      </main>
    );

  return (
    <main className="page-shell booking-page">
      <button className="back-link" onClick={() => navigate("stays")}>
        ← Back to availability
      </button>
      <div className="booking-steps">
        {["Your stay", "Guest details", "Secure payment"].map((s, i) => (
          <div className={step >= i + 1 ? "active" : ""} key={s}>
            <span>{step > i + 1 ? <Icon name="check" size={15} /> : i + 1}</span>
            {s}
          </div>
        ))}
      </div>
      <div className="booking-layout">
        <section className="booking-main">
          {step === 1 && (
            <>
              <span className="eyebrow">Review your selection</span>
              <h1>Your stay</h1>
              <div className="date-summary">
                <div>
                  <small>CHECK IN</small>
                  <b>
                    {new Intl.DateTimeFormat("en-PH", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    }).format(new Date(`${criteria.checkIn}T12:00:00`))}
                  </b>
                  <span>2:00 PM</span>
                </div>
                <Icon name="arrow" />
                <div>
                  <small>CHECK OUT</small>
                  <b>
                    {new Intl.DateTimeFormat("en-PH", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    }).format(new Date(`${criteria.checkOut}T12:00:00`))}
                  </b>
                  <span>12:00 PM</span>
                </div>
                <button type="button" onClick={() => navigate("stays")}>
                  Edit dates
                </button>
              </div>
              <div className="policy-box">
                <Icon name="clock" />
                <div>
                  <b>
                    {available} {available === 1 ? "space" : "spaces"} currently available
                  </b>
                  <p>
                    Availability is checked again when you confirm. This demo does not place a hold;
                    another booking may take the last space first.
                  </p>
                </div>
              </div>
              {inventoryError && (
                <p className="form-feedback error" role="alert">
                  {inventoryError}
                </p>
              )}
              <button
                className="primary wide"
                disabled={available === 0 || Boolean(inventoryError)}
                onClick={() => setStep(2)}
              >
                Continue to guest details <Icon name="arrow" size={18} />
              </button>
            </>
          )}
          {step === 2 && (
            <>
              <span className="eyebrow">Tell us about you</span>
              <h1>Guest details</h1>
              <form
                className="form-grid"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!acceptedPolicies) return;
                  setStep(3);
                }}
              >
                <label>
                  First name
                  <input
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                  />
                </label>
                <label>
                  Last name
                  <input
                    required
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <label>
                  Mobile number
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    value={mobile}
                    onChange={(event) => setMobile(event.target.value)}
                  />
                </label>
                <label className="full">
                  Special requests{" "}
                  <textarea placeholder="Arrival time, dietary needs, accessibility requests..." />
                </label>
                <label className="checkbox full">
                  <input
                    type="checkbox"
                    checked={acceptedPolicies}
                    onChange={(event) => setAcceptedPolicies(event.target.checked)}
                  />
                  <span>I agree to the booking and cancellation policies.</span>
                </label>
                <button className="primary wide full" type="submit" disabled={!acceptedPolicies}>
                  Continue to payment <Icon name="arrow" size={18} />
                </button>
              </form>
            </>
          )}
          {step === 3 && (
            <>
              <div className="payment-title">
                <div>
                  <span className="eyebrow">Final step</span>
                  <h1>Secure payment</h1>
                </div>
                <button className="timer" type="button" onClick={onRefresh}>
                  <Icon name="clock" size={16} /> Refresh availability
                </button>
              </div>
              <div className={available ? "availability-ok" : "availability-warning"}>
                <Icon name={available ? "check" : "clock"} />
                <div>
                  <b>
                    {available
                      ? `${available} ${available === 1 ? "space" : "spaces"} available for ${stayDates}`
                      : "No spaces remain for these dates"}
                  </b>
                  <span>
                    Inventory is rechecked when the demo payment completes. No payment hold is
                    placed.
                  </span>
                </div>
              </div>
              {inventoryError && (
                <p className="form-feedback error" role="alert">
                  {inventoryError}
                </p>
              )}
              {paymentState === "wallet" ? (
                <div className="wallet-checkout">
                  <span className="eyebrow">Hosted checkout simulation</span>
                  <h2>Authorize with {paymentMethod}</h2>
                  <p>
                    This simulated secure redirect would open the {paymentMethod} app. No wallet
                    credentials are requested or sent.
                  </p>
                  <div className="wallet-total">
                    <span>Amount due</span>
                    <strong>₱{total.toLocaleString()}</strong>
                  </div>
                  <p>
                    Wallet number: <b>•••• {walletNumber.replace(/\D/g, "").slice(-4)}</b>
                  </p>
                  <button
                    className="primary wide"
                    type="button"
                    disabled={available === 0 || Boolean(inventoryError)}
                    onClick={() => void processPayment()}
                  >
                    Approve demo payment
                  </button>
                  <button
                    className="outline-button wide"
                    type="button"
                    onClick={() => {
                      setPaymentState("form");
                      setPaymentFeedback("Payment cancelled. No charge was made.");
                    }}
                  >
                    Cancel and return
                  </button>
                  <button
                    className="simulate-link"
                    type="button"
                    onClick={() => {
                      setPaymentState("form");
                      setPaymentFeedback(
                        `${paymentMethod} declined the demo payment. No booking was created.`,
                      );
                    }}
                  >
                    Decline payment (test scenario)
                  </button>
                </div>
              ) : (
                <>
                  <div className="payment-methods" role="group" aria-label="Payment method">
                    {(["Card", "GCash", "PayMaya"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        className={paymentMethod === method ? "selected" : ""}
                        aria-pressed={paymentMethod === method}
                        disabled={paymentState === "processing"}
                        onClick={() => {
                          setPaymentMethod(method);
                          setPaymentFeedback("");
                        }}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                  <form className="payment-form" onSubmit={submitPayment}>
                    {paymentMethod === "Card" ? (
                      <div className="form-grid">
                        <label className="full">
                          Cardholder name
                          <input
                            required
                            autoComplete="cc-name"
                            value={cardholder}
                            onChange={(event) => setCardholder(event.target.value)}
                          />
                        </label>
                        <label className="full">
                          Card number
                          <input
                            required
                            autoComplete="cc-number"
                            inputMode="numeric"
                            maxLength={23}
                            placeholder="1234 5678 9012 3456"
                            value={cardNumber}
                            onChange={(event) =>
                              setCardNumber(event.target.value.replace(/[^\d ]/g, ""))
                            }
                          />
                        </label>
                        <label>
                          Expiry (MM/YY)
                          <input
                            required
                            autoComplete="cc-exp"
                            inputMode="numeric"
                            maxLength={5}
                            placeholder="MM/YY"
                            value={cardExpiry}
                            onChange={(event) =>
                              setCardExpiry(event.target.value.replace(/[^\d/]/g, ""))
                            }
                          />
                        </label>
                        <label>
                          Security code
                          <input
                            required
                            autoComplete="cc-csc"
                            inputMode="numeric"
                            maxLength={4}
                            placeholder="CVV"
                            value={cardCvv}
                            onChange={(event) => setCardCvv(event.target.value.replace(/\D/g, ""))}
                          />
                        </label>
                      </div>
                    ) : (
                      <div className="form-grid">
                        <label className="full">
                          {paymentMethod} mobile number
                          <input
                            required
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            pattern="(?:\+63|0)\s?9(?:\s?[0-9]){9}"
                            title="Enter a Philippine mobile number, such as +639171234567 or 09171234567."
                            placeholder="+63 917 123 4567"
                            value={walletNumber}
                            onChange={(event) => setWalletNumber(event.target.value)}
                          />
                        </label>
                        <p className="field-hint full">
                          You’ll approve the amount on a simulated {paymentMethod} checkout screen
                          next.
                        </p>
                      </div>
                    )}
                    {paymentFeedback && (
                      <p className="form-feedback error" role="alert">
                        {paymentFeedback}
                      </p>
                    )}
                    <p className="demo-disclaimer">
                      Demo checkout only. No real payment is processed. Never enter real card or
                      wallet credentials.
                    </p>
                    {paymentMethod === "Card" && (
                      <p className="field-hint">
                        Test success: 4242 4242 4242 4242 · Test decline: 4000 0000 0000 0002 · Use
                        any future expiry and 3-digit CVV.
                      </p>
                    )}
                    <button
                      className="primary wide payment-submit"
                      type="submit"
                      disabled={
                        paymentState === "processing" || available === 0 || Boolean(inventoryError)
                      }
                    >
                      {paymentState === "processing" ? (
                        <>
                          <span className="loading-spinner" /> Processing demo payment…
                        </>
                      ) : paymentMethod === "Card" ? (
                        <>
                          Pay ₱{total.toLocaleString()} securely <Icon name="arrow" size={18} />
                        </>
                      ) : (
                        <>
                          Continue to {paymentMethod} <Icon name="arrow" size={18} />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
              {paymentState === "processing" && (
                <p className="field-hint" role="status">
                  Verifying the demo payment and rechecking availability…
                </p>
              )}
              <p className="demo-disclaimer">
                Availability is a browser-local demo and is not connected to the resort’s booking
                system.
              </p>
              <button
                className="outline-button wide"
                type="button"
                onClick={() => {
                  setPaymentState("form");
                  setPaymentFeedback("");
                  setStep(2);
                }}
                disabled={paymentState === "processing"}
              >
                Back to guest details
              </button>
            </>
          )}
        </section>
        <aside className="booking-summary">
          <img src={stay.image} alt={stay.name} />
          <div>
            <span className="type-label">{stay.type}</span>
            <h2>{stay.name}</h2>
            <p>
              <Icon name="calendar" size={16} /> {stayDates}
              {stay.unit === "night" ? ` · ${nights} nights` : ""}
            </p>
            <p>
              <Icon name="users" size={16} /> {criteria.guests} guests
            </p>
            <hr />
            <div className="price-line">
              <span>
                ₱{stay.price.toLocaleString()} × {chargeUnits} {stay.unit}
                {chargeUnits > 1 ? "s" : ""}
              </span>
              <b>₱{(stay.price * chargeUnits).toLocaleString()}</b>
            </div>
            <div className="price-line">
              <span>Service fee</span>
              <b>₱320</b>
            </div>
            <hr />
            <div className="total-line">
              <span>Total</span>
              <b>₱{total.toLocaleString()}</b>
            </div>
            <small>Includes ₱320 demo service fee</small>
          </div>
        </aside>
      </div>
      {unavailable && (
        <div className="modal-backdrop" role="presentation">
          <div
            className="modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="availability-changed-title"
          >
            <span className="alert-icon">!</span>
            <span className="eyebrow">Availability changed</span>
            <h2 id="availability-changed-title">This space is no longer available.</h2>
            <p>
              Another demo booking used the last space before this payment completed. No payment was
              processed. Refresh availability or choose another space.
            </p>
            <button
              className="primary wide"
              type="button"
              onClick={() => {
                setUnavailable(false);
                onRefresh();
                navigate("stays");
              }}
            >
              View all availability
            </button>
            <button
              className="outline-button wide"
              type="button"
              onClick={() => {
                setUnavailable(false);
                onRefresh();
              }}
            >
              Refresh and try again
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function Dashboard({
  user,
  reservations,
  navigate,
  onCancel,
  onAuth,
}: {
  user: DemoUser | null;
  reservations: Reservation[];
  navigate: (p: Page) => void;
  onCancel: (reservationId: string) => void;
  onAuth: () => void;
}) {
  const [tab, setTab] = useState("Upcoming");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const myReservations = reservations.filter(
    (reservation) => !reservation.guestEmail || reservation.guestEmail === user?.email,
  );
  const upcoming = myReservations.filter(
    (reservation) => !reservation.cancelled && new Date(`${reservation.checkOut}T12:00:00`) >= today,
  );
  const past = myReservations.filter(
    (reservation) => !reservation.cancelled && new Date(`${reservation.checkOut}T12:00:00`) < today,
  );
  const cancelled = myReservations.filter((reservation) => reservation.cancelled);
  const initials =
    user?.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() ?? "";
  return (
    <main className="page-shell dashboard-page">
      <div className="dashboard-welcome">
        <div>
          <span className="eyebrow">My account</span>
          <h1>{user ? `Good morning, ${user.name.split(" ")[0]}.` : "Your garden bookings"}</h1>
          <p>
            {user
              ? "Manage your reservations and revisit your favorite garden moments."
              : "Sign in to view reservations for this demo account."}
          </p>
        </div>
        {user && <div className="avatar">{initials}</div>}
      </div>
      {!user ? (
        <div className="empty-state">
          <Icon name="user" size={34} />
          <h3>Sign in to manage bookings</h3>
          <p>Create or open a demo account, then select an offer to begin.</p>
          <button className="primary" onClick={onAuth}>
            Sign in
          </button>
        </div>
      ) : (
      <>
      <div className="dashboard-tabs">
        {["Upcoming", "Past stays", "Cancelled"].map((t) => (
          <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>
            {t}
            <span>
              {t === "Upcoming" ? upcoming.length : t === "Past stays" ? past.length : cancelled.length}
            </span>
          </button>
        ))}
      </div>
      {tab === "Upcoming" ? (
        upcoming.length ? (
          <div className="dashboard-grid">
            {upcoming.map((reservation) => {
              const stay = stays.find((item) => item.id === reservation.stayId);
              if (!stay) return null;
              return (
                <article className="booking-card" key={reservation.id}>
                  <img src={stay.image} alt={stay.name} />
                  <div className="booking-card-body">
                    <div>
                      <span className="status confirmed">
                        <i /> Confirmed
                      </span>
                      <small>{reservation.confirmation}</small>
                    </div>
                    <h2>{stay.name}</h2>
                    <div className="booking-meta">
                      <span>
                        <Icon name="calendar" size={17} />
                        <b>{formatDateRange({ checkIn: reservation.checkIn, checkOut: reservation.checkOut, guests: reservation.guestCount ?? 2 })}</b>
                        Demo reservation
                      </span>
                      <span>
                        <Icon name="users" size={17} />
                        <b>{reservation.guestCount ?? 2} guests</b>Stay reservation
                      </span>
                    </div>
                    <div className="card-actions">
                      <button
                        className="text-danger"
                        type="button"
                        onClick={() => onCancel(reservation.id)}
                      >
                        Cancel booking
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            <aside className="help-card">
              <Icon name="message" />
              <h3>Need a hand?</h3>
              <p>Our reservations team is happy to help with your booking.</p>
              <a href="tel:+639171234567">+63 917 123 4567</a>
              <span>Daily, 8:00 AM–6:00 PM</span>
            </aside>
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="calendar" size={34} />
            <h3>No upcoming bookings</h3>
            <p>Your confirmed demo reservations will appear here.</p>
            <button className="primary" onClick={() => navigate("stays")}>
              Find a stay
            </button>
          </div>
        )
      ) : tab === "Past stays" ? (
        past.length ? (
          <div className="past-list">
            {past.map((reservation) => {
              const stay = stays.find((item) => item.id === reservation.stayId);
              if (!stay) return null;
              return (
                <div key={reservation.id}>
                  <img src={stay.image} alt={stay.name} />
                  <div>
                    <span>Completed</span>
                    <h3>{stay.name}</h3>
                    <p>
                      {formatDateRange({
                        checkIn: reservation.checkIn,
                        checkOut: reservation.checkOut,
                        guests: reservation.guestCount ?? 2,
                      })} · {reservation.guestCount ?? 2} guests
                    </p>
                  </div>
                  <button className="outline-button" onClick={() => navigate("feedback")}>
                    Leave feedback
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="clock" size={34} />
            <h3>No past stays</h3>
            <p>Completed demo reservations will appear here.</p>
          </div>
        )
      ) : (
        cancelled.length ? (
          <div className="past-list">
            {cancelled.map((reservation) => {
              const stay = stays.find((item) => item.id === reservation.stayId);
              if (!stay) return null;
              return (
                <div key={reservation.id}>
                  <img src={stay.image} alt={stay.name} />
                  <div>
                    <span>Cancelled</span>
                    <h3>{stay.name}</h3>
                    <p>{reservation.confirmation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="calendar" size={34} />
            <h3>No cancelled bookings</h3>
            <p>Any cancelled reservations will appear here.</p>
          </div>
        )
      )}
      <section className="dashboard-banner">
        <div>
          <span className="eyebrow light">Plan another escape</span>
          <h2>The garden is always here.</h2>
          <button onClick={() => navigate("stays")}>
            Check availability <Icon name="arrow" />
          </button>
        </div>
      </section>
      </>
      )}
    </main>
  );
}

function FeedbackPage() {
  const [admin, setAdmin] = useState(false);
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const reviews = [
    {
      name: "Maria L.",
      initials: "ML",
      rating: 5,
      date: "June 12, 2026",
      stay: "Poolside Family Room",
      text: "The gardens were beautifully kept and the staff made our family feel right at home. The kids loved the pool!",
      status: "Published",
    },
    {
      name: "Carlo D.",
      initials: "CD",
      rating: 4,
      date: "June 8, 2026",
      stay: "Palmera Convention Hall",
      text: "A wonderful venue for our company gathering. Spacious, cool, and the team was very responsive.",
      status: "Published",
    },
    {
      name: "Jessa R.",
      initials: "JR",
      rating: 5,
      date: "June 2, 2026",
      stay: "Tropical Day Cottage",
      text: "Perfect for our reunion. We had everything we needed and the surroundings were so peaceful.",
      status: "Needs reply",
    },
  ];
  return (
    <main className="page-shell feedback-page">
      <div className="view-switch">
        <button className={!admin ? "active" : ""} onClick={() => setAdmin(false)}>
          Guest view
        </button>
        <button className={admin ? "active" : ""} onClick={() => setAdmin(true)}>
          Admin view
        </button>
      </div>
      {!admin ? (
        <div className="feedback-layout">
          <section className="feedback-copy">
            <span className="eyebrow">Share your stay</span>
            <h1>
              Your story helps
              <br />
              our garden grow.
            </h1>
            <p>
              Tell us about your time at Jollianes. Your feedback helps us create better stays and
              helps future guests book with confidence.
            </p>
            <div className="stay-reviewed">
              <img src={photos.room} alt="Garden Deluxe Room" />
              <div>
                <small>YOUR STAY</small>
                <b>Garden Deluxe Room</b>
                <span>May 2–4, 2026</span>
              </div>
            </div>
          </section>
          <section className="feedback-form">
            {submitted ? (
              <div className="feedback-success">
                <div className="success-mark">
                  <Icon name="check" size={30} />
                </div>
                <h2>Thank you, Ana!</h2>
                <p>Your feedback was submitted and will be reviewed by our team.</p>
                <button className="outline-button" onClick={() => setSubmitted(false)}>
                  Edit response
                </button>
              </div>
            ) : (
              <>
                <h2>How was your stay?</h2>
                <p>Your overall experience</p>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      className={n <= rating ? "filled" : ""}
                      onClick={() => setRating(n)}
                      key={n}
                    >
                      <Icon name="star" size={30} />
                    </button>
                  ))}
                </div>
                <div className="rating-label">
                  {rating === 5
                    ? "Wonderful"
                    : rating === 4
                      ? "Very good"
                      : rating === 3
                        ? "Good"
                        : rating === 2
                          ? "Fair"
                          : "Needs improvement"}
                </div>
                <label>
                  Tell us more
                  <textarea placeholder="What did you enjoy? What could we do better?" />
                </label>
                <label>
                  Share a photo <span>(optional)</span>
                  <button className="upload-zone">
                    <Icon name="upload" />
                    <b>Click to upload</b>
                    <small>JPG or PNG, up to 5 MB</small>
                  </button>
                </label>
                <label className="checkbox">
                  <input type="checkbox" defaultChecked />
                  <span>Display my first name and last initial with this review.</span>
                </label>
                <button className="primary wide" onClick={() => setSubmitted(true)}>
                  Submit feedback <Icon name="arrow" size={17} />
                </button>
              </>
            )}
          </section>
        </div>
      ) : (
        <div className="admin-feedback">
          <div className="admin-heading">
            <div>
              <span className="eyebrow">Guest feedback</span>
              <h1>What guests are saying.</h1>
            </div>
            <select>
              <option>Newest first</option>
              <option>Highest rating</option>
              <option>Needs reply</option>
            </select>
          </div>
          <div className="review-stats">
            <div>
              <strong>4.8</strong>
              <span className="mini-stars">★★★★★</span>
              <small>128 total reviews</small>
            </div>
            {[
              [5, 84],
              [4, 12],
              [3, 3],
              [2, 1],
              [1, 0],
            ].map(([star, value]) => (
              <div className="stat-line" key={star}>
                <span>{star} star</span>
                <i>
                  <b style={{ width: `${value}%` }} />
                </i>
                <small>{value}%</small>
              </div>
            ))}
          </div>
          <div className="review-list">
            {reviews.map((r) => (
              <article key={r.name}>
                <div className="review-avatar">{r.initials}</div>
                <div className="review-body">
                  <div>
                    <b>{r.name}</b>
                    <span>{r.date}</span>
                  </div>
                  <span className="mini-stars">
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </span>
                  <small>{r.stay}</small>
                  <p>“{r.text}”</p>
                  <button>Reply to guest</button>
                </div>
                <span
                  className={r.status === "Needs reply" ? "review-status pending" : "review-status"}
                >
                  {r.status}
                </span>
              </article>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

function AuthPage({
  mode,
  onModeChange,
  onAuthenticate,
  pendingBooking,
}: {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onAuthenticate: (
    mode: AuthMode,
    credentials: { name: string; email: string; password: string },
  ) => string | null;
  pendingBooking: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const isSignUp = mode === "signup";

  const changeMode = (nextMode: AuthMode) => {
    setSubmitted(false);
    setError("");
    onModeChange(nextMode);
  };

  return (
    <main className="auth-page">
      <section
        className="auth-story"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(7,39,32,.08) 0%, rgba(7,39,32,.76) 100%), url("${photos.hero}")`,
        }}
      >
        <div className="auth-story-brand">
          <span className="brand-mark">
            <Icon name="leaf" size={22} />
          </span>
          <span>
            <b>Jollianes</b>
            <small>GARDEN RESORT</small>
          </span>
        </div>
        <div className="auth-story-copy">
          <span className="eyebrow light">Your garden escape awaits</span>
          <h1>Make room for moments that matter.</h1>
          <p>
            Create a temporary demo account to try the booking flow. Accounts are not stored or
            verified by a resort service.
          </p>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <span className="eyebrow">
            {isSignUp ? "Create demo account" : "Demo account access"}
          </span>
          <h2>{isSignUp ? "Create your account" : "Sign in to your account"}</h2>
          <p className="auth-description">
            {isSignUp
              ? "Create a temporary account for this browser session to continue booking."
              : "Sign in to your demo account to continue booking."}
          </p>
          {pendingBooking && (
            <p className="auth-notice" role="status">
              Sign in or create an account before booking. Your selected stay will be kept.
            </p>
          )}
          <p className="demo-disclaimer">
            Demo only: account details stay in memory for this tab and are cleared when it closes.
            Do not use a real password. This is not a secure or persistent account service.
          </p>
          <div className="auth-tabs" role="tablist" aria-label="Account access">
            <button
              type="button"
              role="tab"
              aria-selected={!isSignUp}
              className={!isSignUp ? "active" : ""}
              onClick={() => changeMode("signin")}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isSignUp}
              className={isSignUp ? "active" : ""}
              onClick={() => changeMode("signup")}
            >
              Create account
            </button>
          </div>
          <form
            className="auth-form"
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const message = onAuthenticate(mode, {
                name: String(form.get("name") ?? ""),
                email: String(form.get("email") ?? ""),
                password: String(form.get("password") ?? ""),
              });
              setError(message ?? "");
              setSubmitted(!message);
            }}
          >
            {isSignUp && (
              <label>
                Full name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </label>
            )}
            <label>
              Email address
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                autoComplete={isSignUp ? "new-password" : "current-password"}
                placeholder="At least 8 characters"
                minLength={8}
                required
              />
            </label>
            {isSignUp && (
              <label className="auth-consent">
                <input type="checkbox" required />
                <span>I agree to the booking policies and terms of service.</span>
              </label>
            )}
            {!isSignUp && (
              <div className="auth-options">
                <label className="auth-consent">
                  <input type="checkbox" />
                  <span>Keep me signed in</span>
                </label>
                <span className="auth-help">Forgot password?</span>
              </div>
            )}
            <button className="primary wide auth-submit" type="submit">
              {isSignUp ? "Create account" : "Sign in"} <Icon name="arrow" size={17} />
            </button>
            {error && (
              <p className="form-feedback error" role="alert">
                {error}
              </p>
            )}
            {submitted && (
              <p className="auth-notice" role="status">
                Demo sign-in successful.{" "}
                {pendingBooking
                  ? "Returning to your selected stay…"
                  : "You can now continue to booking."}
              </p>
            )}
          </form>
          <p className="auth-switch">
            {isSignUp ? "Already have an account?" : "New to Jollianes?"}{" "}
            <button type="button" onClick={() => changeMode(isSignUp ? "signin" : "signup")}>
              {isSignUp ? "Sign in" : "Create an account"}
            </button>
          </p>
          <div className="auth-secure">
            <Icon name="clock" size={15} /> Demo credentials are temporary and not sent to a server
          </div>
        </div>
      </section>
    </main>
  );
}

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <div className="brand light-brand">
            <span className="brand-mark">
              <Icon name="leaf" />
            </span>
            <span>
              <b>Jollianes</b>
              <small>GARDEN RESORT</small>
            </span>
          </div>
          <p>
            A garden hideaway for meaningful stays and celebrations at Taringting, Dalipe, San Jose,
            Antique.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <button onClick={() => navigate("stays")}>Rooms & cottages</button>
          <button onClick={() => navigate("stays")}>Convention hall</button>
          <button onClick={() => navigate("feedback")}>Guest reviews</button>
        </div>
        <div>
          <h4>Guest care</h4>
          <button onClick={() => navigate("dashboard")}>Manage booking</button>
          <a href="tel:+639171234567">+63 917 123 4567</a>
          <a href="mailto:hello@jolliannes.ph">hello@jolliannes.ph</a>
        </div>
        <div>
          <h4>Find us</h4>
          <p>
            TARINGTING, DALIPE
            <br />
            SAN JOSE, ANTIQUE
          </p>
          <a href="#">Get directions →</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Jollianes Garden Resort</span>
        <span>Privacy · Booking policy · Terms</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [selectedStay, setSelectedStay] = useState<Stay>(stays[0]);
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>(getDefaultSearchCriteria);
  const [inventoryState, setInventoryState] = useState<InventoryState>(loadInventory);
  const [accounts, setAccounts] = useState<DemoAccount[]>([]);
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(null);
  const [pendingBooking, setPendingBooking] = useState(false);
  const navigate = (next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  useEffect(() => {
    const syncInventory = () => setInventoryState(loadInventory());
    window.addEventListener("storage", syncInventory);
    window.addEventListener("jgr-demo-inventory", syncInventory);
    return () => {
      window.removeEventListener("storage", syncInventory);
      window.removeEventListener("jgr-demo-inventory", syncInventory);
    };
  }, []);
  const refreshInventory = () => setInventoryState(loadInventory());
  const resetInventory = () => {
    try {
      window.localStorage.setItem(inventoryStorageKey, JSON.stringify([]));
      setInventoryState({ reservations: [], error: "" });
      window.dispatchEvent(new Event("jgr-demo-inventory"));
    } catch (error) {
      console.error("Could not reset demo availability.", error);
      setInventoryState((current) => ({
        ...current,
        error: "Demo availability could not be reset. Please try again.",
      }));
    }
  };
  const confirmReservation = async (stay: Stay, criteria: SearchCriteria) => {
    if (!currentUser) {
      throw new Error("Sign in to a demo account before confirming a booking.");
    }
    const latest = loadInventory();
    if (latest.error) {
      setInventoryState(latest);
      throw new Error(latest.error);
    }
    if (availableUnits(stay, criteria, latest.reservations) === 0) {
      setInventoryState(latest);
      return null;
    }
    const confirmation = `JGR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const reservation: Reservation = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      stayId: stay.id,
      checkIn: criteria.checkIn,
      checkOut: criteria.checkOut,
      confirmation,
      guestCount: criteria.guests,
      guestName: currentUser.name,
      guestEmail: currentUser.email,
    };
    const updated = [...latest.reservations, reservation];
    window.localStorage.setItem(inventoryStorageKey, JSON.stringify(updated));
    const nextState = { reservations: updated, error: "" };
    setInventoryState(nextState);
    window.dispatchEvent(new Event("jgr-demo-inventory"));
    return confirmation;
  };
  const cancelReservation = (reservationId: string) => {
    const latest = loadInventory();
    if (latest.error) {
      setInventoryState(latest);
      return;
    }
    const updated = latest.reservations.map((reservation) =>
      reservation.id === reservationId ? { ...reservation, cancelled: true } : reservation,
    );
    try {
      window.localStorage.setItem(inventoryStorageKey, JSON.stringify(updated));
      setInventoryState({ reservations: updated, error: "" });
      window.dispatchEvent(new Event("jgr-demo-inventory"));
    } catch (error) {
      console.error("Could not cancel the demo booking.", error);
      setInventoryState({
        reservations: latest.reservations,
        error: "This demo booking could not be cancelled. Please try again.",
      });
    }
  };
  const authenticate = (
    mode: AuthMode,
    credentials: { name: string; email: string; password: string },
  ) => {
    const email = credentials.email.trim().toLowerCase();
    const account = accounts.find((item) => item.email === email);
    if (mode === "signup") {
      const name = credentials.name.trim();
      if (!name || !email || credentials.password.length < 8) {
        return "Enter your name, a valid email address, and a password of at least 8 characters.";
      }
      if (account) return "A demo account with this email already exists. Please sign in.";
      setAccounts((current) => [...current, { name, email, password: credentials.password }]);
      setCurrentUser({ name, email });
    } else {
      if (!account || account.password !== credentials.password) {
        return "We couldn't find a matching demo account. Create an account first or check your details.";
      }
      setCurrentUser({ name: account.name, email: account.email });
    }
    const wasPendingBooking = pendingBooking;
    setPendingBooking(false);
    navigate(wasPendingBooking ? "booking" : "stays");
    return null;
  };
  const signOut = () => {
    setCurrentUser(null);
    setPendingBooking(false);
    if (page === "booking") navigate("stays");
  };
  const app = useMemo(() => {
    if (page === "home")
      return <Home navigate={navigate} criteria={searchCriteria} onSearch={setSearchCriteria} />;
    if (page === "stays")
      return (
        <StaysPage
          criteria={searchCriteria}
          onSearch={setSearchCriteria}
          reservations={inventoryState.reservations}
          onReset={resetInventory}
          inventoryError={inventoryState.error}
          onRefresh={refreshInventory}
          onBook={(stay) => {
            setSelectedStay(stay);
            if (!currentUser) {
              setPendingBooking(true);
              setAuthMode("signin");
              navigate("auth");
            } else {
              navigate("booking");
            }
          }}
        />
      );
    if (page === "booking" && currentUser)
      return (
        <BookingFlow
          stay={selectedStay}
          user={currentUser}
          criteria={searchCriteria}
          reservations={inventoryState.reservations}
          inventoryError={inventoryState.error}
          onRefresh={refreshInventory}
          onConfirm={confirmReservation}
          navigate={navigate}
        />
      );
    if (page === "booking") return null;
    if (page === "dashboard")
      return (
        <Dashboard
          user={currentUser}
          reservations={inventoryState.reservations}
          navigate={navigate}
          onCancel={cancelReservation}
          onAuth={() => {
            setAuthMode("signin");
            navigate("auth");
          }}
        />
      );
    if (page === "auth")
      return (
        <AuthPage
          mode={authMode}
          onModeChange={setAuthMode}
          onAuthenticate={authenticate}
          pendingBooking={pendingBooking}
        />
      );
    return <FeedbackPage />;
  }, [
    page,
    selectedStay,
    searchCriteria,
    authMode,
    inventoryState,
    accounts,
    currentUser,
    pendingBooking,
    authenticate,
    navigate,
    refreshInventory,
    resetInventory,
    confirmReservation,
  ]);
  const openAuth = (mode: AuthMode) => {
    setAuthMode(mode);
    navigate("auth");
  };
  return (
    <>
      <Header
        page={page}
        navigate={navigate}
        onAuth={openAuth}
        user={currentUser}
        onSignOut={signOut}
      />
      {app}
      {page !== "booking" && <Footer navigate={navigate} />}
    </>
  );
}
