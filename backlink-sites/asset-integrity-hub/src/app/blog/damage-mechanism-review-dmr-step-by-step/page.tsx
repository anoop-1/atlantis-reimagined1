// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "asset-integrity-hub",
  "path": "/blog/damage-mechanism-review-dmr-step-by-step",
  "title": "Damage Mechanism Review Steps for a Refinery Process Unit",
  "description": "How to run a damage mechanism review on a refining unit: data to gather, corrosion circuits, the workshop, a worked hydrotreater table and the report.",
  "h1": "Damage mechanism review: how to run one on a refining unit",
  "summary": "A damage mechanism review, or DMR, is a team study that lists how each part of a process unit can degrade, where, how fast and what controls it. Split the unit into circuits, test each against API RP 571, agree the credible mechanisms, then turn every one into an inspection task, an operating limit or a written reason for doing neither.",
  "offer": "inspection",
  "handoff": "Outside help is useful when the review ends in inspection tasks your crew has not done before, such as angle-beam crack searches or corrosion mapping at an injection point. Ask for a technique matched to the mechanism, with a demonstration on a representative sample.",
  "related": [
    "/blog/integrity-operating-windows-ow-best-practices-refineries",
    "/blog/inspection-data-quality-when-it-quietly-fails-rbi",
    "/blog/why-rbi-programmes-drift-and-how-to-tell-early"
  ],
  "references": [
    {
      "label": "California Title 8, section 5189.1: process safety management for petroleum refineries",
      "url": "https://dir.ca.gov/title8/5189_1.html"
    },
    {
      "label": "Cal/OSHA: damage mechanism requirements and review flow (PDF)",
      "url": "https://www.dir.ca.gov/dosh/pressure-vessels/documents/PSM-Damage-Mechanism-Requirements.pdf"
    },
    {
      "label": "AFPM Q&A: ammonium salts, wash water and API 932-B in hydroprocessing effluent systems",
      "url": "https://afpm.org/print/pdf/node/43082"
    },
    {
      "label": "API: Mechanical Integrity Booklet, 2025 (PDF)",
      "url": "https://www.api.org/-/media/MISG/Mechanical-Integrity-Booklet_2025.pdf"
    }
  ],
  "sections": [
    {
      "heading": "What the review must hand over",
      "html": "\u003cp>This page is for the mechanical integrity or corrosion engineer who has been told to lead a DMR. Judge the work by one test. Can the unit inspector open the report, pick any line or vessel, and see what can attack it, where to look, and which method will find it?\u003c/p>\u003cp>If the answer is no, the review produced a list of names from a textbook. A useful DMR hands over four things:\u003c/p>\u003cul>\u003cli>a marked-up flow diagram with every corrosion circuit numbered\u003c/li>\u003cli>a table of credible mechanisms for each circuit, with the reason each was kept or dropped\u003c/li>\u003cli>changes to the inspection plan and to operating limits, each with an owner and a date\u003c/li>\u003cli>a list of facts the team did not have, and what was assumed instead\u003c/li>\u003c/ul>\u003cp>The last item is the one most often left out. An assumption that nobody wrote down becomes a fact within two years.\u003c/p>"
    },
    {
      "heading": "When a DMR is a legal duty and when it is good practice",
      "html": "\u003cp>In California a DMR is a specific legal duty for petroleum refineries. Title 8, section 5189.1 requires one for each new and existing process where a damage mechanism exists. If the employer does none, it must document why no mechanism exists. The review is revalidated at least once every five years. It is also reviewed before a major change is approved, and after an incident in which a damage mechanism played a part.\u003c/p>\u003cp>The same rule sets out who sits on the team. It calls for expertise in engineering, equipment and pipe inspection, damage and failure mechanisms, and operation of the process. One member must know the DMR method. The finished report must be available to the process hazard analysis team, and it is kept for the life of the unit.\u003c/p>\u003cp>Elsewhere in the United States, the federal process safety rule does not name the DMR. The need still appears in practice, because an inspection plan has to rest on some view of how equipment degrades. Risk-based inspection (RBI) under API RP 580 also depends on the same mechanism list. Many sites therefore do one review and use it for all three purposes.\u003c/p>"
    },
    {
      "heading": "Step 1: gather the inputs, then hunt for the trace species",
      "html": "\u003cp>Collect process flow diagrams, piping and instrument diagrams, the heat and material balance, material lists, inspection history, failure reports, past changes, and chemical injection details. Ask for the operating data from the last run, not only the design case.\u003c/p>\u003cp>Then look for what the balance leaves out. Cal/OSHA&rsquo;s own guidance warns that chlorides, injected chemicals and upset contaminants may be missing from it. They are often what does the damage. A short calculation shows why a &ldquo;negligible&rdquo; amount matters.\u003c/p>\u003ctable>\u003ccaption>Example: ammonium chloride from a trace of chloride (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Line\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Unit feed\u003c/td>\u003ctd>Assumed\u003c/td>\u003ctd>100,000 kg/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chloride in feed\u003c/td>\u003ctd>1 part per million by weight\u003c/td>\u003ctd>0.1 kg/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Salt formed if all of it becomes ammonium chloride\u003c/td>\u003ctd>0.1 &times; 53.5 &divide; 35.5\u003c/td>\u003ctd>0.15 kg/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Salt over 8,760 hours\u003c/td>\u003ctd>0.151 &times; 8,760\u003c/td>\u003ctd>about 1,300 kg\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>More than a tonne of salt a year could settle in one bank of exchangers, from a number that rounds to zero on the balance sheet. In practice only part of it deposits, and where it lands depends on temperature, pressure and wash water. The sum still shows that the species belongs in the review.\u003c/p>\u003cp>Cover every operating mode as well. Start-up, shutdown, catalyst regeneration, steam-out, standby and bypass running all create conditions the steady-state sheet never shows.\u003c/p>"
    },
    {
      "heading": "Step 2: draw circuits that behave as one",
      "html": "\u003cp>A corrosion circuit is a group of piping and equipment with the same material, similar temperature and pressure, the same stream make-up and the same phase. Break the circuit wherever one of those changes. Typical break points are an exchanger, a water or chemical injection, a mixing tee, a pressure let-down valve, a material specification change and the start of condensation.\u003c/p>\u003cp>Circuits that are too large hide the damage. Circuits that are too small bury the team in rows. If two neighbouring circuits end up with identical mechanisms, rates and inspection tasks, merge them. If one circuit needs the words &ldquo;except at&rdquo;, split it.\u003c/p>\u003cp>Give dead legs, small-bore branches and bypasses their own lines in the table. They share a material with the main run but not its temperature or flow.\u003c/p>"
    },
    {
      "heading": "Step 3: screen mechanisms, using a hydrotreater as the example",
      "html": "\u003cp>API RP 571 describes more than 60 mechanisms seen in refining equipment. Work through the relevant ones for each circuit and ask three questions. Is the material susceptible? Is the environment present in any operating mode? Is there a history, here or in similar units? Record the answer even when it is no.\u003c/p>\u003ctable>\u003ccaption>Example: screening table for a hydrotreater reaction section (generic, not a real unit)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Circuit\u003c/th>\u003cth>Credible mechanisms\u003c/th>\u003cth>Where it concentrates\u003c/th>\u003cth>What finds it, and what misses it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Hot feed before hydrogen joins\u003c/td>\u003ctd>Sulfidation\u003c/td>\u003ctd>Low-silicon carbon steel components within an otherwise sound line; elbows\u003c/td>\u003ctd>Thickness readings on every component. A few elbows sampled per line can miss the one weak pipe length\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Feed plus hydrogen, exchanger to heater\u003c/td>\u003ctd>High-temperature hydrogen attack; hydrogen and hydrogen sulfide corrosion\u003c/td>\u003ctd>Welds and heat-affected zones, hottest exchanger end\u003c/td>\u003ctd>Specialist ultrasonic techniques. Ordinary thickness gauging does not detect early attack\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reactor effluent exchangers\u003c/td>\u003ctd>Ammonium chloride under-deposit corrosion; chloride cracking in austenitic tubes\u003c/td>\u003ctd>Tubes where metal temperature falls below the salt point\u003c/td>\u003ctd>Tube inspection suited to pitting. Shell thickness says nothing about tubes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Effluent air cooler and its piping\u003c/td>\u003ctd>Ammonium bisulfide erosion-corrosion\u003c/td>\u003ctd>Tube inlets, header boxes, elbows, unbalanced branches\u003c/td>\u003ctd>Close-grid scanning of outlets and bends. One reading per elbow is weak evidence\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cold separator and sour water\u003c/td>\u003ctd>Wet hydrogen sulfide damage; localized thinning\u003c/td>\u003ctd>Welds, vapour-liquid level, let-down valve outlet\u003c/td>\u003ctd>Wet fluorescent magnetic particle testing inside; angle-beam ultrasonics from outside\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Austenitic parts, all circuits, when shut down\u003c/td>\u003ctd>Polythionic acid cracking\u003c/td>\u003ctd>Sensitized weld zones after exposure to air and moisture\u003c/td>\u003ctd>Prevention first; penetrant testing after opening\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last row belongs to a period when the unit is not running. Reviews based only on normal operation never write it down. For temperature and hydrogen limits, go to API RP 941. For sulfidation go to API RP 939-C, which API describes as addressing hydrocarbon streams above about 450 &deg;F. Do not copy limits from a table in an article, including this one.\u003c/p>"
    },
    {
      "heading": "Step 4: run the workshop without wasting the room",
      "html": "\u003cp>Send the draft circuit table out a week early with the corrosion engineer&rsquo;s first opinion filled in. The meeting then argues with the draft instead of building it. Bring a unit operator with long service. That person knows which bypass is always open and which drain blocks every winter.\u003c/p>\u003cp>\u003cstrong>Example time plan.\u003c/strong> A unit has 48 circuits. Thirty are simple and take 10 minutes each, which is 5 hours. Eighteen are complex and take 30 minutes each, which is 9 hours. The total is 14 hours, or four sessions of three and a half hours. A plan that offers one afternoon is telling the team to tick boxes.\u003c/p>\u003col>\u003cli>Read out the circuit limits, material and conditions.\u003c/li>\u003cli>Ask operations how the circuit really runs, including upsets.\u003c/li>\u003cli>Agree which mechanisms are credible and rank each one high, medium or low.\u003c/li>\u003cli>Name the exact place on the drawing where it should be worst.\u003c/li>\u003cli>State the present barrier: material, chemical, wash, lining, limit or inspection.\u003c/li>\u003cli>Decide what changes.\u003c/li>\u003c/ol>\u003cp>When the room disagrees, record both views and the test that would settle it. A positive material identification check or a week of water samples is cheaper than another meeting.\u003c/p>"
    },
    {
      "heading": "Step 5: turn each mechanism into an action",
      "html": "\u003cp>Every credible mechanism must land somewhere. There are only five places.\u003c/p>\u003ctable>\u003ccaption>Where a DMR finding should go\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Destination\u003c/th>\u003cth>What the entry must say\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Rate depends on temperature, flow or chemistry\u003c/td>\u003ctd>Integrity operating window\u003c/td>\u003ctd>The variable, the limit, where it is measured and who responds\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thinning in a predictable place\u003c/td>\u003ctd>Condition monitoring locations\u003c/td>\u003ctd>New points on the isometric, reading type and grid size\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cracking is credible\u003c/td>\u003ctd>Special emphasis inspection\u003c/td>\u003ctd>Method, surface or volumetric, extent, surface preparation and qualification\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Material may not be what the drawing says\u003c/td>\u003ctd>Material verification\u003c/td>\u003ctd>Component list and test method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Present material cannot cope\u003c/td>\u003ctd>Engineering change\u003c/td>\u003ctd>Interim controls until replacement, and the date\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The sister page on \u003ca href=\"/blog/integrity-operating-windows-ow-best-practices-refineries\">integrity operating windows\u003c/a> covers the first row in detail. Avoid actions such as &ldquo;continue to monitor&rdquo;. They name no method, place, person or date, so nobody can close them.\u003c/p>"
    },
    {
      "heading": "Step 6: write the report and keep it alive",
      "html": "\u003cp>The report should identify the unit and the mechanisms analysed, give the reasoning, and separate temporary mitigation from permanent prevention. California&rsquo;s rule asks for those same elements. Attach the marked drawings. Name the edition of every document used, because mechanism descriptions and limits are revised.\u003c/p>\u003cp>Between formal revalidations, reopen the affected circuits when any of these happen:\u003c/p>\u003cul>\u003cli>a new crude, feed or catalyst, or a rate outside the reviewed range\u003c/li>\u003cli>a chemical, injection point or wash-water source changes\u003c/li>\u003cli>an inspection finds a mechanism the table dismissed, or a rate above the one assumed\u003c/li>\u003cli>equipment is replaced in a different material\u003c/li>\u003cli>an operating limit is exceeded for longer than the review allowed\u003c/li>\u003c/ul>\u003cp>Keep one live register rather than a report on a shelf. The register shows the circuit, the mechanism, the date last confirmed and the evidence.\u003c/p>"
    },
    {
      "heading": "Limits of the method",
      "html": "\u003cp>A DMR is expert judgement in an organized form. It does not measure anything. It will not find a mechanism nobody in the room has met, and it cannot show that a weld is free of cracks. It ranks where to look.\u003c/p>\u003cp>It also does not size a flaw or accept one. If inspection finds thinning below the required thickness, or a crack, the owner&rsquo;s engineer decides on fitness-for-service. A review that includes high-temperature hydrogen attack, creep or severe wet hydrogen sulfide service should have a metallurgist with experience of that damage in the room, not on an email list.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a DMR the same as a corrosion study?",
      "a": "They overlap. A corrosion study often concentrates on rates and thinning. A damage mechanism review also covers cracking, embrittlement, fatigue, creep and other mechanical or metallurgical damage. Check the scope rather than the title: if the document says nothing about cracking or shutdown conditions, it does not do the job of a DMR."
    },
    {
      "q": "What is the difference between a DMR and RBI?",
      "a": "The review says what can go wrong and where. Risk-based inspection adds how likely it is, what the consequence would be and what inspection reduces the uncertainty. RBI uses the mechanism list as an input, so an error in the DMR passes straight into the risk ranking."
    },
    {
      "q": "How is a corrosion control document related to a DMR?",
      "a": "API RP 970 covers corrosion control documents for refining units. Such a document usually pulls together process description, mechanisms, circuits, limits and history in one place. A completed review gives much of its technical content. Some sites maintain the control document and treat the DMR as its periodic formal check."
    },
    {
      "q": "Who should lead the workshop?",
      "a": "Someone who knows the method and can keep order, usually not the person who wrote the draft. The corrosion or materials specialist should be free to argue technical points. An inspector, a process engineer and an operator from that unit need to be present for the whole session."
    },
    {
      "q": "How many circuits should a unit have?",
      "a": "There is no correct number. Count the changes in material, temperature, phase and chemistry, and let those set the breaks. If inspectors keep finding damage at places the circuit description does not explain, the circuits are too coarse."
    },
    {
      "q": "Can last cycle’s review simply be reissued?",
      "a": "Only if someone has checked that feed, chemistry, materials, operating range and inspection results still match it. Revalidation means testing each earlier conclusion against the new evidence. Record what was checked, even where the answer has not changed."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://asset-integrity-hub.vercel.app/blog/damage-mechanism-review-dmr-step-by-step" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://asset-integrity-hub.vercel.app/blog/damage-mechanism-review-dmr-step-by-step", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
