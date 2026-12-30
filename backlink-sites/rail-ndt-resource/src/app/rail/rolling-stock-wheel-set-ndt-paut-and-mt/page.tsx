// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "rail-ndt-resource",
  "path": "/rail/rolling-stock-wheel-set-ndt-paut-and-mt",
  "title": "Wheelset NDT: Phased Array and MT Inspection Plan",
  "description": "Plan wheelset NDT zone by zone: phased array for shattered and vertical split rims, magnetic particle for plate and axle, scan sums and shop records.",
  "h1": "Rolling stock wheelset NDT with phased array and MT",
  "summary": "Use phased array ultrasound for buried rim flaws and magnetic particle testing for surface cracks in the plate, flange and exposed axle. Scan the rim from the tread and side face, because horizontal and vertical cracks reflect differently. Do the recorded tests after turning, and state every covered or unread zone.",
  "offer": "inspection",
  "handoff": "Outside testers can help when a shop is proving a new array set-up, clearing a suspect wheel batch or lacks one of the two methods. Have wheel drawings, numbers, turning records and the required standard ready.",
  "related": [
    "/rail/rail-axle-ultrasonic-inspection-procedure",
    "/wheel-inspection"
  ],
  "references": [
    {
      "label": "FRA: Broken Rims in Railroad Wheels",
      "url": "https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/14325/Broken%20Rims%20in%20Railroad%20Wheels_final.pdf"
    },
    {
      "label": "FRA (2023): Vertical Split Rim, causes and prevention",
      "url": "https://railroads.dot.gov/sites/fra.dot.gov/files/2023-09/Vertical%20Split%20Rim%20Causes%20and%20Prevention.pdf"
    },
    {
      "label": "49 CFR 215.103, Defective wheel",
      "url": "https://www.law.cornell.edu/cfr/text/49/215.103"
    },
    {
      "label": "EN 16910-1:2018, NDT of wheelsets in maintenance",
      "url": "https://www.evs.ee/en/evs-en-16910-1-2018"
    },
    {
      "label": "Evident: Inspecting train wheels using phased array",
      "url": "https://ims.evidentscientific.com/en/applications/inspecting-train-wheels-using-phased-array"
    },
    {
      "label": "ASNT Materials Evaluation (2024): railway axle inspection review",
      "url": "https://source.asnt.org/20s0u1v/31"
    }
  ],
  "sections": [
    {
      "heading": "Assign each zone to a method first",
      "html": "\u003cp>Phased array ultrasonic testing (PAUT) and magnetic particle testing (MT) are not rivals in a wheel shop. PAUT looks inside the rim. MT finds cracks open to, or just under, a magnetic steel surface. A sound shop plan gives each wheelset zone one main method, one backup and a named gap.\u003c/p>\u003ctable>\u003ccaption>Zone plan for a typical solid wheel and axle\u003c/caption>\u003cthead>\u003ctr>\u003cth>Zone\u003c/th>\u003cth>Main method\u003c/th>\u003cth>Why\u003c/th>\u003cth>Gap to declare\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Rim below the tread\u003c/td>\u003ctd>PAUT or 0° UT from tread\u003c/td>\u003ctd>Horizontal shelling cracks reflect well\u003c/td>\u003ctd>Near-surface dead zone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rim, vertical plane\u003c/td>\u003ctd>UT from the rim side face\u003c/td>\u003ctd>Crack faces the side probe\u003c/td>\u003ctd>Areas under the clamp or paint build-up\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flange root and tread surface\u003c/td>\u003ctd>MT or eddy current after turning\u003c/td>\u003ctd>Short surface cracks\u003c/td>\u003ctd>Depth of crack\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plate, both faces\u003c/td>\u003ctd>MT or close visual\u003c/td>\u003ctd>Fatigue at fillets, holes and stamp marks\u003c/td>\u003ctd>Coated or shot-peened areas\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hub bore and wheel seat\u003c/td>\u003ctd>Special UT from axle or hub\u003c/td>\u003ctd>Covered by the press fit\u003c/td>\u003ctd>MT cannot see this area while assembled\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Axle body and fillets\u003c/td>\u003ctd>MT with parts off, UT with parts on\u003c/td>\u003ctd>Transverse fatigue\u003c/td>\u003ctd>Backing ring, seats and discs\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>In Europe, EN 16910-1 covers testing of wheelsets during in-service and off-vehicle maintenance, including ultrasonic, magnetic particle and eddy current methods, documents and traceability. It does not cover product quality at the wheel maker. Use the maintenance standard named by the vehicle keeper, and do not carry over new-wheel limits without asking.\u003c/p>"
    },
    {
      "heading": "Two rim failures that need two beam directions",
      "html": "\u003cp>A shattered rim grows as a mostly horizontal crack under the tread. It starts at an inclusion in a forged wheel or a void in a cast wheel, with high wheel load helping it along. A Federal Railroad Administration (FRA) study placed typical origins about 0.5 to 0.75 inch below the tread in heavy haul service. It noted that flaws of only about 1 mm could be enough.\u003c/p>\u003cp>A vertical split rim (VSR) is different. The crack runs around the wheel in a near-vertical plane and can take the outer part of the rim with it. In the same study, origins were shallow, with a median depth of 0.17 inch below the worn tread, and 29 of 35 broken wheels had shells near the start point. A later FRA report from 2023 says the root cause was still not known, but it again links the failures to tread shells and spalls.\u003c/p>\u003cp>The test result makes the practical point. Tread probes found horizontal cracks in 27 of 35 broken wheels. A 0° probe on the front rim face found vertical cracking beyond the visible break in 16 of 35. A tread-only scan is therefore not a full rim test.\u003c/p>"
    },
    {
      "heading": "Reading the wheel before it reaches the probe",
      "html": "\u003cp>Start with the condition limits that already stop the wheel. In the United States, 49 CFR 215.103 lists defects that bar a freight car wheel from service. They include a crack or break in flange, rim, plate or hub, worn flange and rim dimensions, large flat or shelled spots, signs of a loose wheel, and overheating marks that extend more than 4 inches into the plate on both sides.\u003c/p>\u003cp>Overheating deserves its own box on the job card. Heavy tread braking may change the residual stress in the rim from helpful compression to tension. Normal UT does not measure that change. A wheel can pass the flaw scan and still be unfit because of its heat history.\u003c/p>\u003cul>\u003cli>Read wheel number, maker, steel class, date and axle number before cleaning hides or removes a mark.\u003c/li>\u003cli>Pull the wheel impact, hot box and brake alarms linked to that number.\u003c/li>\u003cli>Photograph shells, slides and thermal cracks before turning.\u003c/li>\u003cli>Decide whether the wheel will be turned, and plan the final UT after the cut.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Building the phased array scan of the rim",
      "html": "\u003cp>One manufacturer describes a workshop set-up with a 5 MHz, 128-element linear array on the tread after reprofiling, and a second array on the rim side face for rim manufacture. Its page reports sensitivity equal to flat-bottom holes from 1 to 3.2 mm from the tread. Treat such numbers as a starting point for your own trial, since the worn profile, coupling and speed decide the real result.\u003c/p>\u003ctable>\u003ccaption>Example: scan sums for a 920 mm diameter wheel\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Beams from 128 elements with a 16-element group\u003c/td>\u003ctd>128 - 16 + 1\u003c/td>\u003ctd>113 beams\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Beam width across rim at 1 mm pitch\u003c/td>\u003ctd>(113 - 1) × 1 mm\u003c/td>\u003ctd>112 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tread circumference\u003c/td>\u003ctd>3.1416 × 920 mm\u003c/td>\u003ctd>2,890 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Positions at one frame per 3 mm\u003c/td>\u003ctd>2,890 / 3\u003c/td>\u003ctd>about 963\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time for one turn at 150 mm/s\u003c/td>\u003ctd>2,890 / 150\u003c/td>\u003ctd>about 19 s\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Allow overlap at the start and finish of the turn. The encoder should run on the wheel, not on the drive roller, because roller slip shrinks or stretches the map. Confirm the full circle by finding the same engraved mark or reference reflector twice.\u003c/p>\u003cp>Choose the group size and focus from the depth that matters. Shallow VSR-related damage may sit inside the dead zone of a direct contact array. A water path, a delay wedge, a dual-element probe or a scan from the side face can recover that layer. Prove it on a wheel piece with shallow targets, not on a flat block.\u003c/p>"
    },
    {
      "heading": "Reference reflectors and the reject level",
      "html": "\u003cp>A useful calibration wheel has the same rim shape as production and carries flat-bottom holes from tread and side directions at more than one depth. Add a shallow target and one near the flange side, where beams are often lost. Record the lowest response seen while the wheel turns at normal speed, not the best static signal.\u003c/p>\u003cp>The FRA study reports thresholds used in North America at the time, based on a distance-amplitude curve set on a 1/8 inch flat-bottom hole. For new wheels it lists rejection at 25% of that signal from June 2006. For reprofiled wheels it lists 25% at 0.5 to 0.875 inch deep and 50% below that. These are quoted as history. Check the current Association of American Railroads standard before setting a gate.\u003c/p>\u003cp>Remember what amplitude means here. A tilted 6 mm crack may return less sound than a flat 3 mm hole. When a signal is broad, changes with skew or reduces the echo from behind it, review the beam views and scan from the other face before calling it small.\u003c/p>"
    },
    {
      "heading": "Magnetic particle testing on wheel and axle",
      "html": "\u003cp>MT needs the field to cross the crack. One current direction cannot do that for every crack in a wheel. Apply two fields at roughly right angles, and check each one with a flux indicator placed on the plate fillet, hub fillet and flange root, not only on the easy flat area.\u003c/p>\u003ctable>\u003ccaption>Set-up choices by part and likely crack direction\u003c/caption>\u003cthead>\u003ctr>\u003cth>Part\u003c/th>\u003cth>Field set-up\u003c/th>\u003cth>Crack it is meant to show\u003c/th>\u003cth>Typical false call\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Axle body\u003c/td>\u003ctd>Encircling coil moved along the axle\u003c/td>\u003ctd>Transverse fatigue\u003c/td>\u003ctd>Tool marks and fretting edge\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Axle body\u003c/td>\u003ctd>Current along the axle or a second field\u003c/td>\u003ctd>Lengthwise seams\u003c/td>\u003ctd>Handling scratches\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wheel plate\u003c/td>\u003ctd>Yoke or coil in two directions\u003c/td>\u003ctd>Cracks around the plate fillet or from a hole\u003c/td>\u003ctd>Forging marks, scale\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flange and tread edge\u003c/td>\u003ctd>Yoke across the suspected line\u003c/td>\u003ctd>Thermal and fatigue cracks\u003c/td>\u003ctd>Rolled metal lip\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hub face\u003c/td>\u003ctd>Field around and across the hub\u003c/td>\u003ctd>Radial cracks at the bore edge\u003c/td>\u003ctd>Gap at the axle fit\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Published descriptions of railway axle shops show the axle turned on rollers while a motor-driven coil with a bath ring moves along it, using wet fluorescent particles. Whichever set-up you use, keep the bath flowing until just before the current stops. Late flow can wash a weak indication away.\u003c/p>\u003cp>Remove leftover magnetism before bearings go back on. It attracts wear debris and can disturb later work. Measure at the journal ends and at diameter changes, where the residual field tends to collect.\u003c/p>"
    },
    {
      "heading": "Which test comes before turning, and which comes after",
      "html": "\u003col>\u003cli>Check identity, alarms and visual condition as received.\u003c/li>\u003cli>Run a quick UT if there is a deep shell or rim noise. Turning a wheel that is already split wastes machine time and may be unsafe.\u003c/li>\u003cli>Turn the tread until shells and heat-damaged metal are removed or the diameter limit is reached.\u003c/li>\u003cli>Clean off coolant and chips, then perform the recorded rim scan on the fresh surface.\u003c/li>\u003cli>Test plate, flange and exposed axle surfaces by MT. Demagnetise and clean.\u003c/li>\u003cli>Close open indications with a second person before the wheelset is painted, pressed or stored.\u003c/li>\u003c/ol>\u003cp>Turning helps detection because it gives steady coupling. It also moves the running surface nearer to deeper inclusions. A flaw that lay 28 mm down on a new wheel may be 18 mm down after wear and two cuts, which puts it inside the depth band where shattered rims typically start. Keep the depth reference clear: write whether each value is measured from the original tread or from the freshly cut one. Compare the current depth with the last file, corrected for metal removed.\u003c/p>"
    },
    {
      "heading": "Decisions and wheelset record",
      "html": "\u003cp>Separate three questions: is it a crack, is it over the shop limit, and does it change what happens to sister wheels? A confirmed crack in a wheel under United States freight rules is not a sizing debate. A buried reflector is judged against the named UT standard. A group of similar reflectors from one heat needs a message to the vehicle keeper and wheel supplier.\u003c/p>\u003ctable>\u003ccaption>Example: disposition log for one shift\u003c/caption>\u003cthead>\u003ctr>\u003cth>Observation\u003c/th>\u003cth>Shop action\u003c/th>\u003cth>Information sent on\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Horizontal rim echo above limit\u003c/td>\u003ctd>Quarantine, repeat from both faces, scrap if confirmed\u003c/td>\u003ctd>Heat, maker, depth, map\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Side-face echo near an old shell\u003c/td>\u003ctd>Treat as possible VSR; no further turning\u003c/td>\u003ctd>Impact and shell history\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plate MT line that vanishes after light dressing\u003c/td>\u003ctd>Repeat MT and measure remaining thickness if allowed\u003c/td>\u003ctd>Before and after photographs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Uncovered 60 mm arc in the scan\u003c/td>\u003ctd>Re-scan; do not average or fill the map\u003c/td>\u003ctd>None if closed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Axle seat not reached by MT\u003c/td>\u003ctd>Use the axle UT procedure or remove the wheel\u003c/td>\u003ctd>Limitation and next check\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Keep the raw PAUT file, encoder check, calibration wheel number, surface condition and software set-up beside the MT field check and light readings. Link all of it to both wheel numbers and the axle number. If wheels are swapped later, the history must follow the wheel and not the bogie.\u003c/p>\u003cp>The covered axle zones have their own method choices. See \u003ca href=\"/rail/rail-axle-ultrasonic-inspection-procedure\">rail axle ultrasonic inspection\u003c/a> for press-fit echoes, reference axles and scan direction.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can PAUT replace magnetic particle testing on a wheelset?",
      "a": "No. PAUT is good at buried rim flaws, while MT shows fine surface cracks over plate and axle areas that are awkward to scan. Shops generally need both or another proven surface method."
    },
    {
      "q": "Can MT detect a shattered rim?",
      "a": "Not at the early stage, because the crack is buried well below the tread. MT may show it only after it reaches a surface. Ultrasound is the method for early detection."
    },
    {
      "q": "Why scan the rim side face as well as the tread?",
      "a": "A vertical crack is almost edge-on to a tread beam and reflects little. The side-face beam meets it more squarely. The two scans look for different crack planes."
    },
    {
      "q": "Should wheels be tested before or after turning?",
      "a": "Do the recorded scan after turning, when the surface is clean and the final rim is known. Add an early scan when the wheel arrives with deep shells, a split or a severe impact alarm."
    },
    {
      "q": "Does UT show that a wheel was overheated?",
      "a": "A standard flaw scan does not. Use the visual limits, brake history and any residual stress method allowed by the vehicle keeper. Thermal cracks still need a surface test."
    },
    {
      "q": "What should be repeated if calibration fails at the end of a shift?",
      "a": "Hold all wheels tested since the last good check. Find the cause, restore the set-up and re-test them. The system file should list those wheels by number."
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://rail-ndt-resource.vercel.app/rail/rolling-stock-wheel-set-ndt-paut-and-mt" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://rail-ndt-resource.vercel.app/rail/rolling-stock-wheel-set-ndt-paut-and-mt", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
