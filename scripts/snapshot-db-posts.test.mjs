import test from "node:test";
import assert from "node:assert/strict";
import { mergeCopies } from "./snapshot-db-posts.mjs";
const post = (n, extra = "") => ({ slug: `post-${n}`, published_at: `2026-12-${String(n).padStart(2, "0")}T00:00:00Z`, body_md: "x".repeat(300) + extra });
const saved = Array.from({ length: 20 }, (_, i) => post(i + 1));
test("a database outage keeps every saved post", () => assert.equal(mergeCopies(saved, [], []).length, 20));
test("the live site adds posts newer than GitHub's copy", () => assert.equal(mergeCopies(saved, [post(21)], []).length, 21));
test("a mostly wiped database cannot shrink the copy", () => assert.equal(mergeCopies(saved, [], [post(1, "new")]).length, 20));
test("a healthy database updates posts and honours a removal", () => {
  const merged = mergeCopies(saved, [], [...saved.slice(1), post(21)]);
  assert.equal(merged.length, 20); assert.ok(!merged.some((p) => p.slug === "post-1"));
});
