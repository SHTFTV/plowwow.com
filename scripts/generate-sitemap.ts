// Generate a sitemap INDEX plus split child sitemaps from the shared route list.
// Runs via `prebuild` (and `predev` for local parity).
//
// Outputs (all under /public):
//   sitemap.xml            — <sitemapindex> referencing the child sitemaps
//   sitemap-static.xml     — home + top-level static pages (blog hub, quote, etc.)
//   sitemap-cities.xml     — every /:citySlug landing page
//   sitemap-blog.xml       — every /blog/* and legacy-blog neighborhood post
//   sitemap-pages.xml      — remaining legacy content pages
//
// public/sitemap-images.xml holds the older pages' pictures. The daily posts'
// reviewed pictures are added to it below on every build.

import { writeFileSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { BASE_URL, collectRoutes, type RouteMeta } from "./routes";
import { SUPPORTED_LOCALES, X_DEFAULT_LOCALE, localizedUrl } from "./lib/locales";
import { fetchPublicPosts, reviewedSummaries } from "../src/lib/public-posts";
import { collectPublicBlogSitemapRoutes } from "./lib/public-blog-sitemap";
import publicPostImages from "../src/data/public-post-images.json";

const today = new Date().toISOString().slice(0, 10);
// vercel.json declares trailingSlash: false site-wide, so sitemap <loc> URLs
// must match the real (no-trailing-slash) served URL, or they point at a
// redirect instead of the indexable page.
const withSlash = (p: string) => p;

const routes = Array.from(
  new Map(collectRoutes().map((r) => [r.path, r])).values(),
);

// Public /blog articles are served from the same registry as the live blog,
// rather than from legacy Markdown. Resolve them before writing any sitemap:
// keep the previous inventory in the outage report and validate only real articles.
 // Healthy builds always regenerate the full list directly from the registry.
const legacyBlogSlugs = new Set(
  readdirSync(resolve("src/content/legacy/blog"))
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.slice(0, -3)),
);
async function publicRoutes(): Promise<RouteMeta[]> {
  let posts;
  try {
    posts = await fetchPublicPosts(undefined, AbortSignal.timeout(15_000));
  } catch {
    // Observed in the live /sitemap-blog.xml on 2026-12-20. These slugs
    // preserve existing routes only, never synthesize article content.
    const snapshot = [
      "how-much-snow-can-a-roof-hold-lower-mainland",
      "snow-removal-multi-day-storm-what-to-expect",
      "holiday-travel-snow-home-ready-before-you-leave",
      "will-metro-vancouver-have-a-white-christmas-2026",
      "garbage-recycling-pickup-during-snow",
      "document-snow-clearing-protect-from-slip-claims",
      "what-is-anti-icing-brine-before-storm",
      "snow-removal-rental-landlord-tenant-bc",
      "check-snow-removal-company-insurance-worksafebc",
      "why-driveways-turn-to-black-ice-overnight",
      "clear-snow-gas-meter-furnace-vents-safely",
      "salted-snowbanks-lawn-garden-damage",
      "snow-shared-driveway-townhouse-lane",
      "can-you-push-snow-onto-street-metro-vancouver",
      "prepare-driveway-before-first-snow",
      "when-should-businesses-book-snow-clearing",
      "is-pet-safe-ice-melt-worth-it",
      "what-is-trigger-depth-snow-removal-contract",
      "keep-steps-ramps-ice-free-seniors",
      "how-to-shovel-snow-safely-back-heart",
      "city-plow-buried-driveway-what-to-do",
      "how-strata-councils-choose-snow-removal-contractor",
      "who-is-liable-slip-icy-sidewalk-bc",
      "protect-new-concrete-pavers-from-deicer-damage",
      "salt-sand-or-brine-driveways-lower-mainland",
      "what-to-include-in-snow-removal-contract",
      "seasonal-vs-per-visit-snow-clearing-lower-mainland",
      "residential-snow-removal-cost-langley-surrey",
      "sidewalk-snow-clearing-deadlines-fines-metro-vancouver-langley"
];
    const local = collectPublicBlogSitemapRoutes(reviewedSummaries(), legacyBlogSlugs);
    if (!local.length) throw new Error("No locally reviewed articles available");
    const paths = new Set(local.map(route => route.path));
    const pending = snapshot.filter(slug => !paths.has("/blog/" + slug) && !legacyBlogSlugs.has(slug));
    console.warn("Blog registry unavailable. Retrying on next build. Unverified routes:", pending);
    return local;
  }
  return collectPublicBlogSitemapRoutes(posts, legacyBlogSlugs);
}
const publicBlogRoutes = await publicRoutes();

