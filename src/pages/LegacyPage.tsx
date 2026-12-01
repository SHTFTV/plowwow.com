import WowSkinnyBanner from "@/components/WowSkinnyBanner";
import SurreyRequestFeature from "@/components/SurreyRequestFeature";
import { medicalRenewalPlace } from "@/data/medicalRenewalLocations";
import { useLocation, Navigate, Link } from "react-router-dom";
import { useEffect } from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import { publicLink } from "@/lib/publicLinks";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import CalculatorEmbed from "@/components/CalculatorEmbed";
import Footer from "@/components/Footer";
import WinterCommitment from "@/components/WinterCommitment";
import ContactForm from "@/components/ContactForm";
import { truncateForMeta } from "@/lib/seo";
import imageMetadata from "@/generated/blog-image-metadata.json";
import { blogPosts } from "@/generated/blog-posts";
import { cityForBlogSlug, siblingsForBlogSlug } from "@/lib/internalLinks";

const blogDatesBySlug: Record<string, { publishedAt: string; updatedAt: string }> =
  Object.fromEntries(
    blogPosts.map((p) => [p.slug, { publishedAt: p.publishedAt, updatedAt: p.updatedAt }]),
  );

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    timeZone: "America/Vancouver",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

// Extract a "## Changelog" section as a list of { date, note } entries.
// Each H3 (### 2026-07-17) is the date; following text (until next H3/H2) is
// the note. Falls back to bullet list items ("- 2026-07-17: note").
const extractChangelog = (body: string): { date: string; note: string }[] => {
  const secMatch = body.match(
    /(?:^|\n)##\s+(?:Changelog|What(?:'s|s)?\s+Changed|Revision(?:\s+History)?)\s*\n([\s\S]*?)(?=\n##\s|\n#\s(?!#)|$(?![\s\S]))/i,
  );
  if (!secMatch) return [];
  const section = secMatch[1];
  const entries: { date: string; note: string }[] = [];
  const h3Re = /(?:^|\n)###\s+(.+?)\s*\n([\s\S]*?)(?=\n###\s|\n##\s|$(?![\s\S]))/g;
  let m: RegExpExecArray | null;
  while ((m = h3Re.exec(section)) !== null) {
    const note = m[2].replace(/[#>*_`]/g, " ").replace(/\s+/g, " ").trim();
    entries.push({ date: m[1].trim(), note });
  }
  if (entries.length === 0) {
    const bulletRe = /^[-*]\s+(\d{4}-\d{2}-\d{2})\s*[:—-]\s*(.+)$/gm;
    let b: RegExpExecArray | null;
    while ((b = bulletRe.exec(section)) !== null) {
      entries.push({ date: b[1].trim(), note: b[2].trim() });
    }
  }
  return entries;
};

// Eagerly import every preserved markdown file as raw text at build time.
const pageFiles = import.meta.glob("/src/content/legacy/pages/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const blogFiles = import.meta.glob("/src/content/legacy/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const slugFromPath = (p: string) => p.split("/").pop()!.replace(/\.md$/, "");

const pageBySlug: Record<string, string> = {};
for (const [path, content] of Object.entries(pageFiles)) {
  pageBySlug[slugFromPath(path)] = content;
}
const blogBySlug: Record<string, string> = {};
for (const [path, content] of Object.entries(blogFiles)) {
  blogBySlug[slugFromPath(path)] = content;
}

export const legacyPageSlugs = Object.keys(pageBySlug).filter((s) => s !== "home");
export const legacyBlogSlugs = Object.keys(blogBySlug);

const parseFrontmatter = (raw: string) => {
  // Jina Reader emits "Title: ...\nURL Source: ...\n\nMarkdown Content:\n<body>"
  // Optional "Description: ..." and "SEO Title: ..." lines are honored when present.
  const titleMatch = raw.match(/^Title:\s*(.+)$/m);
  const seoTitleMatch = raw.match(/^SEO Title:[ \t]*(.*)$/m);
  const urlMatch = raw.match(/^URL Source:\s*(.+)$/m);
  const descMatch = raw.match(/^Description:\s*(.+)$/m);
  const bodyMatch = raw.match(/Markdown Content:\s*\n([\s\S]*)$/);
  const title = titleMatch?.[1]?.trim() ?? "PlowWow";
  return {
    title,
    seoTitle: seoTitleMatch?.[1]?.trim() || title,
    sourceUrl: urlMatch?.[1]?.trim() ?? "",
    metaDescription: descMatch?.[1]?.trim() ?? "",
    body: (bodyMatch?.[1] ?? raw).trim(),
  };
};

// Extract Q/A pairs from a "## Frequently Asked Questions" section.
// Each H3 (### question) is a question; following paragraphs (until the next
// H3 or H2) are the answer.
const extractFaqs = (body: string): { question: string; answer: string }[] => {
  const faqSectionMatch = body.match(
    /(?:^|\n)##\s+Frequently Asked Questions\s*\n([\s\S]*?)(?=\n##\s|\n#\s(?!#)|$(?![\s\S]))/,
  );
  if (!faqSectionMatch) return [];
  const section = faqSectionMatch[1];
  const faqs: { question: string; answer: string }[] = [];
  const re = /(?:^|\n)###\s+(.+?)\s*\n([\s\S]*?)(?=\n###\s|\n##\s|$(?![\s\S]))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(section)) !== null) {
    const question = m[1].trim();
    const answer = m[2]
      .replace(/[#>*_`]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (question && answer) faqs.push({ question, answer });
  }
  return faqs;
};

type LegacyPageProps = { kind: "page" | "blog" };

const LegacyPage = ({ kind }: LegacyPageProps) => {
  const location = useLocation();
  const pathSlug = location.pathname.replace(/^\/+/, "").replace(/\/+$/, "");
  const slug =
    kind === "blog" && pathSlug.startsWith("blog/")
      ? pathSlug.split("/").filter(Boolean).pop() ?? pathSlug
      : pathSlug;
  const map = kind === "blog" ? blogBySlug : pageBySlug;
  const raw = map[slug];

  if (!raw) return <Navigate to="/" replace />;

  const { title, seoTitle, body, metaDescription } = parseFrontmatter(raw);
  const post = kind === "blog" ? blogPosts.find(p => p.slug === slug) : undefined;
  const displayBody = body.replace(/^# .+\n+/m, "").replace(/^# /gm, "## ").replace(post ? /!\[[^\]]*\]\([^)]*\)/ : /$^/, "");
  const description = metaDescription
    ? truncateForMeta(metaDescription)
    : truncateForMeta(
        body.replace(/[#>*_`\[\]()!]/g, " ").replace(/\s+/g, " ").trim(),
      );
  const faqs = extractFaqs(body);
  const changelog = kind === "blog" ? extractChangelog(body) : [];
  const dates = kind === "blog" ? blogDatesBySlug[slug] : undefined;
  const wasUpdated =
    !!dates && !!dates.updatedAt && dates.updatedAt !== dates.publishedAt;
  const readingMinutes =
    kind === "blog"
      ? Math.max(
          1,
          Math.round(
            body.replace(/[#>*_`\[\]()!]/g, " ").trim().split(/\s+/).filter(Boolean).length / 220,
          ),
        )
      : 0;

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title = seoTitle;
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    const setProp = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    const setCanonical = (href: string) => {
      let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement("link");
        el.rel = "canonical";
        document.head.appendChild(el);
      }
      el.href = href;
    };
    setMeta("description", description);
    const origin = "https://www.plowwow.com";
    const path = `/${slug}`;
    const absoluteUrl = `${origin}${path}`;
    // Prefer the post's inline hero image; fall back to a per-slug hero, then a
    // guaranteed-reachable branded OG default so every share always resolves an image.
    const heroFromBody = body.match(/!\[[^\]]*\]\((\/[^)\s]+)\)/)?.[1];
    const heroCandidate =
      (slug === "vancouver-winter-tires-edmonton-snowfall-reminder" ? "/blog-images/vancouver-winter-tires-edmonton-snowfall-reminder-share.jpg" : null) ||
      (slug && ["polar-vortex-richmond-winter-loading-drainage-plan","polar-vortex-surrey-mixed-property-winter-readiness","polar-vortex-vancouver-winter-access-plan"].includes(slug) ? `/blog-images/${slug}-v2-share.jpg` : null) ||
      (slug?.startsWith("polar-vortex-") ? `/blog-images/${slug}-share.jpg` : null) ||
      (slug === "chilliwack-winter-contractor-application-capacity" ? "/blog-images/chilliwack-winter-contractor-application-capacity-share.jpg" : null) ||
      (slug === "abbotsford-snow-estimate-sharing-review" ? "/blog-images/wow-abbotsford-estimate-sharing-v2-share.jpg" : null) ||
      post?.image || heroFromBody ||
      (kind === "blog" ? `/blog-images/${slug}.jpg` : null) ||
      "/og-default.jpg";
    const absoluteImage = heroCandidate.startsWith("http")
      ? heroCandidate
      : `${origin}${heroCandidate}`;
    // Guarantee non-empty title/description for every share card.
    const safeTitle = (seoTitle && seoTitle.trim()) || "PlowWow — Snow Removal in Greater Vancouver";
    const safeDescription =
      (description && description.trim()) ||
      "24/7 snow plowing, salting, and de-icing for homes, strata, and commercial properties across Greater Vancouver, BC.";
    setMeta("description", safeDescription);
    setProp("og:title", safeTitle);
    setProp("og:description", safeDescription);
    setProp("og:url", absoluteUrl);
    setProp("og:type", kind === "blog" ? "article" : "website");
    setProp("og:site_name", "PlowWow");
    setProp("og:locale", "en_CA");
    setProp("og:image", absoluteImage);
    setProp("og:image:secure_url", absoluteImage);
    const imageAlt = post?.alt || body.match(/!\[([^\]]+)\]/)?.[1] || safeTitle;
    const dimensions = imageMetadata[heroCandidate as keyof typeof imageMetadata];
    if (dimensions) {
      setProp("og:image:width", String(dimensions.width));
      setProp("og:image:height", String(dimensions.height));
    } else {
      document.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]').forEach(el => el.remove());
    }
    setProp("og:image:alt", imageAlt);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:site", "@plowwow");
    setMeta("twitter:creator", "@plowwow");
    setMeta("twitter:title", safeTitle);
    setMeta("twitter:description", safeDescription);
    setMeta("twitter:image", absoluteImage);
    setMeta("twitter:image:alt", imageAlt);
    setCanonical(absoluteUrl);

    // Remove any stale article time meta so non-blog pages don't inherit them.
    document
      .querySelectorAll('meta[property="article:published_time"], meta[property="article:modified_time"]')
      .forEach((el) => el.remove());
    const dates = kind === "blog" ? blogDatesBySlug[slug] : undefined;
    if (dates) {
      setProp("article:published_time", dates.publishedAt);
      setProp("article:modified_time", dates.updatedAt || dates.publishedAt);
    }


    // FAQPage JSON-LD for SEO / AEO / LLM grounding.
    const ldId = "legacy-page-faq-jsonld";
    document.getElementById(ldId)?.remove();
    if (faqs.length > 0) {
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = ldId;
      ld.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      });
      document.head.appendChild(ld);
    }

    // Article + BreadcrumbList JSON-LD for blog posts. Hero image (when a
    // matching /blog-images/<slug>.jpg exists in /public) is included on the
    // Article for richer SEO/AEO/LLM grounding.
    const articleId = "legacy-page-article-jsonld";
    const crumbId = "legacy-page-breadcrumb-jsonld";
    document.getElementById(articleId)?.remove();
    document.getElementById(crumbId)?.remove();
    if (kind === "blog") {
      // Detect inline hero image from the markdown body (first `![alt](path)`).
      const imgMatch = body.match(/!\[([^\]]*)\]\((\/[^)\s]+)(?:\s+"[^"]*")?\)/);
      const heroPath = imgMatch?.[2];
      const heroAlt = imgMatch?.[1] ?? title;
      const art = document.createElement("script");
      art.type = "application/ld+json";
      art.id = articleId;
      art.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        ...(medicalRenewalPlace(slug) ? { contentLocation: medicalRenewalPlace(slug) } : {}),
        headline: title.replace(/\s*\|\s*PlowWow.*$/i, ""),
        description,
        url: absoluteUrl,
        ...(heroPath
          ? {
              image: {
                "@type": "ImageObject",
                url: heroPath.startsWith("http") ? heroPath : `${origin}${heroPath}`,
                caption: heroAlt,
              },
            }
          : { image: absoluteImage }),
        author: {
          "@type": "Organization",
          name: "PlowWow editorial team",
          url: "https://www.plowwow.com/author/plowwow-team",
        },
        publisher: {
          "@type": "Organization",
          name: "PlowWow",
          url: "https://www.plowwow.com/",
          logo: {
            "@type": "ImageObject",
            url: "https://www.plowwow.com/icon-192.png",
          },
        },
        inLanguage: "en-CA",
        ...(dates
          ? {
              datePublished: dates.publishedAt,
              dateModified: dates.updatedAt || dates.publishedAt,
            }
          : {}),
        mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl },
        timeRequired: `PT${readingMinutes}M`,
      });
      document.head.appendChild(art);

      const crumb = document.createElement("script");
      crumb.type = "application/ld+json";
      crumb.id = crumbId;
      crumb.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.plowwow.com/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.plowwow.com/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: title.replace(/\s*\|\s*PlowWow.*$/i, ""),
            item: absoluteUrl,
          },
        ],
      });
      document.head.appendChild(crumb);


    }
    return () => {
      document.getElementById(ldId)?.remove();
      document.getElementById(articleId)?.remove();
      document.getElementById(crumbId)?.remove();
      document.getElementById("legacy-page-service-jsonld")?.remove();
    };
  }, [title, seoTitle, description, faqs, kind, slug, body, readingMinutes]);



  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {slug === "surrey-snow-intelligence-property-request" ? <SurreyRequestFeature markdown={displayBody} date={dates?.publishedAt || "2026-10-26"} minutes={readingMinutes} /> : <>
        <section className={`${slug === "metro-vancouver-online-snow-removal-calculator" ? "py-6 md:py-8" : "py-14 md:py-20"} bg-gradient-to-b from-muted/40 to-background`}>
          <div className="container max-w-3xl">
            {kind === "blog" && (
              <nav aria-label="Breadcrumb" className="mb-4 text-xs">
                <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
                  <li>
                    <Link to="/" className="hover:text-primary hover:underline">Home</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link to="/blog" className="hover:text-primary hover:underline">Blog</Link>
                  </li>
                  {(() => {
                    const hub = cityForBlogSlug(slug);
                    return hub ? (
                      <>
                        <li aria-hidden="true">/</li>
                        <li>
                          <Link to={hub.path} className="hover:text-primary hover:underline">
                            {hub.name}
                          </Link>
                        </li>
                      </>
                    ) : null;
                  })()}
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-foreground font-semibold truncate max-w-[60ch]">
                    {title.replace(/\s*\|\s*PlowWow.*$/i, "")}
                  </li>
                </ol>
              </nav>
            )}
            <p className="text-sm uppercase tracking-widest text-foreground font-bold mb-3">
              {kind === "blog" ? "From the PlowWow Blog" : "PlowWow"}
            </p>
            <h1 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
              {title.replace(/\s*\|\s*PlowWow.*$/i, "")}
            </h1>
            {kind === "blog" && dates && (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                <time
                  dateTime={dates.publishedAt}
                  className="inline-flex items-center rounded-full border border-amber-400 bg-amber-100 px-3 py-1 font-black uppercase tracking-wider text-slate-900"
                >
                  Published {formatDate(dates.publishedAt)}
                </time>
                {wasUpdated && (
                  <time
                    dateTime={dates.updatedAt}
                    title={`Last updated on ${formatDate(dates.updatedAt)}`}
                    className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    Updated {formatDate(dates.updatedAt)}
                  </time>
                )}
                <span
                  aria-label={`Estimated reading time ${readingMinutes} minutes`}
                  className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-bold uppercase tracking-wider text-muted-foreground"
                >
                  {readingMinutes} min read
                </span>
              </div>
            )}
          </div>
        </section>

        {kind === "blog" && slug === "metro-vancouver-online-snow-removal-calculator" && <CalculatorEmbed />}

        {kind === "blog" && slug === "vancouver-backplow-boss-drag-pro-snow-removal" && (
          <aside aria-label="Installation credit" className="container !max-w-3xl pt-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-md border-l-4 border-amber-400 bg-amber-100 px-3 py-2 text-sm leading-snug text-slate-950">
              <strong>Installed by Full Flow Hydraulics</strong>
              <a className="font-semibold underline underline-offset-2" href="https://www.plowinstallations.com/guides/boss-drag-pro-full-flow-hydraulics-install/">Installation on PlowInstallations.com</a>
              <a className="font-semibold underline underline-offset-2" href="https://www.plowinstallations.com/installers/full-flow-hydraulics-aldergrove/">Durand’s installer profile</a>
            </div>
          </aside>
        )}

        {post && <figure className="container !max-w-3xl pt-6">
          <img src={post.image} alt={post.alt} width={imageMetadata[post.image as keyof typeof imageMetadata]?.width} height={imageMetadata[post.image as keyof typeof imageMetadata]?.height} fetchPriority="high" className="w-full rounded-xl" />
          <figcaption className="mt-2 text-sm text-muted-foreground">{post.slug === "vancouver-snow-removal-pavement-temperature-documentation-pilot" ? <>AI-assisted PlowWow editorial composite with the approved Wow mascot. Historical Vancouver winter walkway, January 2, 2009. Source photo <a className="underline" href="https://commons.wikimedia.org/wiki/File:Snowy_walk_(3169344669).jpg">Kenny Louie / Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Modified with Wow and PlowWow branding; not an actual crew, customer site, current conditions or thermal results.</> : post.slug === "vancouver-backplow-boss-drag-pro-snow-removal" ? <>PlowWow artwork based on our <a className="underline" href="/blog-images/vancouver-backplow-boss-drag-pro-install-original.jpg">original BOSS DRAG PRO installation photo</a>.</> : post.slug === "snow-plough-contractor-metro-vancouver" ? "AI illustration featuring Wow, the PlowWow mascot." : post.slug === "plowwow-calls-brookswood-home" ? "Original AI-generated PlowWow illustration. Concept dispatch setting; not a photograph of the actual Brookswood head office or fleet." : post.slug === "metal-pless-truckmaxx-ext-commercial-parking-lots" ? "Original AI-generated PlowWow editorial illustration with the approved Wow mascot. Imagined equipment and property; not a video snapshot, manufacturer photograph, technical drawing or PlowWow fleet photograph." : post.slug === "langley-cold-nights-contract-salt-supply-november-2026" ? "Original AI-generated illustration of winter-service planning; not a photograph of current Langley conditions, stock or customer work." : post.slug === "strata-winter-accessibility-planning-bc" ? "Original AI-generated PlowWow editorial illustration with the canonical Wow character. Imagined property and winter access route; not a customer photograph or technical design drawing." : post.slug === "snow-equipment-readiness-backup-plan-sima" ? "Original AI-generated PlowWow editorial illustration with the canonical Wow character. Imagined equipment and staging area; not a fleet photograph, completed inspection or customer property. No SIMA image reused." : post.slug === "vancouver-clear-snow-vehicle-roof-before-driving" ? "Original AI-generated PlowWow safety illustration with the canonical Wow character. Imagined parked vehicle and winter setting; not a photograph of an incident or current Vancouver conditions." : post.slug === "boss-drag-pro-fleet-large-parking-lots" ? "AI-assisted PlowWow editorial composite with the canonical Wow mascot. BOSS DRAG PRO 8–16 (RPL21616) equipment reference: BOSS Snowplow / The Toro Company; not our truck or a completed-installation photograph." : ["sapperton-new-westminster-medical-office-snow-removal", "downtown-port-coquitlam-wilson-medical-office-snow-removal"].includes(post.slug) ? "AI-assisted PlowWow brand illustration of an imagined medical-office setting; not a photograph of the named property." : post.slug === "snow-intelligence-property-qr-signs-kingsway-metro-vancouver" ? "Original PlowWow lawn-sign artwork for 5549 Kingsway. Sign design; installation is part of the upcoming rollout." : ["coquitlam-snow-removal-cost-estimate-2026-2027", "langley-property-snow-removal-cost-2026-2027", "port-coquitlam-poco-snow-removal-cost-2026-2027", "richmond-snow-removal-cost-estimate-2026-2027", "sapperton-new-westminster-medical-office-snow-removal", "downtown-port-coquitlam-wilson-medical-office-snow-removal"].includes(post.slug) ? `${post.alt}. AI-assisted PlowWow brand illustration of an imagined winter setting.` : ["polar-vortex-richmond-winter-loading-drainage-plan","polar-vortex-surrey-mixed-property-winter-readiness","polar-vortex-vancouver-winter-access-plan"].includes(post.slug) ? "Original AI-assisted PlowWow editorial illustration. Imagined winter setting; not a real customer property or completed-work photograph." : post.slug === "polar-vortex-burnaby-strata-winter-handoff" ? "Original AI-assisted PlowWow editorial illustration. Imagined winter property; not a real Burnaby site or completed-work photograph." : `${post.alt}. Source: PlowWow editorial library; not a verified project record.`}</figcaption>
        </figure>}

        {kind === "blog" && slug === "vancouver-backplow-boss-drag-pro-snow-removal" && (
          <figure id="watch" className="container !max-w-3xl scroll-mt-28 py-6">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/blog-images/vancouver-backplow-boss-drag-pro-snow-removal.jpg"
              className="w-full rounded-xl"
              aria-label="PlowWow’s installed BOSS DRAG PRO rear snowplow"
            >
              <source src="/videos/vancouver-backplow-boss-drag-pro-snow-removal.mp4" type="video/mp4" />
              <a href="/videos/vancouver-backplow-boss-drag-pro-snow-removal.mp4">Open the backplow video</a>
            </video>
            <figcaption className="mt-2 text-sm text-muted-foreground">
              Shop-yard footage of the BOSS DRAG PRO installed on our PlowWow truck.{" "}
              <a className="underline" href="/videos/vancouver-backplow-boss-drag-pro-snow-removal.mp4">Open the video directly</a>
            </figcaption>
          </figure>
        )}

        {kind === "blog" && slug === "abbotsford-snow-estimate-sharing-review" && <figure className="container !max-w-3xl py-6"><video controls playsInline preload="metadata" poster="/blog-images/wow-abbotsford-estimate-sharing-v2.jpg" className="w-full rounded-xl" aria-label="AI-generated PlowWow promotional animation"><source src="/media/plowwow-wow-winter-promo-original.mp4" type="video/mp4" /></video><figcaption className="mt-2 text-sm text-muted-foreground">AI-generated PlowWow promotional animation. Brand illustration; not real Abbotsford footage, a customer property or a demonstration of working app features.</figcaption></figure>}

        {kind === "blog" && slug?.startsWith("polar-vortex-") && <><aside className="container !max-w-3xl py-4" aria-label="Advertising opportunity"><div className="border-y border-primary/30 py-3 text-sm"><strong>ADVERTISEMENT · PLOWWOW JOURNAL</strong> · <a className="underline" href="mailto:colin@industryarmymarketing.com?subject=Advertise%20on%20PlowWow">Advertise here</a></div></aside></>}

        {kind === "blog" && slug === "chilliwack-winter-contractor-application-capacity" && <><WowSkinnyBanner /><aside className="container !max-w-3xl py-4" aria-label="Advertising opportunity"><div className="border-y border-primary/30 py-3 text-sm"><strong>ADVERTISEMENT · PLOWWOW JOURNAL</strong> · <a className="underline" href="mailto:colin@industryarmymarketing.com?subject=Advertise%20on%20PlowWow">Advertise here</a></div></aside><figure className="container !max-w-3xl py-4"><video controls playsInline preload="metadata" poster="/blog-images/chilliwack-winter-contractor-application-capacity.jpg" className="w-full rounded-xl" aria-label="AI-generated PlowWow promotional animation"><source src="/media/plowwow-wow-winter-promo-original.mp4" type="video/mp4" /></video><figcaption className="mt-2 text-sm text-muted-foreground">AI-generated PlowWow promotional animation. Not real Chilliwack footage, a customer property, completed work or a demonstration of app features.</figcaption></figure></>}

        {kind === "blog" && wasUpdated && dates && (
          <section className="pt-2 pb-4">
            <div className="container max-w-3xl">
              <aside
                aria-label="What changed in this post"
                className="rounded-2xl border border-border bg-muted/40 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h2 className="text-sm font-black uppercase tracking-wider text-foreground">
                    What changed
                  </h2>
                  <span className="text-xs text-muted-foreground">
                    Revised {formatDate(dates.updatedAt)} · originally published{" "}
                    {formatDate(dates.publishedAt)}
                  </span>
                </div>
                {changelog.length > 0 ? (
                  <ul className="space-y-2 text-sm text-foreground">
                    {changelog.map((c, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="shrink-0 rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
                          {c.date}
                        </span>
                        <span className="flex-1">{c.note}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    This post was revised on {formatDate(dates.updatedAt)}. Confirm current service scope and availability when requesting a quote.
                  </p>
                )}
              </aside>
            </div>
          </section>
        )}

        {kind === "page" && slug === "about" && <WinterCommitment />}

        <section className="py-10 md:py-14">
          <article className={`container max-w-3xl prose prose-slate dark:prose-invert prose-headings:font-heading prose-headings:font-black prose-h2:text-3xl prose-h3:text-xl prose-img:rounded-xl prose-img:border prose-img:border-border !max-w-3xl lg:prose-lg`}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} urlTransform={(url) => /^(?:tel|sms):\+?[\d()-]+$/.test(url) ? url : defaultUrlTransform(url)} components={{ a: ({node, href, ...props}) => <a {...props} href={publicLink(href)} /> }}>{displayBody}</ReactMarkdown>
          </article>
          {slug === "metal-pless-truckmaxx-ext-commercial-parking-lots" && <figure className="container max-w-3xl py-6" data-publisher-video><h2 className="mb-3 text-2xl font-bold">Watch the Metal Pless video</h2><p className="mb-4"><a className="underline font-bold" href="https://www.facebook.com/Metalpless/videos/1080794771679161/" target="_blank" rel="noopener">Watch the original Metal Pless video on Facebook ↗</a></p><iframe src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FMetalpless%2Fvideos%2F1080794771679161%2F&show_text=false&width=267" title="Metal Pless: TruckMaxx EXT adjustable blade demonstration" width="267" height="476" className="mx-auto block w-full max-w-[360px] rounded-xl border-0" style={{aspectRatio:"267 / 476",height:"auto"}} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen /><figcaption className="mt-3 text-sm text-muted-foreground">Video: Metal Pless, hosted by Facebook. Manufacturer demonstration, not PlowWow footage or a PlowWow operating test. If the player is unavailable, use the source link above.</figcaption></figure>}
          {slug === "vancouver-winter-tires-edmonton-snowfall-reminder" && <figure className="container max-w-3xl pb-8" data-publisher-video><p className="mb-3"><a className="inline-block rounded-lg bg-primary px-5 py-3 font-bold text-primary-foreground" href="https://www.youtube.com/watch?v=P7IhW5kiLL0" target="_blank" rel="noopener">Watch the CityNews video ↗</a></p><details><summary className="cursor-pointer py-3 font-bold">Open the embedded CityNews player</summary><iframe src="https://www.youtube-nocookie.com/embed/P7IhW5kiLL0" title="CityNews: Edmonton’s first significant snowfall brings collisions, plowing questions" width="1200" height="675" className="w-full aspect-video rounded-xl border-0" style={{height:"auto"}} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></details><figcaption className="mt-2 text-sm text-muted-foreground">Video: CityNews (@CityNews). Publisher reporting; not PlowWow footage. <a className="underline" href="https://www.youtube.com/watch?v=P7IhW5kiLL0">Watch on YouTube</a></figcaption></figure>}
        </section>

        </>}

        {kind === "blog" && (() => {
          const parentCity = cityForBlogSlug(slug);
          const siblings = siblingsForBlogSlug(slug, 4);
          return (
            <>
              {(parentCity || siblings.length > 0) && (
                <section className="py-10 border-t border-border bg-muted/30">
                  <div className="container max-w-3xl">
                    <h2 className="text-xl font-black text-foreground mb-4">
                      Related {parentCity ? `${parentCity.name} ` : ""}snow removal pages
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {parentCity && (
                        <Link
                          to={parentCity.path}
                          className="block rounded-xl border border-primary/40 bg-primary/5 p-4 hover:border-primary hover:bg-primary/10 transition-colors"
                        >
                          <span className="text-xs uppercase tracking-wider font-bold text-primary">
                            City hub
                          </span>
                          <p className="mt-1 font-bold text-foreground">
                            {parentCity.name} snow removal &amp; de-icing →
                          </p>
                        </Link>
                      )}
                      <Link
                        to="/locations"
                        className="block rounded-xl border border-border bg-card p-4 hover:border-primary transition-colors"
                      >
                        <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground">
                          Service map
                        </span>
                        <p className="mt-1 font-bold text-foreground">
                          All PlowWow service areas →
                        </p>
                      </Link>
                      {siblings.map((s) => (
                        <Link
                          key={s.slug}
                          to={`/${s.slug}`}
                          className="block rounded-xl border border-border bg-card p-4 hover:border-primary transition-colors"
                        >
                          <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground">
                            Nearby
                          </span>
                          <p className="mt-1 text-sm font-semibold text-foreground leading-snug">
                            {s.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-6 pt-5 border-t border-border">
                      <p className="text-xs uppercase tracking-wider font-bold text-muted-foreground mb-3">
                        Main service pages
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { to: "/vancouver", label: "Vancouver" },
                          { to: "/burnaby", label: "Burnaby" },
                          { to: "/richmond", label: "Richmond" },
                          { to: "/coquitlam", label: "Coquitlam" },
                          { to: "/surrey", label: "Surrey" },
                          { to: "/north-vancouver", label: "North Vancouver" },
                          { to: "/west-vancouver", label: "West Vancouver" },
                          { to: "/blog", label: "All blog posts" },
                          { to: "/quote", label: "Get a quote" },
                        ].map((c) => (
                          <Link
                            key={c.to}
                            to={c.to}
                            className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              )}
              <section className="py-10 border-t border-border">
                <div className="container max-w-3xl flex flex-wrap items-center justify-between gap-4">
                  <Link to="/blog" className="text-sm font-semibold text-primary hover:underline">
                    ← All blog posts
                  </Link>
                  <Link
                    to="/quote"
                    className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground shadow hover:bg-primary/90"
                  >
                    Get a free snow removal quote →
                  </Link>
                </div>
              </section>
            </>
          );
        })()}

        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default LegacyPage;
