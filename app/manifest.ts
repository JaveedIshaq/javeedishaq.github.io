import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Javeed Ishaq Portfolio",
    short_name: "Javeed Ishaq",
    description: "Javeed Ishaq — Senior Flutter Engineer (Full-Stack) · Flutter · Dart · Supabase · Node.js · AI features in apps",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF9",
    theme_color: "#FAFAF9",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
