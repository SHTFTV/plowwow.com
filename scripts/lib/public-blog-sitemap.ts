import { validPostSlug, type PostSummary } from "../../src/lib/public-posts";
import type { RouteMeta } from "../routes";

/** Sitemap-only routes; runtime articles must not enter the legacy prerenderer. */
export function collectPublicBlogSitemapRoutes(
  posts: readonly PostSummary[],
  legacySlugs: ReadonlySet<string>,
): RouteMeta[] {
  const seen = new Set<string>(["neighborhoods", "tag"]);
  const routes: RouteMeta[] = [];
  for (const post of posts) {
    const publishedAt = Date.parse(post.published_at);
    if (!Number.isFinite(publishedAt) || publishedAt > Date.now()) continue;
    // Preserve existing root canonicals and avoid listing /blog aliases.
    // A feed/legacy collision needs a separate editorial/canonical decision.
    if (!validPostSlug(post.slug) || legacySlugs.has(post.slug) || seen.has(post.slug)) continue;
    seen.add(post.slug);
    routes.push({
      path: `/blog/${post.slug}`,
      title: post.title,
      description: post.excerpt || post.title,
      ogImage: post.image_url,
      kind: "legacy-blog",
    });
  }
  return routes;
}
