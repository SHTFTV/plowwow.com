// Saves a copy of every published post into the site at build time. If the
// posts database is unreachable later, the blog serves this copy.
//
// Content must never disappear because the database did. So the copy starts
// from the one committed in GitHub plus the one carried by the current live
// site, and an unreachable, empty or suddenly much smaller database can only
// add to it, never shrink it.
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const out = "src/data/db-posts-snapshot.json";
const endpoint = "https://ppdnkogmsfwhhknayolb.supabase.co/rest/v1/posts";
const liveCopy = "https://www.plowwow.com/posts-backup.json";
const fields = "title,slug,excerpt,body_md,faq,sources,image_url,image_alt,meta_description,published_at";

export const usable = (posts) => (Array.isArray(posts) ? posts : []).filter((p) =>
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p?.slug ?? "") && Number.isFinite(Date.parse(p.published_at)) && (p.body_md ?? "").trim().length >= 200);

/** Later sources win for the same post. A healthy database is authoritative. */
export function mergeCopies(committed, live, database) {
  const saved = new Map([...usable(committed), ...usable(live)].map((p) => [p.slug, p]));
  const fresh = usable(database);
  const healthy = fresh.length > 0 && fresh.length >= saved.size * 0.9;
  const kept = healthy ? new Map() : saved;
  for (const post of fresh) kept.set(post.slug, post);
  return [...kept.values()].sort((a, b) =>
    Date.parse(b.published_at) - Date.parse(a.published_at) || a.slug.localeCompare(b.slug));
}

async function readDatabase() {
  const source = await readFile("src/lib/public-posts.ts", "utf8");
  const anonKey = source.match(/const anonKey = "([^"]+)"/)?.[1];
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
    posts.push(...page);
    if (page.length < 100) break;
  }
  return posts;
}

async function readLiveCopy() {
  const res = await fetch(liveCopy, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`live copy returned ${res.status}`);
  return res.json();
}

const attempt = (label, read) => read().catch((error) => {
  console.warn(`${label} unavailable (${error.message})`);
  return [];
});

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const committed = JSON.parse(await readFile(out, "utf8"));
  const [live, database] = await Promise.all([
    attempt("Live copy", readLiveCopy), attempt("Posts database", readDatabase)]);
  const posts = mergeCopies(committed, live, database);
  if (!posts.length) throw new Error("No saved posts: refusing to publish a site with its posts missing");
  await writeFile(out, JSON.stringify(posts, null, 1) + "\n");
  console.log(`Saved ${posts.length} posts (GitHub ${committed.length}, live ${live.length}, database ${database.length})`);
}
