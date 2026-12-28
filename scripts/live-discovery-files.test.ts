import { describe, expect, it } from "vitest";
import { mergeLiveFile } from "./live-discovery-files";
const post = (slug: string, published_at: string) => ({ slug, title: "Ice & snow", excerpt: "Short <tip>", image_url: "", image_alt: null, published_at });
const slug = "hillside-driveways-snow-clearing-steep-slopes";
const now = Date.parse("2026-12-29T15:00:00Z");
const posts = [post(slug, "2026-12-29T14:00:00Z"), post("future-post", "2026-12-30T14:00:00Z"), post("old-root-page", "2026-12-01T14:00:00Z")];
const urlset = "<urlset>\n  <url>\n    <loc>https://www.plowwow.com/langley</loc>\n  </url>\n</urlset>\n";
const count = (text: string, part: string) => text.split(part).length - 1;
describe("live discovery files", () => {
  it.each(["sitemap-blog.xml", "sitemap-images.xml"] as const)("adds a new post once to %s", (name) => {
    const once = mergeLiveFile(name, urlset, posts, ["old-root-page"], now);
    expect(count(once, `<loc>https://www.plowwow.com/blog/${slug}</loc>`)).toBe(1);
    expect(once).toContain("/langley</loc>");
    expect(once).not.toContain("future-post");
    expect(once).not.toContain("old-root-page");
    expect(mergeLiveFile(name, once, posts, ["old-root-page"], now)).toBe(once);
  });
  it("moves the index date forward only", () => {
    const index = (day: string) => `<loc>https://www.plowwow.com/sitemap-blog.xml</loc>\n<lastmod>${day}</lastmod>`;
    expect(mergeLiveFile("sitemap.xml", index("2026-12-28"), posts, [], now)).toContain("2026-12-29");
    expect(mergeLiveFile("sitemap.xml", index("2026-12-31"), posts, [], now)).toContain("2026-12-31");
  });
  it("puts a new post first in the feed and escapes it", () => {
    const feed = "<channel>\n<lastBuildDate>x</lastBuildDate>\n    <item>\n      <link>https://www.plowwow.com/a</link>\n    </item>\n</channel>";
    const out = mergeLiveFile("rss.xml", feed, posts.slice(0, 2), [], now);
    expect(out.indexOf(slug)).toBeLessThan(out.indexOf("plowwow.com/a<"));
    expect(out).toContain("Ice &amp; snow");
    expect(mergeLiveFile("rss.xml", out, posts.slice(0, 2), [], now)).toBe(out);
  });
});
