import { afterEach, describe, expect, it, vi } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { fetchPublicPosts, type PublicPost } from "./public-posts";
import { PublicPostArticle, PublicPostCards } from "../components/PublicPostContent";
import savedPosts from "../data/db-posts-snapshot.json";
import reviewedPosts from "../data/reviewed-public-posts.json";

const slug = "snow-shared-driveway-townhouse-lane";
const corrected = "https://www.plowwow.com/blog-images/snow-shared-driveway-townhouse-lane-branded-wow-v2.jpg";
const post: PublicPost = {
  slug,
  title: "How to Handle Snow on a Shared Driveway or Townhouse Lane",
  excerpt: "Plan snow clearing on a shared driveway.",
  body_md: "## Agree on a plan\n\nKeep the original article text. ".repeat(5),
  faq: [{ q: "Who clears the lane?", a: "Check your strata agreement." }],
  sources: [{ title: "PlowWow", url: "https://www.plowwow.com/" }],
  image_url: `https://ppdnkogmsfwhhknayolb.supabase.co/storage/v1/object/public/post-images/plowwow.com/${slug}.png`,
  image_alt: "The previous image description",
  meta_description: "Shared driveway snow clearing.",
  published_at: "2026-12-08T14:00:00+00:00",
};

afterEach(() => vi.unstubAllGlobals());

function serve(upstream: PublicPost[]) {
  const request = vi.fn(async () => ({ ok: true, json: async () => structuredClone(upstream) }));
  vi.stubGlobal("fetch", request);
  return request;
}

describe("public blog image integration", () => {
  it("serves the saved original if the registry returns an incomplete body", async () => {
    serve([{ ...post, body_md: "Partial" }]);
    const [detail] = await fetchPublicPosts(slug);
    expect(detail.local_guide).toBeUndefined();
    expect(detail.body_md).toBe(savedPosts.find((p) => p.slug === slug)!.body_md);
  });
  it("keeps every saved post, word for word, when the database is down or emptied", async () => {
    const outages = [
      vi.fn().mockRejectedValue(new Error("offline")),
      vi.fn(async () => ({ ok: true, json: async () => [] })),
    ];
    expect(savedPosts.length).toBeGreaterThanOrEqual(40);
    for (const outage of outages) {
      vi.stubGlobal("fetch", outage);
      const listed = new Set((await fetchPublicPosts()).map((p) => p.slug));
      const released = savedPosts.filter((p) => Date.parse(p.published_at) <= Date.now());
      for (const saved of released) {
        expect(listed.has(saved.slug)).toBe(true);
        const [detail] = await fetchPublicPosts(saved.slug);
        expect(detail.body_md).toBe(saved.body_md);
        expect(detail.image_url).not.toContain("supabase.co");
      }
    }
  });
  it("serves recovered articles once, ahead of replacement guides even offline", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const summaries = await fetchPublicPosts();
    expect(new Set(summaries.map(p => p.slug)).size).toBe(summaries.length);
    for (const original of reviewedPosts) {
      const [detail] = await fetchPublicPosts(original.slug);
      expect(detail.body_md).toBe(original.body_md);
      expect(summaries.find(s => s.slug === original.slug)?.published_at).toBe(original.published_at);
    }
  });
  it("uses the same corrected image in detail and feed without altering the article", async () => {
    serve([post]);
    const [detail] = await fetchPublicPosts(slug);
    const summary = (await fetchPublicPosts()).find(item => item.slug === slug)!;
    expect(detail.image_url).toBe(corrected);
    expect(summary.image_url).toBe(corrected);
    expect(detail.image_alt).toContain("PlowWow.com lettering");
    expect(detail).toMatchObject({
      title: post.title, slug, body_md: post.body_md,
      published_at: post.published_at, sources: post.sources, faq: post.faq,
    });

    const article = renderToStaticMarkup(React.createElement(PublicPostArticle, { post: detail }));
    const cards = renderToStaticMarkup(React.createElement(PublicPostCards, { posts: [summary] }));
    expect(article).toContain(`src="${corrected}"`);
    expect(article).toContain('width="1536" height="1024"');
    expect(article).toContain("Original AI illustration by PlowWow");
    expect(cards).toContain(`src="${corrected}"`);
    expect(cards).toContain("object-contain");
    expect(cards).not.toContain(post.image_url);
  });

  it("protects a new daily post in both render paths, including a backdated post", async () => {
    const next = { ...post, slug: "new-daily-unreviewed-post", published_at: "2020-01-01T00:00:00Z" };
    serve([next]);
    const [detail] = await fetchPublicPosts(next.slug);
    const summary = (await fetchPublicPosts()).find(item => item.slug === next.slug)!;
    expect(detail.image_url).toBe("https://www.plowwow.com/blog-images/plowwow-winter-walkway.jpg");
    expect(summary.image_url).toBe(detail.image_url);
    expect(detail.published_at).toBe(next.published_at);
    expect(detail.body_md).toBe(next.body_md);
    expect(detail.image_alt).toContain("PlowWow.com");
    const article = renderToStaticMarkup(React.createElement(PublicPostArticle, { post: detail }));
    const cards = renderToStaticMarkup(React.createElement(PublicPostCards, { posts: [summary] }));
    for (const html of [article, cards]) {
      expect(html).toContain(`src="${detail.image_url}"`);
      expect(html).toContain('width="1600" height="900"');
      expect(html).toContain("object-contain");
      expect(html).toContain("Original AI illustration by PlowWow");
      expect(html).not.toContain(next.image_url);
      expect(html).not.toMatch(/background(-image)?:|journal-winter|wow-approved-crew/);
    }
  });

  it("also repairs yesterday's street-clearing image without changing its publication date", async () => {
    const previous = {
      ...post,
      slug: "can-you-push-snow-onto-street-metro-vancouver",
      published_at: "2026-12-07T14:00:00+00:00",
    };
    serve([previous]);
    const [detail] = await fetchPublicPosts(previous.slug);
    const summary = (await fetchPublicPosts()).find(item => item.slug === previous.slug)!;
    expect(detail.image_url).toBe(`https://www.plowwow.com/blog-images/${previous.slug}-branded-wow-v2.jpg`);
    expect(summary.image_url).toBe(detail.image_url);
    expect(detail.image_alt).toContain("PlowWow.com lettering");
    expect(detail.published_at).toBe(previous.published_at);
    expect(detail.body_md).toBe(previous.body_md);
  });

  it("applies the same image policy to locally reviewed detail posts", async () => {
    const request = serve([]);
    const existing = reviewedPosts[0];
    const [detail] = await fetchPublicPosts(existing.slug);
    expect(request).not.toHaveBeenCalled();
    expect(detail.image_url).toBe(existing.image_url);
    expect(detail.body_md).toBe(existing.body_md);
    expect(detail.published_at).toBe(existing.published_at);
  });
});
