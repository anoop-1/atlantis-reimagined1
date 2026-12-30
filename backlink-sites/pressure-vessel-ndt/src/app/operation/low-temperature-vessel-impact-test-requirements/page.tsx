// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pressure-vessel-ndt",
  "path": "/operation/low-temperature-vessel-impact-test-requirements",
  "title": "Low-Temperature Pressure Vessels: When Impact Tests Apply",
  "description": "How to tell whether a carbon steel pressure vessel needs Charpy impact tests: MDMT, UCS-66 curves, exemptions, thickness, test plates and checks in service.",
  "h1": "Impact test requirements for low-temperature pressure vessels",
  "summary": "A carbon steel vessel needs Charpy impact tests when its minimum design metal temperature (MDMT) is colder than the code allows for that steel, at that thickness, without tests. In ASME Section VIII Division 1 the check runs through UG-20(f), then the UCS-66 curves, then the permitted reductions. If none of them clears the vessel, test the plate, the weld metal and the heat-affected zone.",
  "offer": "consulting",
  "handoff": "Outside help makes sense when an old vessel has no impact records and the process can chill it. Any brittle fracture assessment for continued service belongs to the owner’s engineer.",
  "sections": [
    {
      "heading": "Why cold steel is a separate design case",
      "html": "\u003cp>Carbon steel does not simply become a little weaker in the cold. It becomes stronger and loses toughness. Above a transition range a crack tears slowly and the steel stretches. Below that range the same crack can run at high speed with almost no warning.\u003c/p>\u003cp>Three things have to come together for a brittle fracture: steel at a temperature where it has low toughness, a crack-like flaw, and enough tensile stress. Residual stress from welding can supply much of the third. Thickness makes matters worse, because thick plate holds the crack tip in a state that prevents yielding.\u003c/p>\u003cp>The reader for this article is the engineer checking a vendor’s calculation, or the inspector asked if an existing vessel can take a colder service. Both need to know which test applies, and also what the test result does not prove.\u003c/p>"
    },
    {
      "heading": "Setting the MDMT honestly",
      "html": "\u003cp>The MDMT is the lowest metal temperature expected in service at the pressure that goes with it. It is stamped on the nameplate beside that pressure. Most errors are made here, before anyone opens a curve.\u003c/p>\u003cp>Normal operation is rarely the coldest case. Ask what happens at start-up in winter, during a cold restart, and when liquid is depressurised. A liquefied gas boils as pressure falls and chills itself and the steel holding it. This is called autorefrigeration.\u003c/p>\u003ctable>\u003ccaption>Approximate boiling points at atmospheric pressure\u003c/caption>\u003cthead>\u003ctr>\u003cth>Fluid\u003c/th>\u003cth>Boiling point\u003c/th>\u003cth>What it means on a sudden blowdown to flare\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Normal butane\u003c/td>\u003ctd>About 0 °C (31 °F)\u003c/td>\u003ctd>Mild chilling; winter ambient may govern\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ammonia\u003c/td>\u003ctd>About −33 °C (−28 °F)\u003c/td>\u003ctd>Colder than the common −29 °C nameplate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Propane\u003c/td>\u003ctd>About −42 °C (−44 °F)\u003c/td>\u003ctd>Well below the reach of many as-rolled carbon steels\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ethylene\u003c/td>\u003ctd>About −104 °C (−155 °F)\u003c/td>\u003ctd>Beyond ordinary carbon steel\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The wall may not reach these temperatures, since heat flows in from outside and pressure is low by the time the liquid is coldest. That is a calculation to be made, not an assumption. Record pairs of temperature and pressure for each case, because the code gives credit for low stress.\u003c/p>"
    },
    {
      "heading": "The order of checks in Division 1",
      "html": "\u003cp>Work through the questions in this sequence and stop as soon as the component is exempt. Do it for each component: shell, heads, nozzles, reinforcing plates, flanges and any attachment welded to the pressure boundary. One thick flange or an unlisted plate can govern the whole vessel.\u003c/p>\u003col>\u003cli>\u003cstrong>UG-20(f).\u003c/strong> A general exemption for thinner carbon steels of the more weldable groups in vessels that are hydrostatically tested, used within a limited temperature range, and not governed by shock or cyclic loading. Read every condition in the edition named on the order.\u003c/li>\u003cli>\u003cstrong>UCS-66(a).\u003c/strong> Find the material’s curve, A to D, and read the lowest temperature allowed for the governing thickness.\u003c/li>\u003cli>\u003cstrong>UCS-66(b).\u003c/strong> If the component is stressed below its limit at the cold condition, the permitted temperature may be lowered using the coincident ratio and its figure.\u003c/li>\u003cli>\u003cstrong>UCS-68(c).\u003c/strong> A further 30 °F (17 °C) credit may apply to P-No. 1 material that receives postweld heat treatment when the code did not require it.\u003c/li>\u003cli>\u003cstrong>UG-84.\u003c/strong> If the component is still not exempt, impact test it.\u003c/li>\u003c/ol>\u003cp>Material specifications offer another route. Some plate and pipe grades are supplied with impact tests as part of the specification, and those results may satisfy the requirement if temperature and energy match.\u003c/p>"
    },
    {
      "heading": "What puts a steel on Curve A, B, C or D",
      "html": "\u003cp>The curves rank steels by expected notch toughness. Curve A is the most limited, Curve D the most tolerant. Heat treatment moves the same grade from one curve to another, so the grade name alone is not enough.\u003c/p>\u003ctable>\u003ccaption>Selected entries, summarised from a UCS-66 software reference\u003c/caption>\u003cthead>\u003ctr>\u003cth>Curve\u003c/th>\u003cth>Typical entries\u003c/th>\u003cth>Point to check on the certificate\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A\u003c/td>\u003ctd>Carbon and low-alloy plate, shapes and bar not listed elsewhere\u003c/td>\u003ctd>Default when the condition is unknown\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B\u003c/td>\u003ctd>SA-516 Grades 65 and 70 not normalized; SA-285 A and B; most pipe, fittings and forgings not listed under C or D\u003c/td>\u003ctd>“As-rolled” or no heat treatment stated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C\u003c/td>\u003ctd>SA-516 Grades 55 and 60 not normalized; some chromium-molybdenum grades in specified conditions\u003c/td>\u003ctd>Exact grade; 60 and 70 differ here\u003c/td>\u003c/tr>\u003ctr>\u003ctd>D\u003c/td>\u003ctd>SA-516 all grades if normalized or quenched and tempered; SA-537 Classes 1, 2 and 3\u003c/td>\u003ctd>Heat treatment line on the mill certificate\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A normalized SA-516 Grade 70 plate and an as-rolled one look the same in the yard. If the paper does not state normalizing, treat the plate as Curve B. An assumption in the kinder direction cannot be recovered later without cutting samples.\u003c/p>"
    },
    {
      "heading": "A worked check: 22 mm shell plate at −29 °C",
      "html": "\u003cp>The example uses a non-normalized SA-516 Grade 70 plate, 22.2 mm (0.875 in.) thick, with a required MDMT of −29 °C (−20 °F). Assume that UG-20(f) does not apply, because the vessel sees controlling cyclic loads.\u003c/p>\u003ctable>\u003ccaption>Example: following the UCS-66 route (illustrative vessel)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Result\u003c/th>\u003cth>Exempt at −29 °C?\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Curve for this condition\u003c/td>\u003ctd>Curve B\u003c/td>\u003ctd>Not yet known\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Curve B at 22.2 mm\u003c/td>\u003ctd>Read the figure or table in the edition on the order; at this thickness it is warmer than −29 °C\u003c/td>\u003ctd>No; write down the shortfall in degrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Voluntary postweld heat treatment credit of 17 °C\u003c/td>\u003ctd>Curve B temperature minus 17 °C\u003c/td>\u003ctd>Only if the shortfall is 17 °C or less\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coincident ratio credit\u003c/td>\u003ctd>Only if stress at −29 °C is below the full allowable\u003c/td>\u003ctd>Possible; needs calculation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Normalized plate instead\u003c/td>\u003ctd>Moves to Curve D, which allows a colder temperature\u003c/td>\u003ctd>Compare the Curve D reading with −29 °C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Impact test\u003c/td>\u003ctd>UG-84 at −29 °C or colder\u003c/td>\u003ctd>Yes, if all results pass\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>No curve temperatures are printed here on purpose. They must come from the code edition that governs the vessel, not from an article. The table shows why the choice should be made before plate is ordered. Buying normalized material is a line on the purchase order. Finding the shortfall after rolling means extra test plates, heat treatment or a warmer nameplate.\u003c/p>\u003cp>If the vessel holds full pressure at the coldest temperature, the ratio is 1 and there is no credit at all. The ratio helps in cases such as a blowdown, where the steel is cold only after pressure has dropped.\u003c/p>"
    },
    {
      "heading": "What the Charpy test involves",
      "html": "\u003cp>A standard specimen is a 10 × 10 × 55 mm bar with a small V-notch. It is cooled, placed on an anvil and struck once by a pendulum. The energy absorbed is the result. Three specimens make a set, since scatter is normal, and the code judges both the average and the lowest single value.\u003c/p>\u003ctable>\u003ccaption>Where the specimens come from\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Why it is tested\u003c/th>\u003cth>Common mistake\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Base metal\u003c/td>\u003ctd>Shows the heat of plate, pipe or forging is tough enough\u003c/td>\u003ctd>Wrong specimen direction compared with the rolling direction\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld metal\u003c/td>\u003ctd>Depends on filler, flux, heat input and position\u003c/td>\u003ctd>Relying on the filler maker’s certificate where a procedure test is needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heat-affected zone\u003c/td>\u003ctd>Grain growth near the fusion line can lower toughness\u003c/td>\u003ctd>Notch placed in base metal because the zone was not etched first\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Production test plate\u003c/td>\u003ctd>Shows the shop repeated the qualified conditions\u003c/td>\u003ctd>Plate welded separately with different heat input\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Subsize specimens are used when material is too thin for a full bar. They absorb less energy and their test temperature may need adjusting, so a subsize result must never be compared directly with a full-size requirement. The energy needed also varies with strength and thickness. Read it from the code figure for the actual plate.\u003c/p>\u003cp>Welding procedures have to be qualified with impact tests when the vessel requires them. That adds supplementary limits, heat input above all. A welder who raises the current to save time can take a joint outside its qualified toughness with no visible sign.\u003c/p>"
    },
    {
      "heading": "Reading the vendor’s documents",
      "html": "\u003cp>Ask for a short table with one row per pressure component. It should let a reviewer repeat the check in minutes. The columns worth having are these.\u003c/p>\u003cul>\u003cli>Component, material specification, grade and heat treatment condition as delivered.\u003c/li>\u003cli>Nominal and governing thickness at each weld, with the rule used to define it.\u003c/li>\u003cli>Exemption paragraph claimed, or curve and temperature read.\u003c/li>\u003cli>Ratio and stress at the cold case, if a reduction is claimed.\u003c/li>\u003cli>Resulting lowest temperature, compared with the nameplate MDMT.\u003c/li>\u003cli>For tested parts: test temperature, three energy values, average, specimen size and laboratory report number.\u003c/li>\u003cli>Welding procedure numbers with impact qualification, and heat input limits on the shop floor sheet.\u003c/li>\u003c/ul>\u003cp>The general pattern of fabrication examinations is covered in the \u003ca href=\"/fabrication\">Section VIII examination walkthrough\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Vessels already in service",
      "html": "\u003cp>Many older vessels have no MDMT on the nameplate, because the rule came later than the vessel. Lack of a figure is not proof of a defect. It does mean that nobody has shown the limit, so changes that make the vessel colder should be stopped until someone does.\u003c/p>\u003cul>\u003cli>Do not pressure test a thick or old vessel with cold water. Warm the metal and record its temperature, not the air temperature.\u003c/li>\u003cli>Keep start-up and shutdown curves that limit pressure while the steel is cold, and train operators on the reason.\u003c/li>\u003cli>After an upset that chilled the vessel, let it warm slowly and hold off full pressure until the engineer has reviewed the event.\u003c/li>\u003cli>Examine cold-service vessels for surface cracks at nozzles, supports and attachment welds. Remove arc strikes and old temporary welds.\u003c/li>\u003c/ul>\u003cp>Records are often the quickest win. A mill certificate, an old data report or a repair file may show normalized plate or impact values that nobody carried forward to the inspection file. Search the fabricator’s and insurer’s archives before planning to cut samples.\u003c/p>\u003cp>Finding and removing cracks reduces one of the three ingredients. It does not raise toughness. A vessel with clean welds can still be operated too cold. The recognised in-service method is the brittle fracture part of API 579-1/ASME FFS-1, applied by the owner’s engineer.\u003c/p>\u003cp>Longford in Australia is a public example. The IChemE summary describes a heat exchanger that became very cold after warm oil flow was lost in 1998, then failed in a brittle way when hot oil was brought back. Two people died. The equipment had been satisfactory at its normal temperature.\u003c/p>"
    },
    {
      "heading": "Where the rules differ",
      "html": "\u003cp>Everything above concerns carbon and low-alloy steel in Division 1. Austenitic stainless steels keep good toughness at far lower temperatures and have their own section of the code, though weld metal and sensitised material still need attention. Division 2 uses a different toughness approach with its own curves. European practice under EN 13445 has separate methods again.\u003c/p>\u003cp>Do not mix them. A curve reading from one code cannot support an exemption in another, and results tested to one energy requirement may not meet the next. State code, division, edition and addenda at the top of the calculation.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does every vessel with an MDMT of −20 °F need impact testing?",
      "a": "No. Many thin carbon steel vessels are exempt at −20 °F through UG-20(f) or because of material curve and thickness. The exemption must be shown for each component."
    },
    {
      "q": "Is SA-516 Grade 70 on Curve B or Curve D?",
      "a": "It depends on heat treatment. Not normalized, it is Curve B. Normalized or quenched and tempered, it is Curve D. Look at the mill certificate."
    },
    {
      "q": "Does postweld heat treatment remove the need for impact tests?",
      "a": "Not by itself. UCS-68(c) gives a limited temperature credit for P-No. 1 material when the heat treatment was not already required by the code. The credit may or may not be enough."
    },
    {
      "q": "Can ultrasonic testing show that a vessel is safe in the cold?",
      "a": "No. It can find flaws, which is useful, but it does not measure toughness. Toughness comes from impact data or from a conservative assumption based on grade and heat treatment."
    },
    {
      "q": "What should be done if a vessel was cooled below its MDMT?",
      "a": "Do not raise pressure. Let the metal warm, record the temperatures and pressures reached, and have the owner’s engineer review the event and set any examinations before return to service."
    },
    {
      "q": "Why are three Charpy specimens tested instead of one?",
      "a": "Results scatter, especially in the transition range and in heat-affected zones. The code checks the average of the set and also sets a floor for the lowest single specimen."
    }
  ],
  "related": [
    "/fabrication",
    "/design",
    "/operation/pressure-vessel-nozzle-weld-inspection-deep-dive"
  ],
  "references": [
    {
      "label": "Hexagon, PV Elite and CodeCalc help: UCS-66 material curves",
      "url": "https://docs.hexagonppm.com/r/en-US/CodeCalc-Help/25/310163"
    },
    {
      "label": "IChemE, Longford incident summary, 25 September 1998",
      "url": "https://www.icheme.org/media/14214/longford-incident-summary-25-sep-98.pdf"
    },
    {
      "label": "AIChE Center for Chemical Process Safety, Process Safety Beacon, November 2007",
      "url": "https://www.aiche.org/sites/default/files/2007-11-Beacon-English_0.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pressure-vessel-ndt.vercel.app/operation/low-temperature-vessel-impact-test-requirements" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pressure-vessel-ndt.vercel.app/operation/low-temperature-vessel-impact-test-requirements", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
