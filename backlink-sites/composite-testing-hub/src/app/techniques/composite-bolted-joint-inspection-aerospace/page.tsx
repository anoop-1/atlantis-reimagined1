// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "composite-testing-hub",
  "path": "/techniques/composite-bolted-joint-inspection-aerospace",
  "title": "Composite Bolted Joint Inspection for Aerospace Parts",
  "description": "Inspecting bolted joints in aerospace composites: hole damage, what a washer hides, method choice, in-service checks, records and disposition.",
  "h1": "Inspecting bolted joints in aerospace composite structure",
  "summary": "Inspect a composite bolted joint while the hole is open, because the fastener hides most of the damage afterwards. Check diameter, countersink, exit-side breakout and delamination around the hole before installation. In service, look for movement, pull-through and corrosion, then use ultrasound around the head and remove the fastener if damage under it matters to the decision.",
  "offer": "training",
  "handoff": "Extra support makes sense when inspectors trained on metal joints are moving to carbon structure, or when a drilling process needs its inspection steps and acceptance records written down.",
  "sections": [
    {
      "heading": "Inspect the hole before the bolt goes in",
      "html": "\u003cp>A quality engineer on an assembly line has a narrow window. Once the fastener is seated, the head, collar and any washer cover the exact ring of laminate where drilling damage lives. Every later method is a compromise around that cover.\u003c/p>\u003cp>So put the effort at the open hole. Look at both faces, measure the bore, and scan the ring around it on a sampling plan agreed with engineering. In service, accept that inspection from outside is a screening step and that removing a fastener may be the only way to answer a close question.\u003c/p>"
    },
    {
      "heading": "Why carbon laminate is less forgiving than aluminium at a hole",
      "html": "\u003cp>Metal yields at the edge of a loaded hole and spreads the load to its neighbours. Carbon fibre in epoxy has almost no yield. Load sharing between fasteners depends on hole size, fit and clamp-up, and one tight fastener can take more than its share.\u003c/p>\u003cul>\u003cli>\u003cstrong>Bearing failure\u003c/strong> crushes the laminate on the loaded side of the hole. It is gradual and gives warning.\u003c/li>\u003cli>\u003cstrong>Net-tension failure\u003c/strong> breaks the strip between holes. It is sudden.\u003c/li>\u003cli>\u003cstrong>Shear-out\u003c/strong> pushes a plug towards the edge when edge distance is short.\u003c/li>\u003cli>\u003cstrong>Pull-through\u003c/strong> draws a countersunk head into a thin skin.\u003c/li>\u003cli>\u003cstrong>Galvanic corrosion\u003c/strong> attacks aluminium parts and unsuitable fasteners that touch carbon in the presence of moisture.\u003c/li>\u003c/ul>\u003cp>Designers aim for the gradual bearing mode. A short edge distance, a wrong hole position or a delamination between holes can move the joint towards a sudden one, which is why inspection covers geometry as well as damage. FAA advisory circular AC 20-107B asks for fastener qualification that deals with both galvanic corrosion and damage during installation.\u003c/p>"
    },
    {
      "heading": "Damage that drilling and installation leave behind",
      "html": "\u003ctable>\u003ccaption>Where to look and what causes it\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Location\u003c/th>\u003cth>Usual cause\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Exit-side breakout and lifted plies\u003c/td>\u003ctd>Last plies the drill leaves\u003c/td>\u003ctd>No backing plate, high thrust, worn drill\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Entry-side peel\u003c/td>\u003ctd>First plies\u003c/td>\u003ctd>Spiral pull from the drill flutes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Delamination ring\u003c/td>\u003ctd>Between plies around the bore\u003c/td>\u003ctd>Thrust or heat\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fibre pull-out, rough bore\u003c/td>\u003ctd>Wall, at plies cut against the lay\u003c/td>\u003ctd>Dull edge, wrong speed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Burnt resin\u003c/td>\u003ctd>Wall, shiny or dark\u003c/td>\u003ctd>Heat from a slow feed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scored bore in mixed stacks\u003c/td>\u003ctd>Carbon next to titanium or aluminium\u003c/td>\u003ctd>Metal chips dragged through\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tilted or over-deep countersink\u003c/td>\u003ctd>Head seat\u003c/td>\u003ctd>Poor alignment, wrong stop setting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crushed laminate under the head\u003c/td>\u003ctd>Contact ring\u003c/td>\u003ctd>Over-torque or missing washer\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>How much does poor quality cost in strength? NASA tested carbon laminates with deliberately good and bad holes in static bearing. The average ultimate load was about 4,886 lb for the good holes and 4,674 lb for the bad ones, a difference of 4.3 percent. The first load drop came at 3,814 lb and 3,313 lb, which is 13 percent lower for the bad holes but within the scatter of the data.\u003c/p>\u003cp>That is useful perspective and easy to misuse. It was static bearing on one set of laminates. It says nothing about fatigue, compression after moisture, or thin countersunk skins, so it is not permission to relax a drawing limit.\u003c/p>"
    },
    {
      "heading": "Measuring an open hole",
      "html": "\u003col>\u003cli>Clean out dust with vacuum, not solvent, unless the process specification allows it.\u003c/li>\u003cli>Measure the diameter in two directions at right angles, near each face and at mid-depth. A laminate bore can be oval or waisted.\u003c/li>\u003cli>Check that the hole is square to the surface and that the countersink sits on the same axis.\u003c/li>\u003cli>Look at the bore with a borescope under low-angle light. Note any ply that is lifted, dark or torn.\u003c/li>\u003cli>Examine both faces with magnification. Photograph the exit face with a scale.\u003c/li>\u003cli>Scan the surrounding ring by ultrasound if the plan calls for it, with the bore plugged so that couplant cannot soak into cut fibre ends.\u003c/li>\u003c/ol>\u003ctable>\u003ccaption>Example: judging a hole and its neighbours. Dimensions are illustrative; limits come from the drawing.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Hole diameter\u003c/td>\u003ctd>Measured\u003c/td>\u003ctd>6.35 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Edge distance ratio, centre 19.05 mm from the edge\u003c/td>\u003ctd>19.05 ÷ 6.35\u003c/td>\u003ctd>3.0 diameters\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Delamination ring, overall diameter\u003c/td>\u003ctd>Measured by C-scan\u003c/td>\u003ctd>9.5 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How far it reaches past the bore\u003c/td>\u003ctd>(9.5 − 6.35) ÷ 2\u003c/td>\u003ctd>1.6 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Strip between holes at 25.4 mm pitch\u003c/td>\u003ctd>25.4 − 6.35\u003c/td>\u003ctd>19.05 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Undamaged strip with rings on both holes\u003c/td>\u003ctd>19.05 − (2 × 1.575)\u003c/td>\u003ctd>15.9 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last line is what the stress engineer wants. Two small rings that face each other matter more than one larger ring on the free side.\u003c/p>"
    },
    {
      "heading": "What the washer hides: a geometry check",
      "html": "\u003cp>Before promising to inspect a joint with the bolt fitted, draw it to scale. The example takes the same hole with a 12 mm washer and a 6 mm contact probe.\u003c/p>\u003ctable>\u003ccaption>Example: probe reach beside a fitted fastener. Figures are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Distance from the fastener axis\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Outer edge of the washer\u003c/td>\u003ctd>12 ÷ 2\u003c/td>\u003ctd>6.0 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Nearest probe centre\u003c/td>\u003ctd>6.0 + (6 ÷ 2)\u003c/td>\u003ctd>9.0 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Outer edge of the delamination\u003c/td>\u003ctd>9.5 ÷ 2\u003c/td>\u003ctd>4.75 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hidden margin\u003c/td>\u003ctd>6.0 − 4.75\u003c/td>\u003ctd>1.25 mm inside the washer edge\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The whole delamination lies beneath the washer. A straight-beam scan from that side will be clean, and the clean result means nothing about this ring. The damage would have to grow beyond a 12 mm circle before the scan could respond.\u003c/p>\u003cp>On a flush countersunk joint, the head can be crossed by the probe, but sound reflects from the metal seat, not from the plies beneath. Access from the opposite face may help if a small collar is fitted there.\u003c/p>"
    },
    {
      "heading": "Methods compared for fitted and open joints",
      "html": "\u003ctable>\u003ccaption>Method choice for composite fastener holes\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Open hole\u003c/th>\u003cth>Fastener fitted\u003c/th>\u003cth>Main limit\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Close visual and borescope\u003c/td>\u003ctd>Strong for bore and breakout\u003c/td>\u003ctd>Finds pull-through, fretting, corrosion products\u003c/td>\u003ctd>Cannot see between plies\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pulse-echo or phased array ultrasound\u003c/td>\u003ctd>Maps the delamination ring\u003c/td>\u003ctd>Only beyond the head or washer\u003c/td>\u003ctd>Edge echo from the bore masks the last millimetre or so\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flash thermography\u003c/td>\u003ctd>Quick view of shallow damage round many holes\u003c/td>\u003ctd>Metal draws heat away and confuses the image\u003c/td>\u003ctd>Shallow depth\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Low-energy radiography with an opaque liquid\u003c/td>\u003ctd>Shows edge-connected cracks and delamination\u003c/td>\u003ctd>Possible without removal\u003c/td>\u003ctd>Liquid contaminates the laminate; radiation control\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Eddy current\u003c/td>\u003ctd>Limited on carbon\u003c/td>\u003ctd>Can find broken fibres in hidden carbon parts\u003c/td>\u003ctd>Set-up on matching lay-up; does not see delamination well\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrant\u003c/td>\u003ctd>Sharp on edge damage\u003c/td>\u003ctd>Not suitable\u003c/td>\u003ctd>Residue harms later bonding\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The older Boeing trials for NASA are a helpful check on expectations. Close visual inspection found hole damage while only severe cases were seen from a distance. Penetrant separated light from severe damage and found edge delaminations that the eye missed. X-ray with a liquid contrast agent did the same with fasteners in place. Eddy current found fractures running from hole to hole beneath the skin of an elevator, but an attempt to inspect the bore wall with it failed.\u003c/p>\u003cp>Penetrant and opaque liquids are destructive in one sense: they stay in the laminate. Use them on scrap, on test pieces, or where the hole will be cut out, and only when the engineering authority agrees.\u003c/p>"
    },
    {
      "heading": "In-service checks: reading the outside of a joint",
      "html": "\u003cp>Most airframe joints are inspected in place for their whole life. A slow, close look with good light gives a lot of information if the inspector knows the signs.\u003c/p>\u003cul>\u003cli>\u003cstrong>Dark streaks or fine powder trailing from a head\u003c/strong> point to movement.\u003c/li>\u003cli>\u003cstrong>White or grey salts\u003c/strong> around aluminium parts suggest galvanic attack. Check the sealant and the isolation ply.\u003c/li>\u003cli>\u003cstrong>A head that sits lower than its neighbours\u003c/strong> may be pulling through. Lay a straight edge across the row.\u003c/li>\u003cli>\u003cstrong>Cracked paint in a ring\u003c/strong> means the laminate beneath has flexed.\u003c/li>\u003cli>\u003cstrong>Bulging or a soft edge between fasteners\u003c/strong> suggests delamination running along the row.\u003c/li>\u003cli>\u003cstrong>A missing or turned fastener\u003c/strong> calls for a check on those either side, which have been carrying its load.\u003c/li>\u003c/ul>\u003cp>Then scan the land between fasteners, along the row and out to the edge. That is where growing damage first becomes visible to ultrasound. Do not retighten a loose fastener before recording it, because the evidence goes with the first turn of the wrench.\u003c/p>\u003cp>Where the row fastens a bonded stiffener or a sandwich closeout, the bond needs its own check. The page on \u003ca href=\"/techniques/sandwich-panel-honeycomb-core-defects-and-detection\">honeycomb panel defects\u003c/a> covers potted inserts and edge moisture.\u003c/p>"
    },
    {
      "heading": "Sorting findings into the right hands",
      "html": "\u003cp>AC 20-107B groups composite damage into five categories by how it is found and how strong the structure must remain. It gives inspectors and engineers a shared vocabulary.\u003c/p>\u003ctable>\u003ccaption>Damage categories applied to a bolted joint\u003c/caption>\u003cthead>\u003ctr>\u003cth>Category in AC 20-107B\u003c/th>\u003cth>A joint example\u003c/th>\u003cth>Who needs to know\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1: may go undetected, or is allowed\u003c/td>\u003ctd>Slight breakout inside the drawing limit\u003c/td>\u003ctd>Record only\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2: found by a scheduled or directed inspection\u003c/td>\u003ctd>Delamination along a fastener row found by ultrasound\u003c/td>\u003ctd>Repair authority, within the programme\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3: noticed within a few flights by ground or operations staff\u003c/td>\u003ctd>Several heads pulled into the skin\u003c/td>\u003ctd>Maintenance control, promptly\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4: known event in flight\u003c/td>\u003ctd>Debris strike across a joint\u003c/td>\u003ctd>Reported by the crew; repair before further flight\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5: severe event outside the design conditions\u003c/td>\u003ctd>Vehicle collision with the fuselage\u003c/td>\u003ctd>Immediate report, then a special inspection\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The inspector’s job is to measure and place the finding. The disposition comes from the structural repair manual, the drawing or the holder of the design approval. Typical outcomes are use as is, fill and reinstall, ream for an oversize fastener, add a doubler, or replace. Reaming removes damage only if the ring is smaller than the oversize hole, so scan again after it.\u003c/p>"
    },
    {
      "heading": "Record fields, and limits worth writing down",
      "html": "\u003cp>Number each hole in the order of the drawing. Hold diameter and countersink readings, drill identity and hole count since sharpening, backing method, images of both faces, C-scan with scale, fastener part and lot, sealant, torque or collar check, and the document used to accept the result. A trend of breakout against hole count tells the shop when to change a drill, which prevents more damage than any scan finds. More on record structure is in \u003ca href=\"/blog/why-composite-inspection-records-are-harder-than-metal\">why composite records are harder than metal\u003c/a>.\u003c/p>\u003ch3>Say these plainly in the report\u003c/h3>\u003cul>\u003cli>The area beneath heads, collars and washers was not inspected, unless the fasteners were removed.\u003c/li>\u003cli>Contact ultrasound was not effective within the stated distance of the bore.\u003c/li>\u003cli>Clamp load was not measured. A torque check shows friction and tension together.\u003c/li>\u003cli>Personnel qualification follows the scheme the customer or authority names, which for aerospace work often means an employer-based standard written into the contract.\u003c/li>\u003c/ul>"
    }
  ],
  "faq": [
    {
      "q": "Can ultrasound inspect under a fastener head?",
      "a": "Not in the ring that matters most. A contact probe is held off by the head or washer, and a flush head reflects the sound itself. Scan from the opposite face if it is clearer, or remove the fastener."
    },
    {
      "q": "Is exit-side breakout always rejectable?",
      "a": "No. Drawings and process specifications normally allow a small amount, measured from the hole edge and by depth in plies. Measure it, compare it with that limit, and send anything beyond it to engineering."
    },
    {
      "q": "Does removing a fastener for inspection cause damage?",
      "a": "It can. Drilling out or driving a tight fastener may lift plies on the exit side. Use a backing block, inspect the hole again after removal, and have the replacement size approved first."
    },
    {
      "q": "Why use titanium fasteners in carbon structure?",
      "a": "Titanium is close to carbon in the galvanic series, so it corrodes far less than aluminium or plain steel when moisture is present. Sealant and an isolating glass ply add protection for nearby aluminium parts."
    },
    {
      "q": "How many holes should be scanned on a production part?",
      "a": "The number comes from the approved inspection plan. A common logic is to scan every hole while a drilling process is being proved, then sample, and return to full scanning after a tool or process change."
    },
    {
      "q": "Can thermography check a long fastener row quickly?",
      "a": "Yes for open holes in thin skins, where shallow delamination shows as a warm ring. With fasteners fitted, the metal pulls heat away and creates a pattern of its own."
    }
  ],
  "related": [
    "/defects",
    "/methods",
    "/techniques/sandwich-panel-honeycomb-core-defects-and-detection",
    "/blog/why-composite-inspection-records-are-harder-than-metal"
  ],
  "references": [
    {
      "label": "NASA/TM-2019-220134: effect of hole quality on the bearing strength of carbon fiber laminates",
      "url": "https://ntrs.nasa.gov/api/citations/20190027642/downloads/20190027642.pdf"
    },
    {
      "label": "NASA CR-165746: in-service inspection methods for graphite-epoxy structures",
      "url": "https://ntrs.nasa.gov/api/citations/19820004269/downloads/19820004269.pdf"
    },
    {
      "label": "FAA Advisory Circular 20-107B, Composite Aircraft Structure",
      "url": "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC20-107B.pdf"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://composite-testing-hub.vercel.app/techniques/composite-bolted-joint-inspection-aerospace" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://composite-testing-hub.vercel.app/techniques/composite-bolted-joint-inspection-aerospace", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
