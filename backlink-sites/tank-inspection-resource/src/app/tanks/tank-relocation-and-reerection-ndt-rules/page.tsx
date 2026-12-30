// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "tank-inspection-resource",
  "path": "/tanks/tank-relocation-and-reerection-ndt-rules",
  "title": "Tank Relocation and Re-Erection: NDT Hold Points",
  "description": "Moving a used storage tank: what to measure before cutting, how to plan the cuts, a shell thickness example, weld examination and hydrotest hold points.",
  "h1": "Tank relocation and re-erection: inspection rules from survey to refill",
  "summary": "A tank that is cut up, moved and rebuilt is a reconstructed tank, and API 653 has a chapter for it. Measure the plates and check the design for the new site before anyone cuts. Then control the cut lines, examine the new welds in stages and test with water before filling. Many costly surprises come from skipping the first step.",
  "offer": "inspection",
  "handoff": "You will probably need outside help at two points: a thickness and weld survey before the purchase or first cut, and staged weld examination during re-erection by people independent of the erector.",
  "sections": [
    {
      "heading": "Decide first: is this tank worth moving?",
      "html": "\u003cp>This guide is for the project engineer who has found a used tank and wants it standing somewhere else. API 653 defines reconstruction as the work needed to reassemble a tank that has been dismantled and relocated to a new site. The definition matters, because it brings in design checks, welding rules, examination and testing that a simple repair may not.\u003c/p>\u003cp>Before talking about cranes, answer four questions. Is the steel thick enough for the new product and height? Is its toughness suitable for the new climate? Do the soil, wind and earthquake loads suit the old shape? Are there papers that show what the plates are? A bad answer to any one can end the project cheaply. The same answer found after transport ends it expensively.\u003c/p>\u003cp>Moving a small tank in one piece is a different job. It avoids shell cuts, but lifting stresses, foundation work and floor examination remain. Ask the engineer and the local regulator which rules apply to that case.\u003c/p>"
    },
    {
      "heading": "Stage map from old site to first fill",
      "html": "\u003ctable>\u003ccaption>Hold points for a cut-and-move project\u003c/caption>\u003cthead>\u003ctr>\u003cth>Stage\u003c/th>\u003cth>Do not proceed until\u003c/th>\u003cth>Evidence\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1. Survey in place\u003c/td>\u003ctd>Thickness, weld and dimension data cover every course\u003c/td>\u003ctd>Survey maps and photographs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2. Design check\u003c/td>\u003ctd>Engineer has set product, level, loads and required plate\u003c/td>\u003ctd>Signed calculation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3. Cutting plan\u003c/td>\u003ctd>Cut lines, marks and lifting points are agreed\u003c/td>\u003ctd>Marked-up shell development\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4. Dismantling\u003c/td>\u003ctd>Tank is gas-free and marks have been checked\u003c/td>\u003ctd>Permit and plate list\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5. Receipt\u003c/td>\u003ctd>Plates are matched, flat and undamaged\u003c/td>\u003ctd>Receipt sheet with rejects\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6. Erection\u003c/td>\u003ctd>Foundation levels and fit-up are accepted\u003c/td>\u003ctd>Level survey, fit-up record\u003c/td>\u003c/tr>\u003ctr>\u003ctd>7. Weld examination\u003c/td>\u003ctd>Each weld type has been examined and repairs closed\u003c/td>\u003ctd>Reports tied to the weld map\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8. Water test\u003c/td>\u003ctd>Shell, roof, floor and foundation are ready\u003c/td>\u003ctd>Test log and settlement readings\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Put these in the contract as hold points with a named person to release each one. Without that, stage 5 happens on a Saturday and stage 7 starts on Monday.\u003c/p>"
    },
    {
      "heading": "Survey in place: the cheapest days on the project",
      "html": "\u003cp>Measure while the tank stands. Access is known, course numbers are clear and the old owner can still answer questions. The 2003 text of API 653 bases design checks for a relocated tank on thickness measured within 180 days before relocation. Confirm that figure in the edition named in your contract.\u003c/p>\u003cul>\u003cli>\u003cstrong>Shell:\u003c/strong> ultrasonic thickness by course and quadrant, with extra readings at the liquid line, behind insulation and in the lowest strip.\u003c/li>\u003cli>\u003cstrong>Floor:\u003c/strong> usually replaced. Scan it only if someone proposes to reuse plates, and then examine both faces.\u003c/li>\u003cli>\u003cstrong>Roof and structure:\u003c/strong> thin plates, rafters, column bases and the shell-to-roof joint.\u003c/li>\u003cli>\u003cstrong>Welds:\u003c/strong> visual examination of all seams, and closer work where peaking, undercut or old repairs show.\u003c/li>\u003cli>\u003cstrong>Nozzles:\u003c/strong> neck and reinforcing plate thickness, and distance to neighbouring welds.\u003c/li>\u003cli>\u003cstrong>Shape:\u003c/strong> roundness, plumbness and edge settlement, to know whether plates have taken a permanent set.\u003c/li>\u003cli>\u003cstrong>Identity:\u003c/strong> nameplate, drawings, material certificates. If missing, plan for samples and tests.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Worked example: the same shell with a heavier product",
      "html": "\u003cp>The one-foot method estimates the thickness a course needs: t = 2.6 × D × (H − 1) × G ÷ (S × E). D is diameter in feet, H is the height in feet from the bottom of the course to the liquid level, G is specific gravity, S is allowable stress in psi and E is joint efficiency. The result is in inches.\u003c/p>\u003cp>Example, with illustrative figures. D is 100 ft, liquid height is 40 ft, courses are 8 ft high, S is taken as 23,000 psi and E as 0.85. No corrosion allowance is included. The governing standard sets the real S and E, and may call for another method.\u003c/p>\u003ctable>\u003ccaption>Example: required and measured thickness by course (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Course\u003c/th>\u003cth>H, ft\u003c/th>\u003cth>Needed at G = 0.85, in\u003c/th>\u003cth>Needed at G = 1.00, in\u003c/th>\u003cth>Measured, in\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1 (bottom)\u003c/td>\u003ctd>40\u003c/td>\u003ctd>0.441\u003c/td>\u003ctd>0.519\u003c/td>\u003ctd>0.480\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>32\u003c/td>\u003ctd>0.350\u003c/td>\u003ctd>0.412\u003c/td>\u003ctd>0.395\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>24\u003c/td>\u003ctd>0.260\u003c/td>\u003ctd>0.306\u003c/td>\u003ctd>0.300\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>For the light product all three courses have about 0.04 inch in hand. For a water-weight product none of them does. Solving the formula for H gives a limit of about 37.1 ft at course 1, 38.7 ft above the floor from course 2 and 39.6 ft from course 3. The lowest governs, so the tank could hold the heavier liquid only to about 37 ft before any corrosion allowance.\u003c/p>\u003cp>That single table changes the purchase decision. It also shows why the water test must be calculated separately: water is often heavier than the product the shell was sized for.\u003c/p>"
    },
    {
      "heading": "Brittle fracture and the move to a colder site",
      "html": "\u003cp>Old plate may have no toughness data. A tank that ran safely in a warm port can be at risk on a cold plain, particularly during the water test or the first winter. API 653 has an assessment path that looks at thickness, temperature, stress and service history. In the 2003 text, shell plate no thicker than 1/2 inch is treated as low risk once the tank has passed the suitability evaluation, and so is a tank that has already held its maximum level at its lowest operating temperature.\u003c/p>\u003cp>That history was earned at the old site. A new minimum temperature, a heavier product or a higher fill needs a fresh look. In the United States, the SPCC rule also calls for a brittle fracture evaluation when a field-constructed container is repaired, altered, reconstructed or changed in service, where that could affect the risk. The engineer makes this call. The examiner supplies thickness, material identity and flaw data.\u003c/p>"
    },
    {
      "heading": "Cutting and marking so that it goes back together",
      "html": "\u003cp>A shell can be cut through its plates or by removing the old weld metal. Either way the new joint must not leave a crowded pattern of old and new seams. The standard sets minimum distances from cuts to existing welds. Take them from the dismantling and reconstruction sections of the governing edition, and draw them on the shell development.\u003c/p>\u003cp>Mark every piece twice, inside and out, with course, position, top edge and a match line crossing each cut. Paint alone can disappear in blasting, so add low-stress metal tags or a method your engineer accepts. Photograph the marks before the first cut.\u003c/p>\u003cp>Weight is easy to underestimate. Example: a piece 30 ft long and 8 ft high in 0.48 inch steel has an area of 240 ft². Steel weighs about 40.8 lb per square foot for each inch, so the piece weighs 240 × 40.8 × 0.48, or about 4,700 lb. Temporary lugs welded for that lift must later be removed, the spots ground smooth and then examined for cracks and torn metal.\u003c/p>"
    },
    {
      "heading": "Weld examination at the new site",
      "html": "\u003cp>New shell joints have to be butt welds with complete penetration and fusion. Welders and procedures need qualification for the plate as it is, which may mean testing old steel of uncertain chemistry. The extent of examination comes from the reconstruction chapter and API 650. The table shows what each step is looking for, not how much of it to do.\u003c/p>\u003ctable>\u003ccaption>Which method finds what on a re-erected tank\u003c/caption>\u003cthead>\u003ctr>\u003cth>Weld or area\u003c/th>\u003cth>Useful method\u003c/th>\u003cth>Looks for\u003c/th>\u003cth>Blind spot\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Prepared plate edges\u003c/td>\u003ctd>Visual, then penetrant or magnetic particle if in doubt\u003c/td>\u003ctd>Laminations, cut notches\u003c/td>\u003ctd>Deep laminations parallel to the surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shell butt welds\u003c/td>\u003ctd>Radiography or ultrasonic testing, as the code allows\u003c/td>\u003ctd>Lack of fusion, porosity, cracks\u003c/td>\u003ctd>Film can miss tight flaws at a poor angle; ultrasonics depends on set-up\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Junctions of old and new seams\u003c/td>\u003ctd>Magnetic particle and volumetric testing\u003c/td>\u003ctd>Cracks at the crossing\u003c/td>\u003ctd>Rough old caps\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shell-to-floor weld\u003c/td>\u003ctd>Visual, surface method, leak test\u003c/td>\u003ctd>Cracks, leak paths\u003c/td>\u003ctd>Does not measure strength\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Floor lap welds\u003c/td>\u003ctd>Vacuum box or tracer gas\u003c/td>\u003ctd>Through-thickness leaks\u003c/td>\u003ctd>Flaws that do not leak\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Nozzle reinforcing pads\u003c/td>\u003ctd>Air test through the tell-tale hole\u003c/td>\u003ctd>Leaks in pad welds\u003c/td>\u003ctd>Lack of fusion that is still tight\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Removed lug areas\u003c/td>\u003ctd>Magnetic particle or penetrant\u003c/td>\u003ctd>Surface cracks and tears\u003c/td>\u003ctd>Depth of any crack\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ask for examination early in each course. If the first vertical seams show repeated lack of fusion, the cause can be corrected before the other seams repeat it. Join the weld map to the old plate numbers, because a crack at a new weld in one old plate may be a warning about its sister plates.\u003c/p>"
    },
    {
      "heading": "Receiving plates: reject before you weld",
      "html": "\u003cp>Transport damage is found at the laydown yard or at fit-up, and the yard is cheaper. Lay each plate on level supports and compare its number with the dispatch list. Check the curve with a template cut to the shell radius. Flat spots near the edges turn into peaking at the vertical seams later.\u003c/p>\u003cp>Blast or clean the edges that will be welded, then look for lamination lines, gouges and hardened cut surfaces. Ultrasonic testing along the edge strip can show laminations that would open under welding heat. Measure any grinding at old lug positions, because a smooth hollow still removes thickness.\u003c/p>\u003cp>Sort plates into three piles: accept, repair with an agreed method, and replace. Record new plates by heat number at the same time. Mixing them into the old stack without marks destroys the material history that made the tank worth buying.\u003c/p>"
    },
    {
      "heading": "Water test, settlement and the new file",
      "html": "\u003cp>A reconstructed tank should be planned with a full water test. The testing chapter of the standard states the level, hold period and any exemption that could apply. The test proves strength and foundation together. Check water quality, water temperature against plate toughness, disposal permit and venting before the hose is connected.\u003c/p>\u003cp>Read shell settlement at evenly spaced points before filling, at stages during filling, at full level and after emptying. Stop if readings diverge between neighbouring points, or if a weld weeps. A leak found at quarter height is a minor repair, and it is a very good reason not to jump to full.\u003c/p>\u003cul>\u003cli>Old and new nameplate data, with the reconstruction details the standard requires.\u003c/li>\u003cli>Plate map showing reused, replaced and rejected pieces.\u003c/li>\u003cli>Thickness survey, design calculation and toughness assessment.\u003c/li>\u003cli>Welding procedures, welder records and examination reports by weld number.\u003c/li>\u003cli>Repairs and repeat examinations.\u003c/li>\u003cli>Water test log and settlement table.\u003c/li>\u003cli>A new baseline thickness set, because the next inspection interval starts here.\u003c/li>\u003c/ul>\u003cp>The baseline is often forgotten. Shell readings taken at the old site still count as history, but the pad, coating, product and climate have changed. Do not carry the old corrosion rate forward without a reason written beside it.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a relocated tank treated as a new tank?",
      "a": "Not quite. API 653 has its own reconstruction requirements and calls on API 650 for much of the new work. Used plates are judged on measured thickness and known properties, while new parts follow current construction rules."
    },
    {
      "q": "Can the old floor be reused?",
      "a": "It is possible in principle, but floors carry underside pitting, lap welds and cutting damage. Many projects fit a new one. If reuse is proposed, scan the plates, examine both faces and compare the cost with new steel."
    },
    {
      "q": "Is a hydrostatic test always needed?",
      "a": "Plan for one after reconstruction. If anyone proposes an exemption, ask for the clause in the governing edition and the engineer's written reasoning."
    },
    {
      "q": "What if there are no material certificates?",
      "a": "The standard has routes for unknown materials, normally using conservative stress values or samples and tests. Find out before purchase, since it can reduce the permitted fill height."
    },
    {
      "q": "Who approves the reconstruction?",
      "a": "The owner, a storage tank engineer and an authorized tank inspector each have a part, and the local authority may add a permit. Fix the names and hold points before dismantling."
    },
    {
      "q": "Can ultrasonic testing replace radiography on shell welds?",
      "a": "Current construction rules allow it under set conditions, including a qualified procedure and recorded data. Confirm that the contract edition and the owner accept it before the crew arrives."
    }
  ],
  "related": [
    "/above-ground",
    "/tanks/soil-side-corrosion-on-tank-floors-and-detection"
  ],
  "references": [
    {
      "label": "API Standard 653, public 2003 copy incorporated by reference in US federal rules (check the current edition before use)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.653.2003.pdf"
    },
    {
      "label": "US EPA: what is a field-constructed container",
      "url": "https://www.epa.gov/oil-spills-prevention-and-preparedness-regulations/what-field-constructed-container"
    },
    {
      "label": "US EPA: SPCC guidance, chapter 7, inspection, evaluation and testing (PDF)",
      "url": "https://www.epa.gov/sites/default/files/2014-04/documents/7_inspectionsevaluation_testing_2014.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://tank-inspection-resource.vercel.app/tanks/tank-relocation-and-reerection-ndt-rules" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://tank-inspection-resource.vercel.app/tanks/tank-relocation-and-reerection-ndt-rules", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
