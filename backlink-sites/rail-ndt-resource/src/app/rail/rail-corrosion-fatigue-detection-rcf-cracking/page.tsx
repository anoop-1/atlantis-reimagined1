// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "rail-ndt-resource",
  "path": "/rail/rail-corrosion-fatigue-detection-rcf-cracking",
  "title": "Rolling Contact Fatigue in Rail: RCF Crack Detection",
  "description": "Find and size rolling contact fatigue in rail: head checks, squats and shells, eddy current depth limits, ultrasonic masking and grinding calculations.",
  "h1": "Detecting rolling contact fatigue (RCF) cracks in rail",
  "summary": "Rolling contact fatigue is found by eye, sized near the surface with eddy current or a similar method, and checked by ultrasound for cracks that have turned down into the head. Use depth and growth to plan grinding. Treat shelled lengths with no valid ultrasonic signal as untested, never as clear.",
  "offer": "consulting",
  "handoff": "Ask for outside review when surface readings, ultrasonic results and cut sections disagree, or when grinding does not hold the damage. Supply aligned data files, rail profiles, tonnage and machining history.",
  "related": [
    "/rail/rail-flaw-detection-vehicle-types-and-tradeoffs",
    "/track-assessment"
  ],
  "references": [
    {
      "label": "FRA: Rolling Contact Fatigue, a comprehensive review",
      "url": "https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/89/TR_Rolling_Contact_Fatigue_Comprehensive_Review_final.pdf"
    },
    {
      "label": "Network Rail: Rail running surface inspections",
      "url": "https://www.networkrail.co.uk/wp-content/uploads/2019/06/Rail-Running-Surface-Inspections-v1.pdf"
    },
    {
      "label": "FRA Track Inspector Rail Defect Reference Manual (2015)",
      "url": "https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/15669/Final%20FRA%20Rail%20Manual%20July%2029%202015_031716.pdf"
    },
    {
      "label": "49 CFR 213.237, Inspection of rail",
      "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-II/part-213/subpart-F/section-213.237"
    },
    {
      "label": "49 CFR 213.113, Defective rails",
      "url": "https://www.law.cornell.edu/cfr/text/49/213.113"
    }
  ],
  "sections": [
    {
      "heading": "What the crack pattern tells you to do",
      "html": "\u003cp>In rail work, RCF means rolling contact fatigue. It is damage from repeated wheel contact, not corrosion fatigue. Water does speed up the growth of open cracks, but the cause is contact stress and creep forces between wheel and rail.\u003c/p>\u003cp>The planning question is simple: is the damaged layer still shallow enough to grind or mill away, or has a crack turned down into the head? Visual inspection finds the pattern. Eddy current or a similar surface method estimates how deep the shallow layer goes. Ultrasonic testing (UT) looks for the cracks that have already turned. No one of these answers all three parts.\u003c/p>\u003cp>Use this rule for the maintenance plan. Machine shallow damage early, test under deep or shelled areas by hand before machining, and remove rail when depth, remaining head or a transverse defect rules out both.\u003c/p>"
    },
    {
      "heading": "Name the damage before measuring it",
      "html": "\u003ctable>\u003ccaption>Rail surface damage and what it means for the test\u003c/caption>\u003cthead>\u003ctr>\u003cth>Type\u003c/th>\u003cth>How it looks\u003c/th>\u003cth>Where it is found\u003c/th>\u003cth>Main concern\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Head checks\u003c/td>\u003ctd>Fine, regular, slanted cracks\u003c/td>\u003ctd>Gauge corner and shoulder, mostly the high rail in curves\u003c/td>\u003ctd>Small pieces break out, or a branch turns down\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Gauge corner cracking\u003c/td>\u003ctd>Head checks grown larger and joined\u003c/td>\u003ctd>High rail, under heavy flange contact\u003c/td>\u003ctd>Transverse cracks at several places close together\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Squat\u003c/td>\u003ctd>Dark dip, often with a V or kidney-shaped crack\u003c/td>\u003ctd>Running band on straight track or gentle curves\u003c/td>\u003ctd>Hides a deeper crack from ultrasound\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Spalling and shelling\u003c/td>\u003ctd>Missing flakes or a lifted sheet of metal\u003c/td>\u003ctd>Gauge side of the head, common in heavy haul\u003c/td>\u003ctd>Transverse defect below the shell\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wheel burn\u003c/td>\u003ctd>Oval heat mark, often in pairs on opposite rails\u003c/td>\u003ctd>Signals, gradients and starting points\u003c/td>\u003ctd>Brittle layer and cracks from thermal damage\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Corrugation\u003c/td>\u003ctd>Repeating wave in the surface\u003c/td>\u003ctd>Many locations, linked to speed and track form\u003c/td>\u003ctd>Dynamic load and poor probe contact\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The Federal Railroad Administration (FRA) review of the subject places most gauge corner cracking on the outer rail of curves. It also reports damage on the field side of the low rail in freight traffic. Record the rail, position on the head and curve radius together, because the pattern points to the cause.\u003c/p>"
    },
    {
      "heading": "How a shallow crack becomes a rail defect",
      "html": "\u003cp>Growth happens in stages. According to the same review, new cracks enter at only about 5° to 15° to the surface and are a fraction of a millimetre deep. They advance at a flat angle under shear. Trapped water, pressed into the crack by the next wheel, helps drive this stage. At roughly 15 mm of surface length and 4 to 8 mm of depth, bending, residual stress and thermal tension begin to matter more.\u003c/p>\u003cp>From there the crack may surface again and release a flake, or it may branch down across the head. The second route is the dangerous one. A detail fracture is a transverse break that grows from damage at or near the head surface. The FRA rail manual describes slow growth to around 10% to 15% of the head area and then possible rapid growth. For cracks that began at head checks, the rapid stage may start sooner.\u003c/p>\u003cp>This is why surface length alone is a poor trigger. Two sites with equal marks can differ by several millimetres in depth, and only one of them may have a branch.\u003c/p>"
    },
    {
      "heading": "What each inspection method really measures",
      "html": "\u003ctable>\u003ccaption>Method, output and blind spot for rolling contact fatigue\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>What it gives\u003c/th>\u003cth>What it misses\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Visual and camera\u003c/td>\u003ctd>Type, spacing, extent and side of the head\u003c/td>\u003ctd>Depth and any downward branch\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Eddy current\u003c/td>\u003ctd>Signal linked to crack length along its path in the top layer\u003c/td>\u003ctd>Actual angle; cracks deeper than the calibrated range\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alternating current field measurement\u003c/td>\u003ctd>Crack size from the disturbed surface field\u003c/td>\u003ctd>Dense patterns where neighbours influence each other\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic particle\u003c/td>\u003ctd>Sharp outline of surface-breaking cracks on a cleaned spot\u003c/td>\u003ctd>Depth; not suited to long lengths\u003c/td>\u003c/tr>\u003ctr>\u003ctd>0° ultrasound\u003c/td>\u003ctd>Horizontal separation and loss of bottom echo\u003c/td>\u003ctd>Shallow cracks inside the near-surface dead zone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>70° ultrasound\u003c/td>\u003ctd>Transverse defects in the head\u003c/td>\u003ctd>Areas shadowed by a shell or squat\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sectioning\u003c/td>\u003ctd>True angle and depth\u003c/td>\u003ctd>Everything outside the cut piece\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Network Rail explains the division of work clearly in its public guide. Eddy current was being added to judge presence and severity and to guide grinding or milling, while ultrasound stayed as the safety method for internal cracks. Its described system uses a row of probes across the head and reports the deepest reading for each metre.\u003c/p>"
    },
    {
      "heading": "Turning an eddy current reading into depth",
      "html": "\u003cp>The probe responds to the length of crack path, not directly to vertical depth. To estimate depth, the system assumes an angle. If path length is s and the angle below the surface is α, vertical depth is s × sin α.\u003c/p>\u003ctable>\u003ccaption>Example: vertical depth for three assumed crack angles\u003c/caption>\u003cthead>\u003ctr>\u003cth>Path length\u003c/th>\u003cth>15° crack\u003c/th>\u003cth>25° crack\u003c/th>\u003cth>30° crack\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>4 mm\u003c/td>\u003ctd>1.0 mm\u003c/td>\u003ctd>1.7 mm\u003c/td>\u003ctd>2.0 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8 mm\u003c/td>\u003ctd>2.1 mm\u003c/td>\u003ctd>3.4 mm\u003c/td>\u003ctd>4.0 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>15 mm\u003c/td>\u003ctd>3.9 mm\u003c/td>\u003ctd>6.3 mm\u003c/td>\u003ctd>7.5 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The spread matters more than the decimal place. An 8 mm path could need 2 mm or 4 mm of metal removal, depending on an angle the instrument did not see. Cut sections from your own rail grade and traffic to find the usual angle. Repeat the comparison when rail type, wheel profile or lubrication changes.\u003c/p>\u003cp>Control lift-off too. Keep the probe guided to the gauge corner profile and record where the guide jumps at joints, welds and spalls. A gap in the data should stay a gap. Filling it with the average of the next metres hides the worst spots.\u003c/p>"
    },
    {
      "heading": "Combining surface and ultrasonic data",
      "html": "\u003cp>Shallow cracks interfere with the search for deep ones. Shelling stops sound at the running surface. A squat can hide a transverse crack below. Heavy cracking also makes operators and software accept noisy traces as normal. The FRA manual lists these surface conditions among the causes of masked flaws and invalid tests.\u003c/p>\u003col>\u003cli>Line up eddy current, camera and ultrasonic files on the same position reference, using welds and joints as fixed points.\u003c/li>\u003cli>Mark each length with loss of ultrasonic bottom echo as “not tested”, not as “no defect”.\u003c/li>\u003cli>Where a severe surface reading and an ultrasonic loss fall together, send a walking operator with angled probes.\u003c/li>\u003cli>Scan the gauge corner from both travel directions and use a side-of-head position if the running surface is broken up.\u003c/li>\u003cli>After grinding or milling, test the same length again. The clean surface may reveal a crack that was shadowed.\u003c/li>\u003c/ol>\u003cp>In the United States, an uncompleted search has legal weight. 49 CFR 213.237 requires a valid search for internal rail defects, and sets out what the track owner must do if a length could not be validly tested before the interval ends. The page on \u003ca href=\"/rail/rail-flaw-detection-vehicle-types-and-tradeoffs\">rail flaw detection vehicles\u003c/a> discusses verification crews and time limits.\u003c/p>"
    },
    {
      "heading": "Planning grinding from crack depth",
      "html": "\u003cp>Preventive grinding takes a thin layer often, before cracks reach the depth where they turn. Corrective grinding or milling takes a thicker layer at longer intervals. The FRA review supports removal of the damaged layer but says the best interval was not well defined, so local growth data have to fill the gap.\u003c/p>\u003ctable>\u003ccaption>Example: planning sum for one curve, with invented measurements\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Calculation\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Depth at 20 million gross tons (MGT)\u003c/td>\u003ctd>Calibrated reading\u003c/td>\u003ctd>1.2 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Depth at 30 MGT\u003c/td>\u003ctd>Calibrated reading\u003c/td>\u003ctd>1.7 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Growth\u003c/td>\u003ctd>(1.7 - 1.2) / 10\u003c/td>\u003ctd>0.05 mm per MGT\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Expected depth at planned work, 36 MGT\u003c/td>\u003ctd>1.7 + 6 × 0.05\u003c/td>\u003ctd>2.0 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Allowance for angle and measurement\u003c/td>\u003ctd>Set by the engineer, here 0.4 mm\u003c/td>\u003ctd>2.4 mm to remove\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Passes at an assumed 0.2 mm each\u003c/td>\u003ctd>2.4 / 0.2\u003c/td>\u003ctd>12 passes\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The straight-line growth is an assumption, valid only for a short look ahead. Growth may speed up once cracks link. If the sum needs more metal than the remaining head allows, the site moves from the machining list to the renewal list.\u003c/p>\u003cp>Measure again when the machine has finished. Marks that look faint after grinding can be the tips of longer cracks. Leaving 0.5 mm of crack under a bright surface gives traffic a head start and makes the next visual check less useful.\u003c/p>"
    },
    {
      "heading": "Finding the cause while the rail is open",
      "html": "\u003cp>A good inspection file includes the conditions that made the damage. Look at rail profile, wheel profile sample, curve radius, cant, gauge, friction control and traction. A single line of gauge corner cracking on one high rail suggests contact position. Squats at regular spacing suggest a wheel or surface trigger. Burns near a signal suggest wheel slip.\u003c/p>\u003cp>Lubrication needs care. It cuts wear and shear, but lower wear lets existing cracks survive longer, and liquid can enter them. Change lubrication and grinding as one plan, then watch the same marked sites at fixed tonnage steps.\u003c/p>\u003cp>Pick reference sites that stay unchanged for a year: one mild, one moderate and one severe. Photograph them with a scale, repeat the reading at the same metre mark and plot depth against tonnage, not date. If the mild site worsens after a change of rolling stock or timetable, the maintenance plan needs a review before the severe site forces one.\u003c/p>"
    },
    {
      "heading": "Thresholds, urgent cases and the report",
      "html": "\u003cp>Set action levels with the rail engineer and the infrastructure standard. This page gives no universal depth limit, because rail section, grade, wear, traffic and test calibration all shift it. A confirmed transverse defect leaves this process altogether and goes to the rule for defective rail. In the United States that is 49 CFR 213.113.\u003c/p>\u003cul>\u003cli>Line, rail, start and end position, curve data and tonnage since last machining\u003c/li>\u003cli>Damage type, side of the head and worst photograph with scale\u003c/li>\u003cli>Surface method, probe array, calibration piece, assumed crack angle and valid depth range\u003c/li>\u003cli>Deepest reading per length step, plus lengths with no valid data\u003c/li>\u003cli>Ultrasonic result at the same position and every loss of bottom echo\u003c/li>\u003cli>Metal removed, measured before and after, and the residual crack reading\u003c/li>\u003cli>Next check stated in tonnage and in calendar time\u003c/li>\u003c/ul>\u003cp>Send the grinder a map of depth by position, not one worst number for the whole curve. Send the ultrasonic crew the shelled and unread lengths. Send the renewal planner the places where the head is running out. The same survey then produces three useful lists.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is RCF the same as corrosion fatigue?",
      "a": "No. In rail, RCF stands for rolling contact fatigue, caused by wheel contact loads. Corrosion fatigue is cracking from cyclic stress in a corrosive setting and is more often a concern in the rail foot."
    },
    {
      "q": "Can ultrasound measure the depth of head checks?",
      "a": "Conventional probes on the running surface have a dead zone at the shallow depth where early head checks lie. They are better for transverse defects and shells. Surface electromagnetic methods suit the first few millimetres."
    },
    {
      "q": "Can crack depth be read from surface length?",
      "a": "Only roughly, and only with local calibration. Angle and branching vary, so similar marks may have different depths. Use surface length to rank sites, then measure."
    },
    {
      "q": "Why test after grinding?",
      "a": "Machining may stop before the crack tip, and it can uncover flaws that were hidden by broken metal. A second surface reading shows whether cracks remain. A new ultrasonic pass covers the length that was masked before."
    },
    {
      "q": "Which rail should be checked first in a curve?",
      "a": "Usually the gauge corner of the high rail. Heavy freight lines also need a look at the low rail, including its field side. Then check transitions, where contact changes over a short distance."
    },
    {
      "q": "Does a shell always hide a transverse defect?",
      "a": "No, but it can block the beam that would find one. Treat the area below as untested until another angle, another surface or a test after metal removal gives a valid result."
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://rail-ndt-resource.vercel.app/rail/rail-corrosion-fatigue-detection-rcf-cracking" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://rail-ndt-resource.vercel.app/rail/rail-corrosion-fatigue-detection-rcf-cracking", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
