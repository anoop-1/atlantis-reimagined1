// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "coating-inspection-guide",
  "path": "/inspections/holiday-detection-low-voltage-vs-high-voltage",
  "title": "Low- vs High-Voltage Holiday Detection: Setting the Test",
  "description": "Choose wet sponge or spark testing for a coating on steel, work out the test voltage from film thickness, and see why older formulas give lower numbers.",
  "h1": "Low-voltage or high-voltage holiday detection: choosing the test and setting the voltage",
  "summary": "Use a low-voltage wet sponge detector on films up to about 20 mils (500 µm) and a high-voltage spark tester above that. For the spark test, calculate the voltage from the measured film thickness and the standard edition named in the contract. Current and older editions give very different voltages for the same film, so record which one was used.",
  "offer": "inspection",
  "handoff": "Bring in an independent coating inspector when the applicator and the owner disagree about the voltage, or when a lining will be closed up and cannot be tested again. Send the specification, the product data sheet and the thickness readings.",
  "sections": [
    {
      "heading": "The answer for the inspector holding the detector",
      "html": "\u003cp>A holiday is a gap, pinhole, void or thin spot that lets current reach the steel. The test needs two things: a coating that insulates, and metal underneath that conducts. The detector completes a circuit through any gap and sounds an alarm.\u003c/p>\u003cp>Film thickness decides the method. ASTM D5162-24 describes Method A, a low-voltage wet sponge, and Method B, a high-voltage spark. The standard says the wet sponge is generally used on films up to 0.5 mm (20 mils) and the spark above that. A thin film can be damaged by high voltage, so a spark test on one is an exception that needs a reason.\u003c/p>\u003ctable>\u003ccaption>Which detector for which film\u003c/caption>\u003cthead>\u003ctr>\u003cth>Measured dry film\u003c/th>\u003cth>Usual choice\u003c/th>\u003cth>What to settle first\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Below 10 mils (0.25 mm)\u003c/td>\u003ctd>Wet sponge\u003c/td>\u003ctd>Whether a pinhole test is specified at all on a film this thin\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10 to 20 mils (0.25 to 0.5 mm)\u003c/td>\u003ctd>Wet sponge; spark only by agreement\u003c/td>\u003ctd>Calculated voltage, detector accuracy, and the coating manufacturer’s written approval\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Above 20 mils (0.5 mm)\u003c/td>\u003ctd>High-voltage spark\u003c/td>\u003ctd>Standard edition, voltage, cure and electrode type\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Any thickness with zinc or aluminium flake pigment\u003c/td>\u003ctd>Neither\u003c/td>\u003ctd>The film conducts, so another quality check is needed\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "What each instrument can and cannot see",
      "html": "\u003ch3>Wet sponge\u003c/h3>\u003cp>The sponge is wetted with tap water, usually with a little wetting agent if the coating supplier allows it. A common instrument supply is 67.5 volts, although other low voltages are sold. Water has to run into the pinhole and touch the steel before the alarm sounds. A detector reacts when circuit resistance falls below a set value, often quoted as 80 or 90 kilohms.\u003c/p>\u003cp>That explains the main limit. A thin spot with no opening does not carry water to the metal, so the sponge passes over it in silence. A very deep, narrow pore in a thick lining may also fail to fill.\u003c/p>\u003ch3>Spark tester\u003c/h3>\u003cp>The spark tester uses air as part of the circuit. The voltage must be high enough to jump the air gap in a void as deep as the coating. It can therefore find a pore that never gets wet. It can also break through film that is much thinner than intended, which counts as a finding, and through good film if the setting is too high, which counts as damage.\u003c/p>\u003cp>Neither instrument measures adhesion, cure, thickness or cleanliness. Passing a continuity test means only that no current path was found on the surface that was actually swept.\u003c/p>"
    },
    {
      "heading": "Why two inspectors get two different voltages",
      "html": "\u003cp>Voltage rules for spark testing have been rewritten in recent editions. ASTM G62-23, AMPP SP0188-2024, ASTM D5162-24 and ISO 29601:2026 belong to the newer group. According to a published summary by the gauge maker DeFelsko, the updated method first estimates the voltage that breaks down air across the thickness of the film, then adds a margin.\u003c/p>\u003cp>\u003cstrong>Thickness d in mils:\u003c/strong> breakdown voltage = 170 + 63d + 293√d. \u003cstrong>Thickness d in micrometres:\u003c/strong> breakdown voltage = 170 + 2.48d + 58√d. \u003cstrong>Test voltage\u003c/strong> = 1,500 + 1.5 × breakdown voltage.\u003c/p>\u003ctable>\u003ccaption>Test voltage by the updated method beside older rules (calculated here, rounded)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Film\u003c/th>\u003cth>Updated method\u003c/th>\u003cth>100 volts per mil\u003c/th>\u003cth>Older square-root formula\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>16 mils (406 µm)\u003c/td>\u003ctd>5.0 kV\u003c/td>\u003ctd>1.6 kV\u003c/td>\u003ctd>2.1 kV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>20 mils (508 µm)\u003c/td>\u003ctd>5.6 kV\u003c/td>\u003ctd>2.0 kV\u003c/td>\u003ctd>2.3 kV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>30 mils (762 µm)\u003c/td>\u003ctd>7.0 kV\u003c/td>\u003ctd>3.0 kV\u003c/td>\u003ctd>2.9 kV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>40 mils (1,016 µm)\u003c/td>\u003ctd>8.3 kV\u003c/td>\u003ctd>4.0 kV\u003c/td>\u003ctd>3.3 kV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>60 mils (1,524 µm)\u003c/td>\u003ctd>10.8 kV\u003c/td>\u003ctd>6.0 kV\u003c/td>\u003ctd>9.7 kV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>100 mils (2,540 µm)\u003c/td>\u003ctd>15.6 kV\u003c/td>\u003ctd>10.0 kV\u003c/td>\u003ctd>12.5 kV\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last column uses 525√d up to 40 mils and 1,250√d above it, a pair of formulas found in many older procedures. The biggest shortfall is on thinner films. At 20 mils the old settings may be too weak to jump the gap through a full-depth pore, so a quiet test could have missed real defects.\u003c/p>\u003cp>The contract decides which rule applies. If it invokes a dated edition, use that edition unless the parties agree in writing to change. If it only says “to the latest edition”, get the engineer to confirm which document that means before the first sweep.\u003c/p>"
    },
    {
      "heading": "Worked example: a tank lining with uneven thickness",
      "html": "\u003cp>\u003cstrong>Example.\u003c/strong> The figures are illustrative. A tank floor lining is specified at 40 mils. Thickness readings on three areas give averages of 41, 39 and 24 mils. The lowest single reading in the third area is 14 mils.\u003c/p>\u003col>\u003cli>At 40 mils the updated method gives 8.3 kV. The first two areas can be tested near that setting.\u003c/li>\u003cli>Suppose the same 8.3 kV electrode is dragged over the 14 mil spot. The stress there is 8,300 ÷ 14, or about 593 volts per mil.\u003c/li>\u003cli>Many polymer coatings have a dielectric strength above about 500 volts per mil, but that is not a margin to rely on. The thin spot could be punctured by the test itself.\u003c/li>\u003cli>The inspector stops and reports the low thickness first. It is already a nonconformance, whatever the holiday test says.\u003c/li>\u003cli>After the applicator builds the film and it cures, the area is measured again. A new voltage is calculated from the new readings.\u003c/li>\u003c/ol>\u003cp>Order matters here: thickness survey, then repair of low film, then holiday test. Testing first turns a thickness fault into a row of burn marks and an argument about who caused them.\u003c/p>"
    },
    {
      "heading": "Checks to finish before the first sweep",
      "html": "\u003cul>\u003cli>\u003cstrong>Cure.\u003c/strong> Solvent left in the film can conduct or ignite. Confirm cure by the test and time in the product data sheet.\u003c/li>\u003cli>\u003cstrong>Dry, clean surface for spark testing.\u003c/strong> Damp film and salt dust let current creep sideways to an edge and give false alarms.\u003c/li>\u003cli>\u003cstrong>Maximum voltage.\u003c/strong> Ask the coating manufacturer for a written upper limit for that product at that thickness.\u003c/li>\u003cli>\u003cstrong>Return connection.\u003c/strong> Clip to bare steel and prove the path by triggering the alarm on a known holiday or bare spot.\u003c/li>\u003cli>\u003cstrong>Electrode voltage under load.\u003c/strong> Read it with a suitable voltmeter while the electrode rests on sound film. The dial alone is not proof.\u003c/li>\u003cli>\u003cstrong>Acceptance rule.\u003c/strong> ASTM D5162-24 expects the allowable number of discontinuities to be agreed beforehand.\u003c/li>\u003c/ul>\u003cp>High voltage near solvent vapour is an ignition source. Confined spaces need gas testing, ventilation and a permit that names the spark tester as an ignition source. People with pacemakers or other implanted devices should not use or stand near the equipment unless their doctor and the site agree.\u003c/p>"
    },
    {
      "heading": "Shapes that defeat a flat electrode",
      "html": "\u003cp>Most missed holidays are not in the middle of a plate. They sit where film pulls thin and where the brush skips.\u003c/p>\u003ctable>\u003ccaption>Where to slow down\u003c/caption>\u003cthead>\u003ctr>\u003cth>Feature\u003c/th>\u003cth>Problem\u003c/th>\u003cth>What helps\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Sharp edges and cut-outs\u003c/td>\u003ctd>Wet film draws back and leaves a thin line\u003c/td>\u003ctd>Pass the electrode along the edge, then across it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld toes and spatter\u003c/td>\u003ctd>A stiff rubber blade bridges the hollow\u003c/td>\u003ctd>Use a wire brush electrode with short strokes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inside corners and nozzles\u003c/td>\u003ctd>The tool cannot reach the root\u003c/td>\u003ctd>Choose a shaped or smaller electrode\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipe with a rolling spring\u003c/td>\u003ctd>The coil lifts off at bends and coating steps\u003c/td>\u003ctd>Pick the spring for the coated diameter and watch that it stays in contact\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Return to the 14 mil spot as an example. Air at that gap breaks down at roughly 2,150 volts under the current formula, and the matching test setting is about 4,700 volts. If the brush rides one millimetre clear of the steel, the extra air alone is nearly 40 mils, and that setting may no longer find a bare pinhole. Contact matters as much as the dial.\u003c/p>\u003cp>Damp film and salt dust can carry current across the surface and set off false alarms. Dry and wipe the area, then repeat the pass before marking a defect.\u003c/p>"
    },
    {
      "heading": "Moving the electrode so the test means something",
      "html": "\u003cp>Speed is the easiest thing to get wrong late in a shift. Industry guidance commonly gives about one foot per second (0.3 m/s) as the upper speed for a wet sponge wand. Two passes over each area help the water find its way in. Wring the sponge so water does not run ahead; a wet trail can signal a holiday several inches away from where it really is.\u003c/p>\u003cp>With the spark tester, keep the electrode moving and in contact. An electrode left still can burn the film. A brush suits flat plate, a rolling spring suits pipe, and a conductive rubber blade suits smooth lining. Weld caps, bolt heads and inside corners need a small brush, because a wide one bridges over them.\u003c/p>\u003cp>Mark each alarm as it happens with chalk or a marker that the repair coat can cover. Do not wait until the end of the pass. Recheck the instrument at the start and end of each work period and whenever the electrode, cable or area changes.\u003c/p>"
    },
    {
      "heading": "Dealing with an alarm",
      "html": "\u003ctable>\u003ccaption>From alarm to closed repair\u003c/caption>\u003cthead>\u003ctr>\u003cth>Observation\u003c/th>\u003cth>Likely meaning\u003c/th>\u003cth>Next step\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Single sharp spark, repeatable at one point\u003c/td>\u003ctd>Pinhole or void\u003c/td>\u003ctd>Mark, photograph with scale, repair to the approved procedure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Line of alarms along a weld toe\u003c/td>\u003ctd>Film pulled away from the edge\u003c/td>\u003ctd>Check thickness along the weld; review stripe coating\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alarm across a wide patch with no visible spark\u003c/td>\u003ctd>Moisture, salt or uncured film\u003c/td>\u003ctd>Clean, dry, confirm cure and retest\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alarms rise as the area gets thinner\u003c/td>\u003ctd>Voltage set for thicker film\u003c/td>\u003ctd>Stop, map thickness, recalculate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>No alarm anywhere, including on bare metal\u003c/td>\u003ctd>Broken return path or flat battery\u003c/td>\u003ctd>Void the results since the last good check\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>After repair, let the patch cure and test the patch and its overlap. Avoid spark testing the whole surface again just because a few spots were mended. Repeated high-voltage exposure is hard on the film and adds nothing. Coatings already in immersion service may hold water, so ask the supplier before any spark test on old lining.\u003c/p>"
    },
    {
      "heading": "What to write in the test record",
      "html": "\u003cp>Another inspector should be able to repeat the test from the record alone. Include:\u003c/p>\u003cul>\u003cli>structure, area boundaries and a sketch with holidays numbered\u003c/li>\u003cli>coating product, coats, cure check and date of last coat\u003c/li>\u003cli>thickness readings used for the calculation, with the lowest reading shown\u003c/li>\u003cli>standard and edition, formula, calculated voltage and measured electrode voltage\u003c/li>\u003cli>detector and electrode type, serial numbers and calibration status\u003c/li>\u003cli>proof checks on a known holiday, with times\u003c/li>\u003cli>number of holidays found, repaired and retested, and any area not reached\u003c/li>\u003c/ul>\u003cp>Give the untested areas their own line. A nozzle neck behind scaffolding that nobody reached is useful information; a tidy form that hides it is not. The \u003ca href=\"/guides/coating-inspection-report-scope\">report scope guide\u003c/a> shows where these items sit in a full coating report, and \u003ca href=\"/inspections/coating-failure-modes-osmotic-blistering-cathodic-disbondment\">the blistering and disbondment article\u003c/a> explains what missed holidays can lead to in service.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can a holiday test be done on inorganic zinc or aluminium-flake coatings?",
      "a": "Not usefully. The pigment conducts, so the detector can signal across sound film. Check thickness, appearance and adhesion instead, and test after the insulating topcoats only if the manufacturer supports it."
    },
    {
      "q": "Is a higher voltage always safer because it finds more?",
      "a": "No. Too high a setting can puncture sound film and create the defect it was meant to find. Calculate from measured thickness and stay below the manufacturer’s limit."
    },
    {
      "q": "Should each coat be tested?",
      "a": "The specification decides. Many call for one test after the final coat. Testing earlier can leave wetting agent on the surface, so intermediate tests need the coating supplier’s agreement and a rinse."
    },
    {
      "q": "Does concrete need a different method?",
      "a": "Yes. Concrete is a poor and variable conductor, and ASTM D5162 points to ASTM D4787 for linings on concrete. Check the moisture and the return connection with extra care."
    },
    {
      "q": "How many holidays are acceptable?",
      "a": "There is no universal number. Immersion linings often allow none after repair, while other work may set a count per area. The figure should be in the contract before testing begins."
    },
    {
      "q": "What if the specification only says 100 volts per mil?",
      "a": "Follow it as the contract requirement, but raise a query. Current methods give higher voltages at every thickness in the table above, and the gap matters most on films under about 50 mils, so the engineer may want to revise the instruction."
    }
  ],
  "related": [
    "/inspections/coating-failure-modes-osmotic-blistering-cathodic-disbondment",
    "/guides/coating-hold-point-evidence-and-open-observations",
    "/tools/coating-inspection-report-scope"
  ],
  "references": [
    {
      "label": "ASTM D5162-24, discontinuity testing of nonconductive coatings on metal",
      "url": "https://store.astm.org/d5162-24.html"
    },
    {
      "label": "DeFelsko: selecting the voltage for high-voltage holiday detection",
      "url": "https://www.defelsko.com/resources/how-to-select-the-correct-voltage-for-high-voltage-holiday-detection"
    },
    {
      "label": "KTA-Tator: holiday detection practice notes",
      "url": "https://kta.com/?p=4106"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://coating-inspection-guide.vercel.app/inspections/holiday-detection-low-voltage-vs-high-voltage" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://coating-inspection-guide.vercel.app/inspections/holiday-detection-low-voltage-vs-high-voltage", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
