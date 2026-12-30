// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "nuclear-ndt-resource",
  "path": "/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification",
  "title": "Reactor Vessel Head Penetration Inspection Explained",
  "description": "How reactor vessel head penetration nozzles are inspected: where they crack, visual and ultrasonic exams, Code Case N-729, qualification and coverage records.",
  "h1": "Reactor vessel head penetration inspection: exams, coverage and what qualification really means",
  "summary": "Upper head penetrations are inspected in two ways. A bare-metal visual exam looks for boric acid at each nozzle on the outer surface. A volumetric or surface exam, normally from below, looks for cracks in the nozzle and its attachment weld. In the United States, ASME Code Case N-729, as conditioned by the NRC, sets the requirement and its qualification rules.",
  "offer": "consulting",
  "handoff": "Head exams need a vendor whose technique, equipment and people are qualified to the plant's requirement, under the licensee's program. Independent help is limited to paper: checking that a nozzle-by-nozzle coverage table is complete, or that a report can be followed by someone who was not there.",
  "sections": [
    {
      "heading": "The question you are really answering",
      "html": "\u003cp>A pressurised water reactor head may have dozens of nozzles passing through a thick low-alloy steel dome. Suppose you are the plant engineer who must accept the vendor's report. Two questions decide it. Has any nozzle or weld cracked? And has any leak wetted the head steel, where boric acid can eat it away?\u003c/p>\u003cp>The first is about cracks measured in millimetres. The second is about losing the pressure boundary itself. The visual exam and the crack exam answer different questions, so a good result from one never cancels the need for the other.\u003c/p>\u003ctable>\u003ccaption>Two exams, two questions\u003c/caption>\u003cthead>\u003ctr>\u003cth>\u003c/th>\u003cth>Bare-metal visual\u003c/th>\u003cth>Volumetric or surface exam\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Looks at\u003c/td>\u003ctd>Top surface of the head around every nozzle\u003c/td>\u003ctd>Nozzle wall and wetted weld surface, from below or inside the nozzle\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Finds\u003c/td>\u003ctd>Deposits, stains, wastage\u003c/td>\u003ctd>Cracks, and with some techniques a leak path between nozzle and head\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Misses\u003c/td>\u003ctd>A crack that has not leaked\u003c/td>\u003ctd>Damage outside the examined zone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Needs\u003c/td>\u003ctd>Insulation lifted or a gap for a camera\u003c/td>\u003ctd>Head on its stand, robot, high dose planning\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Typical doubt\u003c/td>\u003ctd>Is this deposit from a flange above?\u003c/td>\u003ctd>Is this echo a crack or weld geometry?\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "How a nozzle is built, and why it cracks",
      "html": "\u003cp>Control rod drive nozzles are nickel alloy tubes with a slight interference fit in the bored head. Each is held by a partial-penetration weld on the inside of the dome, known as a J-groove weld. The nozzles near the edge of the dome enter at a steep angle. Their welds are uneven, deeper on one side than the other.\u003c/p>\u003cp>As the weld cools it pulls the tube oval and leaves high tensile stress in it. Older heads used Alloy 600 with Alloy 82 and 182 weld metal. In hot primary water, those materials can crack with no extra load at all. The mechanism is primary water stress corrosion cracking. Temperature, stress, material heat and time all matter, which is why requirements tie inspection effort to head temperature and operating history. Replacement heads generally use Alloy 690 and its weld metals, which resist this cracking far better.\u003c/p>\u003cul>\u003cli>\u003cstrong>Axial cracks in the tube.\u003c/strong> The commonest form near the weld. They can leak but are less likely to separate the nozzle.\u003c/li>\u003cli>\u003cstrong>Circumferential cracks above the weld.\u003c/strong> More serious. If one grew far enough, the nozzle could be ejected by pressure.\u003c/li>\u003cli>\u003cstrong>Cracks in the J-groove weld.\u003c/strong> They may run through weld metal and open a leak path without entering the tube.\u003c/li>\u003cli>\u003cstrong>Leakage into the annulus.\u003c/strong> Water flashes in the narrow gap, leaves boric acid, and may begin to corrode low-alloy steel.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "The rule: from an order to Code Case N-729",
      "html": "\u003cp>The NRC first controlled these exams by order, after degradation of vessel heads became a concern. According to its own page on the subject, a 2008 rule added paragraph (g)(6)(ii)(D) to 10 CFR 50.55a. That required Code Case N-729-1 to be in use by the end of 2008. A 2017 rule moved plants to revision N-729-4, starting with the first refuelling outage after 17 August 2017. A rule published on 4 May 2020 brought in revision N-729-6, with conditions. That is the revision discussed in the NRC's 2024 notice. A further proposed rule appeared in February 2026, so check whether the text has moved again.\u003c/p>\u003ctable>\u003ccaption>Reading order for the requirement\u003c/caption>\u003cthead>\u003ctr>\u003cth>Document\u003c/th>\u003cth>What to take from it\u003c/th>\u003cth>Common mistake\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Current 10 CFR 50.55a, paragraph (g)(6)(ii)(D)\u003c/td>\u003ctd>Which revision is mandatory and which conditions apply\u003c/td>\u003ctd>Using the code case without the conditions\u003c/td>\u003c/tr>\u003ctr>\u003ctd>The code case, Table 1\u003c/td>\u003ctd>Item, method, extent and frequency for your head material\u003c/td>\u003ctd>Reading the Alloy 600 line for an Alloy 690 head\u003c/td>\u003c/tr>\u003ctr>\u003ctd>The code case figures\u003c/td>\u003ctd>The exam volume or surface for each nozzle angle\u003c/td>\u003ctd>Applying a centre nozzle sketch to an outer one\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plant relief requests\u003c/td>\u003ctd>Approved departures and their expiry\u003c/td>\u003ctd>Carrying an expired relief into a new interval\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Last outage report\u003c/td>\u003ctd>Known indications, limited nozzles, repairs\u003c/td>\u003ctd>Assuming every nozzle was fully examined\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>NRC conditions have dealt with frequency, coverage, ultrasonic qualification and reinspection intervals. This article gives no frequency table, because the answer depends on material, head temperature, earlier cracking and the revision in force. Work it out from the documents above and have a second person check it.\u003c/p>"
    },
    {
      "heading": "What \"PDI qualified\" does and does not mean here",
      "html": "\u003cp>People often say a head exam is \"PDI qualified\". The phrase needs care. The Performance Demonstration Initiative is the industry program through which United States plants carry out ASME Section XI, Appendix VIII. That appendix is divided into supplements, each for a type of component. Demonstration on piping welds says nothing about a J-groove nozzle.\u003c/p>\u003cp>For head penetrations the code case brought its own demonstration rules, shaped by NRC conditions. A dedicated Appendix VIII route came later. The NRC notice of 30 August 2024 allows licensees to use Supplement 15 of Appendix VIII, from the 2021 Edition, for the volumetric exams that Table 1 of N-729-6 requires. The notice describes that use as optional and says the agency expects to make it a requirement later. It also says the supplement becomes a requirement once a plant adopts the 2021 Edition as its code of record. So two plants may hold different and equally valid evidence today.\u003c/p>\u003cp>Ask the vendor for the evidence in plain form:\u003c/p>\u003col>\u003cli>Which rule was the demonstration made to, and in which revision?\u003c/li>\u003cli>What nozzle diameters, wall thicknesses and materials did it include?\u003c/li>\u003cli>Were the flaws in the tube only, or also in the weld?\u003c/li>\u003cli>Was it for detection, length sizing, depth sizing, or all three?\u003c/li>\u003cli>Which equipment, software version and probe were used, and are these the same ones on the truck?\u003c/li>\u003cli>Does each named analyst hold a current personal qualification?\u003c/li>\u003c/ol>\u003cp>A certificate with one of these left blank is a question, not an answer. Section 50.55a also requires Appendix VIII personnel to have eight hours of hands-on practice each year on specimens containing cracks. Plants on later code editions may use the Appendix VII practice rules instead. Ask for that record too.\u003c/p>"
    },
    {
      "heading": "How the ultrasonic exam works from below",
      "html": "\u003cp>Most nozzles are examined from the inside surface with a rotating probe or a thin blade probe that slides into the gap between the nozzle and a thermal sleeve. Time-of-flight diffraction is common. One transducer sends, another receives, and the crack tips scatter weak signals between the surface wave and the back wall echo. Pairs are set for axial and for circumferential cracks.\u003c/p>\u003cp>Eddy current coils on the same head cover the inside surface and help separate a shallow scratch from a crack. The wetted surface of the J-groove weld is a separate job, usually by eddy current or liquid penetrant, because sound sent from the tube does not examine the whole weld.\u003c/p>\u003ctable>\u003ccaption>What each technique contributes\u003c/caption>\u003cthead>\u003ctr>\u003cth>Technique\u003c/th>\u003cth>Strength\u003c/th>\u003cth>Blind spot\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Time-of-flight diffraction from inside the tube\u003c/td>\u003ctd>Depth and length of tube cracks\u003c/td>\u003ctd>Shallow flaws hidden by the surface wave; weld interior\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Zero-degree ultrasound\u003c/td>\u003ctd>Shows the weld outline and may show a leak path in the fit\u003c/td>\u003ctd>Tells little about cracks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Eddy current inside the tube\u003c/td>\u003ctd>Surface cracks, fine detail\u003c/td>\u003ctd>No depth beyond the near surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Eddy current on the weld\u003c/td>\u003ctd>Fast surface map of the J-groove\u003c/td>\u003ctd>Rough or ground surface causes noise\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Liquid penetrant on the weld\u003c/td>\u003ctd>Clear picture of open cracks\u003c/td>\u003ctd>Dose, surface preparation, false marks from weld ripple\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Weld interface echoes are the main source of argument. The shape of the J-groove changes around an outer nozzle, so the pattern moves. An analyst needs the weld map from the zero-degree data beside the crack channels, along with the previous outage data for the same nozzle.\u003c/p>"
    },
    {
      "heading": "Counting coverage nozzle by nozzle",
      "html": "\u003cp>Never accept a single percentage for the whole head. A figure of 98 per cent could mean every nozzle was nearly complete, or that one was not examined. Ask for a table with one line for each penetration, including the vent line. This one is illustrative.\u003c/p>\u003ctable>\u003ccaption>Example: coverage status for a head with 61 rod drive nozzles and one vent line\u003c/caption>\u003cthead>\u003ctr>\u003cth>Status\u003c/th>\u003cth>Number\u003c/th>\u003cth>Action before the head goes back\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Required volume fully examined\u003c/td>\u003ctd>57\u003c/td>\u003ctd>None; review complete\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Limited at the lower end by a threaded guide funnel\u003c/td>\u003ctd>3\u003c/td>\u003ctd>Calculate the missed length, compare with stress analysis or relief\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Data rejected for lost coupling\u003c/td>\u003ctd>1\u003c/td>\u003ctd>Rescan\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vent line examined by a separate tool\u003c/td>\u003ctd>1\u003c/td>\u003ctd>Confirm its own procedure and result\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cstrong>Total\u003c/strong>\u003c/td>\u003ctd>\u003cstrong>62\u003c/strong>\u003c/td>\u003ctd>Matches the drawing count\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The sum is simple and catches real mistakes: 57 + 3 + 1 + 1 = 62. If the drawing shows 63 penetrations, someone has forgotten an instrument nozzle. For the limited ones the engineer needs the missed length in millimetres, measured from the weld toe. \"Partial\" is not a dimension.\u003c/p>\u003cp>Coverage below the weld matters because high stress extends some distance down the tube. The required zone is defined in the code case by distance or by stress, and a short nozzle may simply end before that distance.\u003c/p>"
    },
    {
      "heading": "Doing the visual exam properly",
      "html": "\u003cp>Boric acid is white and can look like dust. Fresh leakage at a nozzle tends to form a deposit that seems to grow out of the gap, sometimes with a rusty tint. A run of stain from above usually points to a flange or vent. The rule of thumb is to trace it to its source, then clean and look again.\u003c/p>\u003cul>\u003cli>View the full circle at each nozzle. A camera on a crawler often sees the downhill side and loses the uphill side.\u003c/li>\u003cli>Prove resolution and lighting with a test card at working distance.\u003c/li>\u003cli>Number the images by nozzle and direction, and keep a mark or landmark in the frame.\u003c/li>\u003cli>Record nozzles that could not be seen all round, with the reason.\u003c/li>\u003cli>Take a sample of any deposit for analysis before it is cleaned away.\u003c/li>\u003c/ul>\u003cp>A clean video from this outage becomes the baseline for the next. Old deposits left in place make the following exam almost worthless, since nobody can tell what is new.\u003c/p>"
    },
    {
      "heading": "If a crack or a leak is found",
      "html": "\u003cp>Stop the sequence and protect the evidence. Keep the raw data, repeat the scan with the same and a different probe, and check the opposite side of the weld. Then widen the work: neighbouring nozzles, the visual result above, and the weld surface.\u003c/p>\u003cp>The plant's engineer decides on repair and on evaluation. Known repairs include removing the lower part of the nozzle and moving the pressure boundary weld up into the bore. Others embed the flaw under a resistant weld layer. Each changes the geometry, so future exams need a new technique and possibly new qualification evidence. Budget for that when the repair is chosen. A confirmed crack can also shorten the interval to the next exam and alter which line of the table applies.\u003c/p>\u003cp>Any sign of missing head metal is a different order of problem. It needs the head surface exposed and measured, and early contact with the regulator by the licensee.\u003c/p>"
    },
    {
      "heading": "What the technique cannot promise, and when to call for help",
      "html": "\u003cp>Ultrasound from the tube gives strong evidence on the tube and weak evidence on the weld interior. Shallow surface flaws may be lost in the entry signal. A demonstration on mock-ups shows that a technique can find the flaws in those mock-ups, within the ranges tested. It is not proof about a crack of a kind that was never included.\u003c/p>\u003cp>Get a specialist view when a nozzle has been repaired, when the analyst teams disagree, when a new material appears, or when coverage falls short at the most highly stressed outer nozzles. For how demonstrations and sizing tests are judged, continue with the \u003ca href=\"/techniques/phased-array-qualification-for-nuclear-applications\">phased array and Appendix VIII article\u003c/a>. Tube exams on the other side of the primary circuit are covered in the \u003ca href=\"/techniques/steam-generator-tube-inspection-eddy-current-strategies\">steam generator article\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How often is a reactor vessel upper head examined?",
      "a": "It depends on the nozzle material, head temperature, operating time, earlier findings and the Code Case N-729 revision required by 10 CFR 50.55a. Work it out from the current rule and the code case table for your own head."
    },
    {
      "q": "Is an Alloy 690 head exempt from inspection?",
      "a": "No. It resists primary water cracking far better than Alloy 600, so the exam schedule differs, but the code case still contains requirements for it."
    },
    {
      "q": "What is a J-groove weld?",
      "a": "It is the partial-penetration weld that joins the nozzle to the inside of the vessel head. It seals the pressure boundary and leaves high residual stress in the nozzle next to it."
    },
    {
      "q": "Does Appendix VIII apply to head penetrations?",
      "a": "Supplement 15 of Appendix VIII addresses them. An NRC notice in August 2024 made its use an option for volumetric exams under N-729-6 and signalled that it may become mandatory. Check the present text of the rule."
    },
    {
      "q": "Can a visual exam alone show the nozzles are sound?",
      "a": "No. It can show there is no sign of leakage. A crack that has not yet leaked leaves nothing to see on the outer surface."
    },
    {
      "q": "What is a leak path assessment?",
      "a": "It uses ultrasonic data from the fit between nozzle and head to look for changes left by leaking water. It supports the crack exam and helps judge whether a weld has leaked."
    }
  ],
  "related": [
    "/techniques/phased-array-qualification-for-nuclear-applications",
    "/techniques/asme-section-xi-isi-program-essentials",
    "/techniques/steam-generator-tube-inspection-eddy-current-strategies"
  ],
  "references": [
    {
      "label": "NRC: regulations on reactor vessel upper head inspection",
      "url": "https://www.nrc.gov/reactors/operating/ops-experience/vessel-head-degradation/nrc-regulations-upper-head-inspection"
    },
    {
      "label": "Federal Register, 30 August 2024: ASME Code editions and 10 CFR 50.55a",
      "url": "https://www.govinfo.gov/content/pkg/FR-2024-08-30/html/2024-19235.htm"
    },
    {
      "label": "Federal Register, 4 May 2020: amendments to 10 CFR 50.55a",
      "url": "https://www.govinfo.gov/content/pkg/FR-2020-05-04/html/2020-08855.htm"
    },
    {
      "label": "10 CFR 50.55a, Codes and standards (Cornell LII copy)",
      "url": "https://www.law.cornell.edu/cfr/text/10/50.55a"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://nuclear-ndt-resource.vercel.app/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://nuclear-ndt-resource.vercel.app/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
