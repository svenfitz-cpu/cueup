// ---------------------------------------------------------------------------
// Event-Datenmodell + CrewUp (Fahrgemeinschaften / Hotelzimmer-Sharing)
// In Produktion: Firestore-Collection "events" mit Sub-Collection "crews".
// ---------------------------------------------------------------------------

export type DanceGenre = "Zumba" | "STRONG" | "Streetdance" | "Reggaeton" | "Afro";

export type Trainer = {
  name: string;
  handle: string;
  /** Initialen für den Avatar-Fallback (kein externes Bild nötig). */
  initials: string;
  verified?: boolean;
};

export type CueEvent = {
  id: string;
  title: string;
  trainer: Trainer;
  genres: DanceGenre[];
  venue: string;
  city: string;
  country: string;
  /** Für die Geo-Verknüpfung mit dem Style-Market. */
  geohash: string;
  /** ISO-String, in Europe/Berlin gedacht. */
  startsAt: string;
  endsAt: string;
  coverImage: string;
  capacity: number;
  attending: number;
  priceEur: number | null; // null = gratis
  description: string;
};

// --- CrewUp ----------------------------------------------------------------

export type CrewType = "ride" | "room";

export type CrewMember = {
  handle: string;
  initials: string;
};

type CrewBase = {
  id: string;
  eventId: string;
  type: CrewType;
  host: CrewMember;
  note?: string;
  spotsTotal: number;
  members: CrewMember[];
};

export type RideCrew = CrewBase & {
  type: "ride";
  /** Abfahrtsort. */
  origin: string;
  departure: string; // ISO
};

export type RoomCrew = CrewBase & {
  type: "room";
  hotel: string;
  nights: number;
  costPerPersonEur: number;
};

export type Crew = RideCrew | RoomCrew;

// --- Mock-Datenquelle ------------------------------------------------------

const EVENTS: CueEvent[] = [
  {
    id: "evt-cgn-0712",
    title: "Neon Masterclass – Summer Burn 2026",
    trainer: { name: "Mara Lopez", handle: "@mara.fitfire", initials: "ML", verified: true },
    genres: ["Zumba", "Reggaeton", "Afro"],
    venue: "Palladium",
    city: "Köln",
    country: "Deutschland",
    geohash: "u1hcy",
    startsAt: "2026-07-12T13:00:00+02:00",
    endsAt: "2026-07-12T17:00:00+02:00",
    coverImage: "https://picsum.photos/seed/cueup-evt-cgn/1200/1500",
    capacity: 600,
    attending: 487,
    priceEur: 39,
    description:
      "4 Stunden non-stop Neon-Energy mit Mara Lopez und Special Guests. Front-Row-Tickets limitiert. Dresscode: das knalligste Neon, das du hast.",
  },
  {
    id: "evt-ber-0801",
    title: "STRONG Power Hour – Capital Edition",
    trainer: { name: "Deniz Kaya", handle: "@deniz.strong", initials: "DK", verified: true },
    genres: ["STRONG"],
    venue: "Velodrom",
    city: "Berlin",
    country: "Deutschland",
    geohash: "u33db",
    startsAt: "2026-08-01T11:00:00+02:00",
    endsAt: "2026-08-01T13:00:00+02:00",
    coverImage: "https://picsum.photos/seed/cueup-evt-ber/1200/1500",
    capacity: 400,
    attending: 142,
    priceEur: 29,
    description:
      "HIIT trifft Beat: Deniz bringt dich mit synchronisierter Musik an dein Limit. Handtuch nicht vergessen.",
  },
  {
    id: "evt-muc-0719",
    title: "Streetdance Jam – Open Floor",
    trainer: { name: "Ayana Brown", handle: "@ayana.moves", initials: "AB" },
    genres: ["Streetdance", "Afro"],
    venue: "Backstage Halle",
    city: "München",
    country: "Deutschland",
    geohash: "u281z",
    startsAt: "2026-07-19T15:00:00+02:00",
    endsAt: "2026-07-19T18:00:00+02:00",
    coverImage: "https://picsum.photos/seed/cueup-evt-muc/1200/1500",
    capacity: 250,
    attending: 233,
    priceEur: null,
    description:
      "Gratis Community-Jam mit offenem Floor. Cypher, Workshops und Live-DJ. Komm wie du bist.",
  },
  {
    id: "evt-ham-0726",
    title: "Zumba Beach Party – Hafen-Special",
    trainer: { name: "Sofia Marín", handle: "@sofia.zin", initials: "SM", verified: true },
    genres: ["Zumba", "Reggaeton"],
    venue: "Stage Open Air",
    city: "Hamburg",
    country: "Deutschland",
    geohash: "u1x0p",
    startsAt: "2026-07-26T16:00:00+02:00",
    endsAt: "2026-07-26T19:00:00+02:00",
    coverImage: "https://picsum.photos/seed/cueup-evt-ham/1200/1500",
    capacity: 800,
    attending: 651,
    priceEur: 35,
    description:
      "Open-Air-Zumba direkt am Wasser mit Sonnenuntergang-Set. Neon-Outfits ausdrücklich erwünscht.",
  },
  {
    id: "evt-fra-0809",
    title: "Reggaeton Heat – Skyline Session",
    trainer: { name: "Luca Romano", handle: "@luca.reggae", initials: "LR" },
    genres: ["Reggaeton", "Afro"],
    venue: "Batschkapp",
    city: "Frankfurt a. M.",
    country: "Deutschland",
    geohash: "u0yjx",
    startsAt: "2026-08-09T14:00:00+02:00",
    endsAt: "2026-08-09T16:30:00+02:00",
    coverImage: "https://picsum.photos/seed/cueup-evt-fra/1200/1500",
    capacity: 300,
    attending: 88,
    priceEur: 25,
    description:
      "Heiße Reggaeton-Choreos mit Luca. Für alle Level, viel Hüfte, noch mehr Spaß.",
  },
];

