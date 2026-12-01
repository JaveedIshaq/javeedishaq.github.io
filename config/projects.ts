import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface CaseStudy {
  headline: string;
  intro: string;
  status?: string;
  meta: { label: string; value: string }[];
  problem: { title: string; body: string };
  architecture: {
    title: string;
    flow: { name: string; note: string; highlight?: boolean }[];
    pipelines: { label: string; text: string }[];
  };
  decisions: { title: string; why: string }[];
  code?: { file: string; snippet: string };
  next?: { label: string; href: string };
}

export interface ProjectInterface {
  id: string;
  /** One short line shown under the name on cards. */
  tagline?: string;
  /** App Store / Google Play links. */
  storeLinks?: { label: string; href: string }[];
  /** Real phone screenshots (portrait). Shown in phone frames. */
  screens?: string[];
  /** Show only the app icon (no screenshots), e.g. when a client prefers it. */
  logoOnly?: boolean;
  /** Square app icon for cards. Falls back to companyLogoImg. */
  icon?: string;
  /** Status line on the card when there are no store links (e.g. "Website live"). */
  badge?: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
  /** When set, /projects/<id> renders as a full case study. */
  caseStudy?: CaseStudy;
}

export const Projects: ProjectInterface[] = [
  {
    id: "plantusa",
    icon: "/projects/plantusa/icon.png",
    companyName: "plantUSA — AI Plant Identifier",
    tagline: "Camera to diagnosis in about 300 ms",
    screens: ["/projects/plantusa/app-home-clean.jpg"],
    storeLinks: [
      { label: "App Store", href: "https://apps.apple.com/us/app/plantusa-plant-identifier/id6742569762" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.plantusa.mobile" },
    ],
    type: "Professional",
    category: ["Mobile Dev", "AI/ML", "Full Stack"],
    shortDescription:
      "Flutter + Supabase app, live on the App Store and Google Play: snap a plant photo and get species details and a disease diagnosis. A pgvector lookup cut identification from ~8 s to ~300 ms.",
    websiteLink: "https://theplantusa.com",
    techStack: ["Flutter", "Gemini", "pgvector", "Supabase", "PostgreSQL", "Dart"],
    startDate: new Date("2025-01-01"),
    endDate: new Date("2026-06-01"),
    companyLogoImg: "/projects/plantusa/cover.png",
    caseStudy: {
      headline: "plantUSA: plant identification in ~300 ms instead of ~8 s.",
      intro:
        "A camera app has to answer fast. Sending every photo to a large vision model took ~8 seconds, so I moved identification onto a vector search over our own plant catalog, with a quick verification step.",
      status: "LIVE · App Store & Google Play",
      meta: [
        { label: "Role", value: "Flutter app, Supabase backend, AI pipeline" },
        { label: "Result", value: "~8 s → ~300 ms identification" },
        { label: "Stack", value: "Flutter · Supabase · pgvector · Gemini" },
      ],
      problem: {
        title: "Full-model detection took ~8 seconds per photo — too slow for a camera app.",
        body: "Users point the camera at a plant and expect an answer right away. The original flow asked a vision model to produce the full plant profile from scratch every time: slow, costly per call, and free to describe plants that are not in our catalog.",
      },
      architecture: {
        title: "Describe, embed, retrieve, verify — then read from our own database.",
        flow: [
          { name: "Flutter app", note: "compress to 512px" },
          { name: "Gemini", note: "name + embedding", highlight: true },
          { name: "Supabase Postgres", note: "pgvector · match_plants" },
        ],
        pipelines: [
          {
            label: "DETECT",
            text: "Photo → Gemini returns common + scientific name → gemini-embedding-001 (768-dim) → match_plants top-5 by cosine distance → Gemini picks the best of the 5 → full record from the plants table",
          },
          {
            label: "BACKFILL",
            text: "Admin tool embeds every catalog plant and disease and stores vectors in Postgres; match_diseases serves the diagnosis side",
          },
        ],
      },
      decisions: [
        {
          title: "Retrieve from our catalog instead of generating answers",
          why: "Results always come from curated plant records, so the app never shows a species we have no care data for.",
        },
        {
          title: "Verify against 5 candidates, not 1",
          why: "The nearest vector is not always right. A short second Gemini call picks from the top 5 by number, which is cheap and fixes most near-misses.",
        },
        {
          title: "Strict timeouts and a fallback path",
          why: "Each step has a timeout. If the RAG path fails or the catalog is not embedded yet, the app falls back to full model detection instead of showing an error.",
        },
        {
          title: "Strict JSON for diagnosis",
          why: "Health status, disease name and confidence level come back as structured JSON, so the Flutter UI renders them without parsing free text.",
        },
      ],
      code: {
        file: "match_plants.sql",
        snippet: `CREATE OR REPLACE FUNCTION public.match_plants(
  query_embedding vector(768),
  match_count integer DEFAULT 5
) RETURNS TABLE (id uuid, common_name text, similarity double precision)
LANGUAGE sql STABLE AS $$
  SELECT id, common_name,
         1 - (embedding <=> query_embedding) AS similarity
  FROM public.plants
  WHERE embedding IS NOT NULL
  ORDER BY embedding <=> query_embedding
  LIMIT match_count;
$$;`,
      },
      next: { label: "WarrantIQ — AI warranty tracker", href: "/projects/warrantiq" },
    },
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "plantUSA is a Flutter + Supabase app, live on the App Store and Google Play, that turns a plant photo into species details and a disease diagnosis.",
      ],
      bullets: [
        "RAG detection path on Gemini embeddings and pgvector: ~8 s → ~300 ms.",
        "Strict JSON diagnosis: health status, disease name, confidence level.",
        "Admin tool to backfill catalog embeddings.",
      ],
    },
  },
  {
    id: "warrantiq",
    icon: "/projects/warrantiq/icon.png",
    companyName: "WarrantIQ — AI Warranty Tracker",
    tagline: "My own app, designed, built and shipped solo",
    type: "Personal",
    category: ["Mobile Dev", "AI/ML", "Full Stack"],
    shortDescription:
      "My own Flutter app, live on Google Play. Snap a receipt and AI reads the product, purchase date and serial number. On-device expiry reminders, WhatsApp sharing, claim PDFs and a home-screen widget.",
    websiteLink: "https://play.google.com/store/apps/details?id=space.alchemify.warrantiq",
    storeLinks: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=space.alchemify.warrantiq" },
    ],
    screens: [
      "/projects/warrantiq/app-home.jpg",
      "/projects/warrantiq/app-scan.jpg",
      "/projects/warrantiq/app-claim.jpg",
    ],
    techStack: ["Flutter", "Dart", "Riverpod", "Supabase", "Firebase"],
    startDate: new Date("2026-06-01"),
    endDate: new Date("2026-11-01"),
    companyLogoImg: "/projects/warrantiq/app-home.jpg",
    caseStudy: {
      headline: "WarrantIQ: every warranty in one place, read from a photo of the receipt.",
      intro:
        "People lose receipts and miss warranty deadlines. I built a product of my own end to end: Flutter app, Supabase backend, AI receipt reading, subscriptions and store release.",
      status: "LIVE · Google Play",
      meta: [
        { label: "Role", value: "Solo: product, design, Flutter, backend, release" },
        { label: "Platform", value: "Android (Flutter)" },
        { label: "Stack", value: "Flutter · Riverpod · Supabase · Firebase" },
      ],
      problem: {
        title: "Warranties fail at the moment you need them: the receipt is gone, the date is forgotten.",
        body: "Typing product details into an app is the step everyone skips. The app had to do the typing: take a photo, fill the form, and remind you before the warranty runs out, even with no network.",
      },
      architecture: {
        title: "Photo in, structured warranty out, reminders on the device.",
        flow: [
          { name: "Flutter app", note: "Riverpod · go_router" },
          { name: "AI receipt reader", note: "structured JSON", highlight: true },
          { name: "Supabase", note: "auth · storage · Postgres" },
        ],
        pipelines: [
          {
            label: "SCAN",
            text: "Camera or shared image → resized and compressed on device → AI returns product, brand, date and serial as JSON → user confirms the pre-filled form",
          },
          {
            label: "REMIND",
            text: "Expiry dates schedule local notifications in the user's time zone; a home-screen widget shows the next warranty to expire",
          },
        ],
      },
      decisions: [
        {
          title: "AI fills the form, the user confirms it",
          why: "The model's answer is a draft, never saved silently. A wrong date is one tap to fix, and the user trusts what they confirmed.",
        },
        {
          title: "Reminders live on the device",
          why: "Local notifications fire without a server round trip or a network connection, so a reminder is never lost to a backend outage.",
        },
        {
          title: "Feature-first folders with Riverpod",
          why: "Each feature (scan, reminders, share-in, premium, widget) owns its providers, models and screens, so features ship without touching each other.",
        },
        {
          title: "Production basics from day one",
          why: "Sentry crash reporting, Mixpanel events, remote config, in-app updates and subscriptions were in the first release, not added after problems.",
        },
      ],
      next: { label: "Kridaz — sports venue booking", href: "/projects/kridaz" },
    },
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "WarrantIQ is my own product: a Flutter warranty tracker, live on Google Play.",
      ],
      bullets: [
        "AI reads product, date and serial number from a receipt photo.",
        "On-device reminders, WhatsApp sharing, claim PDFs and a home-screen widget.",
      ],
    },
  },
  {
    id: "kridaz",
    icon: "/projects/kridaz/logo.png",
    companyName: "Kridaz — Sports Venue Booking",
    tagline: "Player app, venue-owner app and admin on one backend",
    storeLinks: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kridaz.app" },
    ],
    type: "Professional",
    category: ["Mobile Dev", "Full Stack", "Backend"],
    shortDescription:
      "Flutter app for players and venue owners on one Supabase backend, with a Next.js admin: slot booking that can't double-book, Razorpay checkout with webhooks, QR entry passes and phone OTP sign-in.",
    techStack: ["Flutter", "Dart", "Riverpod", "Supabase", "PostgreSQL", "Next.js"],
    startDate: new Date("2026-06-01"),
    endDate: new Date("2026-11-01"),
    companyLogoImg: "/projects/kridaz/logo.png",
    logoOnly: true,
    caseStudy: {
      headline: "Kridaz: booking a sports court with money involved, and no double-bookings.",
      intro:
        "Two players can tap the same 6:30 slot at the same second. I built the Flutter app and the Supabase backend so that only one of them can ever pay for it.",
      status: "LIVE · Google Play",
      meta: [
        { label: "Role", value: "Flutter app, Supabase backend, Next.js admin" },
        { label: "Users", value: "Players · venue owners · admins" },
        { label: "Stack", value: "Flutter · Riverpod · Supabase · Razorpay" },
      ],
      problem: {
        title: "Bookings, payments and refunds have to agree, even when the network doesn't.",
        body: "Players pay part online and part at the venue, repeat bookings weekly and cancel late. Owners need today's bookings and revenue. A payment that succeeds while the app is offline must still end up as a booking.",
      },
      architecture: {
        title: "The database is the referee; the app and the webhook just ask it.",
        flow: [
          { name: "Flutter app", note: "player + owner roles" },
          { name: "Supabase Postgres", note: "slot holds · constraints", highlight: true },
          { name: "Razorpay", note: "checkout · webhooks" },
        ],
        pipelines: [
          {
            label: "BOOK",
            text: "Pick slot → atomic hold in Postgres → Razorpay checkout → webhook confirms payment → booking + QR entry pass + invoice",
          },
          {
            label: "RECOVER",
            text: "Payment succeeded but the app closed → webhook and a reconcile job finish the booking; safe retries never charge twice",
          },
        ],
      },
      decisions: [
        {
          title: "Block double-booking in the database, not the app",
          why: "A Postgres exclusion constraint on court and time range means two overlapping bookings cannot both be saved, whatever the client does.",
        },
        {
          title: "Webhook is the source of truth for payments",
          why: "The app's success screen is not trusted on its own. The booking is confirmed when Razorpay's signed webhook arrives.",
        },
        {
          title: "One app, two roles",
          why: "Players and venue owners share one Flutter codebase and one backend; role-based screens keep the release process single.",
        },
        {
          title: "Phone OTP sign-in",
          why: "Players in the target market sign in with a phone number, not an email and password.",
        },
      ],
      code: {
        file: "bookings_wallet_money_path.sql",
        snippet: `alter table public.court_slots
  add constraint court_slots_no_overlap
  exclude using gist (
    court_id with =,
    tstzrange(starts_at, ends_at, '[)') with &&
  )
  where (status in ('available', 'held', 'booked', 'blocked'));`,
      },
      next: { label: "plantUSA — AI plant identifier", href: "/projects/plantusa" },
    },
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "Kridaz is a sports venue booking platform: a Flutter app for players and venue owners, a Supabase backend and a Next.js admin.",
      ],
      bullets: [
        "Slot booking without double-booking (Postgres exclusion constraint).",
        "Razorpay checkout with webhooks and safe retries.",
        "QR entry passes, invoices, notifications and phone OTP sign-in.",
      ],
    },
  },
  {
    id: "nft-membership",
    companyName: "Hide Me Please — NFT Membership App",
    storeLinks: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kr.hideme" },
    ],
    type: "Professional",
    category: ["Mobile Dev", "Full Stack"],
    shortDescription:
      "Built at Hyperhire: a Flutter NFT membership app with BLoC and secure transactions. 10,000+ users, rated 4.8 on Google Play.",
    techStack: ["Flutter", "Dart", "BLOC", "REST APIs"],
    startDate: new Date("2023-10-01"),
    endDate: new Date("2024-11-01"),
    companyLogoImg: "/projects/nft-membership/logo.png",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "Hide Me Please is an NFT membership app I built in Flutter while placed with Hyperhire (South Korea). It serves 10,000+ users and is rated 4.8 on Google Play.",
      ],
      bullets: [
        "BLoC state management across membership, benefits and transaction flows.",
        "Secure transaction flows for membership purchases.",
        "Production releases for a team working across time zones.",
      ],
    },
  },
  {
    id: "carpool",
    icon: "/projects/carpool/icon.png",
    companyName: "CarPool — Ride-sharing",
    storeLinks: [
      { label: "App Store", href: "https://apps.apple.com/au/app/carpool-eco-ride-sharing/id6836771037" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=au.com.carpoolapp.mobile" },
    ],
    type: "Professional",
    category: ["AI/ML", "Backend", "Mobile Dev"],
    shortDescription:
      "Ride-sharing app at Crunch Africa. I built its live tracking and real-time sync in Flutter, then prepared it for production and shipped it to the App Store and Google Play (2026), including a guardrailed Gemini vehicle lookup.",
    techStack: ["Flutter", "Dart", "REST APIs", "Gemini", "AWS"],
    startDate: new Date("2020-03-01"),
    endDate: new Date("2026-11-01"),
    companyLogoImg: "/projects/carpool/logo.jpg",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "CarPool calculates ride credits from vehicle data, so a wrong CO₂ figure has a real cost. I built the AI vehicle lookup to be useful without being trusted blindly.",
        "Earlier, as Senior Apps Developer, I built CarPool's real-time tracking and live sync in Flutter.",
      ],
      bullets: [
        "Gemini returns car configurations as structured JSON.",
        "Input validation against prompt injection and per-user rate limits.",
        "AI-generated rows are stored as unverified with a source tag; a plausibility range stops a made-up CO₂ figure from driving ride credits.",
        "Production hardening: admin-only AI endpoints, rate limits behind CloudFront, nightly and pre-deploy database backups to S3, release to the App Store and Google Play.",
      ],
    },
  },
  {
    id: "sabroso-pakistan",
    companyName: "Sabroso Pakistan App",
    storeLinks: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=pk.com.sabroso.app" },
    ],
    type: "Professional",
    category: ["Mobile Dev", "Full Stack", "UI/UX"],
    shortDescription:
      "High-volume food ordering and delivery app for a major restaurant brand with payment and checkout workflows.",
    techStack: [
      "Flutter",
      "REST APIs",
      "Node.js",
      "Dart",
    ],
    startDate: new Date("2021-01-01"),
    endDate: new Date("2021-12-01"),
    companyLogoImg: "/projects/sabroso/logo.png",
    pagesInfoArr: [
      {
        title: "Ordering Flow",
        description:
          "Customer-facing ordering flows with menu browsing, cart, and checkout.",
        imgArr: ["/logo.png"],
      },
      {
        title: "Payments",
        description:
          "Transaction handling and payment gateway integration for smooth checkout.",
        imgArr: ["/logo.png"],
      },
      {
        title: "Delivery",
        description:
          "Backend-connected delivery workflows focused on reliability.",
        imgArr: ["/logo.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Developed a high-volume food ordering and delivery application for a major restaurant brand using Flutter. Built customer-facing ordering flows, transaction handling, and backend-connected delivery workflows.",
        "Focused on reliability and smooth checkout experience with integrated payment gateways and real-time order tracking.",
      ],
      bullets: [
        "Built a high-volume food ordering app with Flutter for a major restaurant brand.",
        "Implemented customer-facing ordering flows, cart, and checkout.",
        "Integrated payment gateways for smooth transaction handling.",
        "Connected to backend delivery workflows for order fulfillment.",
      ],
    },
  },
  {
    id: "breadex",
    companyName: "BaridX — Shipping & Delivery",
    type: "Professional",
    category: ["Mobile Dev", "Full Stack"],
    shortDescription:
      "Flutter shipping app live on Google Play: send domestic and international shipments, follow each parcel with live tracking, and see delivery history in one place.",
    storeLinks: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.breadex.app" },
    ],
    techStack: ["Flutter", "Dart", "REST APIs", "Node.js"],
    startDate: new Date("2020-06-01"),
    endDate: new Date("2020-12-01"),
    companyLogoImg: "/projects/baridx/logo.png",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "BaridX is a low-cost shipping and delivery app, live on Google Play. I built the customer-facing Flutter app on a REST backend.",
      ],
      bullets: [
        "Send-shipment flow for domestic and international parcels.",
        "Live tracking with a map and a step-by-step status timeline.",
        "Delivered and in-progress shipment history.",
      ],
    },
  },
  {
    id: "mulavip-rentals",
    companyName: "Mulavip Rentals App",
    storeLinks: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=za.co.mulaviprentals.mobile" },
    ],
    type: "Professional",
    category: ["Mobile Dev", "Full Stack", "UI/UX"],
    shortDescription:
      "Rental platform mobile app with booking management, payments, and live availability.",
    techStack: [
      "Flutter",
      "REST APIs",
      "Node.js",
      "Dart",
    ],
    startDate: new Date("2019-06-01"),
    endDate: new Date("2019-12-01"),
    companyLogoImg: "/projects/mulavip/logo.png",
    pagesInfoArr: [
      {
        title: "Booking",
        description:
          "Rental booking management with live availability and scheduling.",
        imgArr: ["/logo.png"],
      },
      {
        title: "Payments",
        description:
          "Payment gateway integration for secure rental transactions.",
        imgArr: ["/logo.png"],
      },
      {
        title: "Availability",
        description:
          "Real-time availability workflows for rental items.",
        imgArr: ["/logo.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Built a rental platform mobile app with booking management, payment integration, and live availability workflows.",
        "The app features real-time rental availability, seamless booking, and secure payment processing for a complete rental experience.",
      ],
      bullets: [
        "Built a rental platform app with booking management and live availability.",
        "Integrated payment gateways for secure rental transactions.",
        "Added real-time rental availability for better user experience.",
      ],
    },
  },
  {
    id: "nurselife",
    companyName: "HaloCare — On-Demand Nurse Staffing",
    icon: "/projects/nurselife/icon.png",
    badge: "Website live · apps coming soon",
    websiteLink: "https://halocarehealth.app/",
    type: "Professional",
    category: ["AI/ML", "Backend", "Full Stack"],
    shortDescription:
      "On-demand nursing platform in South Africa (Crunch Africa): nurses pick hospital and agency shifts. I built AI verification of nurse certifications with Gemini, strict JSON and a human-in-the-loop review flow.",
    techStack: ["Gemini", "Supabase", "Typescript", "PostgreSQL", "Flutter"],
    startDate: new Date("2024-12-01"),
    endDate: new Date("2026-11-01"),
    companyLogoImg: "/projects/nurselife/logo.png",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "On HaloCare, nurses upload certifications and documents that admins must check before a nurse can work. I built an AI step that does the first pass, while keeping the final decision with a person.",
        "A Supabase Edge Function (TypeScript/Deno) sends each uploaded document to Gemini and validates a strict JSON result: extracted fields, readability, a 0–1 confidence score, issues and a draft approve/reject note. Work runs through a cron-drained job queue.",
      ],
      bullets: [
        "The AI never approves or rejects. Admins accept, edit or dismiss each suggestion, and every action is stored as a quality signal.",
        "The manual review path keeps working if the AI fails.",
        "Every AI call is logged (model, prompt/completion tokens, latency, status) and shown in an admin AI Runs dashboard.",
        "Wrote a cost report estimating document-verification AI spend at current volume.",
      ],
    },
  },
  {
    id: "huntkit",
    icon: "/projects/huntkit/icon.svg",
    companyName: "HuntKit — AI Job-Match Assistant",
    badge: "Side project · live demo",
    type: "Personal",
    category: ["Full Stack", "AI/ML", "Backend", "Web Dev"],
    shortDescription:
      "Live AI job coach: paste a job description and RAG retrieves your real resume and project data to return a match score, strengths/gaps, tailored bullets, and interview questions — with citations, no invented experience.",
    websiteLink: "https://hunt-kit.netlify.app/",
    githubLink: "https://github.com/JaveedIshaq/job-huntkit-workspace",
    techStack: [
      "Nest.js",
      "Typescript",
      "PostgreSQL",
      "Prisma",
      "Next.js",
      "OpenAI",
      "Netlify",
    ],
    startDate: new Date("2026-07-01"),
    endDate: new Date("2026-10-01"),
    companyLogoImg: "/projects/huntkit/screenshot.png",
    caseStudy: {
      headline: "HuntKit: a job coach that grounds every answer in your real experience.",
      intro:
        "Generic AI resume tools invent achievements. I built a RAG system that only uses what you have actually done — and shows its sources.",
      status: "LIVE",
      meta: [
        { label: "Role", value: "Solo — design, backend, web, deploy" },
        { label: "Timeline", value: "Jul – Oct 2026" },
        { label: "Stack", value: "NestJS · Postgres/pgvector · Next.js" },
      ],
      problem: {
        title: "Tailoring a resume for every job is slow — and AI tools make things up.",
        body: "Job seekers paste a description into a chatbot and get confident bullets about projects they never did. I wanted the opposite: answers you can trust because each one points back to a specific part of your own profile.",
      },
      architecture: {
        title: "Two pipelines: ingest once, retrieve per job.",
        flow: [
          { name: "Next.js dashboard", note: "Netlify" },
          { name: "NestJS API", note: "JWT · Render", highlight: true },
          { name: "PostgreSQL + pgvector", note: "Prisma" },
        ],
        pipelines: [
          {
            label: "INGEST",
            text: "Resume + project write-ups → chunk → OpenAI text-embedding-3-small → store vectors",
          },
          {
            label: "ANALYZE",
            text: "Job description → embed → top-8 cosine retrieval → gpt-4o-mini structured output with chunk citations",
          },
        ],
      },
      decisions: [
        {
          title: "pgvector inside Postgres, not a separate vector DB",
          why: "One database for users, jobs and embeddings keeps joins simple, backups in one place and hosting cheap for an MVP.",
        },
        {
          title: "Every chunk goes to the model with its id",
          why: "Retrieved chunks are labelled with their chunk id and source, strengths come back referencing those ids, and the API returns the citations to the dashboard.",
        },
        {
          title: "No evidence, no model call",
          why: "If retrieval finds no profile context, the API records a low_context run and asks the user to add sources instead of letting the model guess.",
        },
        {
          title: "AI-run observability from day one",
          why: "Every analysis logs model, token counts, latency, status and the retrieved chunk ids to an ai_runs table, so bad answers can be debugged instead of guessed at.",
        },
      ],
      code: {
        file: "profile-retrieval.service.ts",
        snippet: `const results = await this.prisma.$queryRaw<RetrievedChunk[]>\`
  SELECT c.id, c.content, ps.title AS source_title,
         1 - (c.embedding <=> \${vectorLiteral}::vector) AS score
  FROM profile_chunks c
  JOIN profile_sources ps ON ps.id = c.profile_source_id
  WHERE c.user_id = \${userId}::uuid AND ps.status = 'ready'
  ORDER BY c.embedding <=> \${vectorLiteral}::vector
  LIMIT \${limit}
\`;`,
      },
      next: { label: "plantUSA — RAG plant identifier", href: "/projects/plantusa" },
    },
    pagesInfoArr: [
      {
        title: "Landing & Dashboard",
        description:
          "Next.js dashboard: add your profile, save jobs, track them through the pipeline, and run AI match analysis.",
        imgArr: ["/projects/huntkit/screenshot.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "HuntKit is a solo full-stack MVP that grounds every job-match suggestion in your real experience. Paste a job description and a RAG pipeline retrieves the most relevant resume and project chunks, then returns a match score, strengths and gaps, tailored resume bullets, likely interview questions, and citations to the exact profile parts it used.",
        "Built as a Turborepo monorepo with a NestJS + PostgreSQL/pgvector API (deployed on Render) and a Next.js dashboard (deployed on Netlify).",
      ],
      bullets: [
        "NestJS JWT authentication and user profiles.",
        "Profile ingest pipeline: chunking and OpenAI embeddings stored in PostgreSQL with pgvector.",
        "pgvector cosine-similarity retrieval feeding structured OpenAI outputs with citations.",
        "Job pipeline tracking from saved to offer, plus AI run observability.",
        "Prisma data layer and Next.js dashboard; deployed on Netlify + Render.",
      ],
    },
  },
];

/** Other store-live apps I worked on (no detail page; cards link to the store). */
export interface MoreApp {
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  /** Who it was built for, shown under the card. */
  client: string;
  links: { label: string; href: string }[];
}

export const moreApps: MoreApp[] = [
  {
    name: "Crunch AI Photo",
    subtitle: "AI photo app",
    description: "Built at Crunch Africa and released on the App Store.",
    icon: "/projects/crunch-ai-photo/icon.png",
    client: "Crunch Africa",
    links: [{ label: "App Store", href: "https://apps.apple.com/tr/app/crunch-ai-photo/id1670924532" }],
  },
  {
    name: "Akyurt Online",
    subtitle: "Online market app",
    description: "Built for a freelance client: a local online market app, live on Google Play.",
    icon: "/projects/akyurt/icon.png",
    client: "Freelance client",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=tr.com.akyurt.online" }],
  },
];

export const featuredProjects = Projects.slice(0, 3);
