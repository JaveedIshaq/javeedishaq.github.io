import { getCollection, type CollectionEntry } from "astro:content";
import { site } from "../data/site";

export const TOPICS = ["AI", "Flutter", "Mobile", "Backend", "Web", "Career"] as const;
export type Topic = (typeof TOPICS)[number];

const TOPIC_RULES: [Topic, string[]][] = [
  ["AI", ["ai", "rag", "openai", "llm", "aicoding", "claude", "gemini", "machinelearning", "springai", "pgvector"]],
  ["Flutter", ["flutter", "dart"]],
  ["Mobile", ["android", "ios", "mobile"]],
  ["Backend", ["nestjs", "node", "nodejs", "postgres", "postgresql", "supabase", "springboot", "api"]],
  ["Web", ["nextjs", "react", "webdev", "typescript", "javascript"]],
];

/** Picks one display topic from free-form tags. */
export function topicFromTags(tags: string[]): Topic {
  const lower = tags.map((t) => t.toLowerCase().replace(/[^a-z0-9]/g, ""));
  for (const [topic, keys] of TOPIC_RULES) if (lower.some((t) => keys.includes(t))) return topic;
  return "Career";
}

export function readingMinutes(text: string): number {
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/** One row in the blog list: a post on this site, or an article on dev.to. */
export interface PostCard {
  title: string;
  description: string;
  date: Date;
  tags: string[];
  topic: Topic;
  minutes: number;
  cover?: string | null;
  featured: boolean;
  href: string;
  external: boolean;
}

/** Local Markdown posts, newest first. Drafts show in `astro dev` only. */
export async function getLocalPosts(): Promise<CollectionEntry<"blog">[]> {
  const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function toCard(p: CollectionEntry<"blog">): PostCard {
  return {
    title: p.data.title,
    description: p.data.description,
    date: p.data.date,
    tags: p.data.tags,
    topic: p.data.topic ?? topicFromTags(p.data.tags),
    minutes: readingMinutes(p.body ?? ""),
    cover: p.data.cover,
    featured: p.data.featured,
    href: `/blogs/${p.id}`,
    external: false,
  };
}

interface DevToArticle {
  title: string;
  description: string;
  url: string;
  cover_image: string | null;
  published_at: string;
  tag_list: string[];
  reading_time_minutes: number;
}

/** dev.to articles, fetched once at build time. A failed fetch just means no dev.to rows. */
async function getDevToCards(): Promise<PostCard[]> {
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${site.devtoUser}&per_page=100`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const list = (await res.json()) as DevToArticle[];
    return list.map((a) => ({
      title: a.title,
      description: a.description,
      date: new Date(a.published_at),
      tags: a.tag_list,
      topic: topicFromTags(a.tag_list),
      minutes: a.reading_time_minutes,
      cover: a.cover_image,
      featured: false,
      href: a.url,
      external: true,
    }));
  } catch (err) {
    console.warn("[blog] dev.to articles skipped:", err);
    return [];
  }
}

export async function getAllCards(): Promise<PostCard[]> {
  const [local, devto] = await Promise.all([getLocalPosts(), getDevToCards()]);
  return [...local.map(toCard), ...devto].sort((a, b) => b.date.getTime() - a.date.getTime());
}
