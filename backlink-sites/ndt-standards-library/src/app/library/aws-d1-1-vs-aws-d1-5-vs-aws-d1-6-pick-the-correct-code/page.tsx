// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-standards-library",
  "path": "/library/aws-d1-1-vs-aws-d1-5-vs-aws-d1-6-pick-the-correct-code",
  "title": "AWS D1.1 vs D1.5 vs D1.6: Which Welding Code Applies",
  "description": "Choose between AWS D1.1, D1.5 and D1.6 by base metal, thickness and structure type, and see what the choice changes for NDT planning and records.",
  "h1": "AWS D1.1, D1.5 or D1.6: choosing the structural welding code",
  "summary": "Use AWS D1.1 for most carbon and low-alloy structural steel, AASHTO/AWS D1.5 for bridges built to AASHTO or AREMA requirements, and AWS D1.6 for load-carrying stainless steel weldments. None of the three is meant for pressure vessels or pressure piping. The contract documents decide, and each code carries its own inspection and acceptance rules.",
  "offer": "consulting",
  "handoff": "Bring in outside help when a job mixes base metals or codes, or when procedures must be rewritten for a new edition. An NDT Level III or welding engineer can review procedures, acceptance clauses and the inspection test plan.",
  "sections": [
    {
      "heading": "The short answer",
      "html": "\u003cp>Pick the code from the base metal and the structure, not from habit. Carbon and low-alloy steel building or general structural work normally falls under AWS D1.1. Highway and railway bridges built to AASHTO or AREMA requirements fall under AASHTO/AWS D1.5. Stainless steel weldments that carry design stress fall under AWS D1.6. The contract and the governing building or bridge specification have the final word, so read them before anything else.\u003c/p>\u003cp>This page is written for the person who has to name the code on a weld map, an inspection test plan or an NDT procedure: a fabricator's quality engineer, a procedure writer or an inspection coordinator. AWS stands for American Welding Society. AASHTO is the American Association of State Highway and Transportation Officials, and AREMA is the American Railway Engineering and Maintenance-of-Way Association.\u003c/p>"
    },
    {
      "heading": "Where each code stops",
      "html": "\u003cp>The limitations clause of D1.1 is the fastest filter. It says the code is not intended for steels with a minimum specified yield strength above 100 ksi (690 MPa), for steels thinner than 1/8 in. (3 mm), for base metals other than carbon and low-alloy steel, or for pressure vessels and pressure piping. Thin sheet goes to AWS D1.3, and stainless goes to D1.6. Check the clause in your edition before relying on any of these limits.\u003c/p>\u003cp>D1.6 covers stainless weldments subject to design stress. It is not intended for base metal thinner than 1/16 in. (2 mm). It defines stainless by chemistry: carbon no more than 0.5 percent, chromium at least 10.5 percent, and iron as the largest single element.\u003c/p>\u003cp>D1.5 is the Bridge Welding Code, issued jointly with AASHTO. The current edition shown by AWS is AASHTO/AWS D1.5M/D1.5:2025. It addresses carbon and low-alloy constructional steels in bridges that follow AASHTO or AREMA requirements.\u003c/p>\u003ctable>\u003ccaption>First-pass selection filter (confirm limits in the edition your contract names)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question about the job\u003c/th>\u003cth>If yes\u003c/th>\u003cth>If no\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Is it a pressure vessel or pressure piping?\u003c/td>\u003ctd>Leave the D1 series; go to the pressure code in the contract\u003c/td>\u003ctd>Continue\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is the base metal stainless as D1.6 defines it?\u003c/td>\u003ctd>D1.6\u003c/td>\u003ctd>Continue\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is it carbon or low-alloy steel below 1/8 in.?\u003c/td>\u003ctd>Look at D1.3 for sheet steel\u003c/td>\u003ctd>Continue\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is it a highway or railway bridge member under AASHTO or AREMA?\u003c/td>\u003ctd>D1.5\u003c/td>\u003ctd>Continue\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is minimum specified yield above 100 ksi?\u003c/td>\u003ctd>Outside D1.1; engineer to specify requirements\u003c/td>\u003ctd>D1.1 is the usual candidate\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Worked selection examples",
      "html": "\u003cp>The examples below are invented to show the reasoning. Dimensions are illustrative.\u003c/p>\u003cp>\u003cstrong>Example 1: a mezzanine in a food plant.\u003c/strong> The columns are ASTM A992 wide flange and the platform posts are type 304 stainless. The carbon steel connections go under D1.1. Stainless-to-stainless joints go under D1.6. Where a stainless post lands on a carbon base plate, D1.6 recognises dissimilar combinations, but the drawing should say which code and which filler apply to that joint.\u003c/p>\u003cp>\u003cstrong>Example 2: a pedestrian bridge.\u003c/strong> A footbridge may be designed to a bridge specification or to a building code, depending on the owner. Do not assume D1.5 because the word bridge appears. Ask the designer which design specification governs, then let the welding code follow it.\u003c/p>\u003cp>\u003cstrong>Example 3: a pipe rack.\u003c/strong> The rack steel is structural work, normally D1.1. The process pipe it carries is not. The pipe supports welded directly to the pipe wall are governed by the piping code, and the boundary should be drawn on the isometric so two inspectors do not apply two criteria to one weld.\u003c/p>\u003cp>\u003cstrong>Example 4: a stainless tank skirt frame.\u003c/strong> A 1.5 mm stainless cover panel welded to a 6 mm stainless frame falls partly below the D1.6 thickness floor. The frame joints can be under D1.6, while the thin panel needs requirements the engineer specifies separately.\u003c/p>"
    },
    {
      "heading": "What changes for NDT",
      "html": "\u003cp>The three codes do not share one set of acceptance criteria, and copying limits between them is the most common paperwork error. Each has its own inspection clause covering visual, magnetic particle (MT), penetrant (PT), radiographic (RT) and ultrasonic testing (UT) to the extent that code allows them.\u003c/p>\u003cp>Material drives method choice. MT needs a ferromagnetic surface, so it works on most carbon and low-alloy structural steel but not on austenitic stainless. PT is the usual surface method for austenitic grades. Duplex, ferritic and martensitic grades are magnetic to varying degrees, so the procedure should say which method applies to which grade.\u003c/p>\u003cp>UT rules written for carbon steel should not be carried onto austenitic stainless welds. Coarse columnar grain scatters and skews the beam, which produces noise and can hide planar flaws. If volumetric examination of stainless welds is required, expect a qualified, joint-specific technique with representative mock-ups, often using longitudinal waves.\u003c/p>\u003ctable>\u003ccaption>Inspection planning differences to check\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>D1.1\u003c/th>\u003cth>D1.5\u003c/th>\u003cth>D1.6\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Typical base metal\u003c/td>\u003ctd>Carbon and low-alloy structural steel\u003c/td>\u003ctd>Bridge carbon and low-alloy steels\u003c/td>\u003ctd>Stainless steels\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Surface method usually practical\u003c/td>\u003ctd>MT, with PT where specified\u003c/td>\u003ctd>MT\u003c/td>\u003ctd>PT; MT only on magnetic grades\u003c/td>\u003c/tr>\u003ctr>\u003ctd>UT caution\u003c/td>\u003ctd>Check joint and thickness applicability in the UT provisions\u003c/td>\u003ctd>Member category affects extent and criteria\u003c/td>\u003ctd>Austenitic grain needs special technique\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Who sets extra NDT\u003c/td>\u003ctd>Engineer through contract documents\u003c/td>\u003ctd>Code, owner and contract documents\u003c/td>\u003ctd>Engineer through contract documents\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Extent of examination comes from more than the code",
      "html": "\u003cp>In building work, D1.1 makes visual inspection a basic requirement, while the type and amount of other NDT is largely set by the contract documents and by the design specification the building code adopts. In the United States, structural steel buildings commonly follow the American Institute of Steel Construction specification, which adds its own quality assurance NDT for certain joints. A weld map that cites only D1.1 can therefore miss required testing.\u003c/p>\u003cp>Bridge work is more prescriptive. D1.5 assigns testing by joint type and by whether a member is in tension or compression, and it includes added controls for fracture-critical members. Owners such as state transportation departments often add supplements. Read the owner's special provisions alongside the code.\u003c/p>\u003cp>For each joint, record three things: the welding code and edition, the clause or document that sets the extent, and the clause that sets acceptance. Those are often three different places, and an inspector who can only find one of them cannot close the report.\u003c/p>"
    },
    {
      "heading": "Procedure and personnel paperwork",
      "html": "\u003cp>A welding procedure specification (WPS) is the written instruction for making the weld. Prequalification and qualification rules differ across the three codes. A WPS that is prequalified under one code is not automatically acceptable under another, even for the same filler and similar steel.\u003c/p>\u003cp>NDT personnel certification follows what the code and contract call for, commonly an employer written practice based on ASNT SNT-TC-1A or CP-189, or a named alternative. Welding inspector requirements are separate from NDT certification; an AWS Certified Welding Inspector credential does not by itself qualify someone to sentence UT or RT results.\u003c/p>\u003cp>An NDT procedure that serves more than one of these codes needs separate acceptance sections, not one blended table. Keep a revision record showing which edition each section was written against.\u003c/p>\u003cul>\u003cli>Code, edition and any owner supplement named on the drawing\u003c/li>\u003cli>Joint numbers tied to a weld map\u003c/li>\u003cli>Method, technique sheet and calibration block identified\u003c/li>\u003cli>Acceptance clause quoted by number from the licensed copy\u003c/li>\u003cli>Technician name, certification method and level\u003c/li>\u003cli>Repair and re-inspection cycle traceable to the original indication\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Editions and changes",
      "html": "\u003cp>AWS released D1.1/D1.1M:2025 to replace the 2020 edition. Published summaries list removal of AWS A5.36 filler classifications, a new subclause on load and resistance factor design, expanded MT and PT provisions, provisions for type D studs and a new annex on adding base materials. A job contracted under an earlier edition usually stays on that edition unless the contract is changed.\u003c/p>\u003cp>D1.5 also has a 2025 edition. D1.6 runs on its own revision cycle, so confirm the current edition with AWS rather than assuming it matches the D1.1 year.\u003c/p>\u003cp>When an edition changes mid-project, do a short impact review: list the joints still to be welded or examined, compare the clauses that apply to them, and get the engineer to state in writing which edition governs. Do not let a technician choose.\u003c/p>"
    },
    {
      "heading": "Visual acceptance comes first on every job",
      "html": "\u003cp>Whatever else is specified, visual examination is the check every weld receives under a structural welding code, and it decides whether the joint is ready for any other method. Agree the timing early. MT or PT on a weld with overlap, deep undercut or slag in the toes produces confusing indications and wasted hours, so surface condition is corrected first.\u003c/p>\u003cp>High-strength steels add a timing rule of their own in several codes: final examination of some grades waits a set period after welding so that delayed hydrogen cracking has a chance to appear. Find that clause for your material grade and put the hold point on the traveller. A report dated an hour after welding on such a grade invites rejection of the whole record, even if nothing was wrong with the metal.\u003c/p>\u003cp>\u003cstrong>Example (illustrative).\u003c/strong> A shop welds built-up girders on Friday and the erector collects them on Monday. If the grade carries a delay before final MT, the inspection has to be booked for a day that satisfies the delay and still precedes loading. Writing that date into the fabrication schedule costs nothing; discovering it at the truck does.\u003c/p>\u003ctable>\u003ccaption>Sequence that avoids repeat work\u003c/caption>\u003cthead>\u003ctr>\u003cth>Order\u003c/th>\u003cth>Step\u003c/th>\u003cth>Hold until\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>Fit-up and preheat check\u003c/td>\u003ctd>Joint matches the WPS\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>Visual of completed weld\u003c/td>\u003ctd>Profile and toes corrected\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>Any required delay for the grade\u003c/td>\u003ctd>Elapsed time recorded\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>MT, PT, UT or RT as specified\u003c/td>\u003ctd>Surface and access confirmed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>Repair and repeat\u003c/td>\u003ctd>Original indication closed\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Questions to send the engineer before fabrication",
      "html": "\u003cp>A short written list settles most disputes while they are still cheap. Adapt these to the job:\u003c/p>\u003cul>\u003cli>Which code edition applies, and does any owner supplement override part of it?\u003c/li>\u003cli>Are any members in tension, fracture-critical or subject to cyclic loading?\u003c/li>\u003cli>What percentage and which joints receive volumetric examination?\u003c/li>\u003cli>Is UT permitted where RT is named, and under which technique rules?\u003c/li>\u003cli>Which joints involve dissimilar metals, and what filler and acceptance clause apply to them?\u003c/li>\u003cli>Who decides on a repair to a weld that fails twice?\u003c/li>\u003c/ul>\u003cp>Keep the answers with the project file and issue them to both the welding foreman and the inspector. The most expensive version of this conversation happens after steel is galvanised or painted, when access, coating repair and schedule all have to be paid for in effort.\u003c/p>"
    },
    {
      "heading": "Handling mixed and grey-area joints",
      "html": "\u003cp>Some joints fall between codes: stainless embed plates welded to carbon reinforcing frames, weathering steel architectural features, high-strength steel lifting attachments above the D1.1 yield limit, or an existing structure of unknown steel being strengthened. D1.1 does not solve an unknown base metal. Chemistry and mechanical identification come first, then the engineer specifies the WPS and inspection.\u003c/p>\u003cp>Equipment such as cranes, mining machinery and offshore structures often has its own welding or design code. Using D1.1 for convenience, where the purchaser specified something else, creates a nonconformance even when the welds are sound.\u003c/p>\u003cp>When the answer is unclear, raise a written query to the engineer of record with the joint sketch, materials, thicknesses and service. Record the reply on the inspection test plan.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can D1.1 be used for stainless steel?",
      "a": "No. Its limitations clause sends stainless steel to AWS D1.6. A contract could invoke other requirements, but the stainless welding rules should come from D1.6 or another document the engineer names."
    },
    {
      "q": "Does every bridge weld fall under D1.5?",
      "a": "D1.5 applies to bridge work that follows AASHTO or AREMA requirements. Ancillary items, pedestrian structures and temporary works may be specified differently, so check the design specification and owner provisions."
    },
    {
      "q": "Is there a thickness below which D1.1 does not apply?",
      "a": "The limitations clause excludes steel thinner than 1/8 in. (3 mm) and points to D1.3 for sheet steel. Confirm the wording in the edition named on your contract."
    },
    {
      "q": "Can one NDT report cover welds under two codes?",
      "a": "It can, provided each line states its governing code, edition and acceptance clause. Separate report sheets are usually easier to review and reduce the chance of applying the wrong limit."
    },
    {
      "q": "Which code covers a process pipe?",
      "a": "None of these three. Pressure piping is excluded from D1.1 and follows a piping code such as the ASME B31 series, as the contract states."
    },
    {
      "q": "Do the D1 codes certify NDT technicians?",
      "a": "The codes state what qualification they accept. Certification itself comes from the employer under a written practice, or from a central body where the code or contract calls for that."
    }
  ],
  "related": [
    "/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8",
    "/library/asme-section-viii-div-2-vs-div-1-ndt-comparison",
    "/international",
    "/guides/written-practice-procedure-acceptance"
  ],
  "references": [
    {
      "label": "AWS D1.1 limitations clause (AWS)",
      "url": "https://app.aws.org/mwf/attachments/30/59330/Limitations.pdf"
    },
    {
      "label": "AWS D1.6 scope extract (AWS)",
      "url": "https://app.aws.org/technical/D1-6scope.pdf"
    },
    {
      "label": "AASHTO/AWS D1.5 Bridge Welding Code (AWS)",
      "url": "https://www.aws.org/standards-and-publications/codes-and-standards/d15m/"
    },
    {
      "label": "AWS D1.1:2025 summary of changes (ANSI blog)",
      "url": "https://blog.ansi.org/ansi/aws-d1-1-2025-structural-welding-code-steel/"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-standards-library.vercel.app/library/aws-d1-1-vs-aws-d1-5-vs-aws-d1-6-pick-the-correct-code" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-standards-library.vercel.app/library/aws-d1-1-vs-aws-d1-5-vs-aws-d1-6-pick-the-correct-code", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
