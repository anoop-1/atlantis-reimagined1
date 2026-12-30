// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "petrochemical-ndt-hub",
  "path": "/processes/coker-drum-inspection-program-bulge-and-crack",
  "title": "Coke Drum Inspection: Tracking Bulges and Mapping Cracks",
  "description": "How to run a coke drum inspection program: laser bulge surveys on one datum, crack mapping at girth and skirt welds, survey timing and what to record.",
  "h1": "Coke drum inspection: tracking bulges and mapping the cracks they cause",
  "summary": "A coke drum program needs two linked records: a laser survey of the shell shape, repeated on the same datum, and a crack map of the girth welds, skirt weld and nozzles. The shape record shows where strain is building up. The crack map shows where the metal has started to open. Compare both at every survey, then choose the next examination.",
  "offer": "inspection",
  "handoff": "Bring in outside help when the skirt weld or a bulged girth weld needs ultrasonic sizing during a short outage. Give the contractor the last laser survey, the weld map and every previous crack report before the scope is agreed.",
  "sections": [
    {
      "heading": "What the drum owner should have on file before the next outage",
      "html": "\u003cp>This page is for the inspection engineer who owns the coke drums and has to fix the scope for the next survey. Four records should already exist for each drum. If one is missing, getting it comes before any new technique.\u003c/p>\n\u003cul>\u003cli>A baseline shape survey, ideally taken when the drum was new, with its datum and grid described.\u003c/li>\u003cli>A weld map showing every girth seam, long seam, nozzle, skirt attachment and past repair.\u003c/li>\u003cli>A crack register that follows each indication by its own number from one outage to the next.\u003c/li>\u003cli>A cycle count, because a drum ages by cycles and by how hard each quench was, not by calendar years alone.\u003c/li>\u003c/ul>\n\u003cp>API Technical Report 934-G covers the design, fabrication, inspection and repair of coke drums. It is a technical report, not a rule. It describes how operators inspect for bulging, cracking and leaning, and leaves the program to the owner.\u003c/p>"
    },
    {
      "heading": "Why a drum changes shape at all",
      "html": "\u003cp>Coke drums are tall, thin and hot. One industry description gives diameters of 6 to 9 m, heights of 24 to 30 m, pressures of only a few bar and feed above 480 °C. Shells are commonly chromium-molybdenum steel with a thin corrosion-resistant lining, called cladding, on the inside.\u003c/p>\n\u003cp>Pressure is not what wears them out. In each cycle the shell is heated, filled with hot feed, then quenched with water while a solid mass of coke stands inside. Water finds channels through and around the coke. One strip of wall can be cold while the metal beside it is still hot. The cold strip tries to shrink and the hot metal holds it back, so part of the wall yields. Coke that has gripped the wall can also stop the shell from contracting.\u003c/p>\n\u003cp>Repeat that for years and the yielding adds up in one direction. The shell grows outward between the girth welds, and the weld seams, which often have different strength from the plate, stay in or stand out as ridges. The result is the familiar corset or balloon profile. The bulge is the trace left by repeated strain, and it also bends the wall every time pressure or temperature changes.\u003c/p>\n\u003cp>Changes to operation show up in the shell. At an industry question-and-answer session, a refiner reported that strain gauge readings roughly doubled after a change to single-side feed entry. Speakers there also linked that entry style with bowing, where the whole drum leans or curves like a banana.\u003c/p>"
    },
    {
      "heading": "Where cracks start, and which side to look from",
      "html": "\u003cp>Most cracking is low-cycle thermal fatigue: a modest number of severe strain cycles rather than millions of gentle ones. It prefers places where the shape, stiffness or metal changes.\u003c/p>\u003ctable>\u003ccaption>Crack locations on a coke drum and a practical first look\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Why it cracks\u003c/th>\u003cth>First examination\u003c/th>\u003cth>What that look can miss\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Girth welds in or beside a bulge\u003c/td>\u003ctd>Bending from the bulge adds to weld geometry\u003c/td>\u003ctd>Inside visual and surface method on cleaned metal; shear wave or phased array from outside\u003c/td>\u003ctd>Tight cracks under coke residue; cracks lying under cladding\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Skirt-to-shell weld\u003c/td>\u003ctd>The skirt runs cooler than the shell, so the joint flexes on every fill and quench\u003c/td>\u003ctd>Magnetic particle outside where reachable, plus angle-beam ultrasonics through the joint\u003c/td>\u003ctd>Cracks growing from the crevice side that never reach the outside face\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Skirt slots and keyholes\u003c/td>\u003ctd>Slot ends concentrate the strain they were cut to relieve\u003c/td>\u003ctd>Close visual and magnetic particle or penetrant\u003c/td>\u003ctd>Cracks hidden by insulation or fireproofing left in place\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Feed inlet and bottom cone\u003c/td>\u003ctd>Hottest inlet flow and the first quench water\u003c/td>\u003ctd>Internal visual, penetrant on lined surfaces\u003c/td>\u003ctd>Cracks in the base metal behind a sound-looking lining\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Previous weld repairs\u003c/td>\u003ctd>Residual stress and a new hard zone beside old metal\u003c/td>\u003ctd>The same method that accepted the repair, repeated\u003c/td>\u003ctd>Growth at the toe if only the repair centre is checked\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>An API survey from 1996, quoted in a University of Alberta thesis, found cracking in 89 percent of slotted skirts. It put the average life before the first through-wall crack at about 4,000 cycles. An average hides the early failures, so a young drum should not be treated as a safe one.\u003c/p>"
    },
    {
      "heading": "Running a laser survey that can be compared with the last one",
      "html": "\u003cp>A laser scanner lowered through the top flange measures the distance to the wall at thousands of points. It produces a radius map by height and by angle. A single map is interesting. The value comes from subtracting one map from another, and that only works if the set-up is controlled.\u003c/p>\n\u003col>\u003cli>\u003cstrong>Fix the datum.\u003c/strong> Use the same physical references each time, such as the bottom flange face for height and a named nozzle for zero degrees.\u003c/li>\u003cli>\u003cstrong>Fix the grid.\u003c/strong> State the spacing up the wall and round the circumference. A coarser grid can step over the peak.\u003c/li>\u003cli>\u003cstrong>State the reference shape.\u003c/strong> Deviation from nominal radius and deviation from a best-fit cylinder give different numbers for the same wall.\u003c/li>\u003cli>\u003cstrong>Separate lean from bulge.\u003c/strong> A bowed drum looks bulged on one side if the centreline is assumed to be straight.\u003c/li>\u003cli>\u003cstrong>Clean first.\u003c/strong> Coke left on the wall reads as an inward dent.\u003c/li>\u003cli>\u003cstrong>Keep the raw point file.\u003c/strong> A picture in a report cannot be re-processed.\u003c/li>\u003c/ol>\n\u003cp>Refiners who have discussed this in public advise keeping the same technology and the same vendor over time, because results shifted when they changed. If a change cannot be avoided, scan once with both systems, or have the new contractor re-process the old raw data.\u003c/p>"
    },
    {
      "heading": "Worked example: the same height, two different bulges",
      "html": "\u003cp>Peak height is the number people quote, yet sharpness often matters more. A short, steep bulge bends the wall harder than a long, gentle one. The figures below are illustrative and do not come from a real drum.\u003c/p>\u003ctable>\u003ccaption>Example: maximum outward deviation in millimetres, same datum and grid\u003c/caption>\u003cthead>\u003ctr>\u003cth>Survey year\u003c/th>\u003cth>Bulge A, course 3\u003c/th>\u003cth>Bulge B, course 5\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>2019\u003c/td>\u003ctd>38\u003c/td>\u003ctd>55\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2022\u003c/td>\u003ctd>47\u003c/td>\u003ctd>58\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2025\u003c/td>\u003ctd>62\u003c/td>\u003ctd>61\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Axial length of the bulge\u003c/td>\u003ctd>900\u003c/td>\u003ctd>2,400\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Height divided by length, 2025\u003c/td>\u003ctd>0.069\u003c/td>\u003ctd>0.025\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Bulge A grew 9 mm in the first three years, or 3.0 mm a year, then 15 mm in the next three, or 5.0 mm a year. Bulge B grew 1.0 mm a year in both periods. In 2025 the two are almost the same height. Bulge A is still the one to act on, because it is nearly three times steeper and its growth is speeding up.\u003c/p>\n\u003cp>The simple height-to-length ratio is only a sorting aid. Bulge severity is properly judged by a stress analysis of the measured shape. Several methods exist, some built on a stress concentration factor for each area of wall. That analysis, and any fitness-for-service assessment to API 579-1/ASME FFS-1, belongs to the owner's engineer or a specialist the owner appoints. The inspector's task is to supply a shape map that can be trusted.\u003c/p>"
    },
    {
      "heading": "Putting the crack map on top of the shape map",
      "html": "\u003cp>Plot both sets of data on one unrolled drawing of the shell, with height up the side and degrees along the bottom. Mark each indication with its register number, length, depth where measured, and the surface it breaks. Three patterns are worth looking for.\u003c/p>\n\u003cul>\u003cli>\u003cstrong>Cracks at the shoulder of a bulge.\u003c/strong> These agree with bending. Widen the ultrasonic scan along the same seam, on both sides of the weld.\u003c/li>\u003cli>\u003cstrong>Cracks with no bulge.\u003c/strong> Look for a local cause: a repair, a hard weld, a nozzle or a support.\u003c/li>\u003cli>\u003cstrong>A sharp bulge with no cracks.\u003c/strong> Do not relax. Check first that the technique used could have found them.\u003c/li>\u003c/ul>\n\u003cp>Techniques differ in what they prove. Remote video covers a large area quickly, but operators report that it cannot be relied on for hairline or buried cracks. Penetrant and magnetic particle testing find cracks open to a prepared surface and give length only. Magnetic particle does not work on an austenitic lining. Phased array ultrasonics and time-of-flight diffraction can give depth, with extra care where the beam crosses cladding. Alternating current field measurement can size surface cracks through thin coatings. Acoustic emission listens to the whole drum over many cycles and points to active areas, but it does not size anything by itself.\u003c/p>\n\u003cp>The page on \u003ca href=\"/guides/damage-question-to-examination-scope\">turning a damage question into an examination scope\u003c/a> gives a way to write each choice down so that the outage crew knows why it is there.\u003c/p>"
    },
    {
      "heading": "Growth per cycle: a second example with numbers",
      "html": "\u003cp>Say a crack on the outside of a skirt weld was sized at 4 mm deep in one outage and 9 mm in the next. These values are invented to show the method.\u003c/p>\u003ctable>\u003ccaption>Example: turning two depth readings into a rate\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Full cycles per year at one cycle every 36 hours\u003c/td>\u003ctd>8,760 ÷ 36\u003c/td>\u003ctd>243\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cycles between outages two years apart\u003c/td>\u003ctd>243 × 2\u003c/td>\u003ctd>486\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Measured growth\u003c/td>\u003ctd>9 − 4\u003c/td>\u003ctd>5 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Average growth per cycle\u003c/td>\u003ctd>5 ÷ 486\u003c/td>\u003ctd>0.0103 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Same sum if each reading could be 1 mm out\u003c/td>\u003ctd>3 to 7 mm ÷ 486\u003c/td>\u003ctd>0.006 to 0.014 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last row is the honest one. A range that wide changes the answer more than most debates about formulas. Fatigue cracks also tend to speed up as they deepen, so a straight-line forecast flatters the drum. Use the rate to rank cracks and to argue for an earlier look, and leave the decision to run to the engineer who carries out the crack assessment.\u003c/p>"
    },
    {
      "heading": "Setting the survey calendar",
      "html": "\u003cp>No interval suits every drum. Public answers from refiners show the spread. One described external examination at gaps of no more than three years, moving to yearly after year four. Another laser-scanned every three years and went to yearly once critical bulging or cracking appeared. For new drums, some take a baseline scan before start-up, while others first look inside within a few years.\u003c/p>\n\u003cp>One sequence they described fits planning well: a laser scan one to two years before the turnaround, acoustic emission monitoring roughly six months to a year before, then targeted ultrasonics and surface testing in the outage. The early scan leaves time to order plate and qualify welding if a course has to be replaced.\u003c/p>\n\u003cp>Shorten the interval when any of these occur: a faster fill or quench, a new feed entry arrangement, a jump in bulge growth, a leak, a through-wall crack on a sister drum, or a repair in a bulged area. Record hot spots and unusual quench events between surveys. They often explain the next map.\u003c/p>"
    },
    {
      "heading": "When something is found",
      "html": "\u003cp>Take the finding through the same steps each time. Confirm it with a second technique or a second operator. Size it. Place it on the unrolled map. Compare it with the last survey. Then pass it to the owner's engineer with the wall thickness, the material, and the pressure and temperature history of that area.\u003c/p>\n\u003cp>Common outcomes are to monitor, to grind out and blend a shallow crack, to weld-repair, or to replace a section of shell. A repair needs its own baseline: examine it when new and give it a register entry, since repaired seams are frequent sites for the next crack. Repairs that straighten the profile also reset the shape record, so scan again afterwards. A \u003ca href=\"/guides/turnaround-emergent-scope-decision-log\">decision log for emergent scope\u003c/a> keeps the reasons with the finding.\u003c/p>\n\u003cp>People come before data. Regulators in the United States have issued a hazard alert on delayed coker units covering drum opening, hot water, steam and falling coke. No survey is worth entering a drum, or standing beneath one, before the unit has released it.\u003c/p>"
    },
    {
      "heading": "What this program cannot tell you",
      "html": "\u003cp>A laser map shows shape, not stress and not cracks. A clean surface test says nothing about the metal under the lining. Acoustic emission can stay quiet if the cycles monitored were mild. Ultrasonic depth at the skirt crevice is uncertain because the geometry itself returns echoes. State these limits in the report, beside the areas that could not be reached, so that a blank space on the map is never read as sound metal.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How often should a coke drum be laser scanned?",
      "a": "There is no single required interval. Refiners have described scans every three years, moving to yearly once critical bulging or cracking appears. Base the date on bulge growth, crack history, cycle severity and changes to feed or quench."
    },
    {
      "q": "Is a bulge a reason to shut a coke drum down?",
      "a": "Not by itself. Many drums run with bulges. What matters is how sharp the bulge is, how fast it grows and whether cracks lie on it. The owner's engineer decides after analysing the measured shape."
    },
    {
      "q": "Can cracks be found without entering the drum?",
      "a": "Many can. External shear wave, phased array and time-of-flight diffraction reach girth and skirt welds from outside, and acoustic emission monitors the whole drum in service. Surface testing of the inside still needs access to cleaned metal."
    },
    {
      "q": "Why does the skirt weld crack so often?",
      "a": "The shell heats and cools quickly while the skirt lags behind. The joint between them flexes on every cycle. Slots in the skirt relieve part of that strain but can develop cracks at their ends."
    },
    {
      "q": "Does acoustic emission replace ultrasonic testing on a drum?",
      "a": "No. It shows where something is active during the cycles monitored. It cannot give crack depth on its own, so active areas need follow-up with ultrasonics or a surface method."
    },
    {
      "q": "What document covers coke drum inspection?",
      "a": "API Technical Report 934-G addresses design, fabrication, operation, inspection and repair of coke drums. API 510 or the local pressure equipment rules still govern the vessel. Confirm the edition your site has adopted."
    }
  ],
  "related": [
    "/guides/damage-question-to-examination-scope",
    "/guides/turnaround-emergent-scope-decision-log",
    "/processes/high-temperature-hydrogen-attack-htha-inspection-strategy"
  ],
  "references": [
    {
      "label": "API TR 934-G preview: Design, Fabrication, Operational Effects, Inspection, Assessment and Repair of Coke Drums",
      "url": "https://store.accuristech.com/api/products/preview/1914735"
    },
    {
      "label": "AFPM question and answer: coke drum inspection practice",
      "url": "https://afpm.org/print/pdf/node/41196"
    },
    {
      "label": "University of Alberta thesis on coke drum behaviour (Wang, 2017)",
      "url": "https://era.library.ualberta.ca/files/ccc08hg02r/Wang_Edward_L_201705_MSc.pdf"
    },
    {
      "label": "US EPA and OSHA alert: hazards of delayed coker unit operations",
      "url": "https://epa.gov/rmp/chemical-safety-alert-hazards-delayed-coker-unit-dcu-operations"
    },
    {
      "label": "Inspenet: coke drum inspection and management",
      "url": "https://inspenet.com/en/articles/coke-drum-inspection-and-management/"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://petrochemical-ndt-hub.vercel.app/processes/coker-drum-inspection-program-bulge-and-crack" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://petrochemical-ndt-hub.vercel.app/processes/coker-drum-inspection-program-bulge-and-crack", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
