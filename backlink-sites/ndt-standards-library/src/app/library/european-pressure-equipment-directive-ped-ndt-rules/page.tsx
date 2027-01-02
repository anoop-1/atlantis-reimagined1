// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-standards-library",
  "path": "/library/european-pressure-equipment-directive-ped-ndt-rules",
  "title": "PED NDT Rules: Personnel, Testing Extent and Records",
  "description": "What the Pressure Equipment Directive 2014/68/EU asks of NDT: categories, third-party approval of testers, joint coefficients, proof test and file records.",
  "h1": "NDT under the European Pressure Equipment Directive, in plain words",
  "summary": "The Pressure Equipment Directive requires suitably qualified people to examine permanent joints, and for categories III and IV those people must be approved by a third-party organisation recognised by a Member State. It caps design joint coefficients according to testing done. Methods and acceptance levels come from harmonised standards or the chosen design code.",
  "offer": "consulting",
  "handoff": "Manufacturers entering the European market often need help mapping an existing NDT system to the directive. A consultant can check classification inputs, procedures, personnel approvals and the inspection plan before the notified body reviews them.",
  "sections": [
    {
      "heading": "What the directive asks of NDT",
      "html": "\u003cp>The Pressure Equipment Directive (PED), 2014/68/EU, does not give scan plans or acceptance tables. It sets essential safety requirements in law. For NDT, the key points are that permanent joints are examined by suitably qualified personnel, that for the higher hazard categories those personnel are approved by a recognised third party, and that the joint coefficient used in design cannot exceed limits tied to the amount of testing. The detail of method and acceptance usually comes from a design code or harmonised standard.\u003c/p>\u003cp>This page is written for a manufacturer's quality or NDT lead preparing to place equipment on the European Union market, and for buyers checking a supplier's file. CE marking is the manufacturer's declaration that the product meets the applicable law.\u003c/p>"
    },
    {
      "heading": "Find the category before planning inspection",
      "html": "\u003cp>The directive classifies equipment into categories I to IV using pressure, volume or nominal size, the state of the contents and whether the fluid is in the more hazardous group. Annex II holds the charts. Low-hazard items below the category thresholds are made to sound engineering practice and are not CE marked under the directive.\u003c/p>\u003cp>The category selects the conformity assessment modules, which set how far a notified body is involved. Category I allows Module A, the manufacturer's own internal control. Higher categories bring in modules with external assessment. Safety accessories are generally placed in category IV.\u003c/p>\u003cp>Do the classification first and record the chart used, the design pressure, the volume or size and the fluid group. A wrong category carries through to the personnel approvals, the marking and the declaration.\u003c/p>\u003ctable>\u003ccaption>How category affects NDT paperwork\u003c/caption>\u003cthead>\u003ctr>\u003cth>Category\u003c/th>\u003cth>Permanent joint procedures and welders\u003c/th>\u003cth>NDT personnel approval\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>I\u003c/td>\u003ctd>Suitably qualified; follow the design code\u003c/td>\u003ctd>Suitably qualified\u003c/td>\u003c/tr>\u003ctr>\u003ctd>II\u003c/td>\u003ctd>Approved by a competent third party\u003c/td>\u003ctd>Suitably qualified\u003c/td>\u003c/tr>\u003ctr>\u003ctd>III\u003c/td>\u003ctd>Approved by a competent third party\u003c/td>\u003ctd>Approved by a recognised third-party organisation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>IV\u003c/td>\u003ctd>Approved by a competent third party\u003c/td>\u003ctd>Approved by a recognised third-party organisation\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The competent third party for joining may be a notified body or a recognised third-party organisation. For NDT of permanent joints in categories III and IV, Annex I point 3.1.3 names a third-party organisation recognised by a Member State.\u003c/p>"
    },
    {
      "heading": "NDT personnel: what approval means in practice",
      "html": "\u003cp>A certificate to EN ISO 9712 is a common starting point, but a certificate alone does not always satisfy point 3.1.3 for category III and IV work. The technician's approval must come from a recognised third-party organisation for that purpose. Recognised organisations are listed in the European Commission's notified and recognised bodies database.\u003c/p>\u003cp>Employer-based certification under ASNT SNT-TC-1A is not by itself a third-party approval under the directive. A non-European manufacturer whose technicians hold only employer certificates should arrange approval early, allowing time for examinations or review.\u003c/p>\u003cul>\u003cli>Method and sector on the certificate match the product form\u003c/li>\u003cli>Approval issued by a body recognised for the PED, not only for certification in general\u003c/li>\u003cli>Validity covers every date of examination\u003c/li>\u003cli>Vision test and continued-activity evidence are on file\u003c/li>\u003cli>The approval number appears on, or can be traced from, the report\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Joint coefficient and testing extent",
      "html": "\u003cp>Annex I section 7 gives quantitative requirements that apply as a general rule to certain equipment. Point 7.2 caps the joint coefficient for welded joints: 1 for joints with destructive and non-destructive testing confirming the whole series is free of significant defects, 0.85 for random non-destructive testing, and 0.7 for joints given visual inspection only.\u003c/p>\u003cp>\u003cstrong>Example (illustrative).\u003c/strong> Suppose a designer's code calculates a minimum shell thickness of 10.0 mm with a coefficient of 1. Treating thickness as inversely proportional to the coefficient, which is a simplification of most shell formulae, 0.85 gives about 10.0 / 0.85 = 11.8 mm and 0.7 gives about 10.0 / 0.7 = 14.3 mm. The real formula in the design code should be used for the design.\u003c/p>\u003cp>The coefficient therefore fixes a promise about inspection. If the drawing uses 1 and the shop examines only a sample, the calculation is no longer valid. Put the coefficient and the matching testing extent side by side on the inspection plan.\u003c/p>"
    },
    {
      "heading": "Where methods and acceptance levels come from",
      "html": "\u003cp>Harmonised European standards, once their references are published in the Official Journal, give presumption of conformity with the essential requirements they cover, as listed in their Annex ZA. For unfired pressure vessels that is typically the EN 13445 series, with inspection in Part 5, and for metallic industrial piping the EN 13480 series, also with inspection in Part 5.\u003c/p>\u003cp>A manufacturer may use another code, including ASME, but then has to show how each essential requirement is met. Points such as personnel approval, material traceability and the test pressure need specific attention because the other code was not written around them.\u003c/p>\u003cp>CEN guidance on welding clauses notes that committees often claim support for point 3.1.3 in product standards, and that a referenced standard must be properly cited before it can be relied on in that way. Check the Annex ZA of the edition in use, not a secondhand summary.\u003c/p>\u003ctable>\u003ccaption>Typical method standards called up by European product standards\u003c/caption>\u003cthead>\u003ctr>\u003cth>Task\u003c/th>\u003cth>Standard family\u003c/th>\u003cth>What it settles\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Ultrasonic weld testing\u003c/td>\u003ctd>EN ISO 17640\u003c/td>\u003ctd>Techniques and testing levels\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Phased array weld testing\u003c/td>\u003ctd>EN ISO 13588 and EN ISO 19285\u003c/td>\u003ctd>Technique, then acceptance\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Radiography of welds\u003c/td>\u003ctd>EN ISO 17636\u003c/td>\u003ctd>Image technique\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Surface examination\u003c/td>\u003ctd>EN ISO 17638 (MT), EN ISO 3452 (PT)\u003c/td>\u003ctd>Method practice\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Imperfection quality levels\u003c/td>\u003ctd>EN ISO 5817\u003c/td>\u003ctd>What the quality level allows\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Final assessment and proof test",
      "html": "\u003cp>Annex I point 3.2 requires a final inspection, visual and by documents, and point 3.2.2 requires a test of pressure containment, normally hydrostatic. Where section 7.4 applies, the hydrostatic test pressure is at least the greater of the load corresponding to maximum service multiplied by 1.25, or the maximum allowable pressure multiplied by 1.43.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> For a maximum allowable pressure of 10 bar, 10 x 1.43 = 14.3 bar. If the service loading term came to 13.0 bar equivalent after temperature correction, the 14.3 bar figure would govern. Use the exact wording of the directive for the loading term.\u003c/p>\u003cp>Agree which examinations happen before the test and whether any surface checks follow it. Keep the NDT reports ready for the final assessment, because a missing report stops the file even when the weld is acceptable.\u003c/p>"
    },
    {
      "heading": "The technical file an auditor will open",
      "html": "\u003cp>A file that answers these questions usually passes review smoothly:\u003c/p>\u003col>\u003cli>Classification, with the chart and inputs used.\u003c/li>\u003cli>Module selected and notified body identity where one is involved.\u003c/li>\u003cli>Design calculations showing the joint coefficient.\u003c/li>\u003cli>Inspection plan showing method, extent and acceptance standard per joint.\u003c/li>\u003cli>Welding procedure and welder approvals.\u003c/li>\u003cli>NDT personnel certificates and, for categories III and IV, third-party approvals.\u003c/li>\u003cli>Reports traceable to a weld map, including repairs.\u003c/li>\u003cli>Proof test record and the declaration of conformity.\u003c/li>\u003c/ol>\u003cp>Write reports in a language the notified body accepts and make each one self-explanatory: item, joint, procedure revision, equipment, extent, result, name and approval reference. Keep a note of the standard editions used, since an edition can be replaced between quotation and shipment.\u003c/p>"
    },
    {
      "heading": "Checking a supplier's file as a buyer",
      "html": "\u003cp>A buyer rarely witnesses NDT but can test whether the paperwork holds together. The case below is invented. A European plant orders a category III heat exchanger from a fabricator outside the Union. The shipment arrives with a declaration of conformity, a data book and a stack of ultrasonic reports.\u003c/p>\u003cp>The buyer picks one longitudinal seam on the weld map and follows it. The report names a technician; the certificate shows ultrasonic level 2; no third-party approval for the directive is in the file. The calculation uses a joint coefficient of 1, yet two nozzle welds show no volumetric record. Both points go back to the manufacturer as questions before installation, not after.\u003c/p>\u003ctable>\u003ccaption>A one-joint trace test\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Evidence expected\u003c/th>\u003cth>Warning sign\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Find the joint on the weld map\u003c/td>\u003ctd>Unique number\u003c/td>\u003ctd>Reports use different numbering\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Open the welding record\u003c/td>\u003ctd>Approved procedure and welder\u003c/td>\u003ctd>Approval issued after welding\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Open the NDT report\u003c/td>\u003ctd>Method, extent, acceptance standard\u003c/td>\u003ctd>No standard or level stated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Check the technician\u003c/td>\u003ctd>Certificate and third-party approval\u003c/td>\u003ctd>Approval missing or expired\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Compare with calculation\u003c/td>\u003ctd>Extent matches joint coefficient\u003c/td>\u003ctd>Sample testing with coefficient 1\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>One traced joint takes under an hour and tells more about a supplier's control than reading every certificate. If it fails, trace two more before deciding whether the fault is a single lapse or the way the shop works.\u003c/p>"
    },
    {
      "heading": "Planning approvals around the delivery date",
      "html": "\u003cp>Third-party approval of procedures, welders and NDT personnel takes calendar time. Start it when the order is placed. List each person who will examine permanent joints, the method, the certificate held and the body approached for approval. Include a second person for each method so that illness or leave does not stop the job.\u003c/p>\u003cp>Subcontracted testing houses need the same check. Ask for their approvals by name before awarding the work, confirm the scope covers the product material and thickness, and require that reports carry the approval reference. The manufacturer stays responsible for the equipment even when another company holds the probe.\u003c/p>"
    },
    {
      "heading": "Handling indications and repairs under the directive",
      "html": "\u003cp>When an indication fails the acceptance standard, record it before anything is ground out: position, size, method and the clause it breaks. The repair is a permanent joining operation, so it needs an approved procedure and an approved welder in the categories where approval applies. Re-examine the repaired length with the same method, extended to cover both ends of the excavation.\u003c/p>\u003cp>If a random sample finds a rejectable flaw, the design code or standard normally requires further testing of related welds. Apply that rule as written and record which extra joints were chosen and why. A repair that leaves the calculated coefficient unsupported, because the extended sample keeps failing, is a design and quality problem for the manufacturer to resolve with its notified body, not a line to close on a report.\u003c/p>"
    },
    {
      "heading": "Common misunderstandings",
      "html": "\u003ctable>\u003ccaption>Statements worth correcting\u003c/caption>\u003cthead>\u003ctr>\u003cth>Statement heard\u003c/th>\u003cth>What is more accurate\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>PED tells us how much UT to do\u003c/td>\u003ctd>It caps design coefficients and demands adequate testing; the design code sets extents\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Our Level III approval covers it\u003c/td>\u003ctd>Categories III and IV need third-party approval of personnel for NDT of permanent joints\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Every pressure item needs a notified body\u003c/td>\u003ctd>Category I uses internal control and some items sit below CE marking\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ASME stamp means PED compliant\u003c/td>\u003ctd>The ASME work may help, but essential requirements must still be shown\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The United Kingdom runs its own regulations derived from the earlier text, the Pressure Equipment (Safety) Regulations 2016. A product for Great Britain should be checked against current UK guidance rather than assumed to follow the European route in every detail.\u003c/p>\u003cp>Repairs and modifications of equipment already in service are largely matters for national in-service rules, not for the directive, which concerns placing on the market.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is EN ISO 9712 certification enough for category III and IV vessels?",
      "a": "Not necessarily. The directive calls for approval by a recognised third-party organisation. Many certification holders obtain that approval in addition to their certificate."
    },
    {
      "q": "Can ASME Section V procedures be used on a PED job?",
      "a": "They can be part of a route that shows the essential requirements are met, but the manufacturer must justify it and the notified body may ask for evidence. Harmonised standards give a simpler path."
    },
    {
      "q": "Does the directive specify radiography or ultrasonics?",
      "a": "No method is named in the essential requirements. The design code, harmonised standard and inspection plan select the method suited to the material and joint."
    },
    {
      "q": "What joint coefficient applies with random testing?",
      "a": "Where point 7.2 applies, the ceiling for joints subject to random non-destructive testing is 0.85. The design code may set further conditions."
    },
    {
      "q": "Who signs the declaration of conformity?",
      "a": "The manufacturer draws up and signs it and takes responsibility for compliance, including when a notified body has assessed the equipment or the quality system."
    },
    {
      "q": "Does the directive cover equipment already in operation?",
      "a": "Its focus is design, manufacture and conformity assessment before placing on the market or putting into service. In-service inspection follows national law."
    }
  ],
  "related": [
    "/library/asme-section-viii-div-2-vs-div-1-ndt-comparison",
    "/library/iso-17640-vs-en-iso-17640-piping-paut",
    "/international",
    "/guides/written-practice-procedure-acceptance"
  ],
  "references": [
    {
      "label": "Directive 2014/68/EU annexes (legislation.gov.uk copy)",
      "url": "https://legislation.gov.uk/eudr/2014/68/annexes/data.pdf"
    },
    {
      "label": "Directive 2014/68/EU (EUR-Lex)",
      "url": "https://eur-lex.europa.eu/eli/dir/2014/68/oj/eng"
    },
    {
      "label": "CEN guidelines on welding clauses and the PED",
      "url": "https://www.cencenelec.eu/media/CEN-CENELEC/Areas%20of%20Work/CEN%20sectors/Mechanical%20and%20Machines/Intro/cen-pe-an_n338_guidelinesonweldingclauses_ver3.pdf"
    },
    {
      "label": "Pressure Equipment (Safety) Regulations 2016, Schedule 2, paragraph 22",
      "url": "https://legislation.gov.uk/uksi/2016/1105/schedule/2/paragraph/22/data.pdf"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-standards-library.vercel.app/library/european-pressure-equipment-directive-ped-ndt-rules" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-standards-library.vercel.app/library/european-pressure-equipment-directive-ped-ndt-rules", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
