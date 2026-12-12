import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { validPostSlug } from "../../src/lib/public-posts";

export function publicBlogRuntimeSlug(url: string, root = process.cwd()): string | null {
  const parsed = new URL(url);
  const slug = /^\/blog\/([^/]+)$/.exec(parsed.pathname)?.[1];
  if (parsed.origin !== "https://www.plowwow.com" || parsed.search || parsed.hash
    || !slug || !validPostSlug(slug) || ["tag", "neighborhoods"].includes(slug)
    || existsSync(resolve(root, "src/content/legacy/blog", `${slug}.md`))) return null;
  return slug;
}

/** Route coverage only. The build HTML resolver separately verifies that a
 * published article exists and validates its real SSR output before deployment.
 */
export function isConfiguredPublicBlogRoute(url: string, root = process.cwd()): boolean {
  if (!publicBlogRuntimeSlug(url, root)) return false;
  const configFile = resolve(root, "vercel.json");
  if (!existsSync(configFile) || !existsSync(resolve(root, "api/public-blog.ts"))) return false;
  const config = JSON.parse(readFileSync(configFile, "utf8"));
  return config.rewrites?.some((rule: { source: string; destination: string }) =>
    rule.source === "/blog/:slug((?!neighborhoods$|tag$)[a-z0-9-]+)"
    && rule.destination === "/api/public-blog?blogPostSlug=:slug") ?? false;
}
