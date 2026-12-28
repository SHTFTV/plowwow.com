// Serves the blog sitemap, image sitemap, sitemap index and RSS feed with
// every published daily post in them, without waiting for a rebuild. The
// build's own files are the base, so older pages never drop out.
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { ServerResponse } from "node:http";
import publicPostImages from "../src/data/public-post-images.json";
import { archiveDateFor, fetchPublicPosts, validPostSlug, type PostSummary } from "../src/lib/public-posts";

const SITE = "https://www.plowwow.com";
export const LIVE_FILES = ["sitemap.xml", "sitemap-blog.xml", "sitemap-images.xml", "rss.xml"] as const;
export type LiveFile = (typeof LIVE_FILES)[number];
export const isLiveFile = (name: string | null): name is LiveFile =>
  (LIVE_FILES as readonly string[]).includes(name ?? "");

const reviewed = publicPostImages.reviewed as Record<string, { url: string; alt: string }>;
const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const urlOf = (post: PostSummary) => `${SITE}/blog/${post.slug}`;
const dayOf = (post: PostSummary) => new Date(post.published_at).toISOString().slice(0, 10);

function withoutUrls(xml: string, urls: ReadonlySet<string>): string {
  return xml.replace(/[ \t]*<url>[\s\S]*?<\/url>\n?/g, (block) =>
    urls.has(block.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "") ? "" : block);
}
const append = (xml: string, blocks: string[]) =>
  xml.replace("</urlset>", () => `${blocks.join("")}</urlset>`);

function blogBlock(post: PostSummary): string {
  const loc = urlOf(post);
  const alternates = ["en-CA", "en", "x-default"]
    .map((lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${loc}" />\n`).join("");
  return `  <url>\n    <loc>${loc}</loc>\n${alternates}    <lastmod>${dayOf(post)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
}
function imageBlock(post: PostSummary): string {
  const image = reviewed[post.slug];
  return `  <url>\n    <loc>${urlOf(post)}</loc>\n    <image:image>\n      <image:loc>${esc(image.url)}</image:loc>\n      <image:title>${esc(post.title)}</image:title>\n      <image:caption>${esc(image.alt)}</image:caption>\n    </image:image>\n  </url>\n`;
}
function rssItem(post: PostSummary): string {
  const image = reviewed[post.slug]?.url;
  const enclosure = image?.endsWith(".jpg") ? `\n      <enclosure url="${esc(image)}" type="image/jpeg" length="0" />` : "";
  return `    <item>\n      <title>${esc(post.title)}</title>\n      <link>${urlOf(post)}</link>\n      <guid isPermaLink="true">${urlOf(post)}</guid>\n      <pubDate>${new Date(archiveDateFor(post)).toUTCString()}</pubDate>\n      <description>${esc(post.excerpt ?? "")}</description>${enclosure}\n    </item>\n`;
}

/** Merge the published posts into one build-time file. Safe to repeat. */
export function mergeLiveFile(name: LiveFile, base: string, posts: readonly PostSummary[], legacySlugs: readonly string[], now = Date.now()): string {
  const skip = new Set(["neighborhoods", "tag", ...legacySlugs]);
  const live = posts.filter((post) => {
    const at = Date.parse(post.published_at);
    return validPostSlug(post.slug) && !skip.has(post.slug) && Number.isFinite(at) && at <= now;
  });
  if (!live.length) return base;
  if (name === "sitemap-blog.xml") return append(withoutUrls(base, new Set(live.map(urlOf))), live.map(blogBlock));
  if (name === "sitemap-images.xml") {
    const pictured = live.filter((post) => Object.prototype.hasOwnProperty.call(reviewed, post.slug));
    return append(withoutUrls(base, new Set(pictured.map(urlOf))), pictured.map(imageBlock));
  }
  if (name === "sitemap.xml") {
    const newest = live.map(dayOf).sort().at(-1)!;
    return base.replace(/(<loc>[^<]*\/sitemap-(?:blog|images)\.xml<\/loc>\s*<lastmod>)([^<]+)/g,
      (_, head: string, current: string) => head + (newest > current ? newest : current));
  }
  const missing = live.filter((post) => !base.includes(`<link>${urlOf(post)}</link>`))
    .sort((a, b) => Date.parse(archiveDateFor(b)) - Date.parse(archiveDateFor(a)));
  if (!missing.length) return base;
  return base
    .replace(/<lastBuildDate>[^<]*/, () => `<lastBuildDate>${new Date(archiveDateFor(missing[0])).toUTCString()}`)
    .replace(/[ \t]*<item>/, (first) => missing.map(rssItem).join("") + first);
}

export async function serveLiveFile(name: LiveFile, res: ServerResponse): Promise<void> {
  const base = await readFile(resolve(".blog-runtime/discovery", name), "utf8");
  let body = base;
  try {
    const legacySlugs: string[] = JSON.parse(await readFile(resolve(".blog-runtime/legacy-slugs.json"), "utf8"));
    body = mergeLiveFile(name, base, await fetchPublicPosts(undefined, AbortSignal.timeout(4000)), legacySlugs);
  } catch (error) {
    console.error(`Serving the build copy of ${name}`, error);
    res.setHeader("X-PlowWow-Discovery", "build-copy");
  }
  res.setHeader("Content-Type", name === "rss.xml" ? "application/rss+xml; charset=utf-8" : "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=300, stale-while-revalidate=60");
  res.end(body);
}
