// Saves a copy of every published post at build time. If the posts database
// is unreachable later, the blog serves this copy instead of an error page.
// If the database can't be reached during the build, the last copy is kept.
import { readFile, writeFile } from "node:fs/promises";

const out = "src/data/db-posts-snapshot.json";
const endpoint = "https://ppdnkogmsfwhhknayolb.supabase.co/rest/v1/posts";
const source = await readFile("src/lib/public-posts.ts", "utf8");
const anonKey = source.match(/const anonKey = "([^"]+)"/)?.[1];
const fields = "title,slug,excerpt,body_md,faq,sources,image_url,image_alt,meta_description,published_at";

try {
  if (!anonKey) throw new Error("public key not found");
  const posts = [];
  for (let offset = 0; offset < 5000; offset += 100) {
    const url = new URL(endpoint);
    url.searchParams.set("site", "eq.plowwow.com");
    url.searchParams.set("select", fields);
    url.searchParams.set("order", "published_at.desc,slug.asc");
    url.searchParams.set("offset", String(offset));
    url.searchParams.set("limit", "100");
    const res = await fetch(url, { headers: { apikey: anonKey }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`posts API returned ${res.status}`);
    const page = await res.json();
    posts.push(...page.filter((p) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug) && (p.body_md ?? "").trim().length >= 200));
    if (page.length < 100) break;
  }
  if (!posts.length) throw new Error("no posts returned");
  await writeFile(out, JSON.stringify(posts, null, 1) + "\n");
  console.log(`Saved ${posts.length} posts to ${out}`);
} catch (error) {
  console.warn(`Kept the previous post copy (${error.message})`);
}
