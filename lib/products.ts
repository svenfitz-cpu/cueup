export type Product = {
  id: string;
  title: string;
  brand: string;
  size: string;
  condition: string;
  priceEur: number;
  image: string;
  sellerName: string;
  sellerCity: string;
  /** Wann das Inserat live ging (epoch ms). Bestimmt das First-Cue-Fenster. */
  listedAt: number;
  /** Dauer des exklusiven Premium-Vorabzugriffs in Minuten. */
  premiumWindowMin: number;
  /** Optionaler Bezug zu einem Event (state-übergreifender Datenfluss). */
  relatedEventId?: string;
};

type ProductSeed = Omit<Product, "listedAt"> & { listedMinAgo: number };

// Demo-Datenquelle. In Produktion: Firestore / Supabase.
// listedMinAgo steuert, ob ein Inserat noch im First-Cue-Fenster ist.
const MOCK: ProductSeed[] = [
  {
    id: "rare-001",
    title: "Strong Nation Neon Crop – Drop 'Tokyo'",
    brand: "STRONG (Resale)",
    size: "S",
    condition: "Neu mit Etikett",
    priceEur: 119,
    image: "https://picsum.photos/seed/cueup-neon-crop/800/800",
    sellerName: "@neon_nadia",
    sellerCity: "Köln",
    premiumWindowMin: 15,
    listedMinAgo: 2, // ~13 Min First-Cue-Fenster verbleiben
    relatedEventId: "evt-cgn-0712",
  },
  {
    id: "rare-002",
    title: "Limited Leggings 'Acid Wave'",
    brand: "Zumba® Wear (Resale)",
    size: "M",
    condition: "Sehr gut",
    priceEur: 74,
    image: "https://picsum.photos/seed/cueup-leggings/800/800",
    sellerName: "@joy.dances",
    sellerCity: "Berlin",
    premiumWindowMin: 15,
    listedMinAgo: 11, // ~4 Min verbleiben
  },
  {
    id: "rare-003",
    title: "Sneaker 'Glow Runner' – Sondermodell",
    brand: "Generisch (Resale)",
    size: "39",
    condition: "Gut",
    priceEur: 89,
    image: "https://picsum.photos/seed/cueup-sneaker/800/800",
    sellerName: "@beat_bjoern",
    sellerCity: "München",
    premiumWindowMin: 15,
    listedMinAgo: 40, // frei für alle
  },
  {
    id: "rare-004",
    title: "Neon Tank 'Volt' – Vintage 2019",
    brand: "STRONG (Resale)",
    size: "L",
    condition: "Getragen",
    priceEur: 49,
    image: "https://picsum.photos/seed/cueup-tank/800/800",
    sellerName: "@lena.moves",
    sellerCity: "Hamburg",
    premiumWindowMin: 15,
    listedMinAgo: 8, // ~7 Min verbleiben
  },
  {
    id: "rare-005",
    title: "Bumbag 'Festival Pink'",
    brand: "Generisch (Resale)",
    size: "Onesize",
    condition: "Neu",
    priceEur: 32,
    image: "https://picsum.photos/seed/cueup-bag/800/800",
    sellerName: "@mara.fitfire",
    sellerCity: "Köln",
    premiumWindowMin: 15,
    listedMinAgo: 120, // frei für alle
  },
  {
    id: "rare-006",
    title: "Cap 'Reflective Lime'",
    brand: "Zumba® Wear (Resale)",
    size: "Onesize",
    condition: "Sehr gut",
    priceEur: 28,
    image: "https://picsum.photos/seed/cueup-cap/800/800",
    sellerName: "@neon_nadia",
    sellerCity: "Frankfurt a. M.",
    premiumWindowMin: 15,
    listedMinAgo: 1, // ~14 Min verbleiben
  },
];

export function listProducts(): Product[] {
  return MOCK.map(({ listedMinAgo, ...p }) => ({
    ...p,
    listedAt: Date.now() - listedMinAgo * 60_000,
  }));
}

export function getProduct(id: string): Product | null {
  return listProducts().find((p) => p.id === id) ?? null;
}
