// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "weld-quality-resource",
  "path": "/methods/orbital-welding-inspection-semiconductor-pharma-piping",
  "title": "Orbital Weld Inspection for Pharma and Chip Plant Tubing",
  "description": "Inspect orbital tube welds in pharmaceutical and semiconductor systems: coupons, purge, bead shift, colour, borescope checks, blind welds and weld logs.",
  "h1": "Orbital weld inspection for high-purity pharmaceutical and semiconductor tubing",
  "summary": "Orbital weld quality is proved by three things: a good sample weld at the start of the run, unchanged settings and purge during the run, and a clear view of the inside bead afterwards. Check full penetration, bead position, colour, alignment and cleanliness against the named standard. Give any weld that cannot be viewed inside a separate written plan before it is made.",
  "offer": "consulting",
  "handoff": "Independent help is useful when the owner needs a second reading of borescope images, or when a coupon and blind-weld procedure has to be written before installation starts.",
  "sections": [
    {
      "heading": "The short inspection plan",
      "html": "\u003cp>This page is written for the owner's quality inspector on a clean-utility, process gas or product-contact tubing job. The work divides into before, during and after.\u003c/p>\u003col>\u003cli>\u003cstrong>Before:\u003c/strong> confirm the standard and its edition, tube heats, end preparation, weld head, programme number, gas and purge route.\u003c/li>\u003cli>\u003cstrong>During:\u003c/strong> accept the first sample weld, watch fit-up, and ask for a fresh sample when anything changes.\u003c/li>\u003cli>\u003cstrong>After:\u003c/strong> look at every outside surface, view the agreed share of inside surfaces, and close the log against the isometric drawing.\u003c/li>\u003c/ol>\u003cp>Orbital machines repeat what they are told. If the setting is wrong, they repeat the wrong weld all day. So the sample weld matters more here than on hand welding, and a late borescope check can uncover twenty bad joints rather than one.\u003c/p>"
    },
    {
      "heading": "Two industries, two sets of documents",
      "html": "\u003cp>Pharmaceutical and bioprocess systems usually call for the ASME Bioprocessing Equipment standard, known as BPE. Semiconductor gas and chemical systems often call for SEMI documents. SEMI F78 covers the welding practice and SEMI F81 covers visual inspection and acceptance. A pressure piping code such as ASME B31.3 may apply at the same time.\u003c/p>\u003cp>The aims differ. In a water-for-injection loop, the concern is a crevice that holds product or a tinted band that starts rouge and corrosion. In a chip plant gas line, the concern is moisture, particles and metal vapour near the weld that later corrode in a reactive gas. Limits for bead width, shift and colour therefore cannot be borrowed from one industry for the other.\u003c/p>\u003ctable>\u003ccaption>Questions to settle before the first production weld\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Bioprocess tubing\u003c/th>\u003cth>Semiconductor tubing\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Which document sets visual acceptance?\u003c/td>\u003ctd>BPE edition named in the contract\u003c/td>\u003ctd>SEMI F81 or the owner's gas system specification\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How is colour judged?\u003c/td>\u003ctd>Colour chart for weld and for heat-affected zone\u003c/td>\u003ctd>Often close to colour-free, judged under a stated light\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What share is viewed inside?\u003c/td>\u003ctd>A percentage plus all suspect welds\u003c/td>\u003ctd>Owner's plan, supported by coupons cut open\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is the weld passivated afterwards?\u003c/td>\u003ctd>Commonly part of turnover\u003c/td>\u003ctd>Often not, so as-welded condition matters more\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What does the final clean test measure?\u003c/td>\u003ctd>Water quality, riboflavin or drain checks\u003c/td>\u003ctd>Moisture, oxygen, particles, leak tightness\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Check the tube before blaming the machine",
      "html": "\u003cp>Most orbital joints in this service are square butt welds with no filler. All of the weld metal comes from the two tube ends. That makes three tube details decisive.\u003c/p>\u003cp>\u003cstrong>End squareness and burrs.\u003c/strong> A small gap turns into a concave bead or a pinhole. A burr left inside becomes a lump. Ends should be faced, not simply cut, and viewed under magnification.\u003c/p>\u003cp>\u003cstrong>Wall and diameter match.\u003c/strong> A fitting with a thicker wall pulls heat away from its side. The outside may line up while the inside does not.\u003c/p>\u003cp>\u003cstrong>Sulphur content.\u003c/strong> Sulphur changes how the molten pool flows. Higher sulphur, within the grade's limits, tends to pull the pool deeper. Very low sulphur tends to spread it. When the two sides differ, the pool can lean toward the low-sulphur side. The outside bead looks central, while the root wanders off the joint. Heat numbers on both sides of the joint are therefore welding data, not paperwork.\u003c/p>"
    },
    {
      "heading": "Bead shift: a worked check",
      "html": "\u003cp>Bead shift is dangerous because it can leave an unfused seam at the inside surface. The figures below are illustrative. They describe one sectioned coupon on 1.65 mm wall tube.\u003c/p>\u003ctable>\u003ccaption>Example: inside bead position on a sectioned coupon\u003c/caption>\u003cthead>\u003ctr>\u003cth>Measurement\u003c/th>\u003cth>Value\u003c/th>\u003cth>Meaning\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Inside bead edge, side A\u003c/td>\u003ctd>2.0 mm from the joint\u003c/td>\u003ctd>Low-sulphur side\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inside bead edge, side B\u003c/td>\u003ctd>0.8 mm from the joint\u003c/td>\u003ctd>Higher-sulphur side\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inside bead width\u003c/td>\u003ctd>2.0 + 0.8 = 2.8 mm\u003c/td>\u003ctd>Total fused width\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bead centre offset\u003c/td>\u003ctd>(2.0 - 0.8) / 2 = 0.6 mm toward A\u003c/td>\u003ctd>Root has moved\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Remaining cover on side B\u003c/td>\u003ctd>0.8 mm\u003c/td>\u003ctd>Joint is fused, with a reduced margin\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The coupon passes a simple \"is the joint consumed\" test. It also shows that another 0.8 mm of movement would open a seam. A sensible inspector asks what changes between the coupon and the field joint: a different heat, a valve body, or a bent tube that will not sit square in the head. Any of these could use up that margin.\u003c/p>"
    },
    {
      "heading": "Purge: calculate, then measure",
      "html": "\u003cp>Inside gas protects the root and also holds it up. Too little flow leaves tint. Too much pressure pushes the pool outward and makes the inside concave, or blows a hole at the final overlap.\u003c/p>\u003cp>Example with illustrative figures: 12 m of tube with a 22.1 mm bore has a cross-section of 3.836 square centimetres. Its volume is 3.836 x 1,200 = 4,603 cubic centimetres, or 4.6 litres. Six volume changes need 27.6 litres. At 10 litres per minute, that takes about 2.8 minutes. Branches, valves and dead legs are not in that sum, and gas does not sweep a dead leg.\u003c/p>\u003cp>So treat the calculation as a starting time and the oxygen meter as the evidence. Read the meter at the outlet. For low-oxygen work, check that the meter is suited to the range and that plastic hoses are not letting air and moisture through. Record gas certificate, flow, outlet reading and internal pressure at the start of the shift, and again after any line is opened.\u003c/p>"
    },
    {
      "heading": "When a new coupon is needed",
      "html": "\u003cp>A coupon is a sample weld made with the same head, programme, gas and tube as the production weld. It is opened, viewed on the inside, measured and kept with a log number. Define the triggers in the plan so that nobody debates them at the bench.\u003c/p>\u003cul>\u003cli>Start of each shift, and normally the end as well.\u003c/li>\u003cli>New power supply, weld head, cable length or tungsten.\u003c/li>\u003cli>Change of tube heat, diameter, wall or fitting maker.\u003c/li>\u003cli>Change of gas bottle, bulk source or purge arrangement.\u003c/li>\u003cli>After a power interruption, a head repair or a rejected production weld.\u003c/li>\u003cli>Change of operator where the project requires it.\u003c/li>\u003c/ul>\u003cp>The end-of-shift coupon is the quiet hero of the system. If the morning and evening samples both pass, the welds between them have support at each end. If the evening one fails, every weld since the last good coupon becomes suspect. Skip it, and a drifting head stays hidden until someone borescopes the line.\u003c/p>"
    },
    {
      "heading": "View the outside, then the inside",
      "html": "\u003cp>The outside view takes seconds. Look for complete fusion, even ripple, correct width, smooth overlap, no undercut, no arc strike and no pit at the finish. An outside bead that narrows on one side of the tube points to a head not centred on the joint.\u003c/p>\u003cp>Inside viewing needs more care. Use a borescope with a clean sheath that will not scratch an electropolished surface. Set the light level on a reference sample. Side-view tips show the bead profile better than a forward view, which flattens concavity and exaggerates colour.\u003c/p>\u003ctable>\u003ccaption>What inside images commonly show\u003c/caption>\u003cthead>\u003ctr>\u003cth>Image\u003c/th>\u003cth>Likely reason\u003c/th>\u003cth>Next check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Dark line along one edge of the bead\u003c/td>\u003ctd>Bead shift or a shadow from misalignment\u003c/td>\u003ctd>Turn the light; section the matching coupon\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wide blue band\u003c/td>\u003ctd>Oxygen in the purge\u003c/td>\u003ctd>Outlet log, dam position, hose joints\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Grey, sugary root\u003c/td>\u003ctd>Purge lost during welding\u003c/td>\u003ctd>Cut out; inspect neighbours on the same purge\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Small dark spots in the bead\u003c/td>\u003ctd>Slag islands from trace elements, or tungsten\u003c/td>\u003ctd>Compare with the standard's image; review tube chemistry\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Local dip at the overlap\u003c/td>\u003ctd>Pool pressure or down-slope setting\u003c/td>\u003ctd>Coupon with a full overlap section\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The share of welds to be viewed from inside, and the way they are selected, have been revised between editions of BPE. Take both from the edition named in the contract, then add any stricter owner rule. Do not carry a percentage over from an earlier project. The choice of joints matters as much as the number. Include difficult positions, each operator, each head and each system, not just open tube ends.\u003c/p>"
    },
    {
      "heading": "Blind welds need a plan of their own",
      "html": "\u003cp>A blind weld is one that nobody can view on the inside after welding. The closing weld in a loop is the usual case. List blind welds on the isometric before fabrication, because a small routing change may remove half of them.\u003c/p>\u003cp>The written procedure should name the joint, the reason it is blind, the extra coupons made just before and just after, the purge method and the person who witnesses it. Radiography is sometimes suggested as a replacement. It can show missing penetration on some geometries, but it says nothing useful about colour or surface finish on thin tube.\u003c/p>"
    },
    {
      "heading": "Keep a log that can be walked down",
      "html": "\u003cp>Orbital power supplies can print or export weld data. That print shows what the machine measured, such as current, speed and time. It does not show misalignment, wrong tube or lost purge unless a sensor was fitted for that purpose. Machine data supports the visual result and never stands in for it.\u003c/p>\u003cp>The log needs weld number, isometric and revision, date, operator, power supply and head serial numbers, programme, tube heats on each side, purge reading, coupon references, outside result, inside result and image file name. Mark the weld number beside the joint in a way the owner allows. Then pick ten numbers at random and walk to them with the isometric. If one joint cannot be found, the \u003ca href=\"/methods/weld-mapping-as-a-quality-discipline\">weld map\u003c/a> needs work before turnover.\u003c/p>"
    },
    {
      "heading": "Rejects, repairs and limits",
      "html": "\u003cp>Tag the joint, hold the line it belongs to and look for the cause before cutting. A lost purge can affect two or three neighbours on the same gas path. A drifting head can affect everything since the last passing coupon.\u003c/p>\u003cp>High-purity rejects are usually cut out. A second pass over the same weld is sometimes permitted by procedure, but it adds heat, widens the tint and shrinks the tube slightly. Grinding inside small tube is rarely possible and leaves a rough patch. After a cut-out, check whether the shortened spool still fits without being pulled into line.\u003c/p>\u003cp>Visual inspection cannot measure passive film quality, corrosion resistance or gas purity. Those need surface analysis, corrosion testing or system tests by people equipped for them. It also cannot prove full penetration behind a bead that you were unable to see. State plainly which joints were viewed inside, which were accepted on coupon evidence, and who agreed to that approach.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does every orbital weld need a borescope check?",
      "a": "Not always. Contracts often set a percentage for inside viewing and require all outside surfaces to be examined. Some owners ask for all accessible welds because access disappears once the system closes. Read the project specification alongside the standard."
    },
    {
      "q": "Can the weld printout replace a coupon?",
      "a": "No. The printout confirms electrical and motion values. The coupon shows the result in metal, including root width, shift and colour. Keep both, and make sure the same programme number appears on each."
    },
    {
      "q": "Why did a good programme start making narrow roots?",
      "a": "Look for a changed tube heat, a worn or reground tungsten, a different arc gap, a cold thick fitting or a new gas source. Compare the last passing coupon with the first failing one and list what changed between them."
    },
    {
      "q": "Is colour just cosmetic on stainless tube?",
      "a": "No. Colour shows an oxide layer with less chromium beneath it, which can lower corrosion resistance. How much is acceptable depends on the fluid, the cleaning and passivation steps, and the chart named for the project."
    },
    {
      "q": "What makes a weld blind?",
      "a": "The inside bead cannot be viewed directly after welding with the equipment available. Length, bends, valves and closed loops all cause it. A weld that is only inconvenient to reach is not blind, and calling it so should be challenged."
    },
    {
      "q": "Can hand welds be mixed into an orbital system?",
      "a": "Only where the owner accepts them and a qualified procedure exists. They are used where a head will not fit. Mark them clearly on the isometric and expect a higher level of inside viewing."
    }
  ],
  "related": [
    "/methods/weld-mapping-as-a-quality-discipline",
    "/methods/duplex-stainless-weld-inspection-watchouts",
    "/guides/weld-acceptance-document-map"
  ],
  "references": [
    {
      "label": "SEMI F81, visual inspection and acceptance of gas tungsten arc welds in semiconductor fluid systems",
      "url": "https://store-us.semi.org/products/f08100-semi-f81-specification-for-visual-inspection-and-acceptance-of-gas-tungsten-arc-gta-welds-in-fluid-distribution-systems-in-semiconductor-manufacturing-applications"
    },
    {
      "label": "SEMI F78, practice for gas tungsten arc welding of fluid distribution systems",
      "url": "https://store-us.semi.org/products/f07800-semi-f78-practice-for-gas-tungsten-arc-gta-welding-of-fluid-distribution-systems-in-semiconductor-manufacturing-applications"
    },
    {
      "label": "ISPE Pharmaceutical Engineering, acceptable discoloration levels for a pharmaceutical weld",
      "url": "https://ispe.org/pharmaceutical-engineering/july-august-2024/acceptable-discoloration-levels-pharmaceutical-weld"
    },
    {
      "label": "The Fabricator, documenting welds from an orbital welding power supply",
      "url": "https://www.thefabricator.com/thewelder/article/tubepipefabrication/documenting-welds-from-an-orbital-welding-power-supply"
    },
    {
      "label": "The Fabricator, specifying the sulfur content of 316L for orbital welding",
      "url": "https://www.thefabricator.com/tubepipejournal/article/tubepipefabrication/specifying-the-sulfur-content-of-316l-stainless-steel-for-orbital-welding"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://weld-quality-resource.vercel.app/methods/orbital-welding-inspection-semiconductor-pharma-piping" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://weld-quality-resource.vercel.app/methods/orbital-welding-inspection-semiconductor-pharma-piping", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
