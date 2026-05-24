// Copy blocks and structured content for the freight dispatch demo site.
// All KPI / metric values follow the demo-safe proof policy in clientdesign.md §5.3.

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/* ---------------- Hero ---------------- */
export const HERO = {
  eyebrow: "Dispatch & logistics",
  headline: "Freight dispatch that keeps your trucks moving",
  subhead:
    "Lane-matched loads, MC and insurance verification, and broker comms handled — so owner-operators and small fleets keep wheels turning.",
  primaryCta: { label: "Get a free quote", href: "#quote-form" },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
  microTrust: "Sample figures shown for demonstration only.",
};

/* ---------------- Logo strip ---------------- */
// Generic placeholder labels — replace with real broker / carrier logos only if rights-cleared.
export const LOGO_STRIP = {
  caption: "Trusted by fleets and brokers",
  logos: [
    "Northbound",
    "Lanes & Co",
    "Cargo Direct",
    "FreightHaus",
    "Pinegrid",
    "Atlas Carriers",
  ],
};

/* ---------------- Metrics ---------------- */
export const METRICS = [
  { value: "2,400+", label: "Loads booked", note: "sample" },
  { value: "24–48 hr", label: "Onboarding window", note: "typically" },
  { value: "48 states", label: "Lane coverage" },
  { value: "1.5×", label: "Avg loads per week", note: "example" },
];
export const METRICS_DISCLAIMER =
  "Sample figures for demonstration. Results vary by lane, equipment, and market.";

/* ---------------- Equipment ---------------- */
export const EQUIPMENT = [
  { name: "Dry van", desc: "53′ dry van loads across all regions." },
  { name: "Reefer", desc: "Temperature-controlled freight, multi-stop capable." },
  { name: "Flatbed", desc: "Steel, lumber, and machinery freight." },
  { name: "Step deck", desc: "Tall and over-dimensional loads." },
  { name: "Power only", desc: "Drop-and-hook, broker trailers." },
  { name: "Hotshot", desc: "Class 3–5 expedited freight." },
];

/* ---------------- Feature split (dispatch platform) ---------------- */
export const PLATFORM = {
  eyebrow: "Dispatch platform",
  title: "Loads matched to your lanes and equipment",
  body:
    "We pull from load boards, direct broker relationships, and recurring lane partners — then negotiate, paper, and dispatch on your behalf. You see the full thread.",
  bullets: [
    "Lane-first matching, not just per-mile chasing",
    "Broker comms handled — you stay in the loop",
    "BOL, POD, and invoicing routed for you",
  ],
};

/* ---------------- Lanes ---------------- */
export const LANES = {
  eyebrow: "Lanes & coverage",
  title: "Consistent freight on your preferred corridors",
  subhead:
    "Active matching across high-volume corridors. We tune your dispatch profile to the lanes you actually want to run.",
  corridors: [
    { name: "Midwest → Southeast", from: "Chicago, IL", to: "Atlanta, GA" },
    { name: "Texas Triangle", from: "Dallas, TX", to: "Houston, TX" },
    { name: "West Coast I-5", from: "Seattle, WA", to: "Los Angeles, CA" },
    { name: "Northeast I-95", from: "New York, NY", to: "Miami, FL" },
    { name: "Mountain West", from: "Denver, CO", to: "Salt Lake City, UT" },
    { name: "Cross-border", from: "Laredo, TX", to: "El Paso, TX" },
  ],
};

/* ---------------- How it works ---------------- */
export const STEPS = [
  {
    title: "Share equipment & lanes",
    body: "Tell us your trucks, trailers, and preferred corridors.",
  },
  {
    title: "We verify MC & insurance",
    body: "Standard carrier vetting and onboarding paperwork.",
  },
  {
    title: "Loads matched; broker comms handled",
    body: "We negotiate, rate-confirm, and dispatch.",
  },
  {
    title: "You haul — we handle paperwork",
    body: "BOL, POD, invoicing, and follow-up.",
  },
];

/* ---------------- Requirements ---------------- */
export const REQUIREMENTS = {
  eyebrow: "Requirements",
  title: "What you need to start",
  items: [
    "Active MC number",
    "Active DOT number",
    "Certificate of Insurance (auto + cargo)",
    "W-9 on file",
    "Signed dispatch agreement",
    "Direct deposit or factoring details",
  ],
  disclaimer:
    "Demo website. Not affiliated with FMCSA. MC/DOT verification required for service.",
};

/* ---------------- Trust band ---------------- */
export const TRUST = {
  eyebrow: "Built for operators",
  title: "Dispatch you can verify. Loads you can count on.",
  body:
    "We exist to keep small fleets and owner-operators booked on lanes they want — without chasing brokers all day.",
  stats: [
    { value: "Up to 48 hr", label: "Onboarding" },
    { value: "Dedicated", label: "Dispatch support" },
    { value: "Transparent", label: "Rate visibility" },
  ],
};

