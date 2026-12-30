// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "manufacturing-ndt-quality",
  "path": "/practices/first-article-inspection-fai-with-ndt-integration",
  "title": "First Article Inspection With NDT Built In (AS9102)",
  "description": "How to put NDT into an AS9102 first article inspection: where it goes on the forms, technique approval, sequence, supplier checks and partial FAI triggers.",
  "h1": "First Article Inspection With NDT Built In",
  "summary": "Treat NDT as part of the first article, not as a certificate added at the end. List each NDT requirement as a characteristic, record the process and source under special processes, and prove that the approved technique covers the first real part. Reopen the affected portion when the design, process, source, location or inspection technique changes, or production lapses.",
  "offer": "consulting",
  "handoff": "An independent Level III review is worth having when the first article depends on an NDT technique nobody in the team can assess, or when a new NDT supplier must be checked before the first part is released.",
  "sections": [
    {
      "heading": "The gap between a full FAI file and a proven process",
      "html": "\u003cp>This guide is for the manufacturing quality engineer compiling a first article inspection, or FAI, on a part with NDT notes. The dimensional work is usually careful. Each drawing number is ballooned and measured. The NDT appears as one line: \"MT certificate attached.\"\u003c/p>\u003cp>That line shows somebody issued a certificate. It does not show that the correct areas were tested, at the correct stage, with a technique able to find the stated flaw. The purpose of a first article is to show that the planned production process can make a conforming part. If NDT is one of the processes, its set-up has to be shown as well.\u003c/p>\u003cp>AS9102 is the common aerospace standard for this work. Other industries use their own first-article forms, and the logic below still applies. Check the edition and customer clause in your contract, since customers often add requirements.\u003c/p>"
    },
    {
      "heading": "Where NDT belongs on the three AS9102 forms",
      "html": "\u003cp>General Dynamics Land Systems publishes a field guide to the Revision C forms for its suppliers. Form 1 identifies the part and assembly and says whether the inspection is full or partial. Form 2 covers materials, special processes and functional tests. Form 3 lists each design characteristic with its requirement and result. The guide does not mention NDT by name, so the placement here is a practical reading. Confirm it with your customer.\u003c/p>\u003ctable>\u003ccaption>Placing NDT evidence on the forms\u003c/caption>\u003cthead>\u003ctr>\u003cth>Form\u003c/th>\u003cth>NDT entry\u003c/th>\u003cth>Evidence behind it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Form 1\u003c/td>\u003ctd>Lower-level parts and their FAI references; full or partial, with reason\u003c/td>\u003ctd>FAI reports for castings, forgings or welded details\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Form 2\u003c/td>\u003ctd>Process name, specification and revision, supplier and code, customer approval status, certificate number\u003c/td>\u003ctd>Purchase order, approval listing, certificate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Form 3\u003c/td>\u003ctd>Each NDT drawing note or zone as its own characteristic, with acceptance limit and result\u003c/td>\u003ctd>Technique sheet, coverage map, inspection report\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Attachments\u003c/td>\u003ctd>Items the forms cannot carry\u003c/td>\u003ctd>Procedure approval, raw data reference, demonstration record\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Split compound notes. A note that reads \"100% FPI per specification A, accept to grade B, zone C to grade A\" contains at least three things to verify: extent, general limit and zone limit. One balloon with \"accept\" beside it hides whether anyone looked at zone C.\u003c/p>\u003ctable>\u003ccaption>Example: splitting one drawing note\u003c/caption>\u003cthead>\u003ctr>\u003cth>Balloon\u003c/th>\u003cth>Requirement\u003c/th>\u003cth>Result to record\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>41a\u003c/td>\u003ctd>Penetrant test on all surfaces\u003c/td>\u003ctd>Accept; no areas masked; report number\u003c/td>\u003c/tr>\u003ctr>\u003ctd>41b\u003c/td>\u003ctd>General limit, grade B\u003c/td>\u003ctd>Accept; no relevant indications recorded\u003c/td>\u003c/tr>\u003ctr>\u003ctd>41c\u003c/td>\u003ctd>Zone C limit, grade A\u003c/td>\u003ctd>Accept; zone C examined separately, shown on map\u003c/td>\u003c/tr>\u003ctr>\u003ctd>41d\u003c/td>\u003ctd>Test after final machining and before coating\u003c/td>\u003ctd>Route card operation 90; coating is operation 110\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Approve the technique before the first part arrives",
      "html": "\u003cp>A general procedure explains how a laboratory carries out a method. A technique sheet explains how it tests this part. The first article needs the second one.\u003c/p>\u003cul>\u003cli>Part number, drawing revision, material, thickness range and condition at test.\u003c/li>\u003cli>Surfaces or volumes covered, with a sketch and any area that cannot be examined.\u003c/li>\u003cli>Equipment settings, reference standard, field, beam or view directions, and coverage step.\u003c/li>\u003cli>Acceptance limits copied from the drawing by zone, not a standard number alone.\u003c/li>\u003cli>Preparation, including etch, cleaning, masking and removal of surface compression where relevant.\u003c/li>\u003cli>Post-test cleaning or demagnetising.\u003c/li>\u003cli>Preparation and approval signatures, with the certification level required by the order.\u003c/li>\u003c/ul>\u003cp>Ask for a demonstration on a representative reflector when geometry is unusual. An ultrasonic block with flat faces cannot prove that a beam reaches the root of a radius. Penetrant process checks show that chemicals work. They do not show that rinse water reached a blind hole.\u003c/p>\u003cp>Where radiographic film or digital images are part of the plan, review the actual views. Check that each view covers its marked zone, that the image-quality indicator is visible and correctly placed, and that identification does not cover the area of interest. Do this on the first part, since the same shooting plan will be repeated on every part after it.\u003c/p>"
    },
    {
      "heading": "Put each test at the operation where it can still work",
      "html": "\u003cp>The route card is as important as the technique. A correct test done at the wrong point is a missed test.\u003c/p>\u003ctable>\u003ccaption>Sequence faults that a first article should catch\u003c/caption>\u003cthead>\u003ctr>\u003cth>Fault in the route\u003c/th>\u003cth>Effect\u003c/th>\u003cth>Correction\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Penetrant after shot peening\u003c/td>\u003ctd>Openings may be closed over\u003c/td>\u003ctd>Test before peening, or follow an approved etch route\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic particle before final grinding\u003c/td>\u003ctd>Grinding cracks are never examined\u003c/td>\u003ctd>Add a test after grinding\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ultrasonic test after pockets are cut\u003c/td>\u003ctd>No flat entry face\u003c/td>\u003ctd>Move it to the rough-machined stage\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Any surface test before heat treatment only\u003c/td>\u003ctd>Quench cracks remain unseen\u003c/td>\u003ctd>Repeat after heat treatment\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Test after plating or paint\u003c/td>\u003ctd>Reduced or lost sensitivity\u003c/td>\u003ctd>Test before coating unless the specification permits it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrant before ultrasonic coupling\u003c/td>\u003ctd>Contaminated openings on later repeat tests\u003c/td>\u003ctd>Fix the order and cleaning steps\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>\u003cstrong>Example: finding the last useful moment.\u003c/strong> A forging starts at 80 mm thick and finishes with a 12 mm web. The volume flaw limit is easy to demonstrate in the 80 mm block with flat faces. At the web, probe access is blocked on one side by ribs. The ultrasonic operation therefore moves to the squared block. The first-article file records that the web was accepted from that earlier test, along with stock removal of 80 - 12 = 68 mm. It also records a surface test after machining, because cutting has exposed new metal.\u003c/p>"
    },
    {
      "heading": "Check the NDT supplier as part of the first article",
      "html": "\u003cp>An approval listing proves scope on paper. A short visit during the first article tells you whether the shop can run your part. Watch the actual job where possible.\u003c/p>\u003ctable>\u003ccaption>A one-day supplier check\u003c/caption>\u003cthead>\u003ctr>\u003cth>Look at\u003c/th>\u003cth>Ask to see\u003c/th>\u003cth>Warning sign\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Scope and approval\u003c/td>\u003ctd>Current listing for the method and site address\u003c/td>\u003ctd>Certificate belongs to another site or method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>People\u003c/td>\u003ctd>Certification file and eye examination for the named examiner\u003c/td>\u003ctd>File shows training but no practical examination\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Procedure\u003c/td>\u003ctd>Revision at the workstation and its approval\u003c/td>\u003ctd>Workstation copy differs from the approved one\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Equipment\u003c/td>\u003ctd>Calibration labels and the shift's process checks\u003c/td>\u003ctd>Every check filled in with the same value\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reference standards\u003c/td>\u003ctd>Identity, condition and storage\u003c/td>\u003ctd>Cracked panel or block without traceable number\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Part control\u003c/td>\u003ctd>Traveller, serial marking and quarantine area\u003c/td>\u003ctd>Tested and untested parts share a rack\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reports\u003c/td>\u003ctd>A finished report traced back to raw data\u003c/td>\u003ctd>Report cannot be linked to serial and examiner\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Subcontracting\u003c/td>\u003ctd>Purchase orders for work sent out\u003c/td>\u003ctd>Your work is passed on without notice\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Choose one completed job, not one offered by the supplier. Trace it from receiving to shipment. Then compare the time booked with the area tested.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> A part has 0.9 m\u003csup>2\u003c/sup> of surface. At a slow and careful viewing rate, a shop trial took 20 minutes per square metre. Viewing one part should take about 0.9 x 20 = 18 minutes. A record showing 12 parts viewed in 60 minutes gives five minutes each. That does not prove a missed flaw. It does require an explanation, which is exactly what an audit is for.\u003c/p>\u003cp>Findings that affect detection stop the first article. A missing signature can be corrected. An examiner working beyond their certification means the part must be tested again.\u003c/p>"
    },
    {
      "heading": "Decide when a partial FAI must include the NDT",
      "html": "\u003cp>A partial, or delta, FAI covers only what changed. The Land Systems field guide lists new part number, lapse in production, and changes to design, process or manufacturing location as example reasons. The allowed lapse is stated in the standard and in customer clauses, so read the current text. Do not rely on a figure remembered from an earlier job.\u003c/p>\u003cp>NDT changes slip through because nothing changed on the drawing. Use a list like this at change review.\u003c/p>\u003ctable>\u003ccaption>Change review questions for NDT\u003c/caption>\u003cthead>\u003ctr>\u003cth>Change\u003c/th>\u003cth>Does the part need another look?\u003c/th>\u003cth>NDT action to consider\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>New casting or forging source\u003c/td>\u003ctd>Yes; flaw types and grain may differ\u003c/td>\u003ctd>Review method and repeat first-part NDT\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Forging changed to machined plate\u003c/td>\u003ctd>Yes; grain flow and flaws differ\u003c/td>\u003ctd>New scan directions and technique\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Film changed to digital detector\u003c/td>\u003ctd>Process change\u003c/td>\u003ctd>Requalify image quality and viewing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Manual scan changed to automated\u003c/td>\u003ctd>Process change\u003c/td>\u003ctd>Compare both on known reflectors\u003c/td>\u003c/tr>\u003ctr>\u003ctd>New NDT laboratory\u003c/td>\u003ctd>Source change\u003c/td>\u003ctd>Approval check, technique approval, partial FAI\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Laboratory moves building\u003c/td>\u003ctd>Location change\u003c/td>\u003ctd>Confirm scope and repeat equipment checks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>New penetrant product family\u003c/td>\u003ctd>Process change\u003c/td>\u003ctd>Confirm it is permitted; repeat process checks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Machining stock reduced\u003c/td>\u003ctd>Possible\u003c/td>\u003ctd>Check whether surface laps and near-surface flaws are now left in\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Record the decision when the answer is no. A dated line with the reason is far easier to defend than silence. The \u003ca href=\"/tools/production-ndt-first-article-to-batch\">first-article-to-batch tool\u003c/a> can help structure the handover to repeat production.\u003c/p>"
    },
    {
      "heading": "Handle a first article that fails NDT",
      "html": "\u003cp>A rejected first part is useful evidence. The usual mistake is to choose the next part that passes and file that one.\u003c/p>\u003cp>Keep the failed part. Record flaw position, type and stage. Find out whether the process created it, or the material brought it in. If the part is repaired, the repair is a new process with its own examination, and may need customer consent. If the customer accepts a deviation, it still counts as a nonconformance on the form in the Land Systems guide, which also asks for a partial FAI at the next conforming delivery.\u003c/p>\u003cp>Look at recorded indications below the reject limit too. Suppose the limit is 1.6 mm and the first five parts show indications of 1.2, 1.3, 1.3, 1.4 and 1.5 mm. Each part passes. The average is 1.34 mm and the largest uses 94% of the limit. That process has little room, and the trend should be discussed before the batch is released.\u003c/p>"
    },
    {
      "heading": "Assemble a file that another engineer can follow",
      "html": "\u003cp>Start from the balloon number and check that every NDT claim leads to evidence in no more than two steps.\u003c/p>\u003col>\u003cli>Balloon 41c points to report 118 and coverage map zone C.\u003c/li>\u003cli>Report 118 names part serial, technique revision, equipment, examiner, date, stage and result.\u003c/li>\u003cli>The technique revision points to its approval and demonstration.\u003c/li>\u003cli>Form 2 shows supplier, specification, customer approval and certificate number.\u003c/li>\u003cli>The route card shows that the operation took place before coating and after the last metal removal.\u003c/li>\u003cli>Raw images, scans or photographs have a location and storage period.\u003c/li>\u003c/ol>\u003cp>Check dates against each other. A penetrant report dated after paint is a clear conflict. So is a technique approved a week after the part was tested. Check serial numbers and drawing revision in the same way.\u003c/p>\u003cp>There is a limit to what an FAI can show. One good part proves that the process worked once. It says nothing about drift, operator variation or rare flaws. The control plan must take over with inspection frequency, process checks and reaction rules. The \u003ca href=\"/guides/production-ndt-first-article-to-batch\">guide to moving from first article to batch\u003c/a> picks up at that point.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is NDT recorded on AS9102 Form 2 or Form 3?",
      "a": "Usually both. Form 2 identifies the special process, specification, source and certificate. Form 3 records whether the drawing characteristic was met. Confirm the preferred placement with the customer, because their instructions may differ."
    },
    {
      "q": "Does the first article need a part-specific NDT technique?",
      "a": "For most parts it should. A general procedure cannot show the scan directions, zones, access limits or acceptance levels for one shape. The order or customer specification says whether approval is needed before use."
    },
    {
      "q": "Is a certificate of conformance enough evidence for NDT?",
      "a": "It confirms a statement by the supplier. For a first article, also ask for the inspection report, technique revision, coverage and acceptance limit, so the result can be traced to the drawing requirement."
    },
    {
      "q": "Does changing the NDT laboratory trigger a partial FAI?",
      "a": "Treat it as a source or process change and review it. In most cases the affected NDT entries need fresh evidence. The contract edition of the standard and the customer clause give the final answer."
    },
    {
      "q": "Can the first article be tested with extra care?",
      "a": "It should be tested exactly as production will be. Extra time, a different examiner or a special set-up proves a process that will not be used again. Added checks may be done, but record them separately."
    },
    {
      "q": "Who approves an NDT technique for a first article?",
      "a": "The person named by the customer or the governing specification, commonly a Level III in that method. The customer may also need to approve it. The quality engineer checks that this happened before the test date."
    }
  ],
  "related": [
    "/guides/production-ndt-first-article-to-batch",
    "/tools/production-ndt-first-article-to-batch",
    "/practices/additive-manufactured-parts-ndt-cap-cct-vs-ut",
    "/guides/nonconformance-disposition-production-examination-evidence"
  ],
  "references": [
    {
      "label": "General Dynamics Land Systems: AS9102C forms, numbered explanation",
      "url": "https://www.gdls.com/wp-content/uploads/2025/12/AS9102C-Numbered-Explanation-Dec-2025-FINAL.pdf"
    },
    {
      "label": "Textron Systems: supplier first article inspection, QASP52 Revision D",
      "url": "https://www.textronsystems.com/sites/default/files/_documents/QASP52_Supplier%20FAI_RevD.pdf"
    },
    {
      "label": "GKN Aerospace: AS9102 first article inspection report common mistakes",
      "url": "https://www.gknaerospace.com/media/mpibej0a/as9102-first-article-inspection-report-common-mistakes.pdf"
    },
    {
      "label": "Quality Magazine: how to create an AS9102 first article inspection report",
      "url": "https://www.qualitymag.com/articles/95613-how-to-create-an-as9102-first-article-inspection-report"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://manufacturing-ndt-quality.vercel.app/practices/first-article-inspection-fai-with-ndt-integration" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://manufacturing-ndt-quality.vercel.app/practices/first-article-inspection-fai-with-ndt-integration", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
