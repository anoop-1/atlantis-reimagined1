// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "petrochemical-ndt-hub",
  "path": "/processes/hydroprocessing-reactor-internals-inspection-2026",
  "title": "Hydroprocessing Reactor Internals Inspection Walkthrough",
  "description": "A step-by-step hydroprocessing reactor internals inspection: safe entry, trays, quench zones, support beams, overlay cracks and disbonding, with record tables.",
  "h1": "Hydroprocessing reactor internals inspection: a walkthrough for the catalyst change-out",
  "summary": "Inspect the reactor in the order the catalyst comes out: inlet diffuser and distributor tray first, then each quench zone and bed support, then the outlet collector. At every level check the internals for flow faults and the stainless overlay for cracks. Protect sensitised stainless steel from air and water before opening, and never treat an inerted vessel as an ordinary entry.",
  "offer": "inspection",
  "handoff": "Outside help is worth arranging early for external ultrasonic mapping of the overlay bond, and for sizing cracks at support rings and nozzle corners. Supply the overlay procedure, the original baseline scans and the list of locations with past grinding.",
  "sections": [
    {
      "heading": "Before the head comes off",
      "html": "\u003cp>This walkthrough is for the inspector who will enter a hydrotreater or hydrocracker reactor during a catalyst change. The window is short, the crane is shared, and much of the work must be settled before the flange is opened. Four decisions come first.\u003c/p>\n\u003col>\u003cli>\u003cstrong>Who controls the atmosphere?\u003c/strong> Spent catalyst can heat up in air, so unloading is often done under nitrogen. An inert vessel kills without warning.\u003c/li>\u003cli>\u003cstrong>How will the stainless steel be protected?\u003c/strong> Agree the wash or purge before air gets in.\u003c/li>\u003cli>\u003cstrong>What did the last run show?\u003c/strong> Pressure drop, radial temperature spread in each bed and hot spots tell you which tray or bed to look at first.\u003c/li>\u003cli>\u003cstrong>What is the baseline?\u003c/strong> Bring the earlier overlay maps, crack list, tray level sheets and photographs.\u003c/li>\u003c/ol>\n\u003cp>In November 2005 two contract workers died in a reactor being purged with nitrogen at the Valero refinery in Delaware City. The CSB found that they had been working near the open top manway. The first ended up inside, and the second died trying to rescue him. Its report adds that nitrogen may also have made the air just outside the opening unsafe. The lesson for inspectors is direct: the danger starts at the manway. Do not lean over an opening to look down.\u003c/p>"
    },
    {
      "heading": "Protecting sensitised stainless steel",
      "html": "\u003cp>Internals and overlay are usually austenitic stainless steel. Long service at reactor temperature, or heat treatment during fabrication, can sensitise it: the grain boundaries lose chromium and become easy to attack. During operation an iron sulphide scale forms. Oxygen and moisture turn that scale into polythionic acid, and the acid can crack the steel along those boundaries in the course of one shutdown.\u003c/p>\n\u003cp>NACE SP0170 covers protection of austenitic stainless steel from this attack during a refinery shutdown. The usual tools are keeping oxygen out with nitrogen, keeping water out with dry conditions, neutralising with an alkaline wash, or using grades that resist sensitising. Take the solution strength and contact time from the site procedure based on the edition in force.\u003c/p>\n\u003cp>For the inspector there are two consequences. Penetrant testing and cleaning bring water and air to the surface, so they must fit the protection plan. And a crack found today may be younger than the shutdown. Note when each surface was first exposed, whether it was washed, and when it was examined.\u003c/p>"
    },
    {
      "heading": "Going down through the vessel",
      "html": "\u003cp>Work from the top. Each level is lost to view once scaffolding or the next bed blocks it, so finish the record before moving on.\u003c/p>\u003ctable>\u003ccaption>Internals by level: what to check and why it matters\u003c/caption>\u003cthead>\u003ctr>\u003cth>Level\u003c/th>\u003cth>Look for\u003c/th>\u003cth>Effect if missed\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Inlet diffuser\u003c/td>\u003ctd>Loose bolts, erosion, a tilted or cracked cone\u003c/td>\u003ctd>Feed jet strikes the tray and disturbs the liquid\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scale basket or filter tray, where fitted\u003c/td>\u003ctd>Plugging, torn mesh, debris type\u003c/td>\u003ctd>Pressure drop returns early in the next run\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Distributor tray\u003c/td>\u003ctd>Level, blocked chimneys or caps, leaking joints, missing clamps\u003c/td>\u003ctd>Poor wetting and hot spots in the bed below\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thermowells and their supports\u003c/td>\u003ctd>Bends, cracks at brackets, rubbing marks\u003c/td>\u003ctd>Wrong temperatures, or a leak path at the nozzle\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Quench pipe and mixing box\u003c/td>\u003ctd>Blocked holes, cracked welds, gaps at panels\u003c/td>\u003ctd>Hot and cold streams stay separate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bed support beams, ring and grids\u003c/td>\u003ctd>Sagging, torn screens, cracks at the ring weld\u003c/td>\u003ctd>Catalyst migrates or the bed drops\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Outlet collector\u003c/td>\u003ctd>Damaged screen, gaps at the floor, buried debris\u003c/td>\u003ctd>Catalyst passes to exchangers and valves\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Unloading nozzle and seals\u003c/td>\u003ctd>Missing packing, damaged sleeves\u003c/td>\u003ctd>Bypassing beside the bed\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Count fasteners and clamps against the drawing. A missing nut is a finding twice over: one joint is loose, and one piece of metal is somewhere below. Photograph each quadrant with a marker showing level and direction. An unlabelled photograph of a tray could be any tray.\u003c/p>"
    },
    {
      "heading": "Example: how far out of level is too far",
      "html": "\u003cp>A distributor tray relies on liquid standing at an even depth. The tray supplier or process licensor sets the tolerance. The sums below only show why it is tight. Take a tray with a design liquid depth of 75 mm over its flow holes, and eight level readings round the edge and centre. Values are illustrative.\u003c/p>\u003ctable>\u003ccaption>Example: tray level readings and their effect on flow\u003c/caption>\u003cthead>\u003ctr>\u003cth>Point\u003c/th>\u003cth>Tray height against mean\u003c/th>\u003cth>Liquid depth over the hole\u003c/th>\u003cth>Relative flow\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lowest\u003c/td>\u003ctd>4 mm low\u003c/td>\u003ctd>79 mm\u003c/td>\u003ctd>1.026\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Mean\u003c/td>\u003ctd>0\u003c/td>\u003ctd>75 mm\u003c/td>\u003ctd>1.000\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Highest\u003c/td>\u003ctd>5 mm high\u003c/td>\u003ctd>70 mm\u003c/td>\u003ctd>0.966\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Flow through a simple hole changes with the square root of the depth above it. The low side passes √(79 ÷ 75) = 1.026 times the mean flow. The high side passes √(70 ÷ 75) = 0.966. The low side therefore gets about 6 percent more liquid than the high side, from a total slope of only 9 mm. With a shallower pool the same slope does more harm.\u003c/p>\n\u003cp>Measure with a water level or laser, and take readings on the tray panels as well as at the ring. A level ring with a sagging panel passes one check and fails the other. Measure again after repairs and after people have finished walking on the tray.\u003c/p>"
    },
    {
      "heading": "Support beams, rings and the welds that hold them",
      "html": "\u003cp>The bed support carries catalyst, liquid and the pressure drop of the run. A plugged bed can load it well beyond normal. String a line or shoot a laser along the bottom of each main beam, record the sag at mid-span, and compare it with the last shutdown. Growth matters more than one value. Ask the designer for the allowable figure.\u003c/p>\n\u003cp>Next go to where the support meets the shell. Support rings and brackets are welded to, or built up on, the overlay. Their inside corners are among the places published reviews single out for cracking, along with the grooves of ring-joint flanges and the inner corners of large nozzles. Stress from the bed load, a sharp corner and a brittle weld phase meet there.\u003c/p>\n\u003cp>Clean the corner to bright metal. Look with a strong side light, then apply penetrant where the protection plan allows it. Magnetic particle testing does not work on austenitic overlay. Mark the full length of each indication, not only its brightest part. For a deeper question, ultrasonics from the outside can show whether a crack has crossed into the base metal.\u003c/p>"
    },
    {
      "heading": "Reading the overlay: cracks and disbonding",
      "html": "\u003cp>Two overlay problems must be kept apart. A \u003cstrong>crack\u003c/strong> runs in from the wetted surface. \u003cstrong>Disbonding\u003c/strong> is a separation along the line where overlay meets base metal, parallel to the wall. Cooling drives it. The steel holds hydrogen from the run, the hydrogen collects at the interface as solubility falls, and the bond can open in the hours after shutdown. A fast cool-down leaves more hydrogen behind.\u003c/p>\n\u003cp>Disbonding is sometimes noticed as a slight bulge or a dull sound under a light tap. The dependable way to map it is straight-beam ultrasonics from the outside, with the interface echo plotted as a C-scan, which is a plan view of the wall. Do not schedule that scan too early. If the separation forms after cool-down, a scan taken while the wall is still warm may miss it.\u003c/p>\n\u003cp>In published discussion, refiners say disbonded areas are usually monitored rather than repaired at once, and that vanadium-modified base metal is less prone to the problem. Shallow overlay cracks may be ground out and watched. Deeper ones that stop short of the base metal are repaired to a qualified procedure. Cracks at the interface or in the base metal become a much larger job, because weld repair of these steels brings heat treatment with it.\u003c/p>"
    },
    {
      "heading": "Example: comparing two bond maps",
      "html": "\u003ctable>\u003ccaption>Example: one disbonded area in two shutdowns (invented values)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Measure\u003c/th>\u003cth>Previous\u003c/th>\u003cth>Now\u003c/th>\u003cth>Change\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Length along the vessel\u003c/td>\u003ctd>40 mm\u003c/td>\u003ctd>60 mm\u003c/td>\u003ctd>+20 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Width round the vessel\u003c/td>\u003ctd>25 mm\u003c/td>\u003ctd>35 mm\u003c/td>\u003ctd>+10 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Box area, length × width\u003c/td>\u003ctd>1,000 mm²\u003c/td>\u003ctd>2,100 mm²\u003c/td>\u003ctd>2.1 times\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Depth of the echo from outside\u003c/td>\u003ctd>202 mm\u003c/td>\u003ctd>202 mm\u003c/td>\u003ctd>None\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The area has doubled, although neither dimension looks dramatic. The steady depth supports a flat separation at the interface. If part of the echo had moved outward, toward the base metal, the owner's engineer would need to know at once, because that suggests cracking has left the bond line.\u003c/p>\n\u003cp>Before reporting growth, check the set-up. A different probe, a different sizing rule or a new scan grid can produce the same change. Repeat a known stable area with today's equipment. If it has also \"grown\", the method has changed and the steel has not.\u003c/p>"
    },
    {
      "heading": "The pressure shell behind the internals",
      "html": "\u003cp>Older chromium-molybdenum reactor steels can lose toughness after long exposure between about 370 and 570 °C. This is temper embrittlement. It does not show on a surface test. Its practical result is a minimum temperature the shell must reach before pressure is raised. Confirm that the start-up procedure still carries the right value, and that any test coupons kept in the reactor are accounted for.\u003c/p>\n\u003cp>Main seams and nozzle welds are examined for cracks from outside with phased array or time-of-flight diffraction, on an interval set under the site's vessel inspection program. The wall is thick, so procedure and calibration block must suit it. One published review quotes sizing accuracy of about 1 mm for diffraction methods. Treat that as achievable with a proven procedure, not as given.\u003c/p>\n\u003cp>Connected piping and exchangers in hot hydrogen raise a different question, handled in the page on \u003ca href=\"/processes/high-temperature-hydrogen-attack-htha-inspection-strategy\">high temperature hydrogen attack\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Closing the reactor with a complete file",
      "html": "\u003cp>Hold the closing inspection before new catalyst is loaded, bed by bed. Once a bed is full, everything beneath it is out of reach for years.\u003c/p>\n\u003cul>\u003cli>Loose items and tools counted out against the entry log.\u003c/li>\u003cli>Tray level sheet signed after the last repair.\u003c/li>\u003cli>Screens and seals checked with a feeler smaller than the smallest catalyst or support ball.\u003c/li>\u003cli>Every indication shown on one developed drawing, with method, size and decision.\u003c/li>\u003cli>Ring grooves examined and gaskets fitted new.\u003c/li>\u003cli>Areas not examined listed by level and direction, with the reason.\u003c/li>\u003c/ul>\n\u003cp>Put flow problems and metal problems in separate parts of the report. The process engineer needs the first, the pressure equipment engineer the second. Decisions made under time pressure belong in a \u003ca href=\"/guides/turnaround-emergent-scope-decision-log\">log of emergent scope\u003c/a>. Any case for running with a crack is a fitness-for-service assessment by the owner's engineer.\u003c/p>"
    },
    {
      "heading": "Honest limits of an internal look",
      "html": "\u003cp>Overlay hides the base metal from the inside. Lifting the tray panels is the only way to see their support ledges. Remote cameras used under nitrogen show position and gross damage but not hairline cracks. Penetrant finds only what is open, clean and dry. A reactor with no findings has been shown clear only where, and to the depth that, each method could see. Say which areas those were.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can an inspector enter a reactor that is under nitrogen?",
      "a": "Only as a specialist inert entry with supplied air, trained crew, continuous monitoring and rescue arrangements. Many sites leave inert entry to catalyst handling specialists and send the inspector in after the vessel is certified for normal entry."
    },
    {
      "q": "How level must a distributor tray be?",
      "a": "The tray supplier or licensor sets the tolerance. Small slopes matter because the liquid layer is thin. Measure panels and ring, compare with the tolerance on the drawing, and measure again after repair work."
    },
    {
      "q": "Is overlay disbonding a reason to repair?",
      "a": "Usually it is mapped and monitored first. The concern rises if the area grows, joins with others, sits near a nozzle or support, or shows signs of moving into the base metal. The owner's engineer decides."
    },
    {
      "q": "Why is an alkaline wash used at shutdown?",
      "a": "It neutralises acids that form when iron sulphide scale meets air and moisture. Those acids can crack sensitised stainless steel. NACE SP0170 describes the protection options. Follow the site procedure for strength and contact time."
    },
    {
      "q": "Which method finds cracks in stainless overlay?",
      "a": "Visual examination and penetrant testing on a cleaned surface. Magnetic particle testing is not suitable on austenitic metal. Ultrasonics from outside is used to judge depth and whether the crack has reached the base metal."
    },
    {
      "q": "When should the overlay bond be scanned?",
      "a": "After the vessel has cooled and hydrogen has had time to collect at the interface, since separation can appear hours after shutdown. Agree the waiting time with the materials engineer and use it every time."
    }
  ],
  "related": [
    "/processes/high-temperature-hydrogen-attack-htha-inspection-strategy",
    "/guides/turnaround-emergent-scope-decision-log",
    "/safety"
  ],
  "references": [
    {
      "label": "TWI: hydroprocessing reactor integrity, the basics (2004)",
      "url": "https://www.twi-global.com/technical-knowledge/published-papers/hydroprocessing-reactor-integrity-the-basics-november-2004"
    },
    {
      "label": "AFPM question and answer: mechanical defects in weld overlay",
      "url": "https://afpm.org/data-reports/technical-papers/qa-search/question-30-what-are-common-mechanical-defects-occur-weld"
    },
    {
      "label": "NACE SP0170: protection of austenitic stainless steels from polythionic acid cracking during shutdown",
      "url": "https://standards.globalspec.com/std/13183719/nace-sp0170"
    },
    {
      "label": "US Chemical Safety Board: Valero Delaware City refinery asphyxiation incident",
      "url": "https://www.csb.gov/valero-delaware-city-refinery-asphyxiation-incident/"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://petrochemical-ndt-hub.vercel.app/processes/hydroprocessing-reactor-internals-inspection-2026" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://petrochemical-ndt-hub.vercel.app/processes/hydroprocessing-reactor-internals-inspection-2026", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
