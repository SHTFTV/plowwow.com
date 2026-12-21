import { REDIRECTED_LEGACY_BLOG_SLUGS } from "../lib/blog-redirects";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/generated/blog-posts";
import { reviewedSummaries, fetchPublicPosts, type PostSummary } from "@/lib/public-posts";
import { getPublicPostImagePresentation } from "@/lib/public-post-images";

const legacyPosts = blogPosts.filter(post => !REDIRECTED_LEGACY_BLOG_SLUGS.has(post.slug)).map((post) => ({
  slug: post.slug,
  href: `/${post.slug}`,
  title: post.title,
  publishedAt: post.publishedAt,
  updatedAt: post.updatedAt || null,
  image: post.image,
  alt: post.alt,
  imageCaption: null as string | null,
  excerpt: post.blurb,
  containImage: ["abbotsford-snow-estimate-sharing-review", "vancouver-snow-removal-pavement-temperature-documentation-pilot"].includes(post.slug),
  imageWidth: 1280,
  imageHeight: 720,
}));

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-CA", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "America/Vancouver",
});

export default function HomeBlog() {
  const [publicPosts, setPublicPosts] = useState<PostSummary[]>(reviewedSummaries);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublicPosts(undefined, controller.signal).then(setPublicPosts).catch(() => {
      if (!controller.signal.aborted) setPublicPosts(reviewedSummaries());
    });
    return () => controller.abort();
  }, []);

  const posts = new Map(legacyPosts.map((post) => [post.slug, post]));
  for (const post of publicPosts) {
    if (post.local_guide) continue;
    if (!posts.has(post.slug)) {
      const artwork = getPublicPostImagePresentation(post);
      posts.set(post.slug, {
        slug: post.slug,
        href: `/blog/${post.slug}`,
        title: post.title,
        publishedAt: post.published_at,
        updatedAt: null,
        image: post.image_url,
        alt: post.image_alt ?? "",
        imageCaption: artwork.caption,
        excerpt: post.excerpt ?? "",
        containImage: artwork.fit === "contain",
        imageWidth: artwork.width,
        imageHeight: artwork.height,
      });
    }
  }
  // Keep all four stories when multiple daily posts share the review fallback.
  const seenImages = new Set<string>();
  const latest = [...posts.values()]
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, 4)
    .map((post) => {
      const key = (post.image || "/og-default.jpg").replace(/^https?:\/\/(www\.)?plowwow\.com/i, "").split(/[?#]/)[0];
      const headlineCover = seenImages.has(key);
      seenImages.add(key);
      return { ...post, headlineCover };
    });

  return (
    <section className="py-16 md:py-24 bg-muted/30" aria-labelledby="home-blog-heading">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#071b35] font-bold mb-3">FROM THE PLOWWOW BLOG</p>
            <h2 id="home-blog-heading" className="text-3xl md:text-5xl font-bold">Fresh tracks. Useful reads.</h2>
            {latest[0] && (
              <p className="mt-4 text-sm font-semibold">
                Latest article: <time dateTime={latest[0].publishedAt}>{formatDate(latest[0].publishedAt)}</time>
              </p>
            )}
          </div>
          <Link
            to="/blog"
            className="inline-flex max-w-full flex-col gap-2 rounded-2xl border border-[#10283e] bg-[#10283e] px-5 py-4 text-white hover:border-[#ffcd57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10283e]"
          >
            <strong className="text-2xl leading-none tracking-tight">plow<span className="text-[#ffcd57]">.news</span></strong>
            <span className="flex items-center gap-2 text-sm leading-snug">
              News from Wow about the plow industry <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {latest.map((post) => (
            <Link key={post.slug} to={post.href} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card hover:shadow-lg">
              {post.headlineCover ? (
                <div className="flex aspect-video flex-col justify-center bg-[#071b35] p-5 text-white">
                  <span className="mb-2 text-xs font-bold uppercase tracking-widest text-[#ffcd57]">PlowWow.com</span>
                  <h3 className="text-xl font-bold leading-tight">{post.title}</h3>
                </div>
              ) : (
                <figure>
                  <img
                    src={post.image ?? "/og-default.jpg"}
                    alt={post.alt}
                    loading="lazy"
                    width={post.imageWidth}
                    height={post.imageHeight}
                    className={post.containImage
                      ? "aspect-video w-full object-contain bg-[#071b35]"
                      : "aspect-video w-full object-cover"}
                  />
                  {post.imageCaption && <figcaption className="px-5 pt-3 text-sm text-muted-foreground">{post.imageCaption}</figcaption>}
                </figure>
              )}
              <div className="p-5 flex flex-col flex-1">
                <p className="text-sm font-bold text-[#071b35]">
                  Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </p>
                {post.updatedAt && post.updatedAt !== post.publishedAt && (
                  <p className="text-xs mt-2">Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time></p>
                )}
                {!post.headlineCover && <h3 className="mt-4 text-xl font-bold leading-tight">{post.title}</h3>}
                <p className="mt-3 text-sm text-muted-foreground flex-1">{post.excerpt}</p>
                <span className="mt-5 text-[#071b35] font-semibold">Read the story →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
