// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "construction-ndt-guide",
  "path": "/practice/post-fire-concrete-inspection-strategy",
  "title": "Post-Fire Concrete Inspection: Survey Order, Tests and Limits",
  "description": "How to inspect concrete after a fire: making it safe, zoning the damage, reading colour, using hammer and velocity tests, and coring for depth.",
  "h1": "Inspecting concrete after a fire: from first entry to repair depth",
  "summary": "After a fire, make the structure safe, map the damage in zones before cleaning, then measure how deep the heat went. Colour change in cores, sounding, rebound hammer and ultrasonic pulse velocity each show part of that depth. Compare every heated member with an unheated twin. The structural engineer uses the depth and the steel condition to decide on repair, strengthening or removal.",
  "offer": "consulting",
  "handoff": "Outside assistance is worth arranging when several test firms work under different insurers, when the survey plan must be agreed before evidence is cleaned away, or when test reports need one consistent review.",
  "sections": [
    {
      "heading": "First 48 hours: what may be done and what must wait",
      "html": "\u003cp>This plan is written for the person coordinating the survey: an owner’s engineer, a loss adjuster’s technical adviser or a contractor’s quality manager. The pressure is to clean up fast. Cleaning too soon destroys the best evidence of temperature.\u003c/p>\u003col>\u003cli>Wait for the fire service and the structural engineer to release each area. Concrete can shed pieces for days after cooling, and hot spots in debris can restart.\u003c/li>\u003cli>Prop or fence off members with large sags, open shear cracks, exposed main bars or crushed columns. Never test from beneath an unpropped slab in doubt.\u003c/li>\u003cli>Check for asbestos, lead paint and burnt plastics before disturbing soot. Burning PVC releases hydrogen chloride, which settles on concrete and steel as an acid residue.\u003c/li>\u003cli>Photograph everything where it lies: melted fittings, charred timber, warped steel, fallen ceiling tiles.\u003c/li>\u003cli>Take samples of soot-covered surfaces before washing if chloride contamination is possible.\u003c/li>\u003cli>Only then clean a trial strip on each member so that colour and cracking can be seen.\u003c/li>\u003c/ol>\u003cp>Water is part of the damage. Hoses cool hot concrete suddenly, which adds cracking. Water also fills hollow-core units and ducts, and that load stays after the fire is out.\u003c/p>"
    },
    {
      "heading": "Let the debris tell you the temperature",
      "html": "\u003cp>Fire surveys start with a rough temperature map. Everyday materials act as markers, because each softens or melts at a known point. Aluminium melts at about 660 °C and copper at about 1,085 °C. A melted aluminium window frame next to intact copper pipe therefore brackets the local gas temperature.\u003c/p>\u003cp>Three cautions apply. These are temperatures of the object, not of the concrete core. Alloys melt over a range that can sit well below the pure metal. And items fall, so a melted lamp on the floor may have been heated at ceiling level. Use at least two markers per zone and plot them on the floor plan.\u003c/p>\u003ctable>\u003ccaption>Zone the building before choosing tests\u003c/caption>\u003cthead>\u003ctr>\u003cth>Zone\u003c/th>\u003cth>What is visible\u003c/th>\u003cth>Purpose of testing there\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A: smoke only\u003c/td>\u003ctd>Soot, paint intact\u003c/td>\u003ctd>Provides the unheated reference for the rest\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B: surface heating\u003c/td>\u003ctd>Paint gone, fine cracking, little spalling\u003c/td>\u003ctd>Confirm that heat stayed within the cover\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C: deep heating\u003c/td>\u003ctd>Spalling, colour change, some bars exposed\u003c/td>\u003ctd>Measure depth of damage and test steel\u003c/td>\u003c/tr>\u003ctr>\u003ctd>D: distress\u003c/td>\u003ctd>Sagging, buckled bars, wide cracks, crushed areas\u003c/td>\u003ctd>Usually none until propped; the engineer decides whether to keep the member\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Reading colour in heated concrete",
      "html": "\u003cp>Colour is the simplest depth gauge, because heat leaves a permanent change in many concretes. A paper by Hager in \u003cem>Fire Technology\u003c/em> gives ranges that are widely quoted in surveys.\u003c/p>\u003ctable>\u003ccaption>Colour change reported for heated concrete (Hager, Fire Technology)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Approximate temperature\u003c/th>\u003cth>What may be seen\u003c/th>\u003cth>Reason\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>About 250 to 300 °C\u003c/td>\u003ctd>First clear change in iron-bearing aggregate\u003c/td>\u003ctd>Oxidation of iron minerals\u003c/td>\u003c/tr>\u003ctr>\u003ctd>300 to 600 °C\u003c/td>\u003ctd>Pink to red in siliceous aggregate such as quartz or flint\u003c/td>\u003ctd>Same reaction, developed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>600 to 900 °C\u003c/td>\u003ctd>Whitish grey cement paste\u003c/td>\u003ctd>Breakdown of the paste\u003c/td>\u003c/tr>\u003ctr>\u003ctd>900 to 1,000 °C\u003c/td>\u003ctd>Buff\u003c/td>\u003ctd>Advanced alteration\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Around 700 °C and above, limestone or dolomite\u003c/td>\u003ctd>Whitening\u003c/td>\u003ctd>Carbonate aggregate decomposes\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Pink is useful to engineers because it marks concrete that has reached roughly the level at which strength loss starts to matter. But the absence of pink proves nothing. Limestone, igneous and lightweight aggregates may show little red at any temperature. Some aggregates are naturally pink. Compare with a core from Zone A, from the same pour, under the same light.\u003c/p>\u003cp>The same paper makes the wider point that colour does not measure strength and should be used alongside other techniques.\u003c/p>"
    },
    {
      "heading": "Surface tests: quick, comparative, easily misread",
      "html": "\u003cp>Hammer tapping comes first. A dull or hollow sound marks loose cover, and a ring marks sound concrete. It costs nothing and sets out where instruments should go.\u003c/p>\u003cul>\u003cli>\u003cstrong>Rebound hammer.\u003c/strong> A spring-driven mass strikes the surface and the rebound is recorded. It senses the outer few centimetres at most. On fire-damaged concrete use it only to compare like with like: same member type, same direction, same surface finish. Spalled faces give erratic numbers. Drying and carbonation can harden the skin while weaker material lies beneath.\u003c/li>\u003cli>\u003cstrong>Drilling resistance.\u003c/strong> The effort needed to drill is logged against depth. Soft, heated concrete drills easily, then resistance climbs to a plateau. The start of the plateau estimates the damaged depth. Hitting aggregate makes the trace jagged, so average several holes.\u003c/li>\u003cli>\u003cstrong>Pull-off test.\u003c/strong> A disc glued to the prepared surface is pulled until it breaks. Repeated after each stage of removal, it shows whether the surface left is strong enough to carry a repair.\u003c/li>\u003c/ul>\u003cp>Do not convert any of these readings to compressive strength with the chart supplied with the instrument. Those charts were drawn from undamaged concrete. The reasons are set out in rebound hammer and pulse velocity for strength.\u003c/p>"
    },
    {
      "heading": "Ultrasonic velocity can estimate damaged depth",
      "html": "\u003cp>Ultrasonic pulse velocity, or UPV, times a sound pulse between two probes. Heating dries and micro-cracks the paste, and the pulse slows. Through a column the result is an average of poor skin and good core, so a modest drop may hide a badly heated face.\u003c/p>\u003cp>For a slab reached from one side, place both probes on the same face and increase the spacing step by step. At short spacing the pulse travels in the damaged layer. Beyond a certain distance it arrives sooner by diving into the faster concrete below. On a plot of time against distance the slope changes at that crossover.\u003c/p>\u003ctable>\u003ccaption>Example: depth of a slow layer from a surface velocity profile (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Quantity\u003c/th>\u003cth>Value\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Velocity in damaged layer\u003c/td>\u003ctd>2.6 km/s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Velocity in sound concrete\u003c/td>\u003ctd>4.3 km/s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crossover distance from the plot\u003c/td>\u003ctd>180 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Depth = half the crossover × √[(4.3 − 2.6) ÷ (4.3 + 2.6)]\u003c/td>\u003ctd>90 × 0.496 = 45 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Heat damage fades gradually, not in a neat layer, so 45 mm is a working figure to compare with cores. The method fails where loose skin breaks contact, where cracks cross the line and where bars run along it. Moisture from hoses also raises velocity and flatters the result. Wait for the surface to dry, or test reference areas that were wetted as well.\u003c/p>"
    },
    {
      "heading": "Cores give depth; plan each one",
      "html": "\u003cp>Cores carry the weight of the decision. Take them full depth through the heated face where the engineer permits it, avoiding bars and all stressed steel.\u003c/p>\u003col>\u003cli>Photograph the core wet and dry against a scale and a colour card, heated face marked.\u003c/li>\u003cli>Measure the depth of each colour band and the depth of cracks lying parallel to the surface.\u003c/li>\u003cli>Cut slices for petrography. A petrographer looks at paste and aggregate under a microscope and can place the heat boundary much more closely than the eye.\u003c/li>\u003cli>Test compressive strength on the inner, unaffected length only, or state clearly that the sample included damaged concrete.\u003c/li>\u003cli>Where PVC burned, measure chloride in thin slices from the surface inward.\u003c/li>\u003cli>Repeat every step on at least one Zone A core.\u003c/li>\u003c/ol>\u003cp>Strength tests on heated cores can mislead in the reassuring direction. The outer layer often breaks away during coring, and the piece that survives to be tested is the good part. Log the lost length.\u003c/p>"
    },
    {
      "heading": "Reinforcement and prestressing steel",
      "html": "\u003cp>Steel loses strength while hot and recovers some or most of it when it cools. How much depends on how the steel was made and how hot it became. Hot-rolled bar usually recovers well from moderate heating. Cold-worked bar and prestressing wire owe their strength to processing that heat undoes, so their loss can be permanent at lower temperatures.\u003c/p>\u003cul>\u003cli>Plot the bar depth on the same section as the pink boundary. A bar well behind it was probably protected; a bar in front of it, or exposed by spalling, needs testing.\u003c/li>\u003cli>Portable hardness testing on cleaned bars compares heated with unheated bars of the same type. It screens; it does not replace a tensile test.\u003c/li>\u003cli>Cut tensile samples only where the engineer selects them and after propping.\u003c/li>\u003cli>Look for bars that have buckled between links, and for loss of bond along the bar.\u003c/li>\u003cli>Treat any fire near prestressed units as an engineer’s matter from the first day. Besides strength, the prestress itself may have relaxed, and that leaves no colour.\u003c/li>\u003c/ul>\u003cp>Position of the steel can be confirmed with a cover meter, though not through loose, delaminated cover. See \u003ca href=\"/structural\">rebar detection\u003c/a>.\u003c/p>"
    },
    {
      "heading": "From damaged depth to a repair sketch",
      "html": "\u003cp>Take a beam 300 mm wide and 600 mm deep, heated on both sides and the soffit. Cores and velocity work agree on a damaged depth of 22 mm. Design cover to the links is 40 mm.\u003c/p>\u003ctable>\u003ccaption>Example: section left after removing 22 mm (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Calculation\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Original area\u003c/td>\u003ctd>300 × 600\u003c/td>\u003ctd>180,000 mm²\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Width left\u003c/td>\u003ctd>300 − 2 × 22\u003c/td>\u003ctd>256 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Depth left\u003c/td>\u003ctd>600 − 22\u003c/td>\u003ctd>578 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Area left\u003c/td>\u003ctd>256 × 578\u003c/td>\u003ctd>147,968 mm²\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Share of original\u003c/td>\u003ctd>147,968 ÷ 180,000\u003c/td>\u003ctd>82%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cover left before repair\u003c/td>\u003ctd>40 − 22\u003c/td>\u003ctd>18 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The arithmetic scopes the work: how much to break out, how much cover to rebuild, how long the props stay. It is not a capacity check. Capacity depends on the steel, the position of the loss, bond and the load the member must carry during repair. That assessment is made by the structural engineer.\u003c/p>\u003cp>Fire resistance has to be restored too. Eighteen millimetres of remaining cover may carry load on the day, yet fall short for the next fire and for durability.\u003c/p>"
    },
    {
      "heading": "Setting up the test schedule",
      "html": "\u003ctable>\u003ccaption>A survey schedule for one fire-affected floor (example quantities; adjust to size and variability)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Where\u003c/th>\u003cth>Example effort\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Visual and tapping survey\u003c/td>\u003ctd>Every member, every face reachable\u003c/td>\u003ctd>100% of the floor\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rebound and velocity comparison\u003c/td>\u003ctd>Each member type in Zones A, B and C\u003c/td>\u003ctd>Same grid on all, with at least one Zone A twin\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Drilling resistance\u003c/td>\u003ctd>Zones B and C\u003c/td>\u003ctd>3 holes per tested face\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cores with petrography\u003c/td>\u003ctd>Boundary of B and C, worst of C, reference in A\u003c/td>\u003ctd>6 to 8\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Steel hardness, then tensile\u003c/td>\u003ctd>Exposed or shallow bars in C, reference in A\u003c/td>\u003ctd>Chosen by the engineer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pull-off\u003c/td>\u003ctd>After breakout\u003c/td>\u003ctd>Each prepared repair area\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Put the cores on the boundary between zones, where the answer is unknown. Coring only the blackest area confirms what everyone can already see. Agree the schedule in writing with every party that will rely on it before drilling starts, since locations are lost after repair.\u003c/p>"
    },
    {
      "heading": "Limits to state in the report",
      "html": "\u003cp>Say what remains open. Tests at selected points cannot prove that every hidden face is sound. Restraint is another gap: a floor that expanded in the fire may have pushed columns or cracked walls well outside the burnt area, so walk the floors above, below and beside it. A level and plumb survey picks up movement that no concrete test will show.\u003c/p>\u003cp>File the zone plan, raw readings, core log, photographs and chain of custody together. The report should give measured depth, method, location and uncertainty, and leave the verdict on each member to the engineer. Basic methods are introduced under \u003ca href=\"/structural\">concrete NDT\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does pink concrete always have to be removed?",
      "a": "Not automatically. Pink suggests that the concrete reached roughly 300 °C or more, if the aggregate is one that turns pink. The engineer decides on removal from depth, strength, bond and the job the member does."
    },
    {
      "q": "Can a rebound hammer prove that concrete survived a fire?",
      "a": "No. It compares surface hardness. A similar reading to an unheated member is encouraging, but it says little about concrete deeper than the skin or about the steel."
    },
    {
      "q": "How long after the fire should testing start?",
      "a": "Documentation starts as soon as entry is safe. Instrument tests follow once surfaces are cleaned and dry. Some cracking and spalling develops over days, so repeat the visual survey after about a week."
    },
    {
      "q": "What if the concrete never changes colour?",
      "a": "Use petrography, drilling resistance and velocity profiles, and compare with unheated cores. Many aggregates show weak colour change, so lack of colour cannot be read as lack of heat."
    },
    {
      "q": "Should steelwork in the building be inspected as well?",
      "a": "Yes. Check straightness, connections, bolts and fire protection. High-strength bolts may have lost strength through heating even if they look intact, so the engineer may ask for samples."
    },
    {
      "q": "Can radar map fire damage?",
      "a": "It can show delamination and changes in moisture, and it helps to locate bars and tendons before coring. It is not a direct measure of strength loss."
    },
    {
      "q": "Who signs off reuse of the building?",
      "a": "The structural engineer and, where the law requires, the building authority. Test firms report measurements and their limits."
    }
  ],
  "related": [
    "/structural",
    "/methods"
  ],
  "references": [
    {
      "label": "Hager, Colour Change in Heated Concrete, Fire Technology",
      "url": "https://link.springer.com/article/10.1007/s10694-012-0320-7"
    },
    {
      "label": "Commonwealth of Massachusetts: Post-Fire Damage Inspection of Concrete Structures, final report",
      "url": "https://www.mass.gov/doc/post-fire-damage-inspection-of-concrete-structures-final-report/download"
    },
    {
      "label": "Government of British Columbia: Post-Fire Bridge Assessment Procedures, April 2018",
      "url": "https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/bridge-design-construction/guidelines-and-procedures/post-fire_bridge_assessment_procedures_april_2018.pdf"
    },
    {
      "label": "Iowa DOT: Bridges Subjected to Fire, research summary",
      "url": "https://publications.iowa.gov/45297/1/Iowa%20DOT%20Research%20Solutions%20-%2020-SPR2-003%20-%20Bridges%20Subjected%20to%20Fire.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://construction-ndt-guide.vercel.app/practice/post-fire-concrete-inspection-strategy" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://construction-ndt-guide.vercel.app/practice/post-fire-concrete-inspection-strategy", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
