// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "welding-inspection-hub",
  "path": "/inspect/underwater-welding-inspection-class-and-standard",
  "title": "Underwater Weld Inspection: Classes, Standard and Checks",
  "description": "Inspect underwater welds to the right class: Class A, B and O under AWS D3.6M, wet versus dry welding, trial welds, diver inspection and record keeping.",
  "h1": "Underwater weld inspection: choosing the class and checking the work",
  "summary": "Settle the weld class before the dive. AWS D3.6M, the American underwater welding code, uses classes to match required quality to the job: Class A for work comparable to surface welding, Class B for less critical use, and Class O when another code's rules also apply. Then prove the procedure at representative depth and plan inspections that a diver can really carry out.",
  "offer": "inspection",
  "handoff": "Use outside help when the weld class is disputed, when a diver examination method has not been demonstrated at depth, or when an independent review of trial weld results is needed before mobilisation.",
  "sections": [
    {
      "heading": "Start with the class, not the camera",
      "html": "\u003cp>A project lead asks for \"underwater weld inspection\". The first reply should be another question: inspected to what class? A diver can send excellent video of a weld that meets the wrong requirement.\u003c/p>\u003cp>AWS D3.6M is the American Welding Society's underwater welding code. The edition listed by the publisher at the time of writing is dated 2017. Classes describe the level of service that a weld must give. The table is a plain-language guide, not the code text.\u003c/p>\u003ctable>\u003ccaption>Weld classes in plain language\u003c/caption>\u003cthead>\u003ctr>\u003cth>Class\u003c/th>\u003cth>Intended level\u003c/th>\u003cth>Typical question for the designer\u003c/th>\u003cth>Effect on inspection\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A\u003c/td>\u003ctd>Comparable to welds made above water\u003c/td>\u003ctd>Will this carry design load like a dry weld?\u003c/td>\u003ctd>Fuller mechanical testing and tighter limits\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B\u003c/td>\u003ctd>Less critical use, where limited discontinuities can be tolerated\u003c/td>\u003ctd>Has the joint been designed around those limits?\u003c/td>\u003ctd>Different limits; purpose must be stated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>O\u003c/td>\u003ctd>Must also meet a named code or specification\u003c/td>\u003ctd>Which one, and which edition?\u003c/td>\u003ctd>Both sets of rules are checked\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Older editions and project files may mention a Class C, for welds where load bearing was not a main concern. The publisher's description of the 2017 edition lists only A, B and O. If you meet Class C, find the edition that the contract names, then ask the engineer whether the class is still suitable. Do not translate it into B by yourself.\u003c/p>\u003cp>The class belongs to each joint. A temporary bracket and a structural brace on the same repair may have different classes. Mark them on the drawing, since divers cannot browse a contract under water.\u003c/p>"
    },
    {
      "heading": "Wet welding and dry welding are not the same product",
      "html": "\u003cp>In \u003cstrong>wet welding\u003c/strong>, the diver and arc are in the water. In \u003cstrong>dry hyperbaric welding\u003c/strong>, a chamber or habitat encloses the joint in gas at a pressure close to that of the surrounding water. A \u003cstrong>cofferdam\u003c/strong> keeps water away and may leave the joint at normal air pressure.\u003c/p>\u003ctable>\u003ccaption>What the environment does to the weld\u003c/caption>\u003cthead>\u003ctr>\u003cth>Factor\u003c/th>\u003cth>Wet\u003c/th>\u003cth>Dry hyperbaric\u003c/th>\u003cth>Cofferdam at air pressure\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Cooling\u003c/td>\u003ctd>Very fast\u003c/td>\u003ctd>Slower; preheat possible\u003c/td>\u003ctd>Similar to surface work, but water may cool the back\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hydrogen\u003c/td>\u003ctd>High, from water broken down in the arc\u003c/td>\u003ctd>Controlled by drying and gas\u003c/td>\u003ctd>Controlled if leaks are stopped\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Arc behaviour with depth\u003c/td>\u003ctd>Pores increase; range narrows\u003c/td>\u003ctd>Pressure alters arc\u003c/td>\u003ctd>Little change\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Visibility\u003c/td>\u003ctd>Poor to fair\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>Good\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Main quality worry\u003c/td>\u003ctd>Pores, hard HAZ, cracks\u003c/td>\u003ctd>Fit-up, moisture, pressure effects\u003c/td>\u003ctd>Water seepage, hidden back side\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Fast cooling and hydrogen create a poor pair in steel with higher hardenability. The heat-affected zone (HAZ) becomes hard just when hydrogen is present, so cracks may appear under the bead after the arc stops. TWI has published guidance on whether sound wet welds can be made and on wet welding repairs. The short answer from an inspector's view: soundness depends on steel, consumable, depth, technique and testing together.\u003c/p>"
    },
    {
      "heading": "Find out what the old steel is",
      "html": "\u003cp>Repairs often join new steel to a structure built decades ago. If the certificate is missing, take a chemistry sample or suitable field analysis that includes carbon. Then calculate the carbon equivalent with the formula used by the procedure.\u003c/p>\u003cp>Example, using a common formula and illustrative contents: carbon 0.16, manganese 1.20, chromium 0.05, molybdenum 0.02, vanadium 0, nickel 0.10 and copper 0.15. The sum is 0.16 + 1.20/6 + 0.07/5 + 0.25/15 = 0.16 + 0.20 + 0.014 + 0.017 = 0.39. If the procedure was qualified on steel at 0.35, this older steel is outside its evidence and more testing is needed. The number does not predict cracking by itself. It tells you whether the trial steel was a fair stand-in.\u003c/p>"
    },
    {
      "heading": "Prove the procedure where the work will happen",
      "html": "\u003cp>A procedure weld in a shallow tank does not automatically support a joint at 20 m. Seawater adds roughly one bar for each 10 m, so absolute pressure at 20 m is about three bar. Bubbles, slag and arc length all respond to that change.\u003c/p>\u003cp>Match the trial to the job: steel and thickness, filler and its waterproof coating, position, depth range, water type and temperature, joint gap, power cable length and polarity. The code states which changes need a new qualification. Then test the coupon as the class demands. That may include visual and volumetric examination, bends, tensile tests, impacts, hardness and \u003ca href=\"/inspect/macro-etch-test-on-welds-what-it-actually-shows\">macro sections\u003c/a>.\u003c/p>\u003cp>Add a \u003cstrong>confirmation weld\u003c/strong> at the actual site before production welding when the code or contract calls for it. It is a short sample made in the real current, visibility and temperature. A break test or macro can show within hours that a setting which worked in the tank is failing in the field.\u003c/p>\u003cp>Diver-welder qualification is a third layer. The diver may be a certified welder on land and an experienced diver, and still need a test in the required underwater process and position. Diving safety, fitness and permits sit under separate rules. Welding inspection does not clear a person to dive.\u003c/p>"
    },
    {
      "heading": "Prepare the joint, then inspect the fit-up",
      "html": "\u003cp>Marine growth, paint, rust and calcareous deposits must come off beyond the weld area. Clean metal is needed for the arc, for the ground connection and later for the examination. High-pressure water, brushes and grinders are used according to site rules.\u003c/p>\u003cp>Fit-up is harder under water than most drawings assume. A sleeve ordered to the design diameter meets a member that is dented, corroded or oval. Use a template or laser survey before fabrication. Example: gap readings at the 12, 3, 6 and 9 o'clock positions are 1, 2, 5 and 3 mm. If the procedure permits a maximum of 3 mm, the joint is out at 6 o'clock, although the mean gap is only 2.75 mm. Record all points, not the mean.\u003c/p>\u003cp>Corrosion also changes thickness at the weld line. Take ultrasonic readings on each side before welding, because an arc on thin wall may burn through. If the back side contains gas, product or trapped hydrogen, stop. That is a safety matter for the owner and diving contractor, and normal weld planning does not cover it.\u003c/p>"
    },
    {
      "heading": "Inspection a diver can perform well",
      "html": "\u003cp>Plan each task around gloves, current, buoyancy and limited bottom time. A test that takes five minutes on a bench may take forty on a brace.\u003c/p>\u003cul>\u003cli>\u003cstrong>Visual, direct or by camera.\u003c/strong> Start with a wide view that shows location, then move close with a scale and the joint number in the same shot. Clean slag fully. Record in one continuous direction.\u003c/li>\u003cli>\u003cstrong>Magnetic particle.\u003c/strong> Works on ferromagnetic steel with underwater inks and equipment. Prove sensitivity on site with a known indicator. Current can wash particles away.\u003c/li>\u003cli>\u003cstrong>Eddy current or alternating current field measurement.\u003c/strong> Can find surface cracks with less cleaning than particles. The unit often stays topside with a trained operator watching while a diver moves the probe.\u003c/li>\u003cli>\u003cstrong>Ultrasonic.\u003c/strong> Water gives good coupling, but probe control is harder. Position tracking and a clear voice routine matter.\u003c/li>\u003cli>\u003cstrong>Radiography.\u003c/strong> Possible in special cases, but water weakens and scatters radiation, and source safety is demanding.\u003c/li>\u003c/ul>\u003ctable>\u003ccaption>Example dive inspection sheet for one sleeve weld\u003c/caption>\u003cthead>\u003ctr>\u003cth>Stage\u003c/th>\u003cth>Check\u003c/th>\u003cth>Evidence\u003c/th>\u003cth>Stop if\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Before welding\u003c/td>\u003ctd>Clean width, gap, wall thickness\u003c/td>\u003ctd>Four clock readings, photo\u003c/td>\u003ctd>Gap or wall outside procedure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Root pass\u003c/td>\u003ctd>Slag removed, cracks, pores\u003c/td>\u003ctd>Close video with scale\u003c/td>\u003ctd>Crack or uncleared slag\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fill passes\u003c/td>\u003ctd>Settings, sequence, interpass cleaning\u003c/td>\u003ctd>Topside log by pass\u003c/td>\u003ctd>Meter values leave the range\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Final visual\u003c/td>\u003ctd>Size, toes, undercut, stops\u003c/td>\u003ctd>Continuous video\u003c/td>\u003ctd>View is blocked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Delayed surface test\u003c/td>\u003ctd>Cracks at toes and across weld\u003c/td>\u003ctd>Test sheet, sensitivity check\u003c/td>\u003ctd>Indicator not visible\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The delayed test is the one most often squeezed out by the vessel schedule. If the procedure sets a waiting period for hydrogen cracking, plan it as a dive in its own right. A test made ten minutes after the last pass does not replace it.\u003c/p>"
    },
    {
      "heading": "Judge findings by joint class and location",
      "html": "\u003cp>Wet welds frequently have some \u003ca href=\"/defects\">porosity\u003c/a>. Whether a pore cluster passes depends on its size, its spacing and the class limits. Cracks are treated far more strictly. Do not relax a limit because the weld was difficult to make.\u003c/p>\u003cp>When a crack shows at a weld toe, record the length and mark both ends. Do not grind at once unless the procedure gives that authority. The engineer may need to know whether the crack lies in new weld metal, old steel or the hard zone between them. If the same steel is present in every joint, one crack can be an early warning for all of them.\u003c/p>\u003cp>Repair under water has diminishing returns. Each excavation takes bottom time, adds another hydrogen exposure and removes sound steel. Set a limit on attempts. Consider a clamp, a dry habitat or replacement when it is reached.\u003c/p>"
    },
    {
      "heading": "What to hand over",
      "html": "\u003cul>\u003cli>Class, code edition and drawing revision for each joint.\u003c/li>\u003cli>Steel analysis with carbon equivalent and formula.\u003c/li>\u003cli>Procedure and diver-welder qualification records for depth and position.\u003c/li>\u003cli>Actual depth, water temperature, visibility and process.\u003c/li>\u003cli>Electrode batch, storage and time in water before use.\u003c/li>\u003cli>Pass log with electrical readings taken as near to the arc as practical. Long cables cause a voltage drop.\u003c/li>\u003cli>Confirmation weld results.\u003c/li>\u003cli>Video with clock position, scale and joint number.\u003c/li>\u003cli>Surface or volumetric test reports, including sensitivity check and delay.\u003c/li>\u003cli>Repairs and areas that could not be inspected.\u003c/li>\u003c/ul>\u003cp>Index the video. Six hours of film named \"Dive 4\" is technically a record and practically useless. Write joint number, start time, end time and result for each segment.\u003c/p>"
    },
    {
      "heading": "Limits to state openly",
      "html": "\u003cp>Video cannot measure toughness or show a crack beneath the surface. A good coupon does not remove the effect of poor fit-up or a different steel. Passing a class does not make a repair permanent; design life, corrosion protection and fatigue loading still have to be considered by the owner's engineer.\u003c/p>\u003cp>After the weld is accepted, check that cathodic protection is still continuous across the repair, and ask when the first follow-up survey is due. A repaired joint should have a baseline of thickness, photographs and crack test results. Without one, the next diver has nothing to compare with. If a ship is involved, the class society and flag may have their own requirements and approved methods, so agree them before work starts.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is Class A always better to specify?",
      "a": "It asks for more, but it may not be achievable by the chosen process on the actual steel. The designer should choose the class needed for load and consequence. Asking for A and then accepting B results is worse than making an honest choice at the start."
    },
    {
      "q": "Can a wet weld be permanent?",
      "a": "Some are accepted for long service when the class, design and tests support that use. The word \"permanent\" is an engineering decision for that joint. It should not be assumed because the visual result looks good."
    },
    {
      "q": "Does hyperbaric mean the weld is dry?",
      "a": "In welding, the term is generally used for work at raised pressure, often in a dry chamber. Some documents use it loosely. Ask whether arc and diver are in water or gas, and record the pressure."
    },
    {
      "q": "Who can interpret underwater ultrasonic results?",
      "a": "A person qualified in the method and trained on the technique used. The diver who holds the probe may not be the one who interprets the signal, so both names and roles should appear in the report."
    },
    {
      "q": "Do land welding procedures transfer to a cofferdam?",
      "a": "Possibly, if the joint is dry, at normal pressure and all variables fit. Water on the far side can cool the steel quickly, so preheat and hardness need review before you rely on the surface procedure."
    },
    {
      "q": "What if visibility is close to zero?",
      "a": "Improve it with a clear-water box, water jet or better timing. If the weld still cannot be seen, record visual examination as incomplete. Touch and voice reports help location but do not support acceptance."
    }
  ],
  "related": [
    "/inspect/weld-procedure-qualification-record-pqr-from-zero",
    "/inspect/macro-etch-test-on-welds-what-it-actually-shows",
    "/ndt-methods",
    "/defects"
  ],
  "references": [
    {
      "label": "American Welding Society, D3.6M:2017 Underwater Welding Code",
      "url": "https://pubs.aws.org/p/1718/d36m2017-underwater-welding-code"
    },
    {
      "label": "ANSI blog, Underwater Welding Code AWS D3.6M:2017",
      "url": "https://blog.ansi.org/ansi/underwater-welding-code-aws-d3-6m-2017/"
    },
    {
      "label": "TWI, standards applicable to underwater manual metal arc welding",
      "url": "https://twi-global.com/technical-knowledge/faqs/faq-what-standards-are-applicable-to-underwater-manual-metal-arc-mma-sma-smaw-welding"
    },
    {
      "label": "TWI, Can sound welds be made by wet underwater welding?",
      "url": "https://www.twi-global.com/technical-knowledge/faqs/faq-can-sound-welds-be-made-by-wet-underwater-welding"
    },
    {
      "label": "TWI, wet welding repairs",
      "url": "https://www.twi-global.com/technical-knowledge/published-papers/wet-welding-repairs-may-2006"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://welding-inspection-hub.vercel.app/inspect/underwater-welding-inspection-class-and-standard" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://welding-inspection-hub.vercel.app/inspect/underwater-welding-inspection-class-and-standard", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
