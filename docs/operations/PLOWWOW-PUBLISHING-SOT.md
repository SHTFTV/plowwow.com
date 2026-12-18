# PlowWow source-led publishing

Recorded November 12, 2026 for the owner-authorized one-article curator handoff. Canonical repository SHTFTV/plowwow.com main; canonical public origin https://www.plowwow.com. Owning production project: plowwow-fluff-sparkle / prj_GI6hiDoZPZyc5uo9hYihi8dviyfq, team_kTW4N3LZceZMmT95CWJpgwhM. Baseline source: 6c4a231e63055e8958c1e40c996feaffa9d4478b.

## Writer and publication policy

The existing PlowWow owner chat performs this authorized manual write; the separate collector is metadata-only and is not a second writer. Inspect current main and use an expected-head lease. Preserve all existing workflows, unrelated holds, old articles and dates, policy/quote safeguards and the withdrawn darkness investigation. This handoff does not enable a new persistent publisher or broad repository writer.

Fresh owner rule: exclude explicitly sponsored and paid-promotional items. Inspect title, byline, article, labels/categories and structured data for sponsored, advertorial, paid promotion, partner content, presented-by/brought-to-you or equivalent disclosures. Do not publish an explicitly paid item merely because it is on an approved source. Hold that item with its exact reason, continue other eligible items/feeds in the same run and choose another nonsponsored source. Bound retries and prevent starvation. A missing source-media reuse grant is not permission to copy media; use an independently created, honestly labeled relevant illustration where appropriate.

Every new article requires source identity/date/fact review, prior-publication/source-URL dedupe and an original useful site-specific angle. No invented equipment tests, inspection results, customer projects, current weather, capability, availability, price or guarantee. Attribute source facts, distinguish PlowWow interpretation, and link the original. Preserve written-quote limits.

Apply canonical Wow + relevant equipment/subject + YELLOW PlowWow wordmark. Use src/assets/wow-mascot.png as identity input; one Wow, no replacement mascot. Final hero 1600×900 without upscaling. Label original AI illustration, never documentary footage. Review article, homepage/blog card and centered social crop on desktop/phone; keep whole artwork visible and badges outside it. Preserve the single shared skinny banner. Existing scoped SOTs remain authoritative for their articles.

### Mascot clothing branding check

Owner correction, December 6, 2026: the exact text **PlowWow.com must be clearly legible on Wow's own chest/vest**, both in the full final image and at the rendered blog-card size. A headline or logo elsewhere in the image does not satisfy this requirement. Do not publish a blank, obscured, misspelled or unreadable vest. Inspect the final image and the rendered article/card, then record the clothing-branding review with the approved image hash.

Before selecting the image to approve or correct, check the live `/blog` feed and the current dynamic `/blog/<slug>` article as well as `/blog-index.json`. The static index does not include every database-backed daily post. Confirm the actual current article and its image URL so a correction cannot be mistakenly applied to an older static article.

### Dynamic featured-image enforcement — December 8, 2026

The owner approved the corrected shared-townhouse-driveway artwork with the exact yellow **PlowWow** and white **.com** lettering on Wow's own vest. The approved asset is `public/blog-images/snow-shared-driveway-townhouse-lane-branded-wow-v2.jpg`; retain its approved 1536×1024 framing, complete mascot and scene. This specific owner-approved correction retains the original image ratio rather than forcing the general 1600×900 publication format.

The same live review confirmed the owner's report that yesterday's `can-you-push-snow-onto-street-metro-vancouver` illustration still had a blank vest. Its corrected version is `public/blog-images/can-you-push-snow-onto-street-metro-vancouver-branded-wow-v2.jpg`, also 1536×1024, with the exact chest lettering placed above the diagonal shovel. Preserve the existing scene and publication date; both corrections use this shared reviewed-image policy.

