// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "tank-inspection-resource",
  "path": "/tanks/tank-secondary-containment-inspection-and-integrity",
  "title": "Tank Secondary Containment Inspection: Dikes and Liners",
  "description": "Inspect dikes, bunds, liners, drains and penetrations around storage tanks: a net-capacity example, seepage test, defect table and drainage log.",
  "h1": "Tank secondary containment inspection: capacity, tightness and drains",
  "summary": "A containment inspection answers three questions: is there enough volume, will the floor and walls hold liquid long enough to clean it up, and is the drain shut? Check all three on site, because each can fail while the other two look fine. Settled walls, unsealed pipe openings and a drain valve left open are the faults to look for first.",
  "offer": "inspection",
  "handoff": "Bring in a qualified engineer or inspection contractor when capacity has to be re-surveyed, a wall has moved, a liner needs leak testing or the containment plan must be certified again.",
  "sections": [
    {
      "heading": "Three questions to answer on site",
      "html": "\u003cp>This guide is for the facility manager or spill-plan holder who signs the containment inspection. A dike, also called a bund, is passive equipment. Nothing trips when it stops working. You find out on the day of the spill, or on the day of the inspection.\u003c/p>\u003ctable>\u003ccaption>The three functions and their usual weak point\u003c/caption>\u003cthead>\u003ctr>\u003cth>Function\u003c/th>\u003cth>What proves it\u003c/th>\u003cth>Usual weak point\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Volume\u003c/td>\u003ctd>Levels and dimensions, less everything that takes up space\u003c/td>\u003ctd>Settled wall crest, extra tanks or slabs added later\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tightness\u003c/td>\u003ctd>Condition survey, permeability evidence, seepage test\u003c/td>\u003ctd>Pipe penetrations and joints\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Isolation\u003c/td>\u003ctd>Valve position, lock, drainage log\u003c/td>\u003ctd>Drain left open after rain\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Write a separate result for each. \"Containment satisfactory\" on one line tells the next reader nothing about which function was tested.\u003c/p>"
    },
    {
      "heading": "What the rules ask for, and what they leave to you",
      "html": "\u003cp>In the United States, the Spill Prevention, Control, and Countermeasure (SPCC) rule, 40 CFR Part 112, requires bulk storage containment to hold the largest single container plus enough freeboard for rain. It must also be \"sufficiently impervious\" to contain oil. EPA guidance explains that this does not mean impervious for ever. The containment has to hold until the oil can be cleaned up and before it reaches navigable waters.\u003c/p>\u003cp>The same guidance does not fix one design storm. It mentions the 25-year, 24-hour event as a common choice but leaves the decision to the certifying engineer. EPA also advises keeping the capacity calculation with the plan, although the rule does not demand the calculation itself.\u003c/p>\u003cp>In the United Kingdom, guidance from the Health and Safety Executive (HSE) says bunds should be sized for 110 percent of the largest tank. It also calls for a system of inspection to keep them sound. CIRIA report C736 is the usual UK design reference. A fire code or insurer may ask for more, so list every requirement that applies before measuring.\u003c/p>"
    },
    {
      "heading": "Worked example: net capacity, not wall height times area",
      "html": "\u003cp>Example, all dimensions illustrative. A dike measures 60 m by 45 m inside, with a wall 1.5 m high. It holds a tank of 18 m diameter filled to 12 m, and a second tank of 12 m diameter. The larger tank stands on a pad 0.3 m high.\u003c/p>\u003ctable>\u003ccaption>Example: volume available after deductions (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Calculation\u003c/th>\u003cth>m³\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Gross volume\u003c/td>\u003ctd>60 × 45 × 1.5\u003c/td>\u003ctd>4,050\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Less second tank, up to wall height\u003c/td>\u003ctd>113.1 m² × 1.5\u003c/td>\u003ctd>−170\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Less pad below the larger tank\u003c/td>\u003ctd>254.5 m² × 0.3\u003c/td>\u003ctd>−76\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Less supports, stairs and pipework\u003c/td>\u003ctd>Estimated from drawings\u003c/td>\u003ctd>−20\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cstrong>Net volume\u003c/strong>\u003c/td>\u003ctd>\u003c/td>\u003ctd>\u003cstrong>3,784\u003c/strong>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Contents of the larger tank\u003c/td>\u003ctd>254.5 m² × 12\u003c/td>\u003ctd>3,054\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rain allowance of 150 mm\u003c/td>\u003ctd>2,700 m² × 0.15\u003c/td>\u003ctd>405\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cstrong>Volume needed\u003c/strong>\u003c/td>\u003ctd>3,054 + 405\u003c/td>\u003ctd>\u003cstrong>3,459\u003c/strong>\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The margin is 325 m³, or roughly 120 mm of depth. Now suppose a survey finds one short length of wall has settled by 100 mm. Liquid escapes at the lowest point, so the whole dike is only 1.4 m deep. Recalculated at that level, the net volume is about 3,525 m³ and the margin falls to 66 m³.\u003c/p>\u003cp>Two metres of sunken wall used up four fifths of the spare volume. A tape measure at the gate would never show it. Survey the crest all the way round with a level, and repeat after any road crossing or excavation.\u003c/p>"
    },
    {
      "heading": "Earth, concrete, block and liner: how each one leaks",
      "html": "\u003cp>\u003cstrong>Earth dikes\u003c/strong> lose crest height through rain, traffic and animals. EPA tells its inspectors to look for erosion, large-rooted plants and burrows. Soil permeability has to be evaluated, not assumed from the word \"clay\". Dry clay shrinks and cracks, so a summer visit can reveal what a wet spring hides.\u003c/p>\u003cp>\u003cstrong>Concrete\u003c/strong> leaks at joints before it leaks through the slab. Look at sealant that has pulled off one face, cracks running into a sump, spalling and exposed bars. Note whether a crack is wet on the outside.\u003c/p>\u003cp>\u003cstrong>Block and brick\u003c/strong> depend on mortar and lining. Stepped cracks point to settlement, and a bulge or lean raises a structural question that needs an engineer.\u003c/p>\u003cp>\u003cstrong>Membrane liners\u003c/strong> fail at seams, corners, clamps and places where someone has dragged equipment. Buried liners cannot be seen at all, so the evidence must come from installation records, leak-location surveys and protected test areas.\u003c/p>\u003ctable>\u003ccaption>Finding, meaning and first action\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Why it matters\u003c/th>\u003cth>First action\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Pipe sleeve with missing seal\u003c/td>\u003ctd>Direct path through the wall at low level\u003c/td>\u003ctd>Fit a temporary plug and raise a permanent repair\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Drain valve open or handle missing\u003c/td>\u003ctd>No containment at all\u003c/td>\u003ctd>Close, lock, then ask why\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Standing water with sheen\u003c/td>\u003ctd>Lost volume and a possible leak\u003c/td>\u003ctd>Trace the source before draining\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dark staining outside the wall\u003c/td>\u003ctd>Seepage has already taken place\u003c/td>\u003ctd>Mark, photograph and test\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tree or shrub in the slope\u003c/td>\u003ctd>Roots open channels\u003c/td>\u003ctd>Plan removal with an earthworks repair\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Gravel or slabs added inside\u003c/td>\u003ctd>Volume reduced since the calculation\u003c/td>\u003ctd>Recalculate\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Penetrations deserve their own list",
      "html": "\u003cp>Walk the wall with the piping drawing and number each sleeve, conduit, cable duct and old capped line. Every one is an opening below the design liquid level. Check the seal on both faces. Flexible sealants shrink from the pipe, and rigid grout cracks when the pipe grows with heat.\u003c/p>\u003cp>Look for openings that are not on the drawing. Cable contractors make them. So do temporary hoses for tank cleaning, when a block is removed and never put back. Then ask what the sealant is resistant to: foam that keeps out rain may soften or dissolve in gasoline. Match the product data sheet to the liquid stored.\u003c/p>"
    },
    {
      "heading": "Buried and hidden liners: gathering evidence",
      "html": "\u003cp>A liner under gravel cannot be judged by looking at the gravel. Start with the installer's file: material type, thickness, seam test results, the drawing of panels and the details at each pipe boot. Missing papers do not prove a bad liner, but they mean the evidence has to be built again.\u003c/p>\u003cp>Next, choose a few places to expose. Good candidates are a corner, one pipe boot, a seam, the wall clamp and a spot under a vehicle route. Uncover by hand, since a shovel edge is a common cause of the hole you are looking for. Feel for stiffness, swelling and shrinkage, then have the opening closed and tested by a competent liner contractor.\u003c/p>\u003cp>Electrical leak location can search a large covered area where conditions suit it. It relies on the liner being an electrical insulator with conductive, moist material above and below. Metal pipes, concrete bases and earthing cables that bridge the liner disturb the readings. Ask the surveyor to demonstrate the method on a deliberate, repairable hole before trusting a clean result.\u003c/p>"
    },
    {
      "heading": "A seepage test that gives a number",
      "html": "\u003cp>Visual checks cannot measure tightness. Where a concrete or lined area can be flooded safely, a ponding test gives a figure. Check first that the structure can carry the water load, that no tank could float and that the water can be disposed of lawfully. HSE guidance also warns that high walls raise the risk of tanks floating as the bund fills.\u003c/p>\u003cp>Example with illustrative readings: a 40 m² section is flooded for 48 hours. A pan of water beside it shows evaporation, and no rain falls.\u003c/p>\u003ctable>\u003ccaption>Example: ponding test over 48 hours (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Reading\u003c/th>\u003cth>Test area\u003c/th>\u003cth>Evaporation pan\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Start level\u003c/td>\u003ctd>200 mm\u003c/td>\u003ctd>200 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>End level\u003c/td>\u003ctd>186 mm\u003c/td>\u003ctd>191 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fall\u003c/td>\u003ctd>14 mm\u003c/td>\u003ctd>9 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The loss that evaporation does not explain is 14 − 9 = 5 mm. Over 40 m² that is 0.20 m³ in two days. Whether it is acceptable depends on the criterion the engineer set before the test. Record that criterion first. Choosing it after seeing the result is not a test.\u003c/p>\u003cp>Water is not oil. A thinner or more viscous product will pass through a crack at a different rate, so describe the outcome as water loss under test and nothing more.\u003c/p>"
    },
    {
      "heading": "Drainage: the control that people operate",
      "html": "\u003cp>Rainwater has to leave, and that makes the drain the busiest part of the system. The SPCC rule calls for manual valves of open-and-closed design on diked areas and rules out flapper valves. Water must be inspected before release, and a record kept of the event.\u003c/p>\u003cp>A useful log line takes a minute to write: date, valve number, appearance of the water, sheen or no sheen, time opened, time closed, name. The closing time is the entry that matters. A log full of openings with no closings describes a dike that may be open now.\u003c/p>\u003cp>Check that the valve really seals. Dirt under a gate leaves it passing while the handle says shut. After rain, look at the outlet with the valve closed. A steady drip is a finding.\u003c/p>"
    },
    {
      "heading": "Inspection rounds and the file behind them",
      "html": "\u003ctable>\u003ccaption>A working split of tasks\u003c/caption>\u003cthead>\u003ctr>\u003cth>Round\u003c/th>\u003cth>Who\u003c/th>\u003cth>What to do\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Routine walk\u003c/td>\u003ctd>Operator\u003c/td>\u003ctd>Valve closed and locked, water level, sheen, obvious damage, rubbish\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Periodic check\u003c/td>\u003ctd>Trained site inspector\u003c/td>\u003ctd>Joints, seals, numbered penetrations, vegetation, crest and slopes, log review\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Detailed survey\u003c/td>\u003ctd>Engineer or specialist\u003c/td>\u003ctd>Crest levels, capacity recalculation, tightness evidence, structural movement\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After an event\u003c/td>\u003ctd>Named responsible person\u003c/td>\u003ctd>Flood, impact, earthwork, spill or new equipment inside the dike\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The spill plan or permit sets the actual frequency. Use the table to divide the work, not to choose dates.\u003c/p>\u003cul>\u003cli>Current plan with levels, wall numbers and the numbered penetration list.\u003c/li>\u003cli>Capacity calculation, including every object deducted, and the date of the last crest survey.\u003c/li>\u003cli>Permeability evidence: soil results, liner certificates or test reports.\u003c/li>\u003cli>Photographs from fixed points, so movement shows up from year to year.\u003c/li>\u003cli>Open repairs with an owner, a due date and any interim control.\u003c/li>\u003c/ul>\u003cp>When a finding affects volume or tightness today, treat it as a loss of protection. Lower the tank level, place temporary barriers or station spill equipment until the repair is done, and write down who agreed to that arrangement.\u003c/p>"
    },
    {
      "heading": "Handling the finding on the day",
      "html": "\u003cp>Sort findings by function first and cosmetic state last. An open sleeve near ground level outranks ten metres of flaking paint. Use three groups: containment lost now, containment reduced, and deterioration to watch.\u003c/p>\u003cp>For the first group, tell operations before leaving the area. For the second, state the reduced volume or the uncertain length of wall so a fill limit can be set. For the third, fix a marker beside the crack or slump and give a date for the next look. A pencil line with a date across the end of a crack is cheap and remarkably persuasive a year later.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How much must secondary containment hold?",
      "a": "In the US SPCC rule, the largest single container plus sufficient freeboard for rain. UK guidance uses 110 percent of the largest tank. Fire codes, permits and insurers can add their own requirement."
    },
    {
      "q": "Does the volume of other tanks in the dike count?",
      "a": "Yes. Any object standing in the dike below the wall crest takes up space, including other tanks, pads, stairs and equipment. Deduct them before comparing with the volume needed."
    },
    {
      "q": "Is compacted soil acceptable as a dike floor?",
      "a": "It can be, if its permeability has been evaluated and a spill could be recovered before it escapes. The engineer has to make that case for the stored product and local ground."
    },
    {
      "q": "Can rainwater simply be drained off?",
      "a": "Only after it has been checked for oil and other contamination, and only under the permit or plan that covers the discharge. Record the inspection and the closing of the valve."
    },
    {
      "q": "What should be done about a crack in a concrete dike?",
      "a": "Record its length, width and position, check whether it reaches a joint or passes through the wall, and look for seepage outside. Seal minor cracks with a product-resistant system and refer moving cracks to an engineer."
    },
    {
      "q": "Do double-wall tanks still need containment checks?",
      "a": "The outer wall can serve as containment, but its interstice, sensors and fittings need inspection. Transfer areas, overfill and pipework may still need separate protection."
    }
  ],
  "related": [
    "/above-ground",
    "/tanks/soil-side-corrosion-on-tank-floors-and-detection",
    "/maintenance"
  ],
  "references": [
    {
      "label": "US EPA: secondary containment calculations for SPCC plans",
      "url": "https://www.epa.gov/oil-spills-prevention-and-preparedness-regulations/secondary-containment-calculations-spcc-plan"
    },
    {
      "label": "US EPA: SPCC guidance for regional inspectors, chapter 4, secondary containment (PDF)",
      "url": "https://19january2021snapshot.epa.gov/sites/static/files/2014-04/documents/4_secondarycontainment_impracticability_2014.pdf"
    },
    {
      "label": "UK HSE: secondary containment technical measures",
      "url": "https://hse.gov.uk/comah/sragtech/techmeascontain.htm"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://tank-inspection-resource.vercel.app/tanks/tank-secondary-containment-inspection-and-integrity" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://tank-inspection-resource.vercel.app/tanks/tank-secondary-containment-inspection-and-integrity", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
