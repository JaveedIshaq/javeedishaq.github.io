import { Icons } from "@/components/common/icons";

// Mirrors the TECHNICAL SKILLS section of the Flutter resume, in priority order.
// No self-ratings: each description says where the skill was used in production.
export interface skillsInterface {
  name: string;
  description: string;
  icon: any;
}

export const skills: skillsInterface[] = [
  {
    name: "Flutter",
    description:
      "6+ years shipping iOS and Android apps: plantUSA and WarrantIQ live on the stores, and a 10k+ user, 4.8★ membership app.",
    icon: Icons.flutter,
  },
  {
    name: "Dart",
    description:
      "BLoC, Riverpod and Clean Architecture; 7,275+ Stack Overflow reputation answering Dart and Flutter questions.",
    icon: Icons.dart,
  },
  {
    name: "Supabase",
    description:
      "Postgres, RLS, Edge Functions, auth and storage behind plantUSA, Kridaz and the AI room visualiser.",
    icon: Icons.supabase,
  },
  {
    name: "Firebase",
    description: "Auth, push notifications and real-time data for client apps.",
    icon: Icons.firebase,
  },
  {
    name: "PostgreSQL",
    description:
      "Schema design, RLS policies, exclusion constraints against double-booking, pgvector similarity search.",
    icon: Icons.postgresql,
  },
  {
    name: "Gemini API",
    description:
      "AI inside apps: plant photo diagnosis, receipt scanning, document checks and room visualisation, with strict JSON output.",
    icon: Icons.gemini,
  },
  {
    name: "OpenAI API",
    description: "Structured output and embeddings in side projects.",
    icon: Icons.openai,
  },
  {
    name: "Node.js / NestJS",
    description: "Working knowledge: REST APIs, background jobs and webhooks.",
    icon: Icons.nestjs,
  },
  {
    name: "TypeScript",
    description: "Supabase Edge Functions and Next.js admin panels.",
    icon: Icons.typescript,
  },
  {
    name: "Next.js",
    description: "Admin panels for Flutter apps (Kridaz, room visualiser).",
    icon: Icons.nextjs,
  },
  {
    name: "Git & CI/CD",
    description: "GitHub workflows, automated builds and regular store releases.",
    icon: Icons.git,
  },
];

export const featuredSkills = skills.slice(0, 6);
