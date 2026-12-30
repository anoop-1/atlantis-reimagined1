// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "power-generation-ndt",
  "path": "/plant/boiler-tube-inspection-program-for-fossil-plants",
  "title": "Boiler Tube Inspection Program for a Fossil Plant Outage",
  "description": "Plan boiler tube inspection zone by zone: which damage to expect, where to take thickness readings, what they miss, and how to use the results.",
  "h1": "How to build a boiler tube inspection program around the way tubes fail",
  "summary": "Build the program from damage mechanisms, not from a fixed grid. Split the boiler into zones, name the damage each zone can suffer, choose a technique that can see it, and compare every thickness reading with the last one. Thickness readings find erosion and fireside wastage. They do not find corrosion fatigue, hydrogen damage or creep, which need their own checks.",
  "offer": "inspection",
  "handoff": "Outside help is worth arranging when the outage needs more thickness readings than plant staff can take before scaffolds come down, or when attachment welds and steamside oxide need technicians with those procedures. Bring the zone list, tube drawings and the last set of readings.",
  "sections": [
    {
      "heading": "Start with the zone list, then decide the readings",
      "html": "\u003cp>This page is for the boiler engineer who has to hand an inspection scope to the outage planner. The useful starting document is a one-page zone list. Each line names a part of the boiler, the damage expected there, the check that finds it and the person who will act on the result.\u003c/p>\u003cp>A flat grid of thickness readings over every wall looks thorough, but it spends most of the outage measuring sound tube. It also gives false comfort, because several of the damage types that cause leaks leave the wall at full thickness until late in life.\u003c/p>\u003cp>An Electric Power Research Institute (EPRI) program run at 16 utilities found that most serious availability losses came from repeat failures, not random ones. The causes it named included weak failure analysis, poor choice of corrective action and no system for reporting and tracking failures. So the first input to the scope is your own leak history: tube, elevation, mechanism and what was done about it.\u003c/p>\u003ctable>\u003ccaption>Zone list for a drum boiler outage scope\u003c/caption>\u003cthead>\u003ctr>\u003cth>Zone\u003c/th>\u003cth>Damage to expect\u003c/th>\u003cth>First check\u003c/th>\u003cth>What that check misses\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Waterwalls near burners\u003c/td>\u003ctd>Fireside wastage, fire cracking\u003c/td>\u003ctd>Visual after cleaning, then ultrasonic thickness on the fire side\u003c/td>\u003ctd>Tight circumferential cracks in the crown\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Waterwalls at sootblowers\u003c/td>\u003ctd>Steam erosion in a ring around the wall box\u003c/td>\u003ctd>Thickness close to the blower opening\u003c/td>\u003ctd>Loss on tubes outside the ring if the blower is misaligned\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Buckstay, windbox and seal attachments\u003c/td>\u003ctd>Corrosion fatigue from the water side\u003c/td>\u003ctd>Shear wave ultrasonics or a tube sample\u003c/td>\u003ctd>Thickness readings show full wall until the crack is deep\u003c/td>\u003c/tr>\u003ctr>\u003ctd>High heat flux waterwall with deposits\u003c/td>\u003ctd>Under-deposit corrosion, hydrogen damage\u003c/td>\u003ctd>Internal borescope, tube sample, specialist ultrasonics\u003c/td>\u003ctd>Outside visual shows nothing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Superheater and reheater outlet legs\u003c/td>\u003ctd>Long-term overheating (creep), fireside corrosion\u003c/td>\u003ctd>Wall thickness plus steamside oxide thickness\u003c/td>\u003ctd>Hot tubes between the ones measured\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Economizer and primary superheater banks\u003c/td>\u003ctd>Fly ash erosion at gaps, bends and baffles\u003c/td>\u003ctd>Visual with a side light, touch, thickness on polished spots\u003c/td>\u003ctd>Inner rows that cannot be reached\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dissimilar metal welds\u003c/td>\u003ctd>Cracking along the ferritic side of the weld\u003c/td>\u003ctd>Visual, surface test, specialist ultrasonics\u003c/td>\u003ctd>Early damage below the surface\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "How the tube is loaded and why damage shows up on one side",
      "html": "\u003cp>A boiler tube is a small pressure vessel heated from one side. The fire side runs hotter than the casing side, so metal loss, overheating and deposits collect on the fire-side crown. A reading taken on the membrane side or the back of the tube can be perfectly good while the crown is thin.\u003c/p>\u003cp>Waterwall tubes are welded to each other through membrane bars and to the outside world through buckstay clips, scallop bars and seal boxes. Those attachments stop the tube from moving freely as the unit starts and stops. An EPRI survey of ten subcritical drum boilers reported that corrosion fatigue starts on the inner, water-touched surface where the fatigue stress is high, usually at attachments. The crack grows outward, so the outside surface looks sound.\u003c/p>\u003cp>Superheater and reheater tubes carry steam, which cools metal less well than boiling water. As the unit runs, oxide grows on the bore and slows heat transfer, and the tube metal gets hotter. The same oxide layer is useful evidence, because its thickness records the temperature the tube has lived at.\u003c/p>"
    },
    {
      "heading": "Set up the thickness survey so it can be repeated",
      "html": "\u003cp>Ultrasonic thickness testing (UT) times a sound pulse through the wall and back. The physics is simple. The program fails on location control: if this year’s reading is 50 mm away from the last one, the difference between them says little about wastage.\u003c/p>\u003col>\u003cli>Fix a numbering rule for tubes and elevations, written on the drawing and on the wall. State which side is tube 1.\u003c/li>\u003cli>Clean to bare, sound metal. Loose scale and slag give no reading or a wrong one. Do not grind away wall to get a signal.\u003c/li>\u003cli>Take three positions on a waterwall tube: crown, and about 45 degrees to each side. Report the lowest, and record all three.\u003c/li>\u003cli>Use a transducer small enough for the tube curvature, and check the gauge on a block of similar steel and thickness before, during and after the shift.\u003c/li>\u003cli>Repeat any reading that is lower than expected or higher than last time. A wall does not grow, so a gain means a location, scale or gauge error.\u003c/li>\u003cli>Mark the spots that need repair on the tube and photograph them with the number in view.\u003c/li>\u003c/ol>\u003cp>EPRI guidance on overlay repairs describes screening every fifth or tenth tube and measuring more fully where thin areas appear. That two-step pattern works well for waterwalls that have no known problem. Where last outage already found wastage, skip the screen and measure every tube in the patch.\u003c/p>\u003ctable>\u003ccaption>Example: reading count for one furnace wall (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Part of the wall\u003c/th>\u003cth>Tubes\u003c/th>\u003cth>Elevations\u003c/th>\u003cth>Positions\u003c/th>\u003cth>Readings\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Screen: every fifth tube of 200\u003c/td>\u003ctd>40\u003c/td>\u003ctd>10\u003c/td>\u003ctd>1\u003c/td>\u003ctd>400\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Burner belt: every tube in the known patch\u003c/td>\u003ctd>60\u003c/td>\u003ctd>6\u003c/td>\u003ctd>3\u003c/td>\u003ctd>1,080\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Total\u003c/td>\u003ctd>\u003c/td>\u003ctd>\u003c/td>\u003ctd>\u003c/td>\u003ctd>1,480\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>If one team records 150 readings an hour in this example, the wall takes about ten hours of measuring, before cleaning, access moves and repeats. Put that number beside the scaffold dates early. The \u003ca href=\"/tools/outage-inspection-priority-work-pack\">outage inspection priority work pack\u003c/a> helps when the total is larger than the window.\u003c/p>"
    },
    {
      "heading": "Checks for damage that keeps full wall thickness",
      "html": "\u003ch3>Corrosion fatigue at attachments\u003c/h3>\u003cp>Choose locations by restraint and history: buckstay corners, windbox attachments, lower furnace seals and places with a past leak. Shear wave ultrasonics from the casing side or beside the attachment can detect cracks on the inner surface, but the technician needs a sample tube with a known notch to set the search. A tube cut from the worst location is still the clearest answer, because it shows crack depth and spacing directly.\u003c/p>\u003ch3>Hydrogen damage\u003c/h3>\u003cp>Hydrogen damage forms under heavy deposits on the water side. The steel loses strength while the wall may still measure thick, and EPRI warns that an ordinary thickness test cannot detect it. Specialist methods compare sound speed or scattering with good tube. If one tube in a panel fails this way, treat its neighbours in the same heat zone as suspect until they are checked.\u003c/p>\u003ch3>Overheated superheater and reheater tubes\u003c/h3>\u003cp>EPRI’s staged method for these tubes screens with two ultrasonic measurements: the thickest steamside oxide and the thinnest wall. The two numbers feed a life calculation. Where the calculation gives a short answer, sacrificial tube samples and laboratory rupture tests confirm it.\u003c/p>\u003cp>Oxide needs a high frequency. One patented method uses a 50 MHz contact transducer and reports measuring scale as thin as 5 mils, about 0.13 mm. A standard thickness gauge cannot do this. It also needs a clean, smooth outer surface, so allow preparation time.\u003c/p>"
    },
    {
      "heading": "Turn two readings into a decision, with the error included",
      "html": "\u003cp>The next calculation is the heart of the program. It is worth doing by hand for a few tubes before trusting a spreadsheet, because it shows how sensitive the answer is to small measuring errors.\u003c/p>\u003ctable>\u003ccaption>Example: one waterwall tube, illustrative figures only\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Loss between outages\u003c/td>\u003ctd>5.6 mm minus 5.0 mm\u003c/td>\u003ctd>0.6 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rate over 24,000 operating hours\u003c/td>\u003ctd>0.6 ÷ 24\u003c/td>\u003ctd>0.025 mm per 1,000 h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Expected loss to the next outage, 16,000 h\u003c/td>\u003ctd>0.025 × 16\u003c/td>\u003ctd>0.4 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Expected wall at the next outage\u003c/td>\u003ctd>5.0 minus 0.4\u003c/td>\u003ctd>4.6 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Owner’s action thickness for this tube\u003c/td>\u003ctd>Given by the engineer\u003c/td>\u003ctd>4.4 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Margin on the plain numbers\u003c/td>\u003ctd>4.6 minus 4.4\u003c/td>\u003ctd>0.2 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Now allow for 0.15 mm of error in each reading. In the bad direction, the old wall was 5.75 mm and today’s is 4.85 mm. The loss is 0.9 mm in 24,000 hours, or 0.0375 mm per 1,000 hours. Over the next 16,000 hours that is 0.6 mm, leaving 4.25 mm. The same tube is now below the action thickness.\u003c/p>\u003cp>So the honest result is “repeat the reading, then plan to repair”, not “0.2 mm to spare”. A tube that passes on both calculations can wait. A tube that fails on both goes on the replacement list today.\u003c/p>\u003cp>The rate is only as good as the past. A change of coal, burner settings or sootblower pressure can alter it, so note such changes beside the numbers.\u003c/p>"
    },
    {
      "heading": "Where the minimum wall figure comes from",
      "html": "\u003cp>The inspector does not choose the rejection thickness. It comes from the construction code calculation for that tube’s diameter, material, pressure and metal temperature, adjusted by the owner’s engineer and any rule of the jurisdiction or insurer.\u003c/p>\u003cp>Rules of thumb do circulate. An EPRI report on weld overlays quotes one boiler manufacturer as recommending repair or replacement below 85 percent of minimum wall in supercritical waterwalls and below 70 percent in subcritical ones. Those are one maker’s figures for one tube type. They are not a general acceptance rule, and they should not be copied into your procedure without your own engineer’s agreement.\u003c/p>\u003cp>Ask for the action thickness by zone and tube specification in writing before the outage. Two numbers help: a flag thickness that triggers closer readings, and a lower one that triggers repair. Without them, technicians will be asked to judge at two in the morning, with the furnace scaffold booked to move.\u003c/p>"
    },
    {
      "heading": "What to do with a bad tube",
      "html": "\u003cul>\u003cli>\u003cstrong>Confirm it.\u003c/strong> A second technician repeats the reading, cleans again and checks the neighbours.\u003c/li>\u003cli>\u003cstrong>Find the edge.\u003c/strong> Measure up, down and sideways until the wall is back to normal. The repair length comes from the edge of the damage, not from the thinnest point.\u003c/li>\u003cli>\u003cstrong>Name the mechanism.\u003c/strong> A thin tube beside a sootblower and a thin tube at a burner need different fixes. If the cause is unclear, cut a sample and mark flow direction and fire side before it leaves the furnace.\u003c/li>\u003cli>\u003cstrong>Choose the repair.\u003c/strong> The same EPRI report treats pad welding as a temporary measure and says it should not be used for damage that starts inside the tube. Replacing a length of tube is the lasting repair.\u003c/li>\u003cli>\u003cstrong>Test the new welds.\u003c/strong> The repair procedure and the applicable code set the method and extent.\u003c/li>\u003cli>\u003cstrong>Fix the cause.\u003c/strong> Move the shield, reset the blower or correct the chemistry, or the same number will be on next outage’s list.\u003c/li>\u003c/ul>\u003cp>Cracks at attachments, creep damage or a tube that has lost strength are engineering questions, not repair-shop ones. The owner’s engineer decides whether the unit can run with them.\u003c/p>"
    },
    {
      "heading": "The record that makes the next outage cheaper",
      "html": "\u003cp>A useful tube record answers one question without a phone call: is this the same place as last time? Keep the raw readings, not only the lowest value on each wall.\u003c/p>\u003cul>\u003cli>Unit, zone, tube number, elevation and position around the tube.\u003c/li>\u003cli>Reading, date, operating hours and starts since the last outage.\u003c/li>\u003cli>Gauge, transducer, calibration block and check times.\u003c/li>\u003cli>Technician’s name and certification level.\u003c/li>\u003cli>Surface condition, plus any place that could not be reached and why.\u003c/li>\u003cli>Action taken: accepted, re-read, repaired or replaced, with the new tube’s material and thickness.\u003c/li>\u003c/ul>\u003cp>A tube that has been replaced must have its history reset, or the software will report negative wastage. Trend software only repeats the thicknesses, hours and limits typed into it. It cannot tell that the wrong tube was measured. For the shift-by-shift side of the paperwork, see the \u003ca href=\"/guides/rolling-report-handover-outage-dossier\">rolling report and handover guide\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Limits to state in the scope",
      "html": "\u003cp>Write down what the program will not find. Thickness spots cover a tiny share of the surface, so a narrow groove between two spots can be missed. Inner rows of a tight bank may be out of reach. Shear wave results depend on the angle of the crack and on the skill of the operator.\u003c/p>\u003cp>Gas-touched tubes in a combined-cycle unit behave differently because most of them are finned and packed tightly. They are covered separately in the page on \u003ca href=\"/plant/hrsg-tube-inspection-for-combined-cycle-plants\">HRSG tube inspection\u003c/a>. Condenser tubing, which is thin and often nonmagnetic, suits \u003ca href=\"/components\">eddy current testing from the bore\u003c/a> instead.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How often should boiler tubes be inspected?",
      "a": "There is no single interval that fits every boiler. Most plants tie it to planned outages and set the scope by leak history, measured wastage rates, fuel changes and the rules of the jurisdiction or insurer."
    },
    {
      "q": "Can one thickness survey cover the whole boiler?",
      "a": "No. It covers erosion and wastage at the spots measured. Corrosion fatigue, hydrogen damage and creep need other techniques or a tube sample."
    },
    {
      "q": "Why is a new reading sometimes thicker than the old one?",
      "a": "The spot has moved, scale has been included in the reading, the gauge was set up differently or the tube has been replaced. Clean the spot, check the gauge and repeat before using either number."
    },
    {
      "q": "When is a tube sample worth cutting?",
      "a": "Cut one when the mechanism is unclear, when deposits need weighing, when a life calculation gives a short answer, or when an inner-surface crack signal has to be confirmed. Mark the fire side and the top end first."
    },
    {
      "q": "Who decides whether a thin tube stays in service?",
      "a": "The owner’s engineer, working from the code calculation and any jurisdiction or insurer rules. The technician reports the thickness, its location and how sure the reading is."
    },
    {
      "q": "Do superheater tubes need more than wall thickness?",
      "a": "Yes. Steamside oxide thickness shows how hot the tube has run. Wall and oxide together give the engineer a much better basis for a life estimate than either alone."
    }
  ],
  "related": [
    "/plant/hrsg-tube-inspection-for-combined-cycle-plants",
    "/plant/steam-piping-creep-damage-monitoring-program",
    "/guides/outage-inspection-priority-work-pack"
  ],
  "references": [
    {
      "label": "OSTI: Boiler tube failure reduction program (EPRI GS-7454)",
      "url": "https://www.osti.gov/biblio/5289829"
    },
    {
      "label": "OSTI: Life assessment of superheater/reheater tubes in fossil boilers",
      "url": "https://www.osti.gov/biblio/79834"
    },
    {
      "label": "OSTI: Corrosion fatigue of water-touched boiler tubes, survey volume",
      "url": "https://www.osti.gov/biblio/10154568"
    },
    {
      "label": "EPRI 1009755: Application and Repair of Overlay Welds",
      "url": "https://restservice.epri.com/publicdownload/000000000001009755/0/Product"
    },
    {
      "label": "US patent 4669310: ultrasonic measurement of internal oxide scale",
      "url": "https://patents.google.com/patent/US4669310"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://power-generation-ndt.vercel.app/plant/boiler-tube-inspection-program-for-fossil-plants" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://power-generation-ndt.vercel.app/plant/boiler-tube-inspection-program-for-fossil-plants", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
