// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-safety-compliance",
  "path": "/compliance/incident-investigation-after-ndt-source-loss",
  "title": "NDT Source Loss: Incident Response and Investigation",
  "description": "What a radiation safety officer secures, reports and investigates when an industrial radiography source is lost, stuck or disconnected.",
  "h1": "After a lost or uncontrolled NDT source: secure, report, then investigate",
  "summary": "The radiation safety officer's first job is to protect people and regain control under the emergency plan, then notify the regulator within its deadlines. Investigation comes next and should explain why the safeguards did not stop the event, using evidence collected before it is disturbed or forgotten.",
  "offer": "consulting",
  "handoff": "Use an independent radiation protection adviser or investigator when doses may be significant, when the cause touches management decisions, or when the licence holder cannot separate the investigator from the chain of command being examined.",
  "sections": [
    {
      "heading": "First, control; second, notify; third, investigate",
      "html": "\u003cp>Treat a source that is missing, will not retract or has come off its drive cable as an emergency. Move people back, post and watch a boundary using a working survey meter, and call the radiation safety officer (RSO), who may be titled radiation protection officer. Recovery is for people trained and authorised to do it under the licence. Nobody handles a source by hand and nobody improvises a tool.\u003c/p>\u003cp>Only the licence holder's approved emergency procedure should direct what happens at the scene. IAEA Specific Safety Guide SSG-11 on industrial radiography expects emergency plans for all reasonably foreseeable emergencies, and expects them to be rehearsed, for example the retrieval of a jammed source, never with real sources. This article is about the paperwork and reasoning that follow, not a recovery method.\u003c/p>\u003cp>Keep a running log from the first call. One person writes the time, the caller, the decision and who made it, and does nothing else. That log becomes the spine of the later report and settles arguments about when the boundary went up, when the radiation safety officer arrived and when the regulator was told.\u003c/p>\u003cp>The investigator should be appointed early but should not slow the response. Until control is confirmed by survey, questions wait unless the answer affects safety now. Once the area is declared safe, hand over formally and say what has been moved or touched during recovery, so that later photographs are not read as showing the original scene.\u003c/p>"
    },
    {
      "heading": "Reporting clocks under US NRC rules",
      "html": "\u003cp>Licensees of the Nuclear Regulatory Commission (NRC) have specific deadlines. Agreement States run their own equivalent rules, so confirm which regulator holds the licence before quoting any of these.\u003c/p>\u003ctable>\u003ccaption>NRC notification duties seen in Title 10\u003c/caption>\u003cthead>\u003ctr>\u003cth>Event\u003c/th>\u003cth>Rule\u003c/th>\u003cth>Timing\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lost, stolen or missing material of at least 1,000 times the Appendix C quantity, where people in unrestricted areas could be exposed\u003c/td>\u003ctd>10 CFR 20.2201\u003c/td>\u003ctd>Telephone report immediately\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Such material over 10 times the Appendix C quantity and still missing\u003c/td>\u003ctd>10 CFR 20.2201\u003c/td>\u003ctd>Telephone report within 30 days\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Follow-up to a telephone report of loss\u003c/td>\u003ctd>10 CFR 20.2201\u003c/td>\u003ctd>Written report within 30 days\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Overexposure or exceeded limits listed in the section\u003c/td>\u003ctd>10 CFR 20.2203\u003c/td>\u003ctd>Written report within 30 days\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Source assembly disconnected, cannot be retracted and secured, or a critical safety component fails\u003c/td>\u003ctd>10 CFR 34.101\u003c/td>\u003ctd>Written report within 30 days\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Some events need an earlier call under other sections, so the emergency procedure should list the duty officer number and the decision on which calls apply. SSG-11 describes prompt investigation of a suspected loss of control and notification of the regulatory body within 24 hours or as otherwise specified. Do not wait for certainty before calling.\u003c/p>"
    },
    {
      "heading": "What the written report must cover",
      "html": "\u003cp>Under 20.2201 the written report describes the material (kind, quantity, form), the circumstances, the disposition, exposures and possible doses to people in unrestricted areas, recovery actions and the steps to prevent recurrence. Later information goes in a follow-up within 30 days, and names of exposed people sit in a separate, detachable part.\u003c/p>\u003cp>Under 34.101 the report on radiographic equipment describes the problem, the cause if known, manufacturer and model, place, date and time, actions to restore normal operation, corrective actions and the qualifications of the personnel involved. An overexposure report that involves failure of radiography safety components carries that information too.\u003c/p>"
    },
    {
      "heading": "Evidence to secure in the first day",
      "html": "\u003cp>Memories merge after people talk to one another. Take separate written accounts early and keep the raw ones. Quarantine equipment instead of repairing it, once it is radiologically safe to do so.\u003c/p>\u003ctable>\u003ccaption>Evidence list with the question each item answers\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Question it answers\u003c/th>\u003cth>Who holds it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Survey meter and calibration record\u003c/td>\u003ctd>Was the instrument working, and was it used?\u003c/td>\u003ctd>RSO\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Exposure device, cables, guide tube, connectors\u003c/td>\u003ctd>Wear, damage, misconnection, go/no-go gauge result\u003c/td>\u003ctd>Quarantine store\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Daily equipment check sheet\u003c/td>\u003ctd>Was the check done, or filled in afterwards?\u003c/td>\u003ctd>Crew lead\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dosimeter and alarm ratemeter data\u003c/td>\u003ctd>Who was where, and did alarms sound?\u003c/td>\u003ctd>RSO\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Job pack, permit, boundary sketch\u003c/td>\u003ctd>Did the plan match the site?\u003c/td>\u003ctd>Project coordinator\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Call log and messages\u003c/td>\u003ctd>Timeline of who knew what\u003c/td>\u003ctd>Investigator\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Building the timeline and finding causes",
      "html": "\u003cp>Write the sequence with a source for every line, and mark gaps as gaps. Then ask at each step what should have stopped the event, whether it existed, whether it was used and whether it could have worked. That barrier method avoids the reflex of ending at the word human error.\u003c/p>\u003cp>Example, invented for illustration: a source is left in a guide tube after the last exposure on a night job.\u003c/p>\u003ctable>\u003ccaption>Example barrier analysis\u003c/caption>\u003cthead>\u003ctr>\u003cth>Barrier\u003c/th>\u003cth>What happened in the example\u003c/th>\u003cth>Underlying condition to test\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Survey of the device and tube after exposure\u003c/td>\u003ctd>Meter was at the boundary, not with the radiographer\u003c/td>\u003ctd>Was one meter shared between two tasks?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alarm ratemeter\u003c/td>\u003ctd>Battery flat\u003c/td>\u003ctd>Is battery condition part of the start check?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Second person watching\u003c/td>\u003ctd>Assistant sent to fetch film\u003c/td>\u003ctd>Does the schedule assume two people do three jobs?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Supervision\u003c/td>\u003ctd>No night visit planned\u003c/td>\u003ctd>How were audit visits chosen?\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>SSG-11 asks investigations to focus on causes and improvements and to feed lessons back. A conclusion that names only the technician usually means the questions stopped too early.\u003c/p>"
    },
    {
      "heading": "Corrective actions that can be checked",
      "html": "\u003cp>Each action needs an owner, a date and a test of effect. Retraining is reasonable when a skill was missing, but it does not fix a schedule that leaves one person alone or an instrument pool that runs short.\u003c/p>\u003cul>\u003cli>Physical: replace or redesign the component and record the replacement serial numbers.\u003c/li>\u003cli>Procedural: change the step, then watch crews perform it on site.\u003c/li>\u003cli>Organisational: change staffing, hours or planning rules, and name the manager responsible.\u003c/li>\u003cli>Verification: audit after a set number of jobs and compare with what the report promised.\u003c/li>\u003c/ul>\u003cp>Close the file only when the checks show the actions working. Keep doses, medical follow-up and counselling under restricted access, and share the technical lessons more widely without personal detail.\u003c/p>"
    },
    {
      "heading": "Interviewing people without spoiling the account",
      "html": "\u003cp>Interview one person at a time, soon, in a quiet place, and say at the start that the aim is to find why the safeguards failed. Ask for the whole story first without interruption, then go back for detail. Questions that carry an answer, such as whether the meter was skipped, get agreement and teach nothing.\u003c/p>\u003ctable>\u003ccaption>Questions that draw out conditions\u003c/caption>\u003cthead>\u003ctr>\u003cth>Ask\u003c/th>\u003cth>Instead of\u003c/th>\u003cth>What it may reveal\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Walk me through the last exposure from setup\u003c/td>\u003ctd>Did you survey?\u003c/td>\u003ctd>The real order of steps used on this site\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What was different that night?\u003c/td>\u003ctd>Why did you make a mistake?\u003c/td>\u003ctd>Access, weather, staffing or schedule changes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Where were the meter and ratemeter?\u003c/td>\u003ctd>Were you wearing your equipment?\u003c/td>\u003ctd>Shared, missing or faulty instruments\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What did you expect to happen next?\u003c/td>\u003ctd>Why did you not notice?\u003c/td>\u003ctd>The assumption that hid the problem\u003c/td>\u003c/tr>\u003ctr>\u003ctd>When has this nearly happened before?\u003c/td>\u003ctd>Has anyone else done this?\u003c/td>\u003ctd>Unreported weak signals\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Read each account back and let the person correct it. Keep disciplinary matters in a separate process, and tell people which process they are in, because a witness who fears punishment will leave things out.\u003c/p>"
    },
    {
      "heading": "Reconstructing dose without false precision",
      "html": "\u003cp>Dose reconstruction belongs to a radiation protection specialist. The investigator's job is to feed it good inputs: activity on the date, positions, durations, shielding in between and dosimeter results, each with its source. Where accounts disagree on time or distance, run both and show both. Send exposed people for medical assessment on the adviser's advice without waiting for the calculation to be finished.\u003c/p>\u003ctable>\u003ccaption>Inputs to a dose estimate and their weak points\u003c/caption>\u003cthead>\u003ctr>\u003cth>Input\u003c/th>\u003cth>Best source\u003c/th>\u003cth>Common weakness\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Activity\u003c/td>\u003ctd>Source certificate, decay corrected\u003c/td>\u003ctd>Old certificate value used as current\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Distance\u003c/td>\u003ctd>Measured re-enactment without any source\u003c/td>\u003ctd>Guessed from memory\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time\u003c/td>\u003ctd>Alarm logs, call records\u003c/td>\u003ctd>Rounded to convenient numbers\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Body position\u003c/td>\u003ctd>Witness sketch\u003c/td>\u003ctd>Hands and whole body treated as one\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dosimeter\u003c/td>\u003ctd>Processing laboratory result\u003c/td>\u003ctd>Badge was not worn at the time\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>State the result as a range with the reasoning, and revise it when dosimeter processing arrives. The regulator will usually want to see assumptions, not only a number.\u003c/p>"
    },
    {
      "heading": "Protecting the public and keeping people informed",
      "html": "\u003cp>Where a source has been outside control, list who could have been near: other trades, site security, cleaners, neighbours and anyone who handles scrap or lost property. Give them plain facts through one named spokesperson, agreed with the regulator: what happened, what the object looks like where the search continues, not to touch it, and whom to call. Speculation about dose or blame helps nobody.\u003c/p>\u003cp>Inform the client early too. The client controls gates, shift patterns and records that the investigator needs, and a written list of requests with dates is more likely to be met than a conversation at the boundary. Freeze routine deletion of camera footage and access logs on the first day.\u003c/p>"
    },
    {
      "heading": "Writing the report and testing its conclusions",
      "html": "\u003cp>Write for a reader who was not there: a summary of what happened and the consequences, the sequence with sources, the barrier analysis, causes, actions, and open questions. Keep opinion separate from established fact and say which is which. Have someone outside the investigation read the draft and ask why after each cause.\u003c/p>\u003ctable>\u003ccaption>Review tests before the report is signed\u003c/caption>\u003cthead>\u003ctr>\u003cth>Test\u003c/th>\u003cth>Pass looks like\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Would the actions have stopped this event?\u003c/td>\u003ctd>Each cause maps to an action that breaks the sequence\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Could another crew repeat it next week?\u003c/td>\u003ctd>Interim measures are in force now\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is every time and dose supported?\u003c/td>\u003ctd>A source or a stated assumption against each\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Are regulator deadlines met?\u003c/td>\u003ctd>Call and written report dates recorded\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Can witnesses recognise the account?\u003c/td>\u003ctd>Factual sections checked with them\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is personal data protected?\u003c/td>\u003ctd>Names and doses held in the restricted annex\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Interim measures do not wait for the final report. Suspending a device type, adding a second meter or requiring a supervisor visit can start on day one and be reviewed later. Record who approved lifting each one.\u003c/p>\u003cp>Keep the investigation file for as long as the licence conditions and records rules require, and diary a follow up review. An action marked complete on paper but not seen in the field is still open. Where the failed item may affect other users, tell the manufacturer in writing with photographs and serial numbers, and ask what it intends to check.\u003c/p>"
    },
    {
      "heading": "Common weaknesses in source loss reports",
      "html": "\u003cp>Reports fail a reviewer in predictable ways: the timeline has no sources; the dose estimate shows no assumptions; the cause repeats the event in other words; the actions are all reminders; and nobody says what remains unknown. State the assumptions behind a dose estimate, such as distance, time and source activity on that date, and give a range when they are uncertain. The \u003ca href=\"/certifications\">certifications page\u003c/a> and \u003ca href=\"/regulations\">regulations overview\u003c/a> are starting points for checking which licence and personnel duties apply.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Who leads the investigation?",
      "a": "SSG-11 gives the radiation protection officer responsibility for investigating and reporting incidents. Where that person's own decisions are in question, bring in someone independent."
    },
    {
      "q": "Do Agreement State licensees report to the NRC?",
      "a": "Agreement States regulate their licensees under their own compatible rules and reporting routes. Check the licence and the state radiation control programme for the correct contact and deadlines."
    },
    {
      "q": "Is a disconnect with no dose still reportable?",
      "a": "Under 10 CFR 34.101 an unintentional disconnection of the source assembly from the control cable calls for a written report within 30 days, whatever dose resulted."
    },
    {
      "q": "Can damaged equipment go back to the maker straight away?",
      "a": "Only when the investigator and, where relevant, the regulator agree, and after it has been photographed, tagged and made radiologically safe. Ship it under the rules for its actual content."
    },
    {
      "q": "Should crews be told what happened?",
      "a": "Yes. SSG-11 expects lessons to be fed back. Remove names and medical details, and describe the barriers that failed and what changes on the next job."
    },
    {
      "q": "How is a missing source searched for?",
      "a": "By trained people following the emergency plan, with suitable meters, after notification. Police and the regulator may direct the search when material has left the licensee's control."
    }
  ],
  "related": [
    "/compliance/transport-of-ndt-sources-iata-imdg",
    "/regulations",
    "/certifications",
    "/compliance"
  ],
  "references": [
    {
      "label": "eCFR 10 CFR Part 20 Subpart M (reports)",
      "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-20/subpart-M"
    },
    {
      "label": "eCFR 10 CFR Part 34 Subpart F (notifications)",
      "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-34/subpart-F"
    },
    {
      "label": "IAEA SSG-11 Radiation Safety in Industrial Radiography",
      "url": "https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1466_web.pdf"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-safety-compliance.vercel.app/compliance/incident-investigation-after-ndt-source-loss" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-safety-compliance.vercel.app/compliance/incident-investigation-after-ndt-source-loss", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
