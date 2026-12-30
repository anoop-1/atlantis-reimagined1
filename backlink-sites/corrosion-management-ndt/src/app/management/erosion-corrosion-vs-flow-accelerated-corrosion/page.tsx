// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "corrosion-management-ndt",
  "path": "/management/erosion-corrosion-vs-flow-accelerated-corrosion",
  "title": "Erosion-Corrosion vs Flow-Accelerated Corrosion",
  "description": "How to tell erosion-corrosion from flow-accelerated corrosion by water chemistry, surface pattern and location, and how to grid and trend the wall.",
  "h1": "Erosion-Corrosion vs Flow-Accelerated Corrosion: Telling Them Apart on a Thinned Pipe",
  "summary": "Flow-accelerated corrosion dissolves the protective oxide on carbon steel in fast, low-oxygen water or wet steam. Erosion-corrosion adds mechanical damage from solids, droplets or bubbles that strip the film. Both thin elbows and tees. The difference matters because chemistry and chromium help with one, while slower flow, cleaner fluid and harder surfaces help with the other.",
  "offer": "inspection",
  "handoff": "Outside support is useful when a thinned fitting has to be mapped quickly and its neighbours checked in the same outage. Ask for the grid layout, operating hours and every reading, so that the next survey can be compared point for point.",
  "sections": [
    {
      "heading": "Same thin elbow, two different causes",
      "html": "\u003cp>Picture the corrosion engineer who has just been handed a thickness sheet for an elbow downstream of a control valve. The outside radius has lost a third of its wall. The next question from operations will be \"where else?\" That answer depends on the cause.\u003c/p>\u003cp>\u003cstrong>Flow-accelerated corrosion (FAC)\u003c/strong> is a chemical process. Hot water with very little oxygen forms a thin magnetite layer on carbon steel. Moving water carries dissolved iron away from that layer, so the layer keeps dissolving and the steel keeps feeding it. No particles are needed.\u003c/p>\u003cp>\u003cstrong>Erosion-corrosion\u003c/strong> has a mechanical part. Sand, catalyst, droplets or collapsing bubbles remove the film or the metal, and fresh metal then corrodes. Take the impact away and most of the damage stops.\u003c/p>\u003cp>If the fluid is clean, deaerated boiler water or wet steam and the pipe is plain carbon steel, start with FAC. If the fluid carries solids or fast droplets, or if the metal is an alloy that should shrug off FAC, start with erosion-corrosion.\u003c/p>"
    },
    {
      "heading": "Side by side",
      "html": "\u003ctable>\u003ccaption>Clues that separate the two\u003c/caption>\u003cthead>\u003ctr>\u003cth>Clue\u003c/th>\u003cth>Points to FAC\u003c/th>\u003cth>Points to erosion-corrosion\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Fluid\u003c/td>\u003ctd>Deaerated feedwater, condensate, wet steam\u003c/td>\u003ctd>Slurry, catalyst fines, sandy well fluids, droplet-laden gas, amine or acid at speed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metal affected\u003c/td>\u003ctd>Plain carbon steel; low-chromium steel much less\u003c/td>\u003ctd>Carbon steel, copper alloys and sometimes stainless steel\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Surface\u003c/td>\u003ctd>Smooth or scalloped, like orange peel or fish scales; thin dark film\u003c/td>\u003ctd>Grooves, waves, horseshoe or teardrop pits with a direction; often bright metal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Spread\u003c/td>\u003ctd>Broad thinning over an area beyond a flow disturbance\u003c/td>\u003ctd>Sharper boundary at the impact point\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Effect of oxygen\u003c/td>\u003ctd>Very low oxygen makes it worse\u003c/td>\u003ctd>Oxygen usually makes the corrosion part worse\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chromium in the steel\u003c/td>\u003ctd>Even a small amount slows it strongly\u003c/td>\u003ctd>Helps less if impact is severe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Effect of removing solids\u003c/td>\u003ctd>None\u003c/td>\u003ctd>Large\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Surface pattern is a clue, not a verdict. Fine horseshoe marks appear in clean-water FAC as well. In one laboratory study of SA-106 Grade B in 290 °C water, horseshoe pits lined up with the flow with no solids present. Use at least three of the rows before naming the mechanism.\u003c/p>"
    },
    {
      "heading": "What laboratory work says about speed",
      "html": "\u003cp>That same study, published in Materials in 2023, tested carbon steel at pH 9.7 with less than 10 ppb of dissolved oxygen. The rate rose from 0.072 mm/year at 1.63 m/s to 0.123 mm/year at 4.34 m/s. The rise was close to a straight line, and moving water was far worse than still water.\u003c/p>\u003cp>The authors also describe a change at higher speeds. When the shear at the wall is strong enough to break or lift the oxide, erosion starts and mixes with FAC. They class that mixed state as erosion-corrosion. So the two names are ends of a range, and a pipe can move along it when throughput goes up.\u003c/p>\u003cp>Do not carry those rates into a plant calculation. They belong to one steel, one chemistry and one test loop. The useful part is the trend.\u003c/p>"
    },
    {
      "heading": "A quick test when throughput has changed",
      "html": "\u003cp>Chemical dissolution limited by flow tends to rise roughly in step with velocity. Wear by impact rises much faster, often described by a power of velocity. That gives a simple check. The powers below are chosen for illustration.\u003c/p>\u003ctable>\u003ccaption>Example: a flow increase of 20% on a line losing 0.20 mm/year\u003c/caption>\u003cthead>\u003ctr>\u003cth>Assumed behaviour\u003c/th>\u003cth>Working\u003c/th>\u003cth>New rate\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>In step with velocity\u003c/td>\u003ctd>0.20 × 1.2\u003c/td>\u003ctd>0.24 mm/year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Square of velocity\u003c/td>\u003ctd>0.20 × 1.2 × 1.2\u003c/td>\u003ctd>0.29 mm/year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cube of velocity\u003c/td>\u003ctd>0.20 × 1.2 × 1.2 × 1.2\u003c/td>\u003ctd>0.35 mm/year\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Suppose the next survey shows about 0.35 mm/year. Velocity-controlled dissolution alone does not explain it. Look for solids, flashing or droplets. If the survey shows 0.24, FAC remains a fair explanation. Measurement scatter can easily hide the gap between these rows on a short interval, so check the reading quality first with the \u003ca href=\"/management/corrosion-rate-vs-thickness-trends-what-the-data-says\">thickness trend guide\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Three mistakes that lead to the wrong name",
      "html": "\u003cp>\u003cstrong>Calling every bright elbow erosion.\u003c/strong> A cut-out that has been grit blasted or cleaned in acid is always bright. Look at the surface before anyone cleans it, or ask how it was prepared.\u003c/p>\u003cp>\u003cstrong>Trusting the alloy on the drawing.\u003c/strong> One plain carbon steel fitting in a chromium-bearing line will thin while its neighbours hold. Test the metal of the thin fitting and of the pieces on each side. A heat of carbon steel with a trace more chromium can also last longer than its twin, which makes sister fittings disagree.\u003c/p>\u003cp>\u003cstrong>Blaming average speed.\u003c/strong> The line velocity on the data sheet is the average in straight pipe. Behind a half-open valve the local speed and turbulence are far higher. Ask for valve positions over the run, not only the design flow.\u003c/p>"
    },
    {
      "heading": "Where each one sits in the plant",
      "html": "\u003cp>Both favour places where flow is disturbed. FAC needs the right water. Erosion-corrosion needs the right impact.\u003c/p>\u003ctable>\u003ccaption>Search list by location\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Likely mechanism\u003c/th>\u003cth>Where on the fitting\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Feedwater elbow close behind a control valve or orifice\u003c/td>\u003ctd>FAC\u003c/td>\u003ctd>Outer bend and the pipe just downstream\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tee where a branch joins a header\u003c/td>\u003ctd>FAC\u003c/td>\u003ctd>Opposite the branch and at the branch edge\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Expander after a valve\u003c/td>\u003ctd>FAC, or cavitation if pressure recovers there\u003c/td>\u003ctd>Large end and first length of pipe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wet steam extraction or drain line\u003c/td>\u003ctd>FAC with droplets\u003c/td>\u003ctd>Outer bend; can be off-centre\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heater drain line after the level valve\u003c/td>\u003ctd>Flashing plus FAC\u003c/td>\u003ctd>Valve outlet and the first bend\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fluid catalytic cracking slurry line\u003c/td>\u003ctd>Solids erosion\u003c/td>\u003ctd>Outer bend, reducers, thermowells\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Amine line after a pressure let-down\u003c/td>\u003ctd>Erosion-corrosion as acid gas flashes\u003c/td>\u003ctd>First fittings after the valve\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tube inlets in cooling water service\u003c/td>\u003ctd>Inlet-end attack\u003c/td>\u003ctd>First few tube diameters\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pump casing and impeller\u003c/td>\u003ctd>Cavitation or solids\u003c/td>\u003ctd>Impeller inlet and casing cutwater\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A backing ring, mismatch or weld root that sticks into the flow makes its own disturbance. The thin spot is then a band just beyond the weld, where a normal elbow grid has no points.\u003c/p>"
    },
    {
      "heading": "Laying out a grid that will catch it",
      "html": "\u003cp>One reading on the outer bend is not an inspection for either mechanism. Damage can sit to one side, or in the straight pipe after the fitting. A marked grid makes the survey repeatable.\u003c/p>\u003col>\u003cli>Start the grid upstream of the fitting weld and carry it at least two pipe diameters downstream. Go further after a valve or orifice.\u003c/li>\u003cli>Choose a spacing smaller than the damage patch you need to find. Large pipe can take a wider grid than small pipe.\u003c/li>\u003cli>Mark a zero line and the flow direction with paint or low-stress marks that will survive insulation.\u003c/li>\u003cli>Scan inside each grid square and record the lowest reading in it, not only the reading at the crossing.\u003c/li>\u003cli>Add points within a few millimetres of each weld toe, on both sides.\u003c/li>\u003cli>If the lowest value is at the edge of the grid, extend the grid until the wall recovers.\u003c/li>\u003cli>On rough inner surfaces, save the waveform for the lowest points. Scalloped steel scatters the echo and can give a doubled or late reading.\u003c/li>\u003c/ol>\u003cp>Pulsed eddy current can rank insulated bends, but it averages over its footprint. Radiographic profiles show a small-bore bend well. Guided waves struggle past bends, which is exactly where this damage sits.\u003c/p>"
    },
    {
      "heading": "Worked example: wear per operating hour",
      "html": "\u003cp>FAC stops when flow stops. A calendar rate therefore mixes running time with shutdown time. Use hours on line. In this example no baseline exists, so wear is estimated from the thickest and thinnest readings in one ring around the bend. That assumes the ring began at even thickness, which a formed elbow never quite did.\u003c/p>\u003cul>\u003cli>Thickest reading in the ring: 11.2 mm. Thinnest: 7.6 mm.\u003c/li>\u003cli>Estimated wear: 11.2 − 7.6 = 3.6 mm.\u003c/li>\u003cli>Hours on line since installation: 90,000.\u003c/li>\u003cli>Wear rate: 3.6 ÷ 90 = 0.040 mm per 1,000 hours.\u003c/li>\u003cli>Planned running before the next outage: 16,000 hours. Expected wear: 16 × 0.040 = 0.64 mm.\u003c/li>\u003cli>Expected thickness then: 7.6 − 0.64 = 6.96 mm.\u003c/li>\u003c/ul>\u003cp>If the required thickness is 6.0 mm, the margin at the next outage is 0.96 mm. That is thin cover for an estimate built on one survey. Many engineers would add a safety factor to the wear. With a factor of 1.5, wear becomes 0.96 mm and the thickness 6.64 mm. The figures are illustrative; the required thickness and any factor come from the owner's programme.\u003c/p>\u003cp>Then ask the more useful question: which sister fittings have the same water, steel and geometry, and have never been measured?\u003c/p>"
    },
    {
      "heading": "Fixes that work for one and not the other",
      "html": "\u003ctable>\u003ccaption>Matching the remedy to the cause\u003c/caption>\u003cthead>\u003ctr>\u003cth>Remedy\u003c/th>\u003cth>Effect on FAC\u003c/th>\u003cth>Effect on erosion-corrosion\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Raise pH within the water treatment limits\u003c/td>\u003ctd>Strong\u003c/td>\u003ctd>Little, unless the liquid is corrosive\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Control oxygen and scavenger feed\u003c/td>\u003ctd>Strong; feeding too much scavenger can hurt\u003c/td>\u003ctd>Small\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Replace with chromium-bearing steel\u003c/td>\u003ctd>Strong\u003c/td>\u003ctd>Partial\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hard facing or ceramic lining\u003c/td>\u003ctd>Not usually needed\u003c/td>\u003ctd>Strong against solids\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Filter or settle solids\u003c/td>\u003ctd>None\u003c/td>\u003ctd>Strong\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Longer radius bend, larger bore\u003c/td>\u003ctd>Some\u003c/td>\u003ctd>Strong\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Move or resize the let-down valve\u003c/td>\u003ctd>Moves the thin spot\u003c/td>\u003ctd>Strong where flashing is the cause\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld build-up in the same carbon steel\u003c/td>\u003ctd>Buys time only\u003c/td>\u003ctd>Buys time only\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Like-for-like replacement resets the clock and nothing else. The new elbow starts thinning on its first day. If the replacement is alloy, check the plain carbon steel pipe just downstream as well. It now receives the disturbed flow and has had none of the benefit.\u003c/p>\u003cp>Water chemistry belongs to the boiler or process chemist. Share the thickness map with that person. It shows whether last year's chemistry change did anything.\u003c/p>"
    },
    {
      "heading": "What to write down before the insulation goes back",
      "html": "\u003cp>A good record lets someone else reach the same conclusion. It should hold:\u003c/p>\u003cul>\u003cli>Line, fitting, heat or material check, and measured chromium content if a material test was done.\u003c/li>\u003cli>Grid drawing with zero line, flow direction and extent.\u003c/li>\u003cli>Every reading, the lowest value and its position, and the waveform for it.\u003c/li>\u003cli>Hours on line, and any change in flow, temperature, pH, oxygen or valve trim.\u003c/li>\u003cli>Photograph of the inside surface if the fitting was cut out, with flow direction marked.\u003c/li>\u003cli>Mechanism assigned, the clues used, and what would change that view.\u003c/li>\u003cli>Sister fittings listed for inspection, with the reason for each.\u003c/li>\u003c/ul>\u003cp>Keep a cut-out section when one becomes available. A split elbow on a bench settles arguments that years of thickness data cannot. For related reading see erosion damage and the \u003ca href=\"/industry\">refinery corrosion page\u003c/a>. Where wall is close to its limit, the owner's engineer decides on repair, replacement or fitness-for-service.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is flow-accelerated corrosion a type of erosion?",
      "a": "Not in the strict sense. FAC is dissolution of the oxide layer, sped up by flow. Erosion removes material by impact. Older documents use the names loosely, so check what a report means before comparing data."
    },
    {
      "q": "Can stainless steel suffer flow-accelerated corrosion?",
      "a": "The classic form affects plain carbon steel. Steels with enough chromium resist it strongly. Stainless steel can still be worn by solids, droplets or cavitation, which are different problems with different fixes."
    },
    {
      "q": "Why did the straight pipe thin when the elbow looks fine?",
      "a": "Disturbed flow carries on past the fitting. A protruding weld root, an orifice or a resistant alloy elbow can also shift the worst wear into the pipe after it. Carry the grid downstream for this reason."
    },
    {
      "q": "Does adding oxygen stop FAC?",
      "a": "A small controlled amount can make the oxide more protective in some water systems. It can cause pitting or other damage in others. It is a chemistry decision for the plant chemist, not a field fix."
    },
    {
      "q": "How often should susceptible fittings be measured?",
      "a": "Base it on wear per operating hour, the margin above required thickness and the length of the next run. Repeat sooner after a change in throughput, water chemistry or valve arrangement."
    },
    {
      "q": "Is software enough to choose inspection points?",
      "a": "Prediction software helps rank fittings when the inputs are right. It cannot see an unrecorded material change or a protruding weld. Use measured results to correct it and add points from field knowledge."
    }
  ],
  "related": [
    "/management/corrosion-rate-vs-thickness-trends-what-the-data-says",
    "/industry"
  ],
  "references": [
    {
      "label": "Microstructural Understanding of Flow Accelerated Corrosion of SA106B Carbon Steel in High-Temperature Water, Materials 2023",
      "url": "https://doi.org/10.3390/ma16113981"
    },
    {
      "label": "White Rose Research Online: Flow Accelerated Corrosion in NPPs, a detailed review",
      "url": "https://eprints.whiterose.ac.uk/id/eprint/234232/1/Flow%20Accelerated%20Corrosion%20in%20NPPs%20A%20Detailed%20Review.pdf"
    },
    {
      "label": "VTT Technical Research Centre of Finland, report VTT-R-08125-10",
      "url": "https://sarjaweb.vtt.fi/julkaisut/muut/2010/VTT-R-08125-10.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://corrosion-management-ndt.vercel.app/management/erosion-corrosion-vs-flow-accelerated-corrosion" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://corrosion-management-ndt.vercel.app/management/erosion-corrosion-vs-flow-accelerated-corrosion", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
