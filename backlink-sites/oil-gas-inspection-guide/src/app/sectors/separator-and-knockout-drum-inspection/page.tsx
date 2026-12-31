// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "oil-gas-inspection-guide",
  "path": "/sectors/separator-and-knockout-drum-inspection",
  "title": "Oilfield Separator and Knockout Drum Inspection Plan",
  "description": "Plan a separator or knockout drum inspection: damage zones by phase, on-stream thickness points, internal checks, a worked wall calculation and report contents.",
  "h1": "Inspecting separators and knockout drums: an outage plan",
  "summary": "Plan the inspection by liquid level, not by vessel length. In a production separator the water leg, the inlet impact area, the liquid interfaces and the small bottom nozzles hold most of the damage. Measure them on stream first, then open the vessel to check weirs, lining, fire tubes and welds that outside readings cannot reach.",
  "offer": "inspection",
  "handoff": "Get outside help when wet sour service calls for crack testing, when on-stream readings show local loss, or when the data plate is missing. Supply the data report, internals drawing, coating history, water chemistry and past readings. Blisters, cracks and areas under the minimum wall go to the owner’s engineer.",
  "sections": [
    {
      "heading": "Start with the liquid levels, not the shell drawing",
      "html": "\u003cp>An integrity engineer preparing a separator outage usually has a vessel drawing with evenly spaced thickness points on it. That pattern suits a vessel full of one fluid. A three-phase separator is really three environments stacked in one shell, so the points should follow the phases.\u003c/p>\u003ctable>\u003ccaption>Damage zones in a horizontal three-phase separator\u003c/caption>\u003cthead>\u003ctr>\u003cth>Zone\u003c/th>\u003cth>Typical attack\u003c/th>\u003cth>First technique\u003c/th>\u003cth>Second look when opened\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Gas space, top\u003c/td>\u003ctd>Condensing water with CO2 or H2S\u003c/td>\u003ctd>Spot ultrasonics along the top line\u003c/td>\u003ctd>Visual of shell and mist pad supports\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inlet and impact plate\u003c/td>\u003ctd>Sand cutting, dent or lost plate\u003c/td>\u003ctd>Close-pitch scan opposite the inlet\u003c/td>\u003ctd>Visual, plate thickness\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Oil and water interface\u003c/td>\u003ctd>Banded pitting, lining edge failure\u003c/td>\u003ctd>Vertical strip scans\u003c/td>\u003ctd>Pit depth, holiday test\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water leg, bottom\u003c/td>\u003ctd>Pits under sand and scale, bacteria\u003c/td>\u003ctd>Area scan between supports\u003c/td>\u003ctd>Clean, visual, pit gauge\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weir and downstream bucket\u003c/td>\u003ctd>Hole in weir, crevice loss at the weld\u003c/td>\u003ctd>None that is dependable from outside\u003c/td>\u003ctd>Visual and surface crack testing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bottom nozzles and drains\u003c/td>\u003ctd>Erosion, dead-leg corrosion\u003c/td>\u003ctd>Ultrasonics at four sides\u003c/td>\u003ctd>Boroscope or light down the bore\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ask operations for normal level settings and for last year’s actual levels. If the interface controller was moved, the worst band has moved with it.\u003c/p>"
    },
    {
      "heading": "Separator, treater, scrubber or knockout drum?",
      "html": "\u003cp>Names vary between companies, so go by duty.\u003c/p>\u003cul>\u003cli>\u003cstrong>Two-phase separator:\u003c/strong> splits gas from liquid. Damage is mostly at the inlet and along the bottom.\u003c/li>\u003cli>\u003cstrong>Three-phase separator:\u003c/strong> also splits water from oil over a weir. The water section governs its life.\u003c/li>\u003cli>\u003cstrong>Heater treater:\u003c/strong> adds a fire tube to break emulsion. The fire tube runs in brine, scales up, overheats and can sag or crack.\u003c/li>\u003cli>\u003cstrong>Gas scrubber or suction drum:\u003c/strong> protects a compressor from liquid. It stays mostly dry, so attack collects at the drain and at the mist eliminator.\u003c/li>\u003cli>\u003cstrong>Flare knockout drum:\u003c/strong> catches liquid before the flare tip. It runs near atmospheric pressure, is often forgotten, and may hold sour water for months.\u003c/li>\u003c/ul>\u003cp>The last one causes trouble because low operating pressure is taken to mean low risk. Its job is to stay available for the largest relief event the site can produce. A plugged drain, a failed level alarm or a sagging inlet line with a pocket of liquid can matter more than its wall.\u003c/p>"
    },
    {
      "heading": "What eats the wall: four mechanisms to rule in or out",
      "html": "\u003cp>\u003cstrong>Carbon dioxide corrosion.\u003c/strong> CO2 dissolves in water and makes a weak acid. It attacks bare steel wherever water wets it, and faster where flow strips the scale.\u003c/p>\u003cp>\u003cstrong>Deposits and bacteria.\u003c/strong> Sand banks shelter the steel from inhibitor. Pits below them are round, deep and close together, with sound metal nearby.\u003c/p>\u003cp>\u003cstrong>Erosion.\u003c/strong> Sand carried with gas thins the plate facing the inlet, the outlet elbows and dump valves. New wells and wells after fracturing deserve early checks.\u003c/p>\u003cp>\u003cstrong>Wet H2S damage.\u003c/strong> Hydrogen enters steel in sour water. It may form blisters or stepwise cracks inside the plate, or cracks at hard welds. Thickness may be unchanged while cracks grow.\u003c/p>\u003cp>Oxygen is a fifth cause where vapour recovery or a truck unloading line lets air in. Rusty red scale in a vessel that should hold black iron sulphide is a clue. Black deposits carry their own danger: dry iron sulphide can heat and ignite when air reaches it, so keep it wet during entry and disposal.\u003c/p>"
    },
    {
      "heading": "On-stream survey before anyone orders a manway gasket",
      "html": "\u003cp>Most separators are insulated or painted, warm and easy to reach, so a good external survey is possible weeks ahead of the shutdown. It tells you whether the outage needs a welder.\u003c/p>\u003col>\u003cli>Fix the reference: distances from the inlet head seam, clock position looking from the inlet end.\u003c/li>\u003cli>Lay a grid on the bottom third of the water section, between the saddles. A square of 2 in or less finds banded loss; wide spots do not.\u003c/li>\u003cli>Run vertical strips across the interface band on both sides.\u003c/li>\u003cli>Read both heads, giving extra attention to the knuckle, which may have been thinned in forming when new.\u003c/li>\u003cli>Read each nozzle neck at four sides, drains first.\u003c/li>\u003cli>Look under insulation at supports and nozzles for outside corrosion, above all on vessels that cycle through dew point.\u003c/li>\u003c/ol>\u003cp>Surface temperature matters. Sound travels more slowly in hot steel, so a gauge set on a cold block reads thick. Calibrate at a similar temperature or apply a written correction, and use a couplant rated for the heat.\u003c/p>\u003cp>Bottom solids do not usually stop an outside reading, since the back wall is still a steel boundary. A disbonded lining does not show either. Outside ultrasonics reports metal, not coating condition.\u003c/p>"
    },
    {
      "heading": "Worked example: is the bottom pit acceptable today?",
      "html": "\u003cp>The figures are illustrative and the allowable stress is assumed. The usual thin-shell formula for hoop stress in ASME Section VIII Division 1 is t = PR ÷ (SE − 0.6P).\u003c/p>\u003cul>\u003cli>Design pressure P: 1,440 psi. Inside radius R: 24 in.\u003c/li>\u003cli>Allowable stress S: 20,000 psi. Joint efficiency E: 1.0.\u003c/li>\u003cli>Required wall: 1,440 × 24 ÷ (20,000 − 864) = 34,560 ÷ 19,136 = 1.806 in.\u003c/li>\u003c/ul>\u003ctable>\u003ccaption>Remaining life at two places after nine years, original wall 2.125 in\u003c/caption>\u003cthead>\u003ctr>\u003cth>Place\u003c/th>\u003cth>Measured (in)\u003c/th>\u003cth>Lost (in)\u003c/th>\u003cth>Rate (in/yr)\u003c/th>\u003cth>Metal left above 1.806 in\u003c/th>\u003cth>Years left\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>General shell\u003c/td>\u003ctd>2.010\u003c/td>\u003ctd>0.115\u003c/td>\u003ctd>0.0128\u003c/td>\u003ctd>0.204\u003c/td>\u003ctd>15.9\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pit in water leg\u003c/td>\u003ctd>1.860\u003c/td>\u003ctd>0.265\u003c/td>\u003ctd>0.0294\u003c/td>\u003ctd>0.054\u003c/td>\u003ctd>1.8\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Averaging the two would hide the answer. The shell looks good for well over a decade, while the pit reaches the limit in under two years. Corroded radius, static liquid head and external loads are left out here, and a real calculation has to include them.\u003c/p>\u003cp>A single small pit is not judged like a thin plate. API 510 has rules for averaging local loss and for scattered pits, and API 579-1 goes further. Applying them is a job for the authorised inspector and the owner’s engineer, who need pit size, depth and spacing. Give them a sketch, not just the lowest number.\u003c/p>"
    },
    {
      "heading": "Opening the vessel: order of work inside",
      "html": "\u003cp>Cleaning decides how much you will learn. A wash that leaves scale in place gives an inspection of scale. Ask for the bottom of the water section, the weir base and the inlet zone to be taken to bare metal or sound lining.\u003c/p>\u003col>\u003cli>Before entry, compare the level bridle and nozzle positions with the drawing.\u003c/li>\u003cli>Enter only under the site confined space permit, with isolation proven and gas tests running.\u003c/li>\u003cli>Take wide photos before touching anything. Deposits show where flow was dead.\u003c/li>\u003cli>Check the inlet device and its welds. A plate lying on the floor explains many separation complaints.\u003c/li>\u003cli>Inspect the weir, its seal weld and both corners.\u003c/li>\u003cli>Remove or look behind mist pads and vane packs. Check bolting and support rings.\u003c/li>\u003cli>Test the lining for breaks. Mark, count and size them.\u003c/li>\u003cli>Look at the gas and liquid outlets and vortex breakers.\u003c/li>\u003c/ol>\u003cp>Sacrificial anodes, where fitted, should be measured or weighed. An untouched anode is not good news. It may mean the electrical connection has failed and the shell has been doing the work.\u003c/p>"
    },
    {
      "heading": "Crack testing in wet sour service",
      "html": "\u003cp>Visual inspection will not find tight cracks. If water with H2S is present, plan surface crack testing of selected internal welds. Wet fluorescent magnetic particle testing is the normal choice on carbon steel. It needs a clean, near-white surface, and any lining over the weld has to come off first.\u003c/p>\u003cp>Pick welds with a reason: inlet nozzle, manway, weir attachment, repair welds, and any seam not heat treated after welding. Then add shear-wave or phased array ultrasonics where depth is needed, or where cracks inside the plate are suspected. Straight-beam scanning shows blisters and flat laminations as an early echo at part depth. A plate that suddenly \"measures\" half its thickness may be laminated rather than corroded.\u003c/p>\u003cp>Grinding to see whether a crack disappears changes the evidence. Record its length and position, then grind only with approval and with a depth limit agreed. Weld repair in sour service usually brings hardness limits and heat treatment questions, so a repair plan has to come before the welder.\u003c/p>"
    },
    {
      "heading": "Pressure relief, gauges and attached pipe",
      "html": "\u003cp>The shell is one part of the envelope. A sound vessel with a relief valve plugged by paraffin is not safe. Include these on the same outage list:\u003c/p>\u003cul>\u003cli>Relief valve: tag, set pressure, capacity basis, last shop test, clear inlet and outlet, isolation valve locked open.\u003c/li>\u003cli>Level bridle and sight glass: corrosion at the lower leg, glass scoring, working ball checks.\u003c/li>\u003cli>Dump valve bodies and the first fittings after them, where pressure drop and sand meet.\u003c/li>\u003cli>Sand jet header and drains, which see abrasive flow for minutes a week and are easily overlooked.\u003c/li>\u003cli>Saddles, slide plates and earth connections.\u003c/li>\u003c/ul>\u003cp>For a skid-mounted unit that has moved between sites, look for lifting damage and cracks where the pipe was forced to fit. The \u003ca href=\"/sectors/wellhead-inspection-and-pressure-testing\">wellhead and choke check\u003c/a> gives early notice of sand, and the \u003ca href=\"/sectors/lease-tank-battery-inspection-program\">tank battery program\u003c/a> takes over at the liquid outlet.\u003c/p>"
    },
    {
      "heading": "Which code sets the interval",
      "html": "\u003cp>Most separators above the usual pressure limit carry an ASME stamp. In-service inspection then normally follows API 510 or the state scheme in force. API 510 lets exploration and production vessels follow alternative rules in a separate section, provided the owner sets up that route properly. In the 2006 public copy, those vessels still have to meet almost all other sections of the code.\u003c/p>\u003cp>So the choice is the owner’s, and it has to be written down. Either use the normal vessel rules, or use the production-vessel rules with the risk classes that they call for. Mixing the longer interval from one with the lighter record-keeping of the other is not defensible. Read the numbers in the current edition; they are not repeated here because they were not confirmed against it. The \u003ca href=\"/api-codes\">code section\u003c/a> outlines how these documents fit together.\u003c/p>\u003cp>Flare drums built for low pressure may fall outside the vessel code altogether. That does not take them out of the program. Give them an owner interval and say why.\u003c/p>"
    },
    {
      "heading": "What the report should let the next engineer do",
      "html": "\u003cp>Someone planning the outage after this one should be able to find the same pit. That takes a rolled-out shell map with the inlet end marked, actual level lines, the grid with its spacing, minimum and average by area, and photos keyed to the map.\u003c/p>\u003ctable>\u003ccaption>Decision log: example entries\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Decision owner\u003c/th>\u003cth>Outcome to record\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Pit 0.265 in deep, water leg\u003c/td>\u003ctd>Owner’s engineer\u003c/td>\u003ctd>Repair by a set date, or evaluation with limits\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lining broken at weir base\u003c/td>\u003ctd>Inspector and coating lead\u003c/td>\u003ctd>Area patched, cure and holiday result\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Mist pad clip missing\u003c/td>\u003ctd>Operations\u003c/td>\u003ctd>Replaced, cause noted, search made downstream\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Relief valve test overdue\u003c/td>\u003ctd>Operations\u003c/td>\u003ctd>Valve swapped before restart\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Say what was not seen. Common entries are shell under saddles, plate behind the mist pad, and welds that stayed lined. A report that lists those openly is worth more than one that claims a complete examination. Software can store the readings and draw the trend, but the rate it shows rests on the start wall and dates that a person typed in.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can a separator be inspected without shutting it down?",
      "a": "Partly. Outside ultrasonic scans can measure shell, head and nozzle wall in service. They cannot show the condition of weirs, lining, mist pads or fire tubes, and tight internal cracks may be missed. Many owners use the on-stream survey to decide when opening is needed."
    },
    {
      "q": "Where does a three-phase separator usually corrode first?",
      "a": "In the water section: along the bottom under sand, at the oil and water interface, and in the drain and water outlet nozzles. The inlet impact area comes next if the wells make sand."
    },
    {
      "q": "How often should a production separator be inspected?",
      "a": "The interval depends on the code route the owner has adopted, measured corrosion rate, remaining life and risk. Read the current API 510 rules, including its section for exploration and production vessels, and any state requirement."
    },
    {
      "q": "Does a flare knockout drum need internal inspection?",
      "a": "Yes, if liquid can stand in it or its duty is important. Check for sour water corrosion, deposits, blocked drains and working level alarms. It may not carry a code stamp, so the owner should set and justify the interval."
    },
    {
      "q": "What should be sent before a quote for separator inspection?",
      "a": "Send the data plate details, general arrangement drawing, operating pressure and temperature, H2S and CO2 levels, past thickness readings, coating history and access photos. State whether the vessel will be cleaned to bare metal."
    },
    {
      "q": "Is a hydrotest a substitute for inspection?",
      "a": "No. It shows that the vessel held a pressure once. It does not map thinning or find cracks that did not leak, and it adds water weight that the supports and foundation must carry."
    }
  ],
  "related": [
    "/sectors/gas-processing-plant-inspection-priority-units",
    "/sectors/lease-tank-battery-inspection-program",
    "/api-codes"
  ],
  "references": [
    {
      "label": "API 510, 2006 public copy (older edition)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.510.2006.pdf"
    },
    {
      "label": "Journal of Failure Analysis and Prevention, corrosion damage in a finger-type slug catcher",
      "url": "https://link.springer.com/article/10.1007/s11668-013-9757-3"
    },
    {
      "label": "SPE Journal of Petroleum Technology, separator design series part 1",
      "url": "https://jpt.spe.org/are-the-separators-really-at-fault-part-1-design"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://oil-gas-inspection-guide.vercel.app/sectors/separator-and-knockout-drum-inspection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://oil-gas-inspection-guide.vercel.app/sectors/separator-and-knockout-drum-inspection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
