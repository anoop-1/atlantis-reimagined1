// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "corrosion-management-ndt",
  "path": "/management/cui-inspection-strategy-when-to-strip-insulation",
  "title": "CUI Inspection: When to Strip Insulation, When to Screen",
  "description": "A strip, window or screen decision guide for corrosion under insulation: what each method misses, worked sampling sums, and what to record at the end.",
  "h1": "CUI Inspection Strategy: When to Strip the Insulation and When to Leave It On",
  "summary": "Strip insulation where water is known to get in, where the steel has already shown corrosion, or where the pipe is stainless and the worry is cracking. Screen through the jacket where you need to rank long runs of similar pipe. Leave it alone only when the temperature, jacket and coating history all support that choice, and write the reason down.",
  "offer": "inspection",
  "handoff": "Bring in an outside crew when scaffold time is short and screening, stripping and thickness work must follow each other on the same access. Agree the strip points, the coating repair and the re-insulation hold point before the first jacket comes off.",
  "sections": [
    {
      "heading": "The decision in one table",
      "html": "\u003cp>This guide is for the area inspector with a list of insulated lines, a few weeks of scaffold and not enough time to strip everything. Corrosion under insulation (CUI) is outside corrosion of steel, or outside cracking of stainless steel, caused by water held against the metal by insulation. Nobody can see it from the walkway. The job is to decide, point by point, how much jacket has to come off.\u003c/p>\u003ctable>\u003ccaption>Strip, open a window, screen or defer\u003c/caption>\u003cthead>\u003ctr>\u003cth>What is known about the point\u003c/th>\u003cth>First action\u003c/th>\u003cth>Why\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Rust staining, dripping, swollen or sagging jacket\u003c/td>\u003ctd>Strip fully to sound coating on both sides\u003c/td>\u003ctd>The evidence is already there; screening only delays the answer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Leak history on the same line at a similar detail\u003c/td>\u003ctd>Strip every matching detail\u003c/td>\u003ctd>The same detail will usually have the same water path\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Austenitic stainless steel in a warm, wet service\u003c/td>\u003ctd>Strip and examine the surface for cracks\u003c/td>\u003ctd>Wall-loss screening does not find fine cracks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Long straight run, jacket sound, no history\u003c/td>\u003ctd>Screen, then strip the worst indications\u003c/td>\u003ctd>Stripping at random wastes access\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dead leg, vent, drain or support under insulation\u003c/td>\u003ctd>Strip or open a large window\u003c/td>\u003ctd>Small parts and complex shapes defeat most screening tools\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Always hot and dry, sound jacket, known coating\u003c/td>\u003ctd>Defer with a written reason and a review date\u003c/td>\u003ctd>Risk is low today, but the conditions can change\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The table is a starting order. Site rules and the owner's inspection plan come first.\u003c/p>"
    },
    {
      "heading": "Water first, temperature second",
      "html": "\u003cp>Three things must be present: bare or poorly coated metal, water, and oxygen. Temperature sets the speed and decides whether the water stays. A line that is too cold corrodes slowly. A line that is hot enough all the time boils the water off. The bad middle is warm steel under wet insulation.\u003c/p>\u003cp>API RP 583 is the recommended practice for corrosion under insulation and fireproofing, and API 570 covers when insulated piping should be considered for it. Both give temperature ranges for carbon steel and for stainless steel. Take the numbers from the edition your site has adopted, because ranges quoted second hand often drop the conditions attached to them.\u003c/p>\u003cp>The line list temperature is the least reliable input. Check these before a line is ruled out:\u003c/p>\u003cul>\u003cli>\u003cstrong>Cycling.\u003c/strong> A line that runs at 250 °C for a week and stands idle for a week spends hours in the wet, warm range at every change.\u003c/li>\u003cli>\u003cstrong>Dead ends.\u003c/strong> A capped branch on a hot header cools along its length. Some part of it is at the wrong temperature.\u003c/li>\u003cli>\u003cstrong>Attachments.\u003c/strong> A lifting lug or support trunnion on hot pipe acts as a cooling fin. The pipe may be dry while the lug is wet.\u003c/li>\u003cli>\u003cstrong>Idle or mothballed plant.\u003c/strong> Heat no longer drives the water out.\u003c/li>\u003cli>\u003cstrong>Steam or electric tracing.\u003c/strong> A tracer leak supplies both water and warmth.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Where the water gets in, and where it ends up",
      "html": "\u003cp>These are usually two different places. Water enters at a broken seal high up. It runs down inside the jacket, meets a ring or a low point, and stays. Stripping at the entry point can show clean metal while the damage sits a floor lower.\u003c/p>\u003ctable>\u003ccaption>Entry points and the matching strip points\u003c/caption>\u003cthead>\u003ctr>\u003cth>Entry point\u003c/th>\u003cth>Where the water travels\u003c/th>\u003cth>Where to look\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Failed sealant at a nozzle on a vertical vessel\u003c/td>\u003ctd>Down the shell to the next stiffener or support ring\u003c/td>\u003ctd>Upper side of the ring and the shell just above it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Jacket seam facing up on a horizontal line\u003c/td>\u003ctd>Round the pipe to the bottom\u003c/td>\u003ctd>Bottom quarter of the pipe, and the low end if the line slopes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipe hanger or clamp cutting through the jacket\u003c/td>\u003ctd>Along the pipe to the nearest sag or elbow\u003c/td>\u003ctd>Under the clamp and at the first low point each side\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Damaged end cap at a flange\u003c/td>\u003ctd>Under the first section of insulation\u003c/td>\u003ctd>First half metre from the flange\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Foot traffic crushing the jacket\u003c/td>\u003ctd>Straight down at the crushed length\u003c/td>\u003ctd>Under and beside the dent, plus the bottom of the pipe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Old thickness window with a lost plug\u003c/td>\u003ctd>Into the hole itself\u003c/td>\u003ctd>Around the window, which is the inspection's own leak path\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Walk each line with the drawing and a camera before choosing methods. Mark breaks in the jacket, the direction of fall and every ring. An hour here moves more strip points to the right place than any tool does.\u003c/p>"
    },
    {
      "heading": "What each screening method sees and misses",
      "html": "\u003cp>Screening answers \"where should the jacket come off?\" It does not answer \"how much wall is left?\" Keep the two questions apart in the plan and in the report.\u003c/p>\u003ctable>\u003ccaption>Methods used with insulation in place\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>What it responds to\u003c/th>\u003cth>What it can miss\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Visual walkdown\u003c/td>\u003ctd>Jacket damage, staining, missing seals\u003c/td>\u003ctd>Everything under a sound-looking jacket\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Infrared thermography\u003c/td>\u003ctd>Temperature differences from wet insulation\u003c/td>\u003ctd>Dry insulation over old corrosion; results shift with sun, wind and rain\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Neutron backscatter\u003c/td>\u003ctd>Hydrogen, so mostly water\u003c/td>\u003ctd>Corrosion itself; it finds wet insulation only, and needs source controls\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pulsed eddy current\u003c/td>\u003ctd>Average wall over a footprint, through jacket and insulation\u003c/td>\u003ctd>Small deep pits; areas next to supports, flanges and nozzles\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Guided wave testing\u003c/td>\u003ctd>Changes in cross-section along a length of pipe\u003c/td>\u003ctd>Small pits, and anything beyond flanges or many fittings; it does not give a thickness\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Profile radiography\u003c/td>\u003ctd>Wall edge and scale on small pipe\u003c/td>\u003ctd>Areas not on the edge of the image; it needs a licensed crew and an exclusion area\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ultrasonic thickness at windows\u003c/td>\u003ctd>True wall at the probe\u003c/td>\u003ctd>Everything that is not under the window\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>No row in that table finds cracks in stainless steel. For that the metal has to be uncovered and cleaned. See the pages on \u003ca href=\"/ndt-methods\">guided wave testing\u003c/a> and \u003ca href=\"/management/corrosion-rate-vs-thickness-trends-what-the-data-says\">ultrasonic thickness measurement\u003c/a> for the set-up each one needs.\u003c/p>"
    },
    {
      "heading": "Worked example: why an averaged reading looks harmless",
      "html": "\u003cp>Pulsed eddy current reports one number for a patch of steel under the probe. The patch grows as the insulation gets thicker. Take a simple area average to see the effect. Real tools weight the centre of the patch more, so this is a rough guide only.\u003c/p>\u003cul>\u003cli>Pipe wall: 9.0 mm. Footprint: a circle 100 mm across.\u003c/li>\u003cli>Defect: a pit area 40 mm across, with 5.0 mm of wall gone.\u003c/li>\u003cli>Share of the footprint that is corroded: (40 ÷ 100) squared = 0.16.\u003c/li>\u003cli>Average loss: 0.16 × 5.0 = 0.8 mm.\u003c/li>\u003cli>Average wall reported: 9.0 − 0.8 = 8.2 mm, a loss of about 9%.\u003c/li>\u003c/ul>\u003cp>The true remaining wall at the pit is 4.0 mm. The screen shows 8.2 mm. A strip rule set at \"20% average loss\" would walk past this point. The figures are illustrative, but the lesson holds: set the trigger low, compare each reading with its neighbours, and treat any dip as a reason to look.\u003c/p>\u003cp>Ask for a trial on a pipe of your own size with a known defect under the same insulation and jacket. Galvanised jackets, wire mesh and thick insulation can all change what the tool sees.\u003c/p>"
    },
    {
      "heading": "Worked example: how many points must come off?",
      "html": "\u003cp>Suppose a unit has 40 similar support points under insulation. Unknown to anyone, 4 of them are badly corroded. The table shows the chance that a random strip campaign finds none of the four.\u003c/p>\u003ctable>\u003ccaption>Example: 40 points, 4 corroded, chosen at random\u003c/caption>\u003cthead>\u003ctr>\u003cth>Points stripped\u003c/th>\u003cth>Share of the total\u003c/th>\u003cth>Chance of finding none of the four\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>10%\u003c/td>\u003ctd>64%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8\u003c/td>\u003ctd>20%\u003c/td>\u003ctd>39%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>16\u003c/td>\u003ctd>40%\u003c/td>\u003ctd>12%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Stripping one point in five and finding clean steel sounds comforting. In this example it happens about four times in ten even though damage is there. Random sampling is weak evidence when damage is rare.\u003c/p>\u003cp>Two changes help more than extra stripping. First, choose points by water path and jacket condition, not by easy access. Second, set an expansion rule before work starts. For example: one point with coating failure and measurable loss means the remaining points of that detail type on that line are opened. Without the rule, the first bad finding becomes a debate on the scaffold.\u003c/p>"
    },
    {
      "heading": "Stripping it properly: access, surface and coverage",
      "html": "\u003col>\u003cli>\u003cstrong>Check for asbestos and other hazards.\u003c/strong> Old insulation needs a material check and the site's controls before anyone cuts it.\u003c/li>\u003cli>\u003cstrong>Agree what is live.\u003c/strong> Removing insulation from a hot or cold line changes burn risk, icing and process heat loss. Scale can also be the only thing holding a leak. Heavy scale on a live line is a reason to stop and ask, not to scrape.\u003c/li>\u003cli>\u003cstrong>Open enough.\u003c/strong> Take off jacket until at least one insulation length of sound coating shows on both sides of the damage.\u003c/li>\u003cli>\u003cstrong>Photograph before cleaning.\u003c/strong> The wet line, scale and coating tell you where the water sat.\u003c/li>\u003cli>\u003cstrong>Clean to the metal.\u003c/strong> Scale takes up several times the space of the steel it came from. Judge nothing by its thickness.\u003c/li>\u003cli>\u003cstrong>Measure two ways.\u003c/strong> Use a pit gauge from sound metal, and ultrasonic thickness from the cleaned surface. A small-tip probe helps on rough steel.\u003c/li>\u003cli>\u003cstrong>Scan, do not spot.\u003c/strong> Cover the full corroded area and mark the lowest point with its position from a fixed feature.\u003c/li>\u003c/ol>\u003cp>On stainless steel, use liquid penetrant or a suitable eddy current method after gentle cleaning. Hard grinding can smear metal over a tight crack. The page on \u003ca href=\"/management/msl-stress-corrosion-cracking-austenitic-stainless\">stress corrosion cracking of stainless steel\u003c/a> covers that work.\u003c/p>"
    },
    {
      "heading": "From finding to action",
      "html": "\u003ctable>\u003ccaption>What to do with what was found\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Same-day action\u003c/th>\u003cth>Follow-up\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Sound coating, dry insulation\u003c/td>\u003ctd>Restore jacket and seals\u003c/td>\u003ctd>Record as evidence for similar points\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coating failed, light rust, no measurable loss\u003c/td>\u003ctd>Clean, repair the coating\u003c/td>\u003ctd>Find and close the water path\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wall loss above the site's reporting limit\u003c/td>\u003ctd>Tell the inspector; protect the area\u003c/td>\u003ctd>Compare with required thickness; expand to matching details\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Loss near or below required thickness\u003c/td>\u003ctd>Stop work on the line and escalate\u003c/td>\u003ctd>Owner's engineer decides on repair, derating or fitness-for-service\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack indication on stainless steel\u003c/td>\u003ctd>Do not grind; escalate\u003c/td>\u003ctd>Confirm extent, find the chloride source, engineer decides\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wet insulation, sound steel\u003c/td>\u003ctd>Remove wet material\u003c/td>\u003ctd>Do not re-cover wet; correct the seal\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Fitness-for-service work to API 579-1 belongs to the owner's engineer. The inspector's part is a clean map of thickness and position that the engineer can use.\u003c/p>"
    },
    {
      "heading": "The record that saves the next campaign",
      "html": "\u003cp>Most CUI programmes lose value here. The strip is done, the pipe is painted and the only record is \"CUI inspection complete\". Five years later no one knows which support was opened.\u003c/p>\u003cul>\u003cli>Line number, drawing mark and distance from a fixed feature, with a photo that shows both.\u003c/li>\u003cli>Length and clock position uncovered, and what stayed covered.\u003c/li>\u003cli>Jacket, sealant, insulation type and whether it was wet.\u003c/li>\u003cli>Coating type if known, and its condition.\u003c/li>\u003cli>Lowest thickness, the grid around it, and pit depths.\u003c/li>\u003cli>Water path found, and how it was closed.\u003c/li>\u003cli>New coating, new insulation, and who accepted them before the jacket went back.\u003c/li>\u003cli>Reason for any planned point that was not opened.\u003c/li>\u003c/ul>\u003cp>That last item matters most. A skipped point should show as skipped, not vanish into a completed job. The CUI strategy page and the CUI damage page show where this record fits in the wider plan.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does all insulation have to be removed to inspect for CUI?",
      "a": "No. Screening and small openings can rank long runs of pipe. Full removal is still needed at details that defeat screening, where damage is already suspected, and where cracking of stainless steel is the concern."
    },
    {
      "q": "Is a dry reading from a moisture survey proof that there is no CUI?",
      "a": "No. It shows the insulation was dry on that day. Old corrosion can sit under insulation that has since dried out, and a survey after a dry month says little about the wet season."
    },
    {
      "q": "Which points should be opened first?",
      "a": "Start with visible jacket damage, low points, support rings, dead legs, clamps and lines that cycle in temperature. Add any detail type that has already leaked or lost wall elsewhere on the site."
    },
    {
      "q": "Can insulation be stripped while the line is running?",
      "a": "Often, but only under the site's own controls. Heat, cold, burn hazard, asbestos and the chance that scale is holding back a leak all need checking first. Heavy scale on a live line calls for an engineer's view."
    },
    {
      "q": "Do inspection windows help or harm?",
      "a": "Both. They give a repeatable place for thickness readings. They also let water in when a plug is lost, and they only show the wall at the window. Check the plugs on every walkdown."
    },
    {
      "q": "What should be done if stripped points are all clean?",
      "a": "Look at how they were chosen. Clean results at the likeliest wet points are useful evidence. Clean results at easy-to-reach points say little about the rest of the line."
    }
  ],
  "related": [
    "/ndt-methods",
    "/management/msl-stress-corrosion-cracking-austenitic-stainless"
  ],
  "references": [
    {
      "label": "HSE: Corrosion under insulation of plant and pipework (SPC/Technical/General/18)",
      "url": "https://www.hse.gov.uk/foi/internalops/hid_circs/technical_general/spc_tech_gen_18.htm"
    },
    {
      "label": "API RP 583, Corrosion Under Insulation and Fireproofing: first edition notice",
      "url": "https://www.api.org/~/media/files/publications/whats%20new/583%20e1%20pa.pdf"
    },
    {
      "label": "HOIS-G-023 issue 3: Guidance for in-situ inspection of corrosion under insulation",
      "url": "https://www.bindt.org/shopbindt/hois-documents/HOIS-NZTC-Guidance-for-In-Situ-Inspection-of-Corrosion-Under-Insulation-CUI-HOIS-G-023-Issue-3.html"
    },
    {
      "label": "Purdue University P2SAC: Corrosion under insulation research report",
      "url": "https://engineering.purdue.edu/P2SAC/presentations/documents/Corrosion%20under%20insulation%20-%20597%20reearch%20report.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://corrosion-management-ndt.vercel.app/management/cui-inspection-strategy-when-to-strip-insulation" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://corrosion-management-ndt.vercel.app/management/cui-inspection-strategy-when-to-strip-insulation", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
