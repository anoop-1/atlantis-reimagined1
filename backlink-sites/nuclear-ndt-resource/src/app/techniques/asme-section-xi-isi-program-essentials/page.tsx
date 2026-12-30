// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "nuclear-ndt-resource",
  "path": "/techniques/asme-section-xi-isi-program-essentials",
  "title": "ASME Section XI ISI Program: How to Plan Class 1 Exams",
  "description": "How an ISI coordinator builds a Section XI outage scope: code of record, weld selection, coverage arithmetic, scope expansion and the record each exam needs.",
  "h1": "ASME Section XI ISI program essentials: from code of record to a closed Class 1 outage scope",
  "summary": "An ASME Section XI in-service inspection (ISI) program for Class 1 components starts with the plant's code of record, not with a weld list. From that edition you take the examination categories, the selection rules, the schedule for each period and the acceptance standards. The outage scope is then the set of exams still owed, each with a qualified procedure, planned access and a coverage estimate.",
  "offer": "consulting",
  "handoff": "Code examinations have to be performed under the licensee's approved quality program by qualified personnel. Outside help is useful for narrower work, such as a second reading of a scope list, a coverage calculation or the layout of an examination record, before the licensee approves it.",
  "sections": [
    {
      "heading": "Start with four answers before you open the weld list",
      "html": "\u003cp>You have been handed the ISI scope for an outage a year away. The temptation is to open the database and sort by due date. Do these four checks first, because each one can change what \"due\" means.\u003c/p>\u003col>\u003cli>\u003cstrong>Which edition governs?\u003c/strong> The code of record is the edition and addenda of Section XI your interval was built on, with the conditions the United States Nuclear Regulatory Commission (NRC) places on it. Two units on one site may be on different editions if their intervals started on different dates.\u003c/li>\u003cli>\u003cstrong>Which period are you in?\u003c/strong> An interval is divided into periods, and exams must be spread across them. A late exam in one period is not cured by an early one in another.\u003c/li>\u003cli>\u003cstrong>What has already changed the rules?\u003c/strong> List the approved relief requests, authorised alternatives and code cases in use. Each has its own conditions and end date.\u003c/li>\u003cli>\u003cstrong>What did the last exam find?\u003c/strong> A recorded flaw that was accepted by evaluation normally brings that location back for follow-up exams sooner than the normal cycle.\u003c/li>\u003c/ol>\u003cp>Write the answers on one page and put it at the front of the outage package. Most scope errors come from one of these being assumed. A contractor who knows a sister unit well can carry the wrong edition into your plant without anyone noticing until the summary report is drafted.\u003c/p>"
    },
    {
      "heading": "Where the legal requirement comes from",
      "html": "\u003cp>Section XI is a private code. It becomes binding on a United States power reactor through 10 CFR 50.55a, which names the editions the NRC has accepted and attaches conditions to them. The text checked for this article lists editions of Section XI, Division 1, up to the 2021 Edition. The NRC proposed adding the 2023 Edition in February 2026. The list moves, so read the current regulation rather than a saved copy.\u003c/p>\u003cp>The timing rule matters to anyone near the end of an interval. A Federal Register notice of 30 August 2024 describes programs being updated to the latest incorporated edition 18 months before a new code of record interval starts. That gives the program owner a fixed date by which the next edition is known, and it is the date from which procedure revisions should be planned.\u003c/p>\u003cp>Some alternatives to the code need prior NRC authorisation. An exam already done to an alternative that nobody had authorised is not made good by explaining why it was sensible. If you expect to need one, the request belongs in the plan long before the outage.\u003c/p>\u003cp>Outside the United States the national regulator decides how, or whether, Section XI applies. The planning method below still works, but the governing document will be a different one. The \u003ca href=\"/regions-and-project-planning\">regional planning notes\u003c/a> cover that first question.\u003c/p>"
    },
    {
      "heading": "Class 1 against Class 2 piping welds",
      "html": "\u003cp>Class 1 is broadly the reactor coolant pressure boundary. Class 2 covers systems important to safety behind it, such as residual heat removal and parts of the steam and feedwater lines. The class was assigned in design, and the boundary normally sits at a valve. Check it on the class boundary drawing, not by the look of the pipe.\u003c/p>\u003ctable>\u003ccaption>What changes when a butt weld moves from Class 1 to Class 2\u003c/caption>\u003cthead>\u003ctr>\u003cth>Planning question\u003c/th>\u003cth>Class 1 piping weld\u003c/th>\u003cth>Class 2 piping weld\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Rules to open\u003c/td>\u003ctd>Subsection IWB and its examination table\u003c/td>\u003ctd>Subsection IWC and its examination table\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How welds are chosen\u003c/td>\u003ctd>Selection favours locations such as terminal ends, dissimilar metal joints and high-stress points, as the edition sets out\u003c/td>\u003ctd>Selection is spread over systems and depends on wall thickness and pipe size as well as location\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Typical method\u003c/td>\u003ctd>Ultrasonic testing (UT) of an inner volume on larger pipe, with a surface exam where the table asks for one; surface or visual exam on small bore\u003c/td>\u003ctd>Surface exam alone or surface plus volumetric, depending on thickness and material\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Exemptions\u003c/td>\u003ctd>Small lines and certain other components, by the size and make-up rules in IWB\u003c/td>\u003ctd>Size, pressure and temperature exemptions in IWC, which differ from IWB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pressure test\u003c/td>\u003ctd>System leakage test with a visual exam before the plant returns to power\u003c/td>\u003ctd>Tested on its own schedule for the system\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Usual access problem\u003c/td>\u003ctd>Dose, permanent insulation, branch connections\u003c/td>\u003ctd>Supports, wall penetrations, scaffold\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Many plants replace the deterministic selection with a risk-informed one. That method ranks pipe segments by how likely they are to fail and what the failure would do. Then it puts the volumetric exams where the ranking is high. A risk-informed program changes the selection and often the exam volume. It does not remove the pressure test or lower the standard a finding is judged by.\u003c/p>"
    },
    {
      "heading": "Where Class 1 welds actually crack",
      "html": "\u003cp>A code selection is a sample. Knowing the damage helps you decide which exams deserve the good scan plan and the extra shift.\u003c/p>\u003cul>\u003cli>\u003cstrong>Stainless butt welds.\u003c/strong> Stress corrosion starts at the inside surface in the heat affected zone, close to the root. It branches, follows grain boundaries and can run mostly around the pipe.\u003c/li>\u003cli>\u003cstrong>Dissimilar metal welds.\u003c/strong> Nickel alloy weld metal joining a low-alloy nozzle to stainless pipe can crack in the weld and buttering. The coarse grain structure bends and scatters the sound beam.\u003c/li>\u003cli>\u003cstrong>Thermal fatigue.\u003c/strong> Cracking appears where hot and cold water mix or a valve leaks past its seat. It may sit in base metal just outside the volume the weld exam covers.\u003c/li>\u003cli>\u003cstrong>Socket welds and small bore.\u003c/strong> Vibration cracks these from the root outward, and a surface exam sees nothing until the crack is nearly through.\u003c/li>\u003cli>\u003cstrong>Vessel shell welds.\u003c/strong> Fabrication flaws, usually embedded, dominate the indications. They are compared with earlier data to show that nothing has moved.\u003c/li>\u003c/ul>\u003cp>The reactor coolant pump needs its own line in the plan. Its casing is often cast stainless steel, which is hard to examine by ultrasound because the grains are large. Internal visual exams of the casing are normally tied to disassembly for maintenance, so the ISI coordinator has to know the pump overhaul schedule. Studs, seal housing bolting, the flywheel and the supports may each fall under a different table or a separate plant commitment.\u003c/p>"
    },
    {
      "heading": "Work out coverage before the scaffold goes up",
      "html": "\u003cp>Examination coverage is the share of the required volume that the qualified technique really interrogated. It is worked out from drawings and a walkdown, then confirmed from the as-run scan. The procedure says how the scan directions are weighted. The figures here are illustrative.\u003c/p>\u003ctable>\u003ccaption>Example: coverage for one austenitic butt weld with a branch connection on the downstream side\u003c/caption>\u003cthead>\u003ctr>\u003cth>Scan direction\u003c/th>\u003cth>Volume reached\u003c/th>\u003cth>Weight\u003c/th>\u003cth>Contribution\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Axial, looking downstream\u003c/td>\u003ctd>100%\u003c/td>\u003ctd>25%\u003c/td>\u003ctd>25.0%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Axial, looking upstream\u003c/td>\u003ctd>40%\u003c/td>\u003ctd>25%\u003c/td>\u003ctd>10.0%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Circumferential, clockwise\u003c/td>\u003ctd>90%\u003c/td>\u003ctd>25%\u003c/td>\u003ctd>22.5%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Circumferential, anticlockwise\u003c/td>\u003ctd>90%\u003c/td>\u003ctd>25%\u003c/td>\u003ctd>22.5%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cstrong>Total\u003c/strong>\u003c/td>\u003ctd>\u003c/td>\u003ctd>100%\u003c/td>\u003ctd>\u003cstrong>80.0%\u003c/strong>\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Eighty per cent is not a pass mark or a failure. It is a number to compare with the level your program treats as essentially complete. Falling short usually means documenting the limitation, showing what else was tried and asking for relief. Three questions help before that step. Could the weld crown be ground flush? Could a different angle or a phased array probe reach the shadowed part? Is there another weld in the same group with better access that the selection rules allow?\u003c/p>\u003cp>Single-side access deserves particular care. If only one side can be scanned, the far half is credited only when the procedure and the examiner are qualified for that condition. A beam drawn through austenitic weld metal on a sketch is not evidence that sound came back from the other side.\u003c/p>"
    },
    {
      "heading": "Build the period schedule with spare room",
      "html": "\u003cp>The schedule table in Section XI sets a minimum and a maximum share of exams that can be credited in each period. Take those percentages from your own edition. The aim is to avoid leaving a large block for the final outage, when any problem has no later outage to move into.\u003c/p>\u003ctable>\u003ccaption>Example: twelve selected welds in one category across three periods\u003c/caption>\u003cthead>\u003ctr>\u003cth>Period\u003c/th>\u003cth>Welds planned\u003c/th>\u003cth>Running total\u003c/th>\u003cth>Share complete\u003c/th>\u003cth>What the spare is for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>First\u003c/td>\u003ctd>4\u003c/td>\u003ctd>4 of 12\u003c/td>\u003ctd>33%\u003c/td>\u003ctd>Swap in another weld if scaffold is refused\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Second\u003c/td>\u003ctd>4\u003c/td>\u003ctd>8 of 12\u003c/td>\u003ctd>67%\u003c/td>\u003ctd>Repeat any exam rejected at data review\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Third\u003c/td>\u003ctd>4\u003c/td>\u003ctd>12 of 12\u003c/td>\u003ctd>100%\u003c/td>\u003ctd>Limited exams that need a relief request\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Check the running totals against the minimum and the maximum. Doing seven of the twelve early may feel prudent, yet the schedule can cap how much counts. For each weld carry the weld number, category and item number, drawing, material, thickness, method, procedure revision, calibration block, scaffold need, insulation type, estimated dose and the date of the last exam. A missing calibration block found six months out is a purchase order. Found on shift, it is a lost weld.\u003c/p>"
    },
    {
      "heading": "When an exam finds something",
      "html": "\u003cp>Decide the route before the outage, while people are calm. An indication is first characterised. Is it geometry, such as a root or counterbore echo, or is it a flaw? That call should be made by the qualified examiner and reviewed, using the previous data set.\u003c/p>\u003col>\u003cli>Size the flaw in length and depth and locate it relative to the inside surface.\u003c/li>\u003cli>Compare it with the acceptance standard for that category, IWB-3500 for Class 1.\u003c/li>\u003cli>If it exceeds the standard, the choices are repair or replacement, or an analytical evaluation by the owner's engineer.\u003c/li>\u003cli>Expand the scope. More welds of the same kind are examined in the same outage, and a further finding expands it again.\u003c/li>\u003cli>Schedule the follow-up exams that the code asks for when a flaw stays in service.\u003c/li>\u003c/ol>\u003cp>Expansion is what breaks outage schedules. Prepare the list of candidate welds in advance, with scaffold and calibration blocks already identified. Four extra welds with a ready plan take a shift or two. The same four without one can hold up the plant while drawings are found.\u003c/p>"
    },
    {
      "heading": "What a complete exam record holds",
      "html": "\u003cp>An authorised inspector, an NRC inspector and the person planning the exam ten years from now will all read the record. Each needs to be able to repeat what was done.\u003c/p>\u003cul>\u003cli>Component and weld identification, code category and item number, and code of record.\u003c/li>\u003cli>Procedure and revision, with the qualification it relies on.\u003c/li>\u003cli>Examiner name, certification level and method, and performance demonstration where it applies.\u003c/li>\u003cli>Instrument, probe, cable and couplant identity, plus calibration times and results.\u003c/li>\u003cli>Scan limits, the coverage calculation and a sketch or photograph of the obstruction.\u003c/li>\u003cli>Every recordable indication, including those judged to be geometry, with the reason.\u003c/li>\u003cli>Comparison with the previous exam, stating what was compared.\u003c/li>\u003cli>Review signatures and the disposition of any condition report.\u003c/li>\u003c/ul>\u003cp>\"No recordable indications\" is a result, not a record. Without scan limits and calibration data, nobody can later show the weld was really covered. The \u003ca href=\"/guides/nuclear-inspection-package-manifest-approval-status\">package manifest guide\u003c/a> shows one way to track which documents are approved and which are still drafts.\u003c/p>"
    },
    {
      "heading": "Limits of the program",
      "html": "\u003cp>Completing every required exam does not show that the pressure boundary is free of damage. The program samples, and it looks in places chosen from past experience and design stress. Mechanisms found since then are handled by other plant programs, for example on nickel alloy, flow-accelerated corrosion or steam generators. Compare your list with those programs once a cycle, so that a pipe segment is not assumed to be somebody else's job.\u003c/p>\u003cp>Stop and call a specialist when the material is cast stainless steel, when a dissimilar metal weld has a weld overlay, or when a flaw has to be sized near an acceptance limit. The same applies when a component has no qualified technique. For metal and concrete containment, use the separate rules described in the \u003ca href=\"/techniques/asme-section-xi-iwe-iwl-containment-inspection\">IWE and IWL containment article\u003c/a>. For qualification of phased array procedures, see the \u003ca href=\"/techniques/phased-array-qualification-for-nuclear-applications\">Appendix VIII and phased array article\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "What is the code of record for an ISI program?",
      "a": "It is the edition and addenda of ASME Section XI that the current interval was built on, together with the NRC conditions that apply to it. It stays the reference for that interval unless a change is approved."
    },
    {
      "q": "How do Class 1 and Class 2 weld exams differ?",
      "a": "They are governed by different subsections, IWB and IWC, with different selection rules, exemptions and methods. Class 1 selection leans on location and stress, while Class 2 depends more on system, size and wall thickness."
    },
    {
      "q": "Can an exam be moved from one period to another?",
      "a": "Often, within the minimum and maximum credit that the schedule table allows for each period. Check your edition before moving it, and record why the change was made."
    },
    {
      "q": "What if the full weld volume cannot be reached?",
      "a": "Record the limitation, calculate the coverage achieved and try other techniques or crown preparation. If the result is still short of what the program requires, the licensee normally asks the regulator for relief."
    },
    {
      "q": "Does a flaw always mean a repair?",
      "a": "No. A flaw within the acceptance standard may stay in service. One that exceeds it may be repaired, replaced or evaluated by the owner's engineer, usually with scope expansion and follow-up exams."
    },
    {
      "q": "How is the reactor coolant pump casing covered?",
      "a": "Usually by visual exam linked to maintenance disassembly, plus leakage tests and exams of bolting and supports. Cast stainless casings are difficult for ultrasound, so check the exact requirement in your code of record and any approved alternative."
    }
  ],
  "related": [
    "/techniques/phased-array-qualification-for-nuclear-applications",
    "/techniques/asme-section-xi-iwe-iwl-containment-inspection",
    "/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification"
  ],
  "references": [
    {
      "label": "10 CFR 50.55a, Codes and standards (Cornell LII copy)",
      "url": "https://www.law.cornell.edu/cfr/text/10/50.55a"
    },
    {
      "label": "10 CFR 50.55a in the electronic Code of Federal Regulations",
      "url": "https://www.ecfr.gov/current/title-10/chapter-I/part-50/subject-group-ECFR2f76ac8b7f9e21e/section-50.55a"
    },
    {
      "label": "Federal Register, 30 August 2024: ASME Code editions and 10 CFR 50.55a",
      "url": "https://www.govinfo.gov/content/pkg/FR-2024-08-30/html/2024-19235.htm"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://nuclear-ndt-resource.vercel.app/techniques/asme-section-xi-isi-program-essentials" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://nuclear-ndt-resource.vercel.app/techniques/asme-section-xi-isi-program-essentials", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
