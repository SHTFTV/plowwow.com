import { describe, expect, it } from "vitest";
import reviewedPosts from "../data/reviewed-public-posts.json";
import { applyPublicPostImage, getPublicPostImagePresentation } from "./public-post-images";

const origin = "https://www.plowwow.com";
const upstream = "https://ppdnkogmsfwhhknayolb.supabase.co/storage/v1/object/public/post-images/plowwow.com/";
const fallbackUrl = `${origin}/blog-images/plowwow-winter-walkway.jpg`;
const targetSlug = "snow-shared-driveway-townhouse-lane";
const correctedUrl = `${origin}/blog-images/snow-shared-driveway-townhouse-lane-branded-wow-v2.jpg`;
const legacySlug = "sidewalk-snow-clearing-deadlines-fines-metro-vancouver-langley";
const legacyUrl = `${upstream}${legacySlug}.png`;

describe("public featured-image publication policy", () => {
  it.each([
    ["snow-removal-multi-day-storm-what-to-expect", "another pass"],
    ["what-is-anti-icing-brine-before-storm", "stripes of brine"],
    ["snow-removal-rental-landlord-tenant-bc", "two paths"],
    ["check-snow-removal-company-insurance-worksafebc", "insurance and WorkSafeBC"],
    ["why-driveways-turn-to-black-ice-overnight", "thin glaze of ice"],
    ["clear-snow-gas-meter-furnace-vents-safely", "gas meter and wall vent"],
  ])("shows the entire illustrated scene and a caption for %s", (slug, description) => {
    const post = applyPublicPostImage({ slug, image_url: `${upstream}${slug}.png` });
    expect(post.image_url).toBe(`${origin}/blog-images/${slug}-branded-wow.jpg`);
    expect(getPublicPostImagePresentation(post)).toMatchObject({
      fit: "contain",
      status: "reviewed",
      caption: expect.stringContaining(description),
    });
  });

  it("uses the owner-approved townhouse image without changing article data", () => {
    const post = Object.freeze({
      slug: targetSlug,
      image_url: `${upstream}${targetSlug}.png`,
      image_alt: "Previous upstream alt text",
      title: "Shared townhouse driveways",
      body_md: "Keep this article unchanged.",
      published_at: "2026-12-08T14:00:00+00:00",
      faq: [{ q: "Who clears the lane?", a: "Check the agreed scope." }],
    });
    const actual = applyPublicPostImage(post);
    expect(actual).toEqual({
      ...post,
      image_url: correctedUrl,
      image_alt: "Original AI illustration of Wow with PlowWow.com lettering on his orange safety vest in a snowy shared townhouse driveway.",
    });
    expect(post.image_url).toBe(`${upstream}${targetSlug}.png`);
    expect(getPublicPostImagePresentation(actual)).toEqual({
      width: 1536, height: 1024, fit: "contain",
      caption: "Original AI illustration by PlowWow", status: "reviewed",
    });
  });

  it.each([
    ["prepare-driveway-before-first-snow", "prepare-driveway-before-first-snow-branded-wow-v2.jpg"],
    ["when-should-businesses-book-snow-clearing", "when-should-businesses-book-snow-clearing.jpg"],
    ["what-is-trigger-depth-snow-removal-contract", "what-is-trigger-depth-snow-removal-contract.jpg"],
    ["keep-steps-ramps-ice-free-seniors", "keep-steps-ramps-ice-free-seniors.jpg"],
  ])("preserves the existing correction for %s", (slug, file) => {
    const actual = applyPublicPostImage({ slug, image_url: `${upstream}${slug}.png`, image_alt: null });
    expect(actual.image_url).toBe(`${origin}/blog-images/${file}`);
    expect(getPublicPostImagePresentation(actual).status).toBe("reviewed");
  });

  it("keeps the reviewed article returned before an upstream request intact", () => {
    const reviewed = reviewedPosts.find((post) => post.slug === "how-to-shovel-snow-safely-back-heart");
    expect(reviewed).toBeDefined();
    const actual = applyPublicPostImage(reviewed!);
    expect(actual).toEqual(reviewed);
    expect(actual.image_url).toBe(`${origin}/blog-images/how-to-shovel-snow-safely-back-heart-v2.jpg`);
    expect(getPublicPostImagePresentation(actual)).toEqual({
      width: 1600, height: 900, fit: "contain", caption: null, status: "reviewed",
    });
  });

  it("preserves only an exact existing slug and image URL pair", () => {
    const post = { slug: legacySlug, image_url: legacyUrl, image_alt: "Keep this existing description", published_at: "2026-11-21T12:52:21.276132+00:00" };
    expect(applyPublicPostImage(post)).toEqual(post);
    expect(getPublicPostImagePresentation(post)).toEqual({
      width: 1536, height: 1024, fit: "cover", caption: null, status: "legacy",
    });

    const changed = applyPublicPostImage({ ...post, image_url: `${legacyUrl}?revision=2` });
    expect(changed.image_url).toBe(fallbackUrl);
    expect(changed.image_alt).not.toBe(post.image_alt);
    expect(getPublicPostImagePresentation(changed).status).toBe("fallback");
  });

  it.each(["2026-12-10T14:00:00Z", "2000-01-01T00:00:00Z", "not-a-date"])(
    "does not grant image approval based on publication date %s", (published_at) => {
      const post = { slug: "a-new-unreviewed-daily-post", image_url: `${upstream}new.png`, image_alt: "Unreviewed scene", published_at };
      const actual = applyPublicPostImage(post);
      expect(actual.image_url).toBe(fallbackUrl);
      expect(actual.published_at).toBe(published_at);
      expect(getPublicPostImagePresentation(actual)).toEqual({
        width: 1600, height: 900, fit: "contain",
        caption: expect.stringContaining("Original AI illustration by PlowWow"), status: "fallback",
      });
    },
  );

  it("does not let a new slug reuse a grandfathered image URL as approval", () => {
    const actual = applyPublicPostImage({ slug: "a-new-slug", image_url: legacyUrl, image_alt: null });
    expect(actual.image_url).toBe(fallbackUrl);
    expect(actual.image_alt).toContain("PlowWow.com vest");
  });

  it.each(["constructor", "__proto__", "toString"])("does not treat %s as a manifest entry", (slug) => {
    expect(applyPublicPostImage({ slug, image_url: legacyUrl }).image_url).toBe(fallbackUrl);
  });

  it("keeps full-article and summary image selection consistent and repeatable", () => {
    const summary = { slug: targetSlug, image_url: `${upstream}${targetSlug}.png`, image_alt: null };
    const detail = { ...summary, body_md: "Article body", faq: [], title: "Article" };
    const summaryResult = applyPublicPostImage(summary);
    const detailResult = applyPublicPostImage(detail);
    expect(detailResult.image_url).toBe(summaryResult.image_url);
    expect(detailResult.image_alt).toBe(summaryResult.image_alt);
    expect(getPublicPostImagePresentation(detailResult)).toEqual(getPublicPostImagePresentation(summaryResult));
    expect(applyPublicPostImage(detailResult)).toEqual(detailResult);
    const fallback = applyPublicPostImage({ slug: "tomorrows-article", image_url: `${upstream}tomorrow.png` });
    expect(applyPublicPostImage(fallback)).toEqual(fallback);
  });
});
