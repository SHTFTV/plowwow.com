// These authored images were visually reviewed with exactly one Wow mascot.
// Builds must preserve their bytes: compositing onto a finished hero adds a
// second mascot. Update a hash only after reviewing an intentional replacement.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import publicPostImages from "../src/data/public-post-images.json";
const reviewed = JSON.parse(readFileSync("scripts/reviewed-blog-images.json", "utf8")) as Record<string, string>;
for (const [slug, expected] of Object.entries(reviewed)) {
  const actual = createHash("sha256").update(readFileSync(`public/blog-images/${slug}.jpg`)).digest("hex");
  if (actual !== expected) throw new Error(`Reviewed hero changed: ${slug}. Inspect it for duplicate mascots before accepting it.`);
}
console.log(`✓ ${Object.keys(reviewed).length} reviewed single-mascot heroes preserved`);

// Daily database-backed posts are not in the static blog index. Their shared
// renderer must use the exact approved files, including its branded fallback.
const dynamicImages = [publicPostImages.fallback, ...Object.values(publicPostImages.reviewed)];
for (const image of dynamicImages) {
  const url = new URL(image.url);
  if (url.origin !== "https://www.plowwow.com" || image.file !== `public${url.pathname}`) {
    throw new Error(`Reviewed public-post image must use its local asset: ${image.url}`);
  }
  const actual = createHash("sha256").update(readFileSync(image.file)).digest("hex");
  if (actual !== image.sha256) {
    throw new Error(`Reviewed public-post artwork changed: ${image.file}. Inspect Wow's PlowWow.com vest lettering before approving replacement bytes.`);
  }
}
console.log(`✓ ${dynamicImages.length} dynamic-blog approved images and branded fallback preserved`);
