// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "oil-gas-inspection-guide",
  "path": "/sectors/wellhead-inspection-and-pressure-testing",
  "title": "Wellhead Inspection and Pressure Testing: Field Guide",
  "description": "What to check on a surface wellhead and tree, how valve leak tests and annulus checks work, how to calculate a leak rate, and what the test record needs.",
  "h1": "Wellhead inspection and pressure testing on producing wells",
  "summary": "Inspecting a producing wellhead means answering three questions: is the pressure envelope sound, do the valves seal, and are the annuli behaving? Visual and thickness checks answer the first, valve leak tests the second, and annulus pressure trends the third. A pressure test alone proves only that the tested parts held on that day.",
  "offer": "inspection",
  "handoff": "Call for outside inspection when a tree or spool needs body thickness, hardness or crack testing, or when sour service history is unknown. Valve repair, lubricator work and any test above working pressure belong to the wellhead maker or a pressure control crew.",
  "sections": [
    {
      "heading": "Three questions, three kinds of check",
      "html": "\u003cp>The person this page has in mind is a well integrity technician or production supervisor with a list of wells and one day on each pad. Doing everything on every well is not possible. Matching each check to the question it answers is.\u003c/p>\u003ctable>\u003ccaption>What each check proves\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Check\u003c/th>\u003cth>A pass means\u003c/th>\u003cth>It does not mean\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Is the metal sound?\u003c/td>\u003ctd>Visual, thickness, surface crack testing\u003c/td>\u003ctd>No loss or cracking found where the test was applied\u003c/td>\u003ctd>Hidden seal areas and ring grooves are sound\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Do the barriers seal?\u003c/td>\u003ctd>Leak test of each valve in the flow direction\u003c/td>\u003ctd>Leakage under the set limit at that pressure\u003c/td>\u003ctd>The valve will close under full flow\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is the well behind it healthy?\u003c/td>\u003ctd>Annulus pressure readings and bleed-down\u003c/td>\u003ctd>Pressure explained by temperature or known cause\u003c/td>\u003ctd>Casing below ground is free of corrosion\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Write those limits on the form. Much confusion after a leak comes from someone reading \"tested OK\" as an answer to all three.\u003c/p>"
    },
    {
      "heading": "How a surface wellhead goes together",
      "html": "\u003cp>Read it from the ground up. A casing head sits on the surface casing. One or more casing spools stack on top, each carrying a hanger for the next string. The tubing head holds the tubing hanger. Above that is the tree: lower master valve, upper master valve, a cross or tee, wing valves, a choke, and a swab valve under the tree cap. One of the valves, often the upper master, may be an actuated surface safety valve, or SSV.\u003c/p>\u003cp>Metal ring gaskets seal the flanges. Elastomer and metal seals inside the spools separate one annulus from the next. Test ports in the flanges let a crew apply pressure between two seals. Those internal seals cannot be seen, so the port and the annulus gauge are the only windows on them.\u003c/p>\u003cp>API Specification 6A covers the design and marking of this equipment. The nameplate should show the size, rated working pressure, temperature class, material class and product specification level. Rated pressures in the older public copy of the document step from 2,000 through 3,000, 5,000, 10,000 and 15,000 to 20,000 psi. The assembly is only as strong as its lowest-rated part, so a 3,000 psi companion flange on a 5,000 psi tree sets the limit.\u003c/p>"
    },
    {
      "heading": "Damage: where to put your eyes and your probe",
      "html": "\u003cul>\u003cli>\u003cstrong>Casing at ground level.\u003c/strong> Water stands in cellars. Loss at the air and soil line is the classic hidden defect because the cellar is flooded or full of gravel on inspection day. Pump it out first.\u003c/li>\u003cli>\u003cstrong>Choke body and the pipe just after it.\u003c/strong> Sand and high velocity cut metal here. The first elbow downstream suffers the same way.\u003c/li>\u003cli>\u003cstrong>Lower side of the wing and flow cross.\u003c/strong> Wet gas with carbon dioxide grooves the bottom of horizontal bores.\u003c/li>\u003cli>\u003cstrong>Ring grooves.\u003c/strong> Corrosion or a wash-out across the sealing face shows up only when the joint is parted.\u003c/li>\u003cli>\u003cstrong>Bolting.\u003c/strong> Rusted studs, short thread engagement, mixed grades, and hard bolts wetted by leaking sour gas.\u003c/li>\u003cli>\u003cstrong>Small fittings.\u003c/strong> Needle valves, gauge tappings and grease fittings leak more often than flanges do, and vibration cracks them at the thread.\u003c/li>\u003c/ul>\u003cp>Wells on artificial lift add another cause. A pumping unit that is out of line moves the stuffing box sideways on every stroke and works the connection below it. Look for polished metal and a wandering rod before blaming the packing.\u003c/p>"
    },
    {
      "heading": "Reading a nameplate for sour service",
      "html": "\u003cp>H2S can crack hard or highly stressed steel at pressures well under the rating. The material class on the plate tells you whether the wetted parts were chosen with that in mind.\u003c/p>\u003ctable>\u003ccaption>Material class letters in the 2004 public copy of API 6A\u003c/caption>\u003cthead>\u003ctr>\u003cth>Class\u003c/th>\u003cth>Service named\u003c/th>\u003cth>Body and bonnet material\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>AA, BB, CC\u003c/td>\u003ctd>General\u003c/td>\u003ctd>AA carbon or low-alloy steel; BB the same with stainless pressure-controlling parts; CC stainless\u003c/td>\u003c/tr>\u003ctr>\u003ctd>DD, EE, FF\u003c/td>\u003ctd>Sour\u003c/td>\u003ctd>Same order of materials, with sour service limits applied\u003c/td>\u003c/tr>\u003ctr>\u003ctd>HH\u003c/td>\u003ctd>Sour\u003c/td>\u003ctd>Corrosion-resistant alloy on wetted surfaces\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>For the sour classes the document points to NACE MR0175. The table comes from an older edition; API has issued newer ones with errata, so check the current text before buying or re-certifying. Two field lessons follow. A well that turned sour after waterflooding may still carry general-service equipment. And a repaired valve may have the right body plate but the wrong stem or bolts, so ask for the repair traveller as well.\u003c/p>\u003cp>Portable hardness testing can help to sort unknown parts. It is a screening tool on a prepared spot, sensitive to surface condition, and should not be used alone to accept a part for sour duty.\u003c/p>"
    },
    {
      "heading": "Testing valves in service, step by step",
      "html": "\u003cp>A closed-in valve test uses the well as the pressure source. No pump is needed. The order below suits an ordinary flowing well with an SSV; the site procedure has priority.\u003c/p>\u003col>\u003cli>Agree the plan with the control room and confirm that nearby shutdown systems are not bypassed by accident.\u003c/li>\u003cli>Record flowing tubing pressure, temperature and all annulus pressures.\u003c/li>\u003cli>Close the SSV by its normal trip signal, not by hand. Time the closure.\u003c/li>\u003cli>Shut the wing valve, then bleed the space between them to a low, safe pressure through a proper vent or drain.\u003c/li>\u003cli>Close the bleed and watch the trapped space. Rising pressure is leakage through the upstream valve.\u003c/li>\u003cli>Log pressure and time until the trend is clear, then restore the well in reverse order.\u003c/li>\u003c/ol>\u003cp>Test each valve alone. If the master and the SSV are both closed, a good master hides a bad SSV. A manual master valve should be kept for emergencies and tests, not used to start and stop the well, because wear on its seats removes the last easy barrier on surface.\u003c/p>"
    },
    {
      "heading": "Worked example: turning pressure build-up into a leak rate",
      "html": "\u003cp>Leak limits are often stated as gas flow, but the gauge shows pressure. For a fixed volume at steady temperature, a rough conversion is: leak rate = pressure rise × volume ÷ (14.7 × minutes). Pressure is in psi, volume in cubic feet and the answer in standard cubic feet per minute, written scf/min. It ignores gas compressibility.\u003c/p>\u003ctable>\u003ccaption>Two illustrative tests\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Trapped tree volume\u003c/th>\u003cth>Tubing above a downhole valve\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Volume\u003c/td>\u003ctd>3.0 cu ft\u003c/td>\u003ctd>5,000 ft of 2.441 in bore = 162.5 cu ft\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pressure rise\u003c/td>\u003ctd>100 psi\u003c/td>\u003ctd>60 psi\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time\u003c/td>\u003ctd>10 min\u003c/td>\u003ctd>30 min\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Leak rate\u003c/td>\u003ctd>100 × 3.0 ÷ 147 = 2.0 scf/min\u003c/td>\u003ctd>60 × 162.5 ÷ 441 = 22.1 scf/min\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The smaller pressure rise is the larger leak. That is why a rule such as \"no more than so many psi in so many minutes\" means nothing until the volume is stated.\u003c/p>\u003cp>For comparison, US offshore rules in 30 CFR 250.880 set 15 scf/min of gas or 400 cc/min of liquid as the limit for a surface-controlled subsurface safety valve on a dry tree. The second example would fail. The same section treats a surface safety valve more strictly: any gas or liquid flow seen in the leakage test means repair or replacement.\u003c/p>"
    },
    {
      "heading": "Offshore test frequencies as a yardstick",
      "html": "\u003cp>Onshore rules vary by state and country, and many are silent on frequency. The US outer continental shelf rule is public and exact, so it makes a useful benchmark. It does not bind an onshore lease.\u003c/p>\u003ctable>\u003ccaption>Selected intervals from 30 CFR 250.880\u003c/caption>\u003cthead>\u003ctr>\u003cth>Device\u003c/th>\u003cth>Interval\u003c/th>\u003cth>Upper limit between tests\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Surface safety valve\u003c/td>\u003ctd>Each calendar month\u003c/td>\u003ctd>6 weeks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flowline check valve (FSV)\u003c/td>\u003ctd>Each calendar month\u003c/td>\u003ctd>6 weeks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Surface-controlled subsurface safety valve, dry tree\u003c/td>\u003ctd>Twice a year, and at installation\u003c/td>\u003ctd>6 months\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Subsurface-controlled valve in a landing nipple\u003c/td>\u003ctd>Pulled and inspected yearly\u003c/td>\u003ctd>12 months\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pressure safety valve\u003c/td>\u003ctd>Yearly\u003c/td>\u003ctd>12 months\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A subsurface safety valve, or SSSV, is a separate barrier set down the tubing. It closes if surface control is lost. Because it sits thousands of feet away, the trapped volume is large and a slow leak needs a long hold to see. Wells that flow naturally, sit near homes or stand in flood areas deserve this testing whether or not a rule asks for it.\u003c/p>"
    },
    {
      "heading": "Annulus pressure: heat, leak or gas migration?",
      "html": "\u003cp>A gauge reading on a casing annulus has three common explanations. Fluid warms and expands after start-up. A seal or tubing connection leaks. Or gas moves up behind the cement. A bleed-down sorts them.\u003c/p>\u003cul>\u003cli>Pressure bleeds to zero in moments and stays there: most likely heat. Expect it to return after a restart and then level off.\u003c/li>\u003cli>Pressure bleeds off, then climbs back to the same level over hours or days: a leak or migration path is feeding it.\u003c/li>\u003cli>Pressure will not bleed to zero through a small needle valve: the feed is strong. Stop, close in and call the well engineer.\u003c/li>\u003c/ul>\u003cp>Record what came out: gas, oil, brine or nothing. Do not bleed again and again to make the number look good. Each cycle can draw fresh corrosive gas or mud into the annulus. API publishes RP 90-2 for annular casing pressure on onshore wells, and federal offshore rules require its own management program. Neither replaces the pressure limit that the engineer sets for each string.\u003c/p>"
    },
    {
      "heading": "Shop and installation pressure tests are a different job",
      "html": "\u003cp>New or repaired equipment gets a body test above its rated pressure at the maker or repair shop, and seat tests at rated pressure. The multiples and hold times belong to the edition ordered against, so take them from there. This page does not quote them, as the current text was not available to check.\u003c/p>\u003cp>At site, connections broken during installation or repair are tested to the pressure in the well program, not above the rating of the weakest part. Good practice includes these points:\u003c/p>\u003cul>\u003cli>Use liquid wherever possible. Compressed gas stores far more energy, and a fitting that lets go becomes a projectile.\u003c/li>\u003cli>Get rid of trapped air. A springy, slowly rising chart usually means air is still in the system.\u003c/li>\u003cli>Let temperature settle. A small, liquid-full volume in sunlight can gain pressure while leaking.\u003c/li>\u003cli>Test between hanger seals through the port, but first find out whether the pressure can collapse the casing or hanger neck below it.\u003c/li>\u003cli>Keep people out of the line of fire, and never tighten a fitting under pressure.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Thickness and crack testing on trees",
      "html": "\u003cp>Tree bodies are thick forgings or castings with curved surfaces and changing sections. Spot readings are honest only at places where the inside and outside are near parallel. Ask the maker for the drawing, choose repeatable points on the outlet necks and flow cross, and avoid guessing a minimum wall from the outside shape.\u003c/p>\u003cp>Pipe after the choke is easier and usually more urgent. Scan the outer bend of the first elbows and the area just past each weld. For cracks, magnetic particle testing suits ferritic bodies, studs and welded attachments once paint and grease are removed. Penetrant testing suits stainless parts. Neither sees a crack in the bore.\u003c/p>\u003cp>Casing at the cellar needs cleaning, then readings all the way round. Pits deeper than the gauge can follow call for a pit gauge or a mechanical cast. A well engineer, not the inspector, decides whether the remaining wall still carries the string weight and pressure.\u003c/p>"
    },
    {
      "heading": "A record another person can use",
      "html": "\u003cp>A complete test sheet holds the well name and number, valve position and serial number, direction of pressure, upstream and downstream pressure at the start, the volume tested, a time and pressure log, the gauge serial number and calibration date, the limit used and where that limit came from. Add the result and who accepted it.\u003c/p>\u003cp>For failed valves, state what was done the same day. Greasing a valve until it passes is a temporary measure; record the grease type and quantity, set a retest date and raise the repair. If a barrier is out of action, note which barriers remain and who agreed to continue production.\u003c/p>\u003cp>Link the wellhead sheet to the flowline and vessel records. A sudden drop in choke body thickness is an early warning for the \u003ca href=\"/sectors/separator-and-knockout-drum-inspection\">separator downstream\u003c/a>. The \u003ca href=\"/upstream\">upstream section\u003c/a> has the wider picture, and the \u003ca href=\"/tools/oil-gas-inspection-work-package\">work package tool\u003c/a> can hold the scope.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How often should wellhead valves be tested?",
      "a": "Follow the regulator and company standard for the location. As a public benchmark, US offshore rules require surface safety valves to be tested each calendar month, with no more than six weeks between tests. Many onshore operators set intervals by well pressure, sour content and what lies nearby."
    },
    {
      "q": "What is an acceptable leak rate for a wellhead valve?",
      "a": "It depends on the valve and the rule. In 30 CFR 250.880, any observed flow fails a surface safety valve, while a surface-controlled subsurface valve is allowed up to 15 scf/min of gas or 400 cc/min of liquid. State the limit and its source on the form."
    },
    {
      "q": "Is a wellhead pressure test the same as an inspection?",
      "a": "No. A test shows that parts held pressure at that moment. It does not measure wall loss, find cracks that have not leaked or show whether material suits sour service. Use both, and record them separately."
    },
    {
      "q": "Can wellhead wall thickness be measured from outside?",
      "a": "At chosen places, yes. Outlet necks and pipe near the choke give useful readings. Complex forged shapes, seal pockets and ring grooves do not. Those need dimensional checks when the equipment is taken apart."
    },
    {
      "q": "What does pressure on a casing annulus mean?",
      "a": "It may be simple warming, a leaking seal or tubing joint, or gas moving behind cement. A controlled bleed-down with a recorded recovery period helps to tell them apart. A pressure that returns needs review by a well engineer."
    },
    {
      "q": "Who should remove or repair a leaking tree valve?",
      "a": "A wellhead service crew with the right barriers in place. The inspector finds and records the leak, confirms its location and stops there. Working on a live tree without two proven barriers is a well control matter."
    }
  ],
  "related": [
    "/sectors/separator-and-knockout-drum-inspection",
    "/upstream",
    "/guides/oil-gas-inspection-work-package"
  ],
  "references": [
    {
      "label": "30 CFR 250.880, production safety system testing",
      "url": "https://www.ecfr.gov/current/title-30/chapter-II/subchapter-B/part-250/subpart-H/subject-group-ECFRd6f3599c4b4b0b8/section-250.880"
    },
    {
      "label": "API Spec 6A, current edition notice",
      "url": "https://www.api.org/products-and-services/standards/important-standards-announcements/spec-6a"
    },
    {
      "label": "API Spec 6A, 2004 public copy (older edition)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.6a.2004.pdf"
    },
    {
      "label": "Annular casing pressure management for offshore wells, federal rule 2010",
      "url": "https://www.govinfo.gov/content/pkg/FR-2010-05-04/pdf/2010-10291.pdf"
    },
    {
      "label": "API RP 90-2, annular casing pressure for onshore wells",
      "url": "https://standards.globalspec.com/std/10006538/api-rp-90-2"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://oil-gas-inspection-guide.vercel.app/sectors/wellhead-inspection-and-pressure-testing" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://oil-gas-inspection-guide.vercel.app/sectors/wellhead-inspection-and-pressure-testing", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
