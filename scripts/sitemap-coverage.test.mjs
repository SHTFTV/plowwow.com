import assert from "node:assert/strict";
import { test } from "node:test";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { collectPublicBlogSitemapRoutes } from "./lib/public-blog-sitemap.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const base = "https://www.plowwow.com";
const slugs = JSON.parse(readFileSync(new URL("./fixtures/public-blog-sitemap-slugs.json", import.meta.url), "utf8"));
const legacySlugs = new Set(readdirSync(resolve(root, "src/content/legacy/blog"))
  .filter((file) => file.endsWith(".md")).map((file) => file.slice(0, -3)));
const knownAlias = "snow-blower-or-shovel-lower-mainland";
const expectedUrls = slugs.filter((slug) => slug !== knownAlias).map((slug) => `${base}/blog/${slug}`);
const post = (slug) => ({
  slug, title: slug, excerpt: "Offline sitemap fixture", image_url: `${base}/og-default.jpg`,
  image_alt: "Fixture", published_at: "2020-01-01T12:00:00Z",
});
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

test("discovers the 21 public articles while preserving the known legacy canonical", () => {
  const routes = collectPublicBlogSitemapRoutes(slugs.map(post), legacySlugs);
  assert.equal(routes.length, 21);
  assert.deepEqual(new Set(routes.map((route) => base + route.path)), new Set(expectedUrls));
  assert.ok(!routes.some((route) => route.path === `/blog/${knownAlias}`));
});

test("does not list duplicate, invalid, or reserved public blog paths", () => {
  const routes = collectPublicBlogSitemapRoutes([
    post(slugs[0]), post(slugs[0]), post("../admin"), post("tag"), post("neighborhoods"),
  ], legacySlugs);
  assert.deepEqual(routes.map((route) => route.path), [`/blog/${slugs[0]}`]);
});

test("does not advertise undated or scheduled posts before publication", () => {
  const routes = collectPublicBlogSitemapRoutes([
    post(slugs[0]),
    { ...post("undated-post"), published_at: null },
    { ...post("invalid-date-post"), published_at: "not-a-date" },
    { ...post("scheduled-post"), published_at: "2999-01-01T00:00:00Z" },
  ], legacySlugs);
  assert.deepEqual(routes.map((route) => route.path), [`/blog/${slugs[0]}`]);
});

test("offline generator keeps existing discovery URLs and adds public blog articles", async () => {
  const temp = mkdtempSync(join(tmpdir(), "plowwow-sitemap-"));
  const previousCwd = process.cwd();
  const previousFetch = globalThis.fetch;
  const original = new Map(readdirSync(resolve(root, "public"))
    .filter((file) => /^sitemap.*\.xml$/.test(file))
    .map((file) => [file, readFileSync(resolve(root, "public", file), "utf8")]));
  const generator = pathToFileURL(resolve(root, "scripts/generate-sitemap.ts")).href;
  try {
    mkdirSync(resolve(temp, "public"), { recursive: true });
    cpSync(resolve(root, "src/content/legacy"), resolve(temp, "src/content/legacy"), { recursive: true });
    if (original.has("sitemap-images.xml")) {
      cpSync(resolve(root, "public/sitemap-images.xml"), resolve(temp, "public/sitemap-images.xml"));
    }
    process.chdir(temp);

    // No production HTTP requests are made, including the error case.
    globalThis.fetch = async () => { throw new Error("offline registry unavailable"); };
    await assert.rejects(import(`${generator}?unavailable`), /offline registry unavailable/);
    assert.ok(!existsSync(resolve(temp, "public/sitemap-blog.xml")), "failed registry must not emit partial sitemaps");
    assert.ok(!existsSync(resolve(temp, "public/sitemap-static.xml")));

    let requests = 0;
    globalThis.fetch = async (input) => {
      const url = new URL(String(input));
      assert.equal(url.hostname, "ppdnkogmsfwhhknayolb.supabase.co");
      assert.equal(url.pathname, "/rest/v1/posts");
      assert.equal(url.searchParams.get("site"), "eq.plowwow.com");
      requests += 1;
      return new Response(JSON.stringify(slugs.map(post)), { headers: { "Content-Type": "application/json" } });
    };
    await import(`${generator}?available`);
    assert.equal(requests, 1);

    const generated = (file) => locs(readFileSync(resolve(temp, "public", file), "utf8"));
    const blog = new Set(generated("sitemap-blog.xml"));
    for (const url of expectedUrls) assert.ok(blog.has(url), `missing public article: ${url}`);
    assert.ok(!blog.has(`${base}/blog/${knownAlias}`));
    assert.ok(blog.has(`${base}/${knownAlias}`), "existing root canonical must remain");
    assert.equal(generated("sitemap-static.xml").length, 12);
    assert.ok(!generated("sitemap-static.xml").includes(`${base}/shovelers`));

    for (const [file, xml] of original) {
      const after = new Set(generated(file));
      for (const url of locs(xml)) assert.ok(after.has(url), `removed existing URL in ${file}: ${url}`);
      if (file === "sitemap-neighborhoods.xml") {
        assert.ok([...after].every((url) => !url.startsWith(`${base}/blog/`)), "public posts must not change the legacy neighborhood bucket");
      } else if (file !== "sitemap-blog.xml") {
        assert.deepEqual(after, new Set(locs(xml)), `unrelated sitemap changed: ${file}`);
      }
    }
    console.log(`Verified ${expectedUrls.length} canonical public blog articles, all previous URLs, unchanged static routes, and no public posts in the neighborhood bucket.`);
  } finally {
    globalThis.fetch = previousFetch;
    process.chdir(previousCwd);
    rmSync(temp, { recursive: true, force: true });
  }
});

test("image sitemap references existing public blog images", () => {
  const xml = readFileSync(resolve(root, "public/sitemap-images.xml"), "utf8");
  const images = [...xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)];
  assert.ok(images.length > 0, "expected image sitemap entries");
  for (const [, url] of images) {
    const { origin, pathname } = new URL(url);
    if (origin === base && pathname.startsWith("/blog-images/")) {
      assert.ok(existsSync(join(root, "public", decodeURIComponent(pathname))), `Missing sitemap image: ${url}`);
    }
  }
});
