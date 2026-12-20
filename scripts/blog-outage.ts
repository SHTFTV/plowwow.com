import type { ServerResponse } from "node:http";

// Only invoked after a failed registry request. A single URL means a close
// equivalent. Otherwise give useful context while preserving the retry signal.
const alternatives: Record<string, string[]> = {
  "how-much-snow-can-a-roof-hold-lower-mainland": [
    "/metro-vancouver-strata-winter-readiness-checklist",
    "Snow on a Lower Mainland roof",
    "For a question about a particular roof, ask the building manager for the structural drawings and the contact for the building’s engineer. Include the property address and where you noticed accumulation.",
    "Winter site planning"
  ],
  "snow-removal-multi-day-storm-what-to-expect": [
    "/second-storm-commercial-parking-lot-snow-storage-plan",
    "Snow service during a multi-day storm",
    "Ask dispatch which areas the crew will clear on the first visit, what triggers a return and where a second round of snow can go. Include your next opening time.",
    "Planning for a second storm"
  ],
  "holiday-travel-snow-home-ready-before-you-leave": [
    "/overnight-snow-service-building-access",
    "Snow service while you’re away",
    "Give your contractor a local contact, confirm how the crew will get in and agree on who will check the property after the visit.",
    "Preparing for an overnight visit"
  ],
  "garbage-recycling-pickup-during-snow": [
    "/commercial-snow-storage-site-map",
    "Garbage pickup after snowfall",
    "Look up the collection notice for your address before moving your bins. Tell the clearing crew which pickup point and access route to keep open.",
    "Planning snow storage"
  ],
  "document-snow-clearing-protect-from-slip-claims": [
    "/commercial-snow-removal-after-service-checklist",
    "Documenting snow service",
    "Keep the time, cleared areas, photos and outstanding concerns together for each visit. Record who received the follow-up request and when it was resolved.",
    "After-service checklist"
  ],
  "snow-removal-rental-landlord-tenant-bc": [
    "/rental-property-seasonal-snow-removal-vancouver",
    "Snow clearing at a rental property",
    "Review the tenancy agreement and the local sidewalk rules. Confirm in writing who arranges service for entrances, shared paths and the public sidewalk.",
    "Winter service for rental properties"
  ],
  "check-snow-removal-company-insurance-worksafebc": [
    "/how-to-choose-snow-removal-contractor",
    "Checking a contractor’s coverage",
    "Ask for the legal business name on the quote and a current certificate of liability insurance. Check WorkSafeBC clearance separately.",
    "Choosing a snow contractor",
    "https://www.worksafebc.com/en/resources/insurance/forms/clearance-letter?lang=en",
    "WorkSafeBC clearance letters"
  ],
  "why-driveways-turn-to-black-ice-overnight": [
    "/strata-meltwater-freeze-thaw-walkthrough",
    "Overnight ice on a driveway",
    "Where does water cross the driveway during the afternoon thaw? Note the drain, downspout or pile nearby and flag that spot for the next service visit.",
    "Tracing meltwater and refreezing"
  ],
  "clear-snow-gas-meter-furnace-vents-safely": [
    "/metro-vancouver-strata-winter-readiness-checklist",
    "Gas meters and vents in winter",
    "For gas meter instructions, use the FortisBC safety guide below. Mark the meter and vent locations on the site plan you share with the clearing crew.",
    "Winter site planning",
    "https://www.fortisbc.com/safety-outages/energy-safety/meter-safety",
    "FortisBC meter safety"
  ],
  "salted-snowbanks-lawn-garden-damage": [
    "/snowmelt-drainage-maintenance-coordination",
    "Snow piles beside lawns and gardens",
    "Identify planting beds and drainage paths on your site map. Agree on a pile location with the operator before the next visit and record which surfaces receive salt.",
    "Meltwater and drainage planning"
  ],
  "snow-shared-driveway-townhouse-lane": [
    "/vancouver-strata-snow-contractor-scope-checklist",
    "A shared driveway or townhouse lane",
    "Mark the shared lane, each private apron and the pedestrian route on one drawing. Ask the strata or neighbours to confirm which areas the contract covers.",
    "A checklist for shared properties"
  ],
  "can-you-push-snow-onto-street-metro-vancouver": [
    "/can-i-push-snow-onto-the-street"
  ],
  "prepare-driveway-before-first-snow": [
    "/zero-degree-nights-time-to-flag-the-curbs",
    "Getting a driveway ready for snow",
    "Mark the driveway edges and low curbs before they disappear. Agree where the crew can stack snow and where vehicles will be parked during service.",
    "Marking curbs and obstacles"
  ],
  "when-should-businesses-book-snow-clearing": [
    "/lower-mainland-single-digit-weather-seasonal-snow-bookings-2026"
  ],
  "is-pet-safe-ice-melt-worth-it": [
    "/pet-safe-de-icer-vs-rock-salt-metro-vancouver-guide"
  ],
  "what-is-trigger-depth-snow-removal-contract": [
    "/langley-strata-snow-removal-cost-contract-checklist",
    "Snow depth and service triggers",
    "Ask where depth is measured, who checks it and whether another visit is included if snow continues. Confirm separately how the provider handles ice without fresh snowfall.",
    "Contract and service checklist"
  ],
  "keep-steps-ramps-ice-free-seniors": [
    "/strata-winter-accessibility-planning-bc",
    "Winter access for seniors",
    "Walk through the access plan with the person who uses the route. Include the ramp landing, handrails, entry door and pickup point in the service request.",
    "Planning accessible winter routes"
  ],
  "city-plow-buried-driveway-what-to-do": [
    "/surrey-commercial-sidewalk-access-after-snow-plowing",
    "When a road plow blocks the driveway",
    "Check whether your service includes a return visit for the ridge the road plow leaves behind. Send the contractor your address and the time the road was cleared.",
    "Access after road plowing"
  ],
  "how-strata-councils-choose-snow-removal-contractor": [
    "/how-to-choose-snow-removal-contractor"
  ],
  "who-is-liable-slip-icy-sidewalk-bc": [
    "/occupiers-liability-act-bc-slip-fall-property-manager-guide"
  ],
  "protect-new-concrete-pavers-from-deicer-damage": [
    "/first-frost-fraser-valley-concrete-ice-control"
  ],
  "salt-sand-or-brine-driveways-lower-mainland": [
    "/pet-safe-de-icer-vs-rock-salt-metro-vancouver-guide",
    "Choosing a driveway treatment",
    "Before comparing products, identify the surface, its age and any restrictions from the installer. Ask your contractor which product they plan to use and where.",
    "Comparing ice melt and rock salt"
  ],
  "what-to-include-in-snow-removal-contract": [
    "/vancouver-strata-snow-contractor-scope-checklist"
  ],
  "seasonal-vs-per-visit-snow-clearing-lower-mainland": [
    "/strata-seasonal-snow-contracts-bc-cost-breakdown",
    "Seasonal or per-visit clearing",
    "Compare prices using the same number of visits and the same cleared areas. Include return trips, ice treatment and any seasonal cap in both totals.",
    "Seasonal contract costs"
  ],
  "residential-snow-removal-cost-langley-surrey": [
    "/langley-property-snow-removal-cost-2026-2027",
    "Residential snow removal in Langley and Surrey",
    "For comparable quotes, provide the address, number of parking spaces, walkway length and any slope or gate. Ask for clearing and ice treatment as separate prices.",
    "Langley property pricing"
  ],
  "sidewalk-snow-clearing-deadlines-fines-metro-vancouver-langley": [
    "/langley-sidewalk-snow-removal-city-township-park-paths"
  ]
};

