import { serveAlternative } from "./blog-outage";
import { isLiveFile, serveLiveFile } from "./live-discovery-files";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PublicPostArticle, PublicPostCards } from "../src/components/PublicPostContent";
import { reviewedSummaries, fetchPublicPosts, validPostSlug, type PublicPost } from "../src/lib/public-posts";
import { getPublicPostImagePresentation } from "../src/lib/public-post-images";

const shell = () => readFile(resolve(".blog-runtime/index.html"), "utf8");
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]!);

function articleMetadata(html: string, post: PublicPost) {
  const title = escapeHtml(`${post.title} | PlowWow`);
  const description = escapeHtml(post.meta_description || post.excerpt || post.title);
  const canonical = `https://www.plowwow.com/blog/${post.slug}`;
  const image = escapeHtml(post.image_url);
  const artwork = getPublicPostImagePresentation(post);
  let reviewedSchema = post.slug === "how-to-shovel-snow-safely-back-heart" ? JSON.stringify([{ "@context":"https://schema.org", "@type":"Article", headline:post.title, datePublished:post.published_at, dateModified:"2026-11-30", image:post.image_url, mainEntityOfPage:canonical, author:{"@type":"Organization",name:"PlowWow"}}, {"@context":"https://schema.org","@type":"FAQPage",mainEntity:(post.faq??[]).map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}]).replace(/</g,"\\u003c") : "";
  if (!post.local_guide && !reviewedSchema && post.faq?.length) {
    const publisher = { "@type": "Organization", name: "PlowWow", url: "https://www.plowwow.com/" };
    reviewedSchema = JSON.stringify([
      {
        "@context": "https://schema.org", "@type": "BlogPosting",
        headline: post.title, description: post.meta_description, inLanguage: "en-CA",
        datePublished: post.published_at, dateModified: post.slug === "what-is-anti-icing-brine-before-storm" ? "2026-12-14T18:28:07Z" : post.published_at,
        mainEntityOfPage: canonical, url: canonical,
        author: { "@type": "Organization", name: "PlowWow Team", url: "https://www.plowwow.com/author/plowwow-team" },
        publisher,
        image: { "@type": "ImageObject", url: post.image_url, width: artwork.width, height: artwork.height, caption: artwork.caption },
        spatialCoverage: { "@type": "Place", name: "Lower Mainland, British Columbia, Canada" },
        citation: (post.sources ?? []).map(source => source.url),
      },
      {
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: (post.faq ?? []).map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "PlowWow", item: publisher.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: publisher.url + "blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
      },
    ]).replace(/</g, "\\u003c");
  }
  if (post.local_guide) {
    reviewedSchema = JSON.stringify({
      "@context": "https://schema.org", "@type": "Article", headline: post.title,
      description: post.excerpt, mainEntityOfPage: canonical, dateModified: post.published_at,
      image: post.image_url, author: { "@type": "Organization", name: "PlowWow", url: "https://www.plowwow.com/" }
    }).replace(/</g, "\\u003c");
  }
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${title}</title>`)
    .replace(/<link[^>]+hreflang="[^"]+"[^>]*>/gi, "")
    .replace(/<link[^>]+rel="canonical"[^>]*>/gi, "")
    .replace(/<meta[^>]+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>/gi, "")
    .replace(/<script[^>]+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace("</head>", () => `
      <link rel="canonical" href="${canonical}">
      <link rel="alternate" hreflang="en-CA" href="${canonical}">
      <link rel="alternate" hreflang="en" href="${canonical}">
      <link rel="alternate" hreflang="x-default" href="${canonical}">
      <meta name="description" content="${description}">
      <meta property="og:type" content="article">
      <meta property="og:title" content="${title}">
      <meta property="og:description" content="${description}">
      <meta property="og:url" content="${canonical}">
      <meta property="og:image" content="${image}">
      <meta property="og:image:width" content="${artwork.width}">
      <meta property="og:image:height" content="${artwork.height}">
      <meta property="og:image:alt" content="${escapeHtml(post.image_alt ?? "")}">
      <meta name="twitter:card" content="summary_large_image">
      <meta name="twitter:title" content="${title}">
      <meta name="twitter:description" content="${description}">
      <meta name="twitter:image" content="${image}">
      <meta name="twitter:image:alt" content="${escapeHtml(post.image_alt ?? "")}">
      ${reviewedSchema ? `<script type="application/ld+json">${reviewedSchema}</script>` : ""}
    </head>`);
}

function seedPage(html: string, data: object) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return html.replace("</head>", () => `<script type="application/json" id="public-post-data">${json}</script></head>`);
}

// Shared by the live function and build validators, so runtime sitemap pages
// receive the same HTML checks as prerendered pages without shipping a stale copy.
export function renderPublicPostHtml(shellHtml: string, post: PublicPost): string {
  const main = renderToStaticMarkup(createElement(PublicPostArticle, { post }));
  const html = shellHtml.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, () => main);
  return seedPage(articleMetadata(html, post), { post });
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url ?? "/", "https://www.plowwow.com");
  const requested = url.searchParams.get("discoveryFile") ?? url.pathname.slice(1);
  if (isLiveFile(requested)) {
    await serveLiveFile(requested, res);
    return;
  }
  const slug = url.pathname.startsWith("/blog/")
    ? url.pathname.slice("/blog/".length).replace(/\/$/, "")
    : url.pathname === "/blog" ? null : url.searchParams.get("blogPostSlug");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  try {
    const signal = AbortSignal.timeout(2000);
    if (slug === null) {
      const [html, posts] = await Promise.all([shell(), fetchPublicPosts(undefined, signal).catch(() => {
        const fallback = reviewedSummaries();
        if (!fallback.length) throw new Error("No published local posts");
        res.setHeader("X-PlowWow-Blog", "reviewed-archive");
        return fallback;
      })]);
      const cards = renderToStaticMarkup(createElement(PublicPostCards, { posts }));
      res.end(seedPage(html.replace('<div id="public-blog-posts"></div>', () => cards), { posts }));
      return;
    }

    // A post that also lives at the site root has one address: the root page.
    const legacySlugs: string[] = JSON.parse(await readFile(resolve(".blog-runtime/legacy-slugs.json"), "utf8"));
    if (slug !== "neighborhoods" && slug !== "tag" && legacySlugs.includes(slug)) {
      res.statusCode = 308;
      res.setHeader("Location", `/${slug}`);
      res.end();
      return;
    }

    let unavailable = false;
    const [post] = validPostSlug(slug) ? await fetchPublicPosts(slug, signal).catch(() => {
      unavailable = true;
      return [];
    }) : [];
    if (!post) {
      if (unavailable && serveAlternative(slug, res)) return;
      if (unavailable) throw new Error("Public post registry unavailable");
      res.statusCode = 404;
      res.end('<!doctype html><html lang="en"><title>Post not found | PlowWow</title><h1>Post not found</h1><a href="/blog">Back to the blog</a></html>');
      return;
    }

    if (post.local_guide) res.setHeader("X-PlowWow-Blog", "local-winter-guide");
    res.end(renderPublicPostHtml(await shell(), post));
  } catch (error) {
    console.error("Could not render the public blog", error);
    res.statusCode = 503;
    res.setHeader("Retry-After", "60");
    res.end('<!doctype html><html lang="en"><title>Blog temporarily unavailable | PlowWow</title><h1>Blog temporarily unavailable</h1><a href="/blog">Try again</a></html>');
  }
}
