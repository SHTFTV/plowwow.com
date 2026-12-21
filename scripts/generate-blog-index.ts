import { REDIRECTED_LEGACY_BLOG_SLUGS } from "../src/lib/blog-redirects";
import { archiveDateFor, fetchPublicPosts } from "../src/lib/public-posts";
import { homeBlogVersions } from "./lib/home-blog-versions";
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { blogHeroPath } from "../src/lib/blogHeroPath";

const BLOG_DIR = resolve(process.cwd(), "src/content/legacy/blog");
const IMAGE_DIR = resolve(process.cwd(), "public/blog-images");
const OUT_FILE = resolve(process.cwd(), "src/generated/blog-posts.ts");
const JSON_OUT = resolve(process.cwd(), "public/blog-index.json");

// Keep editorial dates stable across fresh checkouts and deployments.
const savedDates = new Map<string, { publishedAt: string; updatedAt: string }>(
  existsSync(JSON_OUT) ? JSON.parse(readFileSync(JSON_OUT, "utf8")).posts.map((p: { slug: string; publishedAt: string; updatedAt: string }) => [p.slug, p]) : [],
);
const parsedDate = (value?: string) => value && Number.isFinite(Date.parse(value)) ? Date.parse(value) : 0;

const cleanTitle = (title: string, slug: string) =>
  (title || slug)
    .replace(/\s*\|\s*PlowWow.*$/i, "")
    .replace(/\s+/g, " ")
    .trim();

const plainText = (markdown: string) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const gitTimestamps = (file: string): { first: number; last: number } => {
  try {
    const value = execFileSync("git", ["log", "--format=%ct", "--", file], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (!value) return { first: 0, last: 0 };
    const times = value.split(/\s+/).map((v) => Number(v) * 1000).filter((n) => Number.isFinite(n) && n > 0);
    if (times.length === 0) return { first: 0, last: 0 };
    return { first: times[times.length - 1], last: times[0] };
  } catch {
    return { first: 0, last: 0 };
  }
};

// Themed OG fallbacks — mascot-only framing so legacy posts without a bespoke
// hero still ship a branded 1200x630 share image (no /og-default.jpg fallback).
// Each theme file lives at public/blog-images/_theme-<name>.jpg.
type Theme = "strata" | "commercial" | "residential" | "storm" | "citywide";
const THEME_ALT: Record<Theme, string> = {
  strata: "PlowWow Wow mascot alone in front of a Metro Vancouver strata condominium building on a bright plowed sidewalk with snow-dusted evergreens",
  commercial: "PlowWow Wow mascot alone on a plowed and salted Metro Vancouver commercial retail parking lot with safety cone and tidy snow banks",
  residential: "PlowWow Wow mascot alone on a freshly plowed Metro Vancouver residential driveway in front of a West Coast craftsman home with snow-dusted evergreens",
  storm: "PlowWow Wow mascot alone on a freshly cleared Metro Vancouver road during a light Pineapple Express snowfall with plow tracks and evergreens",
  citywide: "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
};
function pickTheme(slug: string, title: string): Theme {
  const hay = `${slug} ${title}`.toLowerCase();
  if (/strata|condo|apartment|townhome|hoa|council/.test(hay)) return "strata";
  if (/commercial|parking|retail|strip-mall|business|industrial|warehouse|office/.test(hay)) return "commercial";
  if (/residential|driveway|home|house|homeowner|property/.test(hay)) return "residential";
  if (/storm|pineapple|arctic|outflow|emergency|blizzard|record|forecast|weather/.test(hay)) return "storm";
  return "citywide";
}

const posts = readdirSync(BLOG_DIR)
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const slug = file.replace(/\.md$/, "");
    const filePath = resolve(BLOG_DIR, file);
    const raw = readFileSync(filePath, "utf8");
    const title = cleanTitle(raw.match(/^Title:\s*(.+)$/m)?.[1] ?? "", slug);
    const description = raw.match(/^Description:\s*(.+)$/m)?.[1]?.trim() ?? "";
    const body = raw.match(/Markdown Content:\s*\n([\s\S]*)$/)?.[1] ?? raw;
    const imageMatch = body.match(/!\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]+")?\)/);
    const nativeHero = blogHeroPath(slug);
    const heroPath = resolve("public", nativeHero.slice(1));
    const hasHeroImage = existsSync(heroPath);
    const git = gitTimestamps(`src/content/legacy/blog/${file}`);
    const saved = savedDates.get(slug);
    const publishedAtMs = parsedDate(raw.match(/^Published:\s*(.+)$/m)?.[1]) || parsedDate(saved?.publishedAt) || git.first || statSync(filePath).mtimeMs;
    const updatedAtMs = parsedDate(raw.match(/^Updated:\s*(.+)$/m)?.[1]) || parsedDate(saved?.updatedAt) || publishedAtMs;

    const theme = pickTheme(slug, title);
    // Versioned Wow story art is explicitly selected in the article Markdown.
    const storyHero = (imageMatch?.[2]?.startsWith("/blog-images/wow-") || imageMatch?.[2]?.startsWith("/blog-images/polar-vortex-")) && existsSync(resolve("public", imageMatch[2].slice(1))) ? imageMatch[2] : undefined;
    const image = storyHero ?? (hasHeroImage ? nativeHero : `/blog-images/_theme-${theme}.jpg`);
    // When we fall back to a themed image, always use the descriptive theme alt
    // so screen readers get mascot-only framing wording (not the short markdown alt).
    const markdownAlt = imageMatch?.[1]?.trim() ?? "";
    const alt = (storyHero || hasHeroImage)
      ? (markdownAlt || `${title} by PlowWow`)
      : (markdownAlt.length >= 40 ? markdownAlt : THEME_ALT[theme]);

    // Topic tags — derived deterministically from slug + title so the neighborhood
    // index can offer topic filters without any per-post metadata.
    const hay = `${slug} ${title} ${description}`.toLowerCase();
    const tagRules: [string, RegExp][] = [
      ["Strata", /strata|condo|apartment|townhome|hoa|council/],
      ["Commercial", /commercial|parking|retail|strip-mall|business|industrial|warehouse|office|plaza/],
      ["Residential", /residential|driveway|homeowner|house-|craftsman/],
      ["Liability", /liability|slip|fall|insurance|occupier|claim/],
      ["De-Icing", /de-ic|salt|brine|calcium|magnesium|pet-safe/],
      ["Weather", /pineapple|arctic|outflow|storm|forecast|emergency|weather|record|blizzard/],
      ["Contracts", /contract|seasonal|per-visit|budget|cost|pricing|quote/],
      ["Equipment", /equipment|fleet|skid|plow|blower|technology|gps|salt-scan/],
    ];
    const tags = tagRules.filter(([, re]) => re.test(hay)).map(([t]) => t);

    return {
      slug,
      title,
      blurb: (description || plainText(body)).slice(0, 180).replace(/[\s,;:.-]+$/, "") + "…",
      image,
      alt,
      theme,
      tags,
      hasCustomHero: hasHeroImage,
      publishedAt: new Date(publishedAtMs).toISOString(),
      updatedAt: new Date(updatedAtMs).toISOString(),
    };
  })
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));

