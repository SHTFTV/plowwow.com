import { archiveDateFor, fetchPublicPosts } from "../src/lib/public-posts";
import { collectPublicBlogSitemapRoutes } from "./lib/public-blog-sitemap";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { blogPosts } from "../src/generated/blog-posts";
import { resolve } from "node:path";
import { REDIRECTED_LEGACY_BLOG_SLUGS } from "../src/lib/blog-redirects";
import { BASE_URL } from "./routes";

const SITE = BASE_URL;
const BLOG_DIR = resolve(process.cwd(), "src/content/legacy/blog");
const IMAGE_DIR = resolve(process.cwd(), "public/blog-images");
const OUT = resolve(process.cwd(), "public/rss.xml");

// The blog index preserves the editorial dates across shallow checkouts.
const dates = new Map<string, number>(blogPosts.map(post => [post.slug, Date.parse(post.publishedAt)]));

const cleanTitle = (t: string, slug: string) =>
  (t || slug).replace(/\s*\|\s*PlowWow.*$/i, "").replace(/\s+/g, " ").trim();

const plainText = (md: string) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Use the same published articles and canonical exclusions as the blog sitemap.
const files = readdirSync(BLOG_DIR).filter(f => f.endsWith(".md"));
const posts = await fetchPublicPosts(undefined, AbortSignal.timeout(15000));
const bySlug = new Map(posts.map(post => [post.slug, post]));
const routes = collectPublicBlogSitemapRoutes(posts, new Set(files.map(f => f.slice(0, -3))));
const items = files
  .filter(file => !REDIRECTED_LEGACY_BLOG_SLUGS.has(file.slice(0, -3)))
  .map((file) => {
    const slug = file.replace(/\.md$/, "");
    const filePath = resolve(BLOG_DIR, file);
    const raw = readFileSync(filePath, "utf8");
    const title = cleanTitle(raw.match(/^Title:\s*(.+)$/m)?.[1] ?? "", slug);
    const desc = raw.match(/^Description:\s*(.+)$/m)?.[1]?.trim() ?? "";
    const body = raw.match(/Markdown Content:\s*\n([\s\S]*)$/)?.[1] ?? raw;
    const blurb = (desc || plainText(body)).slice(0, 280).replace(/[\s,;:.-]+$/, "") + "…";
    const pub = dates.get(slug);
    if (!pub || !Number.isFinite(pub)) throw new Error("Missing archive date for " + slug);
    const url = `${SITE}/${slug}`;
    const image = existsSync(resolve(IMAGE_DIR, `${slug}.jpg`))
      ? `${SITE}/blog-images/${slug}.jpg`
      : null;
    return { slug, title, blurb, pub, url, guid: url + "/", image }; // Preserve old subscriber IDs.
  })
  .concat(routes.map(route => bySlug.get(route.path.slice("/blog/".length))!).map(post => ({
    slug: post.slug, title: post.title, blurb: post.excerpt ?? "", pub: Date.parse(archiveDateFor(post)),
    url: SITE + "/blog/" + post.slug, guid: SITE + "/blog/" + post.slug, image: /^https:\/\/www\.plowwow\.com\/blog-images\/[\w-]+\.jpg$/.test(post.image_url) ? post.image_url : null
  })))
  .sort((a, b) => b.pub - a.pub || a.slug.localeCompare(b.slug));

const lastBuild = new Date(items[0]?.pub ?? Date.now()).toUTCString();

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>PlowWow Blog — Snow Removal Insights for Metro Vancouver</title>
    <link>${SITE}/blog</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Neighborhood snow removal, strata &amp; commercial de-icing guides across Greater Vancouver, BC.</description>
    <language>en-CA</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <image>
      <url>${SITE}/icon-512.png</url>
      <title>PlowWow</title>
      <link>${SITE}/blog</link>
    </image>
${items
  .map(
    (i) => `    <item>
      <title>${esc(i.title)}</title>
      <link>${i.url}</link>
      <guid isPermaLink="true">${i.guid}</guid>
      <pubDate>${new Date(i.pub).toUTCString()}</pubDate>
      <description>${esc(i.blurb)}</description>${
      i.image ? `\n      <enclosure url="${i.image}" type="image/jpeg" length="0" />` : ""
    }
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

writeFileSync(OUT, xml);
console.log(`✓ rss.xml written (${items.length} items)`);
