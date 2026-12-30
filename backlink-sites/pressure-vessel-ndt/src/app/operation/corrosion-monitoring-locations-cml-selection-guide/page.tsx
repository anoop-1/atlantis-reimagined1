// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pressure-vessel-ndt",
  "path": "/operation/corrosion-monitoring-locations-cml-selection-guide",
  "title": "Pressure Vessel CML Selection: Where to Measure and Why",
  "description": "How to place condition monitoring locations on a pressure vessel: zones, point density, grids, repeatable readings, corrosion rates and when to drop points.",
  "h1": "Choosing condition monitoring locations on a pressure vessel",
  "summary": "Place condition monitoring locations (CMLs) where the vessel is expected to lose metal, not at even spacing. Split the vessel into zones that see the same process conditions, give each zone its own points, and add dense grids where damage is local. Then keep every point exactly repeatable, because a corrosion rate is only the difference between two readings taken at the same place.",
  "offer": "inspection",
  "handoff": "Outside help is useful when a corrosion specialist is needed to predict local damage, or when a baseline thickness survey with mapped grids has to be taken during a short outage.",
  "sections": [
    {
      "heading": "Start with zones, then place points",
      "html": "\u003cp>This guide is for the inspector or fixed-equipment engineer who has to draw up, or repair, the thickness plan for one vessel. The order of work is simple. Divide the vessel into corrosion zones. Decide what damage each zone can suffer. Choose a measurement pattern that can catch that damage. Only then number the points.\u003c/p>\u003cp>A corrosion zone is an area where fluid phase, temperature, velocity and material are close enough that metal loss should behave the same way. A plain horizontal separator normally has at least four: the vapour space, the liquid level band, the wetted bottom and the area opposite the inlet. If water collects in a boot, that is a fifth.\u003c/p>\u003cp>The public 2006 edition of API 510 says placement should weigh earlier inspection results, the corrosion patterns expected and the consequence of losing containment. It also says points should cover the major components and the nozzles. It sets no fixed number per square metre, so a plan that quotes one is quoting its own company rule.\u003c/p>"
    },
    {
      "heading": "A zone map for a horizontal separator",
      "html": "\u003cp>The table shows how the zones translate into measurement patterns. The vessel is an example: a carbon steel two-phase separator, 72 in. inside diameter and 20 ft between tangent lines, with an inlet diverter and a water boot.\u003c/p>\u003ctable>\u003ccaption>Example: zones and patterns for a 72 in. separator (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Zone\u003c/th>\u003cth>Likely metal loss\u003c/th>\u003cth>Pattern that suits it\u003c/th>\u003cth>What a single spot would miss\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Vapour space, top quadrant\u003c/td>\u003ctd>Condensing water with dissolved acid gas; often worst where the shell is coolest\u003c/td>\u003ctd>Bands of points at the 11, 12 and 1 o’clock positions near nozzles and uninsulated supports\u003c/td>\u003ctd>Loss confined to a cold spot beside a support clip\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Liquid level band\u003c/td>\u003ctd>Attack at the interface, seen as a horizontal groove\u003c/td>\u003ctd>Short vertical line scans crossing the normal and low levels on both sides\u003c/td>\u003ctd>A groove one inch above the chosen spot\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wetted bottom\u003c/td>\u003ctd>Water drop-out, deposits, under-deposit pitting\u003c/td>\u003ctd>Area scan along the bottom centreline between saddles\u003c/td>\u003ctd>Isolated pits under sludge\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Impingement area opposite the inlet\u003c/td>\u003ctd>Erosion or erosion-corrosion\u003c/td>\u003ctd>Grid centred on the jet path, wider than the nozzle bore\u003c/td>\u003ctd>Peak loss offset from the nozzle axis\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water boot and its drain nozzle\u003c/td>\u003ctd>Stagnant water, solids\u003c/td>\u003ctd>Points on every quadrant of the boot shell, its head and the nozzle neck\u003c/td>\u003ctd>Loss in the thin small-bore neck\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heads\u003c/td>\u003ctd>Thinning from forming plus service loss\u003c/td>\u003ctd>Crown, knuckle and straight flange\u003c/td>\u003ctd>Knuckle that started thinner than the crown\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Draw the zones on the general arrangement drawing before anyone goes to the vessel. An arrow on a photograph helps the technician, but the drawing with dimensions from a weld seam or nozzle centreline is what lets a different person find the point in ten years.\u003c/p>"
    },
    {
      "heading": "How little of the shell a spot reading covers",
      "html": "\u003cp>A quick calculation explains why pattern matters more than count. A 72 in. shell, 240 in. long, has an internal surface of π × 72 × 240, which is about 54,300 square inches. A half-inch probe sees roughly 0.2 square inches at a time. Thirty spot readings therefore sample about 5.9 square inches, or close to 0.01 per cent of the shell.\u003c/p>\u003cp>That is enough when loss is general, because any point represents its neighbours. It is nearly useless when loss is local. Doubling the count to sixty changes the coverage to 0.02 per cent and changes nothing about the chance of landing on an isolated pit. For local damage, switch from spots to scans: a manual scan that reports the lowest reading in a marked square, or encoded corrosion mapping that stores a thickness for each cell.\u003c/p>"
    },
    {
      "heading": "Point density by damage type",
      "html": "\u003cp>Use the expected mechanism to choose the density. The rows below are a planning aid, not a code table. A corrosion specialist should set the final pattern where attack is known to be uneven, which is also what API 510 advises for localized corrosion.\u003c/p>\u003ctable>\u003ccaption>Choosing a pattern from the expected damage\u003c/caption>\u003cthead>\u003ctr>\u003cth>Expected behaviour\u003c/th>\u003cth>Reasonable starting pattern\u003c/th>\u003cth>Move to something else when\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Low, even loss with a long record\u003c/td>\u003ctd>A few points per component plus nozzle necks\u003c/td>\u003ctd>Any point departs from the rest of its zone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Even loss, but the rate is not yet proven\u003c/td>\u003ctd>Points on all four quadrants of each course and head\u003c/td>\u003ctd>Two surveys agree, then thin the plan out\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Erosion at a known target\u003c/td>\u003ctd>Close grid on the target, coarser ring around it\u003c/td>\u003ctd>The minimum sits on the edge of the grid; extend it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scattered pitting\u003c/td>\u003ctd>Area scanning or internal visual examination with pit gauges\u003c/td>\u003ctd>Pits link up or approach a weld or nozzle\u003c/td>\u003c/tr>\u003ctr>\u003ctd>External corrosion under insulation\u003c/td>\u003ctd>Stripped windows at supports, rings and penetrations, or a screening method followed by ultrasonic readings\u003c/td>\u003ctd>Wet insulation is found beyond the window\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cracking\u003c/td>\u003ctd>Not a thickness problem; use surface or angle-beam methods\u003c/td>\u003ctd>Always. A thickness plan does not address it\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Setting up a point so the next reading means something",
      "html": "\u003cp>Most strange corrosion rates come from the measurement, not from the metal. The controls below remove the common causes.\u003c/p>\u003col>\u003cli>\u003cstrong>Fix the location.\u003c/strong> Measure from two permanent features and record both. Paint wears off; stamped marks may not be allowed on some materials.\u003c/li>\u003cli>\u003cstrong>Fix the surface state.\u003c/strong> Note whether the reading was taken through paint and which mode the gauge used. A multiple-echo mode ignores the coating. A single-echo reading through paint adds an apparent thickness, because sound travels more slowly in paint than in steel.\u003c/li>\u003cli>\u003cstrong>Fix the temperature treatment.\u003c/strong> Sound slows down in hot steel, so an uncorrected hot reading looks thicker than the wall really is. Record metal temperature and the correction applied.\u003c/li>\u003cli>\u003cstrong>Fix the probe.\u003c/strong> Record probe size, frequency and gauge. A dual-element probe follows a rough back wall better than a single flat one.\u003c/li>\u003cli>\u003cstrong>Report the lowest reading in the examination area,\u003c/strong> not the last one shown. State the size of that area, often a circle or square marked on the record.\u003c/li>\u003cli>\u003cstrong>Save the waveform\u003c/strong> when a reading is unexpectedly low. It separates a mid-wall lamination from a thinned back wall.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "From two readings to a corrosion rate",
      "html": "\u003cp>API 510 finds a thinning rate from the difference between two readings divided by the time between them. The long-term rate uses the first reading and the latest. The short-term rate uses the last two. The inspector, with a corrosion specialist, picks the rate that best reflects present conditions.\u003c/p>\u003ctable>\u003ccaption>Example: one point on the liquid level band (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Date\u003c/th>\u003cth>Thickness (in.)\u003c/th>\u003cth>Loss since previous (in.)\u003c/th>\u003cth>Rate for that step (in./year)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>2016\u003c/td>\u003ctd>0.492\u003c/td>\u003ctd>Baseline\u003c/td>\u003ctd>Baseline\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2021\u003c/td>\u003ctd>0.477\u003c/td>\u003ctd>0.015\u003c/td>\u003ctd>0.003\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2026\u003c/td>\u003ctd>0.452\u003c/td>\u003ctd>0.025\u003c/td>\u003ctd>0.005\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The long-term rate is (0.492 − 0.452) ÷ 10 = 0.004 in. per year. The short-term rate is 0.005 in. per year, so attack is speeding up and the higher figure is the sensible one. If the required thickness is 0.400 in., the remaining life at this point is (0.452 − 0.400) ÷ 0.005 = 10.4 years.\u003c/p>\u003cp>Averaging this point with nine quiet ones would hide the change. Work out rates point by point, then look at the worst point in each zone.\u003c/p>\u003cp>Now check whether the change is real. Suppose each reading can be off by 0.010 in. either way. Two surveys taken two years apart could then differ by 0.020 in. with no corrosion at all, giving a false rate of 0.010 in. per year. Spread over ten years the same error is only 0.002 in. per year. Short gaps between surveys need better repeatability, not just more points.\u003c/p>"
    },
    {
      "heading": "When a grid is needed, and how wide it should be",
      "html": "\u003cp>Once a thin area is found, a single minimum is not enough for the inspector to judge it. API 510 allows the thickness of a corroded area to be averaged over a limited length. In the 2006 text that length depends on inside diameter: for 60 in. or less it is the lesser of half the diameter and 20 in.; above 60 in. it is the lesser of one third of the diameter and 40 in.\u003c/p>\u003ctable>\u003ccaption>Example: averaging length worked for two vessels\u003c/caption>\u003cthead>\u003ctr>\u003cth>Inside diameter\u003c/th>\u003cth>Diameter fraction\u003c/th>\u003cth>Fixed cap\u003c/th>\u003cth>Length to use\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>48 in.\u003c/td>\u003ctd>48 ÷ 2 = 24 in.\u003c/td>\u003ctd>20 in.\u003c/td>\u003ctd>20 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>72 in.\u003c/td>\u003ctd>72 ÷ 3 = 24 in.\u003c/td>\u003ctd>40 in.\u003c/td>\u003ctd>24 in.\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A grid has to extend past that length in the critical direction, normally along the vessel axis because hoop stress usually governs a cylinder under internal pressure. Stop the survey only when the readings return to sound wall on every side. Special rules apply near openings, so an area beside a nozzle should not be averaged as if it were plain shell.\u003c/p>\u003cp>Scattered pits have their own test in the same clause. The 2006 edition lets them be ignored only if the wall left under each pit is more than half the required thickness, the total pitted area is not over 7 square inches in any 8 in. circle, and the pit dimensions along any straight 8 in. line add up to no more than 2 in. The record must therefore carry pit depth, diameter and spacing, not just “pitting noted”.\u003c/p>"
    },
    {
      "heading": "Adding, moving and retiring points",
      "html": "\u003cp>A thickness plan should change as evidence arrives. The 2006 API 510 text allows points to be removed or cut back sharply when the probability of failure is low, and asks for a corrosion specialist to be consulted. Good reasons to change the plan are listed here.\u003c/p>\u003cul>\u003cli>Add points after a change in feed, temperature, inhibitor, water content or flow rate, before waiting for the next interval.\u003c/li>\u003cli>Expand the pattern where one reading is well below the rest of its zone.\u003c/li>\u003cli>Create a new point where an internal examination found damage that no existing point would have caught.\u003c/li>\u003cli>Retire points only by zone and with a written reason: several surveys, low rate, no process change planned.\u003c/li>\u003cli>Never move a point quietly. Close the old number, open a new one and state that the rate history restarts.\u003c/li>\u003c/ul>\u003cp>Small-bore nozzles and drain connections deserve a place in every plan. Their walls are thin to begin with, so the same loss uses up a larger share of the margin than it does in the shell. The article on \u003ca href=\"/operation/pressure-vessel-nozzle-weld-inspection-deep-dive\">nozzle weld inspection\u003c/a> covers the welds beside them.\u003c/p>"
    },
    {
      "heading": "What the plan cannot tell you",
      "html": "\u003cp>A thickness reading sees wall loss directly beneath the probe. It says nothing about tight cracks, hydrogen damage in its early stages, loss of toughness, or the condition of internals and linings. A clean set of numbers is evidence about thinning in the zones measured and nothing more.\u003c/p>\u003cp>It also cannot prove that no local attack exists elsewhere. If that risk matters, the honest answer is an internal examination or area scanning. The choice between looking inside and measuring from outside is covered in the \u003ca href=\"/operation/api-510-internal-vs-external-inspection-decision\">API 510 inspection decision article\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How many CMLs does a pressure vessel need?",
      "a": "API 510 does not give a number. It asks for enough points to represent the major components and nozzles, placed with regard to past results, expected corrosion and the consequence of a leak. A vessel with low, even corrosion may need very few."
    },
    {
      "q": "What is the difference between a CML and a TML?",
      "a": "They describe the same idea. Older documents say thickness measurement location. API codes later adopted condition monitoring location because the place may be used for more than thickness readings."
    },
    {
      "q": "Should readings at a CML be averaged?",
      "a": "Keep the individual values. Averages are used for a corroded area under the length limits in the code. Averaging separate locations together hides the worst one and makes the corrosion rate look lower."
    },
    {
      "q": "Why did my vessel get thicker since the last survey?",
      "a": "It did not. Usual causes are a different spot, paint included in the reading, an uncorrected hot surface, a different probe or a wrong calibration. Repeat both the location and the settings before using the value in a rate."
    },
    {
      "q": "Can CMLs find corrosion under insulation?",
      "a": "Only where the insulation has been opened at the right place. External attack follows water paths to supports, rings and penetrations, so windows cut for internal corrosion points often sit in dry, sound areas."
    },
    {
      "q": "Who decides which corrosion rate to use?",
      "a": "Under API 510 the inspector selects the rate, in consultation with a corrosion specialist. Software can do the subtraction, but its answer is only as good as the readings, dates and required thickness that someone typed in."
    }
  ],
  "related": [
    "/operation/api-510-internal-vs-external-inspection-decision",
    "/operation/on-stream-inspection-with-pulsed-eddy-current",
    "/design"
  ],
  "references": [
    {
      "label": "API 510, Pressure Vessel Inspection Code, 9th edition 2006 (public copy)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.510.2006.pdf"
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
  alternates: { canonical: "https://pressure-vessel-ndt.vercel.app/operation/corrosion-monitoring-locations-cml-selection-guide" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pressure-vessel-ndt.vercel.app/operation/corrosion-monitoring-locations-cml-selection-guide", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
