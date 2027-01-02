// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-standards-library",
  "path": "/library/iso-17640-vs-en-iso-17640-piping-paut",
  "title": "ISO 17640 vs EN ISO 17640 for Piping PAUT Work",
  "description": "EN ISO 17640 adopts ISO 17640. See what can differ, why piping PAUT usually needs ISO 13588 and ISO 19285, and how to write the clause and scan plan.",
  "h1": "ISO 17640, EN ISO 17640 and phased array testing of pipe welds",
  "summary": "EN ISO 17640 carries the same technical text as ISO 17640; edition year and contract status are what differ. Both address manual ultrasonic testing of welds. Encoded phased array on pipe girth welds is normally specified under ISO 13588, with acceptance from ISO 19285 or the governing code, all with edition years stated.",
  "offer": "consulting",
  "handoff": "Outside support helps when a specification names the wrong standard or a phased array procedure needs qualification. An ultrasonic Level III can redraft the clause, build the scan plan and review demonstration results on representative pipe samples.",
  "sections": [
    {
      "heading": "Is there a technical difference?",
      "html": "\u003cp>For the technical content, no. EN ISO 17640 is the European adoption of ISO 17640: the same text, published by CEN with a European foreword and then issued by national bodies under prefixes such as BS EN ISO or DIN EN ISO. What can differ is the edition being cited, the national front matter, and the legal weight a contract or product standard gives it.\u003c/p>\u003cp>The more important point for piping phased array is that ISO 17640 is written for manual ultrasonic testing. Automated and semi-automated phased array testing of welds has its own standard, ISO 13588. This page is for the Level III or procedure writer who has been handed a specification saying 'PAUT to EN ISO 17640' and needs to turn it into something that can be carried out. PAUT means phased array ultrasonic testing.\u003c/p>"
    },
    {
      "heading": "What ISO 17640 covers",
      "html": "\u003cp>The 2018 edition, the fourth, applies to manual ultrasonic testing of fusion-welded joints in metallic materials 8 mm thick or more, with low ultrasonic attenuation, at object temperatures from 0 to 60 °C. It is aimed mainly at full penetration welds where weld and parent metal are ferritic.\u003c/p>\u003cp>It defines four testing levels, A to D, each with a different probability of detection. Level D is for special applications and applies when a specification defines it, covering cases such as non-ferritic metals, partial penetration welds, automated equipment or temperatures outside the stated range. Discontinuities may be assessed by echo amplitude and length, or by characterisation and sizing through probe movement.\u003c/p>\u003cp>The ISO catalogue shows the 2018 edition as current, confirmed in 2023, with a draft revision expected to replace it. Check the status on the day the procedure is issued.\u003c/p>"
    },
    {
      "heading": "Where ISO 13588 and ISO 19285 come in",
      "html": "\u003cp>ISO 13588:2019 covers semi-automated and fully automated phased array testing of fusion-welded metal joints at least 6 mm thick, mainly full penetration welds of simple geometry in plate, pipe and vessels made of low-alloy or fine-grained steel. It defines its own four testing levels and does not set acceptance levels. Coarse-grained and austenitic materials also bring in ISO 22825.\u003c/p>\u003cp>ISO 19285:2017 supplies acceptance levels for phased array testing of full penetration welds in ferritic steel at least 6 mm thick, related to the ISO 5817 quality levels and applied to indications classified under ISO 13588. Both standards are marked by ISO as due for revision.\u003c/p>\u003ctable>\u003ccaption>Which document answers which question\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Document\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>How is manual weld UT performed and at what testing level?\u003c/td>\u003ctd>ISO 17640\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How is encoded or semi-automated phased array performed?\u003c/td>\u003ctd>ISO 13588\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What passes and fails for phased array?\u003c/td>\u003ctd>ISO 19285, or the code in the contract\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What passes and fails for conventional UT?\u003c/td>\u003ctd>ISO 11666 for amplitude-based levels\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What weld quality is required?\u003c/td>\u003ctd>ISO 5817 level named by the design code\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Writing the clause so it can be executed",
      "html": "\u003cp>If a purchase order says 'PAUT to ISO 17640', ask what is meant. A technician may legitimately use a phased array instrument manually to steer angles, but an encoded scan with stored data is what most buyers mean by PAUT, and that belongs under ISO 13588. Propose wording and get it accepted before mobilising.\u003c/p>\u003ctable>\u003ccaption>Example clause rewrite (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Original wording\u003c/th>\u003cth>Problem\u003c/th>\u003cth>Proposed wording\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>PAUT to ISO 17640\u003c/td>\u003ctd>Manual UT standard; no encoded-scan rules\u003c/td>\u003ctd>Testing to ISO 13588, level B, acceptance to ISO 19285 level 2, edition years stated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>UT 100 percent per EN standard\u003c/td>\u003ctd>No standard, level or acceptance named\u003c/td>\u003ctd>ISO 17640 level B, acceptance to ISO 11666 level 2, for the listed joints\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ASME or EN acceptance\u003c/td>\u003ctd>Two criteria can disagree\u003c/td>\u003ctd>One named code and clause, with the other excluded\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The levels shown are examples of format, not a recommendation. The design code, for instance a European piping standard, usually fixes the testing level and acceptance level from the required quality level.\u003c/p>"
    },
    {
      "heading": "Scan planning on pipe girth welds",
      "html": "\u003cp>Pipe adds geometry that plate procedures ignore. The probe wedge must sit on a curved surface, the inside bore reflects the beam differently, and the weld cap blocks close access. A wedge contoured to the outside diameter keeps coupling stable on small sizes.\u003c/p>\u003cp>Coverage is shown on a scan plan drawn with the real bevel: sectorial or linear scans from both sides of the weld, at stated index offsets, reaching the full fusion faces, root and heat-affected zone. Encoding records position so that an indication can be found again.\u003c/p>\u003cp>\u003cstrong>Example (illustrative).\u003c/strong> A 219.1 mm outside diameter pipe has a circumference of 3.1416 x 219.1 = 688 mm. At a 1 mm encoder step, one full scan line holds about 688 positions. At a scan speed of 25 mm per second the traverse takes about 28 seconds per side, before set-up, cleaning and review. Set the real speed from the instrument's pulse repetition, focal law count and coupling quality.\u003c/p>\u003ctable>\u003ccaption>Pipe details that change the plan\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Effect\u003c/th>\u003cth>Response\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Wall below 6 mm\u003c/td>\u003ctd>Outside both phased array standards as stated\u003c/td>\u003ctd>Qualify a special technique or choose another method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wall 6 to under 8 mm\u003c/td>\u003ctd>Within ISO 13588 scope, below ISO 17640 scope\u003c/td>\u003ctd>Use the phased array route and say so\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fitting-to-pipe weld\u003c/td>\u003ctd>Scanning limited to one side\u003c/td>\u003ctd>Record restricted coverage; add angles or a second method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Austenitic or dissimilar weld\u003c/td>\u003ctd>Beam skew and noise\u003c/td>\u003ctd>Apply ISO 22825 with representative blocks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Line hot above 60 °C\u003c/td>\u003ctd>Outside ISO 17640 temperature range\u003c/td>\u003ctd>High-temperature procedure with compensated calibration\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Calibration and verification",
      "html": "\u003cp>The procedure should state how time base and sensitivity are set for each focal law, the reference block material and reflectors, and how often checks are repeated. Angle-corrected gain and time-corrected gain keep a reflector's displayed amplitude consistent across angles and depths.\u003c/p>\u003cp>Use a reference block matching the pipe's material, and curvature where the standard's limits require it. Record wedge wear checks, because a worn wedge shifts the exit point and changes the calculated position of indications. Element activity tests should show that dead elements are within the procedure's limit.\u003c/p>"
    },
    {
      "heading": "National adoptions, regulation and contracts",
      "html": "\u003cp>When a European product standard cites EN ISO 17640 with a year, that dated edition applies, even after ISO publishes a newer one. An undated reference normally means the latest edition. Write the year in the procedure header either way.\u003c/p>\u003cp>A European foreword or Annex ZA can connect a standard to a directive, but testing standards such as this gain force mainly by being called up in product standards, codes or contracts. National forewords may add notes on terminology; they do not rewrite the technical clauses.\u003c/p>\u003cp>Personnel are usually certified to EN ISO 9712 in the ultrasonic method, with phased array evidence as the specification requires. Pressure equipment work in higher categories may need third-party approval of the individual.\u003c/p>"
    },
    {
      "heading": "Turning a testing level into shop instructions",
      "html": "\u003cp>A testing level is a bundle of obligations, not a label. Higher levels generally ask for more probe angles, scanning from more surfaces or sides, and closer control, which is how detection probability rises. The procedure writer should open the relevant annex table for the joint type and list what it demands for this weld before promising any level to a client.\u003c/p>\u003cp>\u003cstrong>Example (illustrative).\u003c/strong> A client asks for a higher testing level on a pipe-to-flange weld. The flange face blocks access from one side. The writer checks the table, finds that the required sides cannot all be scanned, and reports this before testing: either the level is reduced with the client's agreement, the weld cap is ground flush to open another scanning surface, or a second method covers the gap.\u003c/p>\u003cp>The same discipline applies to surface temperature, coating and weld profile. Each is a condition of the stated capability. A scan through loose paint or across a rough cap cannot claim the level written on the report.\u003c/p>"
    },
    {
      "heading": "A short demonstration before production welds",
      "html": "\u003cp>Where the joint is unusual, run the technique on a representative pipe sample containing known reflectors at the root, fusion face and near surface. The sample should share diameter range, wall, bevel and material with production. The demonstration shows that the scan plan reaches what the drawing says it reaches and that the analyst can tell root geometry from a flaw.\u003c/p>\u003ctable>\u003ccaption>What a demonstration record should capture\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Purpose\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Sample dimensions and reflector positions\u003c/td>\u003ctd>Proves it represents production\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Detection of each reflector\u003c/td>\u003ctd>Shows coverage\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Measured against actual position\u003c/td>\u003ctd>Shows positioning error\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Settings saved with the file\u003c/td>\u003ctd>Lets production copy the set-up\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Witness and date\u003c/td>\u003ctd>Supports client acceptance\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>If a reflector is missed, change the probe, index offset or angle range and repeat. Record the failed attempt as well, since it explains why the final plan looks as it does. Repeat the demonstration when the wedge contour, probe type, diameter range or analysis software changes in a way that could affect detection.\u003c/p>"
    },
    {
      "heading": "Questions to ask before accepting the order",
      "html": "\u003cp>Put these to the buyer in writing. Which welds are in scope, and what are their diameters and wall thicknesses? Is the material ferritic throughout, including fittings and any clad or buttered faces? Must data be encoded and stored, and for how long? Who adjudicates a disputed indication? Will the weld caps be dressed, and is insulation removed far enough back for the probe travel?\u003c/p>\u003cp>The answers decide whether the manual standard, the phased array standard or a specially qualified technique applies, and they protect both sides from a rate and a schedule built on the wrong assumption.\u003c/p>"
    },
    {
      "heading": "Reviewing somebody else's phased array report",
      "html": "\u003cp>A client or inspector checking a report should first match the standard named to the scan performed. An encoded scan reported only against the manual standard, or a manual sweep described as fully automated, needs correction before the results are discussed. Then open the data file for a few welds, including one reported clean.\u003c/p>\u003cp>Look for gaps in the encoded length, loss of coupling shown by a fading back-wall or noise signal, and an index offset that differs from the scan plan. A clean report built on a scan with a missing quarter of the circumference is not a clean weld. Ask for a rescan of the affected section and for the reason to be written down.\u003c/p>"
    },
    {
      "heading": "Reporting and reviewing the data",
      "html": "\u003cp>A phased array report should let a second person reach the same decision from the stored file:\u003c/p>\u003cul>\u003cli>Standards with edition years, testing level and acceptance level\u003c/li>\u003cli>Instrument, probe, wedge and software versions\u003c/li>\u003cli>Scan plan reference and encoder resolution\u003c/li>\u003cli>Calibration files and verification times\u003c/li>\u003cli>Areas with restricted coverage, stated by position\u003c/li>\u003cli>Each recordable indication with position, depth, height or amplitude, length and classification\u003c/li>\u003cli>Reviewer name, certification and date\u003c/li>\u003c/ul>\u003cp>Software measures and displays; a qualified person classifies the indication and applies the acceptance level. Planar indications such as lack of fusion are judged differently from rounded porosity, so characterisation comes before sentencing. Where the scan cannot separate geometry from a flaw, record the doubt and use another angle, side or method.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is BS EN ISO 17640 different from ISO 17640?",
      "a": "The technical text is the adopted international text. The national version adds a cover and foreword. Check the edition year, which is where real differences arise."
    },
    {
      "q": "Can PAUT be performed under ISO 17640?",
      "a": "The standard addresses manual testing. For semi-automated or fully automated phased array, ISO 13588 is the intended document, with acceptance taken from ISO 19285 or the governing code."
    },
    {
      "q": "What is the minimum pipe wall for these standards?",
      "a": "ISO 17640 states 8 mm and above, while ISO 13588 and ISO 19285 state 6 mm and above. Thinner walls need a specially qualified technique."
    },
    {
      "q": "Do testing level B in ISO 17640 and level B in ISO 13588 mean the same?",
      "a": "No. Each standard defines its own levels with its own requirements. Name the standard next to the level every time."
    },
    {
      "q": "Can ASME acceptance be applied to an ISO technique?",
      "a": "A contract may do that, but the procedure must show that the technique meets the ASME conditions for recording and evaluation. Agree it in writing and avoid two sets of criteria."
    }
  ],
  "related": [
    "/library/european-pressure-equipment-directive-ped-ndt-rules",
    "/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8",
    "/international",
    "/guides/written-practice-procedure-acceptance"
  ],
  "references": [
    {
      "label": "ISO 17640:2018 catalogue entry",
      "url": "https://www.iso.org/standard/75737.html"
    },
    {
      "label": "ISO 17640:2018 preview (ANSI webstore)",
      "url": "https://webstore.ansi.org/preview-pages/ISO/preview_ISO+17640-2018.pdf"
    },
    {
      "label": "ISO 13588:2019 catalogue entry",
      "url": "https://www.iso.org/standard/72747.html"
    },
    {
      "label": "ISO 19285:2017 catalogue entry",
      "url": "https://www.iso.org/standard/64266.html"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-standards-library.vercel.app/library/iso-17640-vs-en-iso-17640-piping-paut" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-standards-library.vercel.app/library/iso-17640-vs-en-iso-17640-piping-paut", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
