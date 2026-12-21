// Every app on the site. The home page and /work/[slug] both read from here.
// Order matters: featured apps first, then the "earlier apps" list; "next project" follows this order.

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  /** One short line for the home-page list. */
  listLine: string;
  status: string;
  year: string;
  featured?: boolean;
  summary: string;
  result?: string;
  stack: string[];
  /** Portrait phone screenshots (720×1496-ish). */
  screens?: string[];
  /** Landscape web screenshot, shown in a browser frame. */
  webShot?: string;
  icon: string;
  alt: string;
  tone: string;
  client?: string;
  links: { label: string; href: string }[];
  /** Full case study (featured apps). */
  caseStudy?: {
    headline: string;
    intro: string;
    meta: { label: string; value: string }[];
    problem: { title: string; body: string };
    architecture: {
      title: string;
      flow: { name: string; note: string; highlight?: boolean }[];
      pipelines: { label: string; text: string }[];
    };
    decisions: { title: string; why: string }[];
    code?: { file: string; lang: string; snippet: string };
  };
  /** Short write-up for apps without a full case study. */
  details?: { paragraphs: string[]; bullets: string[] };
}

export const projects: Project[] = [
  {
    slug: "plantusa",
    name: "plantUSA",
    tagline: "AI plant identifier",
    listLine: "AI plant ID · ~8 s → ~300 ms",
    status: "Live · App Store & Google Play",
    year: "2025 — 2026",
    featured: true,
    summary:
      "Point the camera at a plant and get its name and a health check. The first version took about 8 seconds per photo — far too slow. I rebuilt the AI behind it so answers now come back in about 0.3 seconds, using only plants the catalog has care data for.",
    result: "Answers ~25× faster: 8 s → 0.3 s",
    stack: ["Flutter", "Supabase", "pgvector", "Gemini"],
    screens: ["/img/work/plantusa.jpg"],
    icon: "/img/work/plantusa-icon.png",
    alt: "plantUSA app home screen with plant search, articles and camera button",
    tone: "#3f6b4a",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/plantusa-plant-identifier/id6742569762" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.plantusa.mobile" },
      { label: "Website", href: "https://theplantusa.com" },
    ],
    caseStudy: {
      headline: "Plant identification in ~300 ms instead of ~8 s.",
      intro:
        "A camera app has to answer fast. Sending every photo to a large vision model took about eight seconds, so I moved identification onto a vector search over our own plant catalog, with a quick verification step on top.",
      meta: [
        { label: "Role", value: "Flutter app, Supabase backend, AI pipeline" },
        { label: "Result", value: "~8 s → ~300 ms identification" },
        { label: "Stack", value: "Flutter · Supabase · pgvector · Gemini" },
      ],
      problem: {
        title: "Full-model detection took ~8 seconds per photo — far too slow for a camera app.",
        body: "Users point the camera at a plant and expect an answer right away. The original flow asked a vision model to write the full plant profile from scratch every time: slow, costly per call, and free to describe plants that aren't in our catalog.",
      },
      architecture: {
        title: "Describe, embed, retrieve, verify — then read from our own database.",
        flow: [
          { name: "Flutter app", note: "compress to 512 px" },
          { name: "Gemini", note: "name + embedding", highlight: true },
          { name: "Supabase Postgres", note: "pgvector · match_plants" },
        ],
        pipelines: [
          {
            label: "Detect",
            text: "Photo → Gemini returns common + scientific name → 768-dim embedding → match_plants top-5 by cosine distance → Gemini picks the best of the five → full record from the plants table.",
          },
          {
            label: "Backfill",
            text: "An admin tool embeds every catalog plant and disease and stores the vectors in Postgres; match_diseases serves the diagnosis side.",
          },
        ],
      },
      decisions: [
        {
          title: "Retrieve from our catalog instead of generating answers",
          why: "Results always come from curated plant records, so the app never shows a species we have no care data for.",
        },
        {
          title: "Verify against five candidates, not one",
          why: "The nearest vector isn't always right. A short second Gemini call picks from the top five by number — cheap, and it fixes most near-misses.",
        },
        {
          title: "Strict timeouts and a fallback path",
          why: "Every step has a timeout. If the RAG path fails or the catalog isn't embedded yet, the app falls back to full model detection instead of showing an error.",
        },
        {
          title: "Strict JSON for diagnosis",
          why: "Health status, disease name and confidence come back as structured JSON, so the Flutter UI renders them without parsing free text.",
        },
      ],
      code: {
        file: "match_plants.sql",
        lang: "SQL",
        snippet: `create or replace function public.match_plants(
  query_embedding vector(768),
  match_count integer default 5
) returns table (id uuid, common_name text, similarity double precision)
language sql stable as $$
  select id, common_name,
         1 - (embedding <=> query_embedding) as similarity
  from public.plants
  where embedding is not null
  order by embedding <=> query_embedding
  limit match_count;
$$;`,
      },
    },
  },
  {
    slug: "warrantiq",
    name: "WarrantIQ",
    tagline: "My own product — AI warranty tracker",
    listLine: "AI receipt scanning · own product",
    status: "Live · Google Play",
    year: "2026",
    featured: true,
    summary:
      "My own product. Snap a receipt and the app reads the product, date and serial number, then reminds you before the warranty runs out and builds the claim PDF for you. I designed, built and launched it alone — the same way I'd build yours.",
    result: "Idea to Google Play, built solo",
    stack: ["Flutter", "Riverpod", "Supabase", "Firebase"],
    screens: ["/img/work/warrantiq.jpg", "/img/work/warrantiq-scan.jpg", "/img/work/warrantiq-claim.jpg"],
    icon: "/img/work/warrantiq-icon.png",
    alt: "WarrantIQ screens: home, receipt scan and claim",
    tone: "#3a4f7a",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=space.alchemify.warrantiq" }],
    caseStudy: {
      headline: "Every warranty in one place, read from a photo of the receipt.",
      intro:
        "People lose receipts and miss warranty deadlines. I built a product of my own end to end: Flutter app, Supabase backend, AI receipt reading, subscriptions and the store release.",
      meta: [
        { label: "Role", value: "Solo: product, design, Flutter, backend, release" },
        { label: "Platform", value: "Android (Flutter)" },
        { label: "Stack", value: "Flutter · Riverpod · Supabase · Firebase" },
      ],
      problem: {
        title: "Warranties fail at the moment you need them: the receipt is gone, the date forgotten.",
        body: "Typing product details into an app is the step everyone skips. So the app does the typing: take a photo, the form fills itself, and you're reminded before the warranty runs out — even with no network.",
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
            label: "Scan",
            text: "Camera or shared image → resized and compressed on device → AI returns product, brand, date and serial as JSON → the user confirms the pre-filled form.",
          },
          {
            label: "Remind",
            text: "Expiry dates schedule local notifications in the user's time zone; a home-screen widget shows the next warranty to expire.",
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
          why: "Local notifications fire without a server round trip or a connection, so a reminder is never lost to a backend outage.",
        },
        {
          title: "Feature-first folders with Riverpod",
          why: "Each feature — scan, reminders, share-in, premium, widget — owns its providers, models and screens, so features ship without touching each other.",
        },
        {
          title: "Production basics from day one",
          why: "Crash reporting, analytics events, remote config, in-app updates and subscriptions were in the first release, not bolted on after problems.",
        },
      ],
    },
  },
  {
    slug: "kridaz",
    name: "Kridaz",
    tagline: "Sports venue booking",
    listLine: "Venue booking · Razorpay · no double-booking",
    status: "Live · Google Play",
    year: "2026",
    featured: true,
    summary:
      "A sports venue booking business: one app for players, one for venue owners. Players book and pay in a few taps and get an entry pass on their phone; owners manage slots and see every booking. Two people can never book the same slot.",
    result: "Double-bookings made impossible",
    stack: ["Flutter", "Supabase", "Razorpay", "Next.js admin"],
    icon: "/img/work/kridaz.png",
    alt: "Kridaz app icon",
    tone: "#7a4a2e",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kridaz.app" }],
    caseStudy: {
      headline: "Booking a court with money involved — and no double-bookings.",
      intro:
        "Two players can tap the same 6:30 slot in the same second. I built the Flutter app and the Supabase backend so that only one of them can ever pay for it.",
      meta: [
        { label: "Role", value: "Flutter app, Supabase backend, Next.js admin" },
        { label: "Users", value: "Players · venue owners · admins" },
        { label: "Stack", value: "Flutter · Riverpod · Supabase · Razorpay" },
      ],
      problem: {
        title: "Bookings, payments and refunds have to agree — even when the network doesn't.",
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
            label: "Book",
            text: "Pick a slot → atomic hold in Postgres → Razorpay checkout → webhook confirms payment → booking + QR entry pass + invoice.",
          },
          {
            label: "Recover",
            text: "Payment succeeded but the app closed → the webhook and a reconcile job finish the booking; safe retries never charge twice.",
          },
        ],
      },
      decisions: [
        {
          title: "Block double-booking in the database, not the app",
          why: "A Postgres exclusion constraint on court and time range means two overlapping bookings can't both be saved, whatever the client does.",
        },
        {
          title: "The webhook is the source of truth for payments",
          why: "The app's success screen isn't trusted on its own. A booking is confirmed when Razorpay's signed webhook arrives.",
        },
        {
          title: "One app, two roles",
          why: "Players and venue owners share one Flutter codebase and one backend; role-based screens keep a single release process.",
        },
        {
          title: "Phone OTP sign-in",
          why: "Players in the target market sign in with a phone number, not an email and password.",
        },
      ],
      code: {
        file: "court_slots_no_overlap.sql",
        lang: "SQL",
        snippet: `alter table public.court_slots
  add constraint court_slots_no_overlap
  exclude using gist (
    court_id with =,
    tstzrange(starts_at, ends_at, '[)') with &&
  )
  where (status in ('available', 'held', 'booked', 'blocked'));`,
      },
    },
  },
  {
    slug: "halocare",
    name: "HaloCare",
    tagline: "On-demand nurse staffing",
    listLine: "AI document verification · nurse staffing",
    status: "Website live · apps coming soon",
    year: "2024 — Now",
    summary:
      "An on-demand nursing platform in South Africa, built at Crunch Africa: nurses pick hospital and agency shifts. I built AI verification of nurse certifications with a human-in-the-loop review flow.",
    stack: ["Gemini", "Supabase Edge Functions", "TypeScript", "PostgreSQL", "Flutter"],
    icon: "/img/work/halocare-icon.png",
    alt: "HaloCare app icon",
    tone: "#2f6466",
    client: "Crunch Africa",
    links: [{ label: "Website", href: "https://halocarehealth.app/" }],
    details: {
      paragraphs: [
        "On HaloCare, nurses upload certifications and documents that admins must check before a nurse can work. I built an AI step that does the first pass, while the final decision stays with a person.",
        "A Supabase Edge Function (TypeScript on Deno) sends each uploaded document to Gemini and validates a strict JSON result: extracted fields, readability, a 0–1 confidence score, issues and a draft approve/reject note. Work runs through a cron-drained job queue.",
      ],
      bullets: [
        "The AI never approves or rejects. Admins accept, edit or dismiss each suggestion, and every action is stored as a quality signal.",
        "The manual review path keeps working if the AI fails.",
        "Every AI call is logged — model, tokens, latency, status — and shown in an admin AI Runs dashboard.",
        "Wrote a cost report estimating document-verification AI spend at current volume.",
      ],
    },
  },
  {
    slug: "hide-me-please",
    name: "Hide Me Please",
    tagline: "NFT membership app",
    listLine: "NFT membership · 10k+ users · 4.8★",
    status: "Live · Google Play",
    year: "2023 — 2024",
    summary:
      "Built at Hyperhire (South Korea): a Flutter NFT membership app with BLoC and secure transaction flows. 10,000+ users, rated 4.8 on Google Play.",
    result: "10,000+ users · rated 4.8★",
    stack: ["Flutter", "Dart", "BLoC", "REST APIs"],
    icon: "/img/work/hide-me-please.png",
    alt: "Hide Me Please app icon",
    tone: "#4b3d6e",
    client: "Hyperhire",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kr.hideme" }],
    details: {
      paragraphs: [
        "Hide Me Please is an NFT membership app I built in Flutter while placed with Hyperhire in South Korea. It serves 10,000+ users and is rated 4.8 on Google Play.",
      ],
      bullets: [
        "BLoC state management across membership, benefits and transaction flows.",
        "Secure transaction flows for membership purchases.",
        "Production releases with a team spread across time zones.",
      ],
    },
  },
  {
    slug: "huntkit",
    name: "HuntKit",
    tagline: "AI job-match assistant",
    listLine: "RAG job coach · NestJS + pgvector",
    status: "Side project · live demo",
    year: "2026",
    summary:
      "Paste a job description and RAG retrieves your real resume and project data to return a match score, strengths and gaps, tailored bullets and interview questions — with citations, no invented experience.",
    stack: ["NestJS", "PostgreSQL + pgvector", "Prisma", "Next.js", "OpenAI"],
    webShot: "/img/work/huntkit.png",
    icon: "/img/work/huntkit-icon.svg",
    alt: "HuntKit dashboard",
    tone: "#5b4a28",
    links: [
      { label: "Live demo", href: "https://hunt-kit.netlify.app/" },
      { label: "GitHub", href: "https://github.com/JaveedIshaq/job-huntkit-workspace" },
    ],
    caseStudy: {
      headline: "A job coach that grounds every answer in your real experience.",
      intro:
        "Generic AI resume tools invent achievements. I built a RAG system that only uses what you have actually done — and shows its sources.",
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
          { name: "Postgres + pgvector", note: "Prisma" },
        ],
        pipelines: [
          {
            label: "Ingest",
            text: "Resume + project write-ups → chunk → text-embedding-3-small → store vectors.",
          },
          {
            label: "Analyze",
            text: "Job description → embed → top-8 cosine retrieval → structured output with chunk citations.",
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
          why: "Retrieved chunks are labelled with their id and source; strengths come back referencing those ids, and the API returns the citations to the dashboard.",
        },
        {
          title: "No evidence, no model call",
          why: "If retrieval finds no profile context, the API records a low_context run and asks the user to add sources instead of letting the model guess.",
        },
        {
          title: "AI-run observability from day one",
          why: "Every analysis logs model, tokens, latency, status and retrieved chunk ids, so bad answers can be debugged instead of guessed at.",
        },
      ],
      code: {
        file: "profile-retrieval.service.ts",
        lang: "TypeScript",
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
    },
  },
  {
    slug: "carpool",
    name: "CarPool",
    tagline: "Eco ride-sharing",
    listLine: "Live tracking · ride-sharing",
    status: "Live · App Store & Google Play",
    year: "2020 — 2026",
    summary:
      "Ride-sharing app at Crunch Africa. I built its live tracking and real-time sync in Flutter, then prepared it for production and shipped it to both stores in 2026 — including a guardrailed Gemini vehicle lookup.",
    stack: ["Flutter", "Dart", "REST APIs", "Gemini", "AWS"],
    icon: "/img/work/carpool-icon.png",
    alt: "CarPool app icon",
    tone: "#2e5a48",
    client: "Crunch Africa",
    links: [
      { label: "App Store", href: "https://apps.apple.com/au/app/carpool-eco-ride-sharing/id6836771037" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=au.com.carpoolapp.mobile" },
    ],
    details: {
      paragraphs: [
        "CarPool calculates ride credits from vehicle data, so a wrong CO₂ figure has a real cost. I built the AI vehicle lookup to be useful without being trusted blindly.",
        "Earlier, as Senior Apps Developer, I built CarPool's real-time tracking and live sync in Flutter.",
      ],
      bullets: [
        "Gemini returns car configurations as structured JSON.",
        "Input validation against prompt injection, plus per-user rate limits.",
        "AI-generated rows are stored as unverified with a source tag; a plausibility range stops a made-up CO₂ figure from driving ride credits.",
        "Production hardening: admin-only AI endpoints, rate limits behind CloudFront, nightly and pre-deploy database backups to S3.",
      ],
    },
  },
  {
    slug: "sabroso",
    name: "Sabroso",
    tagline: "Food ordering & delivery",
    listLine: "Food ordering & delivery",
    status: "Google Play",
    year: "2021",
    summary:
      "A high-volume food ordering and delivery app for a major restaurant brand in Pakistan, with payment and checkout flows.",
    stack: ["Flutter", "Dart", "REST APIs", "Node.js"],
    icon: "/img/work/sabroso.png",
    alt: "Sabroso logo",
    tone: "#6e2c2a",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=pk.com.sabroso.app" }],
    details: {
      paragraphs: [
        "A high-volume food ordering and delivery app for a major restaurant brand, built in Flutter: customer-facing ordering flows, transaction handling and backend-connected delivery workflows.",
        "The focus was reliability and a smooth checkout, with integrated payment gateways and real-time order tracking.",
      ],
      bullets: [
        "Menu browsing, cart and checkout flows.",
        "Payment gateway integration for smooth transactions.",
        "Backend-connected delivery workflows for order fulfilment.",
      ],
    },
  },
  {
    slug: "baridx",
    name: "BaridX",
    tagline: "Shipping & delivery",
    listLine: "Shipping · live parcel tracking",
    status: "Live · Google Play",
    year: "2020",
    summary:
      "A low-cost shipping app: send domestic and international parcels, follow each one with live tracking, and see delivery history in one place.",
    stack: ["Flutter", "Dart", "REST APIs", "Node.js"],
    icon: "/img/work/baridx.png",
    alt: "BaridX logo",
    tone: "#2c4670",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.breadex.app" }],
    details: {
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
    slug: "mulavip",
    name: "Mulavip Rentals",
    tagline: "Rental bookings",
    listLine: "Bookings · live availability",
    status: "Google Play",
    year: "2019",
    summary: "A rental platform app for South Africa with booking management, payments and live availability.",
    stack: ["Flutter", "Dart", "REST APIs", "Node.js"],
    icon: "/img/work/mulavip.png",
    alt: "Mulavip Rentals logo",
    tone: "#655428",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=za.co.mulaviprentals.mobile" }],
    details: {
      paragraphs: [
        "A rental platform mobile app with booking management, payment integration and live availability, so customers see what's free before they book.",
      ],
      bullets: [
        "Booking management with live availability and scheduling.",
        "Payment gateway integration for secure rental transactions.",
        "Real-time availability updates for rental items.",
      ],
    },
  },
];

export const featured = projects.filter((p) => p.featured);
export const moreWork = projects.filter((p) => !p.featured);
