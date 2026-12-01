// Content for the home page. Numbers come from the Flutter resume — keep them in sync.
// Resume source: career-growth-job-search/career/flutter-job-search/Javeed_Ishaq_Flutter_Resume.pdf

export const heroStats = [
  { value: "6+ yrs", label: "Flutter in production" },
  { value: "7,275+", label: "Stack Overflow reputation" },
  { value: "10k+", label: "users on one app · 4.8★" },
  { value: "~300 ms", label: "AI plant ID, down from ~8 s" },
];

/** Who I've shipped for — plain text, no logos. */
export const workedWith = [
  "Crunch Africa",
  "Hyperhire",
  "Alchemify Space",
  "Clients in the UK, Canada, South Africa, South Korea & India",
];

export interface FeaturedWork {
  id: string;
  name: string;
  tagline: string;
  status: string;
  summary: string;
  result: string;
  stack: string[];
  /** Phone screenshot, or omit and set `logo` to show the app icon instead. */
  image?: string;
  logo?: string;
  imageAlt: string;
  href: string;
  links?: { label: string; href: string }[];
}

/** Three hero projects on the home page — real phone screenshots only. */
export const featuredWork: FeaturedWork[] = [
  {
    id: "plantusa",
    name: "plantUSA",
    tagline: "AI plant identifier",
    status: "Live · App Store & Google Play",
    summary:
      "Point the camera at a plant, get the species and a disease diagnosis. I built the Flutter app and moved identification onto a vector search over our own catalog.",
    result: "Identification ~8 s → ~300 ms",
    stack: ["Flutter", "Supabase", "pgvector", "Gemini"],
    image: "/projects/plantusa/app-home-clean.jpg",
    imageAlt: "plantUSA app home screen with plant search, articles and camera button",
    href: "/projects/plantusa",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/plantusa-plant-identifier/id6742569762" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.plantusa.mobile" },
    ],
  },
  {
    id: "warrantiq",
    name: "WarrantIQ",
    tagline: "My own app — AI warranty tracker",
    status: "Live · Google Play",
    summary:
      "Snap a receipt and AI reads the product, date and serial number. On-device expiry reminders, WhatsApp sharing, claim PDFs and a home-screen widget.",
    result: "Designed, built and shipped solo",
    stack: ["Flutter", "AI receipt scanning", "Local notifications", "Widgets"],
    image: "/projects/warrantiq/app-home.jpg",
    imageAlt: "WarrantIQ home screen showing the next warranty to expire and a list of warranties",
    href: "/projects/warrantiq",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=space.alchemify.warrantiq" },
    ],
  },
  {
    id: "kridaz",
    name: "Kridaz",
    tagline: "Sports venue booking",
    status: "Live · Google Play",
    summary:
      "Player and venue-owner app on one Supabase backend: slot booking that can't double-book, Razorpay checkout with webhooks, entry passes and phone OTP sign-in.",
    result: "Double-booking blocked at the database",
    stack: ["Flutter", "Supabase", "Razorpay", "Next.js admin"],
    logo: "/projects/kridaz/logo.png",
    imageAlt: "Kridaz app icon",
    href: "/projects/kridaz",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kridaz.app" }],
  },
];

/** "What I do" — three short columns. */
export const services = [
  {
    title: "Flutter apps, end to end",
    text: "iOS and Android from first screen to store release. Clean Architecture with BLoC or Riverpod, offline-first sync, real-time updates.",
  },
  {
    title: "The backend behind them",
    text: "Supabase (Postgres, RLS, Edge Functions), Firebase, Laravel or Node.js APIs. Payments, bookings, webhooks and admin panels.",
  },
  {
    title: "AI features that ship",
    text: "Gemini and OpenAI inside real apps: photo diagnosis, receipt scanning, document checks, always with strict JSON and a fallback.",
  },
];

/** Earlier client apps — shown as a compact list on /projects and in case-study footers. */
export const clientApps = [
  { id: "nft-membership", name: "Hide Me Please", what: "NFT membership · 10k+ users · 4.8★" },
  { id: "carpool", name: "CarPool", what: "Live tracking · ride-sharing" },
  { id: "sabroso-pakistan", name: "Sabroso", what: "Food ordering & delivery" },
  { id: "breadex", name: "BaridX", what: "Shipping · live parcel tracking" },
  { id: "mulavip-rentals", name: "Mulavip Rentals", what: "Bookings · live availability" },
];

// Mirrors the TECHNICAL SKILLS section of the Flutter resume — add nothing that isn't there.
export const skillGroups = [
  {
    title: "Mobile (core)",
    items:
      "Flutter, Dart, BLoC, Riverpod, Clean Architecture, offline-first sync, real-time updates, responsive UI, performance optimization",
  },
  {
    title: "App features",
    items:
      "Payment gateways, booking & ordering flows, live tracking, authentication, push notifications, App Store & Google Play release",
  },
  {
    title: "Backend",
    items:
      "Supabase (Postgres, RLS, Edge Functions), Firebase, PostgreSQL, REST APIs, Laravel APIs, JWT auth, real-time subscriptions, payment webhooks",
  },
  {
    title: "AI in apps",
    items: "Gemini and OpenAI APIs, structured JSON output, image-based diagnosis, pgvector similarity search",
  },
  { title: "Working knowledge", items: "TypeScript, Node.js/NestJS, Next.js admin panels" },
  { title: "Tools", items: "Git, GitHub, CI/CD, Docker, Jira, ClickUp" },
];

export const community = [
  { title: "Stack Overflow", text: "7,275+ reputation in Dart & Flutter · 5M+ people reached" },
  { title: "GDG Live Pakistan", text: "Core team · technical speaker" },
  { title: "Remotebase Hackfest", text: "Team lead" },
  { title: "Mentoring", text: "Volunteer Flutter developer, Zena Tamkin (women in tech)" },
];
