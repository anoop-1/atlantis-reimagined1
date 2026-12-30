// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "nuclear-ndt-resource",
  "path": "/techniques/asme-section-xi-iwe-iwl-containment-inspection",
  "title": "IWE and IWL Containment Inspection: Walkdown Guide",
  "description": "How to plan and record an ASME Section XI IWE and IWL containment inspection: liner corrosion, moisture barriers, wall loss sums, tendons and concrete signs.",
  "h1": "ASME Section XI IWE and IWL containment inspection: a walkdown guide for the responsible engineer",
  "summary": "IWE covers the metal part of a containment: steel shells, liners, penetrations, airlocks, bolting and moisture barriers. IWL covers the concrete and its post-tensioning tendons. Plan them as one job, because water that gets into concrete damages the liner behind it. Walk the accessible surface, look hardest where moisture collects, measure wall loss there, and evaluate the hidden areas next to anything you find.",
  "offer": "consulting",
  "handoff": "The licensee's responsible engineer owns containment acceptance decisions, and the examinations belong under the plant's approved program. An outside reviewer can still help by checking that a zone map, a thickness table or a walkdown record is complete and readable.",
  "sections": [
    {
      "heading": "Plan the route by water, not by elevation",
      "html": "\u003cp>The usual walkdown starts at the lowest floor and works up. A better order follows water. Normal operation does little to wear out containment metal and concrete. What removes metal is moisture held against steel for years, and what opens concrete is water, freezing, or corrosion of the bars inside it.\u003c/p>\u003cp>Before the outage, mark up the containment drawings with every place that water can enter, run and stand. Then list the condition reports for leaks, spills and blocked drains since the last exam. The marked drawing tells you where to spend time.\u003c/p>\u003ctable>\u003ccaption>Water map for a containment walkdown\u003c/caption>\u003cthead>\u003ctr>\u003cth>Where water collects\u003c/th>\u003cth>What it attacks\u003c/th>\u003cth>What to look for first\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Joint between the concrete floor and the liner or shell\u003c/td>\u003ctd>Steel just below the floor line\u003c/td>\u003ctd>Cracked, shrunken or missing moisture barrier; rust stain at the joint\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Behind insulation or coatings on the liner\u003c/td>\u003ctd>Painted steel surface\u003c/td>\u003ctd>Blistering, bulges, rust bleeding through\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Refuelling seal and drains on some boiling water reactors\u003c/td>\u003ctd>Outside of the drywell shell in an air gap\u003c/td>\u003ctd>Water in sand pocket or gap drains, blocked drains\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tendon anchorage under a dome or ring girder\u003c/td>\u003ctd>Anchor head, wedges, wire or strand ends\u003c/td>\u003ctd>Leaking grease, water in the cap, rust, cracked concrete around the bearing plate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Below grade outer wall\u003c/td>\u003ctd>Concrete cover and reinforcement\u003c/td>\u003ctd>Leaching deposits, damp patches, groundwater marks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dome roof and parapet\u003c/td>\u003ctd>Concrete surface and waterproofing\u003c/td>\u003ctd>Ponding, scaling, spalls, failed sealant\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "What IWE and IWL each cover",
      "html": "\u003cp>The two subsections use different methods and different schedules, and at most plants different people sign for them. IWE is written around visual examination of metal surfaces, with ultrasonic thickness readings where one side is out of reach. IWL is written around visual examination of concrete by, or under, a responsible engineer. It adds physical tests on tendons where the structure has an unbonded post-tensioning system.\u003c/p>\u003ctable>\u003ccaption>Division of work between the two subsections\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>IWE, metal\u003c/th>\u003cth>IWL, concrete\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Structure\u003c/td>\u003ctd>Class MC steel containments and metallic liners of concrete containments\u003c/td>\u003ctd>Reinforced and post-tensioned concrete containments\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Main method\u003c/td>\u003ctd>General visual, with closer visual exam and thickness readings in areas marked for augmented exam\u003c/td>\u003ctd>General visual of all accessible concrete; detailed visual of suspect areas and around selected anchorages\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Timing\u003c/td>\u003ctd>By inspection period and interval, from the IWE schedule\u003c/td>\u003ctd>One, three and five years after the structural integrity test, then every five years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Physical tests\u003c/td>\u003ctd>UT thickness; surface exam in some cases\u003c/td>\u003ctd>Tendon lift-off force, wire or strand test, grease and free water analysis\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Commonly excluded\u003c/td>\u003ctd>Embedded or inaccessible metal, subject to evaluation\u003c/td>\u003ctd>Concrete under the liner, foundations and backfilled walls, subject to evaluation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Who judges\u003c/td>\u003ctd>Owner's engineer against IWE acceptance rules\u003c/td>\u003ctd>Responsible engineer, licensed and experienced in concrete\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The IWL timing and the exclusions above come from the ageing management description in NUREG-2191. The NRC also attaches conditions to both subsections in 10 CFR 50.55a, and those conditions depend on the edition. For editions from 2021 onward the IWE conditions are a shorter list than for older ones. Look up the paragraph for your own edition before you copy an old checklist.\u003c/p>\u003cp>A spent fuel pool liner is not part of this scope, although it is often handled by the same team. It is a thin stainless membrane whose leaks are found through the leak-chase channels and drain monitoring behind the seams. Keep it in its own program with its own drawings.\u003c/p>"
    },
    {
      "heading": "Metal: the areas that need augmented exam",
      "html": "\u003cp>A general visual exam from the floor finds big changes. It misses a pit behind a moisture barrier. IWE therefore asks the owner to identify surface areas likely to suffer accelerated degradation and to look at those more closely. According to the NUREG-2191 description, areas with both sides accessible get a close visual exam. Areas reachable from one side only get ultrasonic thickness readings.\u003c/p>\u003cp>The barrier at the floor joint is examined for wear, damage, erosion, tears and surface cracks, because its failure lets water reach steel that nobody can see. Pull back or remove a small length where the seal looks doubtful. Clean the steel, photograph it, then measure.\u003c/p>\u003cul>\u003cli>\u003cstrong>Set a grid.\u003c/strong> Mark a one-inch or two-inch grid and number it, so that the next person can find the same point.\u003c/li>\u003cli>\u003cstrong>Clean to sound metal.\u003c/strong> A corrosion scab lifts the probe and gives a thick reading.\u003c/li>\u003cli>\u003cstrong>Mind the coating.\u003c/strong> Use a multiple-echo method, or remove the paint, or the coating thickness is added to the steel.\u003c/li>\u003cli>\u003cstrong>Scan between points.\u003c/strong> Slide the probe across the grid cell and record the lowest value, not only the value at the corner.\u003c/li>\u003cli>\u003cstrong>Record drop-outs.\u003c/strong> A lost back-wall echo over a pitted patch is information.\u003c/li>\u003c/ul>\u003cp>Damage that starts on the concrete side is the hard case. Wood, gloves or other debris left against the liner during construction can hold moisture and corrode it from behind. The painted face looks normal until a blister appears. An NRC notice from 1997 on liner plate corrosion in concrete containments treats this subject. Any local bulge in the paint should be cleaned and measured rather than repainted.\u003c/p>"
    },
    {
      "heading": "Wall loss arithmetic for a liner",
      "html": "\u003cp>NUREG-2191 describes a clear trigger. Local metal loss greater than 10 per cent of nominal wall, or loss projected to pass that before the next exam, is documented and then either corrected or accepted by engineering evaluation. The second half of that sentence is the one that gets missed. All readings here are invented for the example.\u003c/p>\u003ctable>\u003ccaption>Example: liner with 0.375 in. nominal wall, 10% loss = 0.0375 in., trigger = 0.3375 in., next exam in 4 years\u003c/caption>\u003cthead>\u003ctr>\u003cth>Point\u003c/th>\u003cth>Six years ago\u003c/th>\u003cth>Now\u003c/th>\u003cth>Loss rate per year\u003c/th>\u003cth>Projected at next exam\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>C4\u003c/td>\u003ctd>0.364 in.\u003c/td>\u003ctd>0.352 in.\u003c/td>\u003ctd>0.002 in.\u003c/td>\u003ctd>0.344 in.\u003c/td>\u003ctd>Above trigger; keep monitoring\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C5\u003c/td>\u003ctd>0.357 in.\u003c/td>\u003ctd>0.345 in.\u003c/td>\u003ctd>0.002 in.\u003c/td>\u003ctd>0.337 in.\u003c/td>\u003ctd>Passes today, projected below trigger; evaluate now\u003c/td>\u003c/tr>\u003ctr>\u003ctd>D5\u003c/td>\u003ctd>No reading\u003c/td>\u003ctd>0.329 in.\u003c/td>\u003ctd>Unknown\u003c/td>\u003ctd>Not calculable\u003c/td>\u003ctd>Below trigger now; evaluate or repair\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>C5 is the useful one. It is acceptable on the day and would be waved through by anyone comparing only today's number. D5 shows why old data matters. With no earlier reading, the rate can only be bounded by assuming the loss happened over some stated period, and the engineer has to defend that choice.\u003c/p>\u003cp>Two cautions apply. A rate from two readings carries the error of both, so a difference of a few thousandths may be noise. A corrosion rate is also not constant if the moisture source has been removed, or if it has just appeared. An area accepted by evaluation is examined again in the next period.\u003c/p>"
    },
    {
      "heading": "Concrete: what the eye can and cannot tell you",
      "html": "\u003cp>General visual exam covers all the accessible concrete. Many teams now use telephoto cameras or lifts for the high wall and the dome. The test is resolution: can you see a crack of the width you are meant to record, at that distance, in that light? Prove it on a crack comparator card fixed at the working range before the exam starts.\u003c/p>\u003ctable>\u003ccaption>Reading concrete surface signs\u003c/caption>\u003cthead>\u003ctr>\u003cth>Sign\u003c/th>\u003cth>Likely meaning\u003c/th>\u003cth>Next step\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Fine map cracking with no movement\u003c/td>\u003ctd>Shrinkage or early surface drying\u003c/td>\u003ctd>Map it, photograph with a scale, compare next time\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Straight crack along a bar line with rust stain\u003c/td>\u003ctd>Reinforcement corrosion\u003c/td>\u003ctd>Sound the area with a hammer, check cover, engineer review\u003c/td>\u003c/tr>\u003ctr>\u003ctd>White deposits\u003c/td>\u003ctd>Water passing through and carrying lime out\u003c/td>\u003ctd>Find the water source; note if active\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Map cracking with gel or displaced joints\u003c/td>\u003ctd>Possible alkali-silica reaction\u003c/td>\u003ctd>Petrographic work by a concrete specialist\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Spall at a bearing plate\u003c/td>\u003ctd>High local stress or corrosion at the anchorage\u003c/td>\u003ctd>Detailed visual exam and tendon check\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Grease stain on the outer wall\u003c/td>\u003ctd>Tendon sheath leak\u003c/td>\u003ctd>Check grease volume and loss at that tendon\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>NUREG-2191 points to ACI 349.3R for quantitative acceptance criteria, using its second tier. Agree the crack width, spall depth and spall diameter limits with the responsible engineer and print them on the field sheet. \"Minor cracking\" is an opinion. A width, a length, a photograph and a location make a record that can be compared.\u003c/p>"
    },
    {
      "heading": "Tendons: four separate questions",
      "html": "\u003cp>On a post-tensioned containment the concrete is held in compression by tendons, and some of that force is lost over the years. IWL samples each tendon type at random, and keeps one common tendon of each type that is tested every time. The common tendon gives the trend. The random ones show whether it is typical.\u003c/p>\u003col>\u003cli>\u003cstrong>Is the force still there?\u003c/strong> A calibrated jack lifts the anchor off its shims and the force is read at lift-off. Compare it with the predicted force for that date, not with the original jacking force.\u003c/li>\u003cli>\u003cstrong>Is the steel sound?\u003c/strong> One tendon of each type is detensioned, and a wire or strand is removed for examination and test.\u003c/li>\u003cli>\u003cstrong>Is the protection working?\u003c/strong> The corrosion protection medium is analysed for alkalinity, water content and soluble ions.\u003c/li>\u003cli>\u003cstrong>Has water got in?\u003c/strong> Free water at an anchorage is not accepted without action.\u003c/li>\u003c/ol>\u003cp>Example: a hoop tendon has a predicted force of 640 kips for this year, and lift-off measures 622 kips. The ratio is 622 / 640 = 97.2 per cent. That single figure goes to the acceptance bands in your edition. Next, plot it with the earlier values from the common tendon. If the slope reaches the minimum required prestress before the following surveillance, there is a problem to report even though today's value passes.\u003c/p>\u003cp>Stored energy is the main hazard here. A tendon under load can throw parts with lethal force, so keep the line of the anchor clear and leave jacking to a crew trained for that system.\u003c/p>"
    },
    {
      "heading": "Inaccessible areas: evaluate what you cannot see",
      "html": "\u003cp>Large parts of a containment are buried, embedded or covered. The rule is practical. When conditions in accessible areas suggest degradation nearby, the owner evaluates the hidden part. A failed moisture barrier with rust at the floor line is such a condition. So is groundwater leaking through a wall whose outer face is in soil.\u003c/p>\u003cp>An evaluation should state what was seen, how far it might extend, what evidence bounds it, and what would change the conclusion. Useful evidence includes a chipped-out inspection window at the floor, thickness readings just above the joint, core samples, groundwater chemistry, and the drain record. Silence is the usual fault. The report notes the damaged seal, notes its replacement, and never says what the steel beneath it looks like.\u003c/p>"
    },
    {
      "heading": "Records, findings and honest limits",
      "html": "\u003cp>Number every containment zone and keep the numbers for the life of the plant. Each zone entry needs the examiner and qualification, date, lighting and distance, method, areas not examined with the reason, photographs with a scale and direction, and the disposition. For thickness work add instrument, probe, calibration block, temperature and grid location.\u003c/p>\u003cp>Raise findings the same day. A loose bolt, a torn seal or a pitted patch may need attention before the containment is closed, and the engineer needs time to decide. When a repair is made, take a fresh baseline before the coating goes on.\u003c/p>\u003cp>A visual exam gives no warning of corrosion behind sound paint. Spot thickness readings describe the spots. A leak rate test shows tightness on the day, not remaining wall. Structural acceptance belongs to the owner's engineer, and tendon, petrographic and embedded-metal questions belong to specialists. For the pressure boundary inside the building, go to the \u003ca href=\"/techniques/asme-section-xi-isi-program-essentials\">Class 1 ISI planning article\u003c/a>. The line between checking documents and giving nuclear approval is set out in the \u003ca href=\"/guides/nuclear-ndt-document-support-boundary\">document support boundary guide\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "What is the difference between IWE and IWL?",
      "a": "IWE is the Section XI subsection for metal containments and liners. IWL is the one for concrete containments and their post-tensioning systems. A lined concrete containment needs both."
    },
    {
      "q": "How often is IWL concrete examined?",
      "a": "NUREG-2191 describes exams at one, three and five years after the structural integrity test and every five years after that. Confirm the schedule in your code edition, since later editions and approved alternatives may differ."
    },
    {
      "q": "What liner wall loss needs evaluation?",
      "a": "NUREG-2191 describes local loss greater than 10 per cent of nominal wall, or loss projected to exceed that before the next exam, as needing correction or acceptance by engineering evaluation."
    },
    {
      "q": "Why does the moisture barrier matter so much?",
      "a": "It seals the joint where steel disappears into the concrete floor. Once it fails, water sits against metal that cannot be seen, so its condition is the main clue to the condition of the steel below."
    },
    {
      "q": "Can a drone or camera replace a close visual exam?",
      "a": "It can help with the general exam if the resolution is proved at the working distance and the program allows it. Suspect areas still need closer access, sounding or measurement."
    },
    {
      "q": "Is the spent fuel pool liner covered by IWE?",
      "a": "No. It is a separate stainless liner, normally watched through leak-chase drains and water balance. Check the plant's own program and licensing documents for it."
    }
  ],
  "related": [
    "/techniques/asme-section-xi-isi-program-essentials",
    "/techniques/steam-generator-tube-inspection-eddy-current-strategies",
    "/regulatory"
  ],
  "references": [
    {
      "label": "NUREG-2191 ageing management program XI.S1, ASME Section XI, Subsection IWE (EPRI copy)",
      "url": "https://lto.epri.com/2191_R0_XI.S1"
    },
    {
      "label": "NUREG-2191 ageing management program XI.S2, ASME Section XI, Subsection IWL (EPRI copy)",
      "url": "https://lto.epri.com/2191_R0_XI.S2"
    },
    {
      "label": "NRC Information Notice 97-10: Liner Plate Corrosion in Concrete Containments",
      "url": "https://www.nrc.gov/reading-rm/doc-collections/gen-comm/info-notices/1997/in97010.html"
    },
    {
      "label": "10 CFR 50.55a, Codes and standards (Cornell LII copy)",
      "url": "https://www.law.cornell.edu/cfr/text/10/50.55a"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://nuclear-ndt-resource.vercel.app/techniques/asme-section-xi-iwe-iwl-containment-inspection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://nuclear-ndt-resource.vercel.app/techniques/asme-section-xi-iwe-iwl-containment-inspection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