const CREWS: Crew[] = [
  {
    id: "crew-1",
    eventId: "evt-cgn-0712",
    type: "ride",
    host: { handle: "@neon_nadia", initials: "NN" },
    origin: "Frankfurt a. M.",
    departure: "2026-07-12T09:30:00+02:00",
    spotsTotal: 4,
    members: [
      { handle: "@neon_nadia", initials: "NN" },
      { handle: "@joy.dances", initials: "JD" },
    ],
    note: "Fahre meinen Kombi, Platz für Glitzer-Outfits 😄 Tankkosten teilen.",
  },
  {
    id: "crew-2",
    eventId: "evt-cgn-0712",
    type: "ride",
    host: { handle: "@beat_bjoern", initials: "BB" },
    origin: "München",
    departure: "2026-07-12T06:00:00+02:00",
    spotsTotal: 3,
    members: [{ handle: "@beat_bjoern", initials: "BB" }],
    note: "Früher Start, dafür entspannt ankommen. Playlist-Wünsche willkommen.",
  },
  {
    id: "crew-3",
    eventId: "evt-cgn-0712",
    type: "room",
    host: { handle: "@lena.moves", initials: "LM" },
    hotel: "Motel One Köln-Mediapark",
    nights: 1,
    costPerPersonEur: 45,
    spotsTotal: 2,
    members: [{ handle: "@lena.moves", initials: "LM" }],
    note: "Twin-Zimmer, eine Person gesucht. Check-in Sa, Check-out So.",
  },
];

export function listEvents(): CueEvent[] {
  return [...EVENTS].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export function getEvent(id: string): CueEvent | null {
  return EVENTS.find((e) => e.id === id) ?? null;
}

export function getCrews(eventId: string): Crew[] {
  return CREWS.filter((c) => c.eventId === eventId);
}

/** Distinct-Städte für Filter-Chips. */
export function eventCities(): string[] {
  return Array.from(new Set(EVENTS.map((e) => e.city)));
}

/** Distinct-Genres für Filter-Chips. */
export function eventGenres(): DanceGenre[] {
  return Array.from(new Set(EVENTS.flatMap((e) => e.genres)));
}
