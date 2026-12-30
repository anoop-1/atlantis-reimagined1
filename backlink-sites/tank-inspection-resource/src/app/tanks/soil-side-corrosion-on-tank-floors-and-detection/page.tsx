// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "tank-inspection-resource",
  "path": "/tanks/soil-side-corrosion-on-tank-floors-and-detection",
  "title": "Soil-Side Corrosion on Tank Floors: Causes and Detection",
  "description": "Where underside corrosion starts on a storage tank floor, how to find it with MFL and UT, and how to turn a pit depth into a next-inspection date.",
  "h1": "Soil-side corrosion on tank floors: where it starts and how to find it",
  "summary": "Soil-side corrosion attacks the underside of the floor, where nobody can see it. Find it with a full floor scan during an internal inspection, normally magnetic flux leakage with ultrasonic follow-up. Then calculate how much plate will be left at the next opening. Cathodic protection readings, leak detection and coupons help between openings, but none of them measures the plate you have.",
  "offer": "inspection",
  "handoff": "Outside help is useful when a tank is opened and the floor needs a full scan, ultrasonic sizing of each indication and a plate-by-plate map the tank inspector can calculate from.",
  "sections": [
    {
      "heading": "The answer for a tank engineer planning an opening",
      "html": "\u003cp>Treat the underside as unknown until it has been scanned. A floor can look sound from above, with its lining intact, and still have pits that have eaten most of the way up from the soil. The first visible sign is often a stain, a wet spot at the ringwall or a product loss.\u003c/p>\u003cp>Plan three pieces of work together. First, scan every accessible square metre of floor plate. Second, measure the remaining thickness at each indication with ultrasonic testing (UT). Third, work out why the attack is where it is, because the cause sets the future rate. Skip the third step and a patched floor can fail beside the patch.\u003c/p>\u003cp>This article covers carbon steel floors on sand, soil, asphalt or concrete. Product-side pitting is mentioned only where it changes the arithmetic.\u003c/p>"
    },
    {
      "heading": "Why the underside corrodes in patches",
      "html": "\u003cp>Steel resting on a perfectly uniform pad would corrode slowly and evenly. Real pads are not uniform. The floor flexes as the tank fills and empties, so some areas press hard on the sand and others lift clear of it. Air reaches the edge more easily than the centre. Moisture collects where drainage is poor. Each difference sets up a small corrosion cell, with one area of steel protecting another at its own expense.\u003c/p>\u003cp>The quality of the pad matters as much as the coating or the steel. A Savannah River National Laboratory paper on vapor corrosion inhibitors notes that sand under existing tanks often departs from the recommendations in API RP 651. The reasons are poor sand at the start and later contamination, including chloride carried in by rainwater.\u003c/p>\u003ctable>\u003ccaption>Common causes and the pattern each one leaves\u003c/caption>\u003cthead>\u003ctr>\u003cth>Cause\u003c/th>\u003cth>Where it usually shows\u003c/th>\u003cth>What to look for on the scan map\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Clay lumps, wood, stones or welding debris in the pad\u003c/td>\u003ctd>Anywhere, at the point of contact\u003c/td>\u003ctd>Single deep pits with sound plate around them\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water running under the chime (the floor edge outside the shell)\u003c/td>\u003ctd>Outer ring, often on one side\u003c/td>\u003ctd>A band of loss following the ringwall, worst at the low side\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Settlement that makes the edge or centre hold water\u003c/td>\u003ctd>Low spots and dished areas\u003c/td>\u003ctd>Clusters that match the settlement survey\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Floor lifting off the pad between fills\u003c/td>\u003ctd>Bulges and plate mid-spans\u003c/td>\u003ctd>Broad shallow loss, where protection current cannot cross the air gap\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chlorides in the sand\u003c/td>\u003ctd>Wide areas\u003c/td>\u003ctd>Many pits of similar depth across several plates\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Failed or shielded cathodic protection\u003c/td>\u003ctd>Areas far from anodes or above a liner\u003c/td>\u003ctd>New growth compared with the last map\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Three zones to separate before scanning starts",
      "html": "\u003cp>\u003cstrong>The critical zone.\u003c/strong> The 2003 text of API 653 defines this as the part of the floor or annular plate within 3 inches of the inside edge of the shell. Bending stress is highest here, so it has its own minimum thickness rule. It is also the strip a wheeled scanner reaches least well.\u003c/p>\u003cp>\u003cstrong>Under fittings.\u003c/strong> Look at sumps, roof-leg striker plates, column bases, heating-coil supports and datum plates. A pad welded on top hides the plate below. Moisture may track along any gap in the foundation around a sump. These places need hand UT, and sometimes removal of the pad.\u003c/p>\u003cp>\u003cstrong>The open floor.\u003c/strong> This is where a scanner is productive. The hazard here is not access but complacency, since a missed lane looks exactly like a clean lane unless the scan log proves otherwise.\u003c/p>"
    },
    {
      "heading": "How the scan is set up to see the far side",
      "html": "\u003cp>Magnetic flux leakage (MFL) magnetises the plate through its full thickness. Where metal is missing, part of the field leaks out and passes over a row of sensors. It responds to volume loss on either face, works through many linings and covers ground quickly. It screens. It does not give a thickness you should calculate from.\u003c/p>\u003cp>UT then measures. A technician marks each MFL indication, cleans the spot, finds the lowest reading and records it. Rounded or cone-shaped pits scatter sound away from the probe, so one quick reading over the centre can miss the deepest point. A small grid, or an encoded scan, is safer on steep pits.\u003c/p>\u003cp>Cleanliness decides the result. Scale lifts the magnets, wet sludge stops the wheels and weld spatter sends false signals. Put the surface condition in the work order as an acceptance item, and have the examiner confirm it before scanning.\u003c/p>\u003col>\u003cli>Number the plates on the floor and on the drawing, using one fixed north reference.\u003c/li>\u003cli>Check the scanner on a reference plate of the same nominal thickness, with the lining thickness simulated.\u003c/li>\u003cli>Scan in overlapping lanes and log each plate as complete, partial or not scanned, with the reason.\u003c/li>\u003cli>Mark indications on the steel at once, before the lane is lost.\u003c/li>\u003cli>Measure by UT, noting which side the loss is on.\u003c/li>\u003cli>Hand-scan the edge strip, the lap welds and every fitting the scanner could not cross.\u003c/li>\u003cli>Repeat the reference check at breaks and at the end of the shift.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "Worked example: from pit depth to next opening",
      "html": "\u003cp>API 653 compares the thickness expected at the end of the next interval with a minimum. In words, take the thinnest metal left after repairs and subtract the interval multiplied by the sum of the top-side and underside pitting rates. In the 2003 text the minimum at the next inspection is 0.10 inch where there is no means of detecting and containing a floor leak. It is 0.05 inch where there is such a means, or where a qualifying reinforced lining is fitted.\u003c/p>\u003cp>Example, with illustrative figures. The plate was 0.250 inch when new and has been in service for 20 years. The thinnest spot over an underside pit is 0.170 inch. The top-side rate is taken as 0.001 inch a year.\u003c/p>\u003ctable>\u003ccaption>Example: thickness left at the next inspection (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Case\u003c/th>\u003cth>Underside rate, in/yr\u003c/th>\u003cth>Interval, yr\u003c/th>\u003cth>Calculation\u003c/th>\u003cth>Result, in\u003c/th>\u003cth>Against 0.10 in\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Steady attack over 20 years\u003c/td>\u003ctd>0.080 ÷ 20 = 0.004\u003c/td>\u003ctd>12\u003c/td>\u003ctd>0.170 − 12 × 0.005\u003c/td>\u003ctd>0.110\u003c/td>\u003ctd>Passes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Same rate, longer interval\u003c/td>\u003ctd>0.004\u003c/td>\u003ctd>15\u003c/td>\u003ctd>0.170 − 15 × 0.005\u003c/td>\u003ctd>0.095\u003c/td>\u003ctd>Falls short\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Everything below 0.200 in repaired\u003c/td>\u003ctd>0.004\u003c/td>\u003ctd>20\u003c/td>\u003ctd>0.200 − 20 × 0.005\u003c/td>\u003ctd>0.100\u003c/td>\u003ctd>Just meets it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Attack began only 8 years ago\u003c/td>\u003ctd>0.080 ÷ 8 = 0.010\u003c/td>\u003ctd>12\u003c/td>\u003ctd>0.170 − 12 × 0.011\u003c/td>\u003ctd>0.038\u003c/td>\u003ctd>Falls well short\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last row is the one to remember. The pit is identical, but the start date has changed. If cathodic protection was lost eight years ago, or a flood wetted the pad, averaging the loss over the whole life hides a rate more than twice as high. Search the maintenance history before accepting an average.\u003c/p>"
    },
    {
      "heading": "What cathodic protection readings can and cannot tell you",
      "html": "\u003cp>Cathodic protection (CP) passes current through the pad to the steel. API RP 651 is the usual reference for tank floors. A potential reading taken outside the ringwall mostly describes the edge. The centre of a wide tank can be unprotected while the rim reads well, so permanent reference electrodes or a perforated tube under the floor give better evidence.\u003c/p>\u003cp>Three things commonly defeat CP. A void between plate and sand breaks the current path. A plastic liner installed above the anodes, as part of a new double floor, shields the steel. An empty tank also gives a different reading from a full one, because less floor touches the pad. Note the product level beside every potential reading.\u003c/p>\u003cp>Vapor corrosion inhibitors are a second option. In the laboratory work cited above, inhibitor performance held up at chloride levels around 300 parts per million and higher, and delivery through the floor worked better than delivery through the sand pad when the pad was corrosive. That is experimental evidence, not proof for a given tank, so monitor with probes or coupons.\u003c/p>"
    },
    {
      "heading": "Signs between openings, ranked by usefulness",
      "html": "\u003cul>\u003cli>\u003cstrong>Release-prevention barrier or tell-tale drains:\u003c/strong> product or water at the drain is direct evidence, although it arrives after the leak.\u003c/li>\u003cli>\u003cstrong>Trend in protection current:\u003c/strong> a rising current demand at the same potential can mean more bare steel is exposed.\u003c/li>\u003cli>\u003cstrong>Corrosion-rate probes under the floor:\u003c/strong> they show the pad is aggressive, but only at the probe.\u003c/li>\u003cli>\u003cstrong>Acoustic emission test:\u003c/strong> it can rank tanks by apparent activity so the worst is opened first. It gives no plate thickness.\u003c/li>\u003cli>\u003cstrong>Robotic in-service UT:\u003c/strong> real thickness data, limited to the lanes the vehicle can reach through sediment.\u003c/li>\u003cli>\u003cstrong>Chime condition:\u003c/strong> deep loss, packed soil or standing water at the edge says something about the outer ring only.\u003c/li>\u003c/ul>\u003cp>None of these should quietly extend an interval. They feed the decision, and the authorized tank inspector weighs them against the calculation.\u003c/p>"
    },
    {
      "heading": "Repair choices and what each leaves behind",
      "html": "\u003cp>A lap-welded patch restores thickness at one spot. It does nothing about the soil cell beneath, so check that patch edges land on sound plate and stay clear of existing seams as the standard requires. Plate replacement opens the pad. Use that chance to photograph and sample the sand. A new floor over the old one gives room for a liner, fresh sand and anodes, though it changes nozzle heights and the shell-to-floor detail, which needs engineering.\u003c/p>\u003cp>A thick reinforced lining protects the top face and can bridge small holes. Below it the underside continues to corrode at the same speed. Make sure the calculation keeps the underside rate alive after lining.\u003c/p>\u003cp>For the thin edge strip, do not apply the general floor minimum. In the 2003 edition the critical-zone value depends on the original plate thickness and on the minimum required thickness of the lowest shell course, with 0.1 inch as a floor.\u003c/p>"
    },
    {
      "heading": "The record that makes the next opening cheaper to plan",
      "html": "\u003cul>\u003cli>A floor plan with plate numbers, seams, fittings and north, reused unchanged from the last inspection.\u003c/li>\u003cli>For each indication: plate, coordinates, face, scanner response, lowest UT value, and repaired or left in place.\u003c/li>\u003cli>Areas not examined, drawn as areas and not hidden in a note.\u003c/li>\u003cli>Scanner settings, reference plate identity, lining thickness and surface condition.\u003c/li>\u003cli>Pad samples with location, chloride, pH and moisture results.\u003c/li>\u003cli>CP readings with product level, rectifier output and date.\u003c/li>\u003cli>The rate assumption used for each group of pits, and who made it.\u003c/li>\u003c/ul>\u003cp>With a matching map, the next team can lay old and new results together and measure growth at the same pit. Without one, each opening starts again from an average.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can soil-side corrosion be seen from outside the tank?",
      "a": "Only at the chime. Heavy scaling, water trapped at the ringwall or a stain in the pad are warnings, but they say little about plates further in. Finding the attack itself needs a scan from inside, or an in-service robot."
    },
    {
      "q": "Is MFL enough on its own?",
      "a": "No. It locates metal loss and gives a rough size. Remaining thickness for a calculation should come from UT at the indication, and places the scanner cannot reach need a separate method."
    },
    {
      "q": "Does a good cathodic protection reading mean the floor is sound?",
      "a": "It means the steel near the reference electrode is probably polarised today. It does not undo old pits and may not represent the centre of the tank."
    },
    {
      "q": "How often must a floor be inspected from inside?",
      "a": "The interval comes from measured rates, the floor calculation or a risk-based assessment, within the limits of the API 653 edition that applies. Local rules may be stricter, so check both before setting a date."
    },
    {
      "q": "Should every pit be repaired?",
      "a": "Not always. Pits that still leave enough metal at the end of the planned interval may stay, if the tank inspector agrees and they are mapped. Repairing a few of the deepest often buys a much longer interval."
    },
    {
      "q": "Does soil-side corrosion happen on concrete foundations?",
      "a": "Yes. Water can sit between plate and slab, and cracks or joints let more in. The pattern tends to follow drainage paths and joints instead of debris in sand."
    }
  ],
  "related": [
    "/tanks/tank-floor-mfl-vs-paut-which-fits-the-job",
    "/guides/floor-plate-repair-map-version-control"
  ],
  "references": [
    {
      "label": "OSTI: vapor corrosion inhibitors under elevated chloride conditions for aboveground storage tanks",
      "url": "https://www.osti.gov/biblio/2322415"
    },
    {
      "label": "API Standard 653, public 2003 copy incorporated by reference in US federal rules (check the current edition before use)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.653.2003.pdf"
    },
    {
      "label": "UK HSE RR481: recommended practice for MFL inspection of atmospheric storage tank floors",
      "url": "https://hse.gov.uk/Research/rrhtm/rr481.htm"
    },
    {
      "label": "OSTI: tank bottom corrosion induced by anode-generated oxygen",
      "url": "https://www.osti.gov/biblio/1784917"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://tank-inspection-resource.vercel.app/tanks/soil-side-corrosion-on-tank-floors-and-detection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://tank-inspection-resource.vercel.app/tanks/soil-side-corrosion-on-tank-floors-and-detection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
