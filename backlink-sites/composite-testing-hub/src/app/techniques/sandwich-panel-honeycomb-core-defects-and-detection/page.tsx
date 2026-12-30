// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "composite-testing-hub",
  "path": "/techniques/sandwich-panel-honeycomb-core-defects-and-detection",
  "title": "Honeycomb Sandwich Panel Defects and How to Find Them",
  "description": "Which NDT method finds disbonds, crushed core, water and node failures in honeycomb sandwich panels, with scan set-up, limits and what to record.",
  "h1": "Honeycomb sandwich panels: the defects that matter and the method that finds each one",
  "summary": "No single test clears a honeycomb panel. Tap testing suits thin skins, through-transmission ultrasound maps both bond lines when both faces can be reached, thermography and shearography cover area quickly from one side, and radiography shows water and damaged core. Match the method to the defect, the skin thickness and the access before anyone starts scanning.",
  "offer": "inspection",
  "handoff": "Outside help is worth having when the skins are too thick for tap testing, only one face can be reached, or a disbond map has to be accepted by someone who was not at the panel.",
  "sections": [
    {
      "heading": "Pick the method from the defect, not from the tool on the shelf",
      "html": "\u003cp>A sandwich panel is two thin skins bonded to a light core. The skins carry bending, the core carries shear, and the adhesive between them carries everything from one to the other. A panel can lose most of its local strength while both faces look perfect, because the adhesive and the core are out of sight.\u003c/p>\u003cp>The person this page is written for has a panel in front of them, a damage report or a scheduled check, and a limited set of tools. The table is the short answer. The sections after it explain why each row reads as it does.\u003c/p>\u003ctable>\u003ccaption>First choice of method by honeycomb defect\u003c/caption>\u003cthead>\u003ctr>\u003cth>Defect\u003c/th>\u003cth>Where it sits\u003c/th>\u003cth>First choice\u003c/th>\u003cth>What tends to miss it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Near-side skin-to-core disbond\u003c/td>\u003ctd>Adhesive under the face being tested\u003c/td>\u003ctd>Tap test on thin skins; bond tester, thermography or shearography on thicker ones\u003c/td>\u003ctd>Visual inspection\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Far-side disbond\u003c/td>\u003ctd>Adhesive under the opposite face\u003c/td>\u003ctd>Through-transmission ultrasound, or repeat the one-sided test from the other face\u003c/td>\u003ctd>Most one-sided tests on deep core\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crushed or buckled core\u003c/td>\u003ctd>Cell walls, usually just under an impact\u003c/td>\u003ctd>Radiography; through-transmission as a screening map\u003c/td>\u003ctd>Tap test if the skin has sprung back and still touches\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water in cells\u003c/td>\u003ctd>Bottom of cells, often near edges and inserts\u003c/td>\u003ctd>Radiography; thermography while the panel is changing temperature\u003c/td>\u003ctd>Bond tester\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Core-to-core or node separation\u003c/td>\u003ctd>Between cells, or at a splice or septum\u003c/td>\u003ctd>Low-frequency pulse-echo with a special probe, or radiography\u003c/td>\u003ctd>Tap test and most bond testers\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Skin delamination or porosity\u003c/td>\u003ctd>Inside the laminate itself\u003c/td>\u003ctd>Pulse-echo ultrasound where the skin is thick enough\u003c/td>\u003ctd>Tap test\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "How the panel is put together, and where that leaves weak places",
      "html": "\u003cp>The core may be aramid paper, aluminium, glass fabric or foam. In honeycomb, each cell wall meets the skin on edge, so the real bonded area is a thin line of adhesive around every cell. During cure the film adhesive should wick up the walls and form a small fillet. That fillet does the work. Starved adhesive, blown core or a skin that bridged over a step will leave cells with no fillet at all.\u003c/p>\u003cp>A few features deserve attention on the drawing before any test is planned:\u003c/p>\u003cul>\u003cli>\u003cstrong>Core splices\u003c/strong>, where two blocks are joined with foaming adhesive that can leave voids.\u003c/li>\u003cli>\u003cstrong>Potted inserts and hard points\u003c/strong>, which change the tap note and block ultrasound without being defects.\u003c/li>\u003cli>\u003cstrong>Ramped edges and closeouts\u003c/strong>, where the core thins and moisture first gets in.\u003c/li>\u003cli>\u003cstrong>Ply drops\u003c/strong>, which step the skin thickness and shift every signal level.\u003c/li>\u003cli>\u003cstrong>A septum\u003c/strong>, a thin layer dividing the core at mid-height, which hides the lower half from a one-sided test.\u003c/li>\u003c/ul>\u003cp>Mark these on the face of the panel with a removable marker. Much of the argument about a sandwich indication disappears when the insert pattern is already drawn next to it. The \u003ca href=\"/defects\">defects index\u003c/a> covers the laminate flaws that occur in solid parts as well.\u003c/p>"
    },
    {
      "heading": "Tap testing: useful, cheap to repeat and easy to over-trust",
      "html": "\u003cp>Tapping works because a disbonded skin behaves like a small drum. The contact between hammer and skin lasts longer when the skin is not supported by the core, and the note goes dull. Instrumented hammers measure that contact time, so they remove some of the dependence on hearing.\u003c/p>\u003cp>A US Federal Aviation Administration (FAA) study of honeycomb structures, listed below, describes tapping as most effective on honeycomb with thin face sheets, and notes that low-frequency bond testing and mechanical impedance analysis are often used on thicker laminates. Prove the limit on a reference panel with your own skin thickness. Older Boeing work for NASA was harsher and called tap testing unreliable for the disbonds in its specimens. Treat a clean tap test as evidence about near-surface disbonds on thin skins, in a quiet place, and nothing more.\u003c/p>\u003ch3>Making a tap test repeatable\u003c/h3>\u003col>\u003cli>Tap a known-good area of the same panel and a reference disbond first.\u003c/li>\u003cli>Lay a grid with a pitch smaller than half the smallest disbond that matters.\u003c/li>\u003cli>Work away from noise, and stop when the hangar gets loud.\u003c/li>\u003cli>Circle the edge of each dull area from the outside in, then from the inside out, and record both lines.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "Ultrasound through the panel and from one side",
      "html": "\u003cp>In through-transmission, a probe on one face sends sound to a probe on the other. A good bond carries sound down the cell walls. A gap at either bond line, or crushed core between them, cuts the signal. The result is a clear plan map of trouble, but the map has no depth: it cannot say which of the two bond lines has failed. Water jets or squirters keep contact steady on a production rig, while air-coupled probes avoid wetting the part and are used on in-service control surfaces.\u003c/p>\u003cp>Pulse-echo needs only one face. On thin honeycomb skins it struggles, because the front echo swamps the bond line echo. It earns its place on thicker skins, for delamination and porosity in the laminate, and as the follow-up that decides which side of a through-transmission indication is open.\u003c/p>\u003cp>Resonance and pitch-catch bond testers sit between the two. They work at low frequency, need little or no couplant, and respond to a change in local stiffness. They must be set up on the same skin, core and adhesive, since a change of core density alone will move the needle.\u003c/p>\u003ctable>\u003ccaption>Example: setting the scan index and estimating time. Figures are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Smallest disbond to be found\u003c/td>\u003ctd>Set by the engineer\u003c/td>\u003ctd>25 mm across\u003c/td>\u003c/tr>\u003ctr>\u003ctd>At least three scan lines across it\u003c/td>\u003ctd>25 mm ÷ 3 = 8.3 mm\u003c/td>\u003ctd>Index of 8 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Panel 1.2 m long by 0.8 m wide\u003c/td>\u003ctd>800 mm ÷ 8 mm = 100 steps\u003c/td>\u003ctd>101 scan lines\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Distance travelled\u003c/td>\u003ctd>101 × 1.2 m\u003c/td>\u003ctd>About 121 m\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time at 100 mm per second\u003c/td>\u003ctd>121 m ÷ 0.1 m/s = 1,212 s\u003c/td>\u003ctd>About 20 minutes, before set-up and turnaround\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Halving the index doubles the time. That is a fair trade on a small flight control and a poor one on a floor panel, so agree the smallest disbond first and let the index follow from it.\u003c/p>"
    },
    {
      "heading": "Heat and light: thermography and shearography on honeycomb",
      "html": "\u003cp>Flash thermography warms the face and watches it cool. Heat flows into a bonded core quickly and stays in the skin over a gap, so a near-side disbond shows as a warm patch. The cell pattern itself is often visible, which is a handy check that the camera is really seeing down to the core. Far-side disbonds are a poor target, because little heat crosses a tall, light core.\u003c/p>\u003cp>Shearography loads the panel slightly, often with a vacuum window or gentle heat, and picks up the tiny bulge over an unsupported skin. It is quick on large, lightly curved faces. The page on \u003ca href=\"/techniques/shearography-on-composite-pressure-vessels\">shearography of wound vessels\u003c/a> explains the fringe pattern and the loading choices in more detail.\u003c/p>\u003ch3>Phased array or thermography for a disbond?\u003c/h3>\u003cp>For thin skins over honeycomb, thermography is usually the better first look: no couplant, no contact, and an area covered in seconds. Phased array ultrasound is the stronger tool where the skin is thick solid carbon laminate, where the question is depth, or where the bond is between two solid laminates and not to a core. On a stiffened solid skin, use phased array to give the depth of the disbond and thermography only to find where to look. Neither will prove that a bond which is touching has any strength.\u003c/p>"
    },
    {
      "heading": "Water, crushed core and what an X-ray can add",
      "html": "\u003cp>Water travels from cell to cell through damaged walls and porous edges. It adds mass, corrodes aluminium core, and can lift a skin when it freezes or boils during a hot repair. That last point makes a moisture check a safety step before any heated cure.\u003c/p>\u003cp>Radiography sees water as lighter-exposed cells with a level or curved edge, and it also shows buckled walls, blown core and splice voids. In the NASA-sponsored Boeing trials, groups of as few as four or five water-filled cells were detected. Adhesive smears and potting compound can look similar, so compare with the drawing and, if possible, tilt the panel and shoot again. Liquid moves; resin does not. X-ray work also needs people authorised under local radiation rules, an exclusion zone and access to both faces.\u003c/p>\u003ctable>\u003ccaption>Example: how little water fifty cells hold. Figures are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Quantity\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Hexagonal cell, 4.8 mm across flats\u003c/td>\u003ctd>0.866 × 4.8² mm²\u003c/td>\u003ctd>20 mm² of area\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Core 20 mm deep\u003c/td>\u003ctd>20 mm² × 20 mm\u003c/td>\u003ctd>0.4 mL in a full cell\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fifty cells, all full\u003c/td>\u003ctd>50 × 0.4 mL\u003c/td>\u003ctd>20 mL, about 20 g\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fifty cells, half full\u003c/td>\u003ctd>20 g ÷ 2\u003c/td>\u003ctd>About 10 g\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ten grams will not show on a workshop scale under a large panel. It can still matter on a balanced control surface: FAA guidance on composite structure notes that disbonding and water ingress in sandwich parts can change stiffness and mass enough to affect flutter.\u003c/p>"
    },
    {
      "heading": "Checking a repair patch before the panel goes back",
      "html": "\u003cp>A bonded or scarfed repair creates new bond lines at the least convenient place, over damage. Inspect in this order: the prepared area before the patch goes on, the cured patch, and the ring of old structure around it that was heated during cure.\u003c/p>\u003cul>\u003cli>Confirm the damage was fully removed. Scan beyond the visible edge, because core crush spreads wider than the skin mark.\u003c/li>\u003cli>Dry the core and prove it dry before the heated cure.\u003c/li>\u003cli>Read the cure chart: temperature at the coldest and hottest thermocouples, vacuum level, and time.\u003c/li>\u003cli>After cure, look for voids at the patch edge and at each ply step, using the same method and settings that sized the original damage.\u003c/li>\u003cli>Re-test a band outside the heater blanket for skin that lifted during cure.\u003c/li>\u003c/ul>\u003cp>An image of a sound patch shows that surfaces are in contact. It does not measure adhesion. FAA advisory material requires bonded repairs to be substantiated and treats adhesion failures as unacceptable, so process control, surface preparation records and witness coupons carry the argument about strength. Inspection carries the argument about voids.\u003c/p>"
    },
    {
      "heading": "From a disbond outline to a decision",
      "html": "\u003cp>A finding is complete when the engineer can act without phoning the inspector. Give the face tested, the bond line affected, the outline with dimensions, the distance to the nearest edge, insert and fastener, and whether the area is dry. State the smallest disbond the set-up showed on the reference panel. The \u003ca href=\"/guides/reference-panel-geometry-records-for-repeat-review\">guide to reference panel records\u003c/a> lists what to keep about that panel.\u003c/p>\u003cul>\u003cli>\u003cstrong>Inside the limits of the repair manual or drawing:\u003c/strong> record, mark, seal any opening, and set the repeat check the manual asks for.\u003c/li>\u003cli>\u003cstrong>Outside the limits:\u003c/strong> stop, protect the area from moisture, and send the outline to the design authority or the owner’s engineer.\u003c/li>\u003cli>\u003cstrong>Uncertain:\u003c/strong> repeat with a second method that works on different physics, for example shearography after a tap test.\u003c/li>\u003c/ul>\u003cp>Disbond growth is judged by overlaying outlines, so use fixed datum points and the same scan index each time.\u003c/p>"
    },
    {
      "heading": "What a clean result leaves unsaid",
      "html": "\u003cp>A sandwich inspection finds gaps, not weakness. A bond with poor chemistry but full contact transmits sound, conducts heat and holds its shape under a light vacuum. Skins that were dented and sprang back may hide crushed core that a tap test accepts. A far-side defect found on a one-sided check is luck. Write the untested bond line, the masked insert areas and the smallest reference defect into the report, so that nobody later reads silence as proof.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can a coin tap test find a disbond on the far side of a honeycomb panel?",
      "a": "Rarely. The tap excites the skin being struck, and a deep core isolates it from the opposite face. Tap the other face directly, or use through-transmission ultrasound if both faces can be reached."
    },
    {
      "q": "Does through-transmission show the depth of a sandwich defect?",
      "a": "No. It shows where sound was lost between the two faces. Follow up from each side with a one-sided test to find out which bond line, or which part of the core, is responsible."
    },
    {
      "q": "How do I tell potting compound from water on a radiograph?",
      "a": "Check the drawing for inserts and splices, then change the panel attitude and take a second exposure. Water shifts and keeps a level surface. Cured resin stays where it was."
    },
    {
      "q": "Why does my bond tester alarm over a repaired area that looks fine?",
      "a": "The repair has a different stiffness. Extra plies, filler or a denser core plug all change the response. Build a reference with the same repair scheme, or switch to a method that maps geometry instead of stiffness."
    },
    {
      "q": "Is a small disbond always a reason to scrap the panel?",
      "a": "No. Many structural repair manuals allow small disbonds by size, spacing and location. The limit belongs to the design authority for that part, so quote the document and compare the measured outline with it."
    },
    {
      "q": "Should the panel be dried before inspection?",
      "a": "Dry the surface so couplant and heat behave consistently, but do not bake the panel before checking for water. Baking can move the moisture you are looking for and may lift a weak skin."
    }
  ],
  "related": [
    "/defects",
    "/methods",
    "/techniques/shearography-on-composite-pressure-vessels",
    "/guides/reference-panel-geometry-records-for-repeat-review"
  ],
  "references": [
    {
      "label": "FAA DOT/FAA/TC-15/63: conventional and advanced NDI for flaws in composite honeycomb aircraft structures",
      "url": "https://rosap.ntl.bts.gov/view/dot/57662/dot_57662_DS1.pdf"
    },
    {
      "label": "NASA CR-165746: in-service inspection methods for graphite-epoxy structures",
      "url": "https://ntrs.nasa.gov/api/citations/19820004269/downloads/19820004269.pdf"
    },
    {
      "label": "FAA Advisory Circular 20-107B, Composite Aircraft Structure",
      "url": "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC20-107B.pdf"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://composite-testing-hub.vercel.app/techniques/sandwich-panel-honeycomb-core-defects-and-detection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://composite-testing-hub.vercel.app/techniques/sandwich-panel-honeycomb-core-defects-and-detection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
