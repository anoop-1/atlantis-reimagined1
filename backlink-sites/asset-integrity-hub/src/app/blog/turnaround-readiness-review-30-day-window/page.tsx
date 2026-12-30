// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "asset-integrity-hub",
  "path": "/blog/turnaround-readiness-review-30-day-window",
  "title": "Turnaround Readiness Review: The Final 30 Days for Inspection",
  "description": "A 30-day turnaround readiness check for inspection leads: gates by day, crew-hour math, access and cleaning, discovery repairs and a clear go or no-go list.",
  "h1": "Turnaround readiness for inspection: what to settle in the final 30 days",
  "summary": "Thirty days before feed-out, an inspection lead should be able to show that every item has a method, a prepared access point, a named crew, a written acceptance basis and a person who will decide on findings. Anything still open gets an owner and a date, or leaves the scope by a recorded decision. Use the last week to test the plan, not to extend it.",
  "offer": "inspection",
  "handoff": "If the crew-hour sum shows a gap on certain shifts, bring in extra ultrasonic, magnetic particle or penetrant technicians for those shifts only. Send the item list, access plan, procedures and required certifications before asking for a crew count.",
  "related": [
    "/blog/measuring-asset-integrity-kpis-that-actually-matter",
    "/blog/inspection-data-quality-when-it-quietly-fails-rbi",
    "/blog/what-owners-should-demand-from-inspection-contractor-data"
  ],
  "references": [
    {
      "label": "California Title 8, section 5189.1: process safety management for petroleum refineries",
      "url": "https://dir.ca.gov/title8/5189_1.html"
    },
    {
      "label": "40 CFR 68.73: mechanical integrity under the EPA risk management program",
      "url": "https://www.law.cornell.edu/cfr/text/40/68.73"
    },
    {
      "label": "OSHA: 29 CFR 1910.119, process safety management of highly hazardous chemicals",
      "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119"
    },
    {
      "label": "API: Recommended Practice 755, second edition, fatigue risk management",
      "url": "https://www.api.org/products-and-services/standards/important-standards-announcements/recommended-practice-755"
    }
  ],
  "sections": [
    {
      "heading": "Four questions that decide whether you are ready",
      "html": "\u003cp>This page is written for the inspection lead on a unit shutdown, not for the turnaround manager. The scope was frozen months ago. What remains is the gap between a line on a list and a technician with the right probe standing at a clean weld. Test the plan with four questions:\u003c/p>\u003col>\u003cli>Can each item be reached, and will it be clean enough to inspect?\u003c/li>\u003cli>Is there enough qualified labour on the shift when the item becomes free?\u003c/li>\u003cli>When a finding appears at two in the morning, who decides, and against what document?\u003c/li>\u003cli>Which findings are likely, and are the material and the repair procedure already on site?\u003c/li>\u003c/ol>\u003cp>A &ldquo;yes&rdquo; needs evidence. A scaffold request number is evidence. &ldquo;Maintenance are aware&rdquo; is not.\u003c/p>"
    },
    {
      "heading": "The day-by-day gates",
      "html": "\u003ctable>\u003ccaption>Inspection gates for the last 30 days\u003c/caption>\u003cthead>\u003ctr>\u003cth>Day\u003c/th>\u003cth>Must be true\u003c/th>\u003cth>Evidence to ask for\u003c/th>\u003cth>If it is not true\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>30\u003c/td>\u003ctd>Every item has a method, extent, surface condition and report form\u003c/td>\u003ctd>Item list with no blank cells\u003c/td>\u003ctd>Close within three days or take it to the scope board\u003c/td>\u003c/tr>\u003ctr>\u003ctd>25\u003c/td>\u003ctd>Procedures approved and matched to material, thickness and temperature\u003c/td>\u003ctd>Signed procedure list against items\u003c/td>\u003ctd>Raise the missing ones first; they take longest\u003c/td>\u003c/tr>\u003ctr>\u003ctd>21\u003c/td>\u003ctd>Crew names, certificates and eyesight records reviewed\u003c/td>\u003ctd>Matrix of person against method\u003c/td>\u003ctd>Ask for replacements while they still exist\u003c/td>\u003c/tr>\u003ctr>\u003ctd>14\u003c/td>\u003ctd>Scaffold, insulation removal and cleaning requests match the inspection list\u003c/td>\u003ctd>Side-by-side comparison of tag numbers\u003c/td>\u003ctd>Correct now; late scaffolds are the usual delay\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10\u003c/td>\u003ctd>Calibration blocks, couplant, lamps and spare probes on site\u003c/td>\u003ctd>Physical check in the store\u003c/td>\u003ctd>Hire or borrow\u003c/td>\u003c/tr>\u003ctr>\u003ctd>7\u003c/td>\u003ctd>Finding route tested on two invented cases\u003c/td>\u003ctd>Time taken from call to decision\u003c/td>\u003ctd>Fix the names and telephone numbers\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>Pre-shutdown on-stream readings finished\u003c/td>\u003ctd>Results loaded and compared with history\u003c/td>\u003ctd>Move the unfinished ones into the outage and count the hours\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>First-shift packs printed and handed over\u003c/td>\u003ctd>Crew leads can say what they do in the first two hours\u003c/td>\u003ctd>Hold a walk-through that evening\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The order is deliberate. Procedures come before people, because a certificate means little until you know which procedure the person will use.\u003c/p>"
    },
    {
      "heading": "Do the crew-hour sum instead of trusting the headcount",
      "html": "\u003cp>Contractors are booked by the head. Work arrives by the hour. Convert the list before you agree that four technicians will do.\u003c/p>\u003ctable>\u003ccaption>Example: inspection load for one unit (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Task\u003c/th>\u003cth>Quantity\u003c/th>\u003cth>Rate per crew\u003c/th>\u003cth>Crew-hours\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Thickness readings\u003c/td>\u003ctd>1,800\u003c/td>\u003ctd>40 per hour\u003c/td>\u003ctd>45\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic particle testing of welds\u003c/td>\u003ctd>120\u003c/td>\u003ctd>4 per hour\u003c/td>\u003ctd>30\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Angle-beam ultrasonic testing of welds\u003c/td>\u003ctd>36\u003c/td>\u003ctd>1.5 hours each\u003c/td>\u003ctd>54\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrant testing of nozzles\u003c/td>\u003ctd>24\u003c/td>\u003ctd>1 hour each\u003c/td>\u003ctd>24\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cstrong>Total\u003c/strong>\u003c/td>\u003ctd>\u003c/td>\u003ctd>\u003c/td>\u003ctd>\u003cstrong>153\u003c/strong>\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Take a 12-hour shift. Permits, gas tests, travel, breaks and waiting leave perhaps 7 working hours. The load is 153 &divide; 7, or about 22 crew-shifts. Two crews on days and two on nights give 4 crew-shifts a day, so the work needs 5.5 days. If the inspection window in the schedule is 4 days, the plan fails on paper. Three crews per shift give 6 a day and a duration of about 3.7 days.\u003c/p>\u003cp>That still assumes an even flow. Vessels tend to open together. Plot the hours by shift, because the peak on the second and third nights is what breaks the plan. Add the reporting time as well. A crew that writes reports after a 12-hour shift will write poor ones.\u003c/p>\u003cp>Long hours also dull judgement. API RP 755 deals with fatigue risk for refinery and petrochemical workers. Ask how the site applies its limits to contract inspectors, and build the roster inside them.\u003c/p>"
    },
    {
      "heading": "Walk the access, one item at a time",
      "html": "\u003cp>Take the drawings to the field with the scaffold planner and the cleaning supervisor. For each item, stand where the technician will stand and check five things.\u003c/p>\u003cul>\u003cli>\u003cstrong>Reach.\u003c/strong> Is the platform at the weld, or a metre below it? Can both sides of the weld be scanned?\u003c/li>\u003cli>\u003cstrong>Surface.\u003c/strong> Does the method need bright metal, a light brush or paint in good condition? Who prepares it, and who checks it?\u003c/li>\u003cli>\u003cstrong>Cleaning standard.\u003c/strong> &ldquo;Hydroblasted&rdquo; may leave scale that hides cracks. State the finish needed for the test.\u003c/li>\u003cli>\u003cstrong>Time slot.\u003c/strong> Is the area shared with hot work, lifting or tube bundle pulling?\u003c/li>\u003cli>\u003cstrong>Exit.\u003c/strong> For entry work, are rescue cover, lighting and ventilation booked for the inspector as well as the welder?\u003c/li>\u003c/ul>\u003cp>Mark the exact inspection spots with a drawing reference before insulation returns to the ground. After an outage, half of the arguments about results come down to &ldquo;which elbow?&rdquo;.\u003c/p>"
    },
    {
      "heading": "Prepare for discovery work before it is discovered",
      "html": "\u003cp>Some equipment will be worse than expected. Guess where, using the last two outages, the damage mechanism table, and any excursions since the last inspection. Then decide what to have in hand.\u003c/p>\u003ctable>\u003ccaption>Example: preparing for likely findings (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Possible finding\u003c/th>\u003cth>Prepared in advance\u003c/th>\u003cth>Decision needed\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Thin nozzle in a sour water drum\u003c/td>\u003ctd>Required thickness calculated; plate and nozzle material identified; weld procedure chosen\u003c/td>\u003ctd>Weld build-up, replace or evaluate further\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cracks at a drum internal attachment\u003c/td>\u003ctd>Grinding limits agreed; follow-up test method and extent written\u003c/td>\u003ctd>Grind and blend, repair, or extend the search to similar welds\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tube thinning in one exchanger pass\u003c/td>\u003ctd>Plug count limit, plugs on site, process effect of lost tubes\u003c/td>\u003ctd>Plug, replace the bundle, or run to a fixed date\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Corrosion under insulation at a support\u003c/td>\u003ctd>Clamp or pipe spool drawing; lifting plan\u003c/td>\u003ctd>Replace now or make a temporary repair with an end date\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The most useful item in that table is the required thickness. If it is known before the vessel opens, a reading of 7.8 mm gets an answer in minutes. If it is not, someone starts a calculation at midnight while a crane stands idle.\u003c/p>\u003cp>Decide the expansion rule early too. If two of ten sampled welds show cracks, do you test the next ten or all of them? Write the rule while everyone is rested and no schedule is at stake.\u003c/p>"
    },
    {
      "heading": "Rehearse the finding route",
      "html": "\u003cp>On day 7, invent two findings and run them through the real people. One should be simple, such as a thickness below the alert value. The other should be awkward, such as a crack-like indication in a weld with no spare part.\u003c/p>\u003col>\u003cli>The technician reports by the agreed route, with location, size, method and a sketch.\u003c/li>\u003cli>The inspection lead confirms the reading, or orders a second one.\u003c/li>\u003cli>The authorized inspector and the engineer are contacted, at night, on the numbers in the plan.\u003c/li>\u003cli>The engineer states what information is still missing.\u003c/li>\u003cli>A decision is written down, with its basis and any time limit.\u003c/li>\u003cli>Planning turns it into a job with material, a permit and a follow-up inspection.\u003c/li>\u003c/ol>\u003cp>Time each step. If the telephone call takes 90 minutes to reach a decision maker, the problem is the roster. The person who finds a flaw should never be asked to decide whether the equipment is fit to return to service. Below-minimum thickness or a retained flaw is a question for the owner&rsquo;s engineer. The federal rules expect a deficiency outside acceptable limits to be corrected before further use, or in a safe and timely manner with the necessary measures in place.\u003c/p>"
    },
    {
      "heading": "Late scope: a rule for saying no",
      "html": "\u003cp>Requests keep arriving in the final month. Some are right. Most are small, and they all use the same scaffolders. Accept a late item only when one of these is true:\u003c/p>\u003cul>\u003cli>a leak, an excursion or a new reading has changed the known condition\u003c/li>\u003cli>a law, a certificate or an engineer&rsquo;s time limit expires before the next outage\u003c/li>\u003cli>the item was in the approved scope and was dropped by mistake\u003c/li>\u003c/ul>\u003cp>For everything else, record the request, the risk of waiting and who accepted it. Then consider on-stream inspection after start-up. Removals need the same discipline. When an inspection leaves the list to save time, it is a deferral, and it needs the review a deferral gets. The site indicators should show it, as described in the article on \u003ca href=\"/blog/measuring-asset-integrity-kpis-that-actually-matter\">integrity KPIs\u003c/a>.\u003c/p>\u003cp>In California refineries, corrective actions that need a shutdown must be completed at the first regularly scheduled turnaround unless the employer shows in writing that this is not feasible. Check the open recommendation list against the scope before the scope closes for good.\u003c/p>"
    },
    {
      "heading": "The go or no-go sheet",
      "html": "\u003cp>Bring one page to the final review. Each line is green or red. Amber is a way to avoid the subject.\u003c/p>\u003ctable>\u003ccaption>Final inspection readiness sheet\u003c/caption>\u003cthead>\u003ctr>\u003cth>Line\u003c/th>\u003cth>Green means\u003c/th>\u003cth>Typical red\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Scope\u003c/td>\u003ctd>No item without method, extent and location\u003c/td>\u003ctd>&ldquo;Inspect as required&rdquo;\u003c/td>\u003c/tr>\u003ctr>\u003ctd>People\u003c/td>\u003ctd>Names and certificates cover every shift\u003c/td>\u003ctd>Night shift has no angle-beam technician\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Access\u003c/td>\u003ctd>Requests match the list by tag\u003c/td>\u003ctd>Three scaffolds missing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Acceptance basis\u003c/td>\u003ctd>Document and required thickness in the pack\u003c/td>\u003ctd>&ldquo;To code&rdquo; with no code named\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Findings\u003c/td>\u003ctd>Route tested, decision makers rostered\u003c/td>\u003ctd>Engineer on leave, no deputy\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Records\u003c/td>\u003ctd>Form and numbering agreed; daily upload time set\u003c/td>\u003ctd>Reports due after start-up\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Return to service\u003c/td>\u003ctd>List of inspections that must close before start-up\u003c/td>\u003ctd>No link to the start-up review\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A red line does not always stop a shutdown. It should always have a name, a remedy and a time. If the remedy is &ldquo;work around it&rdquo;, ask the person to describe how.\u003c/p>"
    },
    {
      "heading": "Closing the loop before start-up",
      "html": "\u003cp>Plan the finish while there is still time. List the inspections and repairs that hold start-up, and agree how each will be shown as closed. California&rsquo;s refinery rule requires a pre-start-up safety review for all turnaround work. Elsewhere, site rules and changes made during the outage decide its scope.\u003c/p>\u003cp>Readings should be checked against history during the outage, while the scaffold still stands. A thickness that has grown since the last visit, or a location with no reading, can be repeated in ten minutes today. In three weeks it costs a new scaffold or stays wrong until the next outage. The article on \u003ca href=\"/blog/inspection-data-quality-when-it-quietly-fails-rbi\">inspection data errors\u003c/a> lists the checks to run each evening.\u003c/p>\u003cp>Record how long tasks really took. The next inspection lead will then start the crew-hour sum with facts instead of the guesses used in the table above.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is 30 days too late to start a readiness review?",
      "a": "It is too late to start planning, but not to check. Earlier reviews deal with long-lead material, contracts and scope. The final month tests whether the pieces fit together. If major procedures or crews are missing at day 30, tell the turnaround manager that day, with the items affected."
    },
    {
      "q": "Who should attend the inspection readiness meeting?",
      "a": "The inspection lead, authorized inspector, unit engineer, turnaround planner, scaffold and cleaning coordinators, NDE contractor supervisor and an operations representative. Keep it short, and work through the red lines only. People who can fix nothing on the list do not need to attend."
    },
    {
      "q": "What can be inspected before the shutdown?",
      "a": "External visual checks, many ultrasonic thickness readings and some weld examinations from outside, if temperature and access allow. Doing them early frees crew-hours and may warn of trouble. Confirm that the procedure covers the surface temperature, and leave time to act on what is found."
    },
    {
      "q": "How much time should be allowed for discovery work?",
      "a": "Use the site’s own record of findings per vessel from recent outages, not a general percentage. Multiply by the typical inspection and repair hours, then place that time on the shifts after the equipment opens. If there is no record, state the assumption and review it after two days."
    },
    {
      "q": "What if a technician’s certificate does not cover the task?",
      "a": "Do not use the person for it, even under pressure. The employer’s written practice and the procedure decide who may do which work. Move the task to a covered shift or bring in someone qualified. A result from an unqualified person may have to be repeated."
    },
    {
      "q": "Should inspection reports be complete before start-up?",
      "a": "The results that support return to service must be. That means readings, findings, decisions and repair checks for equipment going back into use. Remaining paperwork can follow by a fixed date, but the data itself should already be loaded, checked and backed up."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://asset-integrity-hub.vercel.app/blog/turnaround-readiness-review-30-day-window" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://asset-integrity-hub.vercel.app/blog/turnaround-readiness-review-30-day-window", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
