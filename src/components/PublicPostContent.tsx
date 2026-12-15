import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { PostSummary, PublicPost } from "../lib/public-posts";
import { getPublicPostImagePresentation } from "../lib/public-post-images";

const winterCover: React.CSSProperties = {
  aspectRatio: "1584 / 672", width: "100%", height: "auto", display: "block", boxSizing: "border-box",
  padding: "2% 0", objectFit: "contain", objectPosition: "12% center",
  background: "#143e67 url('/images/journal-winter.webp') center / cover no-repeat",
};

export function PublicPostCards({ posts }: { posts: PostSummary[] }) {
  return <div id="public-blog-posts">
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
                    style={artwork.status === "fallback" ? winterCover : { aspectRatio: `${artwork.width} / ${artwork.height}` }} />
                  {artwork.status === "reviewed" && artwork.caption && (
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
          <time dateTime={post.published_at} className="text-muted-foreground">
            {new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "America/Vancouver" }).format(new Date(post.published_at))}
          </time>
          <figure className="my-8">
            <img src={post.image_url} alt={post.image_alt ?? ""} width={artwork.width} height={artwork.height} className="w-full rounded-xl object-contain" style={artwork.status === "fallback" ? winterCover : undefined} fetchPriority="high" />
            {artwork.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{artwork.caption}</figcaption>}
          </figure>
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
