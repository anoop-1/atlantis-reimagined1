// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "heat-exchanger-ndt",
  "path": "/tubes/cleaning-tubes-before-ndt-why-it-decides-everything",
  "title": "Cleaning Heat Exchanger Tubes Before NDT: How Clean Is Enough",
  "description": "How clean tubes must be for IRIS, eddy current and remote field testing, how to prove it with trial tubes, and how leftover scale hides real wall loss.",
  "h1": "Tube cleaning before inspection: set the standard, then prove it",
  "summary": "Clean to suit the inspection method, not to suit heat transfer. IRIS needs a bore close to bare metal, filled with clean water. Eddy current and remote field probes accept thin, nonmagnetic residue, provided the correct size probe passes freely. Prove the cleaning on a few trial tubes with the real probe before the cleaning crew leaves.",
  "offer": "consulting",
  "handoff": "Ask for independent help when cleaning and inspection sit in separate contracts, when earlier campaigns lost many tubes to dirt, or when a cleaning method could damage the tube metal.",
  "sections": [
    {
      "heading": "Why a tube that flows well can still be too dirty",
      "html": "\u003cp>Operations judge cleaning by pressure drop and heat transfer. A tube can pass both checks with a hard film of scale around the bore. An inspection probe is less forgiving. It has to slide at steady speed, stay centred and read the metal through whatever is left.\u003c/p>\u003cp>So the cleaning contract needs its own acceptance test, written by whoever will inspect. “Hydroblast all tubes” describes an activity. “A 19.6 mm gauge passes the full length and IRIS shows a steady outside-wall echo on ten trial tubes” describes a result. Only the second one can be accepted or rejected.\u003c/p>"
    },
    {
      "heading": "The standard for each method",
      "html": "\u003ctable>\u003ccaption>Cleaning target by inspection method\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Bore condition needed\u003c/th>\u003cth>What dirt does\u003c/th>\u003cth>Water\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>IRIS\u003c/td>\u003ctd>Near bare metal, no loose flakes\u003c/td>\u003ctd>Scatters the beam, breaks up echoes, stalls the turbine\u003c/td>\u003ctd>Must be flooded; filtered supply\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ECT bobbin\u003c/td>\u003ctd>Probe of the planned size passes freely; no metal debris\u003c/td>\u003ctd>Forces a smaller probe, adds lift-off noise\u003c/td>\u003ctd>Not needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ECT array\u003c/td>\u003ctd>As bobbin, with even contact around the bore\u003c/td>\u003ctd>Lifts individual coils and leaves blind strips\u003c/td>\u003ctd>Not needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Remote field\u003c/td>\u003ctd>Free passage, no magnetic scale or iron fines\u003c/td>\u003ctd>Speed jerks, false changes in signal\u003c/td>\u003ctd>Not needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic flux leakage\u003c/td>\u003ctd>Close fit, smooth travel\u003c/td>\u003ctd>Sensors lift; magnet collects debris\u003c/td>\u003ctd>Not needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Borescope\u003c/td>\u003ctd>Visible metal surface\u003c/td>\u003ctd>Hides pits completely\u003c/td>\u003ctd>Drain; no fog on the lens\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The equipment makers support the split. Eddyfi says of IRIS that dirty tubes change the angle at which the beam strikes, and that deposits cause false signals. The American Welding Society’s inspection magazine lists heavy pre-cleaning among the main drawbacks of IRIS. None of this makes electromagnetic methods immune to dirt. They fail in a quieter way, by losing small signals in noise.\u003c/p>"
    },
    {
      "heading": "Worked example: what a smaller probe costs you",
      "html": "\u003cp>Fill factor compares the probe with the bore. It is commonly worked out as the square of probe diameter over tube inside diameter. A POWER magazine article advises a target of 85 percent or higher for eddy current, and says remote field work commonly runs at 60 to 70 percent.\u003c/p>\u003cp>Example: a tube with 25.4 mm outside diameter and 2.11 mm wall has a bore of 25.4 − 2 × 2.11 = 21.18 mm.\u003c/p>\u003ctable>\u003ccaption>Example: fill factor in the 21.18 mm bore\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Clear bore\u003c/th>\u003cth>Largest usable probe\u003c/th>\u003cth>Fill factor against the metal\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Clean\u003c/td>\u003ctd>21.18 mm\u003c/td>\u003ctd>19.6 mm\u003c/td>\u003ctd>(19.6 ÷ 21.18)² = 86%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>0.8 mm scale all round\u003c/td>\u003ctd>19.58 mm\u003c/td>\u003ctd>18.5 mm\u003c/td>\u003ctd>(18.5 ÷ 21.18)² = 76%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1.5 mm scale all round\u003c/td>\u003ctd>18.18 mm\u003c/td>\u003ctd>17.0 mm\u003c/td>\u003ctd>(17.0 ÷ 21.18)² = 64%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Some texts, including that article, work with the plain ratio of diameters, which gives higher numbers: 93, 87 and 80 percent for the same three probes. Ask which definition a supplier uses before comparing figures. By either one, a millimetre or so of scale takes away the margin. The crew can still collect data for every tube. The files will look complete. What has gone is sensitivity to small pits, and that loss will not show unless the reference tube is run again with the smaller probe.\u003c/p>"
    },
    {
      "heading": "Worked example: scale that reads as steel",
      "html": "\u003cp>IRIS measures time and turns it into thickness using the speed of sound in the tube. If hard scale sticks tightly to the bore, the first echo may come from the scale surface. The instrument then counts scale as metal.\u003c/p>\u003cp>Example, with assumed values: steel sound speed 5,900 m/s, scale 4,000 m/s, scale thickness 0.5 mm. The extra reading is 0.5 × 5,900 ÷ 4,000 = 0.74 mm. On a 2.11 mm wall, that is 0.74 ÷ 2.11 = 35 percent. A tube with 35 percent loss under the scale could be reported at full thickness.\u003c/p>\u003cp>Scale speed is rarely known, so do not try to correct for it. Treat the calculation as the reason to remove hard scale. A warning sign is wall that reads thicker than the mill could have supplied, or an inside surface that looks smoother and smaller than nominal. This error is on the unsafe side, unlike most dirt problems, which simply lose the reading.\u003c/p>"
    },
    {
      "heading": "Choosing a cleaning method without damaging the tube",
      "html": "\u003ctable>\u003ccaption>Cleaning options and side effects\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Works on\u003c/th>\u003cth>Watch for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>High-pressure water lance\u003c/td>\u003ctd>Mud, soft scale, many process deposits\u003c/td>\u003ctd>Lance ejection, missed length beyond the stroke, erosion if held still\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rotary water nozzle\u003c/td>\u003ctd>Harder scale\u003c/td>\u003ctd>Uneven strips if fed too fast\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shot scrapers or projectiles\u003c/td>\u003ctd>Condenser films and light scale\u003c/td>\u003ctd>Wear of the scraper, one stuck in a dented tube\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Brushes\u003c/td>\u003ctd>Soft film\u003c/td>\u003ctd>Bristles left in the bore, wrong brush metal on stainless\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Drill or cutter\u003c/td>\u003ctd>Plugged tubes\u003c/td>\u003ctd>Scoring that later looks like wall loss\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chemical\u003c/td>\u003ctd>Known scale of known chemistry\u003c/td>\u003ctd>Metal attack, trapped acid in crevices, waste\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dry ice or abrasive blast\u003c/td>\u003ctd>Hard or dry-only cases\u003c/td>\u003ctd>Polishing away corrosion evidence, media left inside\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Get the deposit analysed before choosing. Water that is harmless in carbon steel may be a problem in austenitic stainless steel if it carries chlorides and is left to dry in the tubes, so check water quality limits with the owner’s materials engineer. Mechanical cutters and lances leave marks. If a new scratch pattern appears in the inspection data, compare its spacing with the tool.\u003c/p>\u003cp>Match the direction of cleaning to the drain path. Pushing sludge towards a closed channel end only moves it into the lower tubes. On U-tube bundles, find out whether the lance can pass the bend at all. If it cannot, each leg is cleaned from its own end and the bend itself stays unproven, so the report should name that zone.\u003c/p>\u003cp>Take photographs and a deposit sample before cleaning starts. The place, colour and layers of the deposit are evidence of what has been happening. Once washed away, that evidence cannot be recovered, and the \u003ca href=\"/tubes/fouling-vs-corrosion-tube-signal-interpretation\">signal analyst\u003c/a> will wish somebody had kept it.\u003c/p>"
    },
    {
      "heading": "Prove it on trial tubes",
      "html": "\u003col>\u003cli>Pick ten or so tubes: inlet and outlet, top and bottom rows, one near a baffle cut, one that was partly blocked.\u003c/li>\u003cli>Clean them with the exact pressure, nozzle, feed speed and number of passes proposed for the bundle.\u003c/li>\u003cli>Flush each tube until the water runs clear, and check what comes out.\u003c/li>\u003cli>Pass a gauge of the inspection probe’s size through the full length.\u003c/li>\u003cli>Look along the bore with a borescope and photograph what remains.\u003c/li>\u003cli>Run the real probe. For IRIS, look for steady echoes from both surfaces. For eddy current, compare noise with the reference tube.\u003c/li>\u003cli>Fix the settings, sign the trial record and only then clean the rest.\u003c/li>\u003c/ol>\u003cp>Do this at the start of the job, while pumps and crew are present. The trial often changes the plan: slower feed, a second pass from the other end, or a different nozzle. If two of the ten trial tubes fail, do not simply re-clean those two and carry on. Find out why, change the settings and try ten fresh tubes, since the same fault would otherwise repeat across the whole bundle. The trial may also show that IRIS is not realistic in this bundle and that a remote field screen makes better use of the time.\u003c/p>"
    },
    {
      "heading": "Holding quality through the shift",
      "html": "\u003cp>Results drift as nozzles wear and crews change. Set a check after a fixed number of tubes and at each shift change: gauge one tube, view another. Mark cleaned tubes on a board or map so nobody relies on memory. Use the same tube numbers as the inspection plan, counted from the same end. Clean both ends of the job, including the tubesheet face, since debris there gets pushed into finished tubes.\u003c/p>\u003cp>Start inspection soon after cleaning. Carbon steel begins to rust when wet, and an overnight film of loose rust can upset IRIS. Do not blow tubes with dirty plant air. If tubes must stand, agree on a dry-out or re-flush step.\u003c/p>\u003cp>Agree on the waiting time as well. Inspection crews standing by for clean tubes, or cleaning crews called back after leaving, are the usual sources of dispute. A buffer of finished tubes, perhaps half a shift of scanning, keeps both groups moving without leaving wet carbon steel open for days.\u003c/p>\u003cp>Keep a rejection loop that is simple enough to use at night. The inspection crew tags a tube as “dirt”, “blocked” or “dented”. The cleaning crew re-cleans only the first group, clears the second with approval and leaves the third alone. Forcing a cutter through a dent can turn a sound tube into a leaker.\u003c/p>"
    },
    {
      "heading": "Working safely around lances",
      "html": "\u003cp>A high-pressure jet can cut through skin and drive water and dirt deep into the body. The wound may look small. Treat every suspected injection as a hospital emergency.\u003c/p>\u003cp>Safe Work Australia’s guide on high-pressure jetting picks out tube cleaning as hazardous because the nozzle is on a flexible hose the operator cannot fully control. Its advice for exchangers includes an anti-withdrawal device at the tube end, hose marks to show the nozzle is near the exit, a hold-to-run foot control, shields at the far end and a physical barrier with controlled entry. It also warns that a nozzle and hose larger than two-thirds of the bore can act like a piston and be pushed back at the operator. Mechanical lance handling takes the person further from the hazard and usually gives more even feed as well.\u003c/p>"
    },
    {
      "heading": "Records that protect the inspection result",
      "html": "\u003cp>Keep one sheet per bundle. It should link cleaning to data, so a later reader can tell whether a blank or noisy area was dirt or damage.\u003c/p>\u003cul>\u003cli>Deposit description, sample number and photographs before cleaning.\u003c/li>\u003cli>Method, pressure, nozzle, feed speed, passes and direction.\u003c/li>\u003cli>Trial tube numbers, gauge size, pictures and accepted probe signal.\u003c/li>\u003cli>Tubes re-cleaned, with the reason and the result of the second scan.\u003c/li>\u003cli>Tubes left blocked or dirty, shown on the map as not inspected.\u003c/li>\u003cli>Probe diameter actually used, if it differs from the plan.\u003c/li>\u003c/ul>\u003cp>That last group on the map matters most. A blocked tube is an unknown, not a pass. The owner can plug it, clear it or accept the gap, but should make that choice knowingly. If more tubes are lost than the plan allows, revisit the sample before the crew leaves, using the \u003ca href=\"/tools/tube-inspection-scope-comparison\">scope comparison tool\u003c/a> to show what coverage is left.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "What water pressure should be specified?",
      "a": "There is no single figure. Deposit, nozzle, flow, distance and feed speed all matter. Specify the condition of the bore and let the trial tubes settle the pressure, inside the limits of the equipment and tube metal."
    },
    {
      "q": "Can eddy current be run on tubes that have not been cleaned?",
      "a": "Sometimes, as a rough screen on lightly fouled nonmagnetic tubes. State the smaller probe, higher noise and loss of small-pit detection in the report, and do not compare the numbers directly with a clean campaign."
    },
    {
      "q": "Does the outside of the tube need cleaning too?",
      "a": "For bore probes, usually not for access. Outside deposits can still affect signals, and conductive or magnetic ones matter most. IRIS reads the outer metal surface, so thick bonded scale outside can weaken or confuse that echo."
    },
    {
      "q": "How is a clean tube proved without special equipment?",
      "a": "A gauge plug and a borescope prove passage and appearance. They do not prove signal quality. The planned inspection probe is still the final check, at least on the trial tubes."
    },
    {
      "q": "Could cleaning cause leaks?",
      "a": "It can uncover them. Scale may have been sealing a hole. Cleaning can also damage thin tubes if tools are forced. Record leaks found straight after cleaning separately, and inspect the neighbours."
    },
    {
      "q": "Who should accept the cleaning?",
      "a": "The inspection lead, with the owner’s representative, against the trial result. If the cleaning contractor signs off its own work by run time or tube count, nobody has tested whether the bore is ready."
    }
  ],
  "related": [
    "/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision",
    "/tubes/fouling-vs-corrosion-tube-signal-interpretation",
    "/tools/tube-inspection-scope-comparison"
  ],
  "references": [
    {
      "label": "POWER magazine: eddy current tube inspections",
      "url": "https://www.powermag.com/eddy-current-tube-inspections-efficiently-find-defects/?pagenum=1"
    },
    {
      "label": "Eddyfi application note: IRIS testing of heat exchanger tubes",
      "url": "https://eddyfi.com/en/appnote/high-performance-iris-testing-of-heat-exchanger-tubes"
    },
    {
      "label": "American Welding Society, Inspection Trends: ferrous heat exchanger inspection",
      "url": "https://www.aws.org/magazines-and-media/inspection-trends/it-aug-feat-01/"
    },
    {
      "label": "Safe Work Australia: guide for managing risks from high pressure water jetting",
      "url": "https://www.safeworkaustralia.gov.au/system/files/documents/1702/guide-managing-high-pressure-water-jetting.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://heat-exchanger-ndt.vercel.app/tubes/cleaning-tubes-before-ndt-why-it-decides-everything" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://heat-exchanger-ndt.vercel.app/tubes/cleaning-tubes-before-ndt-why-it-decides-everything", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
