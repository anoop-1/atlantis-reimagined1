// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "oil-gas-inspection-guide",
  "path": "/sectors/lease-tank-battery-inspection-program",
  "title": "Tank Battery Inspection Program for Lease Operators",
  "description": "How to build a lease tank battery inspection program: route checks, thickness surveys, floors, berm capacity math, SPCC duties and what each record must show.",
  "h1": "Building an inspection program for a lease tank battery",
  "summary": "A workable tank battery program has four layers: a route check on every visit, a documented visual round of tanks, supports, berms and piping, a thickness survey of shells and roofs, and a planned internal look at the floors. Each layer catches damage the others miss. Set the intervals from corrosion rate, water service and what a leak would reach.",
  "offer": "inspection",
  "handoff": "Bring in a qualified inspection crew when shell or roof readings are needed, when a floor has to be scanned after cleaning, or when a tank shows bulging, tilting or a leak below the liquid line. Send the tank list, strapping tables, water history and last survey so the scope can be fixed before anyone travels.",
  "sections": [
    {
      "heading": "The four layers, and who does each one",
      "html": "\u003cp>This page is for the production foreman who owns a string of small batteries and has been asked to show a program, not a pile of gauge sheets. The answer is a short table. Fill it in for each battery, put a name against each row, and the program exists.\u003c/p>\u003ctable>\u003ccaption>Program layers for an onshore tank battery\u003c/caption>\u003cthead>\u003ctr>\u003cth>Layer\u003c/th>\u003cth>Who can do it\u003c/th>\u003cth>What it finds\u003c/th>\u003cth>What it cannot find\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Route check\u003c/td>\u003ctd>Pumper, every visit\u003c/td>\u003ctd>Wet spots, open or leaking hatches, smells, level alarms in fault, damaged stairs\u003c/td>\u003ctd>Thinning, floor pits, slow seepage under a tank\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Documented visual round\u003c/td>\u003ctd>Trained operator or inspector\u003c/td>\u003ctd>Coating failure, seam weeps, settlement, blocked vents, low berms, bad pipe supports\u003c/td>\u003ctd>Internal corrosion that has not broken through\u003c/td>\u003c/tr>\u003ctr>\u003ctd>External thickness survey\u003c/td>\u003ctd>Certified ultrasonic technician\u003c/td>\u003ctd>General and banded loss on shells, roof thinning, nozzle and pipe loss\u003c/td>\u003ctd>Isolated pits between readings, underside of the floor\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Internal inspection\u003c/td>\u003ctd>Inspector, after cleaning and gas freeing\u003c/td>\u003ctd>Floor pits, lining damage, corner weld loss, roof underside corrosion\u003c/td>\u003ctd>Future damage; it is a snapshot\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Only the last two layers need outside skills. The first two fail for a simpler reason: nobody writes down the visits on which nothing was wrong. A clean record is still a record, and it is what proves a leak is new.\u003c/p>"
    },
    {
      "heading": "What the battery is made of and where each part fails",
      "html": "\u003cp>A typical onshore battery holds one or more oil tanks, a water tank, a heater treater or gun barrel, a vapour line to a flare or recovery unit, transfer piping and a load line. Welded steel is common. Older sites may have bolted steel tanks, and water tanks are often fibreglass.\u003c/p>\u003cp>Steel oil tanks rarely wear out evenly. Three bands matter most:\u003c/p>\u003cul>\u003cli>\u003cstrong>The bottom few inches and the floor.\u003c/strong> Produced water settles under the oil. It carries salt and often bacteria, and sits still. Pits form here from the inside.\u003c/li>\u003cli>\u003cstrong>The vapour space.\u003c/strong> Moist gas condenses on the underside of the roof and the top of the shell. If hydrogen sulphide (H2S) or air gets in, the roof can thin fast while the shell looks sound.\u003c/li>\u003cli>\u003cstrong>The outside bottom edge.\u003c/strong> Gravel, spilled product and rainwater hold moisture against the chime, the joint between shell and floor. Soil heaped above that joint hides it.\u003c/li>\u003c/ul>\u003cp>Bolted tanks leak at gaskets and bolt holes before the plate itself is thin. Fibreglass does not rust, but it cracks at nozzles that carry unsupported pipe, and sunlight degrades the resin surface. Look for star-shaped crazing, white stress marks and damp patches. A steel thickness gauge procedure does not transfer to it.\u003c/p>\u003cp>Heater treaters are fired pressure vessels, not tanks. Their fire tubes need a separate plan. The page on \u003ca href=\"/sectors/separator-and-knockout-drum-inspection\">separators and knockout drums\u003c/a> covers the pressure vessel side.\u003c/p>"
    },
    {
      "heading": "Federal spill rules that shape the round",
      "html": "\u003cp>In the United States, onshore production sites above the storage threshold fall under the Spill Prevention, Control and Countermeasure rule, known as SPCC. The production section is 40 CFR 112.9. It asks for specific things that belong on the round sheet:\u003c/p>\u003cul>\u003cli>Containment for tank battery and treating installations that holds the whole of the largest single container, plus freeboard for rain.\u003c/li>\u003cli>Visual inspection of each container on a regular schedule, with foundations and supports named in the text.\u003c/li>\u003cli>At least one overfill measure: enough spare capacity, equalising lines between tanks, vacuum protection, or high-level sensors that alarm.\u003c/li>\u003cli>Regular inspection of aboveground valves and piping, and a written maintenance program for flowlines and gathering lines inside the facility.\u003c/li>\u003cli>Frequent checks of saltwater disposal equipment, above all after a sudden change in temperature.\u003c/li>\u003c/ul>\u003cp>Some process vessels and produced water containers may use an alternative to full-size containment, with extra inspection duties. That alternative ends if a discharge passes 1,000 US gallons once, or 42 US gallons in each of two discharges within twelve months. The site then has six months to install containment.\u003c/p>\u003cp>State oil and gas agencies add their own tank, flowline and air rules, and these differ widely. Put the state requirement next to the federal one on the same sheet, and use whichever is tighter.\u003c/p>"
    },
    {
      "heading": "Worked example: does the berm still hold the largest tank?",
      "html": "\u003cp>This is the calculation most batteries never repeat after construction. Example figures only, for illustration.\u003c/p>\u003cp>Four tanks, each 12 ft in diameter and 400 bbl, stand in a berm 60 ft by 40 ft inside. The design height was 2.5 ft.\u003c/p>\u003col>\u003cli>Floor area inside the berm: 60 × 40 = 2,400 sq ft.\u003c/li>\u003cli>Area taken by the three tanks that have not failed: 3 × 113.1 = 339 sq ft. Net area is 2,061 sq ft.\u003c/li>\u003cli>One 400 bbl tank holds 400 × 5.615 = 2,246 cu ft.\u003c/li>\u003cli>Depth of liquid if that tank empties: 2,246 ÷ 2,061 = 1.09 ft.\u003c/li>\u003cli>Freeboard at the design height: 2.5 − 1.09 = 1.41 ft, or about 17 in.\u003c/li>\u003c/ol>\u003cp>Now suppose truck traffic has worn one corner to 1.5 ft. Freeboard falls to 0.41 ft, about 5 in. The berm is only as high as its lowest point, so the round must measure that point rather than tick a box marked \"berm OK\". Compare the remaining depth with the design storm used in the site SPCC plan.\u003c/p>\u003cp>Pipe penetrations, animal burrows, and a drain valve left open defeat the sum completely. Check all three. The rule also expects rainwater to be inspected for oil before it is drained off.\u003c/p>"
    },
    {
      "heading": "Taking thickness readings that can be trended",
      "html": "\u003cp>A straight-beam ultrasonic gauge measures wall from the outside while the tank stays in service. It works well on sound shell plate. The value comes from repeating the same points, so mark them and draw them.\u003c/p>\u003cp>For a small shop-welded tank, a sensible starting layout is:\u003c/p>\u003cul>\u003cli>Four vertical lines around the shell, one of them beside the inlet and one on the side facing prevailing weather.\u003c/li>\u003cli>Readings close together over the bottom foot, at the usual oil and water contact, at mid-height, and just below the roof.\u003c/li>\u003cli>A pattern on the roof near the vent, the thief hatch and any low spot that ponds water, taken from a safe platform and never by walking on an untested deck.\u003c/li>\u003cli>Each nozzle neck at four clock positions, plus the first elbow outside each water line.\u003c/li>\u003c/ul>\u003cp>Thin plate brings its own errors. Tank shells are often around 3/16 in, and some single-element probes cannot separate echoes that close together. A dual-element probe or an echo-to-echo mode with a thin step block avoids doubled readings. If the gauge suddenly shows about twice the expected wall, suspect a doubled echo before celebrating.\u003c/p>\u003cp>Spot readings miss pits. When one line shows a low value, scan the area around it by sliding the probe, then record the minimum and its position. The \u003ca href=\"/technology\">technology section\u003c/a> compares spot gauging with area scanning.\u003c/p>"
    },
    {
      "heading": "From two readings to a next inspection date",
      "html": "\u003cp>The figures below are an example, invented to show the method.\u003c/p>\u003ctable>\u003ccaption>Shell readings on one oil tank, start wall 0.188 in, age 11 years\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Reading (in)\u003c/th>\u003cth>Loss (in)\u003c/th>\u003cth>Rate (in/yr)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Mid-height, north\u003c/td>\u003ctd>0.171\u003c/td>\u003ctd>0.017\u003c/td>\u003ctd>0.0015\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Below roof, south\u003c/td>\u003ctd>0.168\u003c/td>\u003ctd>0.020\u003c/td>\u003ctd>0.0018\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water contact, inlet side\u003c/td>\u003ctd>0.142\u003c/td>\u003ctd>0.046\u003c/td>\u003ctd>0.0042\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Say the tank engineer has set a retirement wall of 0.100 in for this tank. The water contact point has 0.042 in left, which is 10 years at 0.0042 in per year. Many owners then inspect at no more than half the remaining life, giving five years.\u003c/p>\u003cp>Three cautions apply. The start wall is assumed, so mill tolerance sits inside the rate. The rate is an average since new, and it hides a recent jump after a water cut increase or a chemical change. And 0.100 in is not a rule from any code quoted here: someone competent has to calculate the limit for the tank diameter, liquid height and joint type.\u003c/p>"
    },
    {
      "heading": "Floors, linings and the internal inspection",
      "html": "\u003cp>External gauging tells you nothing about the floor plate. For that the tank must be emptied, cleaned, isolated and freed of gas, then entered under a permit. Plan the entry around another job, such as a sludge cleanout or a lining repair.\u003c/p>\u003cp>Inside, look first and measure second. Probe pits with a depth gauge. Tap or test the lining where it has blistered, and use a holiday detector on coatings that are due to go back into service. A magnetic flux leakage floor scanner can cover open plate quickly, with ultrasonics proving up each indication, but small tanks leave little clear floor and the scanner cannot reach the plate next to the shell. That strip needs hand scanning. Vacuum-box testing of floor and corner welds shows through-leaks only.\u003c/p>\u003cp>If a tank cannot be opened this year, reduce the risk by other means: drain water more often, treat for bacteria, and watch the ground at the chime and any tell-tale pipes under a raised base.\u003c/p>"
    },
    {
      "heading": "Which tank standard fits which tank",
      "html": "\u003cp>Two documents get mixed up. API 12R1 was written for setting, maintaining, inspecting, operating and repairing tanks in production service, which describes most lease batteries. API 653 deals with larger welded tanks, normally built to API 650, with formal methods for shell, floor and settlement evaluation. A crude terminal with field-erected tanks belongs under the second. A battery with 400 bbl shop tanks usually belongs under the first.\u003c/p>\u003cp>Do not borrow an interval from one to satisfy the other. Get the current edition and copy its intervals and personnel requirements into the program with the clause number. This page leaves those numbers out because the current text could not be confirmed from a public source. The Steel Tank Institute standard SP001 is another choice for shop-built tanks, and the SPCC plan should name whichever one the certifying engineer accepted.\u003c/p>\u003cp>A larger welded tank also needs settlement survey points, roof and seal checks and a defined out-of-service interval. More on code selection is in the \u003ca href=\"/api-codes\">API codes section\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Hatch gauging is the most dangerous minute of the round",
      "html": "\u003cp>OSHA and NIOSH warn that opening a thief hatch can release hydrocarbon vapour in amounts that cause collapse and death, along with low oxygen and fire risk. Their review covered nine worker deaths from 2010 to 2014, and all of those workers were alone.\u003c/p>\u003cul>\u003cli>Gauge and sample without opening the hatch where equipment allows.\u003c/li>\u003cli>Do not gauge or sample alone. The second person stays outside the vapour area.\u003c/li>\u003cli>Wear a calibrated multi-gas and oxygen monitor, and stand upwind.\u003c/li>\u003cli>Remember that filter respirators do not protect against light hydrocarbon vapour or lack of oxygen.\u003c/li>\u003c/ul>\u003cp>An inspector who only needs roof thickness has no reason to open the hatch. Write that into the job plan.\u003c/p>"
    },
    {
      "heading": "What goes in the file, and what happens to a finding",
      "html": "\u003ctable>\u003ccaption>Finding, first response and close-out evidence\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>First response\u003c/th>\u003cth>Evidence that closes it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Weep at a seam or nozzle\u003c/td>\u003ctd>Lower the level below it, contain, repair under permit\u003c/td>\u003ctd>Repair record, leak test result, new readings nearby\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wall below the set limit\u003c/td>\u003ctd>Restrict level or remove from service; engineer reviews\u003c/td>\u003ctd>Calculation, area scan map, decision signed and dated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Low corner of berm\u003c/td>\u003ctd>Rebuild to design height\u003c/td>\u003ctd>Measured height at the low point, photo with scale\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vent blocked or hatch not sealing\u003c/td>\u003ctd>Clear or replace; check for roof buckling\u003c/td>\u003ctd>Device tag, set point, date tested\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tilt or settlement\u003c/td>\u003ctd>Stop filling, survey levels, check attached pipe\u003c/td>\u003ctd>Level survey and engineer comment\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Each tank needs an identity number that never changes, even when the tank is moved to another lease. Moved tanks are the main reason thickness histories turn into nonsense. Keep the drawing of reading points, the gauge serial number, the calibration block used, the technician certification and the photos with that number.\u003c/p>\u003cp>A visual round can say a tank looked sound on a given day. A shell survey can say the measured points were above a limit. Neither can say the floor is good. If the record admits that gap, the next person knows what to open first. The \u003ca href=\"/guides/oil-gas-inspection-work-package\">work package guide\u003c/a> shows how to scope that entry.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How often should a lease tank battery be inspected?",
      "a": "Pumpers should check it on each visit. A documented visual round needs a fixed schedule written in the SPCC plan. Thickness and internal intervals should come from the tank standard the site has adopted, measured corrosion rate and the consequence of a leak."
    },
    {
      "q": "Does API 653 apply to 400 barrel production tanks?",
      "a": "Usually not. API 653 is aimed at larger welded tanks built to API 650 or its predecessor. API 12R1 was written for tanks in production service. Check the scope of the current edition and what your SPCC plan and state agency require."
    },
    {
      "q": "Can a tank floor be inspected without emptying the tank?",
      "a": "Not with ordinary thickness gauging from outside. Some screening methods work from the tank edge or listen for active leaks, but they do not give pit depths. A reliable floor result means cleaning the tank, entering it and scanning the plate."
    },
    {
      "q": "What size must the berm be?",
      "a": "For production tank batteries, 40 CFR 112.9 asks for the entire capacity of the largest single container plus freeboard for precipitation. Work it out from measured dimensions, take off the space filled by other tanks, and use the lowest point of the berm."
    },
    {
      "q": "Why is the tank roof often thinner than the shell?",
      "a": "Wet vapour condenses on the cool steel under the roof. With hydrogen sulphide, carbon dioxide or oxygen present, that film is corrosive, and the roof plate is often thin to begin with. Never step on a roof whose thickness is unknown."
    },
    {
      "q": "Do fibreglass water tanks need inspection?",
      "a": "Yes. They do not rust, but they crack at nozzles, craze on the surface and fail from impact or poor bedding. Inspect visually for damp patches, white stress marks and pipe loads on fittings. Follow the maker for any further testing."
    }
  ],
  "related": [
    "/sectors/separator-and-knockout-drum-inspection",
    "/sectors/lact-skid-and-meter-prover-inspection",
    "/upstream"
  ],
  "references": [
    {
      "label": "40 CFR 112.9, SPCC requirements for onshore oil production facilities",
      "url": "https://www.law.cornell.edu/cfr/text/40/112.9"
    },
    {
      "label": "EPA SPCC guidance for regional inspectors, chapter 7: inspection, evaluation and testing",
      "url": "https://www.epa.gov/sites/default/files/2014-04/documents/7_inspectionsevaluation_testing_2014.pdf"
    },
    {
      "label": "API 12R1 title and scope, tanks in production service",
      "url": "https://knowledge.bsigroup.com/products/recommended-practice-for-setting-maintenance-inspection-operation-and-repair-of-tanks-in-production-service-1"
    },
    {
      "label": "OSHA and NIOSH hazard alert on manual tank gauging and sampling",
      "url": "https://osha.gov/Publications/OSHA3843.pdf"
    },
    {
      "label": "API 653, 2003 public copy (older edition)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.653.2003.pdf"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://oil-gas-inspection-guide.vercel.app/sectors/lease-tank-battery-inspection-program" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://oil-gas-inspection-guide.vercel.app/sectors/lease-tank-battery-inspection-program", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