`src/data/public-post-images.json` is the shared dynamic featured-image manifest. `src/lib/public-post-images.ts` chooses the image for detail/feed data, client rendering, server rendering, homepage/blog cards and social metadata. Reviewed local replacements take precedence over upstream changes. Existing unreviewed articles are preserved only for the exact slug/image-URL pairs in the recorded public-feed snapshot; this grandfathering is not visual approval. A new slug or a changed unreviewed image URL receives the existing canonical branded Wow illustration until a relevant image passes review. Publication dates, including backdated dates, never grant image approval.

To approve a new dynamic featured image: inspect the final image and the actual article/card for readable `PlowWow.com` clothing branding; commit its versioned local asset plus its URL, accurate alt text, dimensions, caption and SHA-256 to the manifest. Keep the whole artwork visible in cards. `scripts/verify-reviewed-blog-images.ts` runs in the existing prebuild and rejects changed approved image bytes, including the fallback. It verifies the recorded files; it does not claim automated OCR or visual understanding.

This is enforcement at the website's featured-image delivery step. The upstream daily-image generator in the separate public-post project was not changed because its management API denied access. Do not claim that generator prompts or scheduling were repaired. Existing static articles, editorial content, publication dates and unrelated workflows retain their current policy.

## This SIMA item

Source: https://resources.sima.org/snow-and-ice-resource-center/asset-check-is-your-equipment-ready-for-winter . Publisher SIMA; byline Snow Business Magazine; metadata publication November 12, 2026, 16:00:45 UTC. Page title “Asset check! Is your equipment ready for winter?”; visible title “Last-minute asset check”. Full exact page reviewed; no explicit sponsored/paid-promotion marker observed. Source photo and article text not reused. Short attributed paraphrase plus independent property-manager continuity commentary; no source endorsement implied.

Source-URL/title dedupe found no existing copy. Related equipment-access and first-route-readiness articles reviewed; new angle is what the customer's scope, communication and priorities do when equipment becomes unavailable. New slug: snow-equipment-readiness-backup-plan-sima.

## Daily cover handling, December 18, 2026

The daily feed can publish before a story has a reviewed image. While it waits, show the complete 1600×900 `plowwow-winter-walkway.jpg` scene and its illustration credit on cards and articles. Never layer a mascot or winter banner behind a finished cover. A default cover means the story still needs artwork. Check the exact article slug in the live feed, create and review a scene for that story, then add it to the reviewed manifest with its SHA-256 and caption. Verify the card, article and social image URL after deployment. Keep the original publication time and daily schedule.

## Actual existing automation route and missing bridge

Working release route observed: owner prepares article Markdown in src/content/legacy/blog, hero in public/blog-images, reviewed hash and generated discovery metadata; a leased GitHub main commit triggers the existing Vercel Git deployment. The site build regenerates indexes/RSS/sitemaps and runs validators. Actual-domain browser/image/canonical/schema/feed checks finish the manual release. Preserve the existing GitHub build/CI/SEO/prerender workflows.

.github/workflows/verify-live-carousel.yml configures a scheduled 08:00 UTC verifier and manual dispatch. It checks content already in the repository; it does not research, write or publish a new article. Configured cron is not evidence of successful unattended continuity. scripts/publish-and-verify.ts is a legacy Lovable-oriented wait-and-verify helper; its own code states that it does not trigger publishing. Do not call either an automatic article publisher.

The central collector handoff is independent metadata discovery. Its push-triggered run and source index fetch do not prove scheduled feed-to-article publishing. Missing integration: a durable eligible-item queue bound to this sole PlowWow writer; sponsored-item exclusion, source/dedupe/originality checks; media creation/rights review; current per-site SOT revision/hash loading; idempotency and a sole-writer lease; scoped source commit/deployment/live verification receipts; isolated failures with bounded retries and independent alerts; and native scheduled end-to-end execution proof. These are identified gaps, not features enabled by this article.

Manual publication does not establish unattended automation, delivered lead emails, whole-site completion or search indexing. Keep indexing unknown until independently checked. Retain exact failed-item reasons until verified recovery.

Receipt: docs/operations/sima-equipment-publication.json; final live evidence retained in outputs/sima-equipment-publication-receipt.json in this owner task.
