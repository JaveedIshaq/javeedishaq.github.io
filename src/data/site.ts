// Single source of truth for the portfolio content.
// Numbers mirror the Flutter resume — keep them in sync when it changes.

export const site = {
  name: "Javeed Ishaq",
  title: "Javeed Ishaq — I build iPhone & Android apps for startups and businesses",
  role: "Senior Flutter Engineer",
  /** Client-facing line used in the hero eyebrow. */
  tagline: "App developer for startups & businesses",
  description:
    "I turn app ideas into polished iPhone and Android apps — and build everything behind them: logins, payments, bookings, admin panels and AI features. One senior engineer, from first call to App Store launch.",
  url: "https://www.javeedishaq.com",
  email: "ishaqjaveed1@gmail.com",
  resume: "/javeed-ishaq-resume.pdf",
  availability: "Taking on new app projects",
  /** Shown on the résumé page, for recruiters. */
  jobAvailability: "Open to remote senior Flutter roles & contracts",
  calendly: "https://calendly.com/javeedishaq",
  /** Google Analytics 4 measurement ID (public by design). */
  gaId: "G-2CNXJ2M4N0",
  /** Web3Forms access key for the contact form (public by design). */
  web3formsKey: "0eca55c4-a5aa-4954-9d75-25e07258a784",
  devtoUser: "javeedishaq",
  location: "Sahiwal, Pakistan",
  timezone: "Asia/Karachi",
  whatsapp: { number: "923101556061", display: "+92 310 1556061" },
  company: { name: "Alchemify Space", url: "https://www.alchemifyspace.com" },
  ogImage: "/og-image.png",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/javeedishaq" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/javeed-ishaq/" },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/4778545/javeed-ishaq" },
  { label: "X / Twitter", href: "https://x.com/javeedishaq" },
  { label: "Dev.to", href: "https://dev.to/javeedishaq" },
  { label: "Calendly", href: "https://calendly.com/javeedishaq" },
];

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  unit?: string;
  label: string;
  decimals?: number;
}

/** Home page: numbers a client cares about. */
export const stats: Stat[] = [
  { value: 6, suffix: "+", unit: "yrs", label: "building iPhone & Android apps" },
  { value: 10, suffix: "k+", label: "users on one app · rated 4.8★" },
  { value: 4, label: "countries with happy clients" },
  { value: 0.3, unit: "s", label: "AI photo answers, down from 8 s", decimals: 1 },
];

/** Résumé page: numbers a recruiter cares about. */
export const resumeStats: Stat[] = [
  { value: 6, suffix: "+", unit: "yrs", label: "Flutter in production" },
  { value: 7.2, suffix: "K+", label: "Stack Overflow reputation", decimals: 1 },
  { value: 10, suffix: "k+", label: "users on one app · rated 4.8★" },
  { value: 300, prefix: "~", unit: "ms", label: "AI plant ID, down from ~8 s" },
];

export const marquee = [
  "iPhone & Android",
  "Bookings",
  "Payments",
  "Live tracking",
  "AI features",
  "Admin panels",
  "Works offline",
  "Push notifications",
  "App Store launch",
  "Ongoing support",
];

export const clients = ["Crunch Africa", "Hyperhire", "Alchemify Space", "Clients in the UK, South Africa, South Korea & India"];

export const services = [
  {
    no: "01",
    title: "Turn your idea into a real app",
    text: "You have the idea and know your customers, but no tech team. I take it from a rough sketch to a working app on the App Store and Google Play. One codebase runs on both iPhone and Android, so you pay for one build, not two.",
    tags: ["First version (MVP)", "iPhone + Android", "Store launch"],
  },
  {
    no: "02",
    title: "Everything behind the app",
    text: "Sign-up and login, payments, bookings, notifications and an admin panel for your team. One person owns all of it, so nothing falls between three freelancers blaming each other.",
    tags: ["Payments", "Bookings", "Admin panel"],
  },
  {
    no: "03",
    title: "AI that actually helps your users",
    text: "Recognise a photo, read a receipt, check a document, answer from your own data. Built to be fast, to double-check its answers, and to fall back gracefully instead of breaking.",
    tags: ["Photo AI", "Document scanning", "Smart search"],
  },
  {
    no: "04",
    title: "Rescue or take over your app",
    text: "Previous developer disappeared? App crashing, slow, or stuck in store review? I review the code, tell you honestly what state it is in, fix what is broken and keep shipping updates.",
    tags: ["Code review", "Bug fixing", "Ongoing support"],
  },
];

