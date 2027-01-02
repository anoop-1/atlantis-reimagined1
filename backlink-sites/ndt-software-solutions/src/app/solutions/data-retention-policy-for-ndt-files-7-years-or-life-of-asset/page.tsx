// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-software-solutions",
  "path": "/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset",
  "title": "NDT Data Retention: 7 Years or the Life of the Asset?",
  "description": "Seven years is not a universal NDT rule. See which rules set retention periods, how to build a schedule by record type, and how to keep files readable.",
  "h1": "How long to keep NDT files: seven years or the life of the asset",
  "summary": "There is no general seven-year rule for NDT records. Retention depends on the record type, the asset and the rules that apply to it. Condition history for pressure equipment and pipelines is usually kept for the life of the asset, while some daily or routine records have short fixed periods. Write a schedule by record type, then take the longest period that applies.",
  "offer": "reporting",
  "handoff": "Outside help is useful when several regulators, client contracts and construction codes overlap on the same asset, or when old data sits in formats nobody can open. Bring the record list, the asset register and the current contracts.",
  "sections": [
    {
      "heading": "The short answer for an integrity or quality manager",
      "html": "\u003cp>Treat \"seven years\" as a habit borrowed from financial record keeping until someone shows you the clause that says it applies to your inspection files. An inspection record answers a different question from an invoice. The next inspector, the integrity engineer and an incident investigator want to know what the wall measured ten or twenty years ago and who measured it. A purge at seven years can destroy the first points on a thinning trend for a vessel that will run for decades.\u003c/p>\u003cp>A workable default has three tiers. Keep anything that describes the physical condition of an item for as long as the item exists, plus a margin after it is scrapped or sold. Keep proof of competence and equipment status for as long as the inspections they support are relied on. Keep short-lived working material only for the period a rule or contract states. The rest of this article shows where the fixed numbers come from and how to apply them.\u003c/p>"
    },
    {
      "heading": "What published rules actually say",
      "html": "\u003cp>The periods below come from the rules named. They apply only to the operators and activities those rules cover, mostly in the United States. Read the current text before you adopt any of them.\u003c/p>\u003ctable>\u003ccaption>Retention periods stated in selected United States rules and one inspection code\u003c/caption>\u003cthead>\u003ctr>\u003cth>Source\u003c/th>\u003cth>Record\u003c/th>\u003cth>Stated period\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>29 CFR 1910.119(e)(7), process safety management\u003c/td>\u003ctd>Process hazard analyses, revalidations and documented responses to recommendations\u003c/td>\u003ctd>The life of the process\u003c/td>\u003c/tr>\u003ctr>\u003ctd>29 CFR 1910.119(m)(7)\u003c/td>\u003ctd>Incident investigation reports\u003c/td>\u003ctd>Five years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>29 CFR 1910.119(o)(5)\u003c/td>\u003ctd>Compliance audit reports\u003c/td>\u003ctd>The two most recent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>49 CFR 192.947, gas transmission integrity management\u003c/td>\u003ctd>Records showing compliance with the subpart\u003c/td>\u003ctd>Useful life of the pipeline\u003c/td>\u003c/tr>\u003ctr>\u003ctd>49 CFR 195.404(b), hazardous liquid pipelines\u003c/td>\u003ctd>Pump station discharge pressure and abnormal operation records\u003c/td>\u003ctd>At least 3 years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>49 CFR 195.404(c)\u003c/td>\u003ctd>Pipe repairs; other part repairs; inspections and tests\u003c/td>\u003ctd>Useful life of the pipe; at least 1 year; at least 2 years or until the next inspection or test, whichever is longer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10 CFR 34.71, 34.75 and 34.85, industrial radiography licensees\u003c/td>\u003ctd>Source utilization logs, alarm and entrance control tests, certain surveys\u003c/td>\u003ctd>3 years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>API 510, 2006 edition, 7.8.1\u003c/td>\u003ctd>Permanent records of each equipment item\u003c/td>\u003ctd>Service life of each item\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Two points stand out. The process safety rule at 1910.119(j) requires each mechanical integrity inspection and test to be documented, but the paragraph does not say how long to keep that documentation. Silence is not permission to delete early. Also, the pipeline rules mix life-long and short periods in the same section, which is why one blanket number fails.\u003c/p>\u003cp>The API 510 line quotes the 2006 edition, which is available in public copy. Check the edition your site has adopted, and read the matching records clause in API 570 for piping and API 653 for tanks. Construction codes, boiler and pressure vessel jurisdictions, and client contracts can add periods of their own for radiographs and data reports.\u003c/p>"
    },
    {
      "heading": "Build the schedule by record type, not by department",
      "html": "\u003cp>A schedule written around folders or departments leaves gaps, because one inspection produces several kinds of record with different lives. List the record types first. The table is a starting proposal for discussion, not a legal statement.\u003c/p>\u003ctable>\u003ccaption>Example retention proposal for an owner with pressure equipment and piping (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Record type\u003c/th>\u003cth>Why it is needed later\u003c/th>\u003cth>Proposed rule\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Baseline and periodic thickness readings with location identifiers\u003c/td>\u003ctd>Corrosion rate and next inspection date\u003c/td>\u003ctd>Life of item plus a set margin\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reports with accept or reject decisions and disposition\u003c/td>\u003ctd>Proves the basis for returning to service\u003c/td>\u003ctd>Life of item plus margin\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Raw instrument files such as phased array or time of flight diffraction data\u003c/td>\u003ctd>Re-analysis and growth comparison\u003c/td>\u003ctd>Life of item for monitored flaws; contract period for routine acceptance welds\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Repair and alteration records, weld maps, material certificates\u003c/td>\u003ctd>Design basis for future engineering work\u003c/td>\u003ctd>Life of item\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Technician certifications, vision tests and training records\u003c/td>\u003ctd>Proves the person was qualified on the inspection date\u003c/td>\u003ctd>At least as long as the reports they signed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Calibration certificates and reference block records\u003c/td>\u003ctd>Shows the measurement could be trusted\u003c/td>\u003ctd>At least as long as the linked reports\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Procedure revisions\u003c/td>\u003ctd>Shows which instructions applied\u003c/td>\u003ctd>Every superseded revision, as long as any report cites it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Draft notes, duplicate exports, temporary copies\u003c/td>\u003ctd>None once the controlled record exists\u003c/td>\u003ctd>Delete on a short cycle\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The competence and calibration rows are the ones most often missed. A thickness survey from twelve years ago loses much of its value if nobody can show which gauge and transducer took it and whether the operator was certified then.\u003c/p>"
    },
    {
      "heading": "Work the longest period: a worked example",
      "html": "\u003cp>Example, with invented figures. A site commissions a vessel in 2008. A thickness survey is taken in 2012 and again in 2026. The site policy says \"seven years\", so the 2012 file was eligible for deletion in 2019.\u003c/p>\u003cp>Suppose nominal thickness is 16.0 mm, the 2012 reading at one location was 15.2 mm and the 2026 reading is 13.8 mm. The long-term loss from new is 2.2 mm over 18 years, about 0.12 mm per year. The loss between the surveys is 1.4 mm over 14 years, which is 0.10 mm per year. If the 2012 record had been deleted, and a second survey in 2029 read 13.2 mm, the only recent pair would be 2026 and 2029. That pair gives 0.6 mm over 3 years, or 0.20 mm per year. Which rate governs is an engineering judgement, and gauge repeatability can explain part of a short-interval change. The engineer can only weigh that if all three readings and the original value still exist.\u003c/p>\u003cp>The same logic sets the combined rule: when a regulator, a code, a contract and a litigation hold all touch one record, apply whichever keeps it longest. Record which source won, so that a later reviewer can revisit the choice when a contract ends.\u003c/p>"
    },
    {
      "heading": "Keep files readable, not just stored",
      "html": "\u003cp>Retention has failed if the file exists and cannot be opened. Native ultrasonic array files often need the maker's viewer, and that viewer may not run on a computer bought fifteen years later. Plan for three layers at the moment of capture:\u003c/p>\u003col>\u003cli>The native file, untouched, so that it can be re-analysed with the original tool.\u003c/li>\u003cli>A readable rendering, such as a PDF report with scan images and the key settings, which survives software change.\u003c/li>\u003cli>A neutral data export where one exists, so values and coordinates can be loaded into another system.\u003c/li>\u003c/ol>\u003cp>For digital imaging methods, ASTM E2339, known as DICONDE (digital imaging and communication in nondestructive evaluation), defines a common file format intended to keep images and technique parameters readable as equipment changes. It works together with method-specific practices and does not cover every instrument, so ask each equipment supplier what it can export.\u003c/p>\u003cp>Add a routine readability test. Once a year, pick a handful of the oldest files from each method, open them on a current computer and compare what you see with the report. Log the result. A failed test found early can still be fixed while an old laptop or licence is available.\u003c/p>"
    },
    {
      "heading": "Holds, transfers, disposal and integrity of the archive",
      "html": "\u003cp>A legal or investigation hold overrides the schedule. The system needs a way to freeze deletion for a named asset or date range, and to show who applied and lifted the freeze. Automatic purge rules without that switch are a risk.\u003c/p>\u003cp>When an asset changes owner, decide who takes the original records and who keeps a copy. When a contractor holds the data, write the handover format and deadline into the contract before work starts. Ask what happens to the data if the contractor's software subscription ends.\u003c/p>\u003ctable>\u003ccaption>Controls that show an archive can be relied on\u003c/caption>\u003cthead>\u003ctr>\u003cth>Control\u003c/th>\u003cth>What to check\u003c/th>\u003cth>Evidence to keep\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Backup and restore\u003c/td>\u003ctd>A copy exists away from the primary site and can actually be restored\u003c/td>\u003ctd>Dated restore test result\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Change detection\u003c/td>\u003ctd>Files have not altered since filing, for example by comparing stored hash values (digital fingerprints)\u003c/td>\u003ctd>Hash list and comparison log\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Access history\u003c/td>\u003ctd>Deletions and edits are traceable to a person\u003c/td>\u003ctd>Audit log retained as long as the records\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Disposal\u003c/td>\u003ctd>Only records past their date, with no hold, are destroyed\u003c/td>\u003ctd>Signed disposal list with asset and record type\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ownership\u003c/td>\u003ctd>One role answers for each record type\u003c/td>\u003ctd>Named role in the schedule\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Sites under the United States Food and Drug Administration electronic records rule, 21 CFR Part 11, have a specific version of the access history control: audit trails that record creation, change and deletion, and that are kept as long as the records themselves. Most industrial sites are outside that rule, but the idea transfers well. Access rights are covered further in the guide to \u003ca href=\"/solutions/role-based-access-control-for-inspection-data\">role-based access control\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Moving old records into a new system",
      "html": "\u003cp>Migration is where history is lost without anyone deciding to delete it. Before moving data, count records by type, asset and year. After moving, count again and reconcile the difference. Sample a set of records by hand and compare the values, units, location identifiers and attachments. Pay attention to units, since a column of readings that silently changes from inches to millimetres, or the reverse, will corrupt trends.\u003c/p>\u003cp>Keep the old database or an export of it until the reconciliation is signed. Photographs need their own check, because links between images and findings often break in transfer; see \u003ca href=\"/solutions/inspection-photo-management-best-practices\">inspection photo management\u003c/a>. If readings also feed a maintenance system, decide which copy is the record of reference, as discussed under \u003ca href=\"/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo\">CMMS integration\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Ultrasonic array files that feed an integrity system",
      "html": "\u003cp>Phased array and time of flight diffraction results often end up in two places: the native file on a file share and a few summarised values in an integrity platform. The summary is what people search, and the native file is what settles an argument about whether an indication has grown. Keep the link between them explicit, so that neither can be deleted as an apparent duplicate.\u003c/p>\u003cp>For each imported result, store the file name and hash, the instrument and software version, the scan plan revision, the probe and wedge identifiers, the datum used and the person who analysed it. Without the datum and scan direction, a later scan cannot be overlaid with confidence. Ask the platform supplier whether the native file is stored, referenced or discarded after import, and test the answer by exporting one record and opening it in the original viewer.\u003c/p>"
    },
    {
      "heading": "A one-page policy that people will follow",
      "html": "\u003cp>The policy itself can be short. State the purpose, the record types with their periods and the source of each period, the owner of each type, the hold procedure, the readability test and the disposal approval. Put the detailed table in an annex so that it can be updated when a rule changes. Review it each year and whenever a new regulator, client or asset class arrives.\u003c/p>\u003cp>Ask any software supplier these questions before buying or renewing: can retention be set by record type and asset; can deletion be blocked by a hold; can all data and attachments be exported in bulk without special fees or services; and are audit logs kept as long as the records? Judge the answers in a demonstration using your own sample files.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is seven years ever the right answer for NDT records?",
      "a": "It can be, where a contract or a specific rule sets it for a particular record. It should not be applied to condition history of equipment still in service without written agreement from the people who use that history."
    },
    {
      "q": "Who owns inspection data produced by a contractor?",
      "a": "The contract decides. State in it who owns raw files and reports, which formats are handed over, when, and what the contractor may keep or delete afterwards."
    },
    {
      "q": "Do scanned paper reports count as the record?",
      "a": "That depends on the regulator and the client. Where scans are accepted, check legibility page by page before destroying paper, and keep signatures and stamps visible in the image."
    },
    {
      "q": "What should happen to records when equipment is scrapped?",
      "a": "Set a margin after retirement that covers open claims, investigations and sale obligations. Legal staff should choose the length. Then dispose of the records with a signed list."
    },
    {
      "q": "Must raw phased array files be kept forever?",
      "a": "Keep them for the life of the item where a flaw is being monitored, because growth comparison needs the earlier scan. For routine acceptance welds, follow the construction code, client contract and your written schedule."
    }
  ],
  "related": [
    "/solutions/inspection-photo-management-best-practices",
    "/solutions/role-based-access-control-for-inspection-data",
    "/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo"
  ],
  "references": [
    {
      "label": "OSHA 29 CFR 1910.119, process safety management",
      "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119"
    },
    {
      "label": "49 CFR 195.404, maps and records (Cornell LII)",
      "url": "https://www.law.cornell.edu/cfr/text/49/195.404"
    },
    {
      "label": "49 CFR 192.947, integrity management records (Cornell LII)",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.947"
    },
    {
      "label": "10 CFR Part 34 Subpart E, radiography records (eCFR)",
      "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-34/subpart-E"
    },
    {
      "label": "API 510, 2006 edition, public copy",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.510.2006.pdf"
    },
    {
      "label": "ASTM E2339, DICONDE",
      "url": "https://store.astm.org/e2339-21.html"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-software-solutions.vercel.app/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-software-solutions.vercel.app/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
