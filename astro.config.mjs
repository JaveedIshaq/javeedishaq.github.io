// @ts-check
import { defineConfig } from "astro/config";

// Old Next.js URLs → their new home, so links shared before the redesign keep working.
const oldBlogPosts = [
  "3d-card-threejs-blender",
  "aeo-vs-seo-chatgpt-ranking",
  "building-production-ai-chatbot-convot",
  "how-i-got-150-stars-nextjs-portfolio-template",
  "niya-fastapi-starter-template",
  "niya-saas-starter-template",
];

export default defineConfig({
  site: "https://www.javeedishaq.com",
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed", wrap: false },
  },
  redirects: {
    "/projects": "/#work",
    "/projects/ai-plant-care": "/work/plantusa",
    "/projects/breadex": "/#work",
    "/projects/carpool": "/work/carpool",
    "/projects/mulavip-rentals": "/work/mulavip",
    "/projects/nft-membership": "/work/hide-me-please",
    "/projects/nurselife": "/work/halocare",
    "/projects/sabroso-pakistan": "/work/sabroso",
    "/skills": "/resume#skills",
    "/blog": "/blogs",
    "/experience/alchemify-space": "/experience#alchemify-space",
    "/experience/crunch-africa-1": "/experience#crunch-africa-1",
    "/experience/crunch-africa-2": "/experience#crunch-africa-2",
    "/experience/hyperhire": "/experience#hyperhire",
    "/experience/gtek": "/experience#gtek",
    "/experience/eeizo": "/experience#eeizo",
    ...Object.fromEntries(oldBlogPosts.map((s) => [`/blogs/${s}`, "/blogs"])),
  },
});
