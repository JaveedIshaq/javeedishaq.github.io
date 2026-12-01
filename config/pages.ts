import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
    // featuredDescription: string;
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to my portfolio website.",
    metadata: {
      title: "Home",
      description: "Javeed Ishaq — Senior Flutter Engineer. Production iOS and Android apps with payments, bookings, real-time tracking and AI features, plus the backend behind them.",
    },
  },
  skills: {
    title: "Stack",
    description: "Flutter first. The backend and AI tools I use to ship complete apps.",
    metadata: {
      title: "Tech Stack",
      description:
        "The tools Javeed Ishaq uses in production: Flutter, Dart, Riverpod, BLoC, Clean Architecture, Supabase, Firebase, PostgreSQL, Laravel, REST APIs, Gemini and OpenAI.",
    },
  },
  projects: {
    title: "Work",
    description: "Flutter apps I've designed, built and shipped, for clients and for myself.",
    metadata: {
      title: "Work & Case Studies",
      description: "Flutter apps shipped by Javeed Ishaq: plantUSA (AI plant identifier, ~8 s → ~300 ms), WarrantIQ (AI warranty tracker), Kridaz (sports venue booking), NFT Membership (10k+ users, 4.8★) and more.",
    },
  },
  contact: {
    title: "Let's talk",
    description: "Hiring a senior Flutter engineer, or need an app built? I reply within a day.",
    metadata: {
      title: "Contact — Hire a Senior Flutter Engineer",
      description: "Contact Javeed Ishaq for a remote senior Flutter role or a Flutter app project: new builds, features, performance fixes and store releases. Book a call or send an email.",
    },
  },
  contributions: {
    title: "Open source",
    description: "Merged pull requests to other projects, and code I've published.",
    metadata: {
      title: "Contributions",
      description:
        "Javeed Ishaq's open-source contributions on GitHub — merged pull requests and personal open-source projects.",
    },
  },
  resume: {
    title: "Resume",
    description: "Javeed Ishaq's resume.",
    metadata: {
      title: "Resume",
      description: "Javeed Ishaq's resume.",
    },
  },
  blogs: {
    title: "Writing",
    description:
      "Notes from shipping Flutter apps and the backends behind them.",
    metadata: {
      title: "Writing",
      description:
        "Articles by Javeed Ishaq on Flutter architecture, Supabase backends and adding AI features to mobile apps.",
    },
  },
  experience: {
    title: "Experience",
    description: "Nine years in software, six of them in Flutter. Remote since 2020 with teams on three continents.",
    metadata: {
      title: "Experience",
      description:
        "Javeed Ishaq's experience: senior Flutter engineer, remote since 2020 with teams in South Africa, South Korea, the UK and Pakistan.",
    },
  },
};