const priorityFor = (r: RouteMeta) =>
  r.path === "/" ? "1.0" : r.kind === "city" || r.kind === "static" ? "0.8" : "0.6";

function urlBlock(r: RouteMeta): string {
  // Query-string routes (e.g. tag listings) must not be slash-normalized or
  // hreflang-fanned — they're single-locale filter views.
  if (r.path.includes("?")) {
    return [
      "  <url>",
      `    <loc>${BASE_URL}${r.path}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>weekly</changefreq>`,
      `    <priority>0.5</priority>`,
      "  </url>",
    ].join("\n");
  }
  const path = withSlash(r.path);
  const hreflangLinks = [
    ...SUPPORTED_LOCALES.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${localizedUrl(BASE_URL, path, l)}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${localizedUrl(BASE_URL, path, X_DEFAULT_LOCALE)}" />`,
  ];
  return [
    "  <url>",
    `    <loc>${BASE_URL}${path}</loc>`,
    ...hreflangLinks,
    `    <lastmod>${today}</lastmod>`,
    `    <changefreq>weekly</changefreq>`,
    `    <priority>${priorityFor(r)}</priority>`,
    "  </url>",
  ].join("\n");
}

function writeUrlset(filename: string, subset: RouteMeta[]) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${subset.map(urlBlock).join("\n")}
</urlset>
`;
  writeFileSync(resolve("public", filename), xml);
  console.log(`✓ ${filename} (${subset.length} urls)`);
}

// --- Split routes into buckets -------------------------------------------------
const staticRoutes = routes.filter((r) => r.kind === "static");
staticRoutes.push({ path: "/contractor-apply", kind: "static" } as RouteMeta);
staticRoutes.push({ path: "/snow-removal-calculator", kind: "static" } as RouteMeta);
const cityRoutes = routes.filter((r) => r.kind === "city");
const legacyBlogRoutes = routes.filter((r) => r.kind === "legacy-blog");
const blogRoutes = [...legacyBlogRoutes, ...publicBlogRoutes];
const pageRoutes = routes.filter((r) => r.kind === "legacy-page");

// Neighborhood posts = blog posts whose slug matches a known neighborhood/city
// token. Kept in sync (by hand) with NEIGHBORHOOD_HINTS in src/pages/BlogIndex.tsx.
const NEIGHBORHOOD_HINTS = [
  "burnaby", "vancouver", "richmond", "surrey", "delta", "langley", "coquitlam",
  "port-coquitlam", "port-moody", "maple-ridge", "pitt-meadows", "new-westminster",
  "north-vancouver", "west-vancouver", "squamish", "tsawwassen", "abbotsford",
  "chilliwack", "mission", "white-rock", "anmore", "belcarra", "lynn-valley",
  "steveston", "fort-langley", "cloverdale", "metrotown", "kerrisdale",
  "shaughnessy", "killarney", "edmonds", "burquitlam", "champlain", "renfrew",
  "kensington", "arbutus", "sapperton", "burke-mountain", "heritage-mountain",
  "silver-valley", "buckingham", "middlegate", "middle-gate", "sfu", "edgemont",
  "deep-cove", "lonsdale", "queensborough", "fleetwood", "ladner",
  "campbell-heights",
];
const neighborhoodRoutes = legacyBlogRoutes.filter((r) => {
  const slug = r.path.replace(/^\/(blog\/)?/, "").replace(/\/$/, "").toLowerCase();
  return NEIGHBORHOOD_HINTS.some((h) => slug.includes(h));
});

// Blog tag / category listing pages are now path-based static routes
// (`/blog/tag/<slug>/`), so they flow through `staticRoutes` above and each
// has its own prerendered directory with a self-referencing canonical.
const tagRoutes: RouteMeta[] = staticRoutes.filter((r) => r.path.startsWith("/blog/tag/"));

writeUrlset("sitemap-static.xml", staticRoutes.filter((r) => !r.path.startsWith("/blog/tag/")));
writeUrlset("sitemap-cities.xml", cityRoutes);
// Vancouver has a customer testimonial in place of the promotional film.
const videoRoutes = cityRoutes.filter((route) => route.path.replace(/\/$/, "") !== "/vancouver");
const videoXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${videoRoutes.map((route) => `  <url>
    <loc>${BASE_URL}${withSlash(route.path)}</loc>
