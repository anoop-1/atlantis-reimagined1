// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pipeline-integrity-guide",
  "path": "/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat",
  "title": "MFL vs UT vs EMAT: How to Choose an In-Line Inspection Tool",
  "description": "Match magnetic flux leakage, ultrasonic and EMAT in-line inspection tools to the threat, the fluid and the line, with a worked speed check.",
  "h1": "MFL, UT or EMAT: choosing an in-line inspection tool by threat",
  "summary": "Choose the tool by the defect you need to find. Magnetic flux leakage (MFL) suits general metal loss in gas or liquid lines. Ultrasonic wall measurement (UT) gives direct thickness but needs liquid between sensor and steel. Electromagnetic acoustic transducers (EMAT) look for cracks and coating disbondment without liquid. Many lines need two technologies because no single run covers every threat.",
  "offer": "consulting",
  "handoff": "Bring in outside help when the threat list is disputed, when two vendors offer different technologies for the same threat, or when nobody in the team can check a performance specification. An independent review of the specification before the contract is signed is the usual scope.",
  "sections": [
    {
      "heading": "Start with the threat, then rule tools out",
      "html": "\u003cp>This guide is for the integrity engineer who has to specify a run and defend the choice. The order of work is simple. List the credible threats for the segment, write down the shape and direction of the defect each one makes, and then ask which sensor responds to that shape.\u003c/p>\u003cp>Direction matters more than size at this stage. A wide, shallow corrosion patch and a narrow axial groove can have the same depth, yet one tool will report the first clearly and pass over the second. A crack may have almost no lost volume, so a tool that measures lost volume has little to work with.\u003c/p>\u003ctable>\u003ccaption>Threat to first-choice technology\u003c/caption>\u003cthead>\u003ctr>\u003cth>Threat\u003c/th>\u003cth>Typical defect shape\u003c/th>\u003cth>First tool to consider\u003c/th>\u003cth>What it can leave behind\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>General external or internal corrosion\u003c/td>\u003ctd>Patches and pits with volume\u003c/td>\u003ctd>Axial-field MFL, or UT wall measurement in liquid\u003c/td>\u003ctd>Narrow axial grooves (MFL); very small pits (either)\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Selective corrosion along a long seam\u003c/td>\u003ctd>Narrow, axial, beside the weld\u003c/td>\u003ctd>Circumferential-field MFL\u003c/td>\u003ctd>Tight cracks with no gap\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stress corrosion cracking in gas\u003c/td>\u003ctd>Axial crack colonies on the outside\u003c/td>\u003ctd>EMAT crack tool\u003c/td>\u003ctd>Short or shallow cracks below the stated threshold\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fatigue cracks at a seam in a liquid line\u003c/td>\u003ctd>Axial, planar, in or near the weld\u003c/td>\u003ctd>Angle-beam UT crack tool\u003c/td>\u003ctd>Unfavourably tilted planes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dents and ovality\u003c/td>\u003ctd>Shape change, no metal loss\u003c/td>\u003ctd>Geometry (caliper) tool\u003c/td>\u003ctd>Cracks inside the dent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ground movement\u003c/td>\u003ctd>Bending strain over many joints\u003c/td>\u003ctd>Inertial mapping unit\u003c/td>\u003ctd>Strain present before the first run, unless the shape shows it\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "How each sensor sees the pipe wall",
      "html": "\u003ch3>Magnetic flux leakage\u003c/h3>\u003cp>Strong magnets drive the pipe wall close to magnetic saturation. Where metal is missing, some of the field leaks out and sensors record it. Depth is not measured directly. It is inferred from the size and shape of the leakage signal, so the sizing model and the calibration pulls behind it decide how good the answer is.\u003c/p>\u003cp>The direction of the field sets the blind spot. An axial field is disturbed by features that lie across it, so a long thin axial slot barely shows. Circumferential-field tools turn the magnets by a quarter turn and respond to exactly those slots, but they are weaker on features that are narrow the other way.\u003c/p>\u003ch3>Ultrasonic wall measurement and crack detection\u003c/h3>\u003cp>A wall-measurement tool sends pulses straight into the pipe and times the echoes from the inner and outer surfaces. The result is remaining thickness, not an estimate from lost volume. The same data shows laminations and says plainly whether loss is internal or external.\u003c/p>\u003cp>A crack-detection tool fires the sound at an angle so that it travels through the wall as a shear wave and reflects from planar faces. Wall-measurement and crack sensors may ride on one carrier, but they are separate measurements with separate specifications.\u003c/p>\u003ch3>EMAT\u003c/h3>\u003cp>An EMAT coil and magnet create the sound inside the steel itself. No liquid is needed, which is why the technology matters for dry gas lines. The waves run around the wall between a sender and a receiver. A crack reflects part of the energy, while bonded coating soaks some of it up, so an unusually strong transmitted signal can point to coating that has come away.\u003c/p>"
    },
    {
      "heading": "What the fluid and the line will allow",
      "html": "\u003cp>Once the threat has picked a technology, the pipeline gets a vote. These checks stop a sound choice from failing in the field.\u003c/p>\u003cul>\u003cli>\u003cstrong>Couplant.\u003c/strong> Conventional UT needs a clean, single-phase liquid. In a gas line that means running the tool in a slug of water or other liquid between sealing pigs, with the supply, disposal and drying that follow.\u003c/li>\u003cli>\u003cstrong>Wax and scale.\u003c/strong> Deposits scatter ultrasound and lift MFL sensors off the wall. Cleaning must be judged by what the last pigs bring back, not by the number of pigs run.\u003c/li>\u003cli>\u003cstrong>Wall thickness.\u003c/strong> Heavy wall is hard to magnetise. Ask the vendor for the field strength expected in the thickest joint, not the average one.\u003c/li>\u003cli>\u003cstrong>Bore and bends.\u003c/strong> Compare minimum bore, bend radius, back-to-back bends, unbarred tees and valve type with the tool data sheet. EMAT and combined tools can be longer and stiffer than a basic MFL tool.\u003c/li>\u003cli>\u003cstrong>Traps.\u003c/strong> Measure the barrel and the oversize section. A tool that fits the line may still not fit the launcher.\u003c/li>\u003c/ul>\u003cp>Record each check as passed, failed or unknown. Unknown is a legitimate entry and it should trigger a gauge pig, a bore survey or a records search. The site guide on \u003ca href=\"/guides/pipeline-inspection-scope-boundaries\">setting inspection scope boundaries\u003c/a> covers how to fix the start and end points of the run.\u003c/p>"
    },
    {
      "heading": "Worked example: will the tool travel too fast?",
      "html": "\u003cp>Sensors sample at a fixed rate and magnetisation takes time, so every tool has a speed window. In gas the line speed is often above it. The figures below are an illustrative example, not a real line.\u003c/p>\u003ctable>\u003ccaption>Example: gas speed in a DN600 line\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Value\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Inside diameter\u003c/td>\u003ctd>0.5906 m, giving a flow area of 0.2740 m²\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Standard flow\u003c/td>\u003ctd>6.0 million m³ a day at 101.325 kPa and 15 °C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Line condition\u003c/td>\u003ctd>6.0 MPa absolute, 15 °C, compressibility factor 0.87\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Actual flow\u003c/td>\u003ctd>6.0 million × (0.101325 ÷ 6.0) × 0.87 ÷ 86,400 = 1.020 m³/s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Gas speed\u003c/td>\u003ctd>1.020 ÷ 0.2740 = 3.72 m/s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Assumed upper tool speed\u003c/td>\u003ctd>3.0 m/s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flow that brings the gas to 3.0 m/s\u003c/td>\u003ctd>6.0 × 3.0 ÷ 3.72 = about 4.8 million m³ a day\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The operator in this example has three choices: cut flow by about a fifth during the run, raise line pressure, or use a tool with gas bypass that travels slower than the product. Repeat the sum at the low-pressure end, because gas speeds up as pressure falls. A tool that is inside its window at the launcher may be outside it before the receiver.\u003c/p>\u003cp>Run time is the second half of the check. At 2.0 m/s, a 120 km section takes 16.7 hours, and at 3.0 m/s it takes 11.1 hours. Battery life and data storage need margin beyond that for time spent in the trap and for a stop along the way.\u003c/p>"
    },
    {
      "heading": "Reading a performance specification without being misled",
      "html": "\u003cp>Three standards frame the conversation in North America. NACE SP0102 covers how in-line inspection (ILI) is planned and run. API Standard 1163 covers how ILI systems are qualified and how their results are verified. ASNT ILI-PQ covers the qualification of the people who run tools and analyse data. For gas lines, 49 CFR 192.493 requires all three, so check which editions the current rule names before writing them into a contract.\u003c/p>\u003cp>A vendor specification usually states four things: the smallest feature the tool should detect, the probability of detecting it, the chance of naming it correctly, and the sizing tolerance with its certainty. Read them together. A tight depth tolerance means little if it applies only to features longer and wider than the ones you fear.\u003c/p>\u003ctable>\u003ccaption>Questions to put to the vendor\u003c/caption>\u003cthead>\u003ctr>\u003cth>Statement in the specification\u003c/th>\u003cth>Follow-up question\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Depth tolerance as a percentage of wall\u003c/td>\u003ctd>For which feature classes, and at what certainty? Does it widen at seam and girth welds?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Minimum crack depth and length\u003c/td>\u003ctd>Is this for single cracks, colonies or both? What happens to closely spaced cracks?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Probability of detection\u003c/td>\u003ctd>Was it shown by pull tests, field digs or calculation? How many features?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Speed range\u003c/td>\u003ctd>What is reported when speed leaves the range: reduced accuracy, or no data?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sensor loss limit\u003c/td>\u003ctd>How many neighbouring sensors may fail before the run is repeated?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipe grade and wall range\u003c/td>\u003ctd>Is my thickest and thinnest joint inside it?\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Get the answers in writing and attach them to the order. They become the yardstick for the \u003ca href=\"/case-studies/ili-data-validation-workflow-anomaly-truth-table\">validation digs after the run\u003c/a>.\u003c/p>"
    },
    {
      "heading": "When one technology is not enough",
      "html": "\u003cp>Combined threats usually need combined data. A coal-tar-coated gas line with a history of external corrosion and stress corrosion cracking is a common case. MFL finds the corrosion. EMAT looks for the cracks. Neither report alone explains a corroded area that also holds a crack colony.\u003c/p>\u003ctable>\u003ccaption>Pairings and what the second data set adds\u003c/caption>\u003cthead>\u003ctr>\u003cth>Pair\u003c/th>\u003cth>Extra information gained\u003c/th>\u003cth>Watch for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Axial MFL and circumferential MFL\u003c/td>\u003ctd>Better shape for long narrow corrosion near the seam\u003c/td>\u003ctd>Two depth values for one feature; agree which governs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>MFL and geometry\u003c/td>\u003ctd>Shows metal loss that lies inside a dent\u003c/td>\u003ctd>Clock-position offset between tool modules\u003c/td>\u003c/tr>\u003ctr>\u003ctd>UT wall and UT crack\u003c/td>\u003ctd>Separates laminations from surface-breaking planes\u003c/td>\u003ctd>Echo loss at rough internal corrosion\u003c/td>\u003c/tr>\u003ctr>\u003ctd>EMAT and MFL\u003c/td>\u003ctd>Helps sort crack-like signals from corrosion edges\u003c/td>\u003ctd>Different odometer slip on separate runs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Any tool and inertial mapping\u003c/td>\u003ctd>Places features on the ground for digs and finds bending strain\u003c/td>\u003ctd>Survey control points must be tied in\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Data sets only combine when both are tied to the same girth welds. The guide to \u003ca href=\"/guides/reconcile-chainage-coordinates-feature-identity\">reconciling chainage, coordinates and feature identity\u003c/a> explains the joint-by-joint match.\u003c/p>"
    },
    {
      "heading": "What no in-line tool will tell you",
      "html": "\u003cp>A clean report means that nothing above the reporting threshold was recognised in the pipe that was actually covered. It does not mean the pipe is free of defects. Cracks shorter or shallower than the threshold remain. So do features under failed sensors, in sections run too fast, and in fittings the tool crossed without full contact.\u003c/p>\u003cp>Material strength and toughness are normally outside the scope as well, unless a dedicated tool was run for them. If the failure pressure calculation relies on assumed properties, the ILI result inherits that assumption. Planar defects that could fail before the next inspection may call for a pressure test instead, as discussed in the page on \u003ca href=\"/case-studies/ili-data-validation-workflow-anomaly-truth-table\">pressure testing and integrity verification\u003c/a>.\u003c/p>\u003cp>Lines that cannot be pigged at all need another route, such as a tethered or robotic tool, a pressure test, or \u003ca href=\"/case-studies/direct-assessment-eca-dca-ica-which-when\">direct assessment\u003c/a> where the rules allow it for the threat in question.\u003c/p>"
    },
    {
      "heading": "Selection record to keep on file",
      "html": "\u003cp>An auditor will not ask which tool was cheapest. The question will be why this tool was suitable for this threat. Keep a short record that answers it:\u003c/p>\u003col>\u003cli>Segment limits, diameter, grade, seam type, wall range and coating.\u003c/li>\u003cli>Threats considered, with the evidence for keeping or dismissing each one.\u003c/li>\u003cli>Defect shape and direction for each threat, and the sensor chosen for it.\u003c/li>\u003cli>Pipeline checks: bore, bends, traps, wall range, cleanliness, speed and couplant.\u003c/li>\u003cli>The vendor performance specification, with any exclusions marked.\u003c/li>\u003cli>Threats the run does not address, and the other assessment that covers them.\u003c/li>\u003cli>Acceptance limits for the run: sensor loss, speed excursions, distance error.\u003c/li>\u003cli>The name of the person who approved the choice, and the date.\u003c/li>\u003c/ol>\u003cp>Item six is the one most often missing. Write it even when the answer is awkward.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can UT tools run in a gas pipeline?",
      "a": "Conventional ultrasonic tools can, but only inside a liquid batch that keeps the sensors wetted. That brings water supply, disposal, drying and elevation-pressure questions. EMAT was developed for gas lines largely because it avoids the liquid."
    },
    {
      "q": "Does MFL detect cracks?",
      "a": "Not reliably. MFL responds to lost volume. Some cracks with an open gap that lie across the magnetic field may give a signal, but a tight crack may give none. Use a crack-detection technology when cracking is a credible threat."
    },
    {
      "q": "Is UT more accurate than MFL for corrosion depth?",
      "a": "UT measures remaining wall directly, so it avoids the sizing model that MFL depends on. That advantage disappears if deposits block the sound or if a steep-sided pit sends the echo away from the sensor. Compare the two specifications for your own defect shapes."
    },
    {
      "q": "Does EMAT measure coating condition?",
      "a": "It can indicate areas where coating has come away from the steel, because bonded coating damps the sound. It does not show whether cathodic protection reaches the steel there, and it does not replace a look at the pipe in a dig."
    },
    {
      "q": "How often should the tool choice be reviewed?",
      "a": "Before every run. New leak history, a change of product, a pressure increase or a crack found in a dig can add a threat that the last tool was never meant to find."
    },
    {
      "q": "What if two tools report different depths for the same corrosion?",
      "a": "First confirm it is the same feature by joint, distance from the girth weld and clock position. Then check whether its shape sits inside both specifications. If the difference still matters to the response, expose it and measure it."
    }
  ],
  "related": [
    "/case-studies/ili-data-validation-workflow-anomaly-truth-table",
    "/case-studies/pipeline-coating-disbondment-detection-tools"
  ],
  "references": [
    {
      "label": "49 CFR 192.493, In-line inspection of pipelines (Cornell Legal Information Institute)",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.493"
    },
    {
      "label": "PHMSA fact sheet: In-line inspections (smart pig)",
      "url": "https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/fssmartpig"
    },
    {
      "label": "US Department of Energy OSTI report on in-line detection of stress corrosion cracks with EMAT ultrasonics",
      "url": "https://www.osti.gov/biblio/5537726"
    },
    {
      "label": "Oil & Gas Journal: In-line EMAT expands integrity management capabilities",
      "url": "https://www.ogj.com/pipelines-transportation/pipelines/article/17208850/inline-emat-expands-im-capabilities"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pipeline-integrity-guide.vercel.app/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pipeline-integrity-guide.vercel.app/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