export function serveAlternative(slug: string, res: ServerResponse): boolean {
  if (!Object.hasOwn(alternatives, slug)) return false;
  const [path, title, tip, label, reference, name] = alternatives[slug];
  res.setHeader("Cache-Control", "no-store");
  if (!title) {
    res.statusCode = 307;
    res.setHeader("Location", path);
    res.end();
    return true;
  }
  res.statusCode = 503;
  res.setHeader("Retry-After", "3600");
  res.end(`<!doctype html><html lang="en-CA"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | PlowWow</title>
<style>
body{margin:0;background:#edf6fc;color:#122b46;font:1.1rem/1.6 system-ui,sans-serif}
main{max-width:38rem;margin:6vh auto;padding:clamp(1.25rem,5vw,3rem);background:white;border-radius:1.5rem}
a{color:#075a96;font-weight:650;text-underline-offset:.18em}
h1{font-size:clamp(1.9rem,5vw,2.7rem);line-height:1.12;letter-spacing:-.035em}
small{display:block;margin:2rem 0 .5rem;color:#475d73}
nav{display:grid;gap:1rem;margin-top:1.6rem}
nav a:first-child{background:#06497c;color:white;padding:.8rem 1rem;border-radius:.6rem}
</style></head><body><main><a href="/">PlowWow</a>
<h1>${title}</h1><p>${tip}</p>
<small>The full article is temporarily unavailable. These resources are available now.</small>
<nav>${reference ? '<a href="'+reference+'">'+name+'</a>' : ''}
<a href="${path}">${label}</a><a href="/blog">Browse all snow removal guides</a>
<a href="/quote">Request a snow removal quote</a></nav></main></body></html>`);
  return true;
}
