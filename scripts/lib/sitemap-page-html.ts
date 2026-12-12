import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fetchPublicPosts } from "../../src/lib/public-posts";
import { renderPublicPostHtml } from "../public-blog-handler";
import { isConfiguredPublicBlogRoute, publicBlogRuntimeSlug } from "./public-blog-runtime-route";

/** Read deployed static HTML, or render an explicitly configured runtime article.
 * Missing ordinary pages remain missing; runtime routes are never blanket skips.
 */
export function createSitemapHtmlReader(root = process.cwd()) {
  const dist = resolve(root, "dist");
  const rendered = new Map<string, Promise<string>>();

  return async function readSitemapHtml(url: string): Promise<string | null> {
    const parsed = new URL(url);
    const path = parsed.pathname.replace(/\/+$/, "") || "/";
    const file = path === "/"
      ? resolve(dist, "index.html")
      : resolve(dist, path.slice(1), "index.html");
    if (existsSync(file)) return readFileSync(file, "utf8");

    const slug = publicBlogRuntimeSlug(url, root);
    if (!slug) return null;

    if (!rendered.has(url)) rendered.set(url, (async () => {
      if (!isConfiguredPublicBlogRoute(url, root)) {
        throw new Error(`${url}: missing the configured public-blog runtime rewrite or API entrypoint`);
      }

      const shell = readFileSync(resolve(dist, "blog/index.html"), "utf8");
      if (!/<main\b[^>]*>[\s\S]*?<\/main>/.test(shell)) {
        throw new Error(`${url}: public-blog shell has no article insertion point`);
      }
      const [post] = await fetchPublicPosts(slug, AbortSignal.timeout(8000));
      const publishedAt = post && Date.parse(post.published_at);
      if (!post || post.slug !== slug || !Number.isFinite(publishedAt)
        || publishedAt! > Date.now() || !post.body_md?.trim()) {
        throw new Error(`${url}: no published article with body content is available from the public registry`);
      }
      return renderPublicPostHtml(shell, post);
    })());
    return rendered.get(url)!;
  };
}
