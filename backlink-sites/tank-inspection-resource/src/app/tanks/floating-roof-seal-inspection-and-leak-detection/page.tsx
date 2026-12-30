// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "tank-inspection-resource",
  "path": "/tanks/floating-roof-seal-inspection-and-leak-detection",
  "title": "Floating Roof Seal Inspection: Gaps, LEL and Records",
  "description": "How to inspect internal and external floating roof seals: gap measurement, the area-per-diameter sum, LEL readings, repair clocks and what to record.",
  "h1": "Floating roof seal inspection: gap surveys, vapour readings and leak clues",
  "summary": "On an external floating roof, inspect the seals by measuring every gap between seal and shell, adding the gap areas and dividing by tank diameter. On an internal floating roof, look through the hatches and, where the newer federal rule applies, measure vapour above the roof. Seal checks and roof-deck leak checks are different jobs, so plan and record them separately.",
  "offer": "reporting",
  "handoff": "Consider outside help when several tanks fall due together, when people must work on the roof, or when gap sheets, photographs and repair dates sit in separate files and have to become one report.",
  "sections": [
    {
      "heading": "Which inspection does your roof need?",
      "html": "\u003cp>For a terminal environmental or reliability engineer, the first fact to settle is the roof type. An external floating roof (EFR) is open to the sky, so an examiner can reach the seal and measure it. An internal floating roof (IFR) sits below a fixed roof. The routine check there is visual, from the hatches, with a closer look when the tank is empty.\u003c/p>\u003cp>The second fact is the governing rule. In the United States, 40 CFR Part 60 Subpart Kb covers many volatile liquid tanks. Subpart Kc, published in October 2024, applies to newer ones, with 4 October 2023 as the dividing date for construction, reconstruction or modification. State rules, permits and other federal subparts may differ or be stricter. One example is 40 CFR 63.1063 in Subpart WW, which uses similar seal gap limits but has its own inspection and repair terms. The permit is the document to read first.\u003c/p>\u003ctable>\u003ccaption>Two US rules compared: main seal checks\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Subpart Kb\u003c/th>\u003cth>Subpart Kc\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>IFR, in service\u003c/td>\u003ctd>Visual at least every 12 months for the common seal arrangements\u003c/td>\u003ctd>Visual plus vapour reading at least every 12 calendar months\u003c/td>\u003c/tr>\u003ctr>\u003ctd>IFR, emptied and degassed\u003c/td>\u003ctd>Whenever emptied, at most 10 years apart, or 5 years on the double-seal option\u003c/td>\u003ctd>Whenever emptied, at most 120 months apart\u003c/td>\u003c/tr>\u003ctr>\u003ctd>EFR primary seal gaps\u003c/td>\u003ctd>Around first fill, then at least every 5 years\u003c/td>\u003ctd>At least every 60 months\u003c/td>\u003c/tr>\u003ctr>\u003ctd>EFR secondary seal gaps\u003c/td>\u003ctd>Around first fill, then at least once a year\u003c/td>\u003ctd>At least every 12 months\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Notice before a gap survey\u003c/td>\u003ctd>30 days\u003c/td>\u003ctd>30 days\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "How the seals are built and where they give way",
      "html": "\u003cp>The rim space is the ring between the roof edge and the shell. A \u003cstrong>primary seal\u003c/strong> closes it. Common forms are the mechanical shoe, a metal band held on the shell by hangers with a fabric across the gap, and the resilient seal, a foam or liquid-filled tube in an envelope. A \u003cstrong>secondary seal\u003c/strong>, usually a wiper mounted on the rim above, covers the primary.\u003c/p>\u003cp>Seals fail through movement. The shell is never a perfect circle, and it changes shape with settlement and liquid head. The roof drifts and may rotate. A seal set up for a narrow rim space opens where the space widens.\u003c/p>\u003cul>\u003cli>\u003cstrong>Shoe seals:\u003c/strong> bent or broken hangers, a shoe hanging off the wall, corroded shoe plates, torn vapour fabric behind the shoe.\u003c/li>\u003cli>\u003cstrong>Tube seals:\u003c/strong> foam soaked with product, a split envelope, flattening, or a tube pulled down into the rim space.\u003c/li>\u003cli>\u003cstrong>Wiper seals:\u003c/strong> tips turned under, hard or cracked edges, missing bolts, open joints between lengths.\u003c/li>\u003cli>\u003cstrong>All types:\u003c/strong> wax or rust ridges on the shell, weld spatter, and damage next to ladders and anti-rotation devices.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Setting up an external roof gap survey",
      "html": "\u003cp>Measure with the roof floating off its legs. Under Subpart Kb the test uses a probe of 0.32 cm (1/8 inch) diameter. Where it passes freely between seal and shell, without forcing or binding, there is a gap. The length of that gap along the circumference is recorded, and probes of several widths establish its width along that length.\u003c/p>\u003cp>The roof itself is a hazardous place. A roof well below the rim can be treated as a confined space, vapours may collect in the well, and a wet deck is slippery. Agree the entry permit, gas testing, rescue plan and roof level with operations before booking the crew.\u003c/p>\u003col>\u003cli>Mark the clock positions from the ladder or gauge pole and photograph each marker.\u003c/li>\u003cli>Walk the full secondary seal and record every gap start and finish by position.\u003c/li>\u003cli>Record widths often enough to describe the shape of each opening, not just its widest point.\u003c/li>\u003cli>Pull back the secondary seal in sections to reach the primary, then repeat.\u003c/li>\u003cli>Note tears, holes and loose fixings, even where no gap exists.\u003c/li>\u003cli>Record roof height and product, since the same roof can give different gaps at another level.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "Worked gap calculation for a 40 m tank",
      "html": "\u003cp>Kb sets two tests for each seal. For the primary, total gap area must not exceed 212 cm² per metre of tank diameter, and no gap may be wider than 3.81 cm. For the secondary the limits are 21.2 cm² per metre and 1.27 cm. The same seal must also have no holes or tears. Example, with illustrative figures.\u003c/p>\u003ctable>\u003ccaption>Example: gap areas on a 40 m diameter roof (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Seal and position\u003c/th>\u003cth>Length, cm\u003c/th>\u003cth>Average width, cm\u003c/th>\u003cth>Widest, cm\u003c/th>\u003cth>Area, cm²\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Primary, 1 to 2 o'clock\u003c/td>\u003ctd>300\u003c/td>\u003ctd>1.2\u003c/td>\u003ctd>1.8\u003c/td>\u003ctd>360\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Primary, 5 o'clock\u003c/td>\u003ctd>220\u003c/td>\u003ctd>2.0\u003c/td>\u003ctd>2.6\u003c/td>\u003ctd>440\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Primary, 9 o'clock\u003c/td>\u003ctd>90\u003c/td>\u003ctd>3.0\u003c/td>\u003ctd>3.4\u003c/td>\u003ctd>270\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Secondary, 2 o'clock\u003c/td>\u003ctd>180\u003c/td>\u003ctd>0.6\u003c/td>\u003ctd>0.9\u003c/td>\u003ctd>108\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Secondary, 5 o'clock\u003c/td>\u003ctd>240\u003c/td>\u003ctd>0.8\u003c/td>\u003ctd>1.1\u003c/td>\u003ctd>192\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Secondary, 10 o'clock\u003c/td>\u003ctd>150\u003c/td>\u003ctd>1.2\u003c/td>\u003ctd>1.4\u003c/td>\u003ctd>180\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Primary total: 360 + 440 + 270 = 1,070 cm². Divide by 40 m and the answer is 26.75 cm² per metre, far below 212. The widest primary opening is 3.4 cm, inside 3.81 cm. The primary meets both tests.\u003c/p>\u003cp>Secondary total: 108 + 192 + 180 = 480 cm², which gives 12.0 cm² per metre against 21.2. The area passes, yet the opening at 10 o'clock reaches 1.4 cm and the width limit is 1.27 cm. That secondary seal does not meet the rule. A report showing only the area ratio would have hidden it.\u003c/p>"
    },
    {
      "heading": "Internal floating roofs: what a hatch look can tell you",
      "html": "\u003cp>From an open hatch, use a safe lamp or a camera and work round the roof in sectors. Look for liquid on the deck, a tilted or submerged area, detached seal, holes in the fabric and open covers on wells and legs. Say how much of the rim you could see. If the light reached only two thirds of it, write two thirds.\u003c/p>\u003cp>Subpart Kc adds a measurement. The vapour concentration is read as a percentage of the lower explosive limit (LEL), no more than 3 feet above the internal roof. The reading lasts at least 20 minutes, with values logged every 15 seconds and averaged over rolling five-minute periods. A result above 25 percent of the LEL counts as a failed inspection.\u003c/p>\u003cp>Weather and operations affect the number. Wind through the vents, recent filling and calibration gas all matter, so record them. A high reading says vapour is escaping somewhere. It does not say whether the source is the rim seal, a gauge-pole well, a leg sleeve or liquid on the deck.\u003c/p>"
    },
    {
      "heading": "Leak detection: separate the four possible sources",
      "html": "\u003cp>People often write \"roof leak\" for four faults that need different tests.\u003c/p>\u003ctable>\u003ccaption>Matching the symptom to the check\u003c/caption>\u003cthead>\u003ctr>\u003cth>Symptom\u003c/th>\u003cth>Likely source\u003c/th>\u003cth>Check that settles it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Smell or high vapour reading, dry deck\u003c/td>\u003ctd>Seal or deck fitting\u003c/td>\u003ctd>Seal survey, then optical gas imaging or portable analyser at each fitting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Product on the deck near a seam\u003c/td>\u003ctd>Cracked or pinholed deck weld\u003c/td>\u003ctd>Vacuum box or tracer test with the roof out of service\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Product inside a pontoon compartment\u003c/td>\u003ctd>Pontoon bottom or bulkhead\u003c/td>\u003ctd>Compartment opening, gas test and leak test\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water rising in the product\u003c/td>\u003ctd>Roof drain hose or joint\u003c/td>\u003ctd>Drain line pressure test\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Oil at the drain outlet outside\u003c/td>\u003ctd>Same drain line, leaking inward\u003c/td>\u003ctd>Close the drain valve and test the line\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A deck weld test belongs on another work order; the pontoon and vacuum box guide listed below describes it. An optical gas camera is useful for finding a source quickly. It is not a substitute for the gap measurement that a rule asks for.\u003c/p>"
    },
    {
      "heading": "Hazards and conditions that spoil the survey",
      "html": "\u003cp>The tank should be quiet. Filling or emptying moves the roof while measurements are being taken, and liquid turbulence raises vapour. Agree a still period and record the roof level at the start and finish.\u003c/p>\u003cp>Static electricity deserves thought because the crew may be standing beside an open rim space. Use tools and lamps rated for the area, look at the shunts or bonding cables between roof and shell, and keep away during thunderstorms. A broken shunt is a finding for the report as well as a hazard for the visit.\u003c/p>\u003cp>Do not force a seal back with a pry bar to reach the primary. Old fabric tears easily, and the inspection then creates the defect. If a section cannot be lifted safely, mark it as not measured and give the reason. Snow, standing rainwater and thick wax can hide openings in the same way.\u003c/p>\u003cp>Access also decides how honest the result is. A survey done from the ladder landing covers the part of the rim beside the ladder. Say so plainly, then arrange the rest.\u003c/p>"
    },
    {
      "heading": "Repair clock and what counts as finished",
      "html": "\u003cp>Both federal rules start a clock when a defect is found with product in the tank. Repair the item, or empty the tank, within 45 days. One extension of up to 30 days is possible under the conditions in the rule. Those conditions include showing that alternative storage is not available and stating a schedule, so start gathering that evidence in the first week.\u003c/p>\u003cp>Temporary fixes deserve suspicion. A wiper re-bent by hand may touch the shell today and lift again after one fill cycle. After a repair, measure the same stretch again, plus a few metres on each side, at the roof height of the first survey. If the gap came from an out-of-round shell, new seal material will not cure it. Ask for a roundness and rim-space survey.\u003c/p>\u003cp>Before refilling an emptied tank, both rules require the roof, seals and fittings to be inspected and any faults repaired. They also call for advance notice, 30 days when the work is planned. Put that date on the turnaround plan and not in someone's memory.\u003c/p>"
    },
    {
      "heading": "A seal record that survives an audit",
      "html": "\u003cul>\u003cli>Tank number, diameter, product, roof type, seal types and the rule or permit condition used.\u003c/li>\u003cli>Date, roof height, weather, last fill and instrument or probe identity.\u003c/li>\u003cli>Raw gap table with positions, lengths and widths, followed by the calculation.\u003c/li>\u003cli>Photographs keyed to the same positions, including one of a sound section.\u003c/li>\u003cli>Sectors not seen or not reached, and the reason.\u003c/li>\u003cli>Each defect with date found, due date, repair date and repeat measurement.\u003c/li>\u003cli>Copies of notices sent, with dates.\u003c/li>\u003c/ul>\u003cp>Keep the survey sheets for earlier years beside the new one. A gap that has grown at the same position three years running points to the shell or the guide pole. Random new gaps point to ageing seal material. Reporting software can sort and plot this history, but a competent person still judges the seal against the rule.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How often should floating roof seals be inspected?",
      "a": "Under the US rules described here, secondary seals on external roofs are measured yearly and primary seals every five years. Internal roofs get a check about every twelve months. Your permit or state rule can shorten these periods."
    },
    {
      "q": "Can seal gaps be measured with the tank in service?",
      "a": "Yes for an external roof, provided it is floating off its legs and access is safe. Internal roof seals are normally viewed from the hatches and examined closely when the tank is empty and gas-free."
    },
    {
      "q": "What is the difference between primary and secondary seal limits?",
      "a": "The secondary seal limit is ten times tighter by area in Subpart Kb, 21.2 against 212 square centimetres per metre of diameter. The permitted single gap width is also smaller."
    },
    {
      "q": "Does a passed gap survey mean emissions are low?",
      "a": "Not by itself. Vapour also escapes at gauge poles, guide poles, leg sleeves, vents and drains. Inspect fittings and covers in the same visit."
    },
    {
      "q": "Is vapour above an internal roof always a seal problem?",
      "a": "No. Liquid on the deck, an open well cover or recent filling can raise the reading. Use the result as a trigger to look for the source."
    },
    {
      "q": "Do these rules apply outside the United States?",
      "a": "No. Other countries set their own requirements. The measuring method is still useful, but take limits and frequencies from the local permit or regulation."
    }
  ],
  "related": [
    "/tanks/soil-side-corrosion-on-tank-floors-and-detection",
    "/blog/tank-programme-evidence-chain-what-auditors-read"
  ],
  "references": [
    {
      "label": "40 CFR 60.113b, Subpart Kb testing and procedures (Cornell LII)",
      "url": "https://www.law.cornell.edu/cfr/text/40/60.113b"
    },
    {
      "label": "40 CFR 60.113c, Subpart Kc testing and procedures (Cornell LII)",
      "url": "https://www.law.cornell.edu/cfr/text/40/60.113c"
    },
    {
      "label": "Federal Register, 15 October 2024: review of standards for volatile organic liquid storage vessels",
      "url": "https://www.federalregister.gov/documents/2024/10/15/2024-22823/new-source-performance-standards-review-for-volatile-organic-liquid-storage-vessels-including"
    },
    {
      "label": "eCFR 40 CFR 63.1063, floating roof requirements",
      "url": "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-63/subpart-WW/section-63.1063"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://tank-inspection-resource.vercel.app/tanks/floating-roof-seal-inspection-and-leak-detection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://tank-inspection-resource.vercel.app/tanks/floating-roof-seal-inspection-and-leak-detection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
