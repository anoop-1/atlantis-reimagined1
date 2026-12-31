// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-knowledge-hub",
  "path": "/guides/reading-ndt-procedures-asme-section-v-walkthrough",
  "title": "How to Read (and Write) an ASME Section V NDT Procedure",
  "description": "Read an ASME Section V procedure in the right order, sort essential from nonessential variables, then draft, prove and approve your own from a blank page.",
  "h1": "Reading an NDT Procedure: An ASME Section V Walkthrough",
  "summary": "Read the referencing code first, then the Section V article, then the procedure. The referencing code says what must be examined and what is acceptable. Section V says how to do the examination. The procedure turns both into settings for one job. Check the edition, the scope and the essential variables, then follow one weld through every step to see whether the document can really be used.",
  "offer": "consulting",
  "handoff": "Bring in an independent Level III when no one in the company holds that certification in the method, when a procedure must be demonstrated to an Inspector, or when an auditor has questioned a variable range.",
  "related": [
    "/guides/practical-vt-checklist-for-new-level-i-inspectors",
    "/guides/ndt-method-selection-decision-framework-2026",
    "/certifications/asnt-level-iii"
  ],
  "sections": [
    {
      "heading": "Three documents, three different jobs",
      "html": "\u003cp>A technician or quality engineer handed a procedure tends to open it at page one. That is the wrong place. A procedure under ASME Section V makes sense only beside two other documents.\u003c/p>\u003ctable>\u003ccaption>Which document answers which question\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Where the answer lives\u003c/th>\u003cth>Common mistake\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Does this weld need examination, and how much of it?\u003c/td>\u003ctd>The referencing code section or contract\u003c/td>\u003ctd>Looking for the extent in Section V\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What is acceptable?\u003c/td>\u003ctd>The referencing code section or contract\u003c/td>\u003ctd>Quoting a Section V recording level as an acceptance limit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How must the method be carried out?\u003c/td>\u003ctd>The Section V article for that method\u003c/td>\u003ctd>Treating the article as a ready-made work instruction\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Which probe, film, yoke or light, at what setting?\u003c/td>\u003ctd>The employer's written procedure\u003c/td>\u003ctd>Copying the whole range from the code\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Who may do it?\u003c/td>\u003ctd>The employer's written practice and the code that calls for it\u003c/td>\u003ctd>Assuming a certificate from elsewhere transfers\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>ASME presents Section V as requirements and methods for nondestructive examination that apply when another code section calls for them. So the chain always starts elsewhere. A vessel built to Section VIII, for example, sends you to Section V for technique. It keeps the acceptance decision for itself.\u003c/p>\u003cp>Before you read a line of the procedure, write down the referencing document and its edition. If nobody can name it, the examination has no acceptance basis yet.\u003c/p>"
    },
    {
      "heading": "Finding your way around Section V",
      "html": "\u003cp>The book has two parts that matter to most readers. Subsection A holds the method articles. Subsection B holds ASTM standards that ASME has adopted, renumbered with an SE or similar prefix. An article may point to one of them, and it then becomes part of the requirement in the way the article says.\u003c/p>\u003ctable>\u003ccaption>Articles a shop meets most often\u003c/caption>\u003cthead>\u003ctr>\u003cth>Article\u003c/th>\u003cth>Subject\u003c/th>\u003cth>Typical first question\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>General requirements\u003c/td>\u003ctd>Must the procedure be written, demonstrated or both?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>Radiographic examination\u003c/td>\u003ctd>Is the image quality shown on every film?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>Ultrasonic examination of welds\u003c/td>\u003ctd>Which calibration block fits this thickness?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>Ultrasonic examination of materials\u003c/td>\u003ctd>Straight beam, angle beam or both?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6\u003c/td>\u003ctd>Liquid penetrant examination\u003c/td>\u003ctd>Is the part inside the temperature range?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>7\u003c/td>\u003ctd>Magnetic particle examination\u003c/td>\u003ctd>Is the field applied in two directions?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8\u003c/td>\u003ctd>Eddy current examination\u003c/td>\u003ctd>What reference standard was used?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>9\u003c/td>\u003ctd>Visual examination\u003c/td>\u003ctd>Direct or remote?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10\u003c/td>\u003ctd>Leak testing\u003c/td>\u003ctd>Which technique, and at what pressure?\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Edition matters. The 2025 edition of Section V was issued in July 2025. A job may be tied to an older one by contract or by law. A procedure written to a newer edition does not automatically fit an older job, or the reverse. The insurer HSB, reviewing the 2025 changes, notes that the edition adopts the 2024 edition of SNT-TC-1A for personnel qualification. A company working to it would need to compare that with its own written practice.\u003c/p>\u003cp>Paragraph numbers follow the article. T-2xx belongs to Article 2, T-4xx to Article 4, T-9xx to Article 9. Once you see that pattern you can tell at a glance when a procedure for one method quotes a paragraph from another. It is a common trace of copy and paste.\u003c/p>"
    },
    {
      "heading": "The reading order that finds problems early",
      "html": "\u003cp>Read the document in the order that lets you stop soonest.\u003c/p>\u003col>\u003cli>\u003cstrong>Title block.\u003c/strong> Number, revision, date, approver, and the approver's level and method.\u003c/li>\u003cli>\u003cstrong>Scope.\u003c/strong> Materials, thickness, product form and joint types. Is your item inside every limit?\u003c/li>\u003cli>\u003cstrong>References.\u003c/strong> Editions named, and matching the job.\u003c/li>\u003cli>\u003cstrong>Variables.\u003c/strong> The list or table that shows what may change and what may not.\u003c/li>\u003cli>\u003cstrong>Acceptance.\u003c/strong> A named table or paragraph, or a clear statement of where to find it.\u003c/li>\u003cli>\u003cstrong>Personnel.\u003c/strong> The level required to set up, to examine and to interpret.\u003c/li>\u003cli>\u003cstrong>Method steps.\u003c/strong> Only now, in detail.\u003c/li>\u003cli>\u003cstrong>Records.\u003c/strong> Does the form collect every variable the procedure controls?\u003c/li>\u003c/ol>\u003cp>Most unusable procedures fail at step two or step eight. The scope says \"all thicknesses\" and the demonstration was on half-inch plate. Or the text controls the dwell time and the form has nowhere to write it.\u003c/p>"
    },
    {
      "heading": "Essential and nonessential variables, in plain words",
      "html": "\u003cp>Each method article lists the items a procedure must address. Section V splits them into two kinds.\u003c/p>\u003cp>An \u003cstrong>essential variable\u003c/strong> is one that could change whether the method finds the flaw. When procedure qualification is required by the referencing code, changing an essential variable means showing again that the procedure works. A \u003cstrong>nonessential variable\u003c/strong> still has to be stated. It can be changed by revising the document, with no new demonstration.\u003c/p>\u003cp>The lists differ by method and edition, so use the table in the article for your job. The examples below show how to think about it. They are not a copy of any table.\u003c/p>\u003ctable>\u003ccaption>Changes on a Monday morning: what to ask\u003c/caption>\u003cthead>\u003ctr>\u003cth>Proposed change\u003c/th>\u003cth>Why it might matter\u003c/th>\u003cth>What to do before work starts\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Penetrant brand runs out; another is on the shelf\u003c/td>\u003ctd>The chemistry and the family of materials change\u003c/td>\u003ctd>Look up material type in the PT table; expect to treat it as essential\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Part is at 38°F instead of 60°F\u003c/td>\u003ctd>Penetrant flows and drains differently when cold\u003c/td>\u003ctd>Check the standard temperature range in Article 6; outside it, the procedure needs proof at that temperature\u003c/td>\u003c/tr>\u003ctr>\u003ctd>A new yoke of the same type\u003c/td>\u003ctd>Lifting power may differ\u003c/td>\u003ctd>Verify the yoke as the article requires and record its identity\u003c/td>\u003c/tr>\u003ctr>\u003ctd>A 70 degree wedge in place of 60\u003c/td>\u003ctd>The beam reaches different parts of the weld\u003c/td>\u003ctd>Check the UT table; redo calibration and coverage in any case\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Different form layout\u003c/td>\u003ctd>The examination is unchanged\u003c/td>\u003ctd>Revise the document; confirm no field was lost\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Technician with a different certificate\u003c/td>\u003ctd>The person is a variable too\u003c/td>\u003ctd>Check personnel requirements in the procedure and the written practice\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>When you cannot decide, ask one thing: could this change hide a flaw that yesterday's set-up would have shown? If yes, or if you are not sure, it goes to the Level III before the job, not into a note afterwards.\u003c/p>"
    },
    {
      "heading": "Following one weld through the paper",
      "html": "\u003cp>The surest test of a procedure is to walk an imaginary job through it. Take a pencil and an invented item: a penetrant examination of a stainless nozzle weld, metal temperature 65°F, solvent-removable colour contrast penetrant.\u003c/p>\u003ctable>\u003ccaption>Example trace, penetrant procedure PT-03 (invented)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>What the reader needs\u003c/th>\u003cth>Found in PT-03?\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Item in scope\u003c/td>\u003ctd>Austenitic stainless, welds\u003c/td>\u003ctd>Yes, section 1\u003c/td>\u003ctd>Pass\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Temperature\u003c/td>\u003ctd>65°F against the stated range\u003c/td>\u003ctd>Yes, 40 to 125°F\u003c/td>\u003ctd>Pass\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cleaning\u003c/td>\u003ctd>Cleaner named, drying time given\u003c/td>\u003ctd>Cleaner named, no drying time\u003c/td>\u003ctd>Gap\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dwell\u003c/td>\u003ctd>A minimum for this material and flaw\u003c/td>\u003ctd>\"Per manufacturer\"\u003c/td>\u003ctd>Gap: which data sheet and revision?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Excess removal\u003c/td>\u003ctd>Wipe, never spray on the part\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>Pass\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Developing time\u003c/td>\u003ctd>Start and end of the reading window\u003c/td>\u003ctd>Minimum only\u003c/td>\u003ctd>Gap: when is it too late?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Light\u003c/td>\u003ctd>Minimum level and how it is checked\u003c/td>\u003ctd>Level only\u003c/td>\u003ctd>Gap: no check described\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Acceptance\u003c/td>\u003ctd>Named paragraph for this item\u003c/td>\u003ctd>\"ASME\"\u003c/td>\u003ctd>Gap: names no section\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Report\u003c/td>\u003ctd>Fields for all of the above\u003c/td>\u003ctd>No temperature field\u003c/td>\u003ctd>Gap\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A quick read would have called this procedure complete. The trace finds three passes and six gaps. None of them is exotic. Each would leave a technician guessing, and two technicians would guess differently.\u003c/p>\u003cp>A mirror of the same method works for audits. Pick a finished report and trace it backwards. Every value on it should have a source in the procedure. Every limit in the procedure should leave a mark on the report.\u003c/p>"
    },
    {
      "heading": "Starting from a blank page: gather before you type",
      "html": "\u003cp>Writing a procedure is easier when most of it is decided before the first sentence. Collect the following.\u003c/p>\u003cul>\u003cli>The referencing code, contract clauses and edition\u003c/li>\u003cli>The relevant Section V article, open at its procedure requirements table\u003c/li>\u003cli>Drawings or a list of joint types, materials and thickness limits\u003c/li>\u003cli>The equipment you own, by make and model, and its calibration records\u003c/li>\u003cli>Consumable data sheets\u003c/li>\u003cli>The written practice, to name personnel levels correctly\u003c/li>\u003cli>Samples that could be used to prove the method, with known flaws\u003c/li>\u003c/ul>\u003cp>Then set the scope as \u003cem>narrow\u003c/em> as the work allows. A wide scope looks useful. It also has to be proved across its whole range. Two short procedures that fit the shop are better than one that claims every metal from foil to forging.\u003c/p>"
    },
    {
      "heading": "Drafting: say what to do, with a number and a tool",
      "html": "\u003cp>The code is written so that many companies can comply. A procedure is written so that one person can act. Convert each \"shall\" into an instruction with a value, a tolerance, a tool and a record.\u003c/p>\u003ctable>\u003ccaption>From requirement to instruction (illustrative wording)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Weak draft\u003c/th>\u003cth>Usable draft\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lighting shall be adequate.\u003c/td>\u003ctd>Measure light at the weld with meter type LM-2. Do not start below 100 footcandles. Record the reading in box 9.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Clean the surface.\u003c/td>\u003ctd>Remove slag and spatter for 1 in. on each side of the weld. Wipe with cleaner C-1. Wait 5 minutes. Surface must be dry to a white cloth.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scan with sufficient overlap.\u003c/td>\u003ctd>With the 0.50 in. wide probe, move over no more than 0.40 in. between passes. This gives 20 percent overlap.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Calibrate as required.\u003c/td>\u003ctd>Calibrate before the first weld, after any change of probe or cable, and at the end. If the end check fails, repeat every weld since the last good check.\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The third line can be checked: 0.50 minus 0.40 leaves 0.10 in., and 0.10 divided by 0.50 is 20 percent. Do that check on every number in the draft. The values shown are examples. Yours must come from the code, the maker's data or the demonstration.\u003c/p>\u003cp>Leave out theory. The person on the scaffold does not need two pages on sound waves. Put training material in the training file.\u003c/p>"
    },
    {
      "heading": "Proving it, approving it, keeping it alive",
      "html": "\u003cp>A procedure is a claim. Demonstration is the evidence. Codes that use Section V generally expect the procedure to be shown to work to the satisfaction of the Inspector, meaning the inspector the code recognises. An experienced shop does this in private first.\u003c/p>\u003col>\u003cli>Choose samples at the edges of the scope: thickest and thinnest, worst surface, hardest access.\u003c/li>\u003cli>Have someone who did not write the procedure carry it out, using only the document.\u003c/li>\u003cli>Note every question that person asks. Each question is a missing sentence.\u003c/li>\u003cli>Record settings, sample identity, known flaws, flaws found, false calls, date and names.\u003c/li>\u003cli>Revise, and repeat the steps that changed.\u003c/li>\u003cli>Have the Level III in that method review and approve.\u003c/li>\u003cli>Demonstrate to the Inspector or customer where required, and file the signed record with the procedure.\u003c/li>\u003c/ol>\u003cp>After approval, control the copies. One current revision is at the point of use. The older one is kept but marked. Each revision states what changed and whether a new demonstration was needed, with the reason.\u003c/p>\u003cp>Set triggers for review: a new code edition for new work, a new instrument, a repeated question from the field, or an audit finding. A date in the diary helps, but events catch more.\u003c/p>"
    },
    {
      "heading": "If the document and the job disagree",
      "html": "\u003cp>Sooner or later the part will not fit the procedure. The wall is thicker, the metal is colder, the back is closed. Stop, and record the mismatch in one line. Then choose a legitimate route: another approved procedure, a revision with whatever proof it needs, or a written decision from the people who own the requirement.\u003c/p>\u003cp>Do not adjust quietly and report as normal. A result obtained outside the procedure is not a result under the procedure, even if the weld was perfect. If you discover the mismatch after the work, tell the Level III, list the affected items, and let the owner of the code requirement decide whether they are examined again.\u003c/p>\u003cp>No procedure decides whether equipment is safe to run. It produces a described finding against a stated criterion. For help choosing the method in the first place, see the \u003ca href=\"/guides/ndt-method-selection-decision-framework-2026\">method selection framework\u003c/a>. For a short example of a written instruction in use, see the \u003ca href=\"/guides/practical-vt-checklist-for-new-level-i-inspectors\">VT checklist\u003c/a>. Terms are defined in the \u003ca href=\"/glossary\">glossary\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does ASME Section V contain acceptance criteria?",
      "a": "It is mainly about how to examine. Acceptance limits normally come from the referencing code section, the contract or the owner's specification. Some reference levels in Section V are for recording or evaluation and should not be read as limits."
    },
    {
      "q": "What is an essential variable in an NDT procedure?",
      "a": "An item that could affect whether the examination finds the flaw. When qualification is required, changing it means the procedure must be shown to work again. The table in the relevant article lists them."
    },
    {
      "q": "Who should approve an NDT procedure?",
      "a": "Normally a Level III certified in that method under the employer's written practice, plus anyone the contract names. Check the referencing code for further approval or demonstration."
    },
    {
      "q": "Can I buy a generic procedure and use it?",
      "a": "As a starting text, perhaps. It still has to match your code edition, equipment, materials and people, and it must be demonstrated by you if the code asks for that."
    },
    {
      "q": "Is a procedure the same as a technique sheet?",
      "a": "No. The procedure sets the rules and the allowed ranges. A technique sheet or work instruction gives the exact settings for one item within those ranges."
    },
    {
      "q": "Do I have to rewrite everything when a new edition appears?",
      "a": "Not automatically. Find which edition each job is tied to. For new work under the new edition, compare the article's requirements table line by line and revise what changed."
    },
    {
      "q": "How long should a procedure be?",
      "a": "Long enough that a qualified stranger could repeat the examination without asking you. If theory or history is making it longer, move that elsewhere."
    }
  ],
  "references": [
    {
      "label": "ASME: BPVC Section V, Nondestructive Examination",
      "url": "https://www.asme.org/codes-standards/find-codes-standards/bpvc-section-v-nondestructive-examination"
    },
    {
      "label": "HSB (Munich Re): Pressure Points, changes in the 2025 ASME code",
      "url": "https://www.munichre.com/hsb/en/services/engineering/global-inspection/resource-center/pressure-points/25q402.en.html"
    },
    {
      "label": "ANSI Webstore: ASME BPVC 2025 listing",
      "url": "https://webstore.ansi.org/standards/asme/bpvc2025-2587154"
    },
    {
      "label": "US NRC: NDE Technology and Codes Student Manual, visual examination chapter",
      "url": "https://www.nrc.gov/docs/ML1214/ML12146A175.pdf"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-knowledge-hub.vercel.app/guides/reading-ndt-procedures-asme-section-v-walkthrough" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-knowledge-hub.vercel.app/guides/reading-ndt-procedures-asme-section-v-walkthrough", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
