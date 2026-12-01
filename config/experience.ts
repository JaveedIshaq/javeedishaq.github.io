import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "alchemify-space",
    position: "Senior Flutter Engineer (Freelance)",
    company: "Alchemify Space",
    location: "Remote",
    startDate: new Date("2025-01-01"),
    endDate: "Present",
    description: [
      "Shipped plantUSA, an AI plant identifier live on the App Store and Google Play: a Flutter + Supabase app that turns a plant photo into species details and a disease diagnosis. A pgvector lookup cut identification from ~8 s to ~300 ms.",
      "Built an AI room visualiser for a UK fireplace retailer: a Flutter (Riverpod) staff app where agents photograph a customer's room and see the selected product rendered into it, backed by Supabase and a Next.js admin. Shipped regular store releases.",
      "Built Kridaz, a sports venue booking app live on Google Play: Flutter player and venue-owner app on Supabase with a Next.js admin. Slot booking without double-booking, Razorpay checkout with webhooks, notifications and phone OTP sign-in.",
    ],
    achievements: [
      "plantUSA: strict JSON diagnosis (health status, disease name, confidence) rendered straight into the Flutter UI, with a fallback to full model detection.",
      "Room visualiser: catalog selections plus reference images build the prompt server-side; generation is rate-limited.",
      "Kridaz: Postgres exclusion constraints block double-booking; safe payment retries, GST invoices and QR entry passes.",
      "WarrantIQ (own product): AI receipt scanning, on-device reminders, claim PDFs and a home-screen widget, live on Google Play.",
    ],
    skills: ["Flutter", "Dart", "Riverpod", "Supabase", "PostgreSQL", "Gemini", "Next.js"],
    companyUrl: "https://www.alchemifyspace.com",
  },
  {
    id: "crunch-africa-2",
    position: "Product Engineer (Flutter, Full-Stack), Part-time",
    company: "Crunch Africa",
    location: "Johannesburg, South Africa (Remote) · rejoined",
    startDate: new Date("2024-12-01"),
    endDate: "Present",
    description: [
      "Lead mobile UI and app architecture for Flutter products in production, consuming REST APIs and async data flows.",
      "Own features end to end across mobile UI, API contracts and admin tooling, working directly with backend services.",
      "Built reusable authentication, role-based access and file-upload modules shared across mobile and web clients.",
    ],
    achievements: [
      "Prepared CarPool for production release (rate limits, admin-only AI endpoints, database backups to S3) and shipped it to the App Store and Google Play (2026).",
      "Added AI document verification to HaloCare (on-demand nurse staffing, halocarehealth.app): Gemini checks uploaded nurse certifications and returns a strict JSON result, with admins approving every decision.",
    ],
    skills: ["Flutter", "Dart", "REST APIs", "Supabase", "Typescript", "Gemini", "AWS"],
    companyUrl: "https://crunchafrica.com",
    logo: "/crunch-logo.jpeg",
  },
  {
    id: "hyperhire",
    position: "Senior Flutter Developer (Full Stack)",
    company: "Hyperhire",
    location: "South Korea (Remote)",
    startDate: new Date("2023-10-01"),
    endDate: new Date("2024-11-01"),
    description: [
      "Built Hide Me Please, an NFT membership app (Flutter, BLoC): 10,000+ users, rated 4.8 on Google Play.",
      "Shipped Flutter + Supabase features for production mobile products across multiple time zones.",
      "Delivered real-time sync and backend-connected workflows, from mobile UI through Supabase data flows.",
      "Improved app performance and reliability with optimization work and offline-first patterns.",
    ],
    achievements: [
      "Turned product requirements into shipped features with a team spread across time zones.",
      "Improved real-time sync and screen performance in production apps.",
    ],
    skills: ["Flutter", "Dart", "Supabase", "PostgreSQL", "BLOC", "Riverpod", "Clean Architecture"],
    companyUrl: "https://hyperhire.ai",
    logo: "/hyperhire_logo.jpeg",
  },
  {
    id: "crunch-africa-1",
    position: "Senior Apps Developer",
    company: "Crunch Africa",
    location: "Johannesburg, South Africa (Remote)",
    startDate: new Date("2020-03-01"),
    endDate: new Date("2023-09-01"),
    description: [
      "Built backend-connected Flutter apps for consumer products with real-time operational workflows, including CarPool live tracking and sync.",
      "Built the Crunch Card wallet and payments app for South Africa (since retired from the stores) and shipped Crunch AI Photo (App Store).",
      "Owned cross-platform feature delivery across app UI, API integration and release execution.",
    ],
    achievements: [
      "CarPool: live ride tracking and real-time sync in Flutter.",
      "Shipped features from UI through API integration to store release.",
    ],
    skills: ["Flutter", "Dart", "REST APIs", "Node.js", "Git", "CI/CD"],
    companyUrl: "https://crunchafrica.com",
    logo: "/crunch-logo.jpeg",
  },
  {
    id: "gtek",
    position: "Full Stack Engineer",
    company: "GTek Solutions",
    location: "Lahore, Pakistan",
    startDate: new Date("2018-11-01"),
    endDate: new Date("2020-02-01"),
    description: [
      "Built mobile and web solutions connected to backend services, REST APIs and database-backed workflows.",
      "Shipped user authentication, push notifications and operational workflows across mobile and backend systems.",
    ],
    achievements: [
      "Delivered production mobile and web features on custom backends.",
    ],
    skills: ["Node.js", "REST APIs", "PostgreSQL", "Git"],
    companyUrl: "https://gtek.solutions",
    logo: "/gtek-logo.jpeg",
  },
  {
    id: "eeizo",
    position: "Full Stack Engineer",
    company: "EEIZO IT Solutions",
    location: "Sahiwal, Pakistan",
    startDate: new Date("2017-09-01"),
    endDate: new Date("2018-10-01"),
    description: [
      "Developed cross-platform mobile apps with backend integration and API consumption; improved delivery quality.",
    ],
    achievements: [
      "Improved stability and delivery quality in existing mobile systems.",
    ],
    skills: ["Node.js", "REST APIs", "Git"],
    companyUrl: "https://eeizo.com",
    logo: "/eeizo.jpeg",
  },
];

/** Mirrors "Education & Languages" on the Flutter resume. */
export const education = [
  {
    school: "Virtual University of Pakistan",
    detail: "Master of Computer Science (MCS) coursework",
    years: "2011 – 2014",
  },
  {
    school: "Bahauddin Zakariya University",
    detail: "Bachelor of Arts (B.A.)",
    years: "",
  },
];
