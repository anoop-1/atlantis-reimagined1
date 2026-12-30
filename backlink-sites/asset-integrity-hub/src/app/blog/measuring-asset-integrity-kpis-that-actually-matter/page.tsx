// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "asset-integrity-hub",
  "path": "/blog/measuring-asset-integrity-kpis-that-actually-matter",
  "title": "Asset Integrity KPIs That Show Whether Risk Is Falling",
  "description": "Ten asset integrity indicators with formulas, honest counting rules, worked examples for overdue and deferred work, and the measures to drop.",
  "h1": "Asset integrity KPIs: what to count, how to count it and what to drop",
  "summary": "Report a small set of asset integrity indicators that change a decision: high-risk inspections done on time, deferrals without technical approval, open findings past their date, operating limit exceedances not assessed, and leaks from corrosion or cracking. Count deferred work as not done, carry overdue items forward, and split every figure by risk so a good average cannot hide one dangerous item.",
  "offer": "erp",
  "handoff": "Outside help makes sense when the figures live in several spreadsheets and nobody trusts the totals. Ask for one register that holds due dates, deferrals, findings and approvals, so the indicators are counted from the work itself.",
  "related": [
    "/blog/inspection-data-quality-when-it-quietly-fails-rbi",
    "/blog/turnaround-readiness-review-30-day-window",
    "/blog/integrity-operating-windows-ow-best-practices-refineries"
  ],
  "references": [
    {
      "label": "CCPS: Process Safety Metrics, version 3.2 (PDF)",
      "url": "https://www.aiche.org/sites/default/files/docs/pages/ccps_process_safety_metrics_-_v3.2.pdf"
    },
    {
      "label": "HSE: Developing process safety indicators, HSG254 (PDF)",
      "url": "https://books.hse.gov.uk/gempdf/hsg254.pdf"
    },
    {
      "label": "40 CFR 68.73: mechanical integrity under the EPA risk management program",
      "url": "https://www.law.cornell.edu/cfr/text/40/68.73"
    },
    {
      "label": "California Title 8, section 5189.1: process safety management for petroleum refineries",
      "url": "https://dir.ca.gov/title8/5189_1.html"
    }
  ],
  "sections": [
    {
      "heading": "The five numbers to put in front of site leadership",
      "html": "\u003cp>You are the integrity manager with one slide in the monthly meeting. Use it for measures that make someone move people, money or a shutdown date. These five do that:\u003c/p>\u003col>\u003cli>High-risk inspections completed by their due date.\u003c/li>\u003cli>Inspections deferred, split into approved and not approved.\u003c/li>\u003cli>Findings open past the date set by the engineer or inspector.\u003c/li>\u003cli>Integrity operating limit exceedances with no written assessment.\u003c/li>\u003cli>Loss of containment from corrosion, cracking or other equipment damage, of any size.\u003c/li>\u003c/ol>\u003cp>The first four look forward, because they show whether the controls are being applied. The fifth looks back, because it shows that a control failed. The UK Health and Safety Executive (HSE) uses the same split in its guide HSG254. Leading indicators check that key actions are being carried out as intended. Lagging indicators come from events, near misses included, that reveal a weakness.\u003c/p>\u003cp>Everything else can stay on the inspection department&rsquo;s own board.\u003c/p>"
    },
    {
      "heading": "Count overdue inspections so they cannot disappear",
      "html": "\u003cp>On-time inspection is the most quoted figure and the easiest to bend. The Center for Chemical Process Safety (CCPS) gives a plain formula. Divide the safety-critical inspections due in the period and completed on time by all safety-critical inspections due in that period, then multiply by 100. Inspections missed in one period carry over to the next.\u003c/p>\u003cp>That carry-over rule matters, as two months of figures show.\u003c/p>\u003ctable>\u003ccaption>Example: the same month counted two ways (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>\u003c/th>\u003cth>January\u003c/th>\u003cth>February\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Newly due\u003c/td>\u003ctd>200\u003c/td>\u003ctd>150\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Carried in from last month\u003c/td>\u003ctd>0\u003c/td>\u003ctd>12\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Completed\u003c/td>\u003ctd>188\u003c/td>\u003ctd>153\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Counted with carry-over\u003c/td>\u003ctd>188 &divide; 200 = 94.0%\u003c/td>\u003ctd>153 &divide; 162 = 94.4%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Counted without carry-over\u003c/td>\u003ctd>94.0%\u003c/td>\u003ctd>153 &divide; 150 = 102%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Still outstanding at month end\u003c/td>\u003ctd>12\u003c/td>\u003ctd>9\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A result above 100 percent is the sign of a broken denominator. More important is what sits in the 9. If they are nine utility air receivers, the plant has a planning problem. If one is a hydrofluoric acid line past its date, leadership should hear about that line by name.\u003c/p>\u003cp>So print the percentage, then list the outstanding high-risk items beneath it with days overdue. A list of three tag numbers gets more action than any percentage.\u003c/p>"
    },
    {
      "heading": "Deferral is where good figures are manufactured",
      "html": "\u003cp>A deferral moves a due date after a technical review. An overdue item has no such review. Both mean the inspection did not happen when planned. Here is how removing deferrals from the count changes the message.\u003c/p>\u003ctable>\u003ccaption>Example: one quarter, 40 inspections planned (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Outcome\u003c/th>\u003cth>Number\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Done by the original date\u003c/td>\u003ctd>30\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Deferred\u003c/td>\u003ctd>8\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Overdue, no approval\u003c/td>\u003ctd>2\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reported score with deferrals removed\u003c/td>\u003ctd>30 &divide; 32 = 94%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Score against the original plan\u003c/td>\u003ctd>30 &divide; 40 = 75%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Report the 75 percent, and show the deferrals as their own line. Then test their quality. Ask how many carry a written basis, an approver outside the production line, interim controls and a new date. Ask how many are on their second deferral. Second deferrals deserve a separate count, because the first technical argument assumed the inspection would take place on the new date.\u003c/p>\u003cp>Legal duties vary by country and by equipment type. Some inspections cannot be moved by an internal decision. Check the jurisdiction before a deferral is even offered as an option.\u003c/p>"
    },
    {
      "heading": "Ten indicators, with their formulas and their traps",
      "html": "\u003ctable>\u003ccaption>Integrity indicators worth calculating\u003c/caption>\u003cthead>\u003ctr>\u003cth>Indicator\u003c/th>\u003cth>How to count it\u003c/th>\u003cth>How it misleads\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>High-risk inspections on time\u003c/td>\u003ctd>Done by original date &divide; due including carry-over\u003c/td>\u003ctd>Averaged with low-risk items\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Overdue age\u003c/td>\u003ctd>Days late, listed by item; report the oldest\u003c/td>\u003ctd>Mean age falls when many new items become overdue\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Unapproved deferrals\u003c/td>\u003ctd>Items past date with no signed review\u003c/td>\u003ctd>Reviews signed after the date\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Findings past due\u003c/td>\u003ctd>Open beyond target date &divide; all currently due\u003c/td>\u003ctd>Target dates moved instead of met\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Temporary repairs past date\u003c/td>\u003ctd>Clamps, wraps and plugs beyond approved life\u003c/td>\u003ctd>Repairs missing from the register; walk the unit once a year with the list in hand to find them\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Limit exceedances not assessed\u003c/td>\u003ctd>Exceedances with no written review after a set number of days\u003c/td>\u003ctd>Limits widened to stop the count\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Equipment run with a known deficiency\u003c/td>\u003ctd>Time with safety-critical equipment in a failed state &divide; time in production\u003c/td>\u003ctd>Failures nobody has declared\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Unexpected damage found\u003c/td>\u003ctd>Findings of a mechanism or rate the plan did not predict\u003c/td>\u003ctd>Read as bad news, so people stop reporting it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Leaks from equipment damage\u003c/td>\u003ctd>Every leak from corrosion, cracking or fatigue, by circuit\u003c/td>\u003ctd>Only those above a reporting threshold\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Relief devices failing the as-received test\u003c/td>\u003ctd>Failed pre-test &divide; tested\u003c/td>\u003ctd>Devices cleaned before the test\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Rows four and seven follow metrics that CCPS publishes for action items and for plant run with equipment in a failed state. The rest are site measures. Write your definition of each on one page and keep it fixed for a year. A trend is worthless if the rule changed in June.\u003c/p>"
    },
    {
      "heading": "“Unexpected damage found” deserves more attention than it gets",
      "html": "\u003cp>Most integrity indicators measure activity. This one measures whether the plan understands the plant. Each time an inspection finds something, ask whether the inspection plan named that mechanism, at that place, at about that rate. Record yes or no.\u003c/p>\u003cp>Suppose a year of work produces 60 findings and 48 were predicted. The plan explained 80 percent of what was found. The other 12 are the most useful data the department owns. Sort them by cause: missing mechanism, wrong circuit, wrong rate, unknown material, or exposure outside the operating window. Each cause points to a different repair of the program.\u003c/p>\u003cp>Never set a target of zero here. A target of zero teaches inspectors to write &ldquo;as expected&rdquo;. Praise the report and fix the plan. The page on \u003ca href=\"/blog/inspection-data-quality-when-it-quietly-fails-rbi\">data quality in RBI\u003c/a> covers the case where the surprise was in the records rather than in the steel.\u003c/p>"
    },
    {
      "heading": "Small numbers jump about on their own",
      "html": "\u003cp>Sites react to leak counts as if each change had a cause. Often it is chance. Take a plant whose underlying average is four corrosion leaks a year. If leaks occur independently, simple probability says about 93 years in 100 would show anything from one to seven. A fall from five to three proves nothing. Neither does a rise from three to six.\u003c/p>\u003cul>\u003cli>Plot a rolling 12-month count over several years, not this year against last year.\u003c/li>\u003cli>Investigate each leak on its own merits. Do not wait for a trend.\u003c/li>\u003cli>Add minor weeps and pinholes. They share the same causes and give a larger count to learn from.\u003c/li>\u003cli>State the exposure if it changed, such as a new unit starting up.\u003c/li>\u003c/ul>\u003cp>The same caution applies to a percentage built on few items. Four out of five is 80 percent and five out of five is 100 percent. One vessel made the difference.\u003c/p>\u003cp>For groups with fewer than about twenty items, print the count beside the percentage, or use the count alone. &ldquo;Four of five heaters inspected; the vacuum heater is 40 days late&rdquo; is shorter than a chart and leaves no room for argument. Keep percentages for large groups such as relief devices or piping circuits, where one item cannot swing the result.\u003c/p>"
    },
    {
      "heading": "Set tolerances and name the response in advance",
      "html": "\u003cp>An indicator without a trigger is decoration. HSG254 asks for a tolerance on each leading indicator, meaning the point at which a deviation is raised with senior management. It also says the management team sets that point, not the person who does the work.\u003c/p>\u003ctable>\u003ccaption>Example tolerances for discussion (illustrative, set your own)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Indicator\u003c/th>\u003cth>Tolerance\u003c/th>\u003cth>If it is crossed\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Overdue, high-risk\u003c/td>\u003ctd>Zero\u003c/td>\u003ctd>Unit manager and integrity manager agree restriction, inspection or shutdown date the same day\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Deferral without approval\u003c/td>\u003ctd>Zero\u003c/td>\u003ctd>Item returns to overdue; reported by tag\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Findings past due\u003c/td>\u003ctd>A small number, all low risk\u003c/td>\u003ctd>Owner explains to the monthly meeting in person\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Exceedance not assessed\u003c/td>\u003ctd>None older than an agreed number of days\u003c/td>\u003ctd>Corrosion engineer relieved of other work until cleared\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Unexpected damage\u003c/td>\u003ctd>No limit\u003c/td>\u003ctd>Reason sorted and plan changed within the month\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A tolerance of zero has to be meant. If zero is broken every month and nothing follows, change the resources or change the number, and be open about which.\u003c/p>"
    },
    {
      "heading": "Measures to retire",
      "html": "\u003cp>Drop the figures that reward volume. They fill a page and hide the point.\u003c/p>\u003cul>\u003cli>\u003cstrong>Thickness readings taken.\u003c/strong> Ten thousand readings on benign lines do not offset one missed injection point.\u003c/li>\u003cli>\u003cstrong>Inspection cost per barrel.\u003c/strong> It improves when work is skipped.\u003c/li>\u003cli>\u003cstrong>Average remaining life.\u003c/strong> Equipment fails at its worst point. Show the shortest lives and how certain they are.\u003c/li>\u003cli>\u003cstrong>Percentage of equipment in the software.\u003c/strong> Useful during set-up, then finished.\u003c/li>\u003cli>\u003cstrong>Training hours.\u003c/strong> Ask whether the technique was demonstrated on the damage expected.\u003c/li>\u003cli>\u003cstrong>A single integrity score.\u003c/strong> Blending ten measures with weights lets a strong one cancel a dangerous one.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "A monthly rhythm that takes little effort",
      "html": "\u003cp>Freeze the data on the same day each month. Let the inspection planner produce the counts and the integrity manager write three sentences: what moved, why, and what decision is wanted. Site leadership then answers that request in the meeting.\u003c/p>\u003cp>Once a quarter, pick five inspections marked complete and trace them. Look for the report, the date, the name of the person, the equipment identifier, a description of the work and the result. Those are the items the federal mechanical integrity rules in the United States expect in the record. If one of five cannot be found, the headline percentage is not worth presenting. Record the result of the trace beside the figure, so readers know how far to trust it.\u003c/p>\u003cp>Once a year, ask whether each indicator led to any decision. If it never did, stop reporting it. Replace it with a measure of whatever surprised the site during that year. California refineries have an extra reason to keep the method written down, because state rules require a program that tracks and documents process safety performance indicators.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "What is a good target for on-time inspection?",
      "a": "For high-risk equipment, everything by its original date, with any miss reported by tag. For lower-risk work, set a tolerance that management will defend in public. Copying a figure from another company tells you little, because the counting rules for deferral and carry-over are rarely the same."
    },
    {
      "q": "Are API RP 754 tiers enough for integrity reporting?",
      "a": "They serve a different purpose. The tier system classifies process safety events and supports comparison across companies. API describes Tier 3 and Tier 4 indicators as specific to each facility and meant for internal use, so a site can place inspection results and overdue work there. Use the tiers for events, and build the integrity set from the controls on your own equipment."
    },
    {
      "q": "Should contractors be measured with the same indicators?",
      "a": "Give them measures they control: reports delivered complete, readings repeated within tolerance, damage reported on the shift it was found, and rework. Whether an inspection happened on time usually depends on access, isolation and permits, which belong to the owner."
    },
    {
      "q": "How do you stop people gaming the figures?",
      "a": "Fix the definitions, keep original due dates visible, and sample completed work. Most of all, avoid linking pay to a single percentage. When a missed inspection harms the messenger, it turns into a deferral or a closed work order with no report."
    },
    {
      "q": "How many indicators should a site report?",
      "a": "About five to leadership and perhaps ten inside the department. If the meeting runs out of time before the third chart, there are too many. Rotate detail in and out, but keep the core set unchanged so that the trend stays readable."
    },
    {
      "q": "Can software produce these automatically?",
      "a": "It can count dates, statuses and approvals if people enter them as the work happens. It cannot judge whether a deferral argument was sound, or whether a finding was truly expected. Check a sample by hand before a new dashboard replaces the old report."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://asset-integrity-hub.vercel.app/blog/measuring-asset-integrity-kpis-that-actually-matter" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://asset-integrity-hub.vercel.app/blog/measuring-asset-integrity-kpis-that-actually-matter", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
