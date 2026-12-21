export type BlogPostSummary = {
  slug: string;
  title: string;
  blurb: string;
  image: string;
  alt: string;
  theme: "strata" | "commercial" | "residential" | "storm" | "citywide";
  tags: string[];
  hasCustomHero: boolean;
  publishedAt: string;
  updatedAt: string;
};

export const blogPosts = [
  {
    "slug": "snow-hits-the-fan-greater-vancouver",
    "title": "SHTF (snow hits the fan): Greater Vancouver Snow Clearing When You Need a Crew",
    "blurb": "When snow hits Greater Vancouver, PlowWow serves booked winter routes first. Call 604-761-1518 to ask about one-off snow clearing if capacity allows…",
    "image": "/blog-images/wow-snow-hits-the-fan-shtf-snowbanks.jpg",
    "alt": "Wow with a snow blower and shovel on a clear driveway between towering snowbanks in a PlowWow illustration.",
    "theme": "citywide",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-12-10T07:27:11.000Z",
    "updatedAt": "2026-12-10T07:37:30.000Z"
  },
  {
    "slug": "metro-vancouver-strata-snow-ice-removal-bylaws-liability-guide",
    "title": "Metro Vancouver Strata Snow and Ice Removal Guide",
    "blurb": "Metro Vancouver strata and commercial owners have a 10:00 AM sidewalk duty, freeze-thaw black ice, and concrete risk from rock salt. This is the 2026/2027 field guide…",
    "image": "/blog-images/metro-vancouver-strata-snow-ice-removal-bylaws-liability-guide.jpg",
    "alt": "Original illustration of Wow the PlowWow mascot shoveling a snowy sidewalk, with a worker behind him and houses, water, and mountains. PlowWow.com is on Wow’s vest. Not a photograph of a property.",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Liability",
      "De-Icing"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-12-08T02:40:00.000Z",
    "updatedAt": "2026-12-13T21:45:00.000Z"
  },
  {
    "slug": "snow-blower-or-shovel-lower-mainland",
    "title": "Snow Blower or Shovel: What Makes Sense for a Lower Mainland Winter?",
    "blurb": "Snow blower or shovel? Compare route access, actual models, user needs, storage and service terms without assuming a universal cost or performance answer…",
    "image": "/blog-images/snow-blower-or-shovel-lower-mainland.jpg",
    "alt": "Original AI illustration of approved Wow mascot with a parked snow blower and shovel beside a fictional winter walkway",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-12-01T14:00:00.000Z",
    "updatedAt": "2026-12-01T14:00:00.000Z"
  },
  {
    "slug": "vancouver-snow-removal-pavement-temperature-documentation-pilot",
    "title": "Pavement, Not Just Air: A Vancouver Snow-Service Documentation Pilot",
    "blurb": "PlowWow plans to try a Vancouver site-observation pilot combining clear service notes, timestamped photographs and carefully evaluated surface-temperature tools. No thermal system…",
    "image": "/blog-images/wow-vancouver-pavement-documentation-pilot-v2.jpg",
    "alt": "The approved blue Wow mascot with beanie, orange vest and shovel, composited over a historical snowy Vancouver walkway with a yellow PlowWow.com wordmark",
    "theme": "citywide",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-12-01T00:07:04.000Z",
    "updatedAt": "2026-12-01T00:07:04.000Z"
  },
  {
    "slug": "vancouver-snow-shovellers-wanted-apply-winter-crew",
    "title": "Vancouver Snow Shovellers Wanted: Apply to the PlowWow Winter Crew",
    "blurb": "Vancouver on-call snow-shovelling crew opportunities at CAD $28–$35 per hour. Apply privately with a PDF resume or questionnaire; no equipment required for individuals…",
    "image": "/blog-images/vancouver-snow-shovellers-wanted-apply-winter-crew.jpg",
    "alt": "Wow, the PlowWow mascot, holding a shovel on an imagined snowy Vancouver walkway with a legible yellow PlowWow.com wordmark",
    "theme": "citywide",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-30T22:15:32.000Z",
    "updatedAt": "2026-11-30T23:18:00.000Z"
  },
  {
    "slug": "plowwow-brand-history-unosnow-vancouver-snow-removal",
    "title": "How We Put the WOW in Plow",
    "blurb": "Trace the snow removal work behind PlowWow, from the first UnoSnow archive in 2012 to today’s Vancouver brand, with dates and practical quote questions…",
    "image": "/blog-images/plowwow-brand-history-unosnow-vancouver-snow-removal.jpg",
    "alt": "The approved Wow mascot artwork alongside a real winter photograph of the Kingsway property in Burnaby",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-30T02:29:47.000Z",
    "updatedAt": "2026-11-30T02:50:32.000Z"
  },
  {
    "slug": "vancouver-backplow-boss-drag-pro-snow-removal",
    "title": "Hey, Vancouver! Ever seen a snowplow that made you say WOW?",
    "blurb": "See PlowWow’s BOSS DRAG PRO backplow on our truck and learn how rear-mounted plowing helps clear Vancouver garage doors, loading bays and strata sites…",
    "image": "/blog-images/vancouver-backplow-boss-drag-pro-snow-removal.jpg",
    "alt": "Hey Vancouver. Wow waves beside the white PlowWow truck and red BOSS DRAG PRO backplow at Full Flow Hydraulics. The plow that actually makes you say Wow.",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-29T23:28:15.000Z",
    "updatedAt": "2026-11-30T00:21:11.000Z"
  },
  {
    "slug": "snow-plough-contractor-metro-vancouver",
    "title": "Snow Plough Contractor in Metro Vancouver and the Fraser Valley",
    "blurb": "Need a snow plough contractor in Metro Vancouver or the Fraser Valley? PlowWow clears snow for homes, businesses and strata properties. Request a quote…",
    "image": "/blog-images/snow-plough-contractor-metro-vancouver.jpg",
    "alt": "Wow, PlowWow’s blue mascot, beside a snow plough truck clearing a snowy parking area, with the headline We Put the Wow in Plough.",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-27T16:24:30.894Z",
    "updatedAt": "2026-11-27T16:24:30.894Z"
  },
  {
    "slug": "preseason-snow-removal-site-inspection-greater-vancouver",
    "title": "Did Your Snow Removal Contractor Photograph the Asphalt and Curbs?",
    "blurb": "A Greater Vancouver checklist for photographing asphalt, curbs and drainage before snow and reporting new hazards to the strata during the season…",
    "image": "/blog-images/preseason-snow-removal-site-inspection-greater-vancouver.jpg",
    "alt": "Wow photographs cracked asphalt beside a marked curb and storm drain at a strata property.",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-24T20:30:00.000Z",
    "updatedAt": "2026-11-24T20:30:00.000Z"
  },
  {
    "slug": "plowwow-calls-brookswood-home",
    "title": "PlowWow Calls Brookswood Home",
    "blurb": "Brookswood is PlowWow's home base for snow clearing, plowing, salting and de-icing in Langley, Campbell Heights, South Surrey and Greater Vancouver…",
    "image": "/blog-images/plowwow-calls-brookswood-home.jpg",
    "alt": "Original AI-generated PlowWow illustration of Wow and snow-service trucks at an imagined Brookswood dispatch yard",
    "theme": "residential",
    "tags": [
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-22T16:45:00.000Z",
    "updatedAt": "2026-11-22T16:45:00.000Z"
  },
  {
    "slug": "zero-degree-nights-time-to-flag-the-curbs",
    "title": "Zero-Degree Nights: Time to Flag the Curbs",
    "blurb": "Near-freezing nights in Burnaby, Port Coquitlam and Surrey are a reminder to mark curbs, speed bumps and hidden hazards before snow covers them…",
    "image": "/blog-images/zero-degree-nights-time-to-flag-the-curbs.jpg",
    "alt": "Original AI-generated PlowWow illustration of Wow beside marked curbs and a speed bump on bare pavement",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-11-21T23:40:11.000Z",
    "updatedAt": "2026-11-21T23:40:11.000Z"
  },
  {
    "slug": "burnaby-ice-melt-strata-walkways",
    "title": "Burnaby ice melt: what to check before treating a strata walkway",
    "blurb": "Burnaby’s SFU weather record puts a cold snap in context. Plan ice-melt checks for entrances, ramps and building-specific QR reports…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "PlowWow winter walkway planning in Burnaby",
    "theme": "strata",
    "tags": [
      "Strata",
      "Weather"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-11-20T16:35:04.932Z",
    "updatedAt": "2026-11-20T16:35:04.932Z"
  },
  {
    "slug": "strata-meltwater-freeze-thaw-walkthrough",
    "title": "Where Does Meltwater Go? A Freeze–Thaw Walkthrough for Strata Properties",
    "blurb": "Follow runoff across three common strata trouble spots and record who handles drainage, temporary access changes and ice treatment before the next freeze…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "A wet parkade ramp and parallel pedestrian walkway bordered by snow",
    "theme": "strata",
    "tags": [
      "Strata",
      "Weather"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-11-20T04:49:35.000Z",
    "updatedAt": "2026-11-20T04:49:35.000Z"
  },
  {
    "slug": "rental-property-seasonal-snow-removal-vancouver",
    "title": "Seasonal Snow Removal for Vancouver Rental Properties",
    "blurb": "Own or manage a rental property? Arrange seasonal snow clearing, salting and de-icing with PlowWow across Vancouver and surrounding Lower Mainland communities…",
    "image": "/blog-images/rental-property-seasonal-snow-removal-vancouver.jpg",
    "alt": "PlowWow mascot Wow beside a cleared path and accessible ramp at a snow-covered apartment building entrance",
    "theme": "residential",
    "tags": [
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-19T02:58:19.000Z",
    "updatedAt": "2026-11-19T02:58:19.000Z"
  },
  {
    "slug": "second-storm-commercial-parking-lot-snow-storage-plan",
    "title": "Where Does the Second Storm’s Snow Go? A Parking Lot Plan Before the First Push",
    "blurb": "Plan the first pile, delivery access and haul-out decision for a commercial lot. Use PlowWow’s building QR code to flag a pinch point at the right address…",
    "image": "/blog-images/_theme-commercial.jpg",
    "alt": "PlowWow winter photograph of the parking area and frontage at 5549 Kingsway in Burnaby",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Weather",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-11-18T22:43:51.998Z",
    "updatedAt": "2026-11-18T22:43:51.998Z"
  },
  {
    "slug": "metal-pless-truckmaxx-ext-commercial-parking-lots",
    "title": "TruckMaxx EXT: A 19-Foot Plow Meets Greater Vancouver Parking Lots",
    "blurb": "PlowWow takes an enthusiast’s look at Metal Pless’s 10-to-19-foot TruckMaxx EXT and what wide adjustable equipment means for Greater Vancouver commercial lots…",
    "image": "/blog-images/metal-pless-truckmaxx-ext-commercial-parking-lots.jpg",
    "alt": "The official Wow mascot with yellow PlowWow lettering beside an illustrated heavy truck and extended telescoping front blade in an imagined Greater Vancouver commercial lot.",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-18T04:00:00.000Z",
    "updatedAt": "2026-11-18T04:00:00.000Z"
  },
  {
    "slug": "langley-cold-nights-contract-salt-supply-november-2026",
    "title": "Langley’s colder nights: check the contract and salt supply",
    "blurb": "Near-freezing Langley nights are a prompt to confirm winter contracts, site access and salt supply. Prepare the questions for a reviewed PlowWow quote…",
    "image": "/blog-images/langley-cold-nights-contract-salt-supply-november-2026.jpg",
    "alt": "PlowWow mascot Wow reviewing a clipboard beside covered bagged treatment material and a stationary broadcast spreader",
    "theme": "citywide",
    "tags": [
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-15T21:28:55.000Z",
    "updatedAt": "2026-11-15T21:28:55.000Z"
  },
  {
    "slug": "strata-winter-accessibility-planning-bc",
    "title": "BC Strata Winter Accessibility: Plan the Whole Route",
    "blurb": "Does a BC strata need an accessibility committee or plan? Separate municipal rules from strata duties, then map winter access from parking to the entrance…",
    "image": "/blog-images/strata-winter-accessibility-planning-bc.jpg",
    "alt": "The approved Wow mascot with yellow PlowWow lettering beside an imagined apartment entrance, cleared ramp and wheelchair user.",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-13T19:40:00.000Z",
    "updatedAt": "2026-11-13T19:40:00.000Z"
  },
  {
    "slug": "snow-equipment-readiness-backup-plan-sima",
    "title": "Snow Equipment Readiness: What Is the Backup Plan?",
    "blurb": "SIMA's new equipment-readiness checklist raises a useful question for parking lot and strata managers: what happens to the snow-service plan if equipment stops?…",
    "image": "/blog-images/snow-equipment-readiness-backup-plan-sima.jpg",
    "alt": "Canonical PlowWow Wow mascot with a checklist beside imagined parked snowplow equipment and a salt spreader in an original readiness illustration",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-13T00:50:00.000Z",
    "updatedAt": "2026-11-13T00:50:00.000Z"
  },
  {
    "slug": "vancouver-clear-snow-vehicle-roof-before-driving",
    "title": "Vancouver: Clear Snow Off Your Vehicle Roof Before Driving",
    "blurb": "Snow left on your vehicle roof can blow into the view of following drivers. A practical Vancouver reminder to brush, scrape and defrost before driving…",
    "image": "/blog-images/vancouver-clear-snow-vehicle-roof-before-driving.jpg",
    "alt": "Canonical PlowWow mascot Wow stands on the ground using a long-handled snow brush to clear the roof of a parked car in an original safety illustration",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-11-12T17:24:00.000Z",
    "updatedAt": "2026-11-12T17:24:00.000Z"
  },
  {
    "slug": "boss-drag-pro-fleet-large-parking-lots",
    "title": "Big Parking Lots, Meet Our New BOSS DRAG PRO 8–16",
    "blurb": "PlowWow is adding a BOSS DRAG PRO 8–16 rear plow. Have a large parking lot or strip mall in Vancouver, the Lower Mainland or Fraser Valley? Request a site assessment…",
    "image": "/blog-images/boss-drag-pro-fleet-large-parking-lots.jpg",
    "alt": "Canonical PlowWow Wow mascot beside BOSS DRAG PRO 8–16 rear plow product imagery in an AI-assisted editorial composite; not an installed fleet photograph",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-11-12T01:00:00.000Z",
    "updatedAt": "2026-11-12T01:00:00.000Z"
  },
  {
    "slug": "vancouver-winter-tires-edmonton-snowfall-reminder",
    "title": "Vancouver, are you ready? Edmonton’s first significant snowfall is your reminder.",
    "blurb": "PlowWow’s Vancouver winter-tire reminder following Edmonton’s October 28 snowfall, with the CityNews article and publisher video directly credited…",
    "image": "/blog-images/vancouver-winter-tires-edmonton-snowfall-reminder.jpg",
    "alt": "The approved PlowWow Wow mascot beside a winter tire in a fictional snow-service preparation garage",
    "theme": "citywide",
    "tags": [
      "Liability",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-30T22:24:03.094Z",
    "updatedAt": "2026-10-30T22:24:03.094Z"
  },
  {
    "slug": "greater-vancouver-el-nino-winter-planning-2026-27",
    "title": "PlowWow versus “Godzilla”: the 2026–27 El Niño story",
    "blurb": "The 2026–27 El Niño story for Greater Vancouver: what WMO and NOAA report, why seasonal averages differ from storms and where the Godzilla nickname ends…",
    "image": "/blog-images/greater-vancouver-el-nino-winter-planning-2026-27.jpg",
    "alt": "The approved PlowWow Wow mascot in an original illustrated coastal winter scene",
    "theme": "citywide",
    "tags": [
      "Weather",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-30T02:21:07.195Z",
    "updatedAt": "2026-10-30T02:21:07.195Z"
  },
  {
    "slug": "langley-el-nino-winter-review-windows-2026-27",
    "title": "Langley and the “Godzilla” winter: why the road story can change",
    "blurb": "Langley’s winter story separates the projected Pacific signal from municipal road response, including the Township’s changing priority ladder…",
    "image": "/blog-images/langley-el-nino-winter-review-windows-2026-27.jpg",
    "alt": "The approved PlowWow Wow mascot in an original illustrated coastal winter scene",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-30T02:21:07.195Z",
    "updatedAt": "2026-10-30T02:21:07.195Z"
  },
  {
    "slug": "new-westminster-el-nino-sidewalk-review-2026-27",
    "title": "New Westminster and El Niño: a mild average is not an empty winter",
    "blurb": "New Westminster’s El Niño angle: a warmer seasonal average does not predict every winter day or change the City’s published sidewalk-clearing framework…",
    "image": "/blog-images/new-westminster-el-nino-sidewalk-review-2026-27.jpg",
    "alt": "The approved PlowWow Wow mascot in an original illustrated coastal winter scene",
    "theme": "citywide",
    "tags": [
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-30T02:21:07.195Z",
    "updatedAt": "2026-10-30T02:21:07.195Z"
  },
  {
    "slug": "port-moody-el-nino-pedestrian-review-2026-27",
    "title": "Port Moody’s El Niño question: what does “warmer” leave unresolved?",
    "blurb": "Port Moody’s El Niño story connects uncertainty about individual storms with the City’s distinct pedestrian-route categories, without inventing a local forecast…",
    "image": "/blog-images/port-moody-el-nino-pedestrian-review-2026-27.jpg",
    "alt": "The approved PlowWow Wow mascot in an original illustrated coastal winter scene",
    "theme": "citywide",
    "tags": [
      "Weather"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-30T02:21:07.195Z",
    "updatedAt": "2026-10-30T02:21:07.195Z"
  },
  {
    "slug": "polar-vortex-abbotsford-january-2024-storage-flashback",
    "title": "Abbotsford after the January 2024 cold: watch the road, not just the headline",
    "blurb": "An updated Abbotsford cold-weather feature: the January 2024 archive, current road-camera and pavement-sensor sources, and the limits of a single observation…",
    "image": "/blog-images/polar-vortex-abbotsford-january-2024-storage-flashback.jpg",
    "alt": "The established PlowWow Wow mascot in an imagined Abbotsford-inspired commercial winter property; original AI-assisted editorial illustration",
    "theme": "citywide",
    "tags": [
      "Weather"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-29T18:38:04.000Z",
    "updatedAt": "2026-10-30T02:21:07.195Z"
  },
  {
    "slug": "polar-vortex-aldergrove-january-2024-boundary-flashback",
    "title": "Aldergrove’s winter road story: why priority can change after a cold spell",
    "blurb": "Aldergrove’s revised winter feature explains why Township road priorities can change as conditions worsen, while keeping January 2024 history distinct…",
    "image": "/blog-images/polar-vortex-aldergrove-january-2024-boundary-flashback.jpg",
    "alt": "The established PlowWow Wow mascot in an imagined Aldergrove-inspired mixed-use winter property; original AI-assisted editorial illustration",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-29T18:38:04.000Z",
    "updatedAt": "2026-10-30T02:21:07.195Z"
  },
  {
    "slug": "polar-vortex-coquitlam-january-2024-shared-route-flashback",
    "title": "Coquitlam’s hillside winter question: what the priority map actually says",
    "blurb": "Coquitlam’s revised cold-weather feature examines the hillside detail in the City’s snow-response categories and the difference between a map and live conditions…",
    "image": "/blog-images/polar-vortex-coquitlam-january-2024-shared-route-flashback.jpg",
    "alt": "The established PlowWow Wow mascot in an imagined Coquitlam-inspired hillside shared-access setting; original AI-assisted editorial illustration",
    "theme": "citywide",
    "tags": [
      "Weather"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-29T18:38:04.000Z",
    "updatedAt": "2026-10-30T02:21:07.195Z"
  },
  {
    "slug": "polar-vortex-port-moody-january-2024-pedestrian-flashback",
    "title": "Port Moody cold flashback: the last metres to the entrance",
    "blurb": "January 2024 Arctic-cold flashback: Port Moody frontage and pedestrian planning, public-to-private handoffs, mixed-use entrances and clear service scope…",
    "image": "/blog-images/polar-vortex-port-moody-january-2024-pedestrian-flashback.jpg",
    "alt": "The established PlowWow Wow mascot in an imagined Port Moody-inspired waterfront pedestrian setting; original AI-assisted editorial illustration",
    "theme": "citywide",
    "tags": [
      "Weather"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-29T18:38:04.000Z",
    "updatedAt": "2026-10-29T18:38:04.000Z"
  },
  {
    "slug": "polar-vortex-langley-city-township-winter-plan",
    "title": "Langley snow planning: City, Township and the route that actually needs clearing",
    "blurb": "A Langley winter-readiness guide that separates City and Township responsibilities, shared walkways, treatment decisions and the scope behind an online estimate…",
    "image": "/blog-images/polar-vortex-langley-city-township-winter-plan-hero.jpg",
    "alt": "Original PlowWow Langley planning diagram with the Wow mascot: address, shared route, confirmed scope",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-10-29T05:50:05.000Z",
    "updatedAt": "2026-10-29T05:50:05.000Z"
  },
  {
    "slug": "polar-vortex-burnaby-strata-winter-handoff",
    "title": "Burnaby strata winter planning: one clear handoff before the weather changes",
    "blurb": "A Burnaby strata checklist for identifying shared routes, authorisation and winter-service handoffs…",
    "image": "/blog-images/polar-vortex-burnaby-strata-winter-handoff-hero-v2.jpg",
    "alt": "AI editorial illustration of a winter walkway review at an imagined strata property",
    "theme": "strata",
    "tags": [
      "Strata",
      "Weather"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-29T00:13:30.000Z",
    "updatedAt": "2026-10-29T05:50:05.000Z"
  },
  {
    "slug": "polar-vortex-richmond-winter-loading-drainage-plan",
    "title": "Richmond winter planning: keep loading routes and drainage in the same conversation",
    "blurb": "Prepare a Richmond commercial-property winter enquiry with loading access, snow storage and drainage questions…",
    "image": "/blog-images/polar-vortex-richmond-winter-loading-drainage-plan-hero-v2.jpg",
    "alt": "AI-assisted editorial illustration of a snowy commercial loading approach, snow-storage area and drainage grate in an imagined Richmond setting",
    "theme": "citywide",
    "tags": [
      "Commercial"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-29T00:13:30.000Z",
    "updatedAt": "2026-10-29T06:07:19.000Z"
  },
  {
    "slug": "polar-vortex-surrey-mixed-property-winter-readiness",
    "title": "Surrey winter readiness: separate the yard, walkway and equipment jobs",
    "blurb": "Build a Surrey winter plan around different work areas and the equipment each task actually needs…",
    "image": "/blog-images/polar-vortex-surrey-mixed-property-winter-readiness-hero-v2.jpg",
    "alt": "AI-assisted editorial illustration of a service yard, separate pedestrian walkway and parked snow-clearing equipment in an imagined Surrey setting",
    "theme": "residential",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-29T00:13:30.000Z",
    "updatedAt": "2026-10-29T06:07:19.000Z"
  },
  {
    "slug": "polar-vortex-vancouver-winter-access-plan",
    "title": "Vancouver winter readiness: map the route from sidewalk to door",
    "blurb": "Review Vancouver sidewalk and building access responsibilities before a forecast becomes a service decision…",
    "image": "/blog-images/polar-vortex-vancouver-winter-access-plan-hero-v2.jpg",
    "alt": "AI-assisted editorial illustration of a continuous cleared route from a city sidewalk to a warm building entrance in an imagined Vancouver setting",
    "theme": "citywide",
    "tags": [
      "Weather"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-29T00:13:30.000Z",
    "updatedAt": "2026-10-29T06:07:19.000Z"
  },
  {
    "slug": "chilliwack-winter-contractor-application-capacity",
    "title": "Chilliwack Winter Contractors: Make Your Capacity Clear",
    "blurb": "What PlowWow’s current contractor application asks Chilliwack operators to prepare: equipment, travel range, availability and details for review…",
    "image": "/blog-images/chilliwack-winter-contractor-application-capacity.jpg",
    "alt": "Original PlowWow explanatory diagram of preparing people and equipment details, describing travel and timing, then confirming review and agreement",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-28T17:23:05.000Z",
    "updatedAt": "2026-10-28T17:23:05.000Z"
  },
  {
    "slug": "abbotsford-snow-estimate-sharing-review",
    "title": "Abbotsford Snow Estimates: Share the Scope, Not Just the Link",
    "blurb": "An Abbotsford strata planning guide to PlowWow’s browser-based estimate handoff: what a shared link carries, what it does not and who reviews the scope…",
    "image": "/blog-images/wow-abbotsford-estimate-sharing-v2.jpg",
    "alt": "AI-generated PlowWow illustration: Wow in a blue beanie and orange PlowWow vest beside Share the Scope lettering in an illustrated Abbotsford winter setting",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-27T18:55:24.000Z",
    "updatedAt": "2026-10-27T18:55:24.000Z"
  },
  {
    "slug": "langley-snow-estimate-address-review",
    "title": "Langley Snow Estimate: Review the Address Before Follow-Up",
    "blurb": "See how PlowWow carries a Langley address and starting estimate into an optional quote request, and what to review before asking for property-specific service…",
    "image": "/blog-images/langley-snow-estimate-address-review.jpg",
    "alt": "PlowWow mascot Wow explains the Langley estimate workflow from address check to optional property review",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-26T19:18:28.000Z",
    "updatedAt": "2026-10-26T19:18:28.000Z"
  },
  {
    "slug": "surrey-snow-intelligence-property-request",
    "title": "Surrey Snow Intelligence: Put the Property in the Request",
    "blurb": "Use PlowWow’s current estimate-to-request flow for a Surrey property, then define shared paths, access and the beta features you need confirmed…",
    "image": "/blog-images/surrey-snow-intelligence-property-request.jpg",
    "alt": "PlowWow mascot Wow introduces a Surrey property request with address, shared paths and access priorities",
    "theme": "residential",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-26T19:18:28.000Z",
    "updatedAt": "2026-10-26T19:18:28.000Z"
  },
  {
    "slug": "abbotsford-snow-removal-pricing-five-hour-routes",
    "title": "Abbotsford Snow Removal Pricing: Start Online, Plan Your Five-Hour Route",
    "blurb": "Start with PlowWow’s Abbotsford snow estimate, confirm your winter scope and ask about capacity on a planned five-hour route. Snow Intelligence rollout explained…",
    "image": "/blog-images/abbotsford-snow-removal-pricing-five-hour-routes.jpg",
    "alt": "Wow introduces Abbotsford snow-removal pricing: start with an estimate, review the scope and confirm route availability",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-25T02:35:58.000Z",
    "updatedAt": "2026-10-25T03:11:19.000Z"
  },
  {
    "slug": "downtown-port-coquitlam-wilson-medical-office-snow-removal",
    "title": "Downtown Port Coquitlam Medical-Office Snow Removal: Wilson Medical Renews",
    "blurb": "Wilson Medical has renewed for 2026–27. PlowWow’s medical-office snow removal experts plan snow clearing, salting and parking-to-door access in Downtown Port Coquitlam…",
    "image": "/blog-images/downtown-port-coquitlam-wilson-medical-office-snow-removal.jpg",
    "alt": "Wow, the PlowWow mascot, indicating an imagined cleared medical-office walkway, with the words Clear paths. Care continues. Downtown, Port Coquitlam.",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-24T07:59:30.000Z",
    "updatedAt": "2026-10-24T07:59:30.000Z"
  },
  {
    "slug": "sapperton-new-westminster-medical-office-snow-removal",
    "title": "Medical-Office Snow Removal Experts in Sapperton, New Westminster",
    "blurb": "Columbia Medical Building has renewed for 2026–27. PlowWow brings medical-office snow removal, salting and patient-access planning to Sapperton, New Westminster…",
    "image": "/blog-images/sapperton-new-westminster-medical-office-snow-removal.jpg",
    "alt": "Wow, the PlowWow mascot, beside an imagined cleared medical-office entrance, with the words Medical access. Winter ready. Sapperton, New Westminster.",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-24T07:59:30.000Z",
    "updatedAt": "2026-10-24T07:59:30.000Z"
  },
  {
    "slug": "snow-intelligence-property-qr-signs-kingsway-metro-vancouver",
    "title": "Putting the Wow in the Plow Industry. Again: Property QR Signs",
    "blurb": "PlowWow’s Snow Intelligence rollout brings building-specific QR lawn signs to Metro Vancouver properties, starting with our long-served Kingsway sites…",
    "image": "/blog-images/snow-intelligence-property-qr-signs-kingsway-metro-vancouver.jpg",
    "alt": "PlowWow’s Snow Intelligence QR lawn sign for 5549 Kingsway, with a building-specific code and direct snow-team contact",
    "theme": "residential",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-24T00:00:21.000Z",
    "updatedAt": "2026-10-24T00:56:12.000Z"
  },
  {
    "slug": "medical-strata-snow-removal-property-experience",
    "title": "Winter Access Matters: PlowWow’s Medical and Strata Property Experience",
    "blurb": "From medical building entrances to strata ramps and shared paths, PlowWow brings property-specific snow and ice planning to busy Metro Vancouver sites…",
    "image": "/blog-images/medical-strata-snow-removal-property-experience.jpg",
    "alt": "PlowWow winter access artwork featuring the branded plow and salter truck, with the message People still need to get there",
    "theme": "strata",
    "tags": [
      "Strata",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-22T00:30:00.000Z",
    "updatedAt": "2026-10-22T00:30:00.000Z"
  },
  {
    "slug": "metro-vancouver-online-snow-removal-calculator",
    "title": "PlowWow’s Online Snow Removal Calculator for Metro Vancouver Is Here",
    "blurb": "Enter your address and see one combined residential snow removal starting price for the driveway, sidewalk, walkway and steps. No email required…",
    "image": "/blog-images/metro-vancouver-online-snow-removal-calculator.jpg",
    "alt": "Wow using a tablet beside a cleared driveway in original PlowWow calculator artwork",
    "theme": "citywide",
    "tags": [
      "Residential",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-21T21:55:00.000Z",
    "updatedAt": "2026-10-23T18:07:33.000Z"
  },
  {
    "slug": "coquitlam-snow-removal-cost-estimate-2026-2027",
    "title": "What Will Snow Removal Cost My Coquitlam Property in 2026/27?",
    "blurb": "Start with a free instant beta estimate, then check slopes, shared paths and the actual clearing scope before agreeing your Coquitlam winter price…",
    "image": "/blog-images/coquitlam-snow-removal-cost-estimate-2026-2027.jpg",
    "alt": "Wow reviewing a sloped townhouse approach and shared walkway in an illustrated Coquitlam winter setting",
    "theme": "residential",
    "tags": [
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-21T19:25:00.000Z",
    "updatedAt": "2026-10-24T00:25:57.000Z"
  },
  {
    "slug": "langley-property-snow-removal-cost-2026-2027",
    "title": "Langley Property Snow Removal Costs in 2026/27: Start With the Address",
    "blurb": "Compare standard PlowWow estimates with a reviewed Langley property plan, including City versus Township rules, long access routes and shared areas…",
    "image": "/blog-images/langley-property-snow-removal-cost-2026-2027.jpg",
    "alt": "Wow pointing along a long townhouse access lane with a separate pedestrian path in an illustrated Langley winter setting",
    "theme": "residential",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-21T19:25:00.000Z",
    "updatedAt": "2026-10-24T00:25:57.000Z"
  },
  {
    "slug": "port-coquitlam-poco-snow-removal-cost-2026-2027",
    "title": "PoCo Snow Removal Costs for 2026/27: What Is Included in My Quote?",
    "blurb": "For Port Coquitlam homes and businesses, start with an instant beta estimate and check corner-lot frontage, lane access and return visits…",
    "image": "/blog-images/port-coquitlam-poco-snow-removal-cost-2026-2027.jpg",
    "alt": "Wow beside two sidewalk frontages wrapping a snowy residential corner lot in an illustrated Port Coquitlam setting",
    "theme": "citywide",
    "tags": [
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-21T19:25:00.000Z",
    "updatedAt": "2026-10-24T00:25:57.000Z"
  },
  {
    "slug": "richmond-snow-removal-cost-estimate-2026-2027",
    "title": "Richmond Snow Removal Cost Calculator: Driveways & Strata",
    "blurb": "Estimate Richmond, BC snow removal by address. Compare driveway, sidewalk, strata and commercial scope, then request a reviewed PlowWow quote…",
    "image": "/blog-images/richmond-snow-removal-cost-estimate-2026-2027.jpg",
    "alt": "PlowWow mascot reviewing a shop frontage and cleared entrance route in an illustrated Richmond winter setting",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-21T19:25:00.000Z",
    "updatedAt": "2026-10-27T04:00:00.000Z"
  },
  {
    "slug": "langley-cold-morning-snow-removal-planning-october-2026",
    "title": "Cold Morning in Langley? Get Your Snow Plan Ready",
    "blurb": "A nearby 3°C morning observation is a timely reminder to review Langley snow removal, winter access and seasonal service before the first snowfall…",
    "image": "/blog-images/wow-langley-story-v1.jpg",
    "alt": "Wow, the PlowWow mascot, introducing Langley winter-service planning",
    "theme": "citywide",
    "tags": [
      "Liability",
      "Contracts"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-20T17:30:00.000Z",
    "updatedAt": "2026-10-20T17:30:00.000Z"
  },
  {
    "slug": "plus-two-temperature-strata-winter-readiness",
    "title": "Plus 2°C on Your Phone: Is Your Strata Ready for Winter?",
    "blurb": "A cool phone reading is a reminder to review winter routes, monitoring and service scope. It is not proof that every walkway needs salt…",
    "image": "/blog-images/wow-thaw-refreeze-property-inspection-notes.jpg",
    "alt": "Wow, the PlowWow mascot, explaining winter walkway checks and refreeze planning",
    "theme": "strata",
    "tags": [
      "Strata",
      "De-Icing"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-20T17:30:00.000Z",
    "updatedAt": "2026-10-20T17:30:00.000Z"
  },
  {
    "slug": "burnaby-snow-removal-pricing-mountain-lowland",
    "title": "Burnaby Snow Removal Pricing: SFU, Hills and Lower Routes",
    "blurb": "Why Burnaby snow-service quotes differ between mountain sites and lower routes: equipment, ramps, treatment and seasonal readiness explained…",
    "image": "/blog-images/wow-will-wow-set-new-standard-snow-pricing.jpg",
    "alt": "Wow, the PlowWow mascot, introducing clear winter service for Burnaby",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-20T03:00:00.000Z",
    "updatedAt": "2026-10-20T03:00:00.000Z"
  },
  {
    "slug": "burnaby-strata-snow-contract-entrances-ramps",
    "title": "Burnaby Strata Snow Contracts: Entrances, Ramps and Repeat Visits",
    "blurb": "Build a Burnaby winter-service brief for Metrotown, Brentwood, Lougheed or mountain sites, with common routes, extra treatment and contract limits clear…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "Wow, the PlowWow mascot, introducing clear winter service for Burnaby",
    "theme": "strata",
    "tags": [
      "Strata",
      "Contracts"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-20T03:00:00.000Z",
    "updatedAt": "2026-10-20T03:00:00.000Z"
  },
  {
    "slug": "vancouver-seasonal-snow-removal-costs",
    "title": "Vancouver Seasonal Snow Removal Costs: What Your Quote Should Cover",
    "blurb": "Compare Vancouver snow removal pricing by common routes, ice treatment, access and seasonal scope. Request a reviewed quote from PlowWow…",
    "image": "/blog-images/wow-will-wow-set-new-standard-snow-pricing.jpg",
    "alt": "Wow, the PlowWow mascot, introducing clear winter service for Vancouver",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-20T03:00:00.000Z",
    "updatedAt": "2026-10-20T03:00:00.000Z"
  },
  {
    "slug": "vancouver-strata-snow-contractor-scope-checklist",
    "title": "Choosing a Vancouver Strata Snow Contractor: Scope Before Price",
    "blurb": "A Vancouver council checklist for sidewalk frontage, entrances, parkade access, salt-only treatment and a clear seasonal snow agreement…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "Wow, the PlowWow mascot, introducing clear winter service for Vancouver",
    "theme": "strata",
    "tags": [
      "Strata",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-20T03:00:00.000Z",
    "updatedAt": "2026-10-20T03:00:00.000Z"
  },
  {
    "slug": "what-snow-removal-really-costs",
    "title": "What Does Snow Removal Really Cost? Contracts, Single Events and the Fine Print",
    "blurb": "Understand seasonal snow contracts, individual events, away-from-home coverage, heavy snow, salt allowances and equipment-hour charges before comparing estimates…",
    "image": "/blog-images/wow-what-snow-removal-really-costs.jpg",
    "alt": "Wow preparing a clear property quote for snow removal",
    "theme": "citywide",
    "tags": [
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-19T23:30:00.000Z",
    "updatedAt": "2026-10-19T23:30:00.000Z"
  },
  {
    "slug": "how-to-choose-snow-removal-contractor",
    "title": "How to Choose a Great Snow Removal Contractor: Wow’s Checklist",
    "blurb": "Wow explains how to compare snow contractors: clear pricing, included service areas, local crews, backup equipment and winter contract terms…",
    "image": "/blog-images/wow-will-wow-set-new-standard-snow-pricing.jpg",
    "alt": "Wow, the PlowWow mascot, introducing clearer snow-service pricing",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-19T23:00:00.000Z",
    "updatedAt": "2026-10-19T23:00:00.000Z"
  },
  {
    "slug": "will-wow-set-new-standard-snow-pricing",
    "title": "Will Wow Set a New Standard for Snow Removal Pricing?",
    "blurb": "Could clearer online estimates make winter-service decisions easier? PlowWow sets out what a useful quote should explain before a price becomes an agreement…",
    "image": "/blog-images/wow-will-wow-set-new-standard-snow-pricing.jpg",
    "alt": "Wow, PlowWow’s mascot, preparing a property quote",
    "theme": "citywide",
    "tags": [
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-19T23:00:00.000Z",
    "updatedAt": "2026-10-19T23:00:00.000Z"
  },
  {
    "slug": "overnight-snow-service-building-access",
    "title": "Overnight Snow Service: Plan Building Access Before the Visit",
    "blurb": "Prepare gates, entry routes, deliveries and overnight contacts so a snow-service crew can understand the agreed access plan before reaching your property…",
    "image": "/blog-images/wow-overnight-snow-service-building-access.jpg",
    "alt": "Wow, the PlowWow mascot, in a branded overnight access concept scene",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-19T15:00:00.000Z",
    "updatedAt": "2026-10-19T15:00:00.000Z"
  },
  {
    "slug": "snow-operator-first-route-readiness",
    "title": "Your First Snow Route: What to Confirm Before Dispatch",
    "blurb": "A practical readiness guide for snow operators covering accepted scope, site information, equipment limits and communication before the first route…",
    "image": "/blog-images/wow-snow-operator-first-route-readiness.jpg",
    "alt": "Wow, the PlowWow mascot, in a branded operator readiness concept scene",
    "theme": "citywide",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-19T15:00:00.000Z",
    "updatedAt": "2026-10-19T15:00:00.000Z"
  },
  {
    "slug": "snow-quote-photos-property-brief",
    "title": "Better Snow Quotes Start With Better Property Photos",
    "blurb": "Prepare useful, privacy-conscious photos and a simple property brief so a snow-service quote starts with access, priorities and a clear scope…",
    "image": "/blog-images/wow-snow-quote-photos-property-brief.jpg",
    "alt": "Wow, the PlowWow mascot, in a branded quote preparation concept scene",
    "theme": "residential",
    "tags": [
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-19T15:00:00.000Z",
    "updatedAt": "2026-10-19T15:00:00.000Z"
  },
  {
    "slug": "snow-service-storm-shift-handover",
    "title": "A Better Snow-Service Handover Between Storm Shifts",
    "blurb": "Keep the next snow-service shift informed with a clear site handover covering access, unfinished work, observations and the person approving changes…",
    "image": "/blog-images/wow-snow-service-storm-shift-handover.jpg",
    "alt": "Wow, the PlowWow mascot, in a branded storm handover concept scene",
    "theme": "storm",
    "tags": [
      "Weather"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-19T15:00:00.000Z",
    "updatedAt": "2026-10-19T15:00:00.000Z"
  },
  {
    "slug": "snowmelt-drainage-maintenance-coordination",
    "title": "Snowmelt and Drains: Give Each Maintenance Task an Owner",
    "blurb": "Coordinate snow clearing, drain observations and building maintenance so meltwater concerns reach the right person without confusing the service scope…",
    "image": "/blog-images/wow-snowmelt-drainage-maintenance-coordination.jpg",
    "alt": "Wow, the PlowWow mascot, in a branded snowmelt & drains concept scene",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-19T15:00:00.000Z",
    "updatedAt": "2026-10-19T15:00:00.000Z"
  },
  {
    "slug": "thaw-refreeze-property-inspection-notes",
    "title": "After the Thaw: A Better Refreeze Inspection Note",
    "blurb": "Use clear observations after a thaw to help coordinate follow-up around shaded entrances, low spots and meltwater crossing winter walking routes…",
    "image": "/blog-images/wow-thaw-refreeze-property-inspection-notes.jpg",
    "alt": "Wow, the PlowWow mascot, in a branded thaw & refreeze concept scene",
    "theme": "residential",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-19T15:00:00.000Z",
    "updatedAt": "2026-10-19T15:00:00.000Z"
  },
  {
    "slug": "metro-vancouver-mild-winter-forecast-snow-service-plan",
    "title": "A Mild Winter Forecast? Metro Vancouver Still Needs a Snow Plan",
    "blurb": "Keep Metro Vancouver strata and commercial winter plans ready without treating a seasonal outlook as a promise about every snowfall…",
    "image": "/blog-images/wow-forecast-story-v1.jpg",
    "alt": "Mild winter? Wow keeps the shovel, blower and plow ready anyway. AI illustration by PlowWow; the newspaper is fictional, not a weather forecast.",
    "theme": "storm",
    "tags": [
      "Strata",
      "Commercial",
      "Liability",
      "Weather",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-15T20:00:00.000Z",
    "updatedAt": "2026-10-15T20:00:00.000Z"
  },
  {
    "slug": "langley-township-commercial-snow-service-opening-plan",
    "title": "Township of Langley: Build Your Snow Plan Around Opening Time",
    "blurb": "Connect commercial sidewalk clearing, private entrances and service handovers in a Township of Langley winter plan…",
    "image": "/blog-images/wow-langley-story-v1.jpg",
    "alt": "Wow maps the walking route beside a Langley welcome sign, connecting homes and entrances. AI illustration by PlowWow; the sign is decorative and does not imply Township endorsement.",
    "theme": "commercial",
    "tags": [
      "Commercial"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-15T18:00:00.000Z",
    "updatedAt": "2026-10-15T18:00:00.000Z"
  },
  {
    "slug": "fairview-slopes-strata-snow-removal-hills-access",
    "title": "Fairview Slopes Strata Snow Removal: Hills and Access",
    "blurb": "Plan Fairview Slopes strata snow removal around steep approaches, street closures, narrow access and pedestrian routes. Request a PlowWow site review…",
    "image": "/blog-images/fairview-slopes-strata-snow-removal-hills-access.jpg",
    "alt": "PlowWow mascot in a winter illustration of a sloping Vancouver residential street",
    "theme": "strata",
    "tags": [
      "Strata",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-14T22:00:00.000Z",
    "updatedAt": "2026-10-14T22:00:00.000Z"
  },
  {
    "slug": "kitsilano-strata-snow-removal-winter-contracts",
    "title": "Kitsilano Strata Snow Removal: A Winter Contract Checklist",
    "blurb": "Plan Kitsilano strata snow removal around sidewalks, entrance steps, parkade access and a clear seasonal contract with PlowWow…",
    "image": "/blog-images/kitsilano-strata-snow-removal-winter-contracts.jpg",
    "alt": "PlowWow mascot in an illustrative snowy Kitsilano neighbourhood scene",
    "theme": "strata",
    "tags": [
      "Strata",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-14T21:30:00.000Z",
    "updatedAt": "2026-10-14T21:30:00.000Z"
  },
  {
    "slug": "richmond-annual-commercial-strata-snow-removal-contracts",
    "title": "Richmond Snow Removal: Annual Contracts for Commercial & Strata Lots",
    "blurb": "Book priority snow removal for Richmond strip malls, commercial parking lots and stratas. Help shape PlowWow’s new route with an annual winter-service contract…",
    "image": "/blog-images/richmond-annual-commercial-strata-snow-removal-contracts.jpg",
    "alt": "Wow, the PlowWow mascot, beside a cleared commercial parking lot in a branded winter-service illustration",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-14T03:00:00.000Z",
    "updatedAt": "2026-10-14T03:00:00.000Z"
  },
  {
    "slug": "first-frost-fraser-valley-concrete-ice-control",
    "title": "First Frost, Fraser Valley: Protect Concrete and Plan Ice Control",
    "blurb": "Langley, Abbotsford, Maple Ridge, Mission and Aldergrove: prepare winter service and approved supplies for new and stamped concrete…",
    "image": "/blog-images/first-frost-fraser-valley-concrete-ice-control.jpg",
    "alt": "PlowWow planning diagram showing concrete identification, approved traction materials and repeat route inspections",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-12T19:00:00.000Z",
    "updatedAt": "2026-10-12T19:00:00.000Z"
  },
  {
    "slug": "new-westminster-snow-removal-assistance-seniors-2026",
    "title": "New Westminster Snow Help: An Accessible-Route Subsidy?",
    "blurb": "What could a New Westminster snow-assistance pilot cover? Explore accessible paths, existing sidewalk guidance and questions for city hall in 2026–27…",
    "image": "/blog-images/new-westminster-snow-removal-assistance-seniors-2026.jpg",
    "alt": "PlowWow Wow mascot with an illustrated winter property scene for New Westminster snow-assistance planning",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-08T17:00:00.000Z",
    "updatedAt": "2026-10-08T17:00:00.000Z"
  },
  {
    "slug": "port-moody-snow-stars-subsidy-winter-access-2026",
    "title": "Port Moody Snow Stars: Could a Snow Subsidy Add Support?",
    "blurb": "Port Moody Snow Stars recognizes helpful neighbours. Could a funded snow-assistance pilot add support? Explore route priorities and city hall questions…",
    "image": "/blog-images/port-moody-snow-stars-subsidy-winter-access-2026.jpg",
    "alt": "PlowWow Wow mascot with an illustrated winter property scene for Port Moody snow-assistance planning",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-08T17:00:00.000Z",
    "updatedAt": "2026-10-08T17:00:00.000Z"
  },
  {
    "slug": "richmond-snow-removal-subsidy-snow-angels-2026",
    "title": "Richmond Snow Removal Help: Could a Subsidy Fill the Gap?",
    "blurb": "Could Richmond add a snow-removal subsidy? Compare Snow Angels with Peterborough’s pilot and questions to ask city hall before winter 2026–27…",
    "image": "/blog-images/richmond-snow-removal-subsidy-snow-angels-2026.jpg",
    "alt": "PlowWow Wow mascot with an illustrated winter property scene for Richmond snow-assistance planning",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": true,
    "publishedAt": "2026-10-08T17:00:00.000Z",
    "updatedAt": "2026-10-08T17:00:00.000Z"
  },
  {
    "slug": "surrey-snow-removal-subsidy-seniors-strata-2026",
    "title": "Surrey Snow Subsidy: Seniors’ Support and Strata Responsibilities",
    "blurb": "Could Surrey test snow-removal assistance for seniors? Compare household support with strata contracts, practical access needs and questions for council…",
    "image": "/blog-images/surrey-snow-removal-subsidy-seniors-strata-2026.jpg",
    "alt": "PlowWow Wow mascot with an illustrated winter property scene for Surrey snow-assistance planning",
    "theme": "strata",
    "tags": [
      "Strata",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-08T17:00:00.000Z",
    "updatedAt": "2026-10-08T17:00:00.000Z"
  },
  {
    "slug": "burnaby-strata-winter-walkways-park-access",
    "title": "Burnaby Strata Snow Clearing: Slopes, Walkways and Park Access",
    "blurb": "Build a Burnaby strata snow and ice plan for sloped entrances, shaded walkways and park connections, with the local sidewalk deadline and contract checklist…",
    "image": "/blog-images/burnaby-strata-winter-walkways-park-access.jpg",
    "alt": "PlowWow editorial illustration for burnaby strata snow clearing: slopes, walkways and park access",
    "theme": "strata",
    "tags": [
      "Strata",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-07T20:00:00.000Z",
    "updatedAt": "2026-10-07T20:00:00.000Z"
  },
  {
    "slug": "langley-sidewalk-snow-removal-city-township-park-paths",
    "title": "Langley Sidewalk Snow Rules: City, Township and Park Paths",
    "blurb": "Compare Langley City and Township sidewalk snow deadlines. Plan commercial and strata walkways, park connections and winter service responsibilities…",
    "image": "/blog-images/langley-sidewalk-snow-removal-city-township-park-paths.jpg",
    "alt": "PlowWow editorial illustration for langley sidewalk snow rules: city, township and park paths",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-07T20:00:00.000Z",
    "updatedAt": "2026-10-07T20:00:00.000Z"
  },
  {
    "slug": "surrey-commercial-sidewalk-access-after-snow-plowing",
    "title": "Surrey Snow Plowing: Keep Commercial Sidewalk Access Open",
    "blurb": "Plan Surrey commercial sidewalk clearing after road plows pass. Address snowbanks, drainage, park connections and the 10 a.m. snow-removal requirement…",
    "image": "/blog-images/surrey-commercial-sidewalk-access-after-snow-plowing.jpg",
    "alt": "PlowWow editorial illustration for surrey snow plowing: keep commercial sidewalk access open",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-07T20:00:00.000Z",
    "updatedAt": "2026-10-07T20:00:00.000Z"
  },
  {
    "slug": "vancouver-sidewalk-snow-removal-connected-walking-routes",
    "title": "Vancouver Sidewalk Snow Removal: Connected Walking Routes",
    "blurb": "Plan Vancouver strata sidewalk snow removal, full-width clearance and park connections. Check the 10 a.m. rule and winter pedestrian access for 2026–27…",
    "image": "/blog-images/vancouver-sidewalk-snow-removal-connected-walking-routes.jpg",
    "alt": "PlowWow editorial illustration for vancouver sidewalk snow removal: connected walking routes",
    "theme": "citywide",
    "tags": [
      "Strata"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-07T20:00:00.000Z",
    "updatedAt": "2026-10-07T20:00:00.000Z"
  },
  {
    "slug": "lower-mainland-single-digit-weather-seasonal-snow-bookings-2026",
    "title": "Cool Nights: Lower Mainland Snow & Salt Bookings for 2026–27",
    "blurb": "Prepare for winter with PlowWow seasonal contracts, five-visit booking enquiries or single visits for salt, brine and plowing across the Lower Mainland…",
    "image": "/blog-images/_theme-storm.jpg",
    "alt": "PlowWow mascot at a cleared commercial parking lot illustrating winter service planning",
    "theme": "storm",
    "tags": [
      "De-Icing",
      "Weather",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-10-06T03:00:00.000Z",
    "updatedAt": "2026-10-06T03:00:00.000Z"
  },
  {
    "slug": "burnaby-commercial-strata-snow-equipment-2026-2027",
    "title": "Burnaby Snow Equipment for Stratas and Commercial Sites, 2026–27",
    "blurb": "Plan Burnaby commercial and strata snow equipment around slopes, parkade restrictions, sidewalks and parking stalls for winter 2026–2027…",
    "image": "/blog-images/burnaby-commercial-strata-snow-equipment-2026-2027.jpg",
    "alt": "A pickup with a front snow plow clearing an open ground-level commercial parking court with a separate parkade entrance in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-04T09:30:00.000Z",
    "updatedAt": "2026-10-04T09:30:00.000Z"
  },
  {
    "slug": "coquitlam-strata-snow-equipment-parking-stalls-2026-2027",
    "title": "Coquitlam Strata Snow Equipment and Stall Clearing, 2026–27",
    "blurb": "Choose snow equipment for Coquitlam townhouse stratas and commercial parking. Plan vehicle moves, walkway access and snow relocation for winter 2026–27…",
    "image": "/blog-images/coquitlam-strata-snow-equipment-parking-stalls-2026-2027.jpg",
    "alt": "A wheeled compact skid-steer loader with a snow attachment working in a vacant row of parking stalls beside imagined West Coast townhouses",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-04T09:30:00.000Z",
    "updatedAt": "2026-10-04T09:30:00.000Z"
  },
  {
    "slug": "langley-commercial-snow-equipment-loaders-2026-2027",
    "title": "Langley Commercial Snow Equipment: Trucks or Loaders, 2026–27",
    "blurb": "Compare plow trucks, skid steers and front-end loaders for Langley commercial lots and stratas, including full-stall clearing and hauling for winter 2026–27…",
    "image": "/blog-images/langley-commercial-snow-equipment-loaders-2026-2027.jpg",
    "alt": "A front-end wheel loader carrying snow low in its bucket across an open commercial lot toward a designated storage area away from loading doors",
    "theme": "commercial",
    "tags": [
      "Strata",
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-04T09:30:00.000Z",
    "updatedAt": "2026-10-04T09:30:00.000Z"
  },
  {
    "slug": "vancouver-strata-snow-equipment-sidewalks-parking-2026-2027",
    "title": "Vancouver Strata Snow Equipment: Sidewalks to Stalls, 2026–27",
    "blurb": "Choose ATV or UTV plows, trucks and compact loaders for Vancouver strata sidewalks and parking. Plan stall access and snow storage for winter 2026–27…",
    "image": "/blog-images/vancouver-strata-snow-equipment-sidewalks-parking-2026-2027.jpg",
    "alt": "A compact UTV with a front snow blade clearing a broad paved promenade beside an imagined Vancouver-style strata building",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-10-04T09:30:00.000Z",
    "updatedAt": "2026-10-04T09:30:00.000Z"
  },
  {
    "slug": "commercial-snow-storage-site-map",
    "title": "Where Will the Snow Go? A Commercial Snow-Storage Planning Guide",
    "blurb": "Mark snow-storage zones, protected access routes and overflow decisions before winter so commercial snow clearing has a practical destination for each push…",
    "image": "/blog-images/commercial-snow-storage-site-map.jpg",
    "alt": "Illustrative site map showing a candidate snow-storage area separated from the building entrance, pedestrian route and driveway sightlines",
    "theme": "commercial",
    "tags": [
      "Commercial"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-30T19:00:01.000Z",
    "updatedAt": "2026-09-30T19:00:01.000Z"
  },
  {
    "slug": "commercial-snow-equipment-site-access-guide",
    "title": "Truck Plow or Compact Equipment? Match Snow Clearing to Your Property",
    "blurb": "Plan commercial snow clearing around entrances, turning space, pedestrian routes and snow storage before choosing truck plows or compact equipment…",
    "image": "/blog-images/commercial-snow-equipment-site-access-guide.jpg",
    "alt": "Diagram separating a commercial property into open vehicle lanes, a constrained courtyard and pedestrian entrances, each requiring an equipment access review",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-30T19:00:00.000Z",
    "updatedAt": "2026-09-30T19:00:00.000Z"
  },
  {
    "slug": "commercial-snow-removal-after-service-checklist",
    "title": "Commercial Snow Removal: The After-Service Site Check",
    "blurb": "A practical after-service snow-removal checklist for commercial sites: review access, report blocked areas and coordinate follow-up with your contractor…",
    "image": "/blog-images/_theme-commercial.jpg",
    "alt": "PlowWow mascot on a cleared commercial parking area with snow along the edges",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-09-27T18:00:00.000Z",
    "updatedAt": "2026-09-27T18:00:00.000Z"
  },
  {
    "slug": "commercial-snow-removal-quote-site-information",
    "title": "Commercial Snow Removal: What to Include in a Quote Request",
    "blurb": "Help contractors quote your commercial snow removal accurately with site photos, access details, operating hours and a clear list of surfaces and services…",
    "image": "/blog-images/commercial-snow-removal-quote-site-information.jpg",
    "alt": "PlowWow mascot on a cleared commercial parking area with snow along the edges",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-26T15:00:01.000Z",
    "updatedAt": "2026-09-26T15:00:01.000Z"
  },
  {
    "slug": "metro-vancouver-strata-winter-readiness-checklist",
    "title": "Strata Winter Readiness Checklist",
    "blurb": "Prepare your Metro Vancouver strata for winter with a site map, access plan, clearing priorities and a practical handover checklist for snow removal…",
    "image": "/blog-images/metro-vancouver-strata-winter-readiness-checklist.jpg",
    "alt": "PlowWow mascot beside a cleared walkway at a snow-covered strata property",
    "theme": "strata",
    "tags": [
      "Strata"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-26T15:00:00.000Z",
    "updatedAt": "2026-09-26T15:00:00.000Z"
  },
  {
    "slug": "burnaby-commercial-snow-removal-parkade-hills-opening-plan",
    "title": "Burnaby Commercial Snow Removal: Ramps, Hills & Opening Plans",
    "blurb": "Plan Burnaby commercial snow removal around opening time, sloped parkade ramps, public entrances, loading access, drainage and overnight refreeze…",
    "image": "/blog-images/burnaby-commercial-snow-removal-parkade-hills-opening-plan.jpg",
    "alt": "Wow, the PlowWow mascot, beside a cleared Burnaby commercial parkade ramp and salted entrance before opening",
    "theme": "commercial",
    "tags": [
      "Commercial"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-22T22:01:40.000Z",
    "updatedAt": "2026-09-22T22:01:40.000Z"
  },
  {
    "slug": "langley-strata-snow-removal-cost-contract-checklist",
    "title": "Langley Strata Snow Removal Cost & Contract Checklist",
    "blurb": "A practical Langley strata snow-removal cost guide covering sidewalks, parking, ramps, salting, service triggers and the details needed for an accurate contract…",
    "image": "/blog-images/langley-strata-snow-removal-cost-contract-checklist.jpg",
    "alt": "Wow, the PlowWow mascot, reviewing a snow-removal checklist at a cleared Langley townhouse strata",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-22T22:01:40.000Z",
    "updatedAt": "2026-09-22T22:01:40.000Z"
  },
  {
    "slug": "campbell-heights-loading-dock-snow-plan",
    "title": "Campbell Heights Snow Plan for Loading Docks",
    "blurb": "Plan Campbell Heights industrial snow service for loading docks, truck lanes, employee parking, sidewalks, drainage and overnight ice control…",
    "image": "/blog-images/campbell-heights-loading-dock-snow-plan.jpg",
    "alt": "Wow, the PlowWow mascot, beside a cleared Campbell Heights industrial truck lane and loading docks",
    "theme": "citywide",
    "tags": [
      "Commercial"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-22T03:45:22.000Z",
    "updatedAt": "2026-09-22T03:45:22.000Z"
  },
  {
    "slug": "coquitlam-elevation-snow-ice-plan",
    "title": "Coquitlam Snow Plan for Hills and Refreeze",
    "blurb": "Plan Coquitlam snow and ice service for steep strata access, parkade ramps, sidewalks, elevation changes, drainage and overnight refreeze checks…",
    "image": "/blog-images/coquitlam-elevation-snow-ice-plan.jpg",
    "alt": "Wow, the PlowWow mascot, beside a cleared Coquitlam hillside strata ramp and parkade entrance",
    "theme": "citywide",
    "tags": [
      "Strata"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-22T03:45:22.000Z",
    "updatedAt": "2026-09-22T03:45:22.000Z"
  },
  {
    "slug": "burnaby-hills-parkade-snow-ice-plan",
    "title": "Burnaby Snow & Ice Plan for Hills and Parkade Ramps",
    "blurb": "Plan Burnaby strata and commercial snow service for steep grades, parkade ramps, sidewalks, drains and overnight refreeze without relying on last-minute calls…",
    "image": "/blog-images/burnaby-hills-parkade-snow-ice-plan.jpg",
    "alt": "Wow, the PlowWow mascot, beside a cleared Burnaby strata parkade ramp and pedestrian walkway",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-21T16:19:27.000Z",
    "updatedAt": "2026-09-21T16:19:27.000Z"
  },
  {
    "slug": "vancouver-sidewalk-snow-clearing-plan",
    "title": "Vancouver Snow Removal Plan: Sidewalks Before 10 a.m.",
    "blurb": "A practical Vancouver snow and ice plan for strata and commercial properties: sidewalks, catch basins, refreeze checks, service timing and documentation…",
    "image": "/blog-images/vancouver-sidewalk-snow-clearing-plan.jpg",
    "alt": "Wow, the PlowWow mascot, beside a cleared Vancouver sidewalk after wet coastal snow",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-09-21T16:19:27.000Z",
    "updatedAt": "2026-09-21T16:19:27.000Z"
  },
  {
    "slug": "willoughby-strata-commercial-snow-plowing",
    "title": "Willoughby Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Willoughby, Langley, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Willoughby strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-09-10T00:42:04.000Z",
    "updatedAt": "2026-09-10T00:42:04.000Z"
  },
  {
    "slug": "walnut-grove-strata-commercial-snow-plowing",
    "title": "Walnut Grove Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Walnut Grove, Langley, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Walnut Grove strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-09-10T00:38:40.000Z",
    "updatedAt": "2026-09-10T00:38:40.000Z"
  },
  {
    "slug": "campbell-heights-strata-commercial-snow-plowing",
    "title": "Campbell Heights Commercial Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Campbell Heights, Surrey, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Campbell Heights business park during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-09-10T00:35:20.000Z",
    "updatedAt": "2026-09-10T00:35:20.000Z"
  },
  {
    "slug": "port-kells-strata-commercial-snow-plowing",
    "title": "Port Kells Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Port Kells, Surrey, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Port Kells industrial park during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-09-10T00:24:39.000Z",
    "updatedAt": "2026-09-10T00:24:39.000Z"
  },
  {
    "slug": "pitt-meadows-strata-commercial-snow-plowing",
    "title": "Pitt Meadows Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Pitt Meadows, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Pitt Meadows strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-09-10T00:20:43.000Z",
    "updatedAt": "2026-09-10T00:20:43.000Z"
  },
  {
    "slug": "westwood-plateau-coquitlam-parking-lot-snow-removal",
    "title": "Westwood Plateau Coquitlam Parking Lot Snow Removal — PlowWow",
    "blurb": "Parking lot snow removal for Westwood Plateau, Coquitlam. Elevation-tuned dispatch, fixed seasonal pricing, photo + GPS logs. Book 2025–26 before capacity fills…",
    "image": "/blog-images/westwood-plateau-coquitlam-parking-lot-snow-removal.jpg",
    "alt": "PlowWow plow truck clearing a large Westwood Plateau parking lot during heavy Coquitlam snowfall",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.825Z",
    "updatedAt": "2026-07-29T03:38:17.825Z"
  },
  {
    "slug": "white-christmas-2025-burnaby",
    "title": "White Christmas 2025 Burnaby?",
    "blurb": "White Christmas Wishes & New Year Snow – Metrotown & Burnaby ❄️ Dreaming of a White Christmas in Metro Vancouver In Metro Vancouver, the idea of a white Christmas is a little like…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.825Z",
    "updatedAt": "2026-07-29T03:38:17.825Z"
  },
  {
    "slug": "white-rock-strata-commercial-snow-plowing",
    "title": "White Rock Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in White Rock, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/white-rock-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a White Rock strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.825Z",
    "updatedAt": "2026-07-29T03:38:17.825Z"
  },
  {
    "slug": "willingdon-heights-burnaby-commercial-snow-removal",
    "title": "Willingdon Heights Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Willingdon Heights Burnaby snow removal for Hastings-to-Brentwood strata, mixed-use commercial and BCIT commuter routes — 24/7 dispatch, seasonal packages…",
    "image": "/blog-images/willingdon-heights-burnaby-commercial-snow-removal.png",
    "alt": "Willingdon Heights snow removal — PlowWow mascot waving on a Willingdon Avenue at blue dawn with plowed lanes, snow-dusted mid-rise strata and BCIT campus lights in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.825Z",
    "updatedAt": "2026-07-29T03:38:17.825Z"
  },
  {
    "slug": "yaletown-vancouver-snow-removal",
    "title": "Yaletown Vancouver Snow Removal & Commercial Strata De-Icing",
    "blurb": "Yaletown snow removal for heritage-brick loft strata, Mainland Street patios, restaurant frontages, and False Creek commercial. 24/7 dispatch, seasonal packages, pet-safe de-icer…",
    "image": "/blog-images/yaletown-vancouver-snow-removal.png",
    "alt": "Yaletown Vancouver snow removal — PlowWow mascot waving on a plowed Mainland Street at blue dawn with snow-dusted heritage brick warehouses and False Creek in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.825Z",
    "updatedAt": "2026-07-29T03:38:17.825Z"
  },
  {
    "slug": "the-worlds-cutest-snow-removal-brand",
    "title": "The World’s Cutest Snow Removal Brand",
    "blurb": "Video Player 00:00 00:00 00:00 Elevate Your Snow Removal Business Join the PlowWow Revolution At PlowWow , we’re not a franchise — we believe in quality, not nonsense. We partner e…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.824Z",
    "updatedAt": "2026-07-29T03:38:17.824Z"
  },
  {
    "slug": "tsawwassen-snow-removal",
    "title": "Tsawwassen Snow Removal | South Delta Ice Control",
    "blurb": "Reliable snow removal and de-icing in Tsawwassen and South Delta — Beach Grove, English Bluff, Boundary Bay. 24/7 emergency response by PlowWow…",
    "image": "/blog-images/tsawwassen-snow-removal.jpg",
    "alt": "Quiet snow-dusted seaside street in Tsawwassen at sunset with BC Ferries terminal in the distance",
    "theme": "citywide",
    "tags": [
      "De-Icing",
      "Weather",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.824Z",
    "updatedAt": "2026-07-29T03:38:17.824Z"
  },
  {
    "slug": "victoria-fraserview-vancouver-strata-commercial-snow-removal",
    "title": "Victoria-Fraserview Vancouver Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Victoria-Fraserview Vancouver snow removal for strata, townhome and commercial properties — 24/7 dispatch, seasonal contracts, GPS-logged salt runs and pet…",
    "image": "/blog-images/victoria-fraserview-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving beside a plowed Victoria-Fraserview Vancouver street at blue dawn, snow-dusted trees and Vancouver landmarks in the background — Victoria-Fraserview Vancouver snow removal",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.824Z",
    "updatedAt": "2026-07-29T03:38:17.824Z"
  },
  {
    "slug": "west-end-vancouver-snow-removal",
    "title": "West End Vancouver Snow Removal & 24/7 Strata De-Icing",
    "blurb": "West End Vancouver snow removal for Davie, Denman and Robson strata towers, English Bay commercial, 24/7 dispatch, seasonal packages, GPS-logged salt runs, pet-safe de-icer…",
    "image": "/blog-images/west-end-vancouver-snow-removal.jpg",
    "alt": "West End Vancouver snow removal — PlowWow mascot waving on a freshly plowed Davie Street at blue dawn with snow-dusted mid-century towers and English Bay in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.824Z",
    "updatedAt": "2026-07-29T03:38:17.824Z"
  },
  {
    "slug": "west-vancouver-snow-removal",
    "title": "West Vancouver Snow Removal | Hillside Specialists",
    "blurb": "Luxury hillside snow removal and ice control in West Vancouver — British Properties, Caulfeild, Ambleside, Dundarave, Eagle Harbour. 24/7 by PlowWow…",
    "image": "/blog-images/west-vancouver-snow-removal.jpg",
    "alt": "Luxury West Vancouver hillside home with snow-dusted cedars and an ocean view, plowed driveway in foreground",
    "theme": "citywide",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.824Z",
    "updatedAt": "2026-07-29T03:38:17.824Z"
  },
  {
    "slug": "westridge-burnaby-strata-commercial-snow-removal",
    "title": "Westridge Burnaby Strata & Commercial Snow Removal",
    "blurb": "Westridge Burnaby strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/westridge-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a plowed Westridge Burnaby hillside street at blue dawn with Burrard Inlet, refinery lights and Douglas-fir stands in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.824Z",
    "updatedAt": "2026-07-29T03:38:17.824Z"
  },
  {
    "slug": "squamish-snow-removal",
    "title": "Squamish Snow Removal | Sea-to-Sky Plowing",
    "blurb": "PlowWow handles Squamish snow plowing, salting, and 24/7 ice control across Garibaldi Highlands, Valleycliffe, Brackendale, and the Sea-to-Sky corridor…",
    "image": "/blog-images/squamish-snow-removal.jpg",
    "alt": "Squamish commercial plaza freshly plowed with the Stawamus Chief mountain in the background",
    "theme": "citywide",
    "tags": [
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "steveston-snow-removal",
    "title": "Steveston Snow Removal",
    "blurb": "Professional Steveston snow removal by PlowWow. 24/7 emergency plowing and de-icing for residential, strata, and commercial properties in South Richmond…",
    "image": "/blog-images/steveston-snow-removal.jpg",
    "alt": "Snow-dusted Steveston village street with historic fishing boats in the harbor at dawn",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "De-Icing",
      "Weather",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "strata-seasonal-snow-contracts-bc-cost-breakdown",
    "title": "BC Strata Seasonal Snow Contracts — Cost Breakdown 2026",
    "blurb": "Most small-to-mid-size BC strata snow contracts budget about $3,000–$8,000 per season. See how walkways, ramps, parking, service triggers and de-icer choice affect the quote…",
    "image": "/blog-images/strata-seasonal-snow-contracts-bc-cost-breakdown.jpg",
    "alt": "Wow mascot standing alone on a freshly plowed Metro Vancouver strata townhouse driveway with tidy salted walkways, mailbox kiosk and evergreens in the background under a bright winter sky",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "strata-snow-removal-vancouver-apartment-buildings-condos-24-7-service",
    "title": "Strata Snow Removal Vancouver | Apartment Buildings & Condos | 24/7 Service",
    "blurb": "Strata Snow Removal Vancouver | Apartment Buildings & Condos | 24/7 Service | PlowWow Snow Removal and De-Ice Management Wow@plowwow.com Facebook X Instagram RSS Facebook X Instagr…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "Image 3: PlowWow Snow Removal and De-Ice Management",
    "theme": "strata",
    "tags": [
      "Strata"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "strathcona-east-vancouver-snow-removal",
    "title": "Strathcona East Vancouver Snow Removal",
    "blurb": "Heritage-home driveways, narrow lanes, mixed-use lofts, and Port-adjacent commercial lots cleared with care — no salt on heritage stone, full photo logs…",
    "image": "/blog-images/strathcona-east-vancouver-snow-removal.jpg",
    "alt": "Strathcona East Vancouver snow removal — PlowWow crew clearing a snowy heritage-home walkway and narrow rear lane in historic Strathcona with brightly painted Victorian houses and the downtown Vancouver skyline behind",
    "theme": "citywide",
    "tags": [
      "Commercial",
      "Residential",
      "De-Icing"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "suncrest-burnaby-snow-removal",
    "title": "Suncrest Burnaby Snow Removal",
    "blurb": "Residential driveways, walk-ups, small strata, and Royal Oak commuter-lot service. Per-visit, monthly, and seasonal plans — guaranteed completion windows…",
    "image": "/blog-images/suncrest-burnaby-snow-removal.jpg",
    "alt": "Suncrest Burnaby snow removal — PlowWow operator shoveling and salting the front walk of a snowy character home on a quiet residential street in Suncrest at sunrise",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Residential",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "sunset-vancouver-strata-commercial-snow-removal",
    "title": "Sunset Vancouver Strata & Commercial Snow Removal",
    "blurb": "Sunset Vancouver strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/sunset-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a snowy Sunset Vancouver residential street at blue dawn with the Sunset Community Centre banner and Fraser Street storefronts in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "surrey-strata-commercial-snow-plowing",
    "title": "Surrey Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Surrey, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/surrey-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Surrey strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "terra-nova-richmond-strata-commercial-snow-removal",
    "title": "Terra Nova Richmond Strata Snow Removal",
    "blurb": "Terra Nova Richmond snow removal for waterfront strata and townhome complexes — wind-exposed dispatch, seasonal contracts and GPS-logged pet-safe de-icing…",
    "image": "/blog-images/terra-nova-richmond-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot standing on a plowed Terra Nova Richmond waterfront pathway at blue dawn with snow-dusted dyke trail, salt marsh grasses and the Gulf of Georgia horizon behind",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.823Z",
    "updatedAt": "2026-07-29T03:38:17.823Z"
  },
  {
    "slug": "snow-removal-renfrew-heights",
    "title": "Serving Renfrew Heights & East Vancouver",
    "blurb": "Serving Renfrew Heights & East Vancouver | PlowWow Snow Removal and De-Ice Management Wow@plowwow.com Facebook X Instagram RSS Facebook X Instagram RSS Home About Residential Comme…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.822Z",
    "updatedAt": "2026-07-29T03:38:17.822Z"
  },
  {
    "slug": "snow-removal-services-in-edmonds-burnaby-fast-reliable-on-demand",
    "title": "Snow Removal Services in Edmonds, Burnaby – Fast, Reliable & On-Demand",
    "blurb": "Reliable Snow Management Services for Edmonds Ensure your property is safe and accessible all winter long with our comprehensive snow removal solutions. …",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: Screen Shot 2025-10-12 at 4.08.02 PM",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.822Z",
    "updatedAt": "2026-07-29T03:38:17.822Z"
  },
  {
    "slug": "snow-removal-services-in-killarney-vancouver",
    "title": "Snow Removal Services in Killarney, Vancouver",
    "blurb": "Facebook X Instagram RSS Home About Residential Commercial Service Areas Services Marketing Contact Get Quote Snow Removal Management System App Select Page Experience seamless sno…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.822Z",
    "updatedAt": "2026-07-29T03:38:17.822Z"
  },
  {
    "slug": "snow-removal-vancouver-bc-reliable-residential-commercial-service-plow-wow",
    "title": "Snow Removal in Vancouver, BC | Visit Costs and Booking Options",
    "blurb": "Compare Vancouver snow removal costs for a five-visit booking, a single call or seasonal service. See when salting, stairs and driveways cost extra…",
    "image": "/blog-images/_theme-commercial.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed and salted Metro Vancouver commercial retail parking lot with safety cone and tidy snow banks",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Residential",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.822Z",
    "updatedAt": "2026-07-29T03:38:17.822Z"
  },
  {
    "slug": "snow-removal-west-side-vancouver",
    "title": "Snow Removal West Side Vancouver",
    "blurb": "West Side Vancouver Snow Removal Common Questions About Our Snow Removal Services u We conduct thorough pre-season assessments to identify sensitive areas. Our team uses state-of-t…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: Screen Shot 2025-10-12 at 4.08.02 PM",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.822Z",
    "updatedAt": "2026-07-29T03:38:17.822Z"
  },
  {
    "slug": "south-cambie-vancouver-strata-commercial-snow-removal",
    "title": "South Cambie Vancouver Strata & Commercial Snow Removal",
    "blurb": "South Cambie Vancouver strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/south-cambie-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a snowy South Cambie Vancouver residential street at blue dawn with local strata townhomes and Cambie Street between 41st and King Edward in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.822Z",
    "updatedAt": "2026-07-29T03:38:17.822Z"
  },
  {
    "slug": "south-slope-burnaby-strata-commercial-snow-removal",
    "title": "South Slope Burnaby Strata & Commercial Snow Removal",
    "blurb": "South Slope Burnaby strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/south-slope-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a freshly plowed South Slope Burnaby hillside street at blue dawn with Fraser River valley lights below and snow-lined cedar hedges",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.822Z",
    "updatedAt": "2026-07-29T03:38:17.822Z"
  },
  {
    "slug": "sperling-duthie-burnaby-strata-commercial-snow-removal",
    "title": "Sperling-Duthie Burnaby Snow Removal",
    "blurb": "Sperling-Duthie Burnaby snow removal — Burnaby Mountain elevation, SFU commuter access, strata townhomes and character homes. Seasonal contracts, GPS logs, pet-safe de-icer…",
    "image": "/blog-images/sperling-duthie-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "Wow mascot standing alone on a plowed Sperling-Duthie Burnaby hillside street with snow-covered mid-century homes and the forested slope of Burnaby Mountain rising in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.822Z",
    "updatedAt": "2026-07-29T03:38:17.822Z"
  },
  {
    "slug": "sardis-chilliwack-strata-commercial-snow-removal",
    "title": "Sardis Chilliwack Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Sardis Chilliwack snow removal for Vedder Road retail, Garrison Crossing strata and Cottonwood commercial — 24/7 dispatch, seasonal contracts, freezing-rain response…",
    "image": "/blog-images/sardis-chilliwack-strata-commercial-snow-removal.jpg",
    "alt": "Sardis Chilliwack snow removal — PlowWow mascot waving on a Sardis Vedder Road at blue dawn with plowed lanes, snow-dusted Garrison Crossing townhomes and Mount Cheam behind",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "seafair-richmond-strata-commercial-snow-removal",
    "title": "Seafair Richmond Strata & Commercial Snow Removal",
    "blurb": "Seafair Richmond strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/seafair-richmond-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a snowy Seafair Richmond residential street at blue dawn with local strata townhomes and Railway Avenue and Francis Road in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "sfu-burnaby-snow-removal",
    "title": "SFU Burnaby snow removal",
    "blurb": "Comprehensive Snow Management Solutions Your Strata's Winter Care Experts Ensure your property remains safe and accessible all winter long with our dedicated snow removal services…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "shaughnessy-snow-removal",
    "title": "Shaughnessy Snow Removal",
    "blurb": "Shaughnessy's Premier Snow Management Solutions Experience unparalleled snow removal services tailored for the prestigious estates of Shaughnessy. Our expertise ensures your proper…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: plowwow snow removing service image",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "shaughnessy-vancouver-snow-removal",
    "title": "Shaughnessy Vancouver Snow Removal",
    "blurb": "Shaughnessy snow removal & de-icing for heritage estates, long tree-lined driveways, and luxury strata. 60-minute response, salt-safe for stone, 24/7 monitoring…",
    "image": "/blog-images/shaughnessy-vancouver-snow-removal.jpg",
    "alt": "PlowWow husky mascot waving on a freshly plowed tree-lined Shaughnessy boulevard at blue dawn with snow-dusted heritage mansions and mature chestnut trees",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Residential",
      "De-Icing"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "silver-valley-maple-ridge",
    "title": "Snow Removal Silver Valley Maple Ridge",
    "blurb": "Facebook X Instagram RSS Home About Residential Commercial Service Areas Services Marketing Contact Get Quote Snow Removal Management System App Select Page Mountain Snow Removal S…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "silver-valley-maple-ridge-strata-snow-removal",
    "title": "Silver Valley Maple Ridge Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Silver Valley Maple Ridge snow removal for hillside strata, Foreman Drive townhomes and 232nd Street commercial — 24/7 dispatch, elevation-aware seasonal contracts…",
    "image": "/blog-images/silver-valley-maple-ridge-strata-snow-removal.jpg",
    "alt": "Silver Valley Maple Ridge snow removal — PlowWow mascot waving on a Silver Valley hillside townhome complex at blue dawn with plowed steep driveway, snow-covered cedars and Golden Ears mountains behind",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "silverdale-mission-strata-commercial-snow-removal",
    "title": "Silverdale Mission Strata & Commercial Snow Removal",
    "blurb": "Silverdale Mission strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/silverdale-mission-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a snowy Silverdale Mission residential street at blue dawn with local strata townhomes and Lougheed Highway west of Nelson Street in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "skid-steer-snow-removal-in-langley-bc",
    "title": "Skid Steer Snow Removal in Langley, BC",
    "blurb": "Video Player 00:00 00:00 00:00 Efficient Snow Removal Solutions Expert Skid Steer Snow Removal in Langley Experience the ultimate in snow clearing with our professional skid steer…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "snow-removal-in-burquitlam",
    "title": "Snow Removal in Burquitlam",
    "blurb": "Comprehensive Snow Management Solutions for Burquitlam Discover tailored snow removal services designed to keep your property safe and accessible throughout the winter season. Burq…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "snow-removal-kensington-prairie",
    "title": "Snow Removal Kensington Prairie",
    "blurb": "Facebook X Instagram RSS Home About Residential Commercial Service Areas Services Marketing Contact Get Quote Snow Removal Management System App Select Page Professional Snow Remov…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.821Z",
    "updatedAt": "2026-07-29T03:38:17.821Z"
  },
  {
    "slug": "promontory-chilliwack-strata-snow-removal",
    "title": "Promontory Chilliwack Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Promontory Chilliwack snow removal for hillside strata, Thom Creek Ranch townhomes and Teskey Way commercial — 24/7 dispatch, elevation-aware seasonal packages…",
    "image": "/blog-images/promontory-chilliwack-strata-snow-removal.jpg",
    "alt": "Promontory Chilliwack snow removal — PlowWow mascot waving on a Promontory Chilliwack hillside strata cul-de-sac at blue dawn with plowed steep driveway and snow-covered Cheam Range valley view",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "queensborough-new-westminster-strata-commercial-snow-removal",
    "title": "Queensborough New Westminster Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Queensborough New Westminster snow removal for strata, retail and commercial — 24/7 dispatch, GPS-logged salt runs, pet-safe de-icer, fixed seasonal contracts…",
    "image": "/blog-images/queensborough-new-westminster-strata-commercial-snow-removal.jpg",
    "alt": "Queensborough New Westminster snow removal — PlowWow mascot waving on a plowed Ewen Avenue sidewalk with snow-dusted townhomes and the Queensborough Bridge at blue-hour dawn",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "ranch-park-coquitlam-strata-commercial-snow-removal",
    "title": "Ranch Park Coquitlam Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Ranch Park Coquitlam snow removal for strata and townhome properties — 24/7 dispatch, seasonal contracts, GPS-logged salt runs and pet-safe de-icer…",
    "image": "/blog-images/ranch-park-coquitlam-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving beside a plowed Ranch Park Coquitlam street at blue dawn, snow-dusted trees and Coquitlam landmarks in the background — Ranch Park Coquitlam snow removal",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "record-snow-falls-in-bc",
    "title": "Record Snow Falls In BC",
    "blurb": "❄️ Brace for Winter, Greater Vancouver — Plow Wow Keeps You Ready! Metro Vancouver residents, winter 2026 is shaping up to be more active than recent years! After a relatively mild…",
    "image": "/blog-images/_theme-storm.jpg",
    "alt": "PlowWow Wow mascot alone on a freshly cleared Metro Vancouver road during a light Pineapple Express snowfall with plow tracks and evergreens",
    "theme": "storm",
    "tags": [
      "Liability",
      "Weather"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "renfrew-collingwood-vancouver-strata-commercial-snow-removal",
    "title": "Renfrew-Collingwood Vancouver Snow Removal",
    "blurb": "Renfrew-Collingwood snow removal for East Vancouver stratas, mixed-use walk-ups and Kingsway retail — SkyTrain-station sidewalks, laneway access, GPS-logged salt runs, seasonal pri…",
    "image": "/blog-images/renfrew-collingwood-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "Wow mascot standing alone on a plowed Renfrew-Collingwood East Vancouver residential street with the elevated SkyTrain Millennium Line guideway and snow-dusted character homes in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "richmond-strata-commercial-snow-plowing",
    "title": "Richmond Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Richmond, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/richmond-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Richmond strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "riley-park-vancouver-strata-commercial-snow-removal",
    "title": "Riley Park Vancouver Strata & Commercial Snow Removal",
    "blurb": "Riley Park Vancouver strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/riley-park-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a plowed Riley Park Vancouver street at blue dawn with heritage homes, cherry trees and Nat Bailey Stadium in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "river-springs-coquitlam-strata-commercial-snow-removal",
    "title": "River Springs Coquitlam Snow Removal & 24/7 Strata/Commercial",
    "blurb": "River Springs Coquitlam snow removal for hillside strata and townhome properties — 24/7 dispatch, seasonal contracts, GPS-logged salt runs and pet-safe de…",
    "image": "/blog-images/river-springs-coquitlam-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving beside a plowed River Springs Coquitlam street at blue dawn, snow-dusted trees and Coquitlam landmarks in the background — River Springs Coquitlam snow removal",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "sapperton-new-westminster",
    "title": "Sapperton New Westminster",
    "blurb": "Winter Safety Simplified Reliable Snow Removal in Sapperton Ensure your property remains safe and accessible all winter long with our expert snow removal services. From residential…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.820Z",
    "updatedAt": "2026-07-29T03:38:17.820Z"
  },
  {
    "slug": "occupiers-liability-act-bc-slip-fall-property-manager-guide",
    "title": "BC Occupiers Liability Act & Slip Claims — Manager Playbook",
    "blurb": "The BC Occupiers Liability Act and winter slip claims — the exact duty, the reasonableness standard and the paper trail that defends a strata or commercial landlord…",
    "image": "/blog-images/occupiers-liability-act-bc-slip-fall-property-manager-guide.jpg",
    "alt": "Wow mascot standing alone on a plowed and salted commercial storefront sidewalk with a safety cone, brick facade retail window and neat snow banks beside it in bright winter light",
    "theme": "residential",
    "tags": [
      "Strata",
      "Commercial",
      "Liability"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "pet-safe-de-icer-vs-rock-salt-metro-vancouver-guide",
    "title": "Pet-Safe De-Icer vs Rock Salt: Metro Vancouver 2026 Guide",
    "blurb": "Pet-safe de-icer vs rock salt in Metro Vancouver — chemistry, temperature range, concrete damage, paw safety, cost per square metre and what strata councils should actually buy in…",
    "image": "/blog-images/pet-safe-de-icer-vs-rock-salt-metro-vancouver-guide.jpg",
    "alt": "Wow mascot standing alone on a plowed Metro Vancouver residential sidewalk with pet-safe de-icing granules scattered on the concrete and the North Shore mountains visible in the background",
    "theme": "citywide",
    "tags": [
      "Strata",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "plow-wow-cutest-snow-removal-brand-marketing-platform",
    "title": "The Cutest Snow Removal Brand in the World is Changing Snow Removal Marketing Forever",
    "blurb": "Challenge for the Cutest Snow Removal Brand Join the revolution that’s reshaping the snow removal industry with unmatched brand identity and strategic market positioning. Revolutio…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "plow-wow-snow-removal-kerrisdale-vancouver-luxury-homes-strata-specialist",
    "title": "Plow Wow Snow Removal Kerrisdale Vancouver | Luxury Homes & Strata Specialist",
    "blurb": "Facebook X Instagram RSS Home About Residential Commercial Service Areas Services Marketing Contact Get Quote Snow Removal Management System App Select Page Luxury Snow Removal Ser…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "strata",
    "tags": [
      "Strata",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "point-grey-vancouver-snow-removal",
    "title": "Point Grey Vancouver Snow Removal",
    "blurb": "Point Grey snow removal & de-icing for cliff-edge estates, NW Marine Drive, UBC-adjacent strata, and West 10th retail. 60-minute response, salt-safe for stone…",
    "image": "/blog-images/point-grey-vancouver-snow-removal.jpg",
    "alt": "PlowWow husky mascot waving on a freshly plowed Point Grey Vancouver street with English Bay and the North Shore mountains in the distance and modernist cliff-edge homes nearby",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "port-coquitlam-strata-commercial-snow-plowing",
    "title": "Port Coquitlam Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Port Coquitlam, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/port-coquitlam-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Port Coquitlam strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "port-moody-strata-commercial-snow-plowing",
    "title": "Port Moody Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Port Moody, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/port-moody-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Port Moody strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "professional-snow-removal-ice-management-for-vancouver-bc-strata-properties",
    "title": "Professional Snow Removal & Ice Management for Vancouver BC Strata Properties",
    "blurb": "Transparent Seasonal Pricing You Can Trust When Vancouver’s unpredictable winter weather strikes, strata councils need reliable snow removal and ice manage…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "PlowWow Wow mascot alone in front of a Metro Vancouver strata condominium building on a bright plowed sidewalk with snow-dusted evergreens",
    "theme": "strata",
    "tags": [
      "Strata",
      "Weather",
      "Contracts"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "professional-snow-removal-in-middle-gate-burnaby",
    "title": "Professional Snow Removal in Middle Gate, Burnaby",
    "blurb": "Reliable Snow Removal Services in Middle Gate Professional Snow Removal in Middle Gate, Burnaby Middle Gate residents and business owners know that winter…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [
      "Commercial"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.819Z",
    "updatedAt": "2026-07-29T03:38:17.819Z"
  },
  {
    "slug": "middlegate-snow-removal-burnaby",
    "title": "Middlegate Snow Removal Burnaby",
    "blurb": "Middlegate Snow Removal Burnaby | PlowWow Snow Removal and De-Ice Management Wow@plowwow.com Facebook X Instagram RSS Facebook X Instagram RSS Home About Residential Commercial Ser…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.818Z",
    "updatedAt": "2026-07-29T03:38:17.818Z"
  },
  {
    "slug": "mission-strata-commercial-snow-plowing",
    "title": "Mission Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Mission, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/mission-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Mission strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.818Z",
    "updatedAt": "2026-07-29T03:38:17.818Z"
  },
  {
    "slug": "montecito-burnaby-strata-commercial-snow-removal",
    "title": "Montecito Burnaby Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Montecito Burnaby snow removal for hillside strata and townhome properties — 24/7 dispatch, seasonal contracts, GPS-logged salt runs and pet-safe de-icer…",
    "image": "/blog-images/montecito-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving beside a plowed Montecito Burnaby street at blue dawn, snow-dusted trees and Burnaby landmarks in the background — Montecito Burnaby snow removal",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.818Z",
    "updatedAt": "2026-07-29T03:38:17.818Z"
  },
  {
    "slug": "mount-pleasant-east-vancouver-snow-removal",
    "title": "Mount Pleasant East Vancouver Snow Removal",
    "blurb": "Restaurant and brewery storefronts, mid-rise strata, creative-office buildings, and tight-lot retail cleared and salted before open. Photo + GPS logs for every visit…",
    "image": "/blog-images/mount-pleasant-east-vancouver-snow-removal.jpg",
    "alt": "Mount Pleasant East Vancouver snow removal — PlowWow crew salting the snow-covered sidewalk in front of a Main Street brewery and brick storefront at dawn",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.818Z",
    "updatedAt": "2026-07-29T03:38:17.818Z"
  },
  {
    "slug": "new-westminster-strata-commercial-snow-plowing",
    "title": "New Westminster Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in New Westminster, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/new-westminster-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a New Westminster strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.818Z",
    "updatedAt": "2026-07-29T03:38:17.818Z"
  },
  {
    "slug": "north-vancouver-snow-removal",
    "title": "North Vancouver Snow Removal & De-Icing",
    "blurb": "PlowWow delivers 24/7 snow plowing, salting, and de-icing across North Vancouver — Lynn Valley, Edgemont, Deep Cove, Lonsdale, and Capilano…",
    "image": "/blog-images/north-vancouver-snow-removal.jpg",
    "alt": "PlowWow plow truck clearing a snowy North Vancouver residential street at dawn with snow-covered cedars",
    "theme": "citywide",
    "tags": [
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.818Z",
    "updatedAt": "2026-07-29T03:38:17.818Z"
  },
  {
    "slug": "now-removal-arbutus",
    "title": "Snow Removal in Arbutus,",
    "blurb": "Keeping Arbutus Accessible All Winter Professional Snow Removal Services Ensure your property remains safe and accessible with our expert snow removal solutions tailored for Arbutu…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.818Z",
    "updatedAt": "2026-07-29T03:38:17.818Z"
  },
  {
    "slug": "oakridge-vancouver-snow-removal",
    "title": "Oakridge Vancouver Snow Removal",
    "blurb": "Oakridge snow removal for strata towers, low-rise condos, Oakridge Centre retail and Cambie corridor commercial. Guaranteed 60-minute response, GPS logs, pet-safe de-icer…",
    "image": "/blog-images/oakridge-vancouver-snow-removal.jpg",
    "alt": "Oakridge Vancouver snow removal — PlowWow mascot waving in front of a freshly plowed low-rise strata complex driveway at blue-hour, snow-dusted evergreens and warm street lamps along the Cambie corridor",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.818Z",
    "updatedAt": "2026-07-29T03:38:17.818Z"
  },
  {
    "slug": "lougheed-town-centre-burnaby-snow-removal",
    "title": "Lougheed Town Centre Burnaby Snow Removal",
    "blurb": "Pre-open mall lot clearing, SkyTrain-adjacent strata towers, mixed-use podium decks, and 24/7 dispatch when North Road ices over…",
    "image": "/blog-images/lougheed-town-centre-burnaby-snow-removal.jpg",
    "alt": "Lougheed Town Centre snow removal — PlowWow plow truck clearing a snowy commercial parking lot at the corner of Lougheed Highway and North Road in north Burnaby at dawn",
    "theme": "citywide",
    "tags": [
      "Strata"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "lynn-valley-snow-removal",
    "title": "Lynn Valley Snow Removal",
    "blurb": "Reliable 24/7 Lynn Valley snow removal by PlowWow. We offer strata, commercial, and residential snow plowing and de-icing across the North Shore snow belt…",
    "image": "/blog-images/lynn-valley-snow-removal.jpg",
    "alt": "PlowWow plow truck clearing a snowy Lynn Valley residential street with cedar trees and North Shore mountains behind",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "maillardville-coquitlam-commercial-snow-removal",
    "title": "Maillardville Coquitlam Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Maillardville Coquitlam snow removal for Brunette-Marmont strata, francophone heritage retail and Coquitlam River commercial — 24/7 dispatch, seasonal packages…",
    "image": "/blog-images/maillardville-coquitlam-commercial-snow-removal.jpg",
    "alt": "Maillardville Coquitlam snow removal — PlowWow mascot waving on a Maillardville Brunette Avenue at blue dawn with plowed heritage francophone storefronts and snow-dusted Place des Arts",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "maple-ridge-strata-commercial-snow-plowing",
    "title": "Maple Ridge Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Maple Ridge, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/maple-ridge-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Maple Ridge strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "marpole-vancouver-snow-removal",
    "title": "Marpole Vancouver Snow Removal",
    "blurb": "Marpole snow removal for Granville Street retail, walk-up apartments, Marine Drive commercial, and residential driveways. 60-minute response, GPS logs, pet-safe de-icer…",
    "image": "/blog-images/marpole-vancouver-snow-removal.jpg",
    "alt": "Marpole Vancouver snow removal — PlowWow mascot waving in front of plowed and salted sidewalks along Granville Street with lit-up storefronts and falling snow",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "metro-vancouver-winter-weather-pineapple-express-arctic-outflow",
    "title": "Metro Vancouver Winter Weather — Snow Emergency Patterns 2026",
    "blurb": "Metro Vancouver winter weather explained — Pineapple Express, Arctic outflow, freezing rain and convergence-zone snow, and how each triggers Lower Mainland snow emergencies…",
    "image": "/blog-images/metro-vancouver-winter-weather-pineapple-express-arctic-outflow.jpg",
    "alt": "Wow mascot standing alone on a plowed suburban Metro Vancouver street with a dramatic North Shore mountain snowscape and broken winter cloud cover in the background under bright daylight",
    "theme": "storm",
    "tags": [
      "Weather"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "metrotown-burnaby-strata-commercial-snow-removal",
    "title": "Metrotown Burnaby Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Metrotown Burnaby snow removal for strata towers, Kingsway retail and Metropolis at Metrotown perimeter — 24/7 dispatch, seasonal contracts, pet-safe de-icer…",
    "image": "/blog-images/metrotown-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "Metrotown Burnaby snow removal — PlowWow mascot waving on a Metropolis at Metrotown transit plaza at blue dawn with snow-dusted Sovereign and Metroplace towers behind a plowed Kingsway",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "metrotown-snow-removal-company",
    "title": "Metrotown Snow Removal Company",
    "blurb": "Why Metrotown Property Managers Trust PlowWow At PlowWow, we specialize in providing tailored snow removal solutions for Metrotown’s unique high-rise and multi-level structures. Ou…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "metrotown-strata-snow-removal",
    "title": "Metrotown Strata Snow Removal",
    "blurb": "Strata Snow Removal Metrotown | 24/7 Snow & Ice Control | Plow Wow ❄️ Plow Wow Strata Snow Removal in Metrotown, Burnaby 24/7 professional snow plowing, salting, and ice control fo…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "Image 1: Strata Snow Removal Metrotown by Plow Wow",
    "theme": "strata",
    "tags": [
      "Strata"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.817Z",
    "updatedAt": "2026-07-29T03:38:17.817Z"
  },
  {
    "slug": "highgate-burnaby-strata-snow-removal",
    "title": "Highgate Burnaby Strata Snow Removal",
    "blurb": "High-rise and townhome strata, underground parkade ramps, and retail-podium sidewalks cleared and salted before 7 a.m. — fixed seasonal pricing, full photo + GPS logs…",
    "image": "/blog-images/highgate-burnaby-strata-snow-removal.jpg",
    "alt": "Highgate Burnaby strata snow removal — PlowWow crew salting a snow-covered high-rise strata entrance and sidewalk along Kingsway in south Burnaby at sunrise",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-07-29T03:38:17.816Z"
  },
  {
    "slug": "how-to-grow-your-snow-removal-business-the-complete-guide-for-snow-contractors",
    "title": "How to Grow Your Snow Removal Business: The Complete Guide for Snow Contractors",
    "blurb": "How to Grow Your Snow Removal Business: The Complete Guide for Snow Contractors | PlowWow Snow Removal and De-Ice Management Wow@plowwow.com Facebook X Instagram RSS Facebook X Ins…",
    "image": "/blog-images/_theme-commercial.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-07-29T03:38:17.816Z"
  },
  {
    "slug": "ironwood-richmond-strata-commercial-snow-removal",
    "title": "Ironwood Richmond Snow Removal for Retail & Strata",
    "blurb": "Ironwood Richmond snow removal for big-box retail, strip malls and townhome stratas — pre-6 a.m. clears, GPS-logged salt runs, pet-safe de-icer, fixed seasonal pricing…",
    "image": "/blog-images/ironwood-richmond-strata-commercial-snow-removal.jpg",
    "alt": "Wow mascot standing alone in a freshly plowed Ironwood Richmond big-box retail parking lot with the Ironwood Plaza storefront and empty snow-cleared drive lanes in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-07-29T03:38:17.816Z"
  },
  {
    "slug": "kensington-cedar-cottage-snow-removal",
    "title": "Kensington-Cedar Cottage East Vancouver Snow Removal",
    "blurb": "Single-family driveways, character-home walkways, and small strata along Kingsway and Victoria Drive. Per-visit, monthly, and seasonal plans — all sidewalks bylaw-compliant…",
    "image": "/blog-images/kensington-cedar-cottage-snow-removal.jpg",
    "alt": "Kensington-Cedar Cottage East Vancouver snow removal — PlowWow operator clearing a snow-covered driveway and front walk of a Vancouver character home on a quiet tree-lined residential street",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Residential",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-07-29T03:38:17.816Z"
  },
  {
    "slug": "kensington-cedar-cottage-vancouver-strata-commercial-snow-removal",
    "title": "Kensington-Cedar Cottage Snow Removal Vancouver",
    "blurb": "Kensington-Cedar Cottage strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/kensington-cedar-cottage-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a plowed Kensington-Cedar Cottage street in Vancouver at blue dawn with character homes, snow-covered Trout Lake trees and Kingsway storefronts behind",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-07-29T03:38:17.816Z"
  },
  {
    "slug": "kerrisdale-strata-snow-removal-de-icing-services-plowwow-vancouver",
    "title": "Snow Removal in Kerrisdale Vancouver – PlowWow Keeps You Clear",
    "blurb": "Kerrisdale's Trusted Snow Management Experts Professional Strata Snow Removal & De-Icing Services Ensure the safety and accessibility of your property with PlowWow’s expert snow re…",
    "image": "/blog-images/_theme-strata.jpg",
    "alt": "PlowWow Wow mascot alone in front of a Metro Vancouver strata condominium building on a bright plowed sidewalk with snow-dusted evergreens",
    "theme": "strata",
    "tags": [
      "Strata",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-07-29T03:38:17.816Z"
  },
  {
    "slug": "kitsilano-vancouver-snow-removal",
    "title": "Kitsilano Vancouver Snow Removal",
    "blurb": "Request Kitsilano snow removal for strata, residential and commercial properties. Confirm the site scope, seasonal arrangement and route availability with PlowWow…",
    "image": "/blog-images/kitsilano-vancouver-snow-removal.jpg",
    "alt": "PlowWow Wow mascots in an illustrated snowy Kitsilano street scene",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-10-14T21:30:00.000Z"
  },
  {
    "slug": "ladner-delta-strata-commercial-snow-removal",
    "title": "Ladner Delta Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Ladner Delta snow removal for strata, retail and commercial — 24/7 dispatch, GPS-logged salt runs, pet-safe de-icer, fixed seasonal contracts…",
    "image": "/blog-images/ladner-delta-strata-commercial-snow-removal.jpg",
    "alt": "Ladner Delta snow removal — PlowWow mascot waving on a plowed Delta Street heritage-village sidewalk with snow-dusted shopfronts and farmland at blue-hour dawn",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-07-29T03:38:17.816Z"
  },
  {
    "slug": "langley-strata-commercial-snow-plowing",
    "title": "Langley Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Langley, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/langley-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Langley strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.816Z",
    "updatedAt": "2026-07-29T03:38:17.816Z"
  },
  {
    "slug": "fraserview-vancouver-snow-removal",
    "title": "Fraserview Vancouver Snow Removal",
    "blurb": "Fraserview snow removal for sloped residential streets, Killarney-edge townhomes, Fraserview Golf area, and Victoria Drive commercial. 60-minute response, GPS logs, pet-safe de-ice…",
    "image": "/blog-images/fraserview-vancouver-snow-removal.jpg",
    "alt": "Fraserview Vancouver snow removal — PlowWow mascot waving on a sloped Fraserview residential street with townhomes, freshly plowed pavement and the Fraserview Golf Course tree line in the distance at cold blue dawn",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "garden-city-richmond-strata-commercial-snow-removal",
    "title": "Garden City Richmond Strata & Commercial Snow Removal",
    "blurb": "Garden City Richmond snow removal — dense mid-rise strata corridor with 24/7 dispatch, seasonal contracts, GPS-logged salt runs and pet-safe de-icer…",
    "image": "/blog-images/garden-city-richmond-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a plowed Garden City Road in Richmond at blue dawn with snow-dusted mid-rise strata towers, boulevard trees and No. 3 Road skyline behind",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "gastown-vancouver-commercial-snow-removal",
    "title": "Gastown Vancouver Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Gastown Vancouver snow removal for cobblestone retail, heritage loft strata and Water Street restaurants — 24/7 dispatch, pet-safe de-icer, dawn service…",
    "image": "/blog-images/gastown-vancouver-commercial-snow-removal.jpg",
    "alt": "Gastown Vancouver snow removal — PlowWow mascot waving on a Water Street cobblestones at blue dawn with the steam clock, plowed sidewalks and snow-dusted heritage brick storefronts",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "government-road-burnaby-strata-commercial-snow-removal",
    "title": "Government Road Burnaby Snow Removal for Strata & Estates",
    "blurb": "Government Road Burnaby snow removal for large-lot estates, hillside stratas and Burnaby Lake business park — forecast-driven pre-clears, pet-safe de-icer, GPS-logged runs, fixed s…",
    "image": "/blog-images/government-road-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "Wow mascot standing alone on a plowed Government Road Burnaby forest-lined residential street with tall Douglas fir and cedar trees and snow-covered lots in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Weather",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "grandview-woodland-vancouver-strata-commercial-snow-removal",
    "title": "Grandview-Woodland Vancouver Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Grandview-Woodland Vancouver snow removal for strata and commercial properties — 24/7 dispatch, seasonal contracts, GPS-logged salt runs and pet-safe de-icer…",
    "image": "/blog-images/grandview-woodland-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving beside a plowed Grandview-Woodland Vancouver street at blue dawn, snow-dusted trees and Vancouver landmarks in the background — Grandview-Woodland Vancouver snow removal",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "hamilton-richmond-strata-commercial-snow-removal",
    "title": "Hamilton Richmond Snow Removal for Strata & Commercial",
    "blurb": "Hamilton Richmond snow removal — industrial-residential mix, 24/7 dispatch, seasonal strata and commercial contracts with GPS-logged salt runs and pet-safe de-icer…",
    "image": "/blog-images/hamilton-richmond-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot standing on a plowed Hamilton Richmond street at blue dawn with snow-dusted low-rise warehouses, townhomes and the Fraser River treeline behind",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "happy-new-year-metro-vancouver",
    "title": "Happy New Year Metro Vancouver",
    "blurb": "❄️ Vancouver Winter Alert — Snow Expected Around Jan 1–2, 2026 & Beyond Metro Vancouver residents — winter is officially on the horizon! After a mild Christmas season with possible…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "harbour-chines-coquitlam-strata-commercial-snow-removal",
    "title": "Harbour Chines Coquitlam Snow Removal for Strata & Estates",
    "blurb": "Harbour Chines Coquitlam snow removal for hillside strata, mid-century estates and neighbourhood retail — pre-6 a.m. clears, pet-safe de-icer, GPS-logged runs, fixed seasonal prici…",
    "image": "/blog-images/harbour-chines-coquitlam-strata-commercial-snow-removal.jpg",
    "alt": "Wow mascot standing alone on a plowed Harbour Chines Coquitlam hillside residential street with mid-century split-level homes and tall evergreens in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "hastings-sunrise-east-vancouver-snow-removal",
    "title": "Hastings-Sunrise East Vancouver Snow Removal",
    "blurb": "Residential driveways, character-home walkways, retail storefronts along Hastings Street, and PNE-area commercial lots — fast dispatch tied to live Vancouver forecasts…",
    "image": "/blog-images/hastings-sunrise-east-vancouver-snow-removal.jpg",
    "alt": "Hastings-Sunrise East Vancouver snow removal — PlowWow worker shoveling and salting a snow-covered character home sidewalk on a tree-lined East Hastings residential street at dawn",
    "theme": "citywide",
    "tags": [
      "Commercial",
      "Residential",
      "Weather"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "heritage-mountain",
    "title": "Heritage Mountain",
    "blurb": "Reliable Snow Removal Services Expert Snow Management for Burke Mountain Our specialized snow removal services ensure safe and accessible properties throughout the winter season on…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "PlowWow Wow mascot alone on a plowed Metro Vancouver hillside street with the North Shore mountains and downtown skyline in the background",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.815Z",
    "updatedAt": "2026-07-29T03:38:17.815Z"
  },
  {
    "slug": "east-cambie-richmond-strata-commercial-snow-removal",
    "title": "East Cambie Richmond Snow Removal for Industrial & Strata",
    "blurb": "East Cambie Richmond snow removal for light-industrial, distribution and townhome strata sites — pre-6 a.m. clears, GPS-logged salt runs, pet-safe de-icer, fixed seasonal pricing…",
    "image": "/blog-images/east-cambie-richmond-strata-commercial-snow-removal.jpg",
    "alt": "Wow mascot standing alone on a plowed East Cambie Richmond commercial road with light-industrial warehouses and low-rise townhome complexes and cleared parking lots in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.814Z",
    "updatedAt": "2026-07-29T03:38:17.814Z"
  },
  {
    "slug": "east-vancouver",
    "title": "East Vancouver Snow Removal for Lane Homes and Shared Walks",
    "blurb": "Plan sidewalk clearing for an East Vancouver corner lot, laneway house or shared entrance. See what to measure and how to request a quote…",
    "image": "/blog-images/_theme-residential.jpg",
    "alt": "PlowWow mascot on a cleared commercial parking lot with a safety cone and snow banks",
    "theme": "residential",
    "tags": [
      "Contracts"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.814Z",
    "updatedAt": "2026-07-29T03:38:17.814Z"
  },
  {
    "slug": "edgemont-village-north-vancouver-strata-commercial-snow-removal",
    "title": "Edgemont Village North Vancouver Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Edgemont Village North Vancouver snow removal for strata, retail and commercial — 24/7 dispatch, GPS-logged salt runs, pet-safe de-icer, fixed seasonal contracts…",
    "image": "/blog-images/edgemont-village-north-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "Edgemont Village North Vancouver snow removal — PlowWow mascot waving on a plowed Edgemont Boulevard sidewalk with snow-covered shops and the North Shore mountains at blue-hour dawn",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.814Z",
    "updatedAt": "2026-07-29T03:38:17.814Z"
  },
  {
    "slug": "edmonds-burnaby-strata-commercial-snow-removal",
    "title": "Edmonds Burnaby Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Edmonds Burnaby snow removal for Highgate and Edmonds Town Centre strata, Kingsway retail, seniors housing — 24/7 dispatch, seasonal contracts…",
    "image": "/blog-images/edmonds-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "Edmonds Burnaby snow removal — PlowWow mascot waving on a Edmonds SkyTrain plaza at blue dawn with snow-dusted mid-rise strata towers and a plowed Kingsway corridor",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.814Z",
    "updatedAt": "2026-07-29T03:38:17.814Z"
  },
  {
    "slug": "fairview-vancouver-strata-commercial-snow-removal",
    "title": "Fairview Vancouver Strata and Commercial Snow Removal",
    "blurb": "Request Fairview Vancouver strata and commercial snow removal. Review access, sidewalks, service scope and winter timing with PlowWow…",
    "image": "/blog-images/fairview-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot beside an illustrated snowy residential street on a Vancouver hillside",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.814Z",
    "updatedAt": "2026-10-14T22:00:00.000Z"
  },
  {
    "slug": "false-creek-vancouver-strata-snow-removal",
    "title": "False Creek Vancouver Snow Removal & 24/7 Strata/Commercial",
    "blurb": "False Creek Vancouver snow removal for Olympic Village, seawall strata towers and Cambie retail — 24/7 dispatch, seasonal packages, seawall-safe salt…",
    "image": "/blog-images/false-creek-vancouver-strata-snow-removal.jpg",
    "alt": "False Creek Vancouver snow removal — PlowWow mascot waving on a Olympic Village plaza at blue dawn with plowed seawall, snow-dusted glass strata towers and Science World geodesic dome",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.814Z",
    "updatedAt": "2026-07-29T03:38:17.814Z"
  },
  {
    "slug": "fleetwood-surrey-strata-commercial-snow-removal",
    "title": "Fleetwood Surrey Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Fleetwood Surrey snow removal for strata, retail and commercial — 24/7 dispatch, GPS-logged salt runs, pet-safe de-icer, fixed seasonal contracts…",
    "image": "/blog-images/fleetwood-surrey-strata-commercial-snow-removal.jpg",
    "alt": "Fleetwood Surrey snow removal — PlowWow mascot waving beside a plowed Fraser Highway strip-mall parking lot with salted sidewalks and snow-dusted evergreens at blue-hour dawn",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.814Z",
    "updatedAt": "2026-07-29T03:38:17.814Z"
  },
  {
    "slug": "fort-langley-snow-removal",
    "title": "Fort Langley Snow Removal",
    "blurb": "Looking for expert Fort Langley snow removal? PlowWow provides 24/7 commercial, strata, and residential snow plowing and de-icing across the Heritage Village…",
    "image": "/blog-images/fort-langley-snow-removal.jpg",
    "alt": "Historic Fort Langley main street covered in fresh snow with heritage buildings and string lights",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.814Z",
    "updatedAt": "2026-07-29T03:38:17.814Z"
  },
  {
    "slug": "does-it-snow-in-vancouver-weather-guide",
    "title": "Does It Snow in Vancouver? A Property Owner's Winter Weather Guide",
    "blurb": "Yes, Vancouver gets snow. Historical snowfall averages, worst-case winters, freezing-rain risk, and exactly how strata and commercial property owners should prepare…",
    "image": "/blog-images/does-it-snow-in-vancouver-weather-guide.jpg",
    "alt": "Snowy Vancouver skyline with the PlowWow mascot waving at blue dawn, English Bay in mid-ground and snow-capped North Shore mountains behind",
    "theme": "residential",
    "tags": [
      "Strata",
      "Commercial",
      "Liability",
      "Weather"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.813Z",
    "updatedAt": "2026-07-29T03:38:17.813Z"
  },
  {
    "slug": "downtown-vancouver-strata-commercial-snow-removal",
    "title": "Downtown Vancouver Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Downtown Vancouver snow removal for office towers, Robson retail and downtown strata — 24/7 dispatch, seasonal contracts, GPS-logged salt runs…",
    "image": "/blog-images/downtown-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "Downtown Vancouver snow removal — PlowWow mascot waving on a Robson Square at blue dawn with plowed sidewalks, snow-dusted downtown towers and Vancouver Art Gallery columns",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.813Z",
    "updatedAt": "2026-07-29T03:38:17.813Z"
  },
  {
    "slug": "dunbar-vancouver-snow-removal",
    "title": "Dunbar Vancouver Snow Removal",
    "blurb": "Dunbar snow removal & de-icing for character homes, West 41st storefronts, and Southlands-adjacent strata. 60-minute response, pet-safe salt, 24/7 dispatch…",
    "image": "/blog-images/dunbar-vancouver-snow-removal.jpg",
    "alt": "PlowWow husky mascot waving on a salted Dunbar Vancouver residential street at blue dawn with character craftsman homes and West 41st Avenue storefronts in the distance",
    "theme": "citywide",
    "tags": [
      "Strata",
      "De-Icing"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.813Z",
    "updatedAt": "2026-07-29T03:38:17.813Z"
  },
  {
    "slug": "eagle-ridge-coquitlam-strata-snow-removal",
    "title": "Eagle Ridge Coquitlam Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Eagle Ridge Coquitlam snow removal for hillside strata, Guildford Way commercial and Eagle Ridge Hospital corridor — 24/7 dispatch, seasonal packages…",
    "image": "/blog-images/eagle-ridge-coquitlam-strata-snow-removal.jpg",
    "alt": "Eagle Ridge Coquitlam snow removal — PlowWow mascot waving on a Eagle Ridge Coquitlam cul-de-sac at blue dawn with plowed hillside strata driveway and snow-dusted Eagle Ridge Hospital in the valley",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.813Z",
    "updatedAt": "2026-07-29T03:38:17.813Z"
  },
  {
    "slug": "commercial-snow-removal-burnaby",
    "title": "Commercial Snow Removal Burnaby: Parking, Ramps and Winter Routes",
    "blurb": "Plan Burnaby commercial snow plowing around parking lanes, entrances, ramps, storage and equipment. Compare the full scope with a reviewed PlowWow quote…",
    "image": "/blog-images/wow-will-wow-set-new-standard-snow-pricing.jpg",
    "alt": "Wow, the PlowWow mascot, introducing commercial winter property service",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.812Z",
    "updatedAt": "2026-07-29T03:38:17.812Z"
  },
  {
    "slug": "commercial-snow-removal-vancouver",
    "title": "Commercial Snow Removal Vancouver: Access, Opening Hours and Site Scope",
    "blurb": "Plan commercial snow removal in Vancouver around customer routes, loading access, sidewalk frontage and ice treatment. Request a reviewed PlowWow quote…",
    "image": "/blog-images/wow-will-wow-set-new-standard-snow-pricing.jpg",
    "alt": "Wow, the PlowWow mascot, introducing commercial winter property service",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.812Z",
    "updatedAt": "2026-07-29T03:38:17.812Z"
  },
  {
    "slug": "coquitlam-centre-strata-commercial-snow-removal",
    "title": "Coquitlam Centre Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Coquitlam Centre snow removal for high-rise strata towers, Lincoln retail and Lougheed Highway commercial — 24/7 dispatch, seasonal contracts…",
    "image": "/blog-images/coquitlam-centre-strata-commercial-snow-removal.jpg",
    "alt": "Coquitlam Centre snow removal — PlowWow mascot waving on a Coquitlam Centre plaza at blue dawn with plowed Pinetree Way, snow-covered Lafarge Lake and glass strata towers",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.812Z",
    "updatedAt": "2026-07-29T03:38:17.812Z"
  },
  {
    "slug": "coquitlam-strata-commercial-snow-plowing",
    "title": "Coquitlam Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Coquitlam, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/coquitlam-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Coquitlam strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.812Z",
    "updatedAt": "2026-07-29T03:38:17.812Z"
  },
  {
    "slug": "deer-lake-burnaby-strata-commercial-snow-removal",
    "title": "Deer Lake Burnaby Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Deer Lake Burnaby snow removal for strata, institutional and commercial properties — 24/7 dispatch, seasonal contracts, GPS-logged salt runs and pet-safe d…",
    "image": "/blog-images/deer-lake-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving beside a plowed Deer Lake Burnaby street at blue dawn, snow-dusted trees and Burnaby landmarks in the background — Deer Lake Burnaby snow removal",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.812Z",
    "updatedAt": "2026-07-29T03:38:17.812Z"
  },
  {
    "slug": "delta-strata-commercial-snow-plowing",
    "title": "Delta Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Delta, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/delta-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Delta strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.812Z",
    "updatedAt": "2026-07-29T03:38:17.812Z"
  },
  {
    "slug": "cloverdale-snow-removal",
    "title": "Cloverdale Snow Removal",
    "blurb": "Professional Cloverdale snow removal by PlowWow. 24/7 commercial, strata, and residential plowing & salting across Clayton Heights and Cloverdale Town Centre…",
    "image": "/blog-images/cloverdale-snow-removal.jpg",
    "alt": "Cloverdale Surrey commercial plaza freshly plowed at dawn with rodeo arena signage in background",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "De-Icing",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.811Z",
    "updatedAt": "2026-07-29T03:38:17.811Z"
  },
  {
    "slug": "coal-harbour-vancouver-snow-removal",
    "title": "Coal Harbour Vancouver Snow Removal & Luxury Strata De-Icing",
    "blurb": "Coal Harbour snow removal for luxury waterfront strata, Cordova and Hastings office towers, marina walkways, and Convention Centre-adjacent commercial. 24/7 dispatch, seasonal pack…",
    "image": "/blog-images/coal-harbour-vancouver-snow-removal.jpg",
    "alt": "Coal Harbour Vancouver snow removal — PlowWow mascot waving on a plowed waterfront promenade at blue dawn with luxury glass towers, seaplanes at Harbour Air, and snow-capped North Shore mountains",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.811Z",
    "updatedAt": "2026-07-29T03:38:17.811Z"
  },
  {
    "slug": "commercial-drive-vancouver-snow-removal",
    "title": "Commercial Drive Vancouver Snow Removal & 24/7 Retail De-Icing",
    "blurb": "Commercial Drive snow removal for The Drive retail, Italian cafes, Grandview-Woodland heritage strata, and East Van independent shops. 24/7 dispatch, seasonal packages, pet-safe de…",
    "image": "/blog-images/commercial-drive-vancouver-snow-removal.jpg",
    "alt": "Commercial Drive Vancouver snow removal — PlowWow mascot waving on a plowed Drive at blue dawn with snow-dusted Italian cafes, indie storefronts and string lights across the snowy street",
    "theme": "commercial",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.811Z",
    "updatedAt": "2026-07-29T03:38:17.811Z"
  },
  {
    "slug": "can-i-push-snow-onto-the-street",
    "title": "Can I push snow onto the street?",
    "blurb": "Facebook X Instagram RSS Home About Residential Commercial Service Areas Services Marketing Contact Get Quote Snow Removal Management System App Select Page Step into a magical win…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.810Z",
    "updatedAt": "2026-07-29T03:38:17.810Z"
  },
  {
    "slug": "capitol-hill-burnaby-commercial-snow-removal",
    "title": "Capitol Hill Burnaby Commercial Snow Removal — PlowWow",
    "blurb": "Commercial lot snow removal for Capitol Hill, Burnaby. Pre-open clearing, fixed seasonal pricing, 24/7 dispatch, photo + GPS logs. Reserve 2025–26 now…",
    "image": "/blog-images/capitol-hill-burnaby-commercial-snow-removal.jpg",
    "alt": "PlowWow skid-steer clearing a Capitol Hill Burnaby commercial parking lot before opening",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.810Z",
    "updatedAt": "2026-07-29T03:38:17.810Z"
  },
  {
    "slug": "cariboo-heights-burnaby-snow-removal",
    "title": "Cariboo Heights Burnaby Snow Removal",
    "blurb": "Single-family driveways, long private lanes, and small strata complexes that get hammered first when snow arrives — fixed per-visit and seasonal contracts available…",
    "image": "/blog-images/cariboo-heights-burnaby-snow-removal.jpg",
    "alt": "Cariboo Heights Burnaby snow removal — PlowWow plow truck clearing a steep snowy driveway in a residential Cariboo Heights neighborhood with mature trees and a forested park behind",
    "theme": "citywide",
    "tags": [
      "Strata",
      "Residential",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.810Z",
    "updatedAt": "2026-07-29T03:38:17.810Z"
  },
  {
    "slug": "cedar-valley-mission-strata-commercial-snow-removal",
    "title": "Cedar Valley Mission Strata & Commercial Snow Removal",
    "blurb": "Cedar Valley Mission strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/cedar-valley-mission-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a snowy Cedar Valley Mission residential street at blue dawn with local strata townhomes and Cedar Street and Egglestone Avenue in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.810Z",
    "updatedAt": "2026-07-29T03:38:17.810Z"
  },
  {
    "slug": "champlain-heights-vancouver-strata-commercial-snow-removal",
    "title": "Champlain Heights Vancouver Strata & Commercial Snow Removal",
    "blurb": "Champlain Heights Vancouver strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/champlain-heights-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a snowy Champlain Heights Vancouver residential street at blue dawn with local strata townhomes and SE Marine Drive and Kerr Street in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.810Z",
    "updatedAt": "2026-07-29T03:38:17.810Z"
  },
  {
    "slug": "chilliwack-strata-commercial-snow-plowing",
    "title": "Chilliwack Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Chilliwack, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/chilliwack-strata-commercial-snow-plowing.jpg",
    "alt": "A plowwow.com commercial plow truck clearing an internal roadway of a large townhome strata complex in Chilliwack, BC during a heavy arctic outflow snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.810Z",
    "updatedAt": "2026-07-29T03:38:17.810Z"
  },
  {
    "slug": "burnaby-strata-commercial-snow-plowing",
    "title": "Burnaby Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Burnaby, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/burnaby-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Burnaby strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.809Z",
    "updatedAt": "2026-07-29T03:38:17.809Z"
  },
  {
    "slug": "cambie-village-vancouver-commercial-snow-removal",
    "title": "Cambie Village Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Cambie Village snow removal for Cambie Street retail, Mount Pleasant strata and City Hall corridor — 24/7 dispatch, seasonal contracts, pet-safe salt…",
    "image": "/blog-images/cambie-village-vancouver-commercial-snow-removal.jpg",
    "alt": "Cambie Village snow removal — PlowWow mascot waving on a Cambie Village at blue dawn with plowed sidewalks, snow-dusted low-rise retail and Vancouver City Hall dome behind",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.809Z",
    "updatedAt": "2026-07-29T03:38:17.809Z"
  },
  {
    "slug": "big-bend-burnaby-strata-commercial-snow-removal",
    "title": "Big Bend Burnaby Snow Removal for Industrial & Commercial",
    "blurb": "Big Bend Burnaby snow removal for greenhouses, food-processing, cold-storage and industrial parks — 24/7 dispatch, pre-shift clears, GPS-logged salt runs, fixed seasonal contracts…",
    "image": "/blog-images/big-bend-burnaby-strata-commercial-snow-removal.jpg",
    "alt": "Wow mascot standing alone on a plowed Big Bend Burnaby industrial road with tilt-up warehouses, empty loading yards, and the snow-capped North Shore mountains in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.808Z",
    "updatedAt": "2026-07-29T03:38:17.808Z"
  },
  {
    "slug": "brentwood-burnaby-strata-snow-removal",
    "title": "Brentwood Burnaby Strata Snow Removal — PlowWow",
    "blurb": "Professional strata snow removal in Brentwood, Burnaby. 24/7 dispatch, fixed seasonal pricing, photo + GPS logs for every visit. Book your 2025–26 contract…",
    "image": "/blog-images/brentwood-burnaby-strata-snow-removal.jpg",
    "alt": "PlowWow strata snow removal truck clearing a Brentwood Burnaby townhome driveway at dawn",
    "theme": "strata",
    "tags": [
      "Strata",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.808Z",
    "updatedAt": "2026-07-29T03:38:17.808Z"
  },
  {
    "slug": "broadmoor-richmond-strata-commercial-snow-removal",
    "title": "Broadmoor Richmond Strata & Commercial Snow Removal",
    "blurb": "Broadmoor Richmond strata & commercial snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/broadmoor-richmond-strata-commercial-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a snowy Broadmoor Richmond residential street at blue dawn with local strata townhomes and No. 3 Road and Williams Road in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.808Z",
    "updatedAt": "2026-07-29T03:38:17.808Z"
  },
  {
    "slug": "buckingham-heights-burnaby",
    "title": "Buckingham Heights Snow Removal Burnaby",
    "blurb": "Facebook X Instagram RSS Home About Residential Commercial Service Areas Services Marketing Contact Get Quote Snow Removal Management System App Select Page Plow Wow – Professional…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.808Z",
    "updatedAt": "2026-07-29T03:38:17.808Z"
  },
  {
    "slug": "burke-mountain-coquitlam-strata-snow-removal",
    "title": "Burke Mountain Coquitlam Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Burke Mountain Coquitlam snow removal for hillside strata, steep driveways and Coast Meridian retail — 24/7 dispatch, elevation-aware seasonal contracts…",
    "image": "/blog-images/burke-mountain-coquitlam-strata-snow-removal.jpg",
    "alt": "Burke Mountain Coquitlam snow removal — PlowWow mascot waving on a Burke Mountain hillside cul-de-sac at blue dawn with plowed steep driveway, snow-covered pines and Fraser Valley view",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Residential",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.808Z",
    "updatedAt": "2026-07-29T03:38:17.808Z"
  },
  {
    "slug": "burke-mountain-snow",
    "title": "Burke Mountain Snow",
    "blurb": "Burke Mountain Snow | PlowWow Snow Removal and De-Ice Management Wow@plowwow.com Facebook X Instagram RSS Facebook X Instagram RSS Home About Residential Commercial Service Areas S…",
    "image": "/blog-images/_theme-citywide.jpg",
    "alt": "Image 1: PlowWow Snow Removal and De-Ice Management",
    "theme": "citywide",
    "tags": [],
    "hasCustomHero": false,
    "publishedAt": "2026-07-29T03:38:17.808Z",
    "updatedAt": "2026-07-29T03:38:17.808Z"
  },
  {
    "slug": "burnaby-heights-strata-commercial-snow-removal",
    "title": "Burnaby Heights Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Burnaby Heights snow removal for Hastings Street retail, strata condos and North Burnaby commercial — 24/7 dispatch, seasonal packages, pet-safe salt…",
    "image": "/blog-images/burnaby-heights-strata-commercial-snow-removal.jpg",
    "alt": "Burnaby Heights snow removal — PlowWow mascot waving on a Hastings Street Heights strip at blue dawn with plowed sidewalks, snow-dusted Italian delis and Burrard Inlet visible north",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.808Z",
    "updatedAt": "2026-07-29T03:38:17.808Z"
  },
  {
    "slug": "abbotsford-strata-commercial-snow-plowing",
    "title": "Abbotsford Strata Snow Plowing",
    "blurb": "PlowWow seasonal strata & commercial snow plowing in Abbotsford, BC. Lock in priority routing, anti-icing, and 5x booking coverage before winter hits…",
    "image": "/blog-images/abbotsford-strata-commercial-snow-plowing.jpg",
    "alt": "A PlowWow commercial plow truck clearing a Abbotsford strata complex during a heavy winter snowfall event",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.807Z",
    "updatedAt": "2026-07-29T03:38:17.807Z"
  },
  {
    "slug": "albion-maple-ridge-strata-commercial-snow-removal",
    "title": "Albion Maple Ridge Snow Removal & 24/7 Strata/Commercial",
    "blurb": "Albion Maple Ridge snow removal for Kanaka Way strata townhomes, 240th Street retail and Albion industrial — 24/7 dispatch, seasonal packages…",
    "image": "/blog-images/albion-maple-ridge-strata-commercial-snow-removal.jpg",
    "alt": "Albion Maple Ridge snow removal — PlowWow mascot waving on a Albion Kanaka Way at blue dawn with plowed townhome complex driveway and snow-dusted Golden Ears bridge in the distance",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "Contracts"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.807Z",
    "updatedAt": "2026-07-29T03:38:17.807Z"
  },
  {
    "slug": "arbutus-ridge-vancouver-strata-commercial-snow-removal",
    "title": "Arbutus Ridge Vancouver Snow Removal for Strata & Estates",
    "blurb": "Arbutus Ridge Vancouver snow removal for strata townhomes, luxury estates and neighbourhood retail — pre-6 a.m. clears, pet-safe de-icer, GPS-logged runs, fixed seasonal pricing…",
    "image": "/blog-images/arbutus-ridge-vancouver-strata-commercial-snow-removal.jpg",
    "alt": "Wow mascot standing alone on a snow-cleared Arbutus Ridge Vancouver tree-lined residential street with heritage character homes, snow-covered lawns and mature evergreens in the background",
    "theme": "strata",
    "tags": [
      "Strata",
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.807Z",
    "updatedAt": "2026-07-29T03:38:17.807Z"
  },
  {
    "slug": "austin-heights-coquitlam-strata-snow-removal",
    "title": "Austin Heights Coquitlam Strata Snow Removal",
    "blurb": "Austin Heights Coquitlam strata snow removal — 24/7 dispatch, seasonal contracts, GPS-logged salt runs, pet-safe de-icer and BC Strata Act compliance…",
    "image": "/blog-images/austin-heights-coquitlam-strata-snow-removal.jpg",
    "alt": "PlowWow mascot waving on a plowed Austin Heights Coquitlam residential street at blue dawn with snow-dusted family homes and Blue Mountain Park treetops behind",
    "theme": "strata",
    "tags": [
      "Strata",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.807Z",
    "updatedAt": "2026-07-29T03:38:17.807Z"
  },
  {
    "slug": "austin-heights-coquitlam-strip-mall-snow-removal",
    "title": "Austin Heights Coquitlam Strip Mall Snow Removal — PlowWow",
    "blurb": "Strip mall snow removal in Austin Heights, Coquitlam. Pre-open lot clearing, sidewalk salting, fixed seasonal pricing, photo + GPS logs. Reserve 2025–26 now…",
    "image": "/blog-images/austin-heights-coquitlam-strip-mall-snow-removal.jpg",
    "alt": "PlowWow crew clearing snow from an Austin Heights Coquitlam strip mall storefront sidewalk at dawn",
    "theme": "commercial",
    "tags": [
      "Commercial",
      "De-Icing",
      "Contracts",
      "Equipment"
    ],
    "hasCustomHero": true,
    "publishedAt": "2026-07-29T03:38:17.807Z",
    "updatedAt": "2026-07-29T03:38:17.807Z"
  }
] satisfies BlogPostSummary[];