export const workProcess = [
  {
    title: "Free call",
    text: "30 minutes. You explain the idea or the problem; I tell you honestly what it takes — even if the answer is that you don't need an app yet.",
  },
  {
    title: "Plan & quote",
    text: "A written plan: the screens, the features for the first version, a timeline and a clear price. No surprise bills.",
  },
  {
    title: "Build, with weekly demos",
    text: "You get a test version on your own phone and a short update every week, so you see progress and can steer early.",
  },
  {
    title: "Launch",
    text: "I prepare the store listings and handle App Store and Google Play review, so your app goes live without the usual rejections.",
  },
  {
    title: "Support & grow",
    text: "After launch I stay on for fixes, updates and new features — monthly, or whenever you need it.",
  },
];

export const faq = [
  {
    q: "Do I need separate apps for iPhone and Android?",
    a: "No. I build with Flutter, Google's toolkit for writing one app that runs natively on both. You get two store apps from one codebase — less cost, and both stay in sync.",
  },
  {
    q: "How long does it take to build an app?",
    a: "It depends on the features. A focused first version usually takes a few weeks to a couple of months. After our first call you get a written timeline, and the weekly demos show you exactly where things are.",
  },
  {
    q: "How much does it cost?",
    a: "Every app is different, so I quote after understanding what you need. You can pick a fixed price for a clearly defined first version, or a monthly arrangement for ongoing work. Either way, you know the cost before work starts.",
  },
  {
    q: "Can you take over an app someone else started?",
    a: "Yes. I start with a code review, explain what is solid and what is risky in plain words, then fix, finish or improve it — whichever makes more sense for your budget.",
  },
  {
    q: "Who owns the code and the app?",
    a: "You do. The code, the store listings and the accounts are yours. I can work inside your own App Store, Google Play and code accounts from day one.",
  },
  {
    q: "Can you build the admin panel and backend too?",
    a: "Yes — that is the point of hiring one engineer for the whole app. Logins, database, payments, notifications and a web admin panel for your team are all part of the job.",
  },
  {
    q: "I'm not in Pakistan. Does remote work, well, work?",
    a: "I have built apps for clients in the UK, South Africa, South Korea and India. We agree on overlapping hours, you get weekly updates, and I'm reachable on WhatsApp, email or a call.",
  },
];

export const experience = [
  {
    company: "Alchemify Space",
    role: "Founder · Senior Flutter Engineer",
    period: "2025 — Now",
    place: "Remote",
    text: "Shipped plantUSA, an AI room visualiser for a UK fireplace retailer, Kridaz, and my own app WarrantIQ.",
  },
  {
    company: "Crunch Africa",
    role: "Product Engineer (Flutter, Full-Stack)",
    period: "2024 — Now",
    place: "Johannesburg · Remote",
    text: "Lead mobile UI and architecture. Shipped CarPool to both stores and added Gemini document checks to HaloCare.",
  },
  {
    company: "Hyperhire",
    role: "Senior Flutter Developer (Full Stack)",
    period: "2023 — 2024",
    place: "South Korea · Remote",
    text: "Built Hide Me Please, an NFT membership app with 10,000+ users rated 4.8 on Google Play, plus Supabase real-time features.",
  },
  {
    company: "Crunch Africa",
    role: "Senior Apps Developer",
    period: "2020 — 2023",
    place: "Johannesburg · Remote",
    text: "CarPool live tracking, the Crunch Card wallet and payments app, and Crunch AI Photo on the App Store.",
  },
  {
    company: "GTek Solutions",
    role: "Full Stack Engineer",
    period: "2018 — 2020",
    place: "Lahore",
    text: "Mobile and web products on custom backends: auth, push notifications and operational workflows.",
  },
  {
    company: "EEIZO IT Solutions",
    role: "Full Stack Engineer",
    period: "2017 — 2018",
    place: "Sahiwal",
    text: "Cross-platform mobile apps with backend integration; improved stability and delivery quality.",
  },
];

export const skillGroups = [
  { title: "Mobile", items: ["Flutter", "Dart", "BLoC", "Riverpod", "Clean Architecture", "Offline-first sync", "Real-time", "Performance"] },
  { title: "App features", items: ["Payments", "Booking flows", "Live tracking", "Auth", "Push notifications", "Store releases"] },
  { title: "Backend", items: ["Supabase", "RLS", "Edge Functions", "Firebase", "PostgreSQL", "REST", "Laravel APIs", "Webhooks"] },
  { title: "AI in apps", items: ["Gemini", "OpenAI", "Structured JSON", "Image diagnosis", "pgvector"] },
  { title: "Also", items: ["TypeScript", "Node.js / NestJS", "Next.js admin", "Git", "CI/CD", "Docker"] },
];

export const community = [
  { title: "Stack Overflow", text: "7.2K+ reputation in Dart & Flutter · 5M+ people reached" },
  { title: "GDG Live Pakistan", text: "Core team · technical speaker" },
  { title: "Remotebase Hackfest", text: "Team lead" },
  { title: "Mentoring", text: "Volunteer Flutter developer, Zena Tamkin (women in tech)" },
];
