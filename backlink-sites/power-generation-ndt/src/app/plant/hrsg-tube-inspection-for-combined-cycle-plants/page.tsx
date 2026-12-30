// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "power-generation-ndt",
  "path": "/plant/hrsg-tube-inspection-for-combined-cycle-plants",
  "title": "HRSG Tube Inspection: Access, Methods and What to Record",
  "description": "How to inspect HRSG tubes you mostly cannot touch: where damage sits, what borescopes and ultrasonics can reach, tube sampling and deposit limits.",
  "h1": "HRSG tube inspection when most of the tubes are out of reach",
  "summary": "Most tubes in a heat recovery steam generator are finned, tightly packed and unreachable, so inspect the places that can be reached and that fail first. Look at the outer rows, tube-to-header welds and bowed tubes from the gas side. Send a borescope into the evaporators, measure wall at headers and risers, and cut a tube sample to weigh deposits.",
  "offer": "inspection",
  "handoff": "Bring in help before the outage if the plant has no borescope operator who has entered evaporator tubes through a drum or header, or no procedure for ultrasonic testing of Grade 91 welds. Send the general arrangement drawing and header sections with the request.",
  "sections": [
    {
      "heading": "What a combined-cycle maintenance engineer can really inspect",
      "html": "\u003cp>A heat recovery steam generator (HRSG) takes exhaust from a gas turbine and makes steam in several pressure stages. Its tubes sit in harps: rows of vertical or horizontal finned tubes welded into headers at each end. Once the modules are assembled, only the first and last rows of each bundle are easy to see. The rows between them are behind fins.\u003c/p>\u003cp>That single fact shapes the inspection. The scope is a list of openings and what can be learned through each one. It is not a percentage of tubes. An honest report also says which bundles nobody has seen.\u003c/p>\u003ctable>\u003ccaption>What each access point gives you\u003c/caption>\u003cthead>\u003ctr>\u003cth>Way in\u003c/th>\u003cth>What you can check\u003c/th>\u003cth>What stays hidden\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Gas-side crawl spaces between modules\u003c/td>\u003ctd>Bowed tubes, fin damage, baffles, tube ties, outer tube-to-header welds\u003c/td>\u003ctd>Middle rows and the far side of every tube\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Drums\u003c/td>\u003ctd>Cyclones, baffles, riser and downcomer ends, first length of evaporator tubes by borescope\u003c/td>\u003ctd>Tubes that enter lower headers only\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Header hand-holes or cut caps\u003c/td>\u003ctd>Header bore, tube holes, ligaments between holes, lower tube ends\u003c/td>\u003ctd>Anything past a tight bend or a thermal sleeve\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cut tube\u003c/td>\u003ctd>Full length of that tube and the header it opens into\u003c/td>\u003ctd>All its neighbours\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Outside the casing\u003c/td>\u003ctd>Header stubs, link pipes, drains and risers for wall thickness\u003c/td>\u003ctd>Tubes inside the gas path\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Which damage to expect in which section",
      "html": "\u003cp>A review by one engineering firm of about 24 years of failure investigations at more than 100 sites put fatigue first at 23 percent and corrosion of all kinds at 19 percent. Creep, tensile overload and fabrication defects were 12 percent each, and flow-accelerated corrosion 9 percent. Hot-end tubes made up nearly half of the failures. These are the cases that one firm was asked to study, so use them for order of importance and not as a prediction for your unit.\u003c/p>\u003ctable>\u003ccaption>Damage by HRSG section\u003c/caption>\u003cthead>\u003ctr>\u003cth>Section\u003c/th>\u003cth>Typical damage\u003c/th>\u003cth>Why it happens there\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Reheater and HP superheater\u003c/td>\u003ctd>Bowed tubes, cracked tube-to-header welds, creep\u003c/td>\u003ctd>Spray water or condensate cools some tubes while others stay hot\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rows just after duct burners\u003c/td>\u003ctd>Overheating, scaled fins\u003c/td>\u003ctd>Flame length or gas flow is uneven\u003c/td>\u003c/tr>\u003ctr>\u003ctd>HP evaporator\u003c/td>\u003ctd>Under-deposit corrosion, hydrogen damage\u003c/td>\u003ctd>Iron from the feedwater settles where heat input is highest\u003c/td>\u003c/tr>\u003ctr>\u003ctd>LP and IP evaporators, risers and drums\u003c/td>\u003ctd>Flow-accelerated corrosion\u003c/td>\u003ctd>Fast wet steam strips the protective oxide from carbon steel at turns\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Economizer inlets\u003c/td>\u003ctd>Thinning, thermal fatigue at start-up\u003c/td>\u003ctd>Cold feedwater meets a hot header\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Last cold rows\u003c/td>\u003ctd>Gas-side corrosion under fins and deposits\u003c/td>\u003ctd>Metal runs cool enough for moisture or salts to stay\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>HP, IP and LP mean high, intermediate and low pressure. Duty matters as much as location. A unit that starts every day suffers more at welds and drains than one that runs for months.\u003c/p>"
    },
    {
      "heading": "Gas-side walkdown: what the shape of the bundle tells you",
      "html": "\u003cp>Do this first, with good lights and before any cleaning. The tubes are evidence of how the unit has been run.\u003c/p>\u003cul>\u003cli>\u003cstrong>Bowed tubes.\u003c/strong> A tube that has been hotter than its neighbours, or that was cooled suddenly, takes a permanent bend. POWER magazine’s guidance points to reheater tubes below the attemperator sprays and the first pass downstream of duct burners. Count bowed tubes, note the direction and photograph from the same place each outage.\u003c/li>\u003cli>\u003cstrong>Gaps and missing baffles.\u003c/strong> Hot gas goes round the end of a bundle and speeds up damage on the end tubes. The same article links thinning at the ends of tube panels to nearby gas-baffle openings.\u003c/li>\u003cli>\u003cstrong>Drips and white marks.\u003c/strong> A salt trail on fins usually starts higher than where you see it.\u003c/li>\u003cli>\u003cstrong>Fin colour and scale.\u003c/strong> Heavy scaling after a burner shows where the flame reaches.\u003c/li>\u003cli>\u003cstrong>Drains and supports.\u003c/strong> A drain that slopes the wrong way holds condensate, and that condensate will hit a hot header on the next start.\u003c/li>\u003c/ul>\u003cp>POWER suggests about two days for a three-person crew on a large HRSG in two-shift duty. Treat that as a starting point for the visual and borescope work. Cleaning, scaffolds and weld testing come on top.\u003c/p>"
    },
    {
      "heading": "Welds between tubes and headers",
      "html": "\u003cp>A tube-to-header weld joins a thin, quick-heating tube to a thick, slow-heating header. Every start pulls on it. Cracks usually start at the toe of the weld on the tube side, and the first leak often appears at the end of a row.\u003c/p>\u003cp>Magnetic particle testing (MT) works on the ferritic steels used for most of these welds, provided the surface can be cleaned and the yoke or its small leg will fit. Where it will not fit, liquid penetrant is slower but needs less room. Austenitic tubes and stainless weld metal are not magnetic, so they need penetrant.\u003c/p>\u003cp>Typical locations are HP steam and reheater panels, link connections and header-to-drain welds. For Grade 91, a chromium steel used in the hottest sections, POWER also lists shear wave or phased array ultrasonic testing to look below the surface. Hardness readings on Grade 91 are a sensible addition, since wrong heat treatment can leave it soft. The \u003ca href=\"/plant/steam-piping-creep-damage-monitoring-program\">steam piping creep page\u003c/a> explains why the outer edge of the heated zone matters.\u003c/p>\u003cp>Cracks can also grow from the inside of the header, between the tube holes. An EPRI collection of borescope cases shows these ligament cracks spreading from tube bores in a star shape, and notes that stub weld cracking often appears in the same headers. Surface testing outside will not see them.\u003c/p>"
    },
    {
      "heading": "Flow-accelerated corrosion: thickness work that pays",
      "html": "\u003cp>Flow-accelerated corrosion (FAC) thins carbon steel from inside and gives no outside sign. The bore looks like orange peel or has shiny, scalloped patches. Two-phase FAC, where water and steam move together, shows mainly in LP and IP circuits.\u003c/p>\u003cp>Look in this order: drum end of the risers by eye, the first bends of the risers by thickness, header stubs and end tubes, then economizer inlet headers. Some plants measure drum baffles and cyclone cans as a substitute, because the same steam wears them and they are easy to reach.\u003c/p>\u003col>\u003cli>Mark a grid on the outer curve of the bend and carry it one pipe diameter downstream.\u003c/li>\u003cli>Keep grid squares small enough that a palm-sized thin patch cannot hide between points.\u003c/li>\u003cli>Write down the lowest value and its grid square, and keep the full grid.\u003c/li>\u003cli>Confirm the steel grade. A bend already replaced with chromium steel should lose far less than its carbon steel twin.\u003c/li>\u003c/ol>\u003ctable>\u003ccaption>Example: riser bend with invented numbers\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Working\u003c/th>\u003cth>Answer\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lowest wall, first survey\u003c/td>\u003ctd>measured\u003c/td>\u003ctd>5.5 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lowest wall, 16,000 h later, same square\u003c/td>\u003ctd>measured\u003c/td>\u003ctd>4.9 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rate\u003c/td>\u003ctd>0.6 mm ÷ 16\u003c/td>\u003ctd>0.0375 mm per 1,000 h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Engineer’s flag thickness\u003c/td>\u003ctd>supplied\u003c/td>\u003ctd>3.6 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hours to reach the flag\u003c/td>\u003ctd>1.3 ÷ 0.0375 × 1,000\u003c/td>\u003ctd>about 34,700 h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Re-check at half that time\u003c/td>\u003ctd>34,700 ÷ 2\u003c/td>\u003ctd>about 17,300 h\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Halving the time is this example’s safety choice, not a code rule. FAC does not run at a steady rate for ever, because it follows water chemistry, load and temperature. After a chemistry change, start the clock again.\u003c/p>"
    },
    {
      "heading": "Look inside the HP evaporator and cut a sample",
      "html": "\u003cp>A borescope shows whether the HP evaporator bore is smooth and evenly coloured or rough with raised deposits. It cannot weigh them. EPRI’s case collection makes the same point about depth: remote visual inspection finds a pit or crack, and ultrasonic or another test has to size it.\u003c/p>\u003cp>The International Association for the Properties of Water and Steam (IAPWS) gives free guidance on where to cut. For units with horizontal gas flow, take the HP evaporator tube nearest the gas turbine, about 1 m down from the outlet header, at the end of a bundle or near a gap between modules. For vertical gas flow, take the first and last tubes in the bundle, with deeper tubes for comparison. The piece should be at least 0.5 m long and cut dry, with no torch and no lubricated saw.\u003c/p>\u003ctable>\u003ccaption>IAPWS deposit map for HP drums above about 7.6 MPa (1,100 psi)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Deposit on the bore\u003c/th>\u003cth>Zone\u003c/th>\u003cth>Meaning\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Below about 12 mg/cm² (11 g/ft²)\u003c/td>\u003ctd>Green\u003c/td>\u003ctd>Keep the present chemistry and sampling plan\u003c/td>\u003c/tr>\u003ctr>\u003ctd>About 12 to 25 mg/cm²\u003c/td>\u003ctd>Yellow\u003c/td>\u003ctd>Look at feedwater iron and plan more checks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Above about 25 mg/cm²\u003c/td>\u003ctd>Red\u003c/td>\u003ctd>Consider chemical cleaning\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003ch3>Example: from the balance to the map\u003c/h3>\u003cp>A laboratory cuts a ring 50 mm long from a tube with a 38 mm bore and strips the hot half only. The area is half of π × 38 × 50, which is 2,985 mm², or 29.85 cm². The ring weighs 412.60 g before stripping and 412.03 g after, a loss of 0.57 g or 570 mg. Dividing 570 by 29.85 gives 19.1 mg/cm², in the yellow zone. If the laboratory had spread the same loss over the whole bore, the answer would be 9.5 and the tube would look green. Always ask which area was used. The figures are illustrative.\u003c/p>\u003cp>For timing, the same guidance suggests a first sample at 20,000 to 25,000 operating hours when chemistry has been good and starts are few. A unit past about 30,000 hours that has never been sampled, and has no iron monitoring, should be sampled at the next suitable outage.\u003c/p>"
    },
    {
      "heading": "Acting on what you find",
      "html": "\u003cp>Sort findings by what happens if nothing is done before the next start.\u003c/p>\u003cul>\u003cli>\u003cstrong>Leak, or crack in a pressure weld:\u003c/strong> repair or plug now. Plugging a tube loads its neighbours, so keep a plug map and have the engineer set the limit.\u003c/li>\u003cli>\u003cstrong>Bowed tubes without cracks:\u003c/strong> test the welds at both ends, then look at drains, spray valves and start-up temperatures. Straightening the tube does not remove the cause.\u003c/li>\u003cli>\u003cstrong>Thin bend above the flag thickness:\u003c/strong> shorten the interval and order chromium steel replacements while there is time.\u003c/li>\u003cli>\u003cstrong>Red-zone deposit or hydrogen damage:\u003c/strong> stop and get a water chemist and the boiler engineer into the same meeting before cleaning.\u003c/li>\u003cli>\u003cstrong>Soft or cracked Grade 91:\u003c/strong> pass it to the owner’s engineer. A creep life answer needs the metal temperature and stress history.\u003c/li>\u003c/ul>\u003cp>Temporary thermocouples on suspect tubes during the next few starts often explain more than another round of testing.\u003c/p>"
    },
    {
      "heading": "What the inspection file should hold",
      "html": "\u003cp>Name every item by module, bundle, row, tube and end, and count from a fixed corner. State gas flow direction on each sketch. For borescope work, log the entry point, the insertion length and a still image of each finding. A video with no position is almost useless two years later.\u003c/p>\u003cp>Add the operating hours, the number of hot, warm and cold starts, and a list titled “not inspected”. That list is the most useful page for the person planning next time. If the work competes with turbine access, rank it with the \u003ca href=\"/guides/outage-inspection-priority-work-pack\">outage priority guide\u003c/a>.\u003c/p>\u003cp>A digital model can hold these locations and show trends, but the thinning rate it draws still depends on correct readings, hours and limits entered by people.\u003c/p>"
    },
    {
      "heading": "Where these methods stop",
      "html": "\u003cp>No outside method in common use will survey every finned tube in a bundle. Fins block probes and view. Internal rotary or remote-field probes exist, but they need an open tube end and a bend radius they can pass. A clear borescope run in ten tubes says something about those ten and something weaker about the rest.\u003c/p>\u003cp>Fired boilers allow a grid approach because the furnace walls are open, as the \u003ca href=\"/plant/boiler-tube-inspection-program-for-fossil-plants\">boiler tube program\u003c/a> page shows. In an HRSG, choose fewer places, choose them for a reason, and return to the same ones.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "What is the most useful single check on an ageing HRSG?",
      "a": "For a unit that has never been sampled, it is an HP evaporator tube sample with a deposit weight. It shows a problem that no gas-side inspection can see."
    },
    {
      "q": "Can ultrasonic thickness be measured on finned tubes?",
      "a": "Only on bare lengths near headers, on bends and on spots where fins have been removed. Most thickness work is therefore done on stubs, risers and headers."
    },
    {
      "q": "Why do reheater tubes bow?",
      "a": "Some tubes run hotter or are cooled faster than those beside them, often from spray water that has not evaporated or condensate that has not drained. The metal yields and keeps the bend."
    },
    {
      "q": "Does a borescope find flow-accelerated corrosion?",
      "a": "It shows the surface pattern of the damage and the ends of risers well. It does not give wall thickness, so follow it with ultrasonic readings from outside."
    },
    {
      "q": "How long should an HRSG tube sample be?",
      "a": "IAPWS guidance asks for at least 0.5 m, cut dry. Mark the top, the gas side and the exact position before the tube is removed."
    },
    {
      "q": "Is a chemical clean always needed when deposits are found?",
      "a": "No. The decision depends on deposit weight, pressure, deposit make-up and signs of corrosion underneath. The IAPWS map treats cleaning as something to consider in its red zone."
    }
  ],
  "related": [
    "/plant/boiler-tube-inspection-program-for-fossil-plants",
    "/plant/steam-piping-creep-damage-monitoring-program",
    "/plant/turbine-blade-root-inspection-eddy-current-and-paut"
  ],
  "references": [
    {
      "label": "IAPWS: HRSG high pressure evaporator sampling and deposit guidance",
      "url": "https://iapws.org/documents/techguide/Deposits"
    },
    {
      "label": "POWER: Strategies for inspecting HRSGs in two-shift and low-load service",
      "url": "https://www.powermag.com/strategies-for-inspecting-hrsgs-in-two-shift-and-low-load-service/"
    },
    {
      "label": "EPRI 1014197: Case studies of remote visual inspection in HRSG plants",
      "url": "https://restservice.epri.com/publicdownload/000000000001014197/0/Product"
    },
    {
      "label": "EPRI 1012759: Guidelines for nondestructive examination of HRSGs",
      "url": "https://restservice.epri.com/publicdownload/000000000001012759/0/Product"
    },
    {
      "label": "NS Energy: Evolution, causes and prevention of HRSG tube failures",
      "url": "https://www.nsenergybusiness.com/analysis/understanding-evolution-causes-prevention-hrsg-tube-failures/"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://power-generation-ndt.vercel.app/plant/hrsg-tube-inspection-for-combined-cycle-plants" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://power-generation-ndt.vercel.app/plant/hrsg-tube-inspection-for-combined-cycle-plants", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
