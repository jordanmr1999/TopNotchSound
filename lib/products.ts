// ---------------------------------------------------------------------------
// Top Notch Sound — product catalog
// Single source of truth for the shop grid, 3D models, and the AI Sound Matcher.
// ---------------------------------------------------------------------------

export type Category = "home" | "portable" | "pro" | "sub" | "array";

/** Parameters that drive the procedural 3D model in components/three. */
export interface ModelSpec {
  kind: "bookshelf" | "tower" | "box" | "sub" | "array";
  /** number of woofer cones on the baffle */
  woofers: number;
  /** woofer cone radius in scene units */
  wooferSize: number;
  /** show a compression-driver horn near the top */
  horn: boolean;
  /** cabinet dimensions in scene units [w, h, d] */
  size: [number, number, number];
  /** cabinet tint */
  tint: string;
}

export interface Product {
  id: string;
  name: string;
  line: string; // short family label, e.g. "Home" / "Touring"
  tagline: string;
  category: Category;
  /** MSRP per unit in USD; null = custom quote only */
  price: number | null;
  priceLabel: string;
  // --- matching attributes ---
  spaceMin: number; // sq ft
  spaceMax: number; // sq ft
  crowdMin: number; // people
  crowdMax: number; // people
  indoor: boolean;
  outdoor: boolean;
  /** searchable use-case tags used by the recommendation engine */
  tags: string[];
  // --- spec sheet ---
  power: string;
  maxSpl: string;
  drivers: string;
  weight: string;
  coverage: string;
  // --- presentation ---
  accent: string; // hex, used for card + 3D accents
  description: string;
  highlights: string[];
  model: ModelSpec;
}

