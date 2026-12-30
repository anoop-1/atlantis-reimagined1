// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "weld-quality-resource",
  "path": "/methods/weld-mapping-as-a-quality-discipline",
  "title": "Weld Mapping: Numbering, Traceability and Repair History",
  "description": "How to build a weld map that holds up: joint numbering, heat and welder links, repairs and cut-outs, lot sampling, a daily routine and a recall test.",
  "h1": "Weld mapping as a quality discipline, from joint number to handover",
  "summary": "A weld map ties every joint on a drawing to its material, procedure, welder, examinations and repairs. It works only if each joint has one permanent number and the map is updated the day something changes. Test it with two questions: can you find any joint from its record, and can you find every joint affected by one bad heat or welder?",
  "offer": "erp",
  "handoff": "Outside help makes sense when joint records already sit in several spreadsheets that disagree, or when a project needs one register linking welds, certificates and examination reports before work begins.",
  "sections": [
    {
      "heading": "What the map must be able to answer",
      "html": "\u003cp>A weld map is a marked drawing. A weld log is the table behind it. People use the names loosely, but you need both. This page is for the quality manager or document controller who will be asked, usually at the worst moment, to prove what happened at one joint.\u003c/p>\u003cp>Judge the system by the questions it can answer without phone calls.\u003c/p>\u003ctable>\u003ccaption>Questions a working weld map should answer\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Asked by\u003c/th>\u003cth>Data needed\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Where is joint 47?\u003c/td>\u003ctd>Field inspector\u003c/td>\u003ctd>Drawing, revision, location mark\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Who made its root pass?\u003c/td>\u003ctd>Client auditor\u003c/td>\u003ctd>Welder identity by pass or layer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Was the welder qualified that day?\u003c/td>\u003ctd>Inspector\u003c/td>\u003ctd>Welder record, date, range\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Which joints contain heat H2231?\u003c/td>\u003ctd>Quality manager\u003c/td>\u003ctd>Heat number on both sides of each joint\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Which examinations are still open?\u003c/td>\u003ctd>Project planner\u003c/td>\u003ctd>Required extent against completed reports\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How many repairs did it have?\u003c/td>\u003ctd>Owner's engineer\u003c/td>\u003ctd>Attempt history\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>If answering any of these takes an afternoon, the fault is in the map, not the person searching.\u003c/p>"
    },
    {
      "heading": "Give each joint one permanent number",
      "html": "\u003cp>A joint number is an identity, not a description. Do not build pipe size, welder or status into it, because all of those can change. Keep it short enough to paint legibly on steel.\u003c/p>\u003cp>Assign numbers from the approved drawing before cutting starts. If the shop adds a joint because a pipe length was short, give it a new number and mark the drawing. Do not squeeze it in as an unofficial \"47-and-a-half\" remembered only by the foreman.\u003c/p>\u003ctable>\u003ccaption>A simple numbering pattern\u003c/caption>\u003cthead>\u003ctr>\u003cth>Event\u003c/th>\u003cth>Number\u003c/th>\u003cth>Reason\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Original joint\u003c/td>\u003ctd>47\u003c/td>\u003ctd>Permanent identity\u003c/td>\u003c/tr>\u003ctr>\u003ctd>First repair\u003c/td>\u003ctd>47 R1\u003c/td>\u003ctd>Same joint, local excavation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Second repair\u003c/td>\u003ctd>47 R2\u003c/td>\u003ctd>Shows the count at a glance\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Joint cut out and rewelded\u003c/td>\u003ctd>47 C1\u003c/td>\u003ctd>A new weld in the same place\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Added joint due to a pup piece\u003c/td>\u003ctd>212\u003c/td>\u003ctd>Next free number; not a variant of 47\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Joint deleted by design change\u003c/td>\u003ctd>47, void\u003c/td>\u003ctd>Never reused\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Note the difference between R and C. A repair leaves part of the first weld in place, so its history still matters. A cut-out removes the weld and its heat-affected zone, so examinations start again. Write the chosen letters into the procedure. Projects fail when the shop uses \"R\" for a repair and the site uses it for \"re-weld\".\u003c/p>"
    },
    {
      "heading": "Fields worth keeping, and fields that waste time",
      "html": "\u003cp>The log should stay lean. Each field needs an owner and a use.\u003c/p>\u003ch3>Fields to enter before welding\u003c/h3>\u003cul>\u003cli>Joint number, drawing and revision, line or assembly.\u003c/li>\u003cli>Joint type, diameter, thickness and shop or field status.\u003c/li>\u003cli>Material and heat number on side A and side B.\u003c/li>\u003cli>Welding procedure and revision.\u003c/li>\u003cli>Required examinations with extent and source document.\u003c/li>\u003c/ul>\u003ch3>Fields to enter during and after welding\u003c/h3>\u003cul>\u003cli>Date, welder for root and for remaining passes, filler batch.\u003c/li>\u003cli>Preheat and interpass check where required.\u003c/li>\u003cli>Visual result with inspector identity.\u003c/li>\u003cli>Report numbers for each examination, and result.\u003c/li>\u003cli>Heat treatment chart, hardness report, pressure test package.\u003c/li>\u003cli>Repairs with reason, procedure and re-examination.\u003c/li>\u003c/ul>\u003cp>Avoid a free-text \"remarks\" column as the main home for anything important. Nobody can count or filter remarks. If a remark appears three times, make it a field.\u003c/p>\u003cp>What codes ask for differs. Pipeline, pressure vessel, structural and high-purity rules each have their own record and marking needs. US pipeline safety rules, for example, address qualified and documented welding procedures in 49 CFR 192.225. Take the mandatory fields from the contract documents and list the source against each one in the \u003ca href=\"/guides/weld-acceptance-document-map\">acceptance document map\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Run the map as a daily habit",
      "html": "\u003cp>Maps decay fastest on busy days. A short fixed routine keeps them honest.\u003c/p>\u003col>\u003cli>\u003cstrong>Before the shift:\u003c/strong> issue the joint list with the current drawing revision. Withdraw the old one.\u003c/li>\u003cli>\u003cstrong>At fit-up:\u003c/strong> the inspector reads heat numbers from the metal, not from the pick list.\u003c/li>\u003cli>\u003cstrong>At completion:\u003c/strong> the welder marks the joint with number and stamp or paint, as the material allows.\u003c/li>\u003cli>\u003cstrong>Before leaving:\u003c/strong> the day's joints are entered and compared with a photo of the marked drawing.\u003c/li>\u003cli>\u003cstrong>Next morning:\u003c/strong> someone other than the person who typed it checks a sample against the steel.\u003c/li>\u003c/ol>\u003cp>Take care with marking. Hard stamps can start cracks in some service, and some markers contain chlorides that harm stainless steel. The project specification should name what is allowed.\u003c/p>\u003cp>Example: the crew reports 18 joints. The log gains 17 rows. The drawing shows 18 crosses. One joint is therefore missing from the log, and tomorrow's examination request will omit it. A three-way count of crew, log and drawing takes two minutes and finds this the same day.\u003c/p>"
    },
    {
      "heading": "Use the map to pick examination samples properly",
      "html": "\u003cp>Partial examination depends on lots. A common pattern is a percentage of each welder's joints. The map has to define the lot first and count second.\u003c/p>\u003cp>Suppose 120 joints were made by three welders, and 10 percent of each welder's work must be examined. The numbers are illustrative.\u003c/p>\u003ctable>\u003ccaption>Example: sample size by welder lot\u003c/caption>\u003cthead>\u003ctr>\u003cth>Welder\u003c/th>\u003cth>Joints\u003c/th>\u003cth>10 percent\u003c/th>\u003cth>Rounded up\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A\u003c/td>\u003ctd>44\u003c/td>\u003ctd>4.4\u003c/td>\u003ctd>5\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B\u003c/td>\u003ctd>51\u003c/td>\u003ctd>5.1\u003c/td>\u003ctd>6\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C\u003c/td>\u003ctd>25\u003c/td>\u003ctd>2.5\u003c/td>\u003ctd>3\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Total\u003c/td>\u003ctd>120\u003c/td>\u003ctd>12.0\u003c/td>\u003ctd>14\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Counting the pool gives 12, while counting by lot gives 14. Worse, a pool of 12 might include no joints from welder C. The map should show who chose the sample, when, and from which list. If a welder chooses his own best joints, the sample is worthless even when the count is right.\u003c/p>\u003cp>Penalty rules also run on the map. When a sampled joint fails, many codes call for extra joints from the same lot. That is possible only if the lot was frozen before the result came in. Read the governing code for the number of extra joints and what follows a second failure.\u003c/p>"
    },
    {
      "heading": "Test the map with a mock recall",
      "html": "\u003cp>Audits check whether boxes are filled. A recall test checks whether the system works. Pick one heat number, one welder and one filler batch, then start the clock.\u003c/p>\u003cp>Example: the mill reports that heat H2231 has a wrong certificate. The log shows it on side A of joints 12, 13, 31 and on side B of joints 30 and 58. Side B matters. A log with only one heat column would have returned three joints and left two in the line.\u003c/p>\u003cp>After the search, walk to at least two of the joints and read the metal. Then run the test backwards: choose an unlabelled joint in the plant and find its record from the drawing. The forward test proves the table. The backward test proves the marking.\u003c/p>\u003cp>Write down three results: time taken, joints found and joints missed. Repeat it halfway through the project, when there is still time to repair the system.\u003c/p>"
    },
    {
      "heading": "Handle changes and conflicts",
      "html": "\u003cp>Real maps collect contradictions. Decide in advance which source wins.\u003c/p>\u003ctable>\u003ccaption>Common conflicts and how to settle them\u003c/caption>\u003cthead>\u003ctr>\u003cth>Conflict\u003c/th>\u003cth>First action\u003c/th>\u003cth>Do not\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Heat on metal differs from log\u003c/td>\u003ctd>Hold the joint; read both sides again and photograph\u003c/td>\u003ctd>Correct the log quietly to match the pick list\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Two joints carry the same number\u003c/td>\u003ctd>Stop issuing reports; renumber one with a cross-reference\u003c/td>\u003ctd>Guess which report belongs to which\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Report uses an old drawing revision\u003c/td>\u003ctd>Compare joint positions; reissue the reference if needed\u003c/td>\u003ctd>Stamp the old report as current\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Welder stamp unreadable\u003c/td>\u003ctd>Check the shift record and supervisor's list\u003c/td>\u003ctd>Assign the welder by handwriting alone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Examination dated before repair\u003c/td>\u003ctd>Treat the joint as open\u003c/td>\u003ctd>Count it as final acceptance\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Corrections need a trail: old value, new value, reason, name and date. An entry that changed without a trace is more damaging in an audit than an honest blank.\u003c/p>\u003cp>Repair history deserves extra care. Each attempt needs its own excavation, weld and examination entries, in time order. The \u003ca href=\"/guides/repair-reexamination-evidence-chronology\">repair sequence guide\u003c/a> sets out that order in detail.\u003c/p>"
    },
    {
      "heading": "Three warning signs that the map is failing",
      "html": "\u003cp>\u003cstrong>The status column is always green.\u003c/strong> On a real job some joints are waiting, some are rejected and some are on hold. A log with no open items usually means that nobody records them until they are closed.\u003c/p>\u003cp>\u003cstrong>Entries arrive in blocks.\u003c/strong> Forty joints entered on Friday evening with the same time and preheat value were probably filled from memory. Compare the entry date with the welding date once a week. A growing gap is an early signal that the site needs help with records, not another reminder.\u003c/p>\u003cp>\u003cstrong>Reports outnumber joints, or the reverse.\u003c/strong> Count the joints that need an examination, then count accepted reports by joint number. The two numbers should reconcile, with repairs listed separately. If they do not, find the reason that week. After insulation, coating or burial, the missing joint may be very hard to reach.\u003c/p>"
    },
    {
      "heading": "Paper, spreadsheet or database",
      "html": "\u003cp>A paper map on a clipboard works for forty joints. A spreadsheet works for a few hundred, if one person controls it. Past that point, parallel copies start to appear, and nobody knows which is current. A database helps when it links joints to drawings, welder qualifications, certificates and reports instead of holding file names alone.\u003c/p>\u003cp>Software can warn that a welder's qualification is out of date or that a report is missing. It cannot tell whether the heat number was read from the pipe or copied from a list, and it does not accept welds. Acceptance stays with the authorised person. Before you buy or build anything, run the numbering pattern and daily routine on paper for one week. A poor process moved into software is only a faster poor process.\u003c/p>\u003cp>Keep an export that opens without the original program. Owners may need these records many years after the contractor has left.\u003c/p>"
    },
    {
      "heading": "Hand over a map the owner can use",
      "html": "\u003cp>The final package should include the as-built drawing with every joint, the complete log, a list of void numbers, a list of open or conceded items, and the reports filed by joint number. State which joints were not examined because the plan was partial. Silence on that point is often read as full coverage.\u003c/p>\u003cp>A map proves identity and sequence. It does not prove that the weld is sound, that a certificate is genuine or that the examiner had a good day. Those need material checks, competent examination and surveillance. The map's job is to make sure the evidence belongs to the right piece of steel.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Who should own the weld map?",
      "a": "One named person in quality or document control, with a deputy. Welding, inspection and planning all supply data, but only the owner issues numbers and releases revisions. Shared ownership usually leads to duplicate numbers."
    },
    {
      "q": "Should tack welds and seal welds be numbered?",
      "a": "Follow the contract. Pressure-retaining and load-bearing welds normally need identity. Seal welds and attachments to pressure parts are often forgotten, so decide before work starts and show the rule on the drawing legend."
    },
    {
      "q": "How do I number welds on repeated identical spools?",
      "a": "Use the spool's own serial number plus the joint number, for example S014-03. Then joint 03 can appear on each spool without confusion. Reports must quote the full identity every time."
    },
    {
      "q": "Can photographs replace the log?",
      "a": "They support it. A dated photo with the joint number visible is strong evidence of marking and position. It cannot be sorted by welder or heat, so the table still has to exist."
    },
    {
      "q": "What if a welder's mark is missing after painting?",
      "a": "Rely on the map, provided it was completed before painting. If the location can be fixed from the drawing and dimensions, record that. If not, the joint's identity is unproven and the quality manager must decide what evidence is needed."
    },
    {
      "q": "How often should the drawing be updated?",
      "a": "Mark up the same day and issue a clean revision at agreed points, such as spool release or test package completion. Waiting until handover turns the as-built drawing into a memory exercise."
    }
  ],
  "related": [
    "/guides/weld-acceptance-document-map",
    "/guides/repair-reexamination-evidence-chronology",
    "/methods/orbital-welding-inspection-semiconductor-pharma-piping"
  ],
  "references": [
    {
      "label": "Cornell Legal Information Institute, 49 CFR 192.225 Welding procedures",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.225"
    },
    {
      "label": "American Petroleum Institute, guidance on auditing the welding process (WI-2016)",
      "url": "https://www.api.org/-/media/Files/Certification/Monogram-APIQR/0_API-Monogram-APIQR/Resources/WI-2016_Guidance_on_Auditing_Welding_Process_20230206.pdf"
    },
    {
      "label": "The Fabricator, documenting welds from an orbital welding power supply",
      "url": "https://www.thefabricator.com/thewelder/article/tubepipefabrication/documenting-welds-from-an-orbital-welding-power-supply"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://weld-quality-resource.vercel.app/methods/weld-mapping-as-a-quality-discipline" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://weld-quality-resource.vercel.app/methods/weld-mapping-as-a-quality-discipline", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
