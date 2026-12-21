import { archiveDateFor } from "../lib/public-posts";
import { blogPosts } from "../generated/blog-posts";
import { REDIRECTED_LEGACY_BLOG_SLUGS } from "../lib/blog-redirects";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { PostSummary, PublicPost } from "../lib/public-posts";
import { getPublicPostImagePresentation } from "../lib/public-post-images";

const legacySlugs = new Set<string>(blogPosts.map(p => p.slug));
const archiveDate = new Intl.DateTimeFormat("en-CA", { dateStyle: "medium", timeZone: "America/Vancouver" });

export function PublicPostCards({ posts }: { posts: PostSummary[] }) {
  const archive = [
    ...blogPosts.filter(p => !REDIRECTED_LEGACY_BLOG_SLUGS.has(p.slug))
      .map(p => ({ slug: p.slug, title: p.title, date: p.publishedAt, href: "/" + p.slug, guide: false })),
    ...posts.filter(p => !legacySlugs.has(p.slug))
      .map(p => ({ slug: p.slug, title: p.title, date: archiveDateFor(p), href: "/blog/" + p.slug, guide: !!p.local_guide })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.slug.localeCompare(b.slug));
  const guides = posts.filter(post => post.local_guide);
  posts = posts.filter(post => !post.local_guide);
  return <div id="public-blog-posts">
    {posts.length > 0 && <details className="container max-w-6xl py-5" id="article-archive">
      <summary className="cursor-pointer font-bold">All articles and guides ({archive.length}), newest first</summary>
      <ol className="mt-4 divide-y">
        {archive.map(item => <li key={item.slug} className="py-3 sm:flex sm:gap-4">
          <time className="block shrink-0 text-sm text-muted-foreground sm:w-44" dateTime={item.date}>
            {item.guide && "Guide · "}{archiveDate.format(Date.parse(item.date))}
          </time>
          <a className="font-semibold underline underline-offset-4" href={item.href}>{item.title}</a>
        </li>)}
      </ol>
    </details>}
    {posts.length > 0 && (
      <section className="container max-w-6xl pt-12" aria-label="Latest posts">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const artwork = getPublicPostImagePresentation(post);
            const published = Date.parse(post.published_at);
            return (
              <a key={post.slug} href={`/blog/${post.slug}`} className="overflow-hidden rounded-xl border bg-card text-card-foreground hover:border-primary">
                <figure>
                  <img src={post.image_url} alt={post.image_alt ?? ""} loading="lazy" width={artwork.width} height={artwork.height}
                    className={`w-full ${artwork.fit === "contain" ? "object-contain" : "object-cover"}`}
                    style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }} />
                  {artwork.caption && (
                    <figcaption className="px-5 pt-3 text-sm text-muted-foreground">{artwork.caption}</figcaption>
                  )}
                </figure>
                <div className="p-5">
                  <h2 className="text-xl font-bold">{post.title}</h2>
                  {Number.isFinite(published) && (
                    <time dateTime={post.published_at} className="mt-1 block text-sm text-muted-foreground">
                      {new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "America/Vancouver" }).format(published)}
                    </time>
                  )}
                  {post.excerpt && <p className="mt-2 text-muted-foreground">{post.excerpt}</p>}
                </div>
              </a>
            );
          })}
        </div>
      </section>
    )}
    {guides.length > 0 && (
      <section className="container max-w-6xl py-12" aria-labelledby="winter-guides">
        <h2 id="winter-guides" className="mb-6 text-3xl font-black">Winter guides for the Lower Mainland</h2>
        <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {guides.map(guide => (
            <a key={guide.slug} href={`/blog/${guide.slug}`} className="border-t py-5 hover:text-primary">
              <h3 className="text-xl font-bold">{guide.title}</h3>
              <p className="mt-2 text-muted-foreground">{guide.excerpt}</p>
            </a>
          ))}
        </div>
      </section>
    )}
  </div>;
}

export function PublicPostArticle({ post }: { post: PublicPost }) {
  const sources = (post.sources ?? []).filter(({ url }) => /^https?:\/\//i.test(url));
  const artwork = getPublicPostImagePresentation(post);
  return (
    <main id="main-content" tabIndex={-1} className="py-12">
      <article>
        <header className="container max-w-3xl">
          <a href="/blog" className="font-bold text-primary">← Blog</a>
          <h1 className="my-4 text-4xl font-black md:text-5xl">{post.title}</h1>
          {post.local_guide && <span>Guide updated </span>}
          <time dateTime={post.published_at} className="text-muted-foreground">
            {new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "America/Vancouver" }).format(new Date(post.published_at))}
          </time>
          {(!post.local_guide || artwork.status === "reviewed") && <figure className="my-8">
            <img src={post.image_url} alt={post.image_alt ?? ""} width={artwork.width} height={artwork.height} className="w-full rounded-xl object-contain" fetchPriority="high" />
            {artwork.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{artwork.caption}</figcaption>}
          </figure>}
        </header>
        <div className="container prose prose-slate dark:prose-invert lg:prose-lg !max-w-3xl">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body_md}</ReactMarkdown>
          {!!post.faq?.length && (
            <section aria-labelledby="post-faq">
              <h2 id="post-faq">Frequently asked questions</h2>
              {post.faq.map(({ q, a }) => (
                <details key={q} className="mb-3">
                  <summary className="cursor-pointer font-semibold">{q}</summary>
                  <ReactMarkdown>{a}</ReactMarkdown>
                </details>
              ))}
            </section>
          )}
          {sources.length > 0 && (
            <section aria-labelledby="post-sources">
              <h2 id="post-sources">Sources</h2>
              <ul>{sources.map(({ title, url }) => <li key={url}><a href={url}>{title || url}</a></li>)}</ul>
            </section>
          )}
        </div>
      </article>
    </main>
  );
}
