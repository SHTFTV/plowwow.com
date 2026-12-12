import assert from "node:assert/strict";
import { test } from "node:test";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { createSitemapHtmlReader } from "./lib/sitemap-page-html.ts";
import { isConfiguredPublicBlogRoute } from "./lib/public-blog-runtime-route.ts";

const sourceRoot = fileURLToPath(new URL("../", import.meta.url));
const base = "https://www.plowwow.com";
const slug = "offline-public-article";
const articleUrl = `${base}/blog/${slug}`;
const post = {
  slug, title: "Offline public article", excerpt: "A unique article description.",
  meta_description: "A unique article description.", body_md: "## Article content\n\nThis is the rendered article body.",
  image_url: `${base}/og-default.jpg`, image_alt: "Fixture", faq: [], sources: [],
  published_at: "2020-01-01T12:00:00Z",
};
const html = (title, path, lang = "en-CA", alternates = true) => `<!doctype html><html lang="${lang}"><head>
  <title>${title}</title><meta name="description" content="${title} description">
  <link rel="canonical" href="${base}${path}">
  ${alternates ? ["en-CA", "en", "x-default"].map((locale) => `<link rel="alternate" hreflang="${locale}" href="${base}${path}">`).join("") : ""}
  </head><body><main><h1>${title}</h1></main></body></html>`;

function fixture(t) {
  const root = mkdtempSync(resolve(tmpdir(), "plowwow-runtime-validation-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const dir of ["dist/blog", "api", "src/content/legacy/blog"]) mkdirSync(resolve(root, dir), { recursive: true });
  cpSync(resolve(sourceRoot, "vercel.json"), resolve(root, "vercel.json"));
  cpSync(resolve(sourceRoot, "api/public-blog.ts"), resolve(root, "api/public-blog.ts"));
  writeFileSync(resolve(root, "src/content/legacy/blog/old-legacy-post.md"), "Legacy fixture");
  writeFileSync(resolve(root, "dist/index.html"), html("Home", "/"));
  writeFileSync(resolve(root, "dist/blog/index.html"), html("Blog", "/blog"));
  writeFileSync(resolve(root, "dist/sitemap.xml"), `<sitemapindex><sitemap><loc>${base}/sitemap-blog.xml</loc></sitemap></sitemapindex>`);
  writeFileSync(resolve(root, "dist/sitemap-blog.xml"), `<urlset><url><loc>${base}/</loc></url><url><loc>${articleUrl}</loc></url></urlset>`);
  for (const file of ["blog-index.json", "asset-manifest.json", "robots.txt"]) writeFileSync(resolve(root, "dist", file), "{}");
  const hook = resolve(root, "offline-fetch.mjs");
  writeFileSync(hook, `globalThis.fetch = async (input) => {
    const url = new URL(String(input));
    if (url.hostname !== "ppdnkogmsfwhhknayolb.supabase.co" || url.pathname !== "/rest/v1/posts") throw new Error("Unexpected offline request: " + url);
    return new Response(JSON.stringify(url.searchParams.get("slug") === "eq.${slug}" ? [${JSON.stringify(post)}] : []), { headers: { "Content-Type": "application/json" } });
  };`);
  const run = (script) => spawnSync(process.execPath,
    [...process.execArgv, "--import", hook, resolve(sourceRoot, "scripts", script)],
    { cwd: root, encoding: "utf8", env: process.env, timeout: 20_000 });
  return { root, run };
}

test("runtime sitemap pages use the live renderer and ordinary missing pages stay missing", async (t) => {
  const { root } = fixture(t);
  const oldFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = oldFetch; });
  let requests = 0;
  globalThis.fetch = async (input) => {
    const url = new URL(String(input));
    requests += 1;
    return new Response(JSON.stringify(url.searchParams.get("slug") === `eq.${slug}` ? [post] : []));
  };
  const read = createSitemapHtmlReader(root);
  assert.equal(isConfiguredPublicBlogRoute(articleUrl, root), true);
  const rendered = await read(articleUrl);
  assert.match(rendered, /<h1[^>]*>Offline public article<\/h1>/);
  assert.match(rendered, /This is the rendered article body/);
  assert.ok(rendered.includes(`<link rel="canonical" href="${articleUrl}">`));
  assert.ok(rendered.includes('id="public-post-data"'));
  assert.equal(await read(articleUrl), rendered);
  assert.equal(requests, 1, "repeated sitemap entries should share one registry lookup");
  assert.equal(existsSync(resolve(root, "dist/blog", slug, "index.html")), false, "validation must not publish a stale static article");
  assert.match(await read(`${base}/`), /<title>Home<\/title>/);
  for (const path of ["/missing-static-page", "/blog/old-legacy-post", "/blog/tag", "/blog/neighborhoods", "/blog/invalid_slug"]) {
    assert.equal(isConfiguredPublicBlogRoute(base + path, root), false, path);
    assert.equal(await read(base + path), null, path);
  }
  await assert.rejects(read(`${base}/blog/unknown-public-post`), /no published article/);
});

test("runtime validation fails closed without its rewrite, publication, content, or registry", async (t) => {
  const { root } = fixture(t);
  const config = readFileSync(resolve(root, "vercel.json"), "utf8");
  writeFileSync(resolve(root, "vercel.json"), JSON.stringify({ rewrites: [] }));
  assert.equal(isConfiguredPublicBlogRoute(articleUrl, root), false);
  await assert.rejects(createSitemapHtmlReader(root)(articleUrl), /missing the configured public-blog runtime rewrite/);
  writeFileSync(resolve(root, "vercel.json"), config);
  const oldFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = oldFetch; });
  for (const invalid of [{ ...post, published_at: "2999-01-01" }, { ...post, body_md: " " }]) {
    globalThis.fetch = async () => new Response(JSON.stringify([invalid]));
    await assert.rejects(createSitemapHtmlReader(root)(articleUrl), /no published article/);
  }
  globalThis.fetch = async () => { throw new Error("offline registry unavailable"); };
  await assert.rejects(createSitemapHtmlReader(root)(articleUrl), /offline registry unavailable/);
});

test("both build gates validate real runtime SSR and still reject broken metadata or static routes", (t) => {
  const { root, run } = fixture(t);
  for (const script of ["build-validate.ts", "html-lang-validate.ts"]) {
    const result = run(script);
    assert.equal(result.status, 0, `${script}: ${result.stdout}\n${result.stderr}`);
  }
  const smoke = JSON.parse(readFileSync(resolve(root, "seo-report/build-smoke.json"), "utf8"));
  assert.ok(smoke.routes.some((route) => route.url === articleUrl && route.title === `${post.title} | PlowWow`));

  writeFileSync(resolve(root, "dist/blog/index.html"), html("Blog", "/blog", "en-CA", false));
  let result = run("build-validate.ts");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Missing hreflang/);

  writeFileSync(resolve(root, "dist/blog/index.html"), html("Blog", "/blog", "fr-CA"));
  result = run("html-lang-validate.ts");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /expected "en-CA"/);

  writeFileSync(resolve(root, "dist/blog/index.html"), html("Blog", "/blog"));
  writeFileSync(resolve(root, "dist/sitemap-blog.xml"), `<urlset><url><loc>${articleUrl}</loc></url><url><loc>${base}/missing-static-page</loc></url></urlset>`);
  result = run("build-validate.ts");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /missing-static-page/);
  assert.match(result.stderr, /Sitemap URLs missing/);
});
