import { REDIRECTED_LEGACY_BLOG_SLUGS } from "../../src/lib/blog-redirects";
import { reviewedSummaries } from "../../src/lib/public-posts";

type Version = { slug: string; publishedAt: string; updatedAt: string };

// Mirror HomeBlog's server-rendered selection, including reviewed articles
// available before the network request and when the registry is offline.
export function homeBlogVersions(legacy: readonly Version[]): Version[] {
  const items = new Map(legacy.filter(post => !REDIRECTED_LEGACY_BLOG_SLUGS.has(post.slug)).map(post => [post.slug, post]));
  for (const { slug, published_at } of reviewedSummaries()) {
    if (!items.has(slug)) items.set(slug, { slug, publishedAt: published_at, updatedAt: published_at });
  }
  return [...items.values()].sort((a,b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}
