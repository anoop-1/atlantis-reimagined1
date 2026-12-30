// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pressure-vessel-ndt",
  "path": "/operation/api-510-internal-vs-external-inspection-decision",
  "title": "API 510 Internal vs External Inspection: How to Decide",
  "description": "When API 510 calls for an internal inspection, when an on-stream inspection can replace it, and how to record the decision, with two worked interval examples.",
  "h1": "Internal, on-stream or external: the API 510 decision",
  "summary": "An external inspection never replaces an internal one. Under API 510 the external visual and the internal inspection are separate duties with separate intervals. What can replace the internal is an on-stream inspection: a planned set of examinations made from outside that gives the same information. It is allowed when entry is physically impossible, or when a list of conditions is met in full.",
  "offer": "inspection",
  "handoff": "Planning help is worth having when the case rests on thickness mapping from outside, or when a risk-based assessment is proposed in place of the condition list. The inspector still approves the interval.",
  "sections": [
    {
      "heading": "Three inspections that are often mixed up",
      "html": "\u003cp>Picture an inspector planning next year’s shutdown with twenty vessels on the list and time to open eight. The question for each one is whether it must be opened, whether it can be examined while running, or whether only the routine walk-round is due. The three terms have different meanings.\u003c/p>\u003ctable>\u003ccaption>What each inspection is for\u003c/caption>\u003cthead>\u003ctr>\u003cth>Inspection\u003c/th>\u003cth>Carried out from\u003c/th>\u003cth>Main question\u003c/th>\u003cth>Vessel state\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>External\u003c/td>\u003ctd>Outside, mostly by eye\u003c/td>\u003ctd>Are the shell, supports, insulation, connections and foundations sound?\u003c/td>\u003ctd>Preferably running\u003c/td>\u003c/tr>\u003ctr>\u003ctd>On-stream\u003c/td>\u003ctd>Outside, using thickness and other examinations\u003c/td>\u003ctd>Is the pressure boundary still thick enough and free of the damage expected from the inside?\u003c/td>\u003ctd>Running, or idle but closed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Internal\u003c/td>\u003ctd>Inside the vessel\u003c/td>\u003ctd>What has the process done to the wall, welds, lining and internals?\u003c/td>\u003ctd>Isolated, cleaned and opened\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The confusion usually starts with “external UT”. A few thickness readings taken during the walk-round do not turn it into an on-stream inspection. That name applies only when the examinations have been planned to stand in for the internal and the inspector has accepted them on that basis.\u003c/p>"
    },
    {
      "heading": "Two clocks run at the same time",
      "html": "\u003cp>The figures here come from the public 2006 edition of API 510. The current document is the 11th edition of October 2022 with later errata. Check your copy before setting a date, because the wording has been revised since.\u003c/p>\u003cul>\u003cli>\u003cstrong>External clock.\u003c/strong> Each above-ground vessel gets a visual external inspection at an interval not longer than the lesser of five years or the required internal or on-stream interval, unless a risk-based inspection assessment supports something else.\u003c/li>\u003cli>\u003cstrong>Internal or on-stream clock.\u003c/strong> The interval may not exceed one half of the remaining life or ten years, whichever is less.\u003c/li>\u003cli>\u003cstrong>Short life rule.\u003c/strong> With less than four years of remaining life, the interval may be the full remaining life, up to a maximum of two years.\u003c/li>\u003cli>\u003cstrong>Idle time.\u003c/strong> For a vessel in non-continuous service that is isolated and protected from corrosion while idle, the count is in years of actual operation. Its external inspection still follows the calendar.\u003c/li>\u003c/ul>\u003cp>Local law or the insurer may be stricter. A state or provincial rule on operating certificates comes before the code interval.\u003c/p>"
    },
    {
      "heading": "The conditions for staying outside",
      "html": "\u003cp>If a person cannot physically get in, on-stream inspection is the only choice and the code accepts it. If entry is possible, every condition below has to be true. One failure sends the vessel back to an internal at the next inspection, unless a risk-based assessment provides another route.\u003c/p>\u003ctable>\u003ccaption>Conditions in the 2006 text, and the evidence that proves each\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Evidence to have in hand\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>General corrosion rate known to be under 0.005 in. (0.125 mm) per year\u003c/td>\u003ctd>Two or more comparable surveys, with rates point by point\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Remaining life over ten years\u003c/td>\u003ctd>Calculation using required thickness, not nominal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Corrosive character of the contents, including trace components, established by at least five years of the same or similar service\u003c/td>\u003ctd>Process history and sample data; signed review of changes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>No questionable condition found in the external inspection\u003c/td>\u003ctd>The report itself, with items closed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Operating temperature below the lower limit of the creep range for the material\u003c/td>\u003ctd>Actual metal temperature, including hot spots and upsets\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Not subject to environmental cracking or hydrogen damage from the fluid\u003c/td>\u003ctd>Damage review by a corrosion specialist\u003c/td>\u003c/tr>\u003ctr>\u003ctd>No liner that is not integrally bonded, such as strip lining or plate lining\u003c/td>\u003ctd>Fabrication drawing and data report\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The third row is where many cases fail. A new crude, a changed amine or a different water wash can restart the five-year period even though the vessel is unchanged.\u003c/p>"
    },
    {
      "heading": "Two vessels worked through",
      "html": "\u003cp>Both vessels are examples with made-up readings. Remaining life is the present thickness minus the required thickness, divided by the corrosion rate.\u003c/p>\u003ctable>\u003ccaption>Example: same list, opposite answers (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Vessel A: dry gas filter shell\u003c/th>\u003cth>Vessel B: sour water flash drum\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Present thickness\u003c/td>\u003ctd>0.500 in.\u003c/td>\u003ctd>0.620 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Required thickness\u003c/td>\u003ctd>0.380 in.\u003c/td>\u003ctd>0.500 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Corrosion rate\u003c/td>\u003ctd>0.004 in./year\u003c/td>\u003ctd>0.012 in./year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Remaining life\u003c/td>\u003ctd>0.120 ÷ 0.004 = 30 years\u003c/td>\u003ctd>0.120 ÷ 0.012 = 10 years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Half life\u003c/td>\u003ctd>15 years\u003c/td>\u003ctd>5 years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Longest interval\u003c/td>\u003ctd>10 years (the cap)\u003c/td>\u003ctd>5 years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rate under 0.005 in./year?\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Life over ten years?\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>No, it equals ten\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cracking service?\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Possible, wet hydrogen sulfide\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Result\u003c/td>\u003ctd>On-stream can be considered once the other conditions are proved\u003c/td>\u003ctd>Internal inspection\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Both vessels have the same margin, 0.120 in. of spare metal. Rate and service separate them, not thickness. Vessel B would also need an examination for cracks on its inside welds, which no thickness survey can provide.\u003c/p>"
    },
    {
      "heading": "What only an internal inspection shows",
      "html": "\u003cp>Going inside costs days of cleaning, isolation and gas testing, and it exposes people to a confined space. It also reveals things that an outside probe either cannot see or can see only by luck.\u003c/p>\u003cul>\u003cli>Isolated pits, grooving at a liquid level and attack under deposits, seen across the whole surface instead of at chosen points.\u003c/li>\u003cli>Cracks that start on the process side, using wet fluorescent magnetic particle or penetrant testing on cleaned welds.\u003c/li>\u003cli>Blisters, bulged or leaking linings, disbonded cladding and damaged coating.\u003c/li>\u003cli>Loose trays, broken distributors, plugged drains and missing impingement plates. These often explain why one area corrodes faster.\u003c/li>\u003cli>Deposits that can be sampled and tell the corrosion specialist what is really happening.\u003c/li>\u003c/ul>\u003cp>Opening has its own drawbacks. Wet air on sulfide scale can form acids that crack sensitised stainless steel, and a dry clean vessel may rust once exposed. Some hydrogen-charged steels need care in cooling and depressurising. Those are reasons to plan the opening well, not reasons to skip an internal that is due.\u003c/p>"
    },
    {
      "heading": "Judging the borderline vessel",
      "html": "\u003cp>Clear cases take five minutes. The hard ones meet the condition list on paper but leave the inspector uneasy. Test the evidence with a few direct questions before agreeing to stay outside.\u003c/p>\u003cul>\u003cli>Was the corrosion rate measured where the damage is worst, or where the ladder happened to reach?\u003c/li>\u003cli>Does the last internal report describe pitting or cracking that the thickness data does not show?\u003c/li>\u003cli>Has any repair been made inside, such as weld overlay or a patch, that needs to be looked at directly?\u003c/li>\u003cli>Have the feed, water wash, inhibitor or operating temperature changed since the rate was worked out?\u003c/li>\u003cli>Is the required thickness a real calculation for each component, including heads and nozzles?\u003c/li>\u003c/ul>\u003cp>Two or more weak answers are a good reason to open the vessel, even if every box could be ticked. The opposite also happens. A vessel may be on the shutdown list only because it was opened last time. If its rate is low, its service is clean and well understood, and the previous internals found nothing, the time may be better spent on a drum with a cracking history.\u003c/p>\u003cp>Cost should enter the discussion openly. Write down what the opening would involve, including cleaning, scaffolding, entry and drying, and what question it would answer. A decision to stay outside that is based only on saving days will not survive an audit.\u003c/p>"
    },
    {
      "heading": "Building an on-stream plan that earns the name",
      "html": "\u003cp>An on-stream inspection should answer the questions that the last internal answered. Start with that report and list each finding. Then name the outside examination that would show the same thing today.\u003c/p>\u003ctable>\u003ccaption>Matching outside techniques to inside questions\u003c/caption>\u003cthead>\u003ctr>\u003cth>Inside question\u003c/th>\u003cth>Outside option\u003c/th>\u003cth>Remaining gap\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>General thinning\u003c/td>\u003ctd>Ultrasonic readings at fixed locations\u003c/td>\u003ctd>Areas between the locations\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Local thinning at a known spot\u003c/td>\u003ctd>Encoded corrosion mapping\u003c/td>\u003ctd>Loss beyond the mapped boundary\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld cracks from the inside\u003c/td>\u003ctd>Angle-beam or phased array ultrasonics on selected welds\u003c/td>\u003ctd>Shallow or tight cracks; welds with poor access\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lining or coating condition\u003c/td>\u003ctd>Thermography on hot vessels, process indicators\u003c/td>\u003ctd>Early disbonding\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tray or internals damage\u003c/td>\u003ctd>Gamma scan by a licensed contractor, pressure drop trend\u003c/td>\u003ctd>Cause and exact extent\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Where the gap column matters to safe operation, the on-stream route is not a true substitute. The guide to \u003ca href=\"/operation/corrosion-monitoring-locations-cml-selection-guide\">choosing monitoring locations\u003c/a> covers the thickness part of the plan.\u003c/p>"
    },
    {
      "heading": "Sister vessels and risk-based intervals",
      "html": "\u003cp>Similar vessels in the same service are often used to support each other. That argument holds only when construction, material, conditions and feed truly match. Inspect the one expected to be worst, usually the first in the flow path, and check the claim with thickness data from the others.\u003c/p>\u003cp>A risk-based inspection (RBI) assessment can replace the fixed limits for the internal or on-stream interval, and can decide whether an internal is needed at all. It has to follow a recognised method, be documented, and be reviewed again when conditions change. RBI does not make missing data harmless. A vessel with unknown corrosion should come out with a higher ranking and an earlier inspection.\u003c/p>"
    },
    {
      "heading": "Writing the decision down",
      "html": "\u003cp>A later auditor should be able to follow the choice without a phone call. One page is enough if it holds the following.\u003c/p>\u003col>\u003cli>Vessel number, service, material, design conditions and actual operating conditions.\u003c/li>\u003cli>Edition of API 510 used, and any local legal requirement.\u003c/li>\u003cli>Date and main findings of the last internal, on-stream and external inspections.\u003c/li>\u003cli>Governing location, corrosion rate chosen, required thickness and remaining life.\u003c/li>\u003cli>A yes or no against every substitution condition, each with its source document.\u003c/li>\u003cli>Expected damage mechanisms and the examination assigned to each.\u003c/li>\u003cli>Known gaps and how they are to be managed.\u003c/li>\u003cli>Next due dates for the external and for the internal or on-stream inspection.\u003c/li>\u003cli>Inspector’s approval, plus the corrosion specialist’s name where consulted.\u003c/li>\u003c/ol>\u003cp>Deferral is a separate act. If the shutdown moves past the due date, do not rewrite the decision sheet to make the date fit. Raise a deferral with its own risk review and approval. State the new date, any extra examination before it, and the condition that would cancel the extension.\u003c/p>"
    },
    {
      "heading": "What to do when the outside check finds something",
      "html": "\u003cp>A low reading during an on-stream inspection changes the case. Confirm it, extend the survey around it, and work out remaining life again with the new rate. If the rate passes 0.005 in. per year or the life drops to ten years or less, the conditions no longer hold and the next inspection should be internal.\u003c/p>\u003cp>Crack signals are more urgent. The owner’s engineer decides whether the vessel may stay in service, and the pressure or temperature may need lowering while that is studied. Rate changes that threaten the pressure rating are discussed in the article on \u003ca href=\"/design\">rerating\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can an external inspection replace an internal inspection?",
      "a": "No. They are separate requirements. An on-stream inspection can replace the internal when the code conditions are met or entry is physically impossible."
    },
    {
      "q": "What is the maximum internal inspection interval in API 510?",
      "a": "In the 2006 edition it is the lesser of half the remaining life or ten years, unless a risk-based assessment supports another interval. Check the current edition and local law before using the figure."
    },
    {
      "q": "Does an on-stream inspection have to be done with the vessel running?",
      "a": "No. The name means the vessel is not entered. It may be in operation or shut down when the examinations are made from outside."
    },
    {
      "q": "Who approves an on-stream inspection in place of an internal?",
      "a": "The authorized pressure vessel inspector, working within the owner’s inspection organisation, with a corrosion specialist consulted on damage and corrosion rates."
    },
    {
      "q": "What if there are no earlier thickness records?",
      "a": "Then the corrosion rate is not known and the substitution conditions cannot be shown to hold. Take a baseline, use the code’s provisions for vessels with no history, and plan an internal or an early repeat survey."
    },
    {
      "q": "Does a small vessel with only a handhole need an internal?",
      "a": "If a person cannot enter, the on-stream route applies. A camera through the handhole is still useful evidence and should be included when the vessel is open."
    }
  ],
  "related": [
    "/operation/corrosion-monitoring-locations-cml-selection-guide",
    "/design",
    "/operation/on-stream-inspection-with-pulsed-eddy-current"
  ],
  "references": [
    {
      "label": "API 510, Pressure Vessel Inspection Code, 9th edition 2006 (public copy)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.510.2006.pdf"
    },
    {
      "label": "ReliaMag, API 510, 570 and 653 inspection intervals",
      "url": "https://reliamag.com/guides/api-510-570-653-inspection-intervals/"
    },
    {
      "label": "American Petroleum Institute, API 510 body of knowledge, September 2026 examinations",
      "url": "https://www.api.org/-/media/Files/Certification/ICP/ICP-Certification-Programs/510/2026/Sept%202026%20510%20BOK_final.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pressure-vessel-ndt.vercel.app/operation/api-510-internal-vs-external-inspection-decision" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pressure-vessel-ndt.vercel.app/operation/api-510-internal-vs-external-inspection-decision", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
