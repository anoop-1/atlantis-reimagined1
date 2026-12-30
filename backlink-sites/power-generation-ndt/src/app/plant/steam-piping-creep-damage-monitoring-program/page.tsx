// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "power-generation-ndt",
  "path": "/plant/steam-piping-creep-damage-monitoring-program",
  "title": "Steam Piping Creep Monitoring: Where, How and How Often",
  "description": "Set up a creep monitoring program for main steam and hot reheat piping: rank the welds, know what replicas and ultrasonics miss, and set the next check.",
  "h1": "Creep monitoring for main steam and hot reheat piping",
  "summary": "A creep monitoring program for steam piping has three parts: a ranked list of welds, two kinds of test on the worst of them, and a rule for when to come back. Replicas show early damage at the surface. Ultrasonic testing looks below it. Neither proves that a weld is free of damage, so support condition and temperature history belong in the same file.",
  "offer": "consulting",
  "handoff": "Get independent technical support when the program has no written ranking method, when replica and ultrasonic results disagree, or when a procedure for Grade 91 welds has to be written and demonstrated. Remaining life and fitness-for-service stay with the owner’s engineer.",
  "sections": [
    {
      "heading": "Three decisions the program owner has to make",
      "html": "\u003cp>Creep is slow stretching of metal under steady stress at high temperature. In steam piping it takes years, and then a weld can fail with little warning. If you own the program, you must decide which welds to test, with what, and when to test again. Everything else is administration.\u003c/p>\u003cp>Do not start by asking a contractor for “10 percent of welds”. Ten percent chosen by easy access tells you about the easy welds. One terminal weld at a turbine stop valve, loaded by a seized hanger, is worth more than twenty straight-run welds at floor level.\u003c/p>"
    },
    {
      "heading": "What the B31.1 piping code expects of an owner",
      "html": "\u003cp>In the United States and elsewhere, power piping is often built to ASME B31.1. Its Chapter VII deals with operation and maintenance and defines \u003cstrong>covered piping systems\u003c/strong>. EPRI’s compliance guide and an article in POWER describe them as main steam, hot reheat, cold reheat and boiler feedwater piping of nominal pipe size 4 and larger, plus other piping of that size above 750 °F (about 400 °C) or 1,025 psi (about 7.1 MPa).\u003c/p>\u003ctable>\u003ccaption>Chapter VII as an owner’s to-do list, from the POWER summary\u003c/caption>\u003cthead>\u003ctr>\u003cth>Paragraph\u003c/th>\u003cth>Subject\u003c/th>\u003cth>What it means on site\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>139\u003c/td>\u003ctd>Written procedures\u003c/td>\u003ctd>Someone can show how the system is run and looked after\u003c/td>\u003c/tr>\u003ctr>\u003ctd>140\u003c/td>\u003ctd>Condition assessment\u003c/td>\u003ctd>A documented review of each covered system\u003c/td>\u003c/tr>\u003ctr>\u003ctd>141\u003c/td>\u003ctd>Records\u003c/td>\u003ctd>Drawings, materials, repairs and reports kept for the life of the piping\u003c/td>\u003c/tr>\u003ctr>\u003ctd>142\u003c/td>\u003ctd>People\u003c/td>\u003ctd>Testing, welding and heat treatment by qualified staff\u003c/td>\u003c/tr>\u003ctr>\u003ctd>145\u003c/td>\u003ctd>Creep range\u003c/td>\u003ctd>A prioritized inspection schedule for hot piping\u003c/td>\u003c/tr>\u003ctr>\u003ctd>146\u003c/td>\u003ctd>Dynamic events\u003c/td>\u003ctd>Water or steam hammer is recorded and followed up\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The chapter does not give a fixed number of years between assessments. EPRI’s guide says the operating company sets the period from criticality, past results, transients and failure history. Check paragraph numbers and wording in the edition that applies to your plant, because this table follows a 2018 article.\u003c/p>"
    },
    {
      "heading": "Rank the welds before you scaffold them",
      "html": "\u003cp>Give each weld a score for how likely damage is, and a separate one for what a failure would do. The factors below are ordinary engineering judgement. The points are an example, and your engineer should set the real ones.\u003c/p>\u003ctable>\u003ccaption>Example scoring sheet (invented points)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Factor\u003c/th>\u003cth>0 points\u003c/th>\u003cth>1 point\u003c/th>\u003cth>2 points\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Steel\u003c/td>\u003ctd>Low alloy, records complete\u003c/td>\u003ctd>Low alloy, gaps in records\u003c/td>\u003ctd>Grade 91 or similar, or unknown grade\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld type\u003c/td>\u003ctd>Girth weld, equal thickness\u003c/td>\u003ctd>Girth weld at a thickness change\u003c/td>\u003ctd>Branch, wye, long seam or terminal weld\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Support\u003c/td>\u003ctd>Hangers within range\u003c/td>\u003ctd>One hanger off its mark\u003c/td>\u003ctd>Seized, bottomed or missing support nearby\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Temperature\u003c/td>\u003ctd>Never above design\u003c/td>\u003ctd>Short excursions\u003c/td>\u003ctd>Long or repeated excursions\u003c/td>\u003c/tr>\u003ctr>\u003ctd>History\u003c/td>\u003ctd>Tested, clean\u003c/td>\u003ctd>Never tested\u003c/td>\u003ctd>Past repair or indication\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003ctable>\u003ccaption>Example: three welds scored with that sheet\u003c/caption>\u003cthead>\u003ctr>\u003cth>Weld\u003c/th>\u003cth>Scores in order\u003c/th>\u003cth>Total\u003c/th>\u003cth>Plan\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>MS-04, straight run, low alloy\u003c/td>\u003ctd>0, 0, 0, 1, 0\u003c/td>\u003ctd>1\u003c/td>\u003ctd>Visual at next walkdown\u003c/td>\u003c/tr>\u003ctr>\u003ctd>HR-11, Grade 91 pipe to wye\u003c/td>\u003ctd>2, 2, 0, 1, 1\u003c/td>\u003ctd>6\u003c/td>\u003ctd>Test this outage\u003c/td>\u003c/tr>\u003ctr>\u003ctd>MS-22, valve end, hanger seized\u003c/td>\u003ctd>1, 2, 2, 0, 1\u003c/td>\u003ctd>6\u003c/td>\u003ctd>Free the hanger, then test this outage\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Two welds share a score of 6 for different reasons, so keep the factor scores as well as the total. Also place any weld beside a walkway or control area higher on the consequence list, whatever its likelihood score.\u003c/p>"
    },
    {
      "heading": "Why the edge of a Grade 91 weld is the weak place",
      "html": "\u003cp>In low alloy steel, creep damage may gather in the coarse-grained part of the heat-affected zone (HAZ), in the weld metal or along an old long seam. In 9 to 12 percent chromium steels such as Grade 91, the usual problem is Type IV cracking. It sits in the fine-grained strip near the outer edge of the visible HAZ, next to the unaffected pipe.\u003c/p>\u003cp>A review by TWI reports that Type IV damage gives little visible stretching and that service failures typically came after six to ten years, some as early as 35,000 hours. The effect is not limited to those steels: in older tests on a 2.25 percent chromium steel at 550 °C, welded specimens fell more than 20 percent below the parent steel’s strength beyond 10,000 hours.\u003c/p>\u003cp>The awkward detail for inspection is depth. The same review says the cavities are most crowded near mid-thickness, not at the outer surface. A clean surface replica on a thick Grade 91 weld is therefore weaker evidence than it looks.\u003c/p>\u003cp>Temperature is the other lever. Creep life falls sharply with even a modest rise in metal temperature. Ten years of plant data often says more about risk than one season of testing.\u003c/p>"
    },
    {
      "heading": "Replicas: good evidence from a very small spot",
      "html": "\u003cp>A replica is a plastic film pressed on to polished, etched metal. It copies the grain structure so that cavities can be seen under a microscope. ASTM E1351 describes the practice. TWI calls it the most commonly accepted way to detect creep damage, and says that magnetic particle and ordinary ultrasonic tests cannot see damage before a crack forms.\u003c/p>\u003ch3>Getting a replica worth reading\u003c/h3>\u003col>\u003cli>Etch the weld lightly first, to show where the weld, HAZ and parent pipe really are.\u003c/li>\u003cli>Place the replica across the outer HAZ edge on both sides of the weld, at the clock position with the highest bending load.\u003c/li>\u003cli>Remove the oxide and the soft, carbon-poor skin below it, then polish in stages without heating the metal.\u003c/li>\u003cli>Etch, clean and lift the film. Look at it with a field microscope before moving the scaffold.\u003c/li>\u003cli>Take hardness readings beside the replica, on the same prepared patch.\u003c/li>\u003cli>Check wall thickness where metal has been removed.\u003c/li>\u003c/ol>\u003cp>Poor polishing creates marks that look like cavities, and over-etching widens small holes. A published paper on field metallography warns that a badly chosen spot or poor preparation gives a misleading result. Send doubtful films to a second reader without telling them the first answer.\u003c/p>"
    },
    {
      "heading": "What to use below the surface",
      "html": "\u003ctable>\u003ccaption>Choosing a test for a hot steam weld\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Useful for\u003c/th>\u003cth>Weak at\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Magnetic particle\u003c/td>\u003ctd>Surface cracks at weld toes and supports\u003c/td>\u003ctd>Anything buried, and early cavities\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Replica and hardness\u003c/td>\u003ctd>Early surface damage, soft or hard Grade 91\u003c/td>\u003ctd>Mid-wall damage, and any place a few centimetres away\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shear wave or phased array ultrasonics\u003c/td>\u003ctd>Cracks and dense damage inside the weld and HAZ\u003c/td>\u003ctd>Scattered early cavities\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time-of-flight diffraction (TOFD)\u003c/td>\u003ctd>Early cracks below the surface, and their height\u003c/td>\u003ctd>Material close to both surfaces, awkward branch shapes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Outside diameter or strain gauges over years\u003c/td>\u003ctd>Whole-pipe swelling in low alloy steel\u003c/td>\u003ctd>Type IV damage, which strains only a narrow strip\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>TWI’s creep guidance names TOFD as the option for early cracking below the surface. For any ultrasonic scan aimed at the HAZ, expect the weld cap to be ground flush, as POWER notes for shear wave work. The scan plan should show the beam meeting the HAZ edge at a useful angle on both sides.\u003c/p>\u003cp>Ask for a demonstration on a sample of the same thickness, with reflectors in the HAZ. A report that says “no recordable indications” means little if nobody knows what the set-up could have found. For a sense of how a small target affects the choice of beam and mock-up, compare the page on \u003ca href=\"/plant/turbine-blade-root-inspection-eddy-current-and-paut\">turbine blade roots\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Supports and temperature: the cheapest data you have",
      "html": "\u003cp>Hangers carry the weight and allow the pipe to grow as it heats. When one seizes, the load moves to the next support and to the nearest terminal weld. POWER describes support walkdowns at least once a year, with the unit running, as good industry practice. Add a cold reading at the outage so that travel can be worked out.\u003c/p>\u003ch3>Example: reading one variable spring hanger\u003c/h3>\u003cp>The drawing gives a cold position of 40 mm and a hot position of 65 mm, so travel should be 25 mm. This year’s cold reading is 41 mm and the hot one is 44 mm, a travel of 3 mm. The pipe has not stopped growing. The support, or something beside it, is holding the line. Nearby welds move up the test list this outage, even if last year’s replicas were clean. The readings are illustrative.\u003c/p>\u003cp>Keep the walkdown sheet simple: support number, hot and cold position, stops in or out, rust line, rubbing marks and a photograph of the scale. From the control system, extract hours above design temperature in bands instead of one yearly average, which hides short hot periods.\u003c/p>"
    },
    {
      "heading": "Setting the date for the next look",
      "html": "\u003cp>There is no universal interval. POWER gives the example of an owner choosing a limit of five years for piping identified as a safety risk. That is a company choice, and yours may need to be shorter.\u003c/p>\u003ctable>\u003ccaption>Example decision table to agree with the owner’s engineer\u003c/caption>\u003cthead>\u003ctr>\u003cth>What was found\u003c/th>\u003cth>Before restart\u003c/th>\u003cth>Next look\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>No cavities, supports good, hardness normal\u003c/td>\u003ctd>Nothing\u003c/td>\u003ctd>Normal cycle\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Isolated cavities on one replica\u003c/td>\u003ctd>Second replica nearby, ultrasonic scan\u003c/td>\u003ctd>Sooner than normal, same spot\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cavities lined up along grain boundaries\u003c/td>\u003ctd>Volumetric test, engineer’s review\u003c/td>\u003ctd>Set by calculation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tiny cracks or an ultrasonic crack signal\u003c/td>\u003ctd>Engineer decides on repair or restart\u003c/td>\u003ctd>Not applicable until decided\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Soft Grade 91, no cracks\u003c/td>\u003ctd>Repeat hardness, map the extent, check records\u003c/td>\u003ctd>Set by engineer after review\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>For older low alloy steels, classification charts link cavity patterns to follow-up times. They were not made for 9 to 12 percent chromium steel, and a separate scheme for those steels was proposed only in 2023. Name the chart in the report, and do not carry its times across to Grade 91.\u003c/p>"
    },
    {
      "heading": "The weld file and its limits",
      "html": "\u003cp>One file per weld works better than one report per outage. Put in the drawing number, steel certificate, heat treatment chart, past repairs, support readings and every test with its clock position. Mark the replica spot on the pipe with a low-stress stamp, or give two measured distances, so the next team polishes the same place.\u003c/p>\u003cul>\u003cli>State the area tested in square centimetres, not just “weld tested”.\u003c/li>\u003cli>Keep the replica films and digital images, not only the class given to them.\u003c/li>\u003cli>List the ultrasonic set-up: angles, frequency, scan positions and any side not reached.\u003c/li>\u003cli>Record the grade confirmed on site by positive material identification.\u003c/li>\u003c/ul>\u003cp>Software can plot hardness, hours and hanger travel. A life fraction on the screen is a calculation from the stress, temperature and material data someone entered. It is not a measurement, and it should not close out a finding.\u003c/p>\u003cp>If hot reheat welds must share the outage with boiler work, compare the two scopes using the \u003ca href=\"/plant/boiler-tube-inspection-program-for-fossil-plants\">boiler tube program\u003c/a> page. A tube leak stops a unit. A steam pipe failure can injure people, so consequence should settle the order.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can ultrasonic testing find creep before cracks form?",
      "a": "Ordinary ultrasonic testing generally cannot. It can detect dense damage and cracks inside the wall. Early scattered cavities are seen by microscope, on a replica or a removed sample."
    },
    {
      "q": "Is a clean replica proof that the weld is sound?",
      "a": "No. It describes the surface under the film. In Grade 91 the damage is often denser near mid-thickness, so add a volumetric test on high-ranked welds."
    },
    {
      "q": "Which piping belongs in the program?",
      "a": "Start with main steam and hot reheat, then add the other covered systems in ASME B31.1 Chapter VII. The creep part applies to metal hot enough for creep, while feedwater and cold reheat have other damage to watch."
    },
    {
      "q": "Why check hardness on Grade 91?",
      "a": "Low hardness can show wrong heat treatment and lower creep strength. High hardness can show missing tempering. Field readings scatter, so repeat them on a well-prepared surface before acting."
    },
    {
      "q": "How many replicas does one weld need?",
      "a": "Enough to cover the outer edge of the heat-affected zone on both sides, at the clock position with the highest bending. The number is an engineering choice tied to pipe size and loading."
    },
    {
      "q": "Who works out the remaining life?",
      "a": "The owner’s engineer or a specialist appointed by the owner. The inspection supplies measurements, locations and limits, not the life figure."
    }
  ],
  "related": [
    "/plant/hrsg-tube-inspection-for-combined-cycle-plants",
    "/plant/boiler-tube-inspection-program-for-fossil-plants",
    "/guides/outage-inspection-priority-work-pack"
  ],
  "references": [
    {
      "label": "EPRI 1018998: Guideline for compliance to B31.1 Chapter VII",
      "url": "https://restservice.epri.com/publicdownload/000000000001018998/0/Product"
    },
    {
      "label": "POWER: Implementing an ASME covered piping systems program",
      "url": "https://www.powermag.com/implementing-an-asme-covered-piping-systems-program-2/"
    },
    {
      "label": "TWI: Review of Type IV cracking in 9-12Cr steels",
      "url": "https://www.twi-global.com/technical-knowledge/published-papers/review-of-type-iv-cracking-of-weldments-in-9-12cr-creep-strength-enhanced-ferritic-steels"
    },
    {
      "label": "TWI: What is creep damage and how is it detected?",
      "url": "https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-creep-damage-and-how-is-it-detected"
    },
    {
      "label": "ASTM E1351: Production and evaluation of field metallographic replicas",
      "url": "https://store.astm.org/e1351-01r20.html"
    },
    {
      "label": "De Gruyter: Mobile metallography for creep damage assessment",
      "url": "https://www.degruyterbrill.com/document/doi/10.1515/pm-2024-0069/pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://power-generation-ndt.vercel.app/plant/steam-piping-creep-damage-monitoring-program" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://power-generation-ndt.vercel.app/plant/steam-piping-creep-damage-monitoring-program", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
