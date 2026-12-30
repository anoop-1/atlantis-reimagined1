// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "aerospace-ndt-standards",
  "path": "/standards/nadcap-audit-readiness-aerospace-ndt-shop",
  "title": "Nadcap Audit Readiness for an Aerospace NDT Shop",
  "description": "Prepare an aerospace NDT shop for a Nadcap audit: AC7114 scope, self-audit timeline, job audits, calibration flow-down, NCR replies and records.",
  "h1": "Nadcap audit readiness for an aerospace NDT shop",
  "summary": "An NDT shop is ready for Nadcap when any live job can be traced from purchase order to signed report, and its inspectors can demonstrate every process check. Start about six months ahead with the current AC7114 checklists, attach evidence to each self-audit answer, fix gaps early, and rehearse job audits on production parts.",
  "offer": "consulting",
  "handoff": "A practice job audit by an outside Level III, working from the current checklists and three real jobs, can show which links are unclear while there is still time to correct them.",
  "related": [
    "/standards/nas-410-vs-en-4179-aerospace-certification-paths",
    "/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control",
    "/blog/what-nadcap-auditors-look-at-before-they-look-at-your-technique",
    "/guides/customer-supplement-flowdown-job-pack-traceability"
  ],
  "references": [
    {
      "label": "JAQG list of Nadcap audit criteria, June 2026",
      "url": "https://jaqg.sjac.or.jp/document/2026/AC%20List_20260623.pdf"
    },
    {
      "label": "Boeing Suppliers, Nadcap frequently asked questions",
      "url": "https://www.boeingsuppliers.com/nadcap/nadcap_faq.htm"
    },
    {
      "label": "Quality Magazine, Nadcap NDT special process audits",
      "url": "https://qualitymag.com/articles/96140-nadcap-nondestructive-testing-special-process-audits-a-perspective"
    },
    {
      "label": "Products Finishing, common pitfalls of a Nadcap audit",
      "url": "https://pfonline.com/articles/how-to-avoid-the-common-pitfalls-of-a-nadcap-audit"
    }
  ],
  "sections": [
    {
      "heading": "What readiness means for an NDT shop",
      "html": "\u003cp>A shop is ready for a Nadcap NDT audit when an auditor can pick any open job and follow it from the purchase order to the signed report without finding a gap. The checklist matters, but most of the audit is spent watching real parts being inspected. Readiness is therefore a condition of daily work, and not a file prepared for the visit.\u003c/p>\u003cp>The reader here is the quality lead of a small special-process shop with an audit date about six months away. That person does not need an introduction to quality systems. The need is for an order of work: what to check first, what auditors most often find, and how to answer a finding so that it closes.\u003c/p>\u003cp>Nadcap is an industry program for special processes, managed by the Performance Review Institute (PRI) for subscribing aerospace companies. It accredits a process at a site. It does not certify people, approve a product or replace the customer's own approval.\u003c/p>"
    },
    {
      "heading": "Which checklists apply to your scope",
      "html": "\u003cp>The NDT family is built on a core checklist, AC7114, with a supplement and one document for each method. Accreditation is given only for the methods audited, so scope is the first decision.\u003c/p>\u003ctable>\u003ccaption>NDT audit criteria, from a list dated June 2026\u003c/caption>\u003cthead>\u003ctr>\u003cth>Document\u003c/th>\u003cth>Subject\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>AC7114 and AC7114S\u003c/td>\u003ctd>Core requirements and customer supplement\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/1\u003c/td>\u003ctd>Penetrant testing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/2\u003c/td>\u003ctd>Magnetic particle testing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/3\u003c/td>\u003ctd>Ultrasonic testing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/4\u003c/td>\u003ctd>Film radiography\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/5\u003c/td>\u003ctd>Eddy current testing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/6\u003c/td>\u003ctd>Digital radiography with detector arrays\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/8\u003c/td>\u003ctd>Computed radiography\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/9\u003c/td>\u003ctd>Remote interpretation of images\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC7114/11 and /12\u003c/td>\u003ctd>National boards and outside agencies\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Download the current revisions from PRI's eAuditNet system shortly before the self-audit, then again a month before the visit. Checklist letters change. A self-audit made on a superseded revision is itself a finding waiting to be written.\u003c/p>\u003cp>Read the customer supplement with the same care. It holds the questions that apply only if you work for a named prime, and it is easy to answer them all \"not applicable\" when one of those primes is three tiers above you.\u003c/p>"
    },
    {
      "heading": "How the visit runs",
      "html": "\u003cp>Boeing's supplier guidance says most audits last from two to five days. The auditor is a specialist in the method. After the opening meeting the time goes to procedures, personnel files, calibration, and above all to job audits.\u003c/p>\u003cp>In a job audit the auditor stands beside the inspector and follows live work. Quality Magazine's account of the program describes three such jobs, each traced from purchase order and drawing through work instructions and traveller to the report and final sign-off. The parts should be real production. Tell planning early, because a day with no suitable hardware on the floor wastes the visit and may leave the scope incomplete.\u003c/p>\u003cul>\u003cli>Technicians are expected to demonstrate process checks, not just describe them. The same account lists a check demonstrated wrongly among the most common findings in digital and computed radiography.\u003c/li>\u003cli>Written steps are compared with what the hands do. A correct action that is not in the procedure is still a mismatch.\u003c/li>\u003cli>Questions go to the person doing the work. A manager who answers for the inspector makes the auditor ask again.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Following one job through the paper, before someone else does",
      "html": "\u003cp>Run this exercise on three finished jobs and one live job for each method. Use a different person from the one who normally releases the work.\u003c/p>\u003ctable>\u003ccaption>Traceability test for a single job\u003c/caption>\u003cthead>\u003ctr>\u003cth>Link in the chain\u003c/th>\u003cth>Question\u003c/th>\u003cth>Typical gap\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Purchase order to contract review\u003c/td>\u003ctd>Were all specifications and revisions recorded?\u003c/td>\u003ctd>Quality clause at the foot of the order missed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Drawing to technique sheet\u003c/td>\u003ctd>Does the sheet name the right zones, class and acceptance limits?\u003c/td>\u003ctd>Old drawing revision\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Specification to procedure\u003c/td>\u003ctd>Is every customer addition carried into a step?\u003c/td>\u003ctd>General procedure used, supplement ignored\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Traveller to operator\u003c/td>\u003ctd>Was the operator certified in this method on that date?\u003c/td>\u003ctd>Eye test lapsed that week\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Equipment to calibration\u003c/td>\u003ctd>Can each meter and block be traced by serial number?\u003c/td>\u003ctd>Item swapped and not written down\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Process check to load\u003c/td>\u003ctd>Did the daily check pass before this job?\u003c/td>\u003ctd>Check signed later in the shift\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Report to parts\u003c/td>\u003ctd>Do quantity and serial numbers agree?\u003c/td>\u003ctd>Rejected part missing from the count\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Score each link as proven, unclear or broken. \"Unclear\" is the interesting category. It is where a shop knows the answer but cannot show it, and that is how most minor findings begin. The \u003ca href=\"/guides/customer-supplement-flowdown-job-pack-traceability\">flow-down guide\u003c/a> gives a layout for the first three links.\u003c/p>"
    },
    {
      "heading": "The self-audit, and why so many go wrong",
      "html": "\u003cp>PRI publishes the most frequent findings each year. According to Quality Magazine, the top group for the core NDT checklist includes the self-audit itself, flow-down of requirements to calibration suppliers, and procedures that do not contain what the checklist asks for.\u003c/p>\u003cp>The usual fault in a self-audit is a column of \"yes\" with no evidence beside it. For each question, write the document, clause and record that prove the answer. If two records are needed, list both. If the question does not apply, say why.\u003c/p>\u003col>\u003cli>Weeks 26 to 22: confirm scope, download checklists, assign one owner for each method.\u003c/li>\u003cli>Weeks 22 to 16: complete the self-audit with references, not opinions.\u003c/li>\u003cli>Weeks 16 to 10: correct what was found, starting with anything that could affect shipped parts.\u003c/li>\u003cli>Weeks 10 to 6: rehearse job audits on the floor with production hardware.\u003c/li>\u003cli>Weeks 6 to 3: recheck corrected items, using jobs run after the change.\u003c/li>\u003cli>Weeks 3 to 0: freeze documents, confirm hardware and people, and stop improving things.\u003c/li>\u003c/ol>\u003cp>The final step is serious advice. A procedure revised the week before an audit has no records behind it, and the operators have not absorbed it.\u003c/p>"
    },
    {
      "heading": "Worked example: calibration flow-down and a doubtful light meter",
      "html": "\u003cp>Calibration findings look dull, yet they reach straight into accepted parts. The common fault is an order to the laboratory that says \"calibrate meter\" and nothing else. The certificate comes back without the range, tolerance or as-found reading that the NDT specification needs.\u003c/p>\u003cp>Example: a procedure requires at least 1,200 units of ultraviolet intensity at the part. The meter reads 1,240, so the lamp passes. The certificate then shows that this meter was reading 5 per cent high when it arrived at the laboratory. The true value was about 1,240 ÷ 1.05 = 1,181. The lamp was below the limit. The number of units is illustrative.\u003c/p>\u003ctable>\u003ccaption>Example: tracing the effect of that as-found error\u003c/caption>\u003cthead>\u003ctr>\u003cth>Recorded reading\u003c/th>\u003cth>Corrected (÷ 1.05)\u003c/th>\u003cth>Against 1,200\u003c/th>\u003cth>Action\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1,450\u003c/td>\u003ctd>1,381\u003c/td>\u003ctd>Pass\u003c/td>\u003ctd>None beyond the record\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1,310\u003c/td>\u003ctd>1,248\u003c/td>\u003ctd>Pass\u003c/td>\u003ctd>None beyond the record\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1,240\u003c/td>\u003ctd>1,181\u003c/td>\u003ctd>Fail\u003c/td>\u003ctd>Identify loads viewed under this lamp\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1,255\u003c/td>\u003ctd>1,195\u003c/td>\u003ctd>Fail\u003c/td>\u003ctd>Identify loads viewed under this lamp\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The break-even reading is 1,200 × 1.05 = 1,260. Every logged value below that needs a review. A shop that can search its light log answers the question in an hour. A shop with paper sheets may take days, and the auditor will ask how it knew the parts were safe in the meantime.\u003c/p>\u003cp>The purchase order to the laboratory should state the specification, range, tolerance, need for as-found and as-left data, and what to do if the item fails. Read the certificate against that order when it returns. A stamp that says \"received\" is not a review.\u003c/p>"
    },
    {
      "heading": "Personnel, equipment and the floor",
      "html": "\u003cp>People files are checked by sampling. The auditor will choose the inspectors seen in the job audits, then ask for their approval, eye tests, training, experience and examinations. The requirements are explained in the comparison of \u003ca href=\"/standards/nas-410-vs-en-4179-aerospace-certification-paths\">NAS 410 and EN 4179\u003c/a>. Check that the certificate covers the technique in use that day.\u003c/p>\u003cp>Equipment is judged by what it can do and by how it is kept. For ultrasonic and eddy current work, reference blocks must match the technique sheet and be identified. For penetrant and magnetic particle lines, the process checks and defect panels take most of the time.\u003c/p>\u003cul>\u003cli>Remove or label anything not in use. An uncalibrated gauge on a shelf raises a question that a tagged one does not.\u003c/li>\u003cli>Look at the booth in the dark. Light leaks, fluorescent splashes and monitor glow are visible only then.\u003c/li>\u003cli>Check expiry dates on chemicals, and the batch numbers written on open containers.\u003c/li>\u003cli>Ask an inspector on each shift to show where the current procedure is kept. Printed copies in a drawer are a frequent surprise.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Answering a finding so that it closes",
      "html": "\u003cp>Findings are called nonconformance reports, or NCRs, and are graded major or minor. An article in Products Finishing on the program reports that initial audits across processes averaged about four, one of them major, between 2018 and 2021. A few findings are normal. What separates shops is the quality of the reply.\u003c/p>\u003cp>Boeing's guidance lists the parts of a full response: root cause, immediate corrective action, action to prevent a repeat, effect on product, and objective evidence. PRI sets the reply date in eAuditNet. Note it at the closing meeting.\u003c/p>\u003ctable>\u003ccaption>Example: weak and usable answers to one finding, \"daily check not recorded on two shifts\"\u003c/caption>\u003cthead>\u003ctr>\u003cth>Part of the response\u003c/th>\u003cth>Weak answer\u003c/th>\u003cth>Usable answer\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Immediate action\u003c/td>\u003ctd>Reminded staff\u003c/td>\u003ctd>Both shifts' work placed on hold; panel test repeated and passed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Root cause\u003c/td>\u003ctd>Human error\u003c/td>\u003ctd>The log sheet is kept in the office, which is locked on night shift\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Product effect\u003c/td>\u003ctd>None\u003c/td>\u003ctd>27 parts in 4 loads listed; checks before and after both passed; Level 3 review attached\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Prevention\u003c/td>\u003ctd>Retraining\u003c/td>\u003ctd>Log moved to the line; traveller cannot be opened without the check entry\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Evidence\u003c/td>\u003ctd>Training sign-in sheet\u003c/td>\u003ctd>New form in use for ten shifts, with copies\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>\"Human error\" is where an investigation starts. Ask why the error was easy to make and why nobody noticed. Then ask whether the same weakness exists in another method, since the reviewer will.\u003c/p>\u003cp>Staff engineers review the reply, and task group members from the subscribing companies decide. They have not seen your shop. Write for a reader who knows the method well and knows nothing about your building.\u003c/p>"
    },
    {
      "heading": "Keeping the certificate: intervals and records",
      "html": "\u003cp>Boeing's guidance describes a first reaccreditation within 12 months, with longer intervals of 18 or 24 months available to sites that earn them by results. The interval is a reward for few findings and prompt, sound replies. A shop that treats each audit as a separate emergency rarely gets it.\u003c/p>\u003cp>Spread the self-audit over the year. Take one method or topic each month and use current jobs. When the visit comes, most of the evidence already exists.\u003c/p>\u003cp>Record retention deserves its own line in the plan. The NDT report, technique sheet, raw data, process logs, calibration certificates and personnel files all support the same acceptance, but they are often kept for different periods by different departments.\u003c/p>\u003cp>Example: customer A asks for ten years from delivery and customer B for the life of the program. The shop's own rule deletes process logs after five. In year seven a question about a customer A part finds a report and no proof that the line was in control. The cure is to list each record type, take the longest period that applies to it, and set one rule. Test it once a year by asking for a job from the oldest year. Check too that old scan files can still be opened, since a stored file without its software is not a usable record.\u003c/p>"
    },
    {
      "heading": "What accreditation does not settle",
      "html": "\u003cp>Accreditation says that a site met the program's criteria for listed methods at the time of the audit. It does not prove that any individual part was inspected well. It does not cover a method outside the scope, a second building or a subcontractor. Some customers also require their own approval on top.\u003c/p>\u003cp>It is also no substitute for judgement about technique. A shop can follow a weak procedure perfectly. If the technique sheet misses a high-stress zone, a clean audit will not find that crack. That question belongs to the Level 3 and the design authority. Buyers comparing sites can use the \u003ca href=\"/tools/aerospace-ndt-supplier-review\">supplier review tool\u003c/a> to ask for evidence that a certificate alone does not carry.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How long does a Nadcap NDT audit take?",
      "a": "Boeing's supplier guidance says most Nadcap audits take two to five days. The length depends on the number of methods in scope and the size of the site. PRI confirms it when the audit is scheduled."
    },
    {
      "q": "When should the self-audit be done?",
      "a": "Early enough to correct what it finds and then build up records under the corrected process. About six months ahead is a comfortable plan for a small shop. A self-audit done in the last weeks can only record problems."
    },
    {
      "q": "What are the most common NDT findings?",
      "a": "Published accounts point to incomplete self-audits, requirements not passed to calibration suppliers, and procedures that lack needed detail. Technicians who cannot demonstrate a process check are another frequent cause."
    },
    {
      "q": "Does Nadcap certify NDT inspectors?",
      "a": "No. Nadcap accredits the site's process. Inspectors are approved by their employer under NAS 410 or EN 4179 as the contract requires, and the audit checks that this was done properly."
    },
    {
      "q": "Is a subcontract NDT source covered by our accreditation?",
      "a": "No. Accreditation belongs to the site and scope named on the certificate. Work sent out needs a source acceptable to the customer, and the requirements must be passed down on the purchase order."
    },
    {
      "q": "How long must NDT records be kept?",
      "a": "The contract, customer specification and applicable regulations set the period, and they often differ. Apply the longest one to the full set of records, including process logs and raw data, and not just to the final report."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://aerospace-ndt-standards.vercel.app/standards/nadcap-audit-readiness-aerospace-ndt-shop" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://aerospace-ndt-standards.vercel.app/standards/nadcap-audit-readiness-aerospace-ndt-shop", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
