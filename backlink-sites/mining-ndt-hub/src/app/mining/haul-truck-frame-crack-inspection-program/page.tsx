// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "mining-ndt-hub",
  "path": "/mining/haul-truck-frame-crack-inspection-program",
  "title": "Haul Truck Frame Crack Inspection: Building the Program",
  "description": "How to set up a haul truck frame crack program: which welds to look at, which test to use, how to log crack growth, and when to stop the truck.",
  "h1": "Haul Truck Frame Crack Inspection: How to Build the Program",
  "summary": "A working frame program has four parts: a numbered map of the welds that crack on your truck model, a cleaned and lit visual check at every planned service, a crack test at set hours on the high-stress joints, and a growth record for each known crack. The interval comes from measured growth and the manufacturer, not from habit.",
  "offer": "inspection",
  "handoff": "Bring in outside help when a crack needs its depth measured before a repair decision, or when a fleet baseline has to be finished inside one shutdown. Ask for magnetic particle and ultrasonic weld testing with a report tied to your own weld numbers.",
  "sections": [
    {
      "heading": "The program in one page",
      "html": "\u003cp>This article is for the maintenance planner or condition monitoring lead who has a fleet of rigid-frame haul trucks and an untidy history of frame repairs. The job is to turn that history into a schedule that finds cracks while they are still a weld repair.\u003c/p> \u003cp>Start with these five decisions. Everything after them is detail.\u003c/p> \u003col>\u003cli>\u003cstrong>Map.\u003c/strong> Give each inspection weld on the frame a number that never changes.\u003c/li>\u003cli>\u003cstrong>Baseline.\u003c/strong> Clean and crack test every numbered weld once on every truck.\u003c/li>\u003cli>\u003cstrong>Tier.\u003c/strong> Sort the welds into those looked at every service, those tested at set hours, and those tested only at a major rebuild.\u003c/li>\u003cli>\u003cstrong>Track.\u003c/strong> Record length and end positions for each crack that stays in service, at every look.\u003c/li>\u003cli>\u003cstrong>Stop rule.\u003c/strong> Agree in writing, before any crack is found, who can park a truck and on what evidence.\u003c/li>\u003c/ol> \u003cp>The body, or tray, is a separate structure with its own wear and cracking pattern. Keep it on its own sheet, as described in haul truck tray crack mapping. Mixing the two hides frame cracks under a long list of tray repairs.\u003c/p>"
    },
    {
      "heading": "How the frame is built and why it twists",
      "html": "\u003cp>A rigid haul truck frame is two deep side rails joined by cross members. The rails are usually welded box sections. Heavy castings are often welded in where load enters: the front suspension area, the main cross tube or torque tube, the rear suspension pivots and the hoist and body pivots. Layouts differ by maker and by model year, so use the structural drawing for the serial number range you own.\u003c/p> \u003cp>Two movements matter. In \u003cem>pitch\u003c/em>, load moves between front and rear as the truck brakes, climbs or hits a dip. In \u003cem>rack\u003c/em>, one front corner and the opposite rear corner carry more than their share and the frame twists. A University of Alberta thesis on ultra-class trucks describes rack as the twisting that follows uneven tyre and ground loading, and treats rack and pitch as key indicators of frame life. Both can be worked out from strut pressures.\u003c/p> \u003cp>Conference research published by AusIMM lists the main influences on structural fatigue damage: haul route features, turning and braking, payload, suspension malfunction and road surface. It also makes a point planners often miss. Damage goes up with load, yet for a moderate increase above nominal the damage per tonne moved stays about the same. Poor roads and flat struts do not offer any such trade.\u003c/p> \u003cp>The lesson for inspection is simple. A truck that runs a rough ramp with one low strut is a different inspection case from its sister unit with the same hours.\u003c/p>"
    },
    {
      "heading": "Where the cracks sit",
      "html": "\u003cp>Fatigue cracks start where stress is concentrated and where the weld shape helps them. On frames that means weld toes, weld ends, corners of cut-outs and the step in stiffness between a plate and a casting. The table is a starting list. Replace it with your own repair history and the manufacturer's service letters as soon as you have them.\u003c/p> \u003ctable>\u003ccaption>Starting zone list for a rigid haul truck frame\u003c/caption>\u003cthead>\u003ctr>\u003cth>Zone\u003c/th>\u003cth>Why it cracks\u003c/th>\u003cth>What makes it hard to see\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>Front suspension mount to rail\u003c/td>\u003ctd>Direct strut load, braking and steering loads\u003c/td>\u003ctd>Mud, hoses, strut and steering hardware\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Cross member or torque tube to rail\u003c/td>\u003ctd>Frame twist is resisted here\u003c/td>\u003ctd>Upper toe is hidden by the engine or converter\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Rail top and bottom flange butt welds\u003c/td>\u003ctd>Pitch bending; section change\u003c/td>\u003ctd>Body pads rest on the top flange\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Rear suspension and nose cone supports\u003c/td>\u003ctd>Drive and side loads entering the rail\u003c/td>\u003ctd>Tyres, axle housing, grease\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Hoist cylinder and body pivot mounts\u003c/td>\u003ctd>High load during each dump cycle\u003c/td>\u003ctd>Tight gap under the body\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Brackets, steps, tank mounts\u003c/td>\u003ctd>Small welds placed on a stressed rail\u003c/td>\u003ctd>Looks minor, so nobody writes it down\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Old repair welds\u003c/td>\u003ctd>Hard spots, poor blend, backing bars left in\u003c/td>\u003ctd>Fresh paint\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>The last two rows deserve attention. A crack that begins at a small bracket fillet can turn and run into the rail. A repair that was not ground smooth can start the next crack within the same joint.\u003c/p>"
    },
    {
      "heading": "Choosing the test for each weld",
      "html": "\u003cp>No single method covers a frame. Match the test to the side the crack starts from and to the metal you can touch.\u003c/p> \u003ch3>Close visual testing (VT)\u003c/h3>\u003cp>This finds rust bleeding, broken paint lines and open cracks. It needs a washed frame, a hand lamp and a person who knows the weld list. It will miss tight cracks and anything under grease. It is the only method cheap enough in time to do on every service, so protect its quality.\u003c/p> \u003ch3>Magnetic particle testing (MT)\u003c/h3>\u003cp>MT is the main crack finder for ferritic frame steel. A yoke is placed so the field crosses the expected crack, then turned about ninety degrees for a second pass. It shows surface-breaking cracks and some just below the surface. It gives length, not depth. Heavy paint and scale reduce sensitivity, so strip the toe or prove the procedure on a sample with the same coating.\u003c/p> \u003ch3>Eddy current and alternating current field methods\u003c/h3>\u003cp>Both can work through sound paint, which saves stripping. Both need trained operators and a reference block that matches the job. They suit repeat checks at a known weld toe better than a first look at a dirty frame.\u003c/p> \u003ch3>Ultrasonic testing (UT)\u003c/h3>\u003cp>Angle-beam or phased array UT is used where the crack may start from the far side, for example at the root of a box section weld with a backing bar. It is also the way to estimate depth. Castings with coarse grain scatter sound, and a backing bar gives an echo that looks like a root crack. Both call for a reference sample.\u003c/p> \u003cp>Radiography is seldom practical on an assembled frame because the source and detector need opposite sides and the area must be cleared of people.\u003c/p>"
    },
    {
      "heading": "Getting the truck ready",
      "html": "\u003cp>Most missed frame cracks are missed because of access, not because of the instrument. Set the hold points below before the crew arrives.\u003c/p> \u003cul>\u003cli>\u003cstrong>Isolate and block.\u003c/strong> The body is up for much of this work. United States metal and nonmetal surface mines work under 30 CFR 56.14105, which deals with shutting off machinery and blocking it against hazardous motion during maintenance. Use the manufacturer's body retaining device, and release stored pressure in struts, steering and brakes as its manual directs.\u003c/li>\u003cli>\u003cstrong>Wash hot, then degrease.\u003c/strong> High-pressure water can push mud into a crack mouth. Follow with solvent on the numbered welds.\u003c/li>\u003cli>\u003cstrong>Strip only what is needed.\u003c/strong> A band a few centimetres wide on each side of the weld toe is normally enough for MT. Repaint after testing so that the next crack shows as a break in clean paint.\u003c/li>\u003cli>\u003cstrong>Mark the start point.\u003c/strong> Punch or paint a zero at one end of each weld. Every later length is measured from it.\u003c/li>\u003cli>\u003cstrong>Give the inspector time.\u003c/strong> List the welds that need guards, hoses or belly plates removed, and put that labour on the work order.\u003c/li>\u003c/ul> \u003cp>Record the strut charge condition while the truck is standing. The Alberta thesis warns that oil level or gas pressure outside the maker's specification can harm struts, tyres and frame.\u003c/p>"
    },
    {
      "heading": "Setting the interval from measured growth",
      "html": "\u003cp>Three inputs set the interval: the manufacturer's schedule, your own findings and the size of crack you must not reach. The last one belongs to a structural engineer or the manufacturer. An inspector measures the crack; they do not set the limit.\u003c/p> \u003cp>\u003cstrong>Example.\u003c/strong> Figures are illustrative. Weld 14L is a cross member toe on the left rail. The engineer's written limit for that weld is 100 mm.\u003c/p> \u003ctable>\u003ccaption>Worked growth check for one weld\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>First reading\u003c/td>\u003ctd>MT at 12,000 h\u003c/td>\u003ctd>40 mm\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Second reading\u003c/td>\u003ctd>MT at 12,500 h\u003c/td>\u003ctd>55 mm\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Growth\u003c/td>\u003ctd>15 mm ÷ 500 h\u003c/td>\u003ctd>0.03 mm per hour\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Distance to limit\u003c/td>\u003ctd>100 − 55\u003c/td>\u003ctd>45 mm\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Straight-line time to limit\u003c/td>\u003ctd>45 ÷ 0.03\u003c/td>\u003ctd>1,500 h\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Next look at one third of that\u003c/td>\u003ctd>1,500 ÷ 3\u003c/td>\u003ctd>500 h\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>The straight line flatters the truck. Fatigue cracks usually speed up as they lengthen, and a crack that turns a corner into a second plate behaves differently again. That is why the next look sits well inside the calculated time. If the third reading shows 80 mm, the rate has gone from 0.03 to 0.05 mm per hour, only 20 mm is left, and the simple estimate falls to 400 hours. The repair now needs a date.\u003c/p> \u003cp>Cold sites have another reason for care. A published study of oil sands truck frames combined finite element stress work with fatigue and brittle fracture checks, and its advice depended on both ambient temperature and crack size. A crack that was acceptable in summer may need a fresh review before winter.\u003c/p>"
    },
    {
      "heading": "What to do with a finding",
      "html": "\u003cp>Write the action table before the baseline starts. It stops arguments at two in the morning. A usable version looks like this.\u003c/p> \u003ctable>\u003ccaption>Action levels to agree with your engineer\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Immediate step\u003c/th>\u003cth>Who decides next\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>Paint cracked, no indication on MT\u003c/td>\u003ctd>Repaint, recheck at next service\u003c/td>\u003ctd>Inspector\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Short toe crack in a bracket or non-structural weld\u003c/td>\u003ctd>Log, photograph, plan grind and blend\u003c/td>\u003ctd>Maintenance planner\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Crack in a rail, cross member or casting weld, below the written limit\u003c/td>\u003ctd>Mark ends, size by UT where possible, set short recheck\u003c/td>\u003ctd>Structural engineer or manufacturer\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Crack above the limit, through a plate, or turning into a rail web\u003c/td>\u003ctd>Park the truck\u003c/td>\u003ctd>Engineer, before any release\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Crack in a weld repaired before\u003c/td>\u003ctd>Stop repeating the same repair\u003c/td>\u003ctd>Engineer reviews cause and weld procedure\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>A repair is not finished when the arc stops. The crack must be fully removed and the empty groove tested by MT before welding. The finished weld is blended, then tested again after it has cooled and after any delay the welding procedure asks for. Drilling a hole at the crack tip may slow growth for a time. It is a holding measure, and the hole has to land beyond the true tip, which MT often shows to be further along than the eye suggests.\u003c/p>"
    },
    {
      "heading": "The record that makes next year easier",
      "html": "\u003cp>Use one line per weld per visit, even when the answer is \"no indication\". A blank tells the next planner nothing. Keep these fields:\u003c/p> \u003cul>\u003cli>truck number, frame serial number, hours, and date\u003c/li>\u003cli>weld number and side, with the distance of each crack end from the zero mark\u003c/li>\u003cli>method, procedure number, field direction or probe angle, and surface condition\u003c/li>\u003cli>what could not be reached, and why\u003c/li>\u003cli>photo with a scale and the weld number in view\u003c/li>\u003cli>strut condition, recent payload history and main haul route\u003c/li>\u003cli>decision, name of the person who made it, and recheck hours\u003c/li>\u003c/ul> \u003cp>Frames also move between trucks when units are rebuilt. The crack history has to follow the frame serial number, not the fleet number painted on the cab. The guide to \u003ca href=\"/guides/component-replacement-relocation-inspection-history\">inspection history for relocated components\u003c/a> covers that hand-over.\u003c/p> \u003cp>Review the whole table twice a year. Count finds by weld number across the fleet. If one weld gives half the cracks, ask the manufacturer about an improved detail. If one truck gives half the cracks, look at its struts, its route and its loading before booking more welding.\u003c/p>"
    },
    {
      "heading": "Limits of a frame program",
      "html": "\u003cp>A clean report covers the welds that were reached, on that day, by that method. It does not cover the inside of a closed box section unless UT was used and shown to work on that joint. It says nothing about steel properties or residual stress. Remaining life and fitness for service are engineering assessments that use inspection data; they are not inspection results.\u003c/p> \u003cp>It is also worth being honest about capacity. If the shop can only strip and test ten welds per service, test the ten that matter and state that the rest had a visual check only. Rank them with a simple method such as the one on the \u003ca href=\"/guides/mining-component-inspection-priorities\">component inspection priorities\u003c/a> page.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How often should a haul truck frame be crack tested?",
      "a": "Use the manufacturer schedule for your model as the outer limit. Look at the numbered welds at each planned service, and test the high-stress joints at set hours. Once a crack is known, its own growth rate sets the next check, well inside the calculated time to the engineer limit."
    },
    {
      "q": "Can cracks be found without removing paint?",
      "a": "Open cracks often show as broken paint or a rust line. Eddy current and alternating current field methods can detect cracks through sound paint when set up on a matching reference. Magnetic particle testing loses sensitivity as the coating gets thicker, so strip the weld toe unless the procedure has been proved on coated samples."
    },
    {
      "q": "Does overloading cause most frame cracks?",
      "a": "Load is only one cause. Published research also names road surface, haul route layout, turning and braking, and suspension faults. Review strut charge and road condition alongside payload before blaming the loader operator."
    },
    {
      "q": "Is stop drilling a permanent repair?",
      "a": "No. It removes the sharp tip and can slow growth for a while, but the crack is still there and the load has not changed. Treat it as a short holding step approved by an engineer, with a recheck date."
    },
    {
      "q": "Who sets the crack length at which the truck must stop?",
      "a": "The manufacturer or a qualified structural engineer, in writing, for each critical weld. The inspector reports position, length and, where it can be measured, depth."
    },
    {
      "q": "Should new trucks have a baseline?",
      "a": "Yes, if you can. A baseline separates fabrication marks from service cracks and gives every weld its zero point. It is also the easiest time to photograph each joint while it is clean."
    }
  ],
  "related": [
    "/guides/component-replacement-relocation-inspection-history",
    "/guides/mining-component-inspection-priorities"
  ],
  "references": [
    {
      "label": "AusIMM: Factors affecting structural fatigue damage of mine haul trucks",
      "url": "https://www.ausimm.com/publications/conference-proceedings/large-open-pit-mining-conference-newman/factors-affecting-structural-fatigue-damage-of-mine-haul-trucks/"
    },
    {
      "label": "AMPP: Oil sands haul truck frame cracking, finite element analysis",
      "url": "https://store.ampp.org/oil-sands-haul-truck-frame-cracking-finite-element-analysis-85658"
    },
    {
      "label": "University of Alberta: MSc thesis on haul truck strut, rack and pitch behaviour (2017)",
      "url": "https://era.library.ualberta.ca/files/ch415pb067/Kerr_Cayce_L_201708_MSc.pdf"
    },
    {
      "label": "30 CFR 56.14105: Procedures during repairs or maintenance",
      "url": "https://www.law.cornell.edu/cfr/text/30/56.14105"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://mining-ndt-hub.vercel.app/mining/haul-truck-frame-crack-inspection-program" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://mining-ndt-hub.vercel.app/mining/haul-truck-frame-crack-inspection-program", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
