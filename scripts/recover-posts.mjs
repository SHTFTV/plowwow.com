// Run from the repository root with Node 22+. Only previously public URLs are eligible.
// Review the resulting JSON diff before committing. Failures never remove an article.
import { readFile, writeFile, rename } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

export const targets = [
  "how-much-snow-can-a-roof-hold-lower-mainland",
  "snow-removal-multi-day-storm-what-to-expect",
  "holiday-travel-snow-home-ready-before-you-leave",
  "garbage-recycling-pickup-during-snow",
  "document-snow-clearing-protect-from-slip-claims",
  "snow-removal-rental-landlord-tenant-bc",
  "check-snow-removal-company-insurance-worksafebc",
  "why-driveways-turn-to-black-ice-overnight",
  "clear-snow-gas-meter-furnace-vents-safely",
  "salted-snowbanks-lawn-garden-damage",
  "snow-shared-driveway-townhouse-lane",
  "can-you-push-snow-onto-street-metro-vancouver",
  "prepare-driveway-before-first-snow",
  "when-should-businesses-book-snow-clearing",
  "is-pet-safe-ice-melt-worth-it",
  "what-is-trigger-depth-snow-removal-contract",
  "keep-steps-ramps-ice-free-seniors",
  "city-plow-buried-driveway-what-to-do",
  "how-strata-councils-choose-snow-removal-contractor",
  "who-is-liable-slip-icy-sidewalk-bc",
  "protect-new-concrete-pavers-from-deicer-damage",
  "salt-sand-or-brine-driveways-lower-mainland",
  "what-to-include-in-snow-removal-contract",
  "seasonal-vs-per-visit-snow-clearing-lower-mainland",
  "residential-snow-removal-cost-langley-surrey",
  "sidewalk-snow-clearing-deadlines-fines-metro-vancouver-langley"
]
const file = 'src/data/reviewed-public-posts.json'
const article = slug => 'https://www.plowwow.com/blog/' + slug
const value = x => typeof x === 'string' && x.trim().length > 0
const optional = x => x == null || typeof x === 'string'
function entries(rows, a, b) {
  if (rows == null) return null
  if (!Array.isArray(rows) || rows.some(x => !value(x[a]) || !value(x[b]))) throw Error('invalid ' + a)
  return rows.map(x => ({ [a]: x[a], [b]: x[b] }))
}
export function extract(html, slug) {
  if (!html.includes('<link rel="canonical" href="' + article(slug) + '">')) throw Error('wrong canonical')
  const data = html.match(/<script type="application\/json" id="public-post-data">([^<]+)<\/script>/)
  if (!data) throw Error('missing public data')
  const { post: p } = JSON.parse(data[1])
  if (p?.local_guide) throw Error("Local guide is live but original is unavailable")
  if (!p || p.slug !== slug || !value(p.title) || !value(p.body_md) || p.body_md.trim().length < 200 ||
      !value(p.published_at) || !(Date.parse(p.published_at) <= Date.now()) ||
      ![p.excerpt,p.image_alt,p.meta_description,p.image_url].every(optional)) throw Error('invalid article')
  return { title:p.title, slug, excerpt:p.excerpt ?? null, body_md:p.body_md,
    faq:entries(p.faq,'q','a'), sources:entries(p.sources,'title','url'),
    image_url:p.image_url ?? '', image_alt:p.image_alt ?? null,
    meta_description:p.meta_description ?? null, published_at:p.published_at }
}
export async function recover(posts, request = fetch) {
  const pending = targets.filter(s => !posts.some(p => p.slug === s))
  const recovered = []
  for (const slug of pending) {
    try {
      const res = await request(article(slug), { redirect:'error', signal:AbortSignal.timeout(15000) })
      if (res.status !== 200) throw Error('HTTP ' + res.status)
      recovered.push(extract(await res.text(), slug))
    } catch (error) {
      console.warn(slug, error.message)
    }
  }
  return { recovered, remaining:pending.length - recovered.length }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const before = await readFile(file, 'utf8')
  const posts = JSON.parse(before)
  const { recovered, remaining } = await recover(posts)
  if (recovered.length) {
    if (await readFile(file,'utf8') !== before) throw Error('Archive changed while fetching')
    await writeFile(file + '.tmp', JSON.stringify([...posts,...recovered],null,2) + '\n', { flag:'wx' })
    await rename(file + '.tmp', file)
  }
  console.log({ added:recovered.length, remaining })
  if (remaining) process.exitCode = 1
}