export const products: Product[] = [
  {
    id: "bantam-b2",
    name: "Bantam B2",
    line: "Home",
    tagline: "Big sound, small footprint.",
    category: "home",
    price: 349,
    priceLabel: "$349 each",
    spaceMin: 60,
    spaceMax: 280,
    crowdMin: 1,
    crowdMax: 8,
    indoor: true,
    outdoor: false,
    tags: ["home", "indoor", "small", "music", "desk", "bedroom", "bookshelf", "hifi"],
    power: "60W RMS",
    maxSpl: "108 dB",
    drivers: '1× 5" woofer · 1" silk tweeter',
    weight: "4.1 kg",
    coverage: "90° × 70°",
    accent: "#ffb43d",
    description:
      "A compact two-way monitor hand-built for desks, shelves and bedrooms. Warm, detailed and room-filling without dominating the space.",
    highlights: ["Hand-finished birch cabinet", "Front-ported for tight bass", "Wired or Bluetooth"],
    model: { kind: "bookshelf", woofers: 1, wooferSize: 0.42, horn: false, size: [1, 1.6, 0.95], tint: "#1a1a1d" },
  },
  {
    id: "parlour-p4",
    name: "Parlour P4",
    line: "Home",
    tagline: "Your living room, upgraded.",
    category: "home",
    price: 1290,
    priceLabel: "$1,290 each",
    spaceMin: 200,
    spaceMax: 650,
    crowdMin: 2,
    crowdMax: 25,
    indoor: true,
    outdoor: false,
    tags: ["home", "indoor", "music", "hifi", "living-room", "tower", "medium"],
    power: "150W RMS",
    maxSpl: "114 dB",
    drivers: '2× 6.5" woofers · 1" horn-loaded tweeter',
    weight: "16 kg",
    coverage: "100° × 60°",
    accent: "#ff8a3d",
    description:
      "A floor-standing tower for proper living-room listening, with effortless dynamics for movie nights and house parties alike.",
    highlights: ["Floor-standing 3-way", 'Down-firing 8" passive radiator', "Custom veneer options"],
    model: { kind: "tower", woofers: 2, wooferSize: 0.4, horn: true, size: [0.95, 3.2, 0.95], tint: "#161618" },
  },
  {
    id: "yard-boss",
    name: "Yard Boss",
    line: "Portable",
    tagline: "Grab it. Plug it. Done.",
    category: "portable",
    price: 899,
    priceLabel: "$899",
    spaceMin: 300,
    spaceMax: 1800,
    crowdMin: 10,
    crowdMax: 90,
    indoor: true,
    outdoor: true,
    tags: ["party", "portable", "outdoor", "backyard", "tailgate", "wedding", "small-event", "battery", "indoor"],
    power: "500W peak",
    maxSpl: "122 dB",
    drivers: '1× 12" woofer · 1.4" compression horn',
    weight: "13 kg",
    coverage: "90° conical",
    accent: "#ff5a1f",
    description:
      "An all-in-one battery PA with a built-in mixer and wireless mic input. The do-everything box for backyard limes, pop-ups and small fetes.",
    highlights: ["8-hour battery", "2-channel mixer + Bluetooth", "Weather-resistant build"],
    model: { kind: "box", woofers: 1, wooferSize: 0.62, horn: true, size: [1.3, 2.0, 1.15], tint: "#141416" },
  },
  {
    id: "fete-215",
    name: "Fete 215",
    line: "Pro",
    tagline: "The workhorse for the function.",
    category: "pro",
    price: 2450,
    priceLabel: "$2,450 each",
    spaceMin: 1000,
    spaceMax: 6000,
    crowdMin: 80,
    crowdMax: 450,
    indoor: true,
    outdoor: true,
    tags: ["wedding", "party", "venue", "club", "fete", "dj", "outdoor", "indoor", "medium-event", "large"],
    power: "1400W peak",
    maxSpl: "133 dB",
    drivers: '2× 15" woofers · 3" titanium horn',
    weight: "31 kg",
    coverage: "60° × 40°",
    accent: "#ff5a1f",
    description:
      "A powered full-range top box that anchors weddings, fetes and club rigs. Headroom for days, voiced to stay clean when the night gets loud.",
    highlights: ["Onboard DSP presets", "Pole or fly mountable", "Pairs with Iron Horse subs"],
    model: { kind: "box", woofers: 2, wooferSize: 0.55, horn: true, size: [1.35, 2.7, 1.25], tint: "#121214" },
  },
  {
    id: "iron-horse-218",
    name: "Iron Horse 218",
    line: "Pro",
    tagline: "Bass you feel in your chest.",
    category: "sub",
    price: 3200,
    priceLabel: "$3,200 each",
    spaceMin: 1500,
    spaceMax: 12000,
    crowdMin: 150,
    crowdMax: 2000,
    indoor: true,
    outdoor: true,
    tags: ["bass", "sub", "club", "carnival", "venue", "outdoor", "indoor", "dj", "large", "low-end"],
    power: "2400W peak",
    maxSpl: "140 dB",
    drivers: '2× 18" long-excursion drivers',
    weight: "62 kg",
    coverage: "Omni (LF)",
    accent: "#ffb43d",
    description:
      "A dual-18 subwoofer engineered for serious low-end. Carts and recessed handles make a heavy box move like a lighter one.",
    highlights: ["Tuned down to 30 Hz", "Cardioid array-ready", "Tour-grade plywood + steel"],
    model: { kind: "sub", woofers: 2, wooferSize: 0.66, horn: false, size: [2.6, 1.5, 1.4], tint: "#0f0f11" },
  },
  {
    id: "mas-truck-stack",
    name: "Mas Truck Stack",
    line: "Touring",
    tagline: "Engineered for the road. Tuned for the road march.",
    category: "array",
    price: null,
    priceLabel: "Custom quote",
    spaceMin: 5000,
    spaceMax: 60000,
    crowdMin: 500,
    crowdMax: 6000,
    indoor: false,
    outdoor: true,
    tags: ["carnival", "outdoor", "parade", "soundtruck", "jouvert", "soca", "huge", "mobile", "festival", "large"],
    power: "Scalable · 20kW+",
    maxSpl: "145 dB+",
    drivers: "Modular line array + sub wall",
    weight: "Per build",
    coverage: "Long-throw forward",
    accent: "#ff5a1f",
    description:
      "Our signature mobile rig: a truck-mounted array and sub wall built to push clean, long-throw sound down the avenue for hours. Designed around your truck and route.",
    highlights: ["Built to your chassis", "Generator + power management", "Road-march voiced & weather-sealed"],
    model: { kind: "array", woofers: 4, wooferSize: 0.34, horn: true, size: [1.5, 4.2, 1.0], tint: "#101012" },
  },
  {
    id: "big-yard-array",
    name: "Big Yard Array",
    line: "Touring",
    tagline: "Stadium-grade, scaled to your event.",
    category: "array",
    price: null,
    priceLabel: "Custom quote",
    spaceMin: 8000,
    spaceMax: 200000,
    crowdMin: 1000,
    crowdMax: 25000,
    indoor: true,
    outdoor: true,
    tags: ["stadium", "concert", "festival", "venue", "huge", "outdoor", "indoor", "line-array", "touring", "large"],
    power: "Scalable · 40kW+",
    maxSpl: "148 dB+",
    drivers: "Flyable 3-way line array modules",
    weight: "Per build",
    coverage: "Configurable splay",
    accent: "#ffb43d",
    description:
      "A flyable line array system for concerts, festivals and large venues. Scales from a few boxes a side to a full hang, with consistent coverage front to back.",
    highlights: ["Flyable & ground-stackable", "Predictable, even coverage", "Full system design included"],
    model: { kind: "array", woofers: 6, wooferSize: 0.3, horn: true, size: [1.8, 4.6, 0.9], tint: "#0e0e10" },
  },
];

export const categoryLabels: Record<Category, string> = {
  home: "Home",
  portable: "Portable",
  pro: "Pro / Events",
  sub: "Subwoofer",
  array: "Touring / Array",
};

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
