import type { CityCopy, CitySection } from "./cityContent";

// Evidence-led Vancouver planning copy. Original generic template retained in git history.
export const vancouverSections: CitySection[] = [
  {
    "id": "vancouver-property-scope",
    "heading": "What needs to be clear before the first person arrives?",
    "paragraphs": [
      "Start at the door people use first. At a strata building that might be the side entrance beside the accessible parking stall. At a bakery it might be the back door where the first delivery arrives. Walk from that door to the street and mark every step, turn and change of surface on a photo. Add the time someone first needs the route.",
      "Make a second pass for vehicles. Mark the lane a delivery truck needs to turn, the parkade exit and any stalls that must stay open. If the caretaker handles the lobby steps and PlowWow clears the walk, choose a handoff point both people can find, such as the bottom landing. That small detail prevents a strip of packed snow between two cleared surfaces."
    ]
  },
  {
    "id": "vancouver-sidewalk-plan",
    "heading": "How to measure a Vancouver sidewalk",
    "paragraphs": [
      "Measure the frontage along the street and the full width of the sidewalk. At a corner, measure the second side separately. A 20 m frontage with a 1.5 m sidewalk covers 30 m². A side street with another 12 m of sidewalk at the same width adds 18 m². The total in this example is 48 m² before the path to the door.",
      "Note any boulevard trees, signposts, benches or bike racks that narrow the working space. A photo taken along the sidewalk shows these obstacles better than a photo from across the street. Add a second view of the curb crossing and the front gate. If a neighbouring business shares the frontage, mark the property boundary on the photo so both parties know where to start."
    ]
  },
  {
    "id": "vancouver-access-review",
    "heading": "Where can a plow turn and leave snow?",
    "paragraphs": [
      "On a narrow East Vancouver lane, check how parked vehicles affect the turn into the property. Measure the opening between the gateposts and note any clearance sign above the entrance. Show the gate in its open position. A gate that swings into the lane can take up the space a vehicle needs to turn.",
      "Choose a snow storage spot before the first visit. Keep sightlines open where drivers cross a sidewalk, especially at the top of a parkade ramp. Leave room to reach hydrants, exits, waste bins and drains. If the only space is a parking stall, identify the stall and arrange to keep it empty. Ask for a separate hauling price if the site has nowhere to store another pile."
    ]
  },
  {
    "id": "vancouver-treatment-plan",
    "heading": "Where meltwater freezes overnight",
    "paragraphs": [
      "Look at the property after rain. Water that crosses a walkway from a downspout or collects at the bottom of a ramp can freeze as temperatures fall. Trace where it comes from and where it drains. A shaded north entrance can stay icy after the sunny side of the same building has dried.",
      "Point out fresh concrete, decorative stone and any surfaces with product restrictions. Your caretaker may already have maintenance instructions from the installer. Share those with the quote request. For a building with an exposed ramp and a covered courtyard, ask for separate treatment instructions for each area. Decide who will check for new ice after runoff starts and how that person should request a return visit."
    ]
  },
  {
    "id": "vancouver-quote-review",
    "heading": "What to compare in two snow removal quotes",
    "paragraphs": [
      "Put both quotes beside the same marked site plan. Check the area each one covers, the snow depth that triggers a visit, when the service window starts and what happens if snow continues to fall. A price for a single pass through a parking lane can look attractive until you add the pedestrian work required before opening.",
      "Ask each contractor to price the same example. Suppose snow starts at midnight, the shop opens at eight and rain turns to ice that evening. Which visits are included? Is salt billed separately? Would clearing the ridge left across the driveway by a street plow count as another visit? For seasonal pricing, ask for the dollar amount used to calculate any extreme storm charge."
    ]
  },
  {
    "id": "vancouver-contract-handover",
    "heading": "A handover checklist for strata councils",
    "paragraphs": [
      "Give the caretaker and the property manager the same marked plan. Label entrances as residents describe them, such as the Kingsway lobby or the lane gate. On a building with more than one civic address, add the correct number beside each entrance. Write down who can approve extra work if conditions change outside office hours.",
      "Before the first storm, walk the property with the person who usually opens the building. Check whether a change to bicycle storage, a construction fence or a delivery area has blocked a route. Share updated photos if the layout has changed. Keep gate codes out of public notes and arrange access directly with the service contact. Tell residents which parking stalls need to remain empty."
    ]
  },
  {
    "id": "vancouver-local-areas",
    "heading": "Planning around shops, apartments and houses",
    "paragraphs": [
      "On Commercial Drive, a café may share a frontage with an apartment entrance. The café needs a clear path for the morning queue while residents need access around the corner to the lane. A sketch showing both doors gives the crew a better starting point than the business address alone.",
      "In Kitsilano, a house divided into suites may have a front staircase, a basement entrance and a path beside the garage. Tell us which household uses each route. In the West End, a short driveway can lead to a busy underground parkade. For that layout, include the sidewalk crossing and the crest of the ramp in the same photo so the crew can see where pedestrians and vehicles meet."
    ]
  },
  {
    "id": "vancouver-next-step",
    "heading": "A sample request you can adapt",
    "paragraphs": [
      "“We manage a corner apartment building in Mount Pleasant. Residents leave through the front lobby from 6 a.m. The side entrance has a ramp and the back lane leads to six parking spaces. Our caretaker clears the covered steps. Please price both public sidewalks, the lobby approach and the ramp, with a separate option for the parking area and ice treatment.”",
      "Add your address, postal code, a contact number and a photo of each approach. If you need a visit today, include the approximate snow depth, whether vehicles have packed it down and the time you need access. For a longer agreement, include the dates you want covered. Call 604-761-1518 if a gate, delivery or other access issue needs a conversation before we quote."
    ]
  }
];
export function vancouverServiceCopy(): CityCopy {
 const narrative=vancouverSections.map(s=>[s.heading,...s.paragraphs].join("\n\n")).join("\n\n");
 return {sections:vancouverSections,narrative,wordCount:narrative.trim().split(/\s+/).length};
}