/* ---------------- Testimonials ---------------- */
export const TESTIMONIALS = [
  {
    quote:
      "Service quality has been steady. They keep us informed on every load and handle paperwork without follow-up from me.",
    name: "M. Alvarez",
    role: "Owner-operator",
    region: "TX",
    fleet: "1 truck · Dry van",
  },
  {
    quote:
      "Dispatch picks up. Brokers get answers. That alone changed how my week feels.",
    name: "J. Patel",
    role: "Fleet owner",
    region: "OH",
    fleet: "3–10 trucks · Reefer + Van",
  },
  {
    quote:
      "I asked for lanes east of the Mississippi only. That's what I got — no surprises.",
    name: "R. Coleman",
    role: "Owner-operator",
    region: "GA",
    fleet: "1 truck · Flatbed",
  },
];

/* ---------------- Pricing ---------------- */
export const PRICING_TIERS = [
  {
    name: "Owner-operator",
    tagline: "For single-truck carriers.",
    price: "5%",
    priceUnit: "of gross",
    featured: false,
    features: [
      "Lane-matched dispatch",
      "Broker comms handled",
      "Standard paperwork (BOL, POD)",
      "Dedicated dispatcher",
      "Weekly settlement support",
    ],
    cta: { label: "Request dispatch", href: "#quote-form" },
  },
  {
    name: "Small fleet",
    tagline: "For 2–10 trucks.",
    price: "Custom",
    priceUnit: "by fleet size",
    featured: true,
    features: [
      "Everything in Owner-operator",
      "Multi-truck planning",
      "Lane partner sourcing",
      "Priority dispatch coverage",
      "Custom reporting cadence",
    ],
    cta: { label: "Talk to dispatch", href: "#quote-form" },
  },
  {
    name: "Power only / Hotshot",
    tagline: "Drop-and-hook + expedited.",
    price: "Custom",
    priceUnit: "by lane & load type",
    featured: false,
    features: [
      "Drop-and-hook coverage",
      "Expedited lane sourcing",
      "Broker trailer programs",
      "Routing & layover support",
    ],
    cta: { label: "Get a quote", href: "#quote-form" },
  },
];
export const PRICING_DISCLAIMER =
  "Rates are not guaranteed and depend on lane, load type, and broker terms.";

/* ---------------- FAQ ---------------- */
export const FAQ = [
  {
    q: "Who is this dispatch service for?",
    a: "Owner-operators and small fleets (1–10 trucks) running dry van, reefer, flatbed, step deck, power only, or hotshot equipment.",
  },
  {
    q: "What do I need to start?",
    a: "Active MC and DOT numbers, a valid certificate of insurance, a signed W-9, and a dispatch agreement. We typically onboard in 24–48 hours.",
  },
  {
    q: "Do you guarantee a rate per mile?",
    a: "No. Rates are not guaranteed and depend on lane, load type, and broker terms. We focus on transparent quoting and lane-fit matching.",
  },
  {
    q: "Will I see broker communications?",
    a: "Yes. We thread broker comms back to you and document load details so nothing lives only in someone's inbox.",
  },
  {
    q: "Can I pick my lanes?",
    a: "Yes. We tune your dispatch profile to the corridors and regions you want to run.",
  },
  {
    q: "How is paperwork handled?",
    a: "BOLs, PODs, rate confirmations, and invoicing are routed and tracked. Factoring or direct settlement supported.",
  },
];

/* ---------------- Final CTA ---------------- */
export const FINAL_CTA = {
  title: "Ready to keep your trucks moving?",
  body: "Get a no-pressure quote. We'll review your equipment and lanes within one business day.",
  cta: { label: "Get a free quote", href: "#quote-form" },
};

/* ---------------- Footer ---------------- */
export const FOOTER = {
  columns: [
    {
      heading: "Services",
      links: [
        { label: "Dispatch services", href: "/services" },
        { label: "How it works", href: "/how-it-works" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Terms", href: "#" },
        { label: "Privacy", href: "#" },
        { label: "Carrier agreement", href: "#" },
      ],
    },
  ],
  legal:
    "Demo website. Not affiliated with FMCSA. MC/DOT verification required for service.",
  ratesDisclaimer:
    "Rates are not guaranteed and depend on lane, load type, and broker terms.",
};

/* ---------------- Equipment options used by QuoteForm ---------------- */
export const EQUIPMENT_OPTIONS = [
  "Dry van",
  "Reefer",
  "Flatbed",
  "Step deck",
  "Power only",
  "Hotshot",
];

export const INSURANCE_LIMITS = [
  "$100k cargo / $1M auto",
  "$250k cargo / $1M auto",
  "$500k cargo / $1M auto",
  "Other",
];
