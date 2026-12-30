// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "coating-inspection-guide",
  "path": "/inspections/tsa-thermal-spray-aluminum-inspection-cui",
  "title": "Thermal Spray Aluminum (TSA) Inspection for CUI Control",
  "description": "Inspect thermal spray aluminum on pipe before it is insulated: blast profile, thickness, bend and adhesion tests, sealer timing, and later checks for CUI.",
  "h1": "Inspecting thermal spray aluminum on insulated pipe and vessels",
  "summary": "Most of the value in a thermal spray aluminum inspection comes before the insulation goes on. Confirm a clean, sharp-edged blast profile, short delay to spraying, thickness at every spot, and sound bond by bend and pull-off tests, then prompt sealing. Holiday testing does not work because aluminum conducts. Later checks look for damage, red rust and wet insulation.",
  "offer": "inspection",
  "handoff": "Consider independent inspection when spraying is done in a shop far from the owner, or when insulated lines will not be opened again for years. Supply the line list with operating temperatures, the coating specification and the insulation dates.",
  "sections": [
    {
      "heading": "What to settle before the pipe disappears under insulation",
      "html": "\u003cp>Corrosion under insulation, or CUI, is rust that forms where water is trapped against hot or cycling steel. Thermal spray aluminum, or TSA, is one way to slow it. Aluminum wire is melted by a flame or electric arc and blown onto blasted steel, where it freezes in overlapping flat particles.\u003c/p>\u003cp>ASTM A1117-23 covers this use on carbon steel pipe, insulated and uninsulated. Its published scope says TSA has been found useful against CUI at surface temperatures of 25 to 300°F (−4 to 150°C), and up to 1,000°F (540°C) on uninsulated pipe. Once cladding is on, almost none of the quality checks can be repeated. That makes the visit before insulation the one that counts.\u003c/p>\u003ctable>\u003ccaption>What can still be checked, and when\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Before insulation\u003c/th>\u003cth>After insulation\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Blast cleanliness and profile\u003c/td>\u003ctd>Yes, for a few hours only\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thickness of the metal coating\u003c/td>\u003ctd>Yes, everywhere\u003c/td>\u003ctd>Only at opened windows\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bond strength\u003c/td>\u003ctd>Yes, on coupons or agreed spots\u003c/td>\u003ctd>Only by damaging the coating at a window\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sealer cover\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>At opened windows\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Mechanical damage from handling\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>At opened windows\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water entry through cladding\u003c/td>\u003ctd>Not yet\u003c/td>\u003ctd>Yes, by visual survey\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Documents and trial pieces to ask for first",
      "html": "\u003cp>The joint standard AWS C2.23M/C2.23, NACE No. 12 and SSPC-CS 23 covers thermal spray coatings of aluminum, zinc and their alloys on steel. The 2018 edition replaced the one from 2003. Its contents list shows what a buyer can ask for: surface preparation, a job reference standard, inspection of thickness and adhesion, repair, sealers and records. It also says operators must be qualified before production.\u003c/p>\u003cul>\u003cli>\u003cstrong>Job reference standard.\u003c/strong> A plate sprayed with the real equipment, wire and settings. It fixes what normal colour and texture look like.\u003c/li>\u003cli>\u003cstrong>Operator qualification.\u003c/strong> The name of each sprayer, the process used and the test date.\u003c/li>\u003cli>\u003cstrong>Wire certificate.\u003c/strong> Aluminum purity and diameter, matched to the drum on the floor.\u003c/li>\u003cli>\u003cstrong>Procedure.\u003c/strong> Gun distance, angle, pass width, preheat and the time limit between blasting and spraying.\u003c/li>\u003cli>\u003cstrong>Pipe details.\u003c/strong> Supports, nozzles, welds held back for pressure testing, and who will spray them later.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Surface preparation is stricter than for paint",
      "html": "\u003cp>Paint wets steel and flows into it. Sprayed metal mostly holds on by keying into sharp peaks. A rounded profile from shot can look clean and still give poor bond.\u003c/p>\u003cp>Public documents show how owners specify it. North Carolina’s bridge metallizing programme asks for white metal (SSPC-SP 5) in its coastal divisions, near-white (SP 10) elsewhere, and at least 3.0 mils of angular profile. NASA’s coating standard asks for near-white as a minimum with 2.5 to 3 mils. A refinery specification may differ, so use these only as a sense check.\u003c/p>\u003ctable>\u003ccaption>Time from blast to finished metal coating in the North Carolina programme\u003c/caption>\u003cthead>\u003ctr>\u003cth>Relative humidity\u003c/th>\u003cth>Longest time\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Below 60%\u003c/td>\u003ctd>8 hours\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Below 70%\u003c/td>\u003ctd>7 hours\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Below 85%\u003c/td>\u003ctd>6 hours\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The same document keeps steel at least 5°F above the dew point. Write the blast finish time on the pipe with a paint marker away from the coated area. Without it, nobody can prove the window was met. Choosing between the two blast grades is covered in \u003ca href=\"/inspections/ssp-sp10-vs-sp5-blast-profile-decisions\">the SP 10 and SP 5 article\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Thickness: averages can hide a thin spot",
      "html": "\u003cp>A magnetic coating gauge reads aluminum on carbon steel much as it reads paint. The sprayed surface is rough, so single readings scatter. Group several close together and treat them as one spot.\u003c/p>\u003cp>The North Carolina programme takes three to five readings inside a circle 1.5 inches across. It averages them, with a coating range of 10 to 15 mils, and says no reading may be below the minimum.\u003c/p>\u003ctable>\u003ccaption>Example: spot readings on 8 inch pipe, 10 mil minimum\u003c/caption>\u003cthead>\u003ctr>\u003cth>Spot\u003c/th>\u003cth>Readings (mils)\u003c/th>\u003cth>Average\u003c/th>\u003cth>Outcome under that rule\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1, top\u003c/td>\u003ctd>11.2, 12.0, 11.6\u003c/td>\u003ctd>11.6\u003c/td>\u003ctd>Pass\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2, side\u003c/td>\u003ctd>10.8, 11.9, 9.4\u003c/td>\u003ctd>10.7\u003c/td>\u003ctd>Fail: one reading is below 10\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3, bottom\u003c/td>\u003ctd>10.1, 10.6, 10.3\u003c/td>\u003ctd>10.3\u003c/td>\u003ctd>Pass, close to the limit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4, elbow inside\u003c/td>\u003ctd>14.8, 16.9, 17.2\u003c/td>\u003ctd>16.3\u003c/td>\u003ctd>Above range: refer\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The numbers are illustrative. Spot 2 has an acceptable average and still fails. Too much metal is not harmless either: thick coatings carry more internal stress and can lift. Concentrate readings on the bottom of the pipe, elbows, tees, weld caps and behind supports, where gun angle is awkward. Then ask whether the contract uses averages or single readings, since the answer changes the result.\u003c/p>"
    },
    {
      "heading": "Proving that the coating is attached",
      "html": "\u003ch3>Bend test\u003c/h3>\u003cp>Thin steel coupons are sprayed alongside the job and bent around a mandrel. The North Carolina programme uses five coupons for each operator on each shift. No cracking is a pass, and so are fine cracks that a knife blade cannot lift. Large pieces breaking away are a fail. It is a quick check that the settings were right that day.\u003c/p>\u003ch3>Pull-off test\u003c/h3>\u003cp>A metal stud is glued to the coating and pulled with a gauge, usually to ASTM D4541. The same programme asks for three studs and more than 1,000 psi for 99.9% aluminum. Other specifications set other values. Record where it broke. Failure in the glue shows only that the coating is at least that strong. Failure at the steel surface points to preparation.\u003c/p>\u003ch3>Cut test\u003c/h3>\u003cp>A chisel or blade cuts through to steel and the inspector tries to lift the edge. It destroys a small area, so agree the place and the repair first.\u003c/p>\u003cp>Coupons show the process was right. They do not show that the sprayer reached the back of a branch. Close visual inspection fills that gap: look for lumps, blisters, loose powder, bare patches and changes of texture against the reference plate.\u003c/p>"
    },
    {
      "heading": "Why a holiday detector is the wrong tool here",
      "html": "\u003cp>Specifications copied from painting work sometimes ask for a holiday test on TSA. The test depends on an insulating film. Aluminum conducts, so the detector sounds everywhere and proves nothing.\u003c/p>\u003cp>Small pores in TSA are also less serious than in paint. Aluminum is generally the more active metal when wet, so it tends to corrode first and give exposed steel nearby some protection. The size of gap it can protect depends on water, salt and temperature, so bare patches still need repair. Raise the clause as a query and propose thickness mapping and visual inspection in its place. The limits of each electrical method are set out in \u003ca href=\"/inspections/holiday-detection-low-voltage-vs-high-voltage\">the holiday detection article\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Sealing, handling and field welds",
      "html": "\u003cp>A sealer is a thin material that soaks into the pores. It should disappear into the metal, not build a film. In the North Carolina programme it goes on before visible oxidation and within eight hours. If moisture has entered, gentle heat up to 250°F drives it out first.\u003c/p>\u003cp>Check that the sealer suits the operating temperature. A sealer meant for bridges may not survive on a hot process line. Look for even colour and no runs.\u003c/p>\u003cul>\u003cli>Lift with wide fabric slings. Chains gouge soft aluminum.\u003c/li>\u003cli>Keep coated pipe off bare carbon steel racks, which leave rust stains that look like failure.\u003c/li>\u003cli>Mask weld ends, and mark them so that nobody assumes they are coated.\u003c/li>\u003cli>Give field joints the same blast, thickness and bond checks as shop work.\u003c/li>\u003cli>Hold the insulation crew until the joint list is closed.\u003c/li>\u003c/ul>\u003cp>Field joints deserve suspicion. Often they are coated last, in poor access, with a different system and in a hurry. List each one by number and sign it off before cladding.\u003c/p>"
    },
    {
      "heading": "Coming back years later",
      "html": "\u003cp>Coated lines still belong in the CUI programme. TSA slows corrosion but does not keep water out of the insulation. Start with the cladding: open seams, missing sealant, crushed sections, and stains at low points. Then choose windows at places where water collects or the coating was hardest to apply.\u003c/p>\u003ctable>\u003ccaption>What an opened window may show\u003c/caption>\u003cthead>\u003ctr>\u003cth>Appearance\u003c/th>\u003cth>Possible meaning\u003c/th>\u003cth>Response\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Dull grey, firm, dry\u003c/td>\u003ctd>Normal ageing\u003c/td>\u003ctd>Measure thickness, close the window, reseal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>White or grey powder, coating still attached\u003c/td>\u003ctd>Aluminum has been wet and is being used up\u003c/td>\u003ctd>Find the water source; measure what is left\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Blisters or lifted flakes\u003c/td>\u003ctd>Loss of bond, trapped moisture or poor preparation\u003c/td>\u003ctd>Extend the window until sound coating is found\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Red-brown rust from a scratch or edge\u003c/td>\u003ctd>Exposed steel is corroding\u003c/td>\u003ctd>Clean, measure the pipe wall, plan the repair\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rust stain with sound metal under it\u003c/td>\u003ctd>Run-off from a support or bolt above\u003c/td>\u003ctd>Trace the source before stripping good coating\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Where steel is corroding, coating inspection ends and thickness inspection begins. Use ultrasonic readings on cleaned steel and give them to the owner’s inspector. Fitness for continued service is a matter for the owner’s engineer. Never assume a line is safe to clean while in service; thin wall may be hidden under scale.\u003c/p>"
    },
    {
      "heading": "Example: choosing where to open the insulation",
      "html": "\u003cp>Opening every metre defeats the purpose of a long-life coating. Opening only the easy places proves little. The aim is to look where water would collect first.\u003c/p>\u003ctable>\u003ccaption>Example window plan for a 120 m insulated line. Quantities are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>On the line\u003c/th>\u003cth>Opened first\u003c/th>\u003cth>Why\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Low points and dead legs\u003c/td>\u003ctd>4\u003c/td>\u003ctd>4\u003c/td>\u003ctd>Water settles here\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipe supports and shoes\u003c/td>\u003ctd>20\u003c/td>\u003ctd>5\u003c/td>\u003ctd>Jacketing is cut, and movement can scuff the metal coat\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Field welds coated on site\u003c/td>\u003ctd>12\u003c/td>\u003ctd>4\u003c/td>\u003ctd>Preparation was hardest here\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plain straight pipe\u003c/td>\u003ctd>Remainder\u003c/td>\u003ctd>2\u003c/td>\u003ctd>A control for comparison\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>That makes 15 windows. Set the rule for growth in advance: if any window shows red rust or lifted coating, open the matching locations next to it. Without such a rule the first poor result starts a debate instead of an inspection.\u003c/p>\u003cp>Note what touches the aluminium. Copper, stainless bands and wet lead can speed up its loss where they make contact and moisture is present. Record the insulation type and whether it was wet. White deposit by itself is not failure, so scrape a small spot, find out whether metal remains, and measure the thickness left.\u003c/p>"
    },
    {
      "heading": "Records that make the next inspection easier",
      "html": "\u003cp>Keep a map showing every spot with its thickness, coupon results by shift, operator names, wire batch, blast and spray times, humidity, sealer product and joint list. Add photographs of difficult places before cladding. Mark areas that were repaired or coated with something else.\u003c/p>\u003cp>Someone opening a window in ten years will want one number above all: how thick the aluminum was at that place on the first day. Without it, nobody can say how much has gone. The article on \u003ca href=\"/blog/managing-coating-inspection-data-with-erp\">managing coating inspection data\u003c/a> covers ways to keep such readings findable.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does TSA remove the need for CUI inspection?",
      "a": "No. It lowers the chance of damage, but water can still enter, coatings can be damaged and field joints can be missed. Keep the line in the programme and adjust the plan from what windows show."
    },
    {
      "q": "Can TSA be used on stainless steel?",
      "a": "It has been used on stainless equipment, but ASTM A1117 is written for carbon steel pipe. Preparation and thickness checks change too, because a magnetic gauge will not read properly on non-magnetic steel. Follow a specification written for that case."
    },
    {
      "q": "What gauge measures TSA thickness?",
      "a": "On carbon steel, a magnetic induction gauge. Verify it on a smooth shim over bare steel with a similar profile, then average close readings, since the sprayed surface is rough."
    },
    {
      "q": "Can damaged TSA be repaired with paint?",
      "a": "Sometimes a small repair with a suitable high-temperature coating is allowed. The specification or the engineer decides. Record it as a different system, since it will age differently."
    },
    {
      "q": "Is unsealed TSA a defect?",
      "a": "Not automatically. Some specifications leave it unsealed. If sealing was specified, a missing sealer is a nonconformance and should be settled before insulation."
    },
    {
      "q": "How long will TSA last under insulation?",
      "a": "No honest single figure exists. It depends on water, salt, temperature cycles, thickness and workmanship. Repeat readings at the same windows give a better answer for your own plant."
    }
  ],
  "related": [
    "/inspections/ssp-sp10-vs-sp5-blast-profile-decisions",
    "/inspections/holiday-detection-low-voltage-vs-high-voltage",
    "/industries-and-applications"
  ],
  "references": [
    {
      "label": "ASTM A1117-23: thermal spray aluminum on steel pipe",
      "url": "https://store.astm.org/a1117-23.html"
    },
    {
      "label": "AWS C2.23 / NACE No. 12 / SSPC-CS 23 (2018), preview pages",
      "url": "https://webstore.ansi.org/preview-pages/AWS/preview_AWS+C2.23M+C2.23-2018+NACE+NO.12+SSPC+CS-23.pdf"
    },
    {
      "label": "North Carolina DOT: thermal sprayed coatings programme",
      "url": "https://connect.ncdot.gov/resources/Materials/MaterialsResources/Thermal%20Sprayed%20Coatings%20(Metalization)%20Program.pdf"
    },
    {
      "label": "NASA-STD-5008B: protective coating of carbon steel at launch facilities",
      "url": "https://standards.nasa.gov/sites/default/files/standards/NASA/B-w/CHANGE-2/2/2024-09-30-NASA-STD-5008B-w-Change-2-Final-Revalidation.pdf"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://coating-inspection-guide.vercel.app/inspections/tsa-thermal-spray-aluminum-inspection-cui" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://coating-inspection-guide.vercel.app/inspections/tsa-thermal-spray-aluminum-inspection-cui", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
