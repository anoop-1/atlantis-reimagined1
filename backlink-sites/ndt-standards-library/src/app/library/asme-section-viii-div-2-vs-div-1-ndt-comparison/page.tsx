// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-standards-library",
  "path": "/library/asme-section-viii-div-2-vs-div-1-ndt-comparison",
  "title": "ASME VIII Division 1 vs Division 2: NDT Differences",
  "description": "How ASME Section VIII Divisions 1 and 2 set examination extent, joint efficiency, ultrasonic options and records, with a worked shell thickness example.",
  "h1": "ASME Section VIII Division 2 versus Division 1 for NDT planning",
  "summary": "Division 1 links radiography extent to a design joint efficiency, with mandatory cases for certain services and materials. Division 2 assigns examination through groups defined in Part 7 and relies on fuller design analysis. Both use ASME Section V for methods. Read the edition on the order, then map each joint to its rule before fabrication.",
  "offer": "consulting",
  "handoff": "Outside help is useful when a shop moves from Division 1 to Division 2 work or proposes ultrasonics instead of radiography. An NDT Level III can write and demonstrate the procedures and check the examination plan against the design documents.",
  "sections": [
    {
      "heading": "What actually differs",
      "html": "\u003cp>Division 1 of ASME Section VIII ties the amount of volumetric examination to a joint efficiency that the designer chooses, subject to mandatory cases. Division 2 ties examination to the material, weld type and service through a classification of examination groups, and expects more detailed design analysis in return for its design rules. For the NDT planner the practical result is that Division 1 jobs are read from the drawing's radiography extent, while Division 2 jobs are read from the examination requirements in Part 7.\u003c/p>\u003cp>This comparison is for the inspection coordinator or Level III who receives a vessel order and has to turn it into a test plan. ASME is the American Society of Mechanical Engineers. RT means radiographic testing, UT ultrasonic testing, MT magnetic particle testing and PT penetrant testing.\u003c/p>"
    },
    {
      "heading": "The Division 1 logic: efficiency buys thickness",
      "html": "\u003cp>In Division 1, paragraph UW-12 and its table give a joint efficiency, E, that depends on the joint type and the degree of radiographic examination. For a Type 1 butt joint the familiar values are 1.00 with full radiography, 0.85 with spot radiography and 0.70 with none. A lower E makes the required wall thicker.\u003c/p>\u003cp>UW-11 lists where full radiography is not optional. Butt welds in vessels for lethal service are the best known case; the user or designated agent decides whether contents are lethal. Other triggers depend on material and thickness, so read UW-11 and the material part (such as UCS for carbon and low-alloy steel) for the job. Spot examination rules sit in UW-52.\u003c/p>\u003cp>\u003cstrong>Example (illustrative figures).\u003c/strong> A cylindrical shell has a design pressure P of 2.0 MPa, inside radius R of 750 mm and an assumed allowable stress S of 138 MPa. The thin-wall circumferential stress formula in UG-27 is t = PR / (SE - 0.6P), before corrosion allowance.\u003c/p>\u003ctable>\u003ccaption>Effect of joint efficiency on required shell thickness (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Radiography\u003c/th>\u003cth>E\u003c/th>\u003cth>SE - 0.6P (MPa)\u003c/th>\u003cth>Required t (mm)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Full\u003c/td>\u003ctd>1.00\u003c/td>\u003ctd>136.8\u003c/td>\u003ctd>10.96\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Spot\u003c/td>\u003ctd>0.85\u003c/td>\u003ctd>116.1\u003c/td>\u003ctd>12.92\u003c/td>\u003c/tr>\u003ctr>\u003ctd>None\u003c/td>\u003ctd>0.70\u003c/td>\u003ctd>95.4\u003c/td>\u003ctd>15.72\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The numerator is 2.0 x 750 = 1500 in every row. Dropping from full to spot radiography adds about 2 mm of wall before corrosion allowance and plate rounding. That trade is why the radiography extent is a design input and cannot be changed on the shop floor without redoing the calculation.\u003c/p>"
    },
    {
      "heading": "The Division 2 logic: classes of vessel and examination groups",
      "html": "\u003cp>Division 2 was completely rewritten for its 2007 edition. It carries explicit analysis rules in Part 5, including protection against plastic collapse and fatigue assessment, which Division 1 does not set out in the same way. Part 7 holds the inspection and examination requirements.\u003c/p>\u003cp>Part 7 groups welded joints by factors such as material group, thickness and weld category, and assigns each group an extent of volumetric and surface examination linked to the weld joint efficiency used in design. This page does not reproduce the tables or their percentages. Open Part 7 of the edition on the order and record the examination group for every seam before writing the plan.\u003c/p>\u003cp>The Manufacturer's Design Report and the User's Design Specification are central documents in Division 2. The user states service conditions, including cyclic and lethal service, and those statements can change what examination is required. If the specification is silent on something that affects NDT, raise it before fabrication starts.\u003c/p>"
    },
    {
      "heading": "Method selection on the two routes",
      "html": "\u003cp>Both divisions call up ASME Section V for examination methods and the division's own rules for acceptance. Section V tells the technician how to examine; Section VIII says where, how much and what passes.\u003c/p>\u003cp>UT can replace RT in defined circumstances in both divisions, with conditions on equipment, data recording and personnel. Computer-based phased array or time-of-flight diffraction set-ups with stored raw data are commonly what those conditions point toward. Confirm the paragraph and conditions in the edition on the order, and get the Authorized Inspector's agreement to the procedure before welding is complete.\u003c/p>\u003ctable>\u003ccaption>Questions to settle before quoting or planning\u003c/caption>\u003cthead>\u003ctr>\u003cth>Topic\u003c/th>\u003cth>Division 1\u003c/th>\u003cth>Division 2\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>What drives volumetric extent\u003c/td>\u003ctd>Joint efficiency chosen in design, plus mandatory cases\u003c/td>\u003ctd>Examination group and joint efficiency under Part 7\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Where acceptance criteria live\u003c/td>\u003ctd>Mandatory appendices and UW rules\u003c/td>\u003ctd>Part 7 and related rules\u003c/td>\u003c/tr>\u003ctr>\u003ctd>User input\u003c/td>\u003ctd>Service declarations such as lethal service\u003c/td>\u003ctd>User's Design Specification\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fatigue screening\u003c/td>\u003ctd>Not set out as in Division 2\u003c/td>\u003ctd>Part 5 rules may flag fatigue-sensitive details\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ultrasonics in lieu of radiography\u003c/td>\u003ctd>Permitted with stated conditions\u003c/td>\u003ctd>Permitted with stated conditions\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Hydrostatic test and the design margin",
      "html": "\u003cp>A public Oak Ridge National Laboratory comparison of the 2021 edition reports that the Division 2 minimum hydrostatic test is 1.25 times the maximum allowable working pressure multiplied by a stress ratio, against 1.3 times the maximum allowable working pressure for Division 1, which the code also adjusts by a stress ratio. Earlier editions used different factors. The same report notes that both divisions limit allowable stress to no more than two thirds of yield.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> For a vessel with a maximum allowable working pressure of 2.0 MPa and a stress ratio of 1.00 at test temperature, the Division 2 figure is 1.25 x 2.0 = 2.50 MPa and the Division 1 figure is 1.3 x 2.0 = 2.60 MPa. Real ratios depend on materials and temperature, so use the code formula.\u003c/p>\u003cp>A pressure test is not a substitute for weld examination. A planar flaw can survive a single test and grow in service, which is why the NDT extent and the test are separate requirements. Plan surface examinations that the code places after the test, if any, as separate steps on the traveller.\u003c/p>"
    },
    {
      "heading": "Planning the NDT for each route",
      "html": "\u003cp>A workable sequence for either division:\u003c/p>\u003col>\u003cli>Confirm division, edition and any user specification in writing.\u003c/li>\u003cli>Mark every welded joint with its category (A, B, C, D) on a weld map.\u003c/li>\u003cli>For Division 1, write the UW-11 and UW-12 radiography extent against each seam; for Division 2, write the examination group.\u003c/li>\u003cli>Add surface examination requirements for nozzles, attachments, overlay and repairs.\u003c/li>\u003cli>Fix the timing relative to post-weld heat treatment, since some materials require examination after it.\u003c/li>\u003cli>Agree procedures and personnel qualification with the Authorized Inspector.\u003c/li>\u003c/ol>\u003cp>Nozzle and attachment welds deserve their own lines. Their geometry often limits RT, and UT coverage depends on access from the shell or nozzle bore. A scan plan that shows beam coverage of the weld and heat-affected zone, drawn before fabrication, exposes dead zones while the design can still change.\u003c/p>"
    },
    {
      "heading": "Records the data report depends on",
      "html": "\u003cp>The vessel's data report and the manufacturer's quality control system rely on NDT records that trace each result to a joint. Radiographs or digital images, UT raw data where required, technique sheets, calibration checks and repair history should all carry the same joint numbers as the weld map.\u003c/p>\u003cp>Personnel qualification follows the division's rules, which refer to employer written practices or central certification schemes. Read the applicable paragraph, because accepted standards and editions are named there. Keep certificates and vision test records current for the dates of examination.\u003c/p>\u003cp>Partial records cause more delay at the end of a job than bad welds. Check the file against the weld map weekly so that a missing shot or an unsigned sheet is found while the joint is still accessible.\u003c/p>\u003ctable>\u003ccaption>Minimum content of a joint record\u003c/caption>\u003cthead>\u003ctr>\u003cth>Field\u003c/th>\u003cth>Why the reviewer needs it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Joint number and category\u003c/td>\u003ctd>Links the result to the design rule\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Welder or operator identity\u003c/td>\u003ctd>Supports tracing of repeat defects\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Procedure and revision\u003c/td>\u003ctd>Shows the technique was approved\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Extent examined, with start and end points\u003c/td>\u003ctd>Proves spot or partial coverage\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Indications, disposition and repair number\u003c/td>\u003ctd>Shows closure\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "A worked planning walk-through",
      "html": "\u003cp>The following job is invented. A shop receives an order for a horizontal carbon steel separator, 1,500 mm inside diameter, with two elliptical heads, three nozzles above 100 mm size and a saddle support. The purchase order names Division 1 and says 'spot radiography'.\u003c/p>\u003cp>The planner first asks the user to confirm whether the service is lethal. It is not, but it contains sour water, so the specification adds hardness limits and surface examination after heat treatment. Next the planner checks the drawing: the longitudinal seam was calculated with the spot efficiency, and the head-to-shell seams with the same. Each seam therefore needs its spot increments, placed where the Inspector directs, including welder coverage.\u003c/p>\u003cp>The nozzle welds are outside spot radiography altogether. Their examination comes from the drawing and the user specification, here MT of the completed attachment welds. The saddle-to-shell welds receive visual examination and MT on the termination points, because the owner asked for it.\u003c/p>\u003ctable>\u003ccaption>Draft test plan for the example separator (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Weld\u003c/th>\u003cth>Category\u003c/th>\u003cth>Method\u003c/th>\u003cth>Basis\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Shell long seam\u003c/td>\u003ctd>A\u003c/td>\u003ctd>Spot RT\u003c/td>\u003ctd>Design efficiency\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Head-to-shell seams\u003c/td>\u003ctd>B\u003c/td>\u003ctd>Spot RT\u003c/td>\u003ctd>Design efficiency\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Nozzle to shell\u003c/td>\u003ctd>D\u003c/td>\u003ctd>MT after welding\u003c/td>\u003ctd>User specification\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Saddle wear plate fillets\u003c/td>\u003ctd>Attachment\u003c/td>\u003ctd>Visual and MT at ends\u003c/td>\u003ctd>Owner request\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Repair areas\u003c/td>\u003ctd>As found\u003c/td>\u003ctd>Original method plus surface check\u003c/td>\u003ctd>Procedure\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Had the same order cited Division 2, the planner would begin with the User's Design Specification and assign examination groups before preparing any such table.\u003c/p>"
    },
    {
      "heading": "Where plans go wrong at the change from one division to the other",
      "html": "\u003cp>A shop experienced in Division 1 tends to carry over habits. It books radiography by seam length, treats nozzle welds as visual items and leaves ultrasonic examination to a late decision. On a Division 2 order each of those can be wrong, because the examination group may call for volumetric and surface checks on joints the shop never shot before, and access for a probe has to be designed in.\u003c/p>\u003cp>Review three things at contract review: whether thickness allows a sensible ultrasonic scan from the available surfaces, whether the surface finish and weld caps permit coupling, and whether calibration blocks of the right material and curvature exist. Ordering a block late can hold a vessel for weeks, long after the welding is finished.\u003c/p>\u003cp>Also agree how indications will be recorded. Stored scan data is only useful if the file names, joint numbers and encoder zero positions let another person reopen the scan and find the same spot on the vessel.\u003c/p>"
    },
    {
      "heading": "Choosing between the divisions is a design decision",
      "html": "\u003cp>Division 2 tends to pay off where wall thickness, high pressure, expensive alloy or cyclic service make the analysis worthwhile. Division 1 is often simpler for moderate duty. The NDT planner does not choose the division, but should tell the designer early when a joint cannot be examined to the extent the chosen efficiency or examination group assumes.\u003c/p>\u003cp>Never transfer an acceptance value or an extent from one division to the other because the shop is used to it. Quote the paragraph number from the licensed copy in the procedure, and re-check it when the edition on the purchase order changes.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does Division 2 require more radiography than Division 1?",
      "a": "Not as a blanket rule. The extent follows the examination group and joint efficiency, and ultrasonic examination may be permitted with conditions. Compare the two for the actual material, thickness and service."
    },
    {
      "q": "Can a Division 1 vessel skip radiography completely?",
      "a": "Some designs may use the no-radiography joint efficiency and accept a thicker wall, but UW-11 and the material rules make examination mandatory in many cases. Check those before assuming it is allowed."
    },
    {
      "q": "Who decides whether service is lethal?",
      "a": "The user or the designated agent makes that determination and states it. The manufacturer then applies the code requirements that follow from it."
    },
    {
      "q": "Which document describes how to do the UT or RT?",
      "a": "ASME Section V gives the methods, as invoked by Section VIII. Acceptance standards and extent come from the division being built to."
    },
    {
      "q": "Can spot radiography results be used to accept a whole seam?",
      "a": "Spot rules accept or reject increments of weld through defined sampling and follow-up shots. Apply the UW-52 process rather than treating one good film as proof of the whole seam."
    }
  ],
  "related": [
    "/library/european-pressure-equipment-directive-ped-ndt-rules",
    "/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8",
    "/asme",
    "/guides/written-practice-procedure-acceptance"
  ],
  "references": [
    {
      "label": "ORNL report comparing 2007 and 2021 Section V and Section VIII",
      "url": "https://info.ornl.gov/sites/publications/Files/Pub175791.pdf"
    },
    {
      "label": "National Board: worked example of Table UW-12 efficiencies and lethal service radiography",
      "url": "https://www.nationalboard.org/PrintPage.aspx?NewsPageID=144"
    },
    {
      "label": "US Department of Energy report comparing EN 13445 and ASME VIII Division 1",
      "url": "https://www.energy.gov/sites/default/files/2024-08/Report%20-%20EN%2013445,%20ASME%20VIII%20Div.1%20Comparison.pdf"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-standards-library.vercel.app/library/asme-section-viii-div-2-vs-div-1-ndt-comparison" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-standards-library.vercel.app/library/asme-section-viii-div-2-vs-div-1-ndt-comparison", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