const imageMetadata: Record<string, { width: number; height: number }> = {};
for (const post of posts) {
  const metadata = await sharp(resolve("public", post.image.replace(/^\//, ""))).metadata();
  if (!metadata.width || !metadata.height) throw new Error(`Missing dimensions: ${post.image}`);
  imageMetadata[post.image] = { width: metadata.width, height: metadata.height };
}
mkdirSync(resolve(process.cwd(), "src/generated"), { recursive: true });
for (const name of readdirSync(IMAGE_DIR).filter(n => n.endsWith("-share.jpg"))) {
  const meta = await sharp(resolve(IMAGE_DIR, name)).metadata();
  if (meta.width && meta.height) imageMetadata[`/blog-images/${name}`] = { width: meta.width, height: meta.height };
}
const policyHero = "/images/plowwow-unlimited-policy-hero-v2.jpg";
const policyMeta = await sharp(resolve("public", policyHero.slice(1))).metadata();
if (policyMeta.width && policyMeta.height) imageMetadata[policyHero] = { width: policyMeta.width, height: policyMeta.height };
writeFileSync(resolve("src/generated/blog-image-metadata.json"), JSON.stringify(imageMetadata, null, 2) + "\n");
writeFileSync(
  OUT_FILE,
  `export type BlogPostSummary = {\n  slug: string;\n  title: string;\n  blurb: string;\n  image: string;\n  alt: string;\n  theme: "strata" | "commercial" | "residential" | "storm" | "citywide";\n  tags: string[];\n  hasCustomHero: boolean;\n  publishedAt: string;\n  updatedAt: string;\n};\n\nexport const blogPosts = ${JSON.stringify(posts, null, 2)} satisfies BlogPostSummary[];\n`,
);

// Machine-readable index used by the live-carousel verifier and by the
// on-page diagnostics view. Includes a build timestamp + the exact top-4
// slugs rendered in the homepage carousel (matches HomeBlog.tsx filter).
const carousel = homeBlogVersions(posts).slice(0, 4).map((p) => p.slug);
// Keep the full URL inventory independent of the four featured stories.
const legacy = new Set(posts.map(p => p.slug));
const current = await fetchPublicPosts(undefined, AbortSignal.timeout(15000));
const versions = [
  ...posts.filter(p => !REDIRECTED_LEGACY_BLOG_SLUGS.has(p.slug)),
  ...current.filter(p => !legacy.has(p.slug)).map(p => ({
    slug: p.slug, publishedAt: archiveDateFor(p), updatedAt: p.published_at,
  })),
].sort((a,b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.slug.localeCompare(b.slug));
const generatedAt = new Date().toISOString();
writeFileSync(
  JSON_OUT,
  JSON.stringify(
    {
      generatedAt,
      count: versions.length,
      carousel,
      posts: versions.map((p) => ({ slug: p.slug, publishedAt: p.publishedAt, updatedAt: p.updatedAt })),
    },
    null,
    2,
  ),
);

console.log(`✓ blog-posts.ts written (${posts.length} posts) + blog-index.json (carousel=${carousel.length})`);
