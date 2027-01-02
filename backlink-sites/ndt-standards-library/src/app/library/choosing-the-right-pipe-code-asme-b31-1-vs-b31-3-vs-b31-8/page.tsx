// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-standards-library",
  "path": "/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8",
  "title": "ASME B31.1 vs B31.3 vs B31.8: Choosing a Piping Code",
  "description": "Pick ASME B31.1, B31.3 or B31.8 by service and facility, then see how weld examination extent, sampling and US pipeline rules differ between them.",
  "h1": "Choosing between ASME B31.1, B31.3 and B31.8",
  "summary": "B31.1 serves power and boiler external piping, B31.3 serves process plants such as refineries and chemical works, and B31.8 serves gas transmission and distribution. The choice follows service, facility and jurisdiction. It then fixes examination extent and acceptance limits, which differ between the three and should never be mixed on one report.",
  "offer": "consulting",
  "handoff": "Help from outside is worth having when a site has several B31 codes side by side, or when procedures and sampling lots are disputed. A piping inspection consultant or NDT Level III can review the line list, examination extent and acceptance references.",
  "sections": [
    {
      "heading": "Start with what the pipe does",
      "html": "\u003cp>ASME B31.1 is the Power Piping code, B31.3 is the Process Piping code and B31.8 covers gas transmission and distribution piping systems. Choose by the service and the facility: power generating stations and boiler external piping point to B31.1, refineries and chemical or pharmaceutical plants to B31.3, and gas pipelines and distribution to B31.8. The owner, the regulator and the jurisdiction can override a habit, so confirm the choice in writing.\u003c/p>\u003cp>The reader in mind is an engineer or inspection lead who must name the code on a line list and then plan weld examination. ASME is the American Society of Mechanical Engineers. RT is radiographic testing and UT is ultrasonic testing.\u003c/p>"
    },
    {
      "heading": "Scope side by side",
      "html": "\u003cp>The summaries below paraphrase ASME's own B31 series description. The full scope and exclusions sit at the front of each code.\u003c/p>\u003ctable>\u003ccaption>Which B31 section fits which system\u003c/caption>\u003cthead>\u003ctr>\u003cth>Code\u003c/th>\u003cth>Typical facilities\u003c/th>\u003cth>Points to check at the boundary\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>B31.1\u003c/td>\u003ctd>Electric power generating stations, industrial steam and heating plant, boiler external piping\u003c/td>\u003ctd>Where Section I of the boiler code ends and B31.1 design rules take over\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B31.3\u003c/td>\u003ctd>Petroleum refineries; chemical, pharmaceutical and related plants\u003c/td>\u003ctd>Fluid service category for each line\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B31.8\u003c/td>\u003ctd>Gas transmission, gathering and distribution\u003c/td>\u003ctd>Regulatory jurisdiction, location class and station piping\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B31.4 (for contrast)\u003c/td>\u003ctd>Pipeline transport of liquids and slurries\u003c/td>\u003ctd>Liquid lines leaving a plant fence\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A liquid line and a gas line crossing the same right of way can fall under different codes. So can two steam lines on one site if one serves a power block and one a process unit. Draw the code break on the piping and instrumentation diagram and on the isometrics, with the flange or weld number where it happens.\u003c/p>"
    },
    {
      "heading": "Examination under B31.3",
      "html": "\u003cp>B31.3 sorts work by fluid service. Category D is the lower-hazard group, Category M covers highly toxic fluids, and there are further provisions for high pressure and high purity service. Lines not placed elsewhere are Normal Fluid Service.\u003c/p>\u003cp>For Normal Fluid Service, paragraph 341.4.1 calls for random radiography or ultrasonic examination of not less than 5 percent of circumferential butt and miter groove welds, alongside visual examination as the code sets out. Higher-hazard or severe cyclic duties require more. The owner can always specify more than the minimum. Check the paragraph and percentages in the edition on your project.\u003c/p>\u003cp>Sampling carries a consequence that budgets often miss. When a randomly selected weld fails, the code's progressive sampling rules require more welds from the same lot to be examined. Define lots by welder and time period so that a rejection does not open up the whole project.\u003c/p>\u003cp>\u003cstrong>Example (illustrative).\u003c/strong> A lot holds 60 circumferential butt welds by three welders, 20 each. Five percent of 60 is 3 welds, so one from each welder. If one welder's weld is rejected, the extra samples are drawn from that welder's work in the lot as the code's progressive examination rules describe, and the clean results of the others do not clear it.\u003c/p>"
    },
    {
      "heading": "Examination under B31.1",
      "html": "\u003cp>B31.1 ties the required examination to weld type, pipe size, wall thickness and design temperature and pressure, set out in its examination table (Table 136.4 in recent editions). High-temperature, high-pressure steam lines can require full volumetric examination of butt welds where an otherwise similar low-energy water line needs visual examination only.\u003c/p>\u003cp>This page does not reproduce that table. Enter your line's design temperature, pressure, nominal size and wall into the table in your licensed copy, and record the row used against the line number. A line list that already holds design conditions makes this quick and auditable.\u003c/p>\u003cp>Creep-range power piping also has in-service concerns that construction examination does not address. Girth welds, seam-welded hot reheat pipe and high-chromium steel welds often appear in owner inspection programmes with ultrasonic, replication and hardness checks defined separately from B31.1 construction rules.\u003c/p>"
    },
    {
      "heading": "Examination under B31.8 and federal pipeline rules",
      "html": "\u003cp>In the United States, gas pipelines are also governed by federal safety regulation in 49 CFR Part 192, which is law whatever the contract says. Section 192.243 sets minimum percentages of each day's field butt welds to be nondestructively tested, where that section applies.\u003c/p>\u003ctable>\u003ccaption>Minimum girth weld testing in 49 CFR 192.243(d)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Minimum share tested\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Class 1, not offshore\u003c/td>\u003ctd>10 percent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Class 2\u003c/td>\u003ctd>15 percent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Class 3 and 4, major or navigable river crossings, offshore, rail and public road rights-of-way\u003c/td>\u003ctd>100 percent, or at least 90 percent where 100 percent is impracticable\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipeline tie-ins, including replacement sections\u003c/td>\u003ctd>100 percent\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The same section requires written procedures for interpretation and trained, qualified test personnel. Liquid pipelines have a parallel rule in 49 CFR Part 195. Outside the United States, apply the national pipeline law in place of these figures.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> A welder completes 22 girth welds in one day in a Class 2 location. Fifteen percent of 22 is 3.3, so at least 4 welds are tested. If the same crew welded two tie-ins, both of those are tested in full as well.\u003c/p>"
    },
    {
      "heading": "Acceptance criteria do not travel between codes",
      "html": "\u003cp>B31.1, B31.3 and pipeline work each point to their own acceptance limits. Porosity, slag length and incomplete penetration allowances differ. Pipeline girth welds are commonly accepted to API Standard 1104 where the regulation and company specification invoke it, while plant piping follows the tables and references in its own B31 section.\u003c/p>\u003cp>A technician moving between jobs in one week can easily apply yesterday's limits. Print the code, edition and acceptance reference on the report header and on the technique sheet. Make the procedure number unique to each code so that the wrong one cannot be picked up by accident.\u003c/p>\u003cp>Where UT replaces RT, each code has its own conditions, including acceptance rules that may differ from workmanship radiography. Agree them with the owner before work starts, not after the first rejection.\u003c/p>"
    },
    {
      "heading": "A selection procedure that survives audit",
      "html": "\u003col>\u003cli>List every line with fluid, design pressure, design temperature and facility.\u003c/li>\u003cli>Identify the jurisdiction and any regulation that names a code.\u003c/li>\u003cli>Assign the B31 section and edition, and the fluid service category where B31.3 applies.\u003c/li>\u003cli>Mark code breaks on drawings.\u003c/li>\u003cli>Derive examination extent and acceptance from that section and the owner specification.\u003c/li>\u003cli>Record who approved the decision and when.\u003c/li>\u003c/ol>\u003cp>Edition matters as much as section. Many jurisdictions adopt a particular edition or state how the contract date fixes it. Write the edition on the line list and revisit it when scope is added years later.\u003c/p>"
    },
    {
      "heading": "Reading the line list: a worked classification",
      "html": "\u003cp>The plant below is invented to show how one site can need three codes. A gas processing facility receives raw gas from a gathering system, treats it, burns some of it in a steam boiler that drives a turbine, and sends treated gas to a transmission line.\u003c/p>\u003ctable>\u003ccaption>Code assignment for an illustrative gas plant\u003c/caption>\u003cthead>\u003ctr>\u003cth>Line\u003c/th>\u003cth>Duty\u003c/th>\u003cth>Likely code\u003c/th>\u003cth>Open question\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Gathering line to inlet valve\u003c/td>\u003ctd>Gas gathering\u003c/td>\u003ctd>B31.8\u003c/td>\u003ctd>Does federal or state regulation apply?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inlet separator to amine unit\u003c/td>\u003ctd>Process service in the plant\u003c/td>\u003ctd>B31.3\u003c/td>\u003ctd>Fluid service category with sour gas\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Boiler feedwater and main steam\u003c/td>\u003ctd>Power and steam generation\u003c/td>\u003ctd>B31.1\u003c/td>\u003ctd>Which welds are boiler external piping?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Treated gas meter run to pipeline\u003c/td>\u003ctd>Transmission\u003c/td>\u003ctd>B31.8\u003c/td>\u003ctd>Where exactly is the ownership break?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Condensate export\u003c/td>\u003ctd>Liquid transport\u003c/td>\u003ctd>B31.4\u003c/td>\u003ctd>Plant fence or custody point?\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The open questions in the last column are the real work. Each belongs to the owner, and each changes the inspection plan. Send them out before isometrics are issued for fabrication, because a change of code after welding can mean retrospective examination of joints that are already insulated.\u003c/p>"
    },
    {
      "heading": "Planning the examination budget without guessing",
      "html": "\u003cp>Estimate weld examination from a weld count by line and code, not from a single project-wide percentage. For each line record the number of butt, socket, branch and fillet welds, the required method for each and any extra the owner has asked for. Then apply the sampling rule of that code to its own lots.\u003c/p>\u003cp>\u003cstrong>Example (illustrative figures).\u003c/strong> A unit has 400 circumferential butt welds in Normal Fluid Service, 80 in Category M service and 50 in high-energy steam. At the B31.3 minimum of 5 percent, the first group needs 20 volumetric examinations before any progressive sampling. The other two groups follow their own rules, which can be far more demanding, and must not be averaged into the first.\u003c/p>\u003cp>Add allowance for rejects. If a contractor expects one weld in twenty to need follow-up sampling, the schedule should show the technician days for it. Track the rejection rate by welder weekly, since a rising trend is cheaper to correct at week two than at handover.\u003c/p>\u003ctable>\u003ccaption>Records that prove the code was followed\u003c/caption>\u003cthead>\u003ctr>\u003cth>Record\u003c/th>\u003cth>Shows\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Line list with code and edition\u003c/td>\u003ctd>The basis of every later decision\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld map with welder identity\u003c/td>\u003ctd>Which welds formed each lot\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sampling log\u003c/td>\u003ctd>How examined welds were selected\u003c/td>\u003c/tr>\u003ctr>\u003ctd>NDT reports\u003c/td>\u003ctd>Result against the named acceptance clause\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Repair and extra-sample log\u003c/td>\u003ctd>That progressive rules were applied\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Mistakes that lead to rework",
      "html": "\u003cp>These errors appear often enough to check for at the start:\u003c/p>\u003cul>\u003cli>Applying one percentage to every line on the project regardless of service\u003c/li>\u003cli>Examining only the easiest welds, so the sample cannot be called random\u003c/li>\u003cli>Welding a code break with no note of which side's rules govern it\u003c/li>\u003cli>Quoting an acceptance value from a different B31 section in the procedure\u003c/li>\u003cli>Leaving pressure testing to stand in for missing examination\u003c/li>\u003c/ul>\u003cp>Random selection should be made by someone other than the welder or the production supervisor, and the method of selection should be written down. An auditor will ask how weld 17 came to be chosen, and 'the technician picked it' is a weak answer.\u003c/p>"
    },
    {
      "heading": "When the code changes after welding has started",
      "html": "\u003cp>Reclassification does happen. An owner may move a utility line into a higher fluid service after a hazard review, or an authority may point out that steam piping previously built as process pipe belongs with the boiler. Stop and list what is already welded. For each joint, compare the examination performed with what the new code requires, including acceptance limits and the material records behind it.\u003c/p>\u003cp>Where the gap can be closed by further examination, write a retrospective plan with access and insulation removal costed in. Where it cannot, for instance a missing in-process check that can no longer be observed, the owner has to decide the disposition and record it. Do not relabel old reports with the new code number; issue new evaluations that state what was reviewed, against which clause and on what date.\u003c/p>"
    },
    {
      "heading": "In-service work is a different book",
      "html": "\u003cp>B31 sections are mainly construction codes, with B31.8 also addressing operation. Once a plant line is in service, inspection in refining and chemical sites commonly follows API 570 and the owner's programme, and boiler and power plant piping follow jurisdiction and owner rules. Do not plan a turnaround thickness survey from a construction examination table.\u003c/p>\u003cp>For repairs, the in-service code usually calls back to the construction code for welding and examination details, with some alternatives. Name both on the repair package: the code authorising the repair and the one supplying the acceptance limits.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Which code applies to steam piping in a refinery?",
      "a": "It depends on what the steam system is. Process unit steam distribution is often designed to B31.3, while piping belonging to a power boiler or generating plant follows B31.1. The owner specification and jurisdiction decide."
    },
    {
      "q": "Is 5 percent radiography enough for a toxic line?",
      "a": "Do not assume so. The 5 percent figure belongs to Normal Fluid Service. Category M and other severe duties carry stricter examination, and the owner may require more still."
    },
    {
      "q": "Does B31.8 replace federal pipeline regulation?",
      "a": "No. Where 49 CFR Part 192 applies, its requirements are legal obligations and the consensus code is used alongside them to the extent the regulation allows."
    },
    {
      "q": "Can one welder lot cover two B31 codes?",
      "a": "Keep lots separate by code. Sampling rules, acceptance limits and follow-up actions differ, and mixed lots make progressive sampling impossible to demonstrate."
    },
    {
      "q": "Who chooses the piping code for a new facility?",
      "a": "The owner normally sets it in the design basis, informed by the law in that location. The designer applies it and should flag any line whose service does not fit."
    }
  ],
  "related": [
    "/library/aws-d1-1-vs-aws-d1-5-vs-aws-d1-6-pick-the-correct-code",
    "/library/asme-section-viii-div-2-vs-div-1-ndt-comparison",
    "/asme",
    "/api"
  ],
  "references": [
    {
      "label": "ASME B31 series overview brochure",
      "url": "https://www.asme.org/getmedia/59f42a55-1d04-498e-babb-94f2a456654b/B31_Brochure_2018-03-30-compressed.pdf"
    },
    {
      "label": "49 CFR 192.243 nondestructive testing (Cornell LII)",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.243"
    },
    {
      "label": "ASME B31.3-2022 table of contents",
      "url": "https://www.asme.org/getmedia/2d6bec7b-1177-4ee1-82ea-e5d5a86abab7/B31-3_2022_ToC.pdf"
    },
    {
      "label": "PHMSA interpretation citing ASME B31.3 341.4.1 (5 percent minimum)",
      "url": "https://www.phmsa.dot.gov/node/72971"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-standards-library.vercel.app/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-standards-library.vercel.app/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
