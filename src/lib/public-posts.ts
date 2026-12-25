import originalDates from "../data/original-post-dates.json";
import reviewedPublicPosts from "../data/reviewed-public-posts.json";
import dbPostsSnapshot from "../data/db-posts-snapshot.json";
import { applyPublicPostImage } from "./public-post-images";
export interface PublicPost {
  local_guide?: boolean;
  title: string;
  slug: string;
  excerpt: string | null;
  body_md: string;
  faq: { q: string; a: string }[] | null;
  sources: { title: string; url: string }[] | null;
  image_url: string;
  image_alt: string | null;
  meta_description: string | null;
  published_at: string;
}

const endpoint = "https://ppdnkogmsfwhhknayolb.supabase.co/rest/v1/posts";
const anonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwZG5rb2dtc2Z3aGhrbmF5b2xiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc2MjQ5NTMsImV4cCI6MjEwMzIwMDk1M30.ms-jCItS0WZ25Zts53KyAa5X9a5MdQONHytTtILIJJQ";
const summaryFields = "title,slug,excerpt,image_url,image_alt,published_at";

export type PostSummary = Pick<PublicPost, "local_guide" | "title" | "slug" | "excerpt" | "image_url" | "image_alt" | "published_at">;
// These are archive positions from the original public feed. The guide's
// own update date remains visible on the article and in its schema.
export function archiveDateFor(post: Pick<PostSummary, "slug" | "local_guide" | "published_at">) {
  // PR #19 records the story day only. Use the start of that Pacific day
  // for sorting, without changing the guide's own publication timestamp.
  if (post.local_guide && post.slug === "snow-removal-multi-day-storm-what-to-expect") return "2026-12-18T00:00:00-08:00";
  return post.local_guide ? (originalDates as Record<string, string>)[post.slug] ?? post.published_at : post.published_at;
}
export const validPostSlug = (slug: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);

const isReleased = (post: PostSummary) => Date.parse(post.published_at) <= Date.now();

// The reviewed files are complete published articles. Never turn an outage
// into a successful empty registry or treat database-only posts as deleted.
// Reviewed articles first, then the build-time copy of database posts.
function backupPosts(): PublicPost[] {
  const seen = new Set<string>();
  return [...(reviewedPublicPosts as PublicPost[]), ...(dbPostsSnapshot as PublicPost[])]
    .filter((post) => !seen.has(post.slug) && seen.add(post.slug) && isReleased(post));
}
export function reviewedSummaries(): PostSummary[] {
  return backupPosts()
    .map(({ title, slug, excerpt, image_url, image_alt, published_at }) =>
      applyPublicPostImage({ title, slug, excerpt, image_url, image_alt, published_at }))
    .sort((a,b) => Date.parse(b.published_at) - Date.parse(a.published_at));
}

export function fetchPublicPosts(slug: string, signal?: AbortSignal): Promise<PublicPost[]>;
export function fetchPublicPosts(slug?: undefined, signal?: AbortSignal): Promise<PostSummary[]>;
export async function fetchPublicPosts(slug?: string, signal?: AbortSignal) {
  const reviewed = (reviewedPublicPosts as PublicPost[]).filter(isReleased);
  if (slug) { const exact = reviewed.find((post) => post.slug === slug); if (exact) return [applyPublicPostImage(exact)]; }
  // Original articles take precedence. Local winter guides are separate so
  // the recovery tool never archives a replacement as the historical article.
  try {
    const remote = await lookup(slug, signal);
    if (slug && remote.length) {
      const article = remote[0] as PublicPost;
      if (article.slug === slug && article.body_md?.trim().length >= 200) return [article];
    }
    if (!slug) return withGuides(remote);
  } catch (error) {
    if (!slug) return withGuides(reviewedSummaries());
    const saved = backupPosts().find((post) => post.slug === slug);
    if (saved) return [applyPublicPostImage(saved)];
    const guide = await findGuide(slug);
    if (!guide) throw error;
    return [guide];
  }
  const guide = await findGuide(slug);
  return guide ? [guide] : [];
}

async function guides() {
  const { default: local } = await import("../data/winter-guides.json");
  return (local as PublicPost[]).filter(isReleased).map(post => applyPublicPostImage(post));
}
async function findGuide(slug: string) {
  return (await guides()).find(post => post.slug === slug);
}
async function withGuides(posts: PostSummary[]) {
  const seen = new Set(posts.map(post => post.slug));
  const extra = (await guides()).filter(post => !seen.has(post.slug))
    .map(({ title, slug, excerpt, image_url, image_alt, published_at, local_guide }) =>
      ({ title, slug, excerpt, image_url, image_alt, published_at, local_guide }));
  // Keep guides distinct from originals, with a stable date order in each group.
  return posts.concat(extra).sort((a, b) =>
    Number(!!a.local_guide) - Number(!!b.local_guide) ||
    Date.parse(archiveDateFor(b)) - Date.parse(archiveDateFor(a)));
}

async function lookup(slug?: string, signal?: AbortSignal): Promise<PostSummary[]> {
  const reviewed = (reviewedPublicPosts as PublicPost[]).filter(isReleased);
  const url = new URL(endpoint);
  url.searchParams.set("published_at", "lte." + new Date().toISOString());
  url.searchParams.set("site", "eq.plowwow.com");
  url.searchParams.set("select", slug ? summaryFields + ",body_md,faq,sources,meta_description" : summaryFields);
  url.searchParams.set("order", "published_at.desc,slug.asc");
  if (slug) url.searchParams.set("slug", `eq.${slug}`);

  const posts: PostSummary[] = [];
  const pageSize = 100;
  for (let offset = 0; ; offset += pageSize) {
    url.searchParams.set("offset", String(offset));
    url.searchParams.set("limit", String(pageSize));
    const response = await fetch(url, { headers: { apikey: anonKey }, signal });
    if (!response.ok) throw new Error(`Public posts API returned ${response.status}`);
    const page = await response.json() as PostSummary[];
    posts.push(...page.filter((post) => validPostSlug(post.slug) && isReleased(post)));
    if (slug) return posts.map(post => applyPublicPostImage(post));
    if (page.length < pageSize) {
      const merged = new Map(posts.map(post => [post.slug, post]));
      for (const { title, slug, excerpt, image_url, image_alt, published_at } of reviewed) {
        merged.set(slug, { title, slug, excerpt, image_url, image_alt, published_at });
      }
      return [...merged.values()]
        .sort((a,b) => Date.parse(b.published_at) - Date.parse(a.published_at) || a.slug.localeCompare(b.slug))
        .map(post => applyPublicPostImage(post));
    }
  }
}
