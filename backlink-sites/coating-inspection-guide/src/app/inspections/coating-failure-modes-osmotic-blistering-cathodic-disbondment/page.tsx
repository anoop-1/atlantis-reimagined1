// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "coating-inspection-guide",
  "path": "/inspections/coating-failure-modes-osmotic-blistering-cathodic-disbondment",
  "title": "Osmotic Blistering vs Cathodic Disbondment in Coatings",
  "description": "Tell osmotic blisters from cathodic disbondment on steel: where each starts, what the liquid shows, which samples to take and what the repair must change.",
  "h1": "Osmotic blistering or cathodic disbondment: how to tell them apart",
  "summary": "Osmotic blisters grow where water is drawn through intact film toward something soluble underneath, such as salt or trapped solvent. Cathodic disbondment starts at a break in the film when protective current makes the steel surface strongly alkaline. Position, liquid pH and the state of the steel usually separate them, but take samples before cleaning or blasting.",
  "offer": "inspection",
  "handoff": "Get independent help when a lining fails inside its warranty period, or when blisters and cathodic protection problems appear together. Offer the original coating records, potential readings, photographs and any liquid samples kept.",
  "sections": [
    {
      "heading": "First question: is there a break in the film?",
      "html": "\u003cp>You have drained a tank, or dug up a pipe, and the coating is lifting. The owner wants a cause by the end of the week. Begin with the simplest observation. Osmotic blisters form under film that looks whole. Cathodic disbondment spreads outward from a scratch, pinhole, weld edge or other damage where steel is exposed.\u003c/p>\u003ctable>\u003ccaption>Two failures side by side\u003c/caption>\u003cthead>\u003ctr>\u003cth>Clue\u003c/th>\u003cth>Osmotic blistering\u003c/th>\u003cth>Cathodic disbondment\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Where it starts\u003c/td>\u003ctd>Under intact film, scattered or in patches\u003c/td>\u003ctd>At a holiday or damage, spreading outward\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Needs applied or galvanic current?\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Yes, from cathodic protection or a nearby active metal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Liquid beneath\u003c/td>\u003ctd>Often present; carries salt, glycol or solvent\u003c/td>\u003ctd>May be present; strongly alkaline\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Steel when freshly opened\u003c/td>\u003ctd>May be bright, dark or lightly rusted\u003c/td>\u003ctd>Often bright, sometimes with a dark or pale deposit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shape\u003c/td>\u003ctd>Domes, from pinhead size upward\u003c/td>\u003ctd>Loose film that peels back with a knife\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pattern to look for\u003c/td>\u003ctd>Hand prints, drips, old pits, one work shift\u003c/td>\u003ctd>Near anodes, around damage, along weld edges\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Real jobs can show both. Blisters may break, expose steel, and then become the starting point for disbondment.\u003c/p>"
    },
    {
      "heading": "How water gets under a sound coating",
      "html": "\u003cp>Every organic coating lets a little water vapour through. That alone is normal. Trouble starts when the water meets something it can dissolve. A drop of strong solution forms at the steel, and more water moves toward it from the weaker solution outside. Pressure rises until the film lifts.\u003c/p>\u003cp>The pressure can be estimated for a dilute solution with a simple formula: pressure = 2 × concentration × 0.0831 × temperature in kelvin, for common salt.\u003c/p>\u003ctable>\u003ccaption>Example: driving pressure at 25°C (ideal estimate)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Liquid under the film\u003c/th>\u003cth>Liquid outside\u003c/th>\u003cth>Approximate difference\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Salt solution, 0.1 mole per litre (5 bar)\u003c/td>\u003ctd>Pure water (0 bar)\u003c/td>\u003ctd>5 bar\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Salt solution, 0.6 mole per litre (30 bar)\u003c/td>\u003ctd>Pure water (0 bar)\u003c/td>\u003ctd>30 bar\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Salt solution, 0.6 mole per litre (30 bar)\u003c/td>\u003ctd>Salt water of the same strength (30 bar)\u003c/td>\u003ctd>About zero\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>These are illustrative numbers from an idealised formula, not values to expect in a blister. They do explain something seen in practice. A lining over salty steel can blister faster in clean or demineralised water than in seawater, because the difference across the film is larger. The purest water in the plant may be the hardest on a poorly cleaned tank.\u003c/p>"
    },
    {
      "heading": "Sources of soluble material to look for",
      "html": "\u003cul>\u003cli>\u003cstrong>Salt left on the steel.\u003c/strong> Old immersed or coastal steel holds salt at the bottom of pits, even after blasting.\u003c/li>\u003cli>\u003cstrong>Contaminated abrasive or wash water.\u003c/strong> The whole area may then be affected evenly.\u003c/li>\u003cli>\u003cstrong>Trapped solvent.\u003c/strong> Heavy film, short overcoat times or poor tank ventilation leave water-soluble solvents such as glycol ethers inside the coating.\u003c/li>\u003cli>\u003cstrong>Hand marks and sweat.\u003c/strong> Blisters in the shape of fingers are rare but hard to argue with.\u003c/li>\u003cli>\u003cstrong>Salt between coats.\u003c/strong> If blisters lie between layers, the contamination arrived during the overcoat interval, not before the primer.\u003c/li>\u003c/ul>\u003cp>A temperature difference makes matters worse. When the liquid is warmer than the steel wall, water is driven toward the cold steel. This is often called cold-wall effect. Compare insulated and uninsulated parts of the same tank before blaming workmanship.\u003c/p>"
    },
    {
      "heading": "How protective current can lift a coating",
      "html": "\u003cp>Cathodic protection makes steel the cathode of a cell so that it does not rust. At any bare spot, oxygen and water react at the steel and leave hydroxide behind. The liquid there becomes strongly alkaline. At more negative potentials, hydrogen gas may form as well.\u003c/p>\u003cp>High alkalinity attacks the bond between coating and steel, and the oxide layer that the bond relies on. The loosened zone creeps out from the edge of the damage. A small loose rim around an old holiday can be tolerable, because current may still protect the steel. The serious case is film that has come loose but still covers the steel and blocks current from reaching it.\u003c/p>\u003ctable>\u003ccaption>Laboratory tests that rank coatings for this\u003c/caption>\u003cthead>\u003ctr>\u003cth>ASTM method\u003c/th>\u003cth>Setting\u003c/th>\u003cth>Use\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>G8\u003c/td>\u003ctd>Pipeline coatings at room temperature\u003c/td>\u003ctd>Compare how far film loosens from a made hole\u003c/td>\u003c/tr>\u003ctr>\u003ctd>G42\u003c/td>\u003ctd>Pipeline coatings at raised temperature\u003c/td>\u003ctd>Same comparison for hot lines\u003c/td>\u003c/tr>\u003ctr>\u003ctd>G95\u003c/td>\u003ctd>Attached cell method\u003c/td>\u003ctd>Listed as withdrawn; older data sheets may still quote it\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The result is usually a distance or area of loosened film after a fixed time. It ranks products under one set of conditions. It does not predict how many millimetres will loosen on your pipe each year.\u003c/p>"
    },
    {
      "heading": "Sampling before anyone cleans the surface",
      "html": "\u003cp>Evidence disappears quickly once a pressure washer starts. Ask for a hold on cleaning, and work through these steps on several places, including one that looks sound.\u003c/p>\u003col>\u003cli>Photograph the whole area, then each blister with a scale and a location mark.\u003c/li>\u003cli>Rate blister size and density with ASTM D714. It uses reference pictures for size and the words few, medium, medium dense and dense for number. The size scale runs backwards: 10 means none, and lower numbers mean larger blisters.\u003c/li>\u003cli>Dry the outside. Draw liquid from an unbroken blister with a clean syringe. Wear eye protection and gloves, because the liquid can be caustic and under pressure.\u003c/li>\u003cli>Test the pH at once with fresh paper. Exposure to air changes it.\u003c/li>\u003cli>Keep the rest in a clean sealed vial for ion and solvent analysis.\u003c/li>\u003cli>Open the blister and note which layer let go: steel to primer, or coat to coat.\u003c/li>\u003cli>Look at the steel colour in the first few seconds. Bright metal can rust while you change lenses.\u003c/li>\u003cli>Peel outward from a holiday with a blunt knife and measure how far the loose film extends.\u003c/li>\u003cli>Measure film thickness on sound coating nearby.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "Reading the evidence together",
      "html": "\u003cp>No single clue is enough. A high pH strongly suggests cathodic activity, but a rusting pit inside a blister also has alkaline areas around it. A neutral or slightly acidic liquid with high conductivity points toward salt. A sweet or solvent smell suggests retained solvent, though smelling samples on purpose is not a safe test; send them to a laboratory.\u003c/p>\u003ctable>\u003ccaption>Example: three findings from one tank floor\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Observation\u003c/th>\u003cth>Reasonable reading\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Centre plates\u003c/td>\u003ctd>Small dense blisters, film whole, liquid near pH 6, very conductive\u003c/td>\u003ctd>Osmotic; test steel for salt and review wash records\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Around two anodes\u003c/td>\u003ctd>Loose film 30 mm out from chips, liquid near pH 12, bright steel\u003c/td>\u003ctd>Cathodic disbondment; check potentials and anode position\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Below the manway\u003c/td>\u003ctd>Large blisters between coats only\u003c/td>\u003ctd>Contamination or solvent between coats; check overcoat log\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The case is invented. It shows why one label for the whole tank would be wrong. Three areas have three causes, and a single repair method would leave at least one of them in place. Write “consistent with” when the evidence supports a cause without proving it.\u003c/p>"
    },
    {
      "heading": "Salt testing: turning a meter reading into a number",
      "html": "\u003cp>Surface salt is often measured by the Bresle patch method. A patch is stuck to the steel, water is injected and worked for the set time, and conductivity is read. ISO 8502-6 covers extraction and ISO 8502-9 covers conductivity.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> A patch of 1,250 mm² is used with 3 ml of water. Conductivity rises by 20 microsiemens per centimetre above the blank. With a factor of 5, which ISO 8502-9 uses for a typical salt mix, the result is 24 mg/m², the same as 2.4 µg/cm². Some instruments and older procedures use 6 instead, so record the factor with the result. Mixing up the two units is a tenfold error, so always write them out.\u003c/p>\u003cp>Limits vary with service. Published guidance quotes 50 mg/m² for ship ballast tanks under the maritime performance standard, and 20 mg/m² in ISO 12944-9 for offshore systems. Confirm the figure and edition named in your contract. Conductivity counts all dissolved ions and does not identify chloride. Under a failed lining, test cleaned steel in the blistered zone and in a good zone. A clear difference between them says more than either value alone.\u003c/p>"
    },
    {
      "heading": "A repair has to change the cause",
      "html": "\u003ctable>\u003ccaption>Matching the repair to the cause\u003c/caption>\u003cthead>\u003ctr>\u003cth>Cause found\u003c/th>\u003cth>What must change\u003c/th>\u003cth>If it is ignored\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Salt on steel\u003c/td>\u003ctd>Wash, blast and retest until the salt limit is met\u003c/td>\u003ctd>Blisters return in the same places\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Trapped solvent\u003c/td>\u003ctd>Thinner coats, longer intervals, more ventilation\u003c/td>\u003ctd>New blisters in the thickest film\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Salt between coats\u003c/td>\u003ctd>Clean and test before each coat\u003c/td>\u003ctd>Coats separate again\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cold steel wall\u003c/td>\u003ctd>Insulation or a lining made for the temperature difference\u003c/td>\u003ctd>Early blistering on the same wall\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Too much protective current\u003c/td>\u003ctd>Review potentials and anode layout with a corrosion specialist\u003c/td>\u003ctd>New film loosens around each holiday\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Mechanical damage\u003c/td>\u003ctd>Repair holidays and protect from impact\u003c/td>\u003ctd>Loose rims grow slowly\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Blistered lining is not always an emergency. Small, unbroken, stable blisters over steel that is not rusting may be left and watched if the owner and the coating supplier agree. Opening them all can do more harm than waiting. Map them, measure a few and compare at the next outage.\u003c/p>\u003cp>Broken blisters with rust need steel thickness readings. Clean to sound metal, measure pit depth and remaining wall, and pass the figures to the owner’s inspector. Judging whether the steel can stay in service belongs to the owner’s engineer. After recoating, a \u003ca href=\"/inspections/holiday-detection-low-voltage-vs-high-voltage\">holiday test\u003c/a> checks the new film for openings but will not reveal salt sealed beneath it.\u003c/p>"
    },
    {
      "heading": "Repair now, later, or not at all",
      "html": "\u003cp>Not every blister needs a blasting crew this shutdown. Sort them by what they threaten.\u003c/p>\u003ctable>\u003ccaption>A triage to agree with the owner\u003c/caption>\u003cthead>\u003ctr>\u003cth>What is found\u003c/th>\u003cth>Sensible first response\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Broken blisters with pitting beneath\u003c/td>\u003ctd>Measure pit depth and remaining wall, then repair before return to service\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Intact blisters, bright steel, few in number\u003c/td>\u003ctd>Map, photograph and recheck at the next opening, if the lining maker agrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dense blistering across a whole course\u003c/td>\u003ctd>Treat as a system failure; patches will chase the edge\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lifting around breaks on a protected structure\u003c/td>\u003ctd>Review the protection potential before recoating\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Opening an intact blister ends its life as a barrier. Open only as many as the diagnosis needs, and plan how each opened spot will be closed. When blisters are left in place, record their size and count inside a marked frame, so that growth can be proved later instead of argued about.\u003c/p>"
    },
    {
      "heading": "What a failure report should and should not say",
      "html": "\u003cp>Give facts first: locations, counts, photographs, pH, laboratory results, thickness and potentials. Then give the reading of those facts, how sure you are, and what was not tested. List the original application records you asked for and never received.\u003c/p>\u003cp>Stay out of blame. “Salt was found under the primer in the centre plates” is a finding. “The contractor failed to wash the steel” is a claim about people, and the record may show that no wash was specified. The article on \u003ca href=\"/blog/coating-inspection-records-that-survive-a-warranty-dispute\">records in a warranty dispute\u003c/a> explains why that distinction pays off, and \u003ca href=\"/defects\">the defects page\u003c/a> covers other forms of coating breakdown.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can osmotic blistering happen without cathodic protection?",
      "a": "Yes. It needs water, a film that passes some of it, and soluble material underneath. Fibreglass boat hulls blister in a similar way with no steel or current involved."
    },
    {
      "q": "Does a high pH prove cathodic disbondment?",
      "a": "No. It is strong evidence when found with bright steel at the edge of a holiday and a protection system in use. Ordinary corrosion also creates alkaline zones, so read pH with the other clues."
    },
    {
      "q": "Should every blister be broken and repaired?",
      "a": "Not by default. Repair broken ones and those with rust beneath. Intact, stable blisters may be monitored if the owner and coating supplier agree, especially when repair would disturb sound film."
    },
    {
      "q": "Will a thicker coating stop blistering?",
      "a": "It slows water down, but salt or solvent left below still draws it in. Very thick coats can also trap solvent and cause the problem they were meant to prevent."
    },
    {
      "q": "How quickly can osmotic blisters appear?",
      "a": "It ranges from weeks to years, depending on temperature, water purity, film and contamination. Early blistering in clean, warm water is a good reason to look at surface salt and solvent first."
    },
    {
      "q": "Does turning down cathodic protection solve disbondment?",
      "a": "It might reduce the rate, but it can also leave bare steel without enough protection. A corrosion specialist should review potentials before anyone changes the output."
    }
  ],
  "related": [
    "/inspections/holiday-detection-low-voltage-vs-high-voltage",
    "/defects",
    "/blog/coating-inspection-records-that-survive-a-warranty-dispute"
  ],
  "references": [
    {
      "label": "DeFelsko: interpreting soluble salt results by the Bresle method",
      "url": "https://www.defelsko.com/resources/how-to-interpret-soluble-salt-test-results-understanding-iso-8502-6-9-bresle-method"
    },
    {
      "label": "ASTM D714: evaluating degree of blistering of paints",
      "url": "https://store.astm.org/d0714-25.html"
    },
    {
      "label": "ASTM G8: cathodic disbonding of pipeline coatings",
      "url": "https://store.astm.org/g0008-24.html"
    },
    {
      "label": "ASTM G42: cathodic disbonding at elevated temperature",
      "url": "https://store.astm.org/g0042-11r19e01.html"
    },
    {
      "label": "Soft Matter (2021): research paper on osmotic blistering",
      "url": "https://pubs.rsc.org/en/content/articlehtml/2021/sm/d1sm00986a"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://coating-inspection-guide.vercel.app/inspections/coating-failure-modes-osmotic-blistering-cathodic-disbondment" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://coating-inspection-guide.vercel.app/inspections/coating-failure-modes-osmotic-blistering-cathodic-disbondment", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
