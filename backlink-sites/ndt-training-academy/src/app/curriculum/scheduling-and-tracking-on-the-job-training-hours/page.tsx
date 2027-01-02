// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "title": "Tracking NDT On-the-Job Training Hours",
  "description": "How to log, confirm and forecast NDT experience hours: method and total-hour columns, a worked VT forecast, planning matrix and audit fixes.",
  "h1": "Scheduling and tracking on-the-job training hours",
  "summary": "Log every shift by method, task, hours and certified supervisor, confirm it promptly, and track method hours and total NDT hours separately. Forecast each trainee's completion from both totals, then schedule the missing work. The employer's written practice sets the targets, and training hours never count as experience.",
  "handoff": "A Level III can help when hour rules in the written practice are unclear, when experience from earlier employers has to be assessed, or when trainee files need an internal review before a customer audit.",
  "sections": [
    {
      "heading": "The method in one paragraph",
      "html": "\u003cp>Treat on-the-job training (OJT) as a controlled record, not a running total on a spreadsheet. Log each shift by method, task and supervising technician, have the supervisor confirm it while memory is fresh, review totals monthly and forecast when each trainee will reach the target. Then schedule the work that fills the gaps. The hours come from doing the job under a certified Level II or Level III, and course time does not substitute for them.\u003c/p>\u003cp>This page is for supervisors and coordinators who have trainees spread across shifts, sites or customers. It uses nondestructive testing (NDT) terms from SNT-TC-1A programs, where the employer's written practice sets the binding numbers.\u003c/p>"
    },
    {
      "heading": "Know which hour totals you are counting",
      "html": "\u003cp>SNT-TC-1A recommends two figures for many methods: hours in the method and total hours across NDT work. A trainee can meet one and miss the other, so a log needs a column for each. An ASNT article from 2024 quotes the visual testing (VT) values from Table 6.3.1 A of the 2024 edition.\u003c/p>\u003ctable>\u003ccaption>VT values quoted by ASNT from the 2024 SNT-TC-1A\u003c/caption>\u003cthead>\u003ctr>\u003cth>Level\u003c/th>\u003cth>Training hours\u003c/th>\u003cth>Minimum hours in VT\u003c/th>\u003cth>Total NDT hours\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Level I\u003c/td>\u003ctd>8\u003c/td>\u003ctd>70\u003c/td>\u003ctd>130\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Level II\u003c/td>\u003ctd>16\u003c/td>\u003ctd>140\u003c/td>\u003ctd>270\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>For other methods, take the figures from the edition your written practice names. A Quality Magazine article gives cumulative Level II examples, adding the Level I and Level II amounts: 12 formal hours and 210 experience hours for penetrant testing, and 80 formal hours with 840 experience hours for ultrasonic or radiographic testing. Cumulative and per-level figures are easy to confuse, so label every number in your log with which it is.\u003c/p>\u003cp>Your company may set its own hours, but ASNT's summary of the recommended practice says basic provisions such as training and experience may be altered, not eliminated. Document any change and why it was made.\u003c/p>"
    },
    {
      "heading": "Design the log entry",
      "html": "\u003cp>One line per trainee per method per shift is enough if the fields are right. Writing it at the end of the week invites rounded guesses.\u003c/p>\u003ctable>\u003ccaption>Fields for one OJT entry\u003c/caption>\u003cthead>\u003ctr>\u003cth>Field\u003c/th>\u003cth>Example entry\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Date and site\u003c/td>\u003ctd>14 April, fabrication bay 2\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Method and technique\u003c/td>\u003ctd>VT, direct, fillet welds\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Task performed\u003c/td>\u003ctd>Prepared surface, measured fillet legs, drafted notes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hours in method\u003c/td>\u003ctd>5.0\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Other NDT hours\u003c/td>\u003ctd>2.0 assisting with penetrant testing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Supervisor\u003c/td>\u003ctd>Name and certification level in that method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Procedure used\u003c/td>\u003ctd>Number and revision\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Confirmation\u003c/td>\u003ctd>Supervisor initials and date\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Count only time doing or assisting inspection work. Travel, toolbox talks unrelated to the method and waiting for scaffold do not belong. Where a shift mixes methods, split the hours and never book the same hour twice. A supervisor who is not certified in the method cannot vouch for hours in it under a program that requires such supervision.\u003c/p>"
    },
    {
      "heading": "Worked forecast for one trainee",
      "html": "\u003cp>Example: a trainee is working toward VT Level II. The figures below are illustrative apart from the ASNT-quoted targets. The written practice applies the Level II amounts in addition to Level I, so cumulative targets are 210 VT hours and 400 total NDT hours. The trainee already holds Level I with 70 VT hours and 130 total credited.\u003c/p>\u003cp>That leaves 140 VT hours and 270 total hours. If current job mix gives 12 VT hours and 24 total NDT hours in an average week, VT needs 140 divided by 12, about 11.7 weeks. Total hours need 270 divided by 24, about 11.3 weeks. VT controls the date, so plan on 12 working weeks. Adding 4 VT hours a week raises the rate to 16, and VT falls to 8.75 weeks, at which point total hours, at 11.3 weeks if the total rate is unchanged, become the limit.\u003c/p>\u003cp>The lesson is that pushing more of one method only helps until the other total becomes the slower one. Review both columns every month.\u003c/p>"
    },
    {
      "heading": "Schedule the work, not just the record",
      "html": "\u003cp>Trainees fall behind when inspection jobs go to whoever is quickest. Put a development slot into the weekly plan and name the supervisor. A simple matrix shows where the gaps are.\u003c/p>\u003ctable>\u003ccaption>Example monthly planning view (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Trainee\u003c/th>\u003cth>VT hours so far\u003c/th>\u003cth>PT hours so far\u003c/th>\u003cth>Gap this month\u003c/th>\u003cth>Assigned to\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Trainee A\u003c/td>\u003ctd>118 of 210\u003c/td>\u003ctd>40 of 210\u003c/td>\u003ctd>Penetrant field work\u003c/td>\u003ctd>Level II on shutdown crew\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Trainee B\u003c/td>\u003ctd>196 of 210\u003c/td>\u003ctd>160 of 210\u003c/td>\u003ctd>Varied VT joints\u003c/td>\u003ctd>Fabrication inspector\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Trainee C\u003c/td>\u003ctd>52 of 210\u003c/td>\u003ctd>12 of 210\u003c/td>\u003ctd>Regular VT exposure\u003c/td>\u003ctd>Shop Level II, three shifts a week\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Vary the tasks as well as the hours. Two hundred hours of the same bracket weld teaches less than the total suggests. Ask supervisors to record the joint types, materials and conditions so a reviewer can see breadth.\u003c/p>\u003cp>Plan for absence. Name a second supervisor in each method, and agree that the trainee still logs shifts when the main mentor is on leave only if a qualified person is present.\u003c/p>\u003cp>Schedule a short conversation with each trainee once a month. Show the two totals, the forecast date and the tasks not yet seen. People who can see the gap tend to ask for the work that closes it, and supervisors learn early that a transfer or project change has cut off the experience they were counting on.\u003c/p>"
    },
    {
      "heading": "Software, spreadsheets and evidence",
      "html": "\u003cp>A spreadsheet works for a few trainees if entries are confirmed and the file is version controlled. As numbers grow, look for a system that records who entered each line, who approved it and any later change, and that warns when totals and certification dates approach. Software can add up hours and show a date based on an entered rate. It cannot judge whether the work was supervised or whether the person is ready.\u003c/p>\u003cp>Whatever you use, keep the signed entries, the written practice revision in force, training certificates and the vision record together. Hours from a previous employer need documentation you can check. Write in your procedure what proof you accept and who reviews it.\u003c/p>\u003cul>\u003cli>A dated statement from the earlier employer listing method, hours and supervisor level.\u003c/li>\u003cli>The trainee's own log, countersigned, if the statement is missing detail.\u003c/li>\u003cli>A note from your Level III recording what was accepted, reduced or refused.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Common defects found when files are reviewed",
      "html": "\u003cp>Check a sample of files every quarter before someone else does.\u003c/p>\u003ctable>\u003ccaption>Defects and fixes\u003c/caption>\u003cthead>\u003ctr>\u003cth>Defect\u003c/th>\u003cth>Fix\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Identical round numbers every day\u003c/td>\u003ctd>Log daily from the job record\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Supervisor signs months later\u003c/td>\u003ctd>Require confirmation within a set number of days\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Supervisor not certified in the method\u003c/td>\u003ctd>Check the certification list before crediting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Course hours counted as experience\u003c/td>\u003ctd>Keep training and experience in separate columns\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Totals copied forward with arithmetic errors\u003c/td>\u003ctd>Recalculate from entries, not from last summary\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Where an entry cannot be verified, remove it from the credited total and note the reason. A smaller honest number is easier to defend than a large one nobody can trace.\u003c/p>"
    },
    {
      "heading": "A worked weekly entry and monthly close",
      "html": "\u003cp>Example: a trainee records one week as follows. The figures are illustrative. VT is the method being logged, and penetrant and magnetic work count toward total NDT hours as well as toward their own method logs.\u003c/p>\u003ctable>\u003ccaption>Example week for one trainee\u003c/caption>\u003cthead>\u003ctr>\u003cth>Day\u003c/th>\u003cth>VT hours\u003c/th>\u003cth>PT hours\u003c/th>\u003cth>MT hours\u003c/th>\u003cth>Supervisor confirmed\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Monday\u003c/td>\u003ctd>5\u003c/td>\u003ctd>2\u003c/td>\u003ctd>0\u003c/td>\u003ctd>Yes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tuesday\u003c/td>\u003ctd>3\u003c/td>\u003ctd>0\u003c/td>\u003ctd>4\u003c/td>\u003ctd>Yes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wednesday\u003c/td>\u003ctd>0\u003c/td>\u003ctd>0\u003c/td>\u003ctd>0\u003c/td>\u003ctd>No inspection work\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thursday\u003c/td>\u003ctd>6\u003c/td>\u003ctd>1\u003c/td>\u003ctd>0\u003c/td>\u003ctd>Yes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Friday\u003c/td>\u003ctd>2\u003c/td>\u003ctd>0\u003c/td>\u003ctd>0\u003c/td>\u003ctd>Pending\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Week total\u003c/td>\u003ctd>16\u003c/td>\u003ctd>3\u003c/td>\u003ctd>4\u003c/td>\u003ctd>Friday open\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The week holds 23 NDT hours: 16 plus 3 plus 4. Only 21 are confirmed, because Friday's 2 hours await a signature. The monthly close should carry 14 VT hours forward from this week, not 16, and show the 2 as pending. A report that mixes confirmed and unconfirmed time will overstate readiness at exactly the moment someone is deciding whether to book an examination.\u003c/p>\u003cp>Set a close date, such as the fifth working day of the following month. After it, late entries still go in, but flagged as late with the reason.\u003c/p>"
    },
    {
      "heading": "Agreeing roles before the first shift",
      "html": "\u003cp>Most missing hours come from nobody knowing whose job the paperwork is. Put the roles in the written procedure and in the trainee's first briefing.\u003c/p>\u003cul>\u003cli>The trainee writes the entry on the day and asks for confirmation.\u003c/li>\u003cli>The supervising Level II or III checks the task and hours and signs only what they observed or directed.\u003c/li>\u003cli>The coordinator reconciles entries against job records and timesheets, and raises gaps.\u003c/li>\u003cli>The Level III settles disputed entries and reviews files before certification.\u003c/li>\u003c/ul>\u003cp>Give trainees read access to their own totals. Errors surface sooner when the person who did the work can see what was credited. Where a customer site forbids personal devices, use a pocket card that is transcribed the same evening, and keep the card.\u003c/p>\u003cp>A timesheet can support an entry but cannot replace it. It shows that someone was on a job, not that they performed inspection work in a named method under a qualified person.\u003c/p>"
    },
    {
      "heading": "When work dries up or a trainee moves",
      "html": "\u003cp>Experience plans break when a contract ends or a trainee changes site. Decide the response in advance. Options include placing the trainee on a fabrication inspector's rounds, adding them to a shutdown crew, or lending them to another branch with a named certified supervisor who agrees to confirm hours. Each option needs the same log fields, so the receiving supervisor should get the form and the targets on the first day.\u003c/p>\u003cp>Practice on specimens between jobs is worthwhile and keeps skills fresh. Record it as practice or training, in its own column, and do not let it drift into experience because the month looked thin. If a forecast date moves, tell the trainee and the project that expected a certified person, with the new date and the assumption behind it.\u003c/p>"
    },
    {
      "heading": "Handing the file over for certification",
      "html": "\u003cp>When a trainee reaches the forecast date, assemble a short summary on one page: method, level sought, credited method hours, credited total NDT hours, the period covered, any experience accepted from elsewhere and any entries excluded. Attach the signed entries behind it. The Level III or the person named in the written practice should be able to check the totals without asking the coordinator to explain the spreadsheet.\u003c/p>"
    },
    {
      "heading": "What hours cannot tell you",
      "html": "\u003cp>Reaching the target does not prove competence, and it does not certify anyone. The employer still needs vision results and the examinations in its written practice before certification. A supervisor may reasonably say that a trainee needs more supervised work despite a full total, and that view should be recorded. For what the course side covers, see the \u003ca href=\"/curriculum/designing-a-level-ii-ut-course-syllabus\">Level II ultrasonic syllabus design\u003c/a> and the \u003ca href=\"/curriculum/online-vs-in-person-ndt-courses-where-each-wins\">comparison of online and classroom delivery\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Do simulator or classroom hours count as experience?",
      "a": "Treat them as training unless your written practice states otherwise, and keep them out of the experience column. Experience comes from inspection work under supervision."
    },
    {
      "q": "Can a trainee log hours in two methods at once?",
      "a": "A shift can be split between methods, but each clock hour is counted in only one. Record the split with the tasks performed."
    },
    {
      "q": "What if the supervisor leaves before signing?",
      "a": "Have the Level III review job records, reports and schedules, then accept only what can be shown. Note the reasoning in the trainee file."
    },
    {
      "q": "Are the Level II hours added to Level I?",
      "a": "The recommended figures are stated per level, and a direct or progressive route is handled in the written practice. Check whether your targets are written as incremental or cumulative."
    },
    {
      "q": "How often should totals be reviewed?",
      "a": "Monthly is practical for most teams. It leaves time to move a trainee to different work before a planned certification date slips."
    },
    {
      "q": "What should happen to unsigned entries at month end?",
      "a": "Carry them as pending and exclude them from credited totals until a qualified person confirms them or the Level III records a decision."
    }
  ],
  "related": [
    "/curriculum/eye-exam-jaeger-near-vision-ndt-acceptance",
    "/curriculum/designing-a-level-ii-ut-course-syllabus",
    "/training",
    "/curriculum"
  ],
  "references": [
    {
      "label": "ASNT Materials Evaluation, 2024: visual testing personnel qualification",
      "url": "https://source.asnt.org/22d6m27/59"
    },
    {
      "label": "Quality Magazine: NDT training programs, components and considerations",
      "url": "https://www.qualitymag.com/articles/97194-ndt-training-programs-components-and-considerations"
    },
    {
      "label": "ASNT: 10 key \"shalls\" of SNT-TC-1A",
      "url": "https://www.asnt.org/standards-publications/blog/10-key-shalls-of-snt-tc-1a"
    }
  ],
  "site": "ndt-training-academy",
  "path": "/curriculum/scheduling-and-tracking-on-the-job-training-hours",
  "offer": "training",
  "modified": "2027-01-01"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-training-academy.vercel.app/curriculum/scheduling-and-tracking-on-the-job-training-hours" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-training-academy.vercel.app/curriculum/scheduling-and-tracking-on-the-job-training-hours", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
