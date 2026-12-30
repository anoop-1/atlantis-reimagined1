// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "petrochemical-ndt-hub",
  "path": "/processes/sulfidation-corrosion-crude-units-monitoring-program",
  "title": "Sulfidation Corrosion Monitoring in Crude Unit Piping",
  "description": "Build a sulfidation corrosion program for crude unit piping: map hot circuits, find low-silicon carbon steel, measure every component and set the next check.",
  "h1": "Sulfidation corrosion in crude units: a monitoring program for hot piping",
  "summary": "Hot sulphur compounds thin steel evenly within one piece of pipe but at very different speeds from piece to piece. A sulfidation program must therefore identify the material of each component, not only measure a few points per circuit. Find low-silicon carbon steel and stray carbon steel in alloy lines, give each weak component its own measuring location, then plan its replacement.",
  "offer": "inspection",
  "handoff": "Extra hands are usually needed for one job: measuring and identifying every component of the hot circuits in a single outage. Hand over marked isometrics, the material records you trust and the temperature of each circuit.",
  "sections": [
    {
      "heading": "The failure this program has to prevent",
      "html": "\u003cp>In August 2012 a sidecut line in the crude unit at Chevron's Richmond refinery ruptured. The line had thickness locations. In the preceding year twelve more had been added on straight pipe. None of them sat on the 52-inch-long piece that failed. An adjacent elbow, which was monitored, had thinned far less.\u003c/p>\n\u003cp>The CSB traced the difference to silicon. The failed piece held 0.01 percent by weight. The elbow just upstream held 0.16 percent. Both were carbon steel, both saw the same fluid, and both looked alike under insulation. A 2002 radiographic check had shown that the piece had already lost about a third of its wall, but the reading never entered the monitoring database.\u003c/p>\n\u003cp>This page is for the corrosion or inspection engineer who must make sure the next crude unit does not repeat that. The program has three parts: know the temperature, know the metal, and know the wall of each component.\u003c/p>"
    },
    {
      "heading": "How hot sulphur removes metal",
      "html": "\u003cp>Sulfidation, also called sulfidic corrosion, is a reaction between iron and sulphur compounds in hot oil. It forms an iron sulphide scale. The scale slows the attack if it stays in place. Published guidance puts the start at metal temperatures above about 500 °F (260 °C). The CSB report describes the damaging range as roughly 450 to 1,000 °F.\u003c/p>\n\u003cp>Three things set the speed. Temperature is the strongest. Sulphur matters by type as well as by amount, since only some compounds are reactive, so total sulphur in the crude is a rough guide. Chromium in the steel slows attack sharply. In the CSB calculation at 630 °F, carbon steel corroded about nine times faster than 9 percent chromium steel.\u003c/p>\n\u003cp>The thinning tends to be broad and smooth. There is no pit to see and no leak to warn anyone. A large area can approach its limit together, which is why the end can be a rupture rather than a drip.\u003c/p>"
    },
    {
      "heading": "Silicon: the number missing from the pipe register",
      "html": "\u003cp>Carbon steel with less than 0.10 percent silicon can corrode up to sixteen times faster than carbon steel with more. Older pipe is the concern. ASTM A53 Grade B and API 5L set no minimum silicon, while ASTM A106 asked for at least 0.10 percent. From the mid-1980s many makers produced pipe that met all three specifications together, so later purchases are more likely to be adequate. Likely is not the same as proven.\u003c/p>\n\u003cp>Fittings generally carry more silicon than straight pipe of the same age. That turns ordinary practice upside down. Programs put measuring locations on elbows because turbulence wears them first. In a sulfidation circuit the elbow may be the strongest item, and a short pup piece between two welds may be the weakest.\u003c/p>\n\u003cp>API RP 939-C is the guideline written for this mechanism. Its second edition dates from January 2019. As summarised in CSB follow-up documents, it calls for at least 0.10 percent silicon in new carbon steel components in this service, treats known low-silicon components as permanent monitoring locations under the API 570 program, and encourages more resistant materials.\u003c/p>"
    },
    {
      "heading": "Drawing the circuits that matter",
      "html": "\u003cp>Start from the process flow diagram and mark every line and vessel whose metal can exceed the threshold, including during start-up and bypass operation. Then split by temperature, flow and material. The table shows where that usually leads in a crude and vacuum unit.\u003c/p>\u003ctable>\u003ccaption>Typical hot areas and what to question in each\u003c/caption>\u003cthead>\u003ctr>\u003cth>Area\u003c/th>\u003cth>Usual concern\u003c/th>\u003cth>Question to answer first\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Atmospheric gas oil and heavier sidecuts\u003c/td>\u003ctd>Carbon steel running near or above the threshold\u003c/td>\u003ctd>Has the draw temperature risen since the pipe was chosen?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Atmospheric column bottoms\u003c/td>\u003ctd>Hot, high flow, heavy oil\u003c/td>\u003ctd>Is every spool and drain the specified alloy?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fired heater tubes and transfer line\u003c/td>\u003ctd>Highest metal temperature, two-phase flow\u003c/td>\u003ctd>What do skin thermocouples show, not just outlet temperature?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vacuum gas oil circuits\u003c/td>\u003ctd>Sulphur and organic acids together\u003c/td>\u003ctd>Is naphthenic acid also active here?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Preheat exchangers, hot end\u003c/td>\u003ctd>Mixed alloys at channel, shell and nozzles\u003c/td>\u003ctd>Do bypasses run hotter than the normal route?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Drains, vents, bridles and instrument taps\u003c/td>\u003ctd>Small bore carbon steel on alloy lines\u003c/td>\u003ctd>Were they checked for alloy when last replaced?\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Naphthenic acid corrosion overlaps this temperature range and looks different. It often leaves sharp-edged grooves or bare metal where flow is fast, and it can attack steels that resist sulphur. Molybdenum-bearing stainless steel is the usual answer there. If crude acidity has risen, treat it as a separate damage question with its own locations.\u003c/p>"
    },
    {
      "heading": "Finding the odd component",
      "html": "\u003cp>There are two ways to find low-silicon pieces, and the CSB report compares them.\u003c/p>\n\u003ch3>Chemical analysis of each component\u003c/h3>\n\u003cp>Filings or shavings go to a laboratory, or a field instrument able to read silicon is used. This is the more dependable route. Many handheld X-ray fluorescence units used for alloy checks read chromium well and silicon poorly. Ask for proof on a known low-silicon sample. Optical emission instruments can usually read it but leave a small burn that needs dressing.\u003c/p>\n\u003ch3>One-time thickness survey of each component\u003c/h3>\n\u003cp>Measure every piece between welds, once. A weak piece shows up because it is thinner than its neighbours. This only works after enough years of hot service for the difference to grow. On a young line it can give false comfort.\u003c/p>\n\u003cp>Both routes need the welds located, which means removing insulation. Finding welds through insulation is less certain. A practical plan strips the line in an outage, marks each weld, then does both checks in one visit. Chromium verification of alloy circuits belongs in the same visit, because one carbon steel spool in a 5 or 9 percent chromium line is the same trap in another form.\u003c/p>"
    },
    {
      "heading": "Worked example: averages hide the short spool",
      "html": "\u003cp>Six components of an 8-inch line were measured after fifteen years. Nominal wall was 8.18 mm (0.322 in.) and the owner's required minimum is taken as 3.0 mm. Apart from the nominal wall, every figure is invented for illustration.\u003c/p>\u003ctable>\u003ccaption>Example: component survey of one circuit\u003c/caption>\u003cthead>\u003ctr>\u003cth>Component\u003c/th>\u003cth>Measured, mm\u003c/th>\u003cth>Loss, mm\u003c/th>\u003cth>Rate, mm per year\u003c/th>\u003cth>Years to 3.0 mm\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Elbow 1\u003c/td>\u003ctd>7.60\u003c/td>\u003ctd>0.58\u003c/td>\u003ctd>0.039\u003c/td>\u003ctd>119\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipe 1\u003c/td>\u003ctd>7.45\u003c/td>\u003ctd>0.73\u003c/td>\u003ctd>0.049\u003c/td>\u003ctd>91\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Elbow 2\u003c/td>\u003ctd>7.70\u003c/td>\u003ctd>0.48\u003c/td>\u003ctd>0.032\u003c/td>\u003ctd>147\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Short spool\u003c/td>\u003ctd>4.30\u003c/td>\u003ctd>3.88\u003c/td>\u003ctd>0.259\u003c/td>\u003ctd>5.0\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipe 2\u003c/td>\u003ctd>7.35\u003c/td>\u003ctd>0.83\u003c/td>\u003ctd>0.055\u003c/td>\u003ctd>79\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Elbow 3\u003c/td>\u003ctd>7.65\u003c/td>\u003ctd>0.53\u003c/td>\u003ctd>0.035\u003c/td>\u003ctd>132\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The average rate of all six is 0.078 mm a year. At that rate the thinnest wall would seem to have over sixteen years left. By its own rate the short spool has five. If only the three elbows were monitored, the circuit would look good for more than a century.\u003c/p>\n\u003cp>Two cautions apply. Using nominal wall as the starting point is a guess, since new pipe is allowed to be under nominal; a 12.5 percent mill tolerance on 8.18 mm permits 7.16 mm. Several of the \"losses\" here could be manufacturing variation. The short spool is far outside that range, so its loss is real. Also, a fifteen-year average hides any recent change to hotter or sourer feed.\u003c/p>"
    },
    {
      "heading": "Turning the survey into fixed measuring locations",
      "html": "\u003cp>A condition monitoring location, or CML, is a marked area measured the same way each time. In sulfidation service, assign them by component.\u003c/p>\n\u003cul>\u003cli>Every known or suspected low-silicon piece gets one, and keeps it until the piece is replaced.\u003c/li>\u003cli>Each group of like components gets enough locations to show that the group behaves alike.\u003c/li>\u003cli>The hottest component in the circuit gets one even if its material is good.\u003c/li>\u003cli>Alloy lines keep fewer thickness points but a complete material record for each piece.\u003c/li>\u003c/ul>\n\u003cp>Band the pipe. Take readings at several clock positions and record the lowest and the average. For general thinning the two should be close. If they are not, suspect flow effects, acid attack or a bad reading. Profile radiography by a licensed contractor can show wall and internal scale without stripping insulation on suitable sizes, although radiation controls and pipe contents limit its use.\u003c/p>\n\u003cp>Hot readings need a procedure of their own. Sound travels slower in hot steel, so an uncorrected gauge reads thick, which is the unsafe direction. Use probes, couplant and a velocity correction meant for that temperature. Do not trend hot readings against cold ones without a note of the correction used.\u003c/p>"
    },
    {
      "heading": "What a usable line record contains",
      "html": "\u003ctable>\u003ccaption>Minimum record per component\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Reason\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Component number on the isometric, weld to weld\u003c/td>\u003ctd>Ties the reading to one piece of metal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Material as specified and as verified, with silicon where it applies\u003c/td>\u003ctd>Shows whether the rate can be compared\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Date installed or replaced\u003c/td>\u003ctd>Gives the true exposure time\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metal temperature range, with source\u003c/td>\u003ctd>Explains a change in rate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>All readings, instrument, probe and surface temperature\u003c/td>\u003ctd>Allows an odd value to be checked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Findings from other methods, radiographs included\u003c/td>\u003ctd>Stops a warning being lost outside the database\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Action, owner and due date\u003c/td>\u003ctd>Turns data into a replacement\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The sixth row answers the 2002 reading described above. Any thickness from any source goes to the same place. Software can calculate rates and dates from these fields, but the result is only as good as the installation date, minimum thickness and readings a person typed in.\u003c/p>"
    },
    {
      "heading": "Deciding what to do with a thin or suspect piece",
      "html": "\u003cp>Verify first: repeat the reading, scan the area around it, and check the gauge on a block. Then calculate from the component's own rate. API 570 gives the framework for piping intervals, and the inspector and piping engineer apply it. Any case for running below the normal required thickness is a fitness-for-service matter for the owner's engineer.\u003c/p>\n\u003cp>Replacement is often the sound choice. Monitoring a piece that may corrode sixteen times faster than its neighbours leaves little room for a missed reading. The CSB noted that steels with at least 9 percent chromium resist sulfidation better and remove the piece-to-piece surprise. Replacing like with like, even with better silicon, keeps some of the problem.\u003c/p>\n\u003cp>A leak in this service calls for shutting down and isolating, not for stripping insulation to find the hole while the line is live. Put that rule into the unit's emergency procedure and refer to it from the inspection plan. The \u003ca href=\"/guides/damage-question-to-examination-scope\">scope guide\u003c/a> helps when several circuits compete for the same outage, and the \u003ca href=\"/safety\">safety page\u003c/a> covers access to hot piping.\u003c/p>"
    },
    {
      "heading": "Keeping the program honest between outages",
      "html": "\u003cp>Set limits on temperature and on crude sulphur and acidity, and have operations report any run above them. Review the circuit list whenever the crude slate, heater duty or cut points change. Audit a sample of replaced small-bore parts for alloy. Once a year, list the components with no verified material and the hot lines never surveyed piece by piece. That list, not the number of readings taken, is the real measure of progress.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "At what temperature does sulfidation start?",
      "a": "Published guidance puts it at metal temperatures above about 500 °F (260 °C) for iron-based alloys. The CSB describes a range from about 450 °F. Include lines that only reach these temperatures at end of run or on bypass."
    },
    {
      "q": "Why does silicon matter in carbon steel?",
      "a": "Carbon steel with under 0.10 percent silicon can corrode up to sixteen times faster in hot sulphur service. The pieces look identical, so one weak spool can sit unnoticed between sound fittings."
    },
    {
      "q": "Can a handheld PMI gun find low-silicon steel?",
      "a": "Many handheld units used for alloy checks cannot read silicon well enough. Ask for a demonstration on a known low-silicon sample, or send filings to a laboratory."
    },
    {
      "q": "Are elbows the right place for thickness checks here?",
      "a": "Not on their own. Fittings often hold more silicon than straight pipe and may corrode slowly. Check every component between welds at least once, then fix permanent locations on the weak ones."
    },
    {
      "q": "Which document covers sulfidation programs?",
      "a": "API RP 939-C is the guideline for avoiding sulfidation failures in refineries. API 570 governs in-service piping inspection, and API RP 571 describes the damage. Confirm the editions your site has adopted."
    },
    {
      "q": "Does upgrading to 9 percent chromium end the inspection?",
      "a": "No. It cuts the rate a great deal and removes the silicon problem. Material verification of each piece is still needed, along with some thickness checks and a review if acidity or temperature rises."
    }
  ],
  "related": [
    "/guides/damage-question-to-examination-scope",
    "/safety",
    "/processes/amine-unit-corrosion-monitoring-and-ut-strategies"
  ],
  "references": [
    {
      "label": "US Chemical Safety Board: Chevron Richmond refinery pipe rupture and fire, final report",
      "url": "https://www.csb.gov/assets/1/17/Chevron_Final_Investigation_Report_2015-01-28.pdf?15397"
    },
    {
      "label": "US Chemical Safety Board: status summary for recommendation R26 to API (API RP 939-C)",
      "url": "https://www.csb.gov/assets/recommendation/Status_Change_Summary__API_(Chevron_R26)__C-AAA.pdf"
    },
    {
      "label": "IChemE Safety Centre: Richmond incident summary, 6 August 2012",
      "url": "https://www.icheme.org/media/14089/richmond-incident-summary-06-aug-12.pdf"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://petrochemical-ndt-hub.vercel.app/processes/sulfidation-corrosion-crude-units-monitoring-program" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://petrochemical-ndt-hub.vercel.app/processes/sulfidation-corrosion-crude-units-monitoring-program", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
