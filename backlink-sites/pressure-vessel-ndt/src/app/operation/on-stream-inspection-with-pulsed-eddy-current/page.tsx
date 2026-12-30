// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pressure-vessel-ndt",
  "path": "/operation/on-stream-inspection-with-pulsed-eddy-current",
  "title": "Pulsed Eddy Current on Pressure Vessels: Uses and Limits",
  "description": "How pulsed eddy current screens insulated vessels in service: averaging area, lift-off, grid set-up, what it misses, what to report and when to use UT.",
  "h1": "On-stream vessel inspection with pulsed eddy current",
  "summary": "Pulsed eddy current (PEC) can screen an insulated carbon steel vessel for broad wall loss while it is running, without removing insulation or jacket. Each reading is an average over an area that grows with insulation thickness. It finds wide thinning and underestimates or misses small deep pits. Use it to choose where to strip insulation and take ultrasonic readings, not to declare a minimum wall.",
  "offer": "inspection",
  "handoff": "A specialist PEC operator is needed for thick insulation, steel jacketing or crowded nozzle areas. Ask for a trial on a known thickness before the full survey.",
  "sections": [
    {
      "heading": "The job PEC does well",
      "html": "\u003cp>Think of an integrity engineer with a large insulated drum, no shutdown for three years and a worry about corrosion under insulation (CUI). Stripping the whole vessel needs scaffolding, weather protection and new cladding. Cutting twenty windows by guesswork may miss the wet area. PEC sits between those choices. It ranks areas, so the windows go where the data points.\u003c/p>\u003cp>It is equally helpful on hot surfaces where ultrasonic couplant is awkward, and on rough or scabbed steel where a normal probe cannot make contact. The probe never has to touch the wall.\u003c/p>\u003cul>\u003cli>\u003cstrong>Good fit:\u003c/strong> carbon or low-alloy steel, wide areas, insulation of even thickness, suspected general or broad local loss.\u003c/li>\u003cli>\u003cstrong>Poor fit:\u003c/strong> stainless steel or nickel alloy walls, isolated pitting, cracks, areas crowded with nozzles and clips, or a request for an exact minimum thickness.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "How the signal becomes a thickness",
      "html": "\u003cp>A coil carries a steady current that magnetises the steel below. When the current is cut, the sudden change drives eddy currents at the near surface of the wall. These currents spread inward and die away. As long as they are still travelling through steel, they decay in a steady pattern. Once they reach the far side, the decay becomes much quicker.\u003c/p>\u003cp>The instrument looks for the time of that change. A thicker wall gives a later change, a thinner wall an earlier one. Timing depends on wall thickness and also on the steel’s magnetic permeability and conductivity, which vary from plate to plate and with temperature.\u003c/p>\u003cp>Because the properties are seldom known, the usual output is relative. A sound area is chosen as 100 per cent and every other reading is stated against it. If the reference area is itself corroded, the whole map looks better than it should. Take an ultrasonic reading at the reference spot whenever it can be reached.\u003c/p>"
    },
    {
      "heading": "The averaging area governs everything",
      "html": "\u003cp>The magnetic field spreads as a cone beneath the probe. One reading represents a patch of wall, often called the footprint or averaging area. Eddyfi, a maker of the equipment, explains that this patch grows as the distance between probe and steel increases. That distance is the lift-off, and on an insulated vessel it is mostly insulation.\u003c/p>\u003cp>Damage larger than the patch is sized with fair accuracy. Damage smaller than it is blended with the sound metal around it. The arithmetic below shows the effect using a simple area average. Real field weighting is not uniform, so treat the figures as a guide to scale only.\u003c/p>\u003ctable>\u003ccaption>Example: 12 mm wall with a 6 mm deep loss (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Share of the footprint that is corroded\u003c/th>\u003cth>Average wall in the footprint\u003c/th>\u003cth>Loss the reading suggests\u003c/th>\u003cth>True loss at the deepest point\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>100%\u003c/td>\u003ctd>6.0 mm\u003c/td>\u003ctd>50%\u003c/td>\u003ctd>50%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>50%\u003c/td>\u003ctd>9.0 mm\u003c/td>\u003ctd>25%\u003c/td>\u003ctd>50%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>25%\u003c/td>\u003ctd>10.5 mm\u003c/td>\u003ctd>12.5%\u003c/td>\u003ctd>50%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5%\u003c/td>\u003ctd>11.7 mm\u003c/td>\u003ctd>2.5%\u003c/td>\u003ctd>50%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last row is a pit halfway through the wall that gives a reading most people would ignore. The software can apply a correction for undersizing when the damage appears as a clear local dip in closely spaced data. It cannot restore a pit that hardly shows in the first place.\u003c/p>"
    },
    {
      "heading": "What changes the reading apart from corrosion",
      "html": "\u003cp>Many shapes on a PEC map have nothing to do with metal loss. Mark them on the drawing before the survey so that nobody chases them later.\u003c/p>\u003ctable>\u003ccaption>False patterns and how to separate them\u003c/caption>\u003cthead>\u003ctr>\u003cth>Source\u003c/th>\u003cth>Effect on the map\u003c/th>\u003cth>How to check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Nozzle, flange or manway close by\u003c/td>\u003ctd>Thicker or unstable readings in a ring\u003c/td>\u003ctd>Stay clear by about a footprint width; use another method there\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Insulation support ring or stiffener\u003c/td>\u003ctd>Straight band of apparent extra thickness\u003c/td>\u003ctd>Compare with the fabrication drawing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plate change at a seam\u003c/td>\u003ctd>Step along the weld line\u003c/td>\u003ctd>Measure each plate against its own reference\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Galvanised or steel jacket\u003c/td>\u003ctd>Weaker or distorted signal\u003c/td>\u003ctd>Trial with the same jacket; ask for a suitable probe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Uneven or crushed insulation\u003c/td>\u003ctd>Footprint changes from point to point\u003c/td>\u003ctd>Record lift-off at each location\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wire mesh in the insulation\u003c/td>\u003ctd>Extra noise, sometimes a constant offset\u003c/td>\u003ctd>Check the insulation specification\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Probe movement or plant vibration\u003c/td>\u003ctd>Scattered repeat readings\u003c/td>\u003ctd>Hold still, repeat, reject poor signals\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Corrosion product under the jacket\u003c/td>\u003ctd>Lifts the jacket and adds distance\u003c/td>\u003ctd>Open a window at the bulge\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Thick rust can look like sound metal to the eye, but it is not read as full steel wall by PEC. It still adds lift-off, and scale that is magnetic can distort the signal. Confirm heavy scabbing with the insulation off.\u003c/p>"
    },
    {
      "heading": "Laying out the survey",
      "html": "\u003cp>Grid spacing should follow from the footprint, not from a round number. A practical rule is to space readings no wider than half the footprint in areas of concern, so that damage appears in more than one reading. Ask the operator what footprint applies to this probe at this lift-off, and have the answer written in the procedure.\u003c/p>\u003cp>Here is an example. A drum is 2.4 m in diameter and 6 m long, with 75 mm of insulation. The operator states a footprint of about 150 mm. A 75 mm grid over the entire shell would need roughly 100 positions round the circumference, since π × 2,400 ÷ 75 is 100.5, and 80 along the length. That is 8,000 readings, which is hard to justify.\u003c/p>\u003col>\u003cli>Pick zones where water can enter and collect: under nozzles, at support rings, along the bottom, near damaged cladding.\u003c/li>\u003cli>Survey those zones on the tight 75 mm grid.\u003c/li>\u003cli>Survey the remaining shell on a 300 mm grid, accepting in writing that only broad loss will be found there.\u003c/li>\u003cli>Mark the datum, rows and columns on the jacket and on the drawing.\u003c/li>\u003cli>Repeat at least one row at the start, middle and end of each shift to show drift.\u003c/li>\u003cli>Extend the tight grid around any low group until readings return to the surrounding level.\u003c/li>\u003c/ol>\u003cp>With a 300 mm grid, the shell needs about 25 by 20 positions, or 500 readings. Adding four zones of 1 m by 1 m on the tight grid gives about 4 × 14 × 14 = 784 more. The total is close to 1,300 instead of 8,000, and the effort is where the risk is.\u003c/p>"
    },
    {
      "heading": "Proving it before relying on it",
      "html": "\u003cp>ISO 20669 covers pulsed eddy current testing of ferromagnetic metallic components. Its published scope is in-service carbon and low-alloy steel, 3 mm to 65 mm thick, under coatings or insulation up to 200 mm. It excludes cracks and local pitting, and it sets no acceptance criteria. Name the edition in the scope and ask how the operator’s procedure meets it. A certificate for conventional eddy current testing of tubes does not by itself show experience with this technique.\u003c/p>\u003cp>Operators should be qualified for this method under the employer’s or a recognised certification scheme, with practice on insulated steel. Review a sample report from an earlier insulated vessel and look for the footprint statement, the rejected signals and the ultrasonic comparison.\u003c/p>\u003cp>A short site trial settles most doubts. Use a plate of similar steel with machined areas of known depth, placed under the same insulation and jacket. Then open one window on the vessel at a sound area and one at the lowest PEC reading, and compare both with ultrasonic values.\u003c/p>\u003cul>\u003cli>Write down the smallest damage that was reliably seen, giving diameter and depth together.\u003c/li>\u003cli>Write down the spread of ten repeat readings on one spot.\u003c/li>\u003cli>Agree what drop from the reference triggers insulation removal. The number should be larger than the spread and smaller than the loss that worries the inspector.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "From PEC result to action",
      "html": "\u003cp>Treat the map as a sorting tool. A useful scheme has three groups, set for the vessel in question.\u003c/p>\u003ctable>\u003ccaption>Example: response bands for one vessel (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Reading against reference\u003c/th>\u003cth>Meaning\u003c/th>\u003cth>Next step\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>95% or more\u003c/td>\u003ctd>No broad loss seen\u003c/td>\u003ctd>Keep the record; rely on visual CUI checks for small damage\u003c/td>\u003c/tr>\u003ctr>\u003ctd>85% to 95%\u003c/td>\u003ctd>Possible loss, plate variation or geometry\u003c/td>\u003ctd>Repeat on a tighter grid; compare with the drawing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Below 85%\u003c/td>\u003ctd>Probable broad loss, or deeper loss over part of the footprint\u003c/td>\u003ctd>Remove insulation, clean, examine by eye and with ultrasonic readings\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Never enter a PEC average as the present minimum thickness in a remaining life calculation. The average is higher than the thinnest spot whenever loss is uneven. Use the ultrasonic or pit gauge value from the opened window.\u003c/p>\u003cp>PEC also cannot tell which side is corroded. A low area may be CUI outside or process corrosion inside. Once insulation is off, the outer surface gives the answer. If it is sound, the loss is internal and the internal inspection plan needs another look.\u003c/p>"
    },
    {
      "heading": "Repeat surveys on a hot vessel",
      "html": "\u003cp>PEC can be repeated at the same position to follow change over time, for example on a line of points above a hot bottom head. Comparing a spot with its own earlier reading removes most of the uncertainty about steel properties, provided position, lift-off and temperature are the same.\u003c/p>\u003cp>Permanent markers or a fixed frame are therefore worth fitting. A small trend is more believable when several neighbouring points move together. If only one point drops, check the probe position first. Send a sudden step at every point back to the operator, because a changed probe or setting is likelier than corrosion everywhere at once. Trends show change in average wall, so a deepening pit can still go unseen beneath a flat line.\u003c/p>"
    },
    {
      "heading": "Whether it can stand in for an internal inspection",
      "html": "\u003cp>Not on its own. An on-stream inspection has to give the inspector the information that an internal would have given for the damage expected. PEC contributes evidence on broad thinning. It adds nothing about cracks, linings, trays or scattered pits.\u003c/p>\u003cp>Combine it with ultrasonic readings at fixed points, an external visual inspection and any weld examination that the service calls for. The conditions that must be met are set out in the article on the \u003ca href=\"/operation/api-510-internal-vs-external-inspection-decision\">API 510 inspection decision\u003c/a>. For long, plain shells, long-range ultrasonic screening is another option, with different blind areas.\u003c/p>"
    },
    {
      "heading": "What the report must contain",
      "html": "\u003cul>\u003cli>Vessel, date, metal temperature, insulation type and thickness, jacket metal and thickness.\u003c/li>\u003cli>Instrument, probe, stated footprint at the working lift-off, and procedure number with revision.\u003c/li>\u003cli>Reference location and how its true thickness was obtained.\u003c/li>\u003cli>Grid drawing with datum, spacing, skipped positions and the reason for each.\u003c/li>\u003cli>Results as a percentage and, where a measured reference exists, as average wall.\u003c/li>\u003cli>Repeatability check and rejected signals.\u003c/li>\u003cli>Verification windows with the ultrasonic value next to the PEC value.\u003c/li>\u003cli>A plain statement of the smallest damage the survey could be expected to show.\u003c/li>\u003c/ul>\u003cp>The final item is the one most often missing, and it is the one the inspector needs. “No significant loss found” has meaning only beside the size of loss that would have been found.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can pulsed eddy current measure through insulation and cladding?",
      "a": "Yes, on ferromagnetic steel, within the lift-off range of the probe. Thicker insulation widens the averaging area, and steel or galvanised jackets make the measurement harder than aluminium or stainless ones."
    },
    {
      "q": "Does PEC give the minimum wall thickness?",
      "a": "No. It gives an average over its footprint, usually as a percentage of a reference area. Minimum thickness needs ultrasonic readings or a pit gauge on the exposed surface."
    },
    {
      "q": "Does PEC work on stainless steel vessels?",
      "a": "The common technique is made for ferromagnetic steel, so austenitic stainless vessels need another method. A thin stainless jacket over a carbon steel vessel is a different matter and can often be tested through."
    },
    {
      "q": "Will PEC find pitting under insulation?",
      "a": "Only when the pits are clustered or wide enough to lower the average. A single small deep pit can be hidden completely."
    },
    {
      "q": "Can PEC detect cracks?",
      "a": "Not in this use. It responds to average metal thickness beneath the probe. Cracks need surface methods or angle-beam ultrasonics."
    },
    {
      "q": "Does the vessel have to be shut down?",
      "a": "No. The probe works from outside the jacket. Surface temperature, vibration, access and the site’s rules for electrical equipment still have to be checked."
    }
  ],
  "related": [
    "/operation/api-510-internal-vs-external-inspection-decision",
    "/operation/corrosion-monitoring-locations-cml-selection-guide"
  ],
  "references": [
    {
      "label": "ISO 20669:2017, Pulsed eddy current testing of ferromagnetic metallic components",
      "url": "https://www.iso.org/standard/68784.html"
    },
    {
      "label": "Eddyfi Technologies, Mitigating defect undersizing in pulsed eddy current inspection",
      "url": "https://blog.eddyfi.com/en/mitigating-defect-undersizing-in-pulsed-eddy-current-inspection"
    },
    {
      "label": "Morozov, Dobie and Gachagan (2017), Assessment of corrosion under insulation and engineered temporary wraps using pulsed eddy-current techniques",
      "url": "https://strathprints.strath.ac.uk/id/eprint/65173"
    },
    {
      "label": "API 510, Pressure Vessel Inspection Code, 9th edition 2006 (public copy)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.510.2006.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pressure-vessel-ndt.vercel.app/operation/on-stream-inspection-with-pulsed-eddy-current" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pressure-vessel-ndt.vercel.app/operation/on-stream-inspection-with-pulsed-eddy-current", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
