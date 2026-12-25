// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "lng-inspection-hub",
  "path": "/guides/lng-vaporizer-and-srv-inspection-program",
  "title": "LNG Vaporizer Inspection and Safety Relief Valve Test Program",
  "description": "Inspection plan for open rack, submerged combustion, fluid and ambient LNG vaporizers, with relief valve test dates worked out and a heat balance check.",
  "h1": "LNG vaporizer and safety relief valve inspection program",
  "summary": "Plan vaporizer inspection by type, because each one fails on its warm side in a different way: coating and tube loss on open rack units, bath chemistry on submerged combustion units, tube leaks on fluid units and weld cracking on ambient units. Test relief valves on a dated schedule, record the as-found opening pressure first, and link both to one shutdown.",
  "offer": "inspection",
  "handoff": "Outside support makes sense for eddy current testing of exchanger tubes, thickness surveys on finned panels, and review of relief valve results that fall outside tolerance. Have tube counts, materials, coating records and as-found certificates ready.",
  "faq": [
    {
      "q": "How often must LNG relief valves be tested in the United States?",
      "a": "For facilities under 49 CFR Part 193, once each calendar year with no more than 15 months between tests. Seasonal vaporization and liquefaction systems are checked before each season of use. Confirm the current text for your facility."
    },
    {
      "q": "What is the first thing to inspect on an open rack vaporizer?",
      "a": "The sprayed sacrificial coating and the water film. Coating loss shows where the tube will be attacked next, and dry streaks show where heat transfer is poor."
    },
    {
      "q": "Why does the bath water in a submerged combustion unit matter?",
      "a": "Burner gases dissolve in the bath and make it acidic. The water then attacks unprotected steel and can carry chlorides to stainless welds. A season of readings tells more than one sample."
    },
    {
      "q": "Is a warm bench test enough for a cryogenic relief valve?",
      "a": "It confirms opening and reseating at workshop conditions. Use the maker’s correction for cold service, and check the inlet, outlet and pilot sensing line in the plant, since those faults never reach the bench."
    },
    {
      "q": "Can vaporizer tubes be checked without draining the unit?",
      "a": "Partly. Open rack and ambient units can be viewed while running, and performance data can reveal fouling. Tube wall, supports and welds in bath or shell units need a shutdown."
    },
    {
      "q": "Why record as-found and as-left results separately?",
      "a": "As-found shows how the valve would have acted in an emergency. As-left shows only that the repair worked. Interval decisions should rest on the as-found value."
    }
  ],
  "related": [
    "/guides",
    "/tools/lng-inspection-package-boundaries",
    "/equipment"
  ],
  "references": [
    {
      "label": "49 CFR 193.2619, control systems",
      "url": "https://www.law.cornell.edu/cfr/text/49/193.2619"
    },
    {
      "label": "Kobe Steel technology review: LNG vaporizers",
      "url": "https://www.kobelco.co.jp/english/ktr/pdf/ktr_32/064-069.pdf"
    },
    {
      "label": "Linde Engineering: submerged combustion LNG vaporizers",
      "url": "https://www.linde-engineering.com/en/images/SUB-X-Submerged-Combustion-LNG-Vaporizers_tcm19-665838.pdf"
    },
    {
      "label": "49 CFR Part 193 Subpart G, maintenance",
      "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-D/part-193/subpart-G"
    }
  ],
  "sections": [
    {
      "heading": "Two programs that share one shutdown",
      "html": "\u003cp>Send-out plants run hardest in cold weather, so the vaporizers and their relief valves tend to be released for work together, in a short summer window. This guide is for the integrity engineer filling that window. The two jobs fail in opposite ways. A vaporizer loses wall, coating or a weld slowly and leaves marks. A safety relief valve (SRV) sits still for a year and gives no sign that it will open late.\u003c/p>\n\u003cp>So the vaporizer plan is built on measurement and trend. The relief valve plan is built on dates and as-found tests. Mixing them into one “vaporizer PM” usually means the valves get a visual check, which tells you little.\u003c/p>\n\u003ctable>\u003ccaption>Where each vaporizer type usually needs attention\u003c/caption>\u003cthead>\u003ctr>\u003cth>Type\u003c/th>\u003cth>Heat source\u003c/th>\u003cth>Main weak points\u003c/th>\u003cth>First measurements\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Open rack (ORV)\u003c/td>\u003ctd>Seawater film falling over finned aluminium tubes\u003c/td>\u003ctd>Sacrificial coating loss, erosion, header welds, uneven water film\u003c/td>\u003ctd>Coating thickness map, tube wall, ice line height\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Submerged combustion (SCV)\u003c/td>\u003ctd>Burner gases bubbled through a water bath\u003c/td>\u003ctd>Acidic bath water, tube supports, burner and sparge pipe\u003c/td>\u003ctd>Bath acidity record, coil visual, support clearance\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Intermediate fluid (IFV)\u003c/td>\u003ctd>Seawater heating propane or a similar fluid, which heats LNG\u003c/td>\u003ctd>Tube-to-tubesheet leaks, fouling, cross-leakage\u003c/td>\u003ctd>Eddy current on tubes, fluid purity, pressure trend\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ambient air (AAV)\u003c/td>\u003ctd>Air passing over finned tubes\u003c/td>\u003ctd>Fin and bend welds, ice load on supports, uneven thaw\u003c/td>\u003ctd>Penetrant on welds, frame level, ice pattern\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Open rack units: the coating is the wear part",
      "html": "\u003cp>A technical paper by Kobe Steel describes the usual open rack layout. LNG rises inside aluminium alloy finned tubes while seawater runs down the outside as a film. A panel has around 100 tubes, and three to eight panels hang as a block from a ceiling frame. The tubes carry a sprayed aluminium-zinc coating that corrodes in place of the tube.\u003c/p>\n\u003cp>That coating is meant to be used up. The inspection question is how much remains, and where. Loss is quickest where water lands first, where flow is fast, and near the lower tubes that go in and out of ice. The same paper gives 80 parts per million as the recommended upper level of suspended solids in the seawater, so a dredging campaign nearby is a good reason to bring the coating survey forward.\u003c/p>\n\u003cul>\n\u003cli>Lay out a grid by block, panel, tube and height. Use the same grid each year.\u003c/li>\n\u003cli>Measure coating with a gauge set up for a sprayed metal layer on aluminium, using a coupon with the same roughness.\u003c/li>\n\u003cli>Measure tube wall with a small ultrasonic probe between fins where the shape allows it. Record any place where it does not.\u003c/li>\n\u003cli>Photograph the running unit from fixed points. Dry streaks show blocked water troughs, and those tubes run colder.\u003c/li>\n\u003cli>Check welds between tubes and headers with dye penetrant after washing off salt.\u003c/li>\n\u003c/ul>\n\u003cp>Record ice height at a known load and seawater temperature. A block that ices higher than its neighbours at equal load is short of water or carrying more than its share of LNG.\u003c/p>"
    },
    {
      "heading": "Submerged combustion units: watch the water",
      "html": "\u003cp>In these units the burner exhaust passes straight through the bath. Carbon dioxide and nitrogen oxides dissolve, and the water turns acidic unless it is dosed. Tubes are generally stainless steel, but the tank, supports, weir and ducting may not be. Chlorides brought in with make-up water add a pitting and cracking risk to the stainless parts.\u003c/p>\n\u003cp>The bath log is therefore an inspection record. Ask for a full season of acidity readings, dosing amounts and chloride results, not the value on the day of shutdown. Compare low readings with high-load days. The allowed band comes from the maker’s manual.\u003c/p>\n\u003cp>With the bath drained, look at tube bends, the first supports after the inlet, and any place where the coil rubs. Bubbling makes tubes shake. Bright, polished bands at a support mean movement, and a thickness reading in the middle of that band is worth more than ten readings elsewhere. Look at the sparge pipe holes as well: enlarged or blocked holes give uneven bubbling and local cold tubes.\u003c/p>\n\u003cp>The burner side needs its own specialist check, covering flame detection, fuel shutoff and purge timing. That work follows the burner code and control system tests, not the pressure part inspection.\u003c/p>"
    },
    {
      "heading": "Fluid and ambient units: small leaks and hidden loads",
      "html": "\u003cp>An intermediate fluid unit has several exchangers in one shell or train. The Kobe Steel paper describes propane as the usual fluid and titanium for tubes on the seawater side. Titanium resists seawater well, but tubes still wear at supports and leak at the tubesheet joint. Eddy current testing from inside covers the full length of thin non-magnetic tubes quickly. It needs clean bores and a reference tube with known flaws at a support ring.\u003c/p>\n\u003cp>Watch the fluid loop itself. Falling propane pressure means an outward leak. Rising pressure, or methane in the propane, points to LNG or gas crossing over. Either sign should start a leak search before the next start.\u003c/p>\n\u003cp>Ambient units look simple. Aluminium finned tubes stand in the open air and are switched in turn so that ice can melt. The loads are less obvious: ice adds weight, ground water freezes and lifts footings, and each switch gives the inlet bends a sharp thermal cycle. Count switches rather than running hours. Then use that count to pick which bend welds get dye penetrant first.\u003c/p>\n\u003cp>Never break ice off fins with bars. The dents and torn welds that follow are often reported later as “thermal damage”.\u003c/p>"
    },
    {
      "heading": "A heat balance that tells you when to look",
      "html": "\u003cp>Performance data can point to a fault before the unit is opened. The check below uses illustrative numbers for an open rack block.\u003c/p>\n\u003ctable>\u003ccaption>Example heat balance at the same LNG and water flow\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Baseline\u003c/th>\u003cth>One year later\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Seawater flow\u003c/td>\u003ctd>4,500 t/h (1,250 kg/s)\u003c/td>\u003ctd>4,500 t/h (1,250 kg/s)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Seawater temperature drop\u003c/td>\u003ctd>5.0 °C\u003c/td>\u003ctd>4.2 °C\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Heat from water, using 3.99 kJ/kg°C\u003c/td>\u003ctd>24.9 MW\u003c/td>\u003ctd>20.9 MW\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>LNG flow\u003c/td>\u003ctd>120 t/h (33.3 kg/s)\u003c/td>\u003ctd>120 t/h (33.3 kg/s)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Heat per kilogram of LNG\u003c/td>\u003ctd>748 kJ/kg\u003c/td>\u003ctd>628 kJ/kg\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>The first sum is 1,250 × 3.99 × 5.0 = 24,938 kW. The second is 1,250 × 3.99 × 4.2 = 20,948 kW. Divide each by 33.3 kg/s to get the last row.\u003c/p>\n\u003cp>LNG at the same inlet and pressure needs the same heat to reach the same outlet temperature. So 628 cannot be right unless the gas is leaving colder. Read the gas outlet temperature. If it has fallen, suspect fouling, poor water film or blocked tubes. If it has not, a flow meter or thermometer is wrong, and that is a far cheaper repair than a panel survey.\u003c/p>"
    },
    {
      "heading": "Relief valves: work out the real due date",
      "html": "\u003cp>In the United States, 49 CFR 193.2619 puts relief valves among the control devices that must be checked once each calendar year, with no more than 15 months between checks. The test covers the lifting pressure and the reseating. Seasonal vaporization systems are treated separately: their controls are checked before each season of use.\u003c/p>\n\u003cp>Both limits apply together, and people often plan to only one. Work out two dates and use the earlier.\u003c/p>\n\u003ctable>\u003ccaption>Example due dates for valves outside the seasonal rule\u003c/caption>\u003cthead>\u003ctr>\u003cth>Last test\u003c/th>\u003cth>End of next calendar year\u003c/th>\u003cth>15 months after last test\u003c/th>\u003cth>Latest date\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>20 January 2026\u003c/td>\u003ctd>31 December 2027\u003c/td>\u003ctd>20 April 2027\u003c/td>\u003ctd>20 April 2027\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>10 June 2026\u003c/td>\u003ctd>31 December 2027\u003c/td>\u003ctd>10 September 2027\u003c/td>\u003ctd>10 September 2027\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>5 November 2026\u003c/td>\u003ctd>31 December 2027\u003c/td>\u003ctd>5 February 2028\u003c/td>\u003ctd>31 December 2027\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>The third row catches plants out. The 15-month count runs into 2028, but a test must also fall inside 2027. Other countries set their own intervals, often through a permit or a written inspection scheme, so replace these rules with the local ones where they differ.\u003c/p>"
    },
    {
      "heading": "Testing a cold-service relief valve properly",
      "html": "\u003cp>The as-found opening pressure is the one result that shows how the plant was protected last year. It must be taken before cleaning, before a trial lift and before any adjustment.\u003c/p>\n\u003col>\n\u003cli>Record tag, set pressure, seal condition and position of isolation valves in place.\u003c/li>\n\u003cli>Check the outlet pipe for water, ice, nests and drain blockage. A clean valve cannot help a blocked tailpipe.\u003c/li>\n\u003cli>Transport it upright, with flanges covered.\u003c/li>\n\u003cli>On the bench, raise pressure slowly and record the first opening. Repeat only after noting that value.\u003c/li>\n\u003cli>Note the reseat pressure and test seat tightness at the level the valve standard gives.\u003c/li>\n\u003cli>Open, inspect and repair if needed, then record as-left results separately.\u003c/li>\n\u003c/ol>\n\u003ch3>Example: judging the first opening\u003c/h3>\n\u003cp>A valve set at 10.0 bar first opens at 10.6 bar. The error is (10.6 − 10.0) ÷ 10.0 = +6%. Later lifts at 10.1 and 10.0 look fine, and a report that lists only those two hides the sticking. Compare the 6% with the tolerance in the valve’s code. Then ask whether the vessel stayed within its own permitted overpressure at 10.6 bar plus the rise needed for full lift.\u003c/p>\n\u003cp>A warm bench test does not copy cold conditions exactly. Seats, springs and bonnets behave differently at low temperature, so use the maker’s correction for the test medium and temperature. Pilot-operated valves need extra care with the sensing line. If moisture or LNG can enter it, the pilot may respond late even though it passed in the workshop.\u003c/p>"
    },
    {
      "heading": "Thermal relief valves that everyone forgets",
      "html": "\u003cp>Every section of pipe that can be shut with LNG inside needs a way to release pressure as the liquid warms. These valves are small, numerous and often insulated over. They also see frequent weeping, because a slightly passing block valve can push a line to set pressure again and again.\u003c/p>\n\u003cp>Walk the line drawings and count the trapped sections, then match each with a valve tag. The gaps show up quickly. During the walk, look for a frosted outlet line, which means the valve is passing or lifting. One frosted outlet is a valve problem. Several on one header may be a control or operating problem.\u003c/p>\n\u003cp>Changing a repeat leaker for a new valve without finding out why it lifts simply restarts the clock. Check the block valve, the warm-up practice and the set pressure first. For boundaries between piping, valve and instrument work, use the \u003ca href=\"/tools/lng-inspection-package-boundaries\">inspection package boundary tool\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Turning results into the next interval",
      "html": "\u003ctable>\u003ccaption>What to do with common findings\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Do now\u003c/th>\u003cth>Change to the plan\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Coating gone over a small area, tube wall sound\u003c/td>\u003ctd>Recoat or isolate the panel by maker’s advice\u003c/td>\u003ctd>Shorter coating survey for that zone; check solids in seawater\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Tube wall below the design minimum\u003c/td>\u003ctd>Keep the section out of service\u003c/td>\u003ctd>Owner’s engineer decides on repair, plug or panel change\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Bath acidity outside the band for days\u003c/td>\u003ctd>Correct dosing, inspect welds and low points\u003c/td>\u003ctd>Add an alarm and a mid-season drain sample\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Eddy current wear at one support row\u003c/td>\u003ctd>Plug or stake as designed\u003c/td>\u003ctd>Test the same row next year; review flow rate\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>SRV opens high as found\u003c/td>\u003ctd>Review the protected vessel’s exposure\u003c/td>\u003ctd>Shorten interval, look for corrosion or dried product\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>SRV leaks below set pressure\u003c/td>\u003ctd>Lap or replace the seat\u003c/td>\u003ctd>Check how near the operating pressure sits to set pressure\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>Extend an interval only on as-found evidence, and only as far as the law allows. Three clean as-found results at stable conditions carry weight. Three clean as-left certificates carry none, because every valve leaves a competent workshop in good order.\u003c/p>\n\u003cp>US rules in Part 193 keep maintenance records for at least five years, and corrosion control records for the life of the plant. Keep tube maps and coating surveys on the longer term as well. A single year’s map shows thickness, while five years of maps on one grid show where the water is doing its work.\u003c/p>"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://lng-inspection-hub.vercel.app/guides/lng-vaporizer-and-srv-inspection-program" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://lng-inspection-hub.vercel.app/guides/lng-vaporizer-and-srv-inspection-program", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