${SUPPORTED_LOCALES.map((locale) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${localizedUrl(BASE_URL, withSlash(route.path), locale)}" />`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${localizedUrl(BASE_URL, withSlash(route.path), X_DEFAULT_LOCALE)}" />
    <lastmod>${today}</lastmod>
    <video:video>
      <video:thumbnail_loc>${route.ogImage ?? `${BASE_URL}/og-default.jpg`}</video:thumbnail_loc>
      <video:title>${route.title.replaceAll("&", "&amp;")}</video:title>
      <video:description>${route.description.replaceAll("&", "&amp;")}</video:description>
      <video:content_loc>${BASE_URL}/videos/plowwow-snow-removal-operations.mp4</video:content_loc>
      <video:duration>10</video:duration>
      <video:publication_date>2026-08-30T00:00:00-07:00</video:publication_date>
    </video:video>
  </url>`).join("\n")}
</urlset>
`;
writeFileSync(resolve("public", "sitemap-videos.xml"), videoXml);
console.log(`✓ sitemap-videos.xml (${videoRoutes.length} urls)`);
writeUrlset("sitemap-blog.xml", blogRoutes);
if (neighborhoodRoutes.length) writeUrlset("sitemap-neighborhoods.xml", neighborhoodRoutes);
writeUrlset("sitemap-tags.xml", tagRoutes);
if (pageRoutes.length) writeUrlset("sitemap-pages.xml", pageRoutes);


// --- Daily post pictures -------------------------------------------------------
// List each published daily post's own picture. Posts still showing the shared
// fallback are left out until they have reviewed artwork.
const imageSitemap = resolve("public/sitemap-images.xml");
if (existsSync(imageSitemap)) {
  const xmlText = (value: string) =>
    value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const existing = readFileSync(imageSitemap, "utf8");
  const reviewedImages = publicPostImages.reviewed as Record<string, { url: string; alt: string }>;
  const entries = publicBlogRoutes.flatMap((route) => {
    const image = reviewedImages[route.path.replace("/blog/", "")];
    const loc = `${BASE_URL}${route.path}`;
    if (!image || existing.includes(`<loc>${loc}</loc>`)) return [];
    return [`  <url>
    <loc>${loc}</loc>
    <image:image>
      <image:loc>${image.url}</image:loc>
      <image:title>${xmlText(route.title)}</image:title>
      <image:caption>${xmlText(image.alt)}</image:caption>
    </image:image>
  </url>\n`];
  });
  writeFileSync(imageSitemap, existing.replace("</urlset>", () => `${entries.join("")}</urlset>`));
  console.log(`✓ sitemap-images.xml (+${entries.length} daily post pictures)`);
}

// --- Sitemap index -------------------------------------------------------------
const children = [
  "sitemap-static.xml",
  "sitemap-cities.xml",
  "sitemap-videos.xml",
  "sitemap-blog.xml",
  neighborhoodRoutes.length ? "sitemap-neighborhoods.xml" : null,
  "sitemap-tags.xml",
  pageRoutes.length ? "sitemap-pages.xml" : null,
  existsSync(resolve("public/sitemap-images.xml")) ? "sitemap-images.xml" : null,
].filter(Boolean) as string[];

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${children
  .map(
    (f) => `  <sitemap>
    <loc>${BASE_URL}/${f}</loc>
    <lastmod>${today}</lastmod>
  </sitemap>`,
  )
  .join("\n")}
</sitemapindex>
`;
writeFileSync(resolve("public/sitemap.xml"), indexXml);
console.log(`✓ sitemap.xml index (${children.length} child sitemaps)`);
