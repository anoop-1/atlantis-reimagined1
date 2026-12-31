// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "oil-gas-inspection-guide",
  "path": "/sectors/gas-processing-plant-inspection-priority-units",
  "title": "Gas Processing Plant Inspection: Which Units First?",
  "description": "Rank gas plant units for inspection: inlet, amine, dehydration, cryogenic and flare systems, with damage types, a worked priority score and first-year plan.",
  "h1": "Gas processing plant inspection: choosing the first units",
  "summary": "Start where toxic or high-pressure gas meets water, then look at equipment that fails by fatigue. In most gas plants that puts the inlet system, amine unit, cryogenic heat exchangers and relief system ahead of dry residue gas piping. Rank each unit by likelihood, consequence and how little is known, then inspect in that order.",
  "offer": "consulting",
  "handoff": "An outside Level III or inspection engineer is useful when a plant has changed hands, files are thin, or the order of work is disputed. Provide flow diagrams, gas and amine analyses, past thickness data, relief records and any exchanger repair history.",
  "sections": [
    {
      "heading": "A default ranking to argue with",
      "html": "\u003cp>Suppose you have just taken over integrity at a gas plant. There are two hundred vessels and several thousand feet of pipe, and the budget covers a tenth of it. You need an order, and a reason for the order. The one below suits an ordinary plant with sour or slightly sour feed. Change it when your own data say so.\u003c/p>\u003ctable>\u003ccaption>Default first-look order for a gas plant\u003c/caption>\u003cthead>\u003ctr>\u003cth>Order\u003c/th>\u003cth>Unit\u003c/th>\u003cth>Why it sits here\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>Inlet separation and slug catcher\u003c/td>\u003ctd>Free water, solids and full inlet pressure together\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>Amine sweetening\u003c/td>\u003ctd>H2S, hot corrosive solution and cracking in the same loop\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>Cryogenic brazed aluminium exchangers\u003c/td>\u003ctd>Fatigue damage with little warning and a large hydrocarbon content\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>Relief valves, flare header and flare drum\u003c/td>\u003ctd>Last line of defence; often sour, wet and idle\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>Glycol dehydration\u003c/td>\u003ctd>Acid condensate overhead, fired reboiler\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6\u003c/td>\u003ctd>Compression and small-bore piping\u003c/td>\u003ctd>Vibration cracks, frequent leaks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>7\u003c/td>\u003ctd>NGL storage and loading\u003c/td>\u003ctd>High consequence, usually low corrosion\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8\u003c/td>\u003ctd>Residue gas and sales piping\u003c/td>\u003ctd>Dry and clean if dehydration works\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A sweet, dry plant might move cryogenics to the top and drop amine to a small carbon dioxide unit. The order is a starting opinion, not a standard.\u003c/p>"
    },
    {
      "heading": "Scoring units when opinions differ",
      "html": "\u003cp>A simple score settles most arguments. Rate likelihood and consequence from 1 to 5, and multiply. Then add a doubt score from 0 to 5 for missing data. The numbers below are illustrative.\u003c/p>\u003ctable>\u003ccaption>Example scoring for five units\u003c/caption>\u003cthead>\u003ctr>\u003cth>Unit\u003c/th>\u003cth>Likelihood\u003c/th>\u003cth>Consequence\u003c/th>\u003cth>Product\u003c/th>\u003cth>Doubt\u003c/th>\u003cth>Total\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Amine regenerator overhead\u003c/td>\u003ctd>4\u003c/td>\u003ctd>4\u003c/td>\u003ctd>16\u003c/td>\u003ctd>2\u003c/td>\u003ctd>18\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inlet slug catcher bottom\u003c/td>\u003ctd>4\u003c/td>\u003ctd>5\u003c/td>\u003ctd>20\u003c/td>\u003ctd>1\u003c/td>\u003ctd>21\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Brazed aluminium exchanger\u003c/td>\u003ctd>3\u003c/td>\u003ctd>5\u003c/td>\u003ctd>15\u003c/td>\u003ctd>5\u003c/td>\u003ctd>20\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Glycol still column\u003c/td>\u003ctd>4\u003c/td>\u003ctd>2\u003c/td>\u003ctd>8\u003c/td>\u003ctd>2\u003c/td>\u003ctd>10\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Residue gas header\u003c/td>\u003ctd>1\u003c/td>\u003ctd>5\u003c/td>\u003ctd>5\u003c/td>\u003ctd>1\u003c/td>\u003ctd>6\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Without the doubt column the exchanger comes third. With it, the exchanger moves to second, because no one can say how many thermal cycles it has seen. That is the right effect: ignorance should bring a unit forward, not push it back.\u003c/p>\u003cp>This is a sorting tool for one meeting. A formal risk-based inspection study follows a documented method, with damage reviews and defined consequence models, and it can justify intervals. A one-page score cannot. Do not use it to extend anything.\u003c/p>"
    },
    {
      "heading": "Inlet system: water, sand and full pressure",
      "html": "\u003cp>Everything the gathering system drops arrives here. Slug catchers may be vessels or banks of large pipe, called finger type. In a finger unit, each bottle slopes toward a liquid header, and the low end holds water. Closed drains and the dead ends beyond the last branch are the thinnest places in many plants.\u003c/p>\u003cp>Scan rather than spot-check. A strip along the bottom of each bottle, plus full rings at the low header connections, gives far better odds of finding grouped pits. Look at the inlet manifold elbows too if wells upstream have been producing sand.\u003c/p>\u003cp>Ask when the lines were last pigged and what came out. Black powder, salt water and a sudden slug each tell a different story. Bottom-of-pipe corrosion upstream, seen in the pigging debris, will appear next in the inlet drum. The method for opening that drum is on the \u003ca href=\"/sectors/separator-and-knockout-drum-inspection\">separator page\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Amine unit: follow the acid gas",
      "html": "\u003cp>Amine solution absorbs H2S and CO2 in a contactor, then gives them up in a hot regenerator. \"Rich\" amine carries the acid gas; \"lean\" amine has been stripped. Attack is strongest where rich solution gets hot, moves fast or flashes.\u003c/p>\u003cul>\u003cli>Rich line after the let-down valve, and the elbows that follow it.\u003c/li>\u003cli>Lean and rich exchanger: rich side channel, tube ends and baffles.\u003c/li>\u003cli>Regenerator top, overhead condenser and reflux piping, where acid water condenses.\u003c/li>\u003cli>Reboiler tubes and the shell around the vapour space.\u003c/li>\u003cli>Contactor bottom and trays near the feed point.\u003c/li>\u003c/ul>\u003cp>Thinning is half of the subject. Carbon steel welds in amine service can also crack without any change in the thickness trend. Welds that were not heat treated after fabrication carry the most concern. Lean lines and vessels, thought of as the safe side, belong in that review.\u003c/p>\u003cp>Readings of wall thickness cannot rule out such cracking. Plan wet fluorescent magnetic particle testing on opened vessels, and shear-wave or phased array scans from outside on chosen pipe welds. Pick them with the heat treatment records in hand. Then compare results with chemistry: heat-stable salts, acid gas loading, solids and velocity. A corrosion problem in this unit is usually an operating problem that shows in steel.\u003c/p>"
    },
    {
      "heading": "Brazed aluminium exchangers: cycles matter more than inches",
      "html": "\u003cp>The cold box holds brazed aluminium heat exchangers, known as BAHX. Layers of thin corrugated fin are brazed between flat sheets, closed by side bars, with headers welded outside. There is no tube to pull and no manway. Normal corrosion monitoring does not apply.\u003c/p>\u003cp>The US Chemical Safety Board looked at a 2016 release and fire at a Mississippi gas plant. It gave thermal fatigue of such an exchanger as the probable cause. Thick bars and thin sheets warm and cool at different rates. Each cycle strains the joints until cracks form. The board also cautioned that owners should not rely on the idea that a small leak will always come before a rupture.\u003c/p>\u003cp>So the inspection record for this item is mostly a history file:\u003c/p>\u003col>\u003cli>Count starts, stops, trips and defrosts from plant data, back to the first start-up if possible.\u003c/li>\u003cli>Plot the rate of temperature change at the inlets, and check the sensors are close enough to the metal to mean anything.\u003c/li>\u003cli>List each leak, its location and how it was repaired, including blocked layers and whether they were vented.\u003c/li>\u003cli>Ask the maker about the limits for that unit and for its remaining fatigue life.\u003c/li>\u003cli>Look outside for frost patches, stains, damaged insulation and strained nozzles.\u003c/li>\u003c/ol>\u003cp>Example: a stream falls from 40 °F to −20 °F in 30 minutes. That is 60 ÷ 30 = 2 °F per minute on average. The board’s report cites industry advice of about 1.8 °F per minute at most for steady operation, with separate advice for start-up and shutdown. The average may also hide a faster burst in the middle, so work from one-minute data.\u003c/p>\u003cp>Leak tests by pressure or tracer gas find through-cracks between streams or to atmosphere. They do not measure how much fatigue life is left. Repair belongs to a maker or a shop that knows this construction.\u003c/p>"
    },
    {
      "heading": "Glycol dehydration: small unit, sharp corners",
      "html": "\u003cp>Triethylene glycol dries the gas in a contactor and is boiled clean in a fired reboiler. The contactor is usually kind to steel. Trouble collects at the regeneration end, where water, carbon dioxide and organic acids leave together through the still column.\u003c/p>\u003cp>Check the still column and its overhead line for thinning near the top and at cold spots. Check the reboiler fire tube for hot spots, scale and sagging, and the surge drum for bottom pits. Glycol pH and colour are early signs, and a sample costs less than a scaffold. Drips of glycol under lagging also hide wet insulation.\u003c/p>\u003cp>Molecular sieve beds, used ahead of the cold section, have another profile. They swing between ambient and hot regeneration many times a week. Vessel nozzles, internal supports and switching valve piping deserve crack testing and a review of cycle count, which is a fatigue question again.\u003c/p>"
    },
    {
      "heading": "Relief and flare: idle until the worst day",
      "html": "\u003cp>A flare header is large, thin, sloped and seldom inspected because it cannot be isolated easily. Sour water settles in sags. Dead ends fill with deposits. Look at slope and supports first: a sag seen from the ground tells you where to put the ultrasonic probe.\u003c/p>\u003cp>Then list relief valves by last test date and by what they protect. Shop tests give an as-found opening pressure. A valve that opened late or was plugged is evidence about the process, so send that result to the unit engineer instead of filing it. Shared inlet valves must be locked or car-sealed open, and the seal numbers should match the list.\u003c/p>"
    },
    {
      "heading": "Compression, storage and the lines that seldom get attention",
      "html": "\u003cul>\u003cli>\u003cstrong>Compressors:\u003c/strong> suction drums, pulsation bottles and small branches. Look for fretting at clamps and cracks at gauge connections. Vibration measurement finds more here than thickness readings.\u003c/li>\u003cli>\u003cstrong>NGL bullets and spheres:\u003c/strong> usually clean inside, but fire and release consequences are severe. Check legs beneath fireproofing, relief valves, water draws and bottom nozzles.\u003c/li>\u003cli>\u003cstrong>Cold piping:\u003c/strong> corrosion under insulation at the ends of cold runs, where warm wet air meets a failed vapour barrier. The coldest part stays dry as ice; the warmer fringe corrodes.\u003c/li>\u003cli>\u003cstrong>Low-temperature limits:\u003c/strong> carbon steel downstream of a let-down valve may see colder gas than it was bought for during an upset. This is a material check, not a thickness one.\u003c/li>\u003cli>\u003cstrong>Produced water and slop systems:\u003c/strong> low pressure, high corrosion, and the source of many leaks. Use the \u003ca href=\"/sectors/lease-tank-battery-inspection-program\">tank program\u003c/a> as a pattern.\u003c/li>\u003c/ul>\u003cp>Where feed gas turns sour over time, revisit every item bought for sweet service. A change in the well mix is a change to the plant.\u003c/p>"
    },
    {
      "heading": "Techniques matched to gas plant damage",
      "html": "\u003ctable>\u003ccaption>What to use, and what it will not tell you\u003c/caption>\u003cthead>\u003ctr>\u003cth>Damage\u003c/th>\u003cth>Suitable technique\u003c/th>\u003cth>Blind spot\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Grouped bottom pits\u003c/td>\u003ctd>Ultrasonic area scan\u003c/td>\u003ctd>Plate beneath supports\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Amine or sour cracking\u003c/td>\u003ctd>Wet fluorescent magnetic particles; angle-beam or phased array\u003c/td>\u003ctd>Painted or lined welds; very tight tips\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vibration cracks at branches\u003c/td>\u003ctd>Magnetic particle or penetrant testing\u003c/td>\u003ctd>Cracks at the thread root inside a fitting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Corrosion under insulation\u003c/td>\u003ctd>Strip and look at chosen places\u003c/td>\u003ctd>Everything left covered\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Exchanger tube loss\u003c/td>\u003ctd>Tube testing suited to the alloy\u003c/td>\u003ctd>Areas at tube sheets need special probes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>BAHX fatigue\u003c/td>\u003ctd>Cycle review and leak testing\u003c/td>\u003ctd>Remaining life of brazed joints\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Radiographs can show loss in small insulated pipe, but that work needs a licensed contractor and a cleared area. In a live plant, many teams choose stripping and ultrasonic readings instead. The \u003ca href=\"/technology\">technology page\u003c/a> has more on method choice.\u003c/p>"
    },
    {
      "heading": "First-year plan and the paper behind it",
      "html": "\u003cp>Quarter one: collect. Gather data reports, flow diagrams, relief lists, chemistry, past surveys and repair files. Mark the units with no file. In parallel, walk the plant for sags, stains, vibration and bad insulation.\u003c/p>\u003cp>Quarter two: do the on-stream work. Scan the inlet system, rich amine piping and glycol overhead. Collect BAHX temperature history. Start on overdue relief valves.\u003c/p>\u003cp>Quarter three: use those results to write the shutdown list. Each vessel to be opened should have a question attached, such as \"is there cracking at the regenerator bottom seam?\" Vessels without a question can wait.\u003c/p>\u003cp>Quarter four: open, inspect, repair, and set the next dates. Update the scores and show which units moved and why.\u003c/p>\u003cp>In the US, a covered plant also has duties under the OSHA process safety standard and the EPA risk management program. Both expect written mechanical integrity procedures, inspections that follow recognised practice, records and correction of deficiencies. Coverage depends on what is held and how much, so confirm it with the site safety lead. Vessels, pipe and tanks then follow their own API inspection codes, outlined on the \u003ca href=\"/api-codes\">codes page\u003c/a>.\u003c/p>"
    },
    {
      "heading": "When a finding should stop the unit",
      "html": "\u003cp>Agree the stop list before the survey starts, not at two in the morning. Typical entries are a crack in a pressure weld, wall below the calculated minimum, a leak in sour service, an interstream leak in a BAHX, or a relief valve that cannot open.\u003c/p>\u003cp>For each, name who is called, who may allow continued operation, and what they need to see. Local thinning may be acceptable after a fitness-for-service assessment, which the owner’s engineer carries out from sized and located data. An inspector should report the facts plainly and leave that decision where it belongs.\u003c/p>\u003cp>Record the limits of the survey as well. A line such as \"north bottle bottom scanned for 40 ft; 6 ft beneath the saddle not reached\" lets the next team begin with the gap.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Which gas plant unit should be inspected first?",
      "a": "In a plant with sour feed, usually the inlet separation system and the amine unit, followed closely by cryogenic exchangers and the relief system. A sweet, dry plant may put the cryogenic section first. Local data should override any general order."
    },
    {
      "q": "Can brazed aluminium exchangers be inspected like shell and tube units?",
      "a": "No. They cannot be opened for tube inspection. The owner relies on thermal cycle history, temperature rate data, leak testing, external checks and maker advice. None of these measures remaining fatigue life directly."
    },
    {
      "q": "Why does amine service need crack testing as well as thickness readings?",
      "a": "Carbon steel welds in amine and wet H2S can crack without losing wall. Thickness gauging would still read normal. Surface crack testing on opened equipment and angle-beam ultrasonics from outside are used to look for it."
    },
    {
      "q": "Is a simple risk score the same as risk-based inspection?",
      "a": "No. A score helps to order work when time is short. Risk-based inspection is a documented study with damage mechanism review, consequence modelling and controls on how results change inspection intervals."
    },
    {
      "q": "Do US gas plants fall under OSHA process safety rules?",
      "a": "Many do, depending on the flammable or toxic quantities held and how the site operates. Check the standard and OSHA interpretations with the site safety lead. The EPA risk management program has a separate test for coverage."
    },
    {
      "q": "What records are most often missing after a plant is sold?",
      "a": "Weld heat treatment records for amine equipment, cold box repair and trip history, relief valve sizing files and original thickness readings. Ask for these during the handover, because they are hard to rebuild later."
    }
  ],
  "related": [
    "/sectors/separator-and-knockout-drum-inspection",
    "/api-codes",
    "/technology"
  ],
  "references": [
    {
      "label": "US Chemical Safety Board, final report on the 2016 Pascagoula gas plant fire",
      "url": "https://www.csb.gov/csb-releases-final-report-into-2016-pascagoula-gas-plant-explosion/"
    },
    {
      "label": "OSHA, 29 CFR 1910.119 process safety management standard",
      "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119"
    },
    {
      "label": "40 CFR part 68, EPA chemical accident prevention provisions",
      "url": "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-68"
    },
    {
      "label": "OSTI technical record on corrosion in amine gas treating",
      "url": "https://www.osti.gov/biblio/6824217"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://oil-gas-inspection-guide.vercel.app/sectors/gas-processing-plant-inspection-priority-units" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://oil-gas-inspection-guide.vercel.app/sectors/gas-processing-plant-inspection-priority-units", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
