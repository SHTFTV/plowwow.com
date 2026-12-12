import assert from "node:assert/strict";
import { test } from "node:test";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const sourceRoot = fileURLToPath(new URL("../", import.meta.url));
const base = "https://www.plowwow.com";
const runtimeSlug = "offline-public-article";
const legacySlug = "old-legacy-post";

function fixture(t) {
  const root = mkdtempSync(resolve(tmpdir(), "plowwow-redirect-validation-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const dir of ["dist", "api", "src/content/legacy/blog"]) {
    mkdirSync(resolve(root, dir), { recursive: true });
  }
  cpSync(resolve(sourceRoot, "vercel.json"), resolve(root, "vercel.json"));
  cpSync(resolve(sourceRoot, "api/public-blog.ts"), resolve(root, "api/public-blog.ts"));
  writeFileSync(resolve(root, `src/content/legacy/blog/${legacySlug}.md`), "Legacy fixture");
  writeFileSync(resolve(root, "netlify.toml"), `
[[redirects]]
  from = "/blog/neighborhoods"
  to = "/blog/neighborhoods/"
  status = 301
[[redirects]]
  from = "/blog/:slug"
  to = "/:slug/"
  status = 301
[[redirects]]
  from = "/legacy-static"
  to = "/static-target/"
  status = 301
`);
  writeFileSync(resolve(root, "dist/sitemap.xml"), `<sitemapindex><sitemap><loc>${base}/sitemap-blog.xml</loc></sitemap></sitemapindex>`);
  const paths = [`/blog/${runtimeSlug}`, "/blog/neighborhoods", `/blog/${legacySlug}`];
  writeFileSync(resolve(root, "dist/sitemap-blog.xml"), `<urlset>${paths.map((path) => `<url><loc>${base}${path}</loc></url>`).join("")}</urlset>`);
  for (const path of [`/${legacySlug}`, "/blog/neighborhoods", "/static-target"]) {
    mkdirSync(resolve(root, "dist", path.slice(1)), { recursive: true });
    writeFileSync(resolve(root, "dist", path.slice(1), "index.html"), `<!doctype html><html lang="en-CA"><head>
      <title>Fixture ${path}</title><link rel="canonical" href="${base}${path}">
      ${["en-CA", "en", "x-default"].map((locale) => `<link rel="alternate" hreflang="${locale}" href="${base}${path}">`).join("")}
      </head><body><main>Fixture</main></body></html>`);
  }
  const run = () => {
    const result = spawnSync(process.execPath,
      [...process.execArgv, resolve(sourceRoot, "scripts/verify-redirects.ts")],
      { cwd: root, encoding: "utf8", env: { ...process.env, CRAWL_URL: "" }, timeout: 20_000 });
    const report = JSON.parse(readFileSync(resolve(root, "seo-report/redirects.json"), "utf8"));
    return { result, checks: report.checks };
  };
  return { root, run };
}

test("canonical runtime articles do not become legacy redirect samples, while real aliases remain checked", (t) => {
  const { root, run } = fixture(t);
  let { result, checks } = run();
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  assert.ok(checks.some((check) => check.source === `/blog/${legacySlug}` && check.status === "ok"));
  assert.ok(checks.some((check) => check.source === "/legacy-static" && check.status === "ok"));
  assert.ok(checks.every((check) => check.source !== `/blog/${runtimeSlug}`));

  rmSync(resolve(root, `dist/${legacySlug}/index.html`));
  ({ result, checks } = run());
  assert.notEqual(result.status, 0);
  assert.ok(checks.some((check) => check.source === `/blog/${legacySlug}` && check.status === "fail" && /no prerendered page/.test(check.reason)));

  rmSync(resolve(root, "dist/static-target/index.html"));
  ({ result, checks } = run());
  assert.notEqual(result.status, 0);
  assert.ok(checks.some((check) => check.source === "/legacy-static" && check.status === "fail" && /no prerendered page/.test(check.reason)));
});

test("runtime sampling exclusion requires both the exact rewrite and API entrypoint", (t) => {
  const { root, run } = fixture(t);
  const config = readFileSync(resolve(root, "vercel.json"), "utf8");
  writeFileSync(resolve(root, "vercel.json"), JSON.stringify({ rewrites: [] }));
  let { result, checks } = run();
  assert.notEqual(result.status, 0);
  assert.ok(checks.some((check) => check.source === `/blog/${runtimeSlug}` && check.status === "fail"));

  writeFileSync(resolve(root, "vercel.json"), config);
  rmSync(resolve(root, "api/public-blog.ts"));
  ({ result, checks } = run());
  assert.notEqual(result.status, 0);
  assert.ok(checks.some((check) => check.source === `/blog/${runtimeSlug}` && check.status === "fail"));
});
