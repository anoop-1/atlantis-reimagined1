// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "manufacturing-ndt-quality",
  "path": "/practices/additive-manufactured-parts-ndt-cap-cct-vs-ut",
  "title": "NDT of Additive Manufactured Parts: CT, UT or PAUT?",
  "description": "Choose computed tomography, ultrasonic or phased array testing for metal additive parts by flaw type, wall thickness, surface and build stage.",
  "h1": "NDT of Additive Manufactured Metal Parts: When CT, UT or Phased Array Fits",
  "summary": "Use computed tomography for small, complex or lattice parts whose wall the X-rays can penetrate and whose critical flaw spans several voxels. Use ultrasonic or phased array testing for thicker, simpler sections, and for flat lack of fusion lying across the beam. Neither sees everything. Plan the inspection before the build, prove it on built-in flaws, and add penetrant after surface finishing.",
  "offer": "consulting",
  "handoff": "Independent help is useful when a part has no established inspection method, when the smallest flaw to be found has not been linked to a technique, or when a supplier's procedure and evidence need review.",
  "sections": [
    {
      "heading": "Decide with four questions, in this order",
      "html": "\u003cp>This guide is for the engineer who owns a metal additive part and must tell the build shop how it will be inspected. Additive manufacturing, or AM, makes the part and the material together. A drawing note copied from a wrought component misses that.\u003c/p>\u003col>\u003cli>\u003cstrong>What is the smallest flaw that matters, and which way does it lie?\u003c/strong> The answer comes from stress and fracture analysis. Without it, every technique can be called good enough.\u003c/li>\u003cli>\u003cstrong>How thick is the metal in the worst direction?\u003c/strong> X-rays must get through the longest path. Ultrasound needs a surface to enter and a clear path to the area of interest.\u003c/li>\u003cli>\u003cstrong>What is the surface at the time of inspection?\u003c/strong> As-built powder-bed surfaces scatter sound and hold penetrant.\u003c/li>\u003cli>\u003cstrong>Which areas can no method reach?\u003c/strong> Those need a design change, a process control, a destructive sample or an accepted limitation.\u003c/li>\u003c/ol>\u003ctable>\u003ccaption>First-pass choice for metal AM parts\u003c/caption>\u003cthead>\u003ctr>\u003cth>Part or feature\u003c/th>\u003cth>Lead technique\u003c/th>\u003cth>Main reason\u003c/th>\u003cth>Typical gap\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Small bracket with ribs and pockets\u003c/td>\u003ctd>CT\u003c/td>\u003ctd>No probe access needed\u003c/td>\u003ctd>Tight planar flaws\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lattice or internal cooling passage\u003c/td>\u003ctd>CT\u003c/td>\u003ctd>Only practical view of the inside\u003c/td>\u003ctd>Trapped powder looks like solid if contrast is low\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thick block or pad with machined faces\u003c/td>\u003ctd>Conventional UT\u003c/td>\u003ctd>Good depth range and quick\u003c/td>\u003ctd>Near-surface zone under the probe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Long wall built by wire deposition\u003c/td>\u003ctd>Phased array UT\u003c/td>\u003ctd>Layer planes face the beam\u003c/td>\u003ctd>Coarse grain noise in some alloys\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Machined fatigue-critical surface\u003c/td>\u003ctd>Penetrant, or eddy current\u003c/td>\u003ctd>Flaws open to the surface\u003c/td>\u003ctd>No volume information\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Large part too thick for CT\u003c/td>\u003ctd>UT in stages, with witness samples\u003c/td>\u003ctd>Volume inspected before access is lost\u003c/td>\u003ctd>Complex far surfaces\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Match the technique to the way the flaw formed",
      "html": "\u003cp>AM flaws are tied to the energy input and to the layer direction. That gives the inspector useful clues.\u003c/p>\u003ctable>\u003ccaption>Common AM flaws and how they respond\u003c/caption>\u003cthead>\u003ctr>\u003cth>Flaw\u003c/th>\u003cth>Shape and direction\u003c/th>\u003cth>CT\u003c/th>\u003cth>Ultrasonic testing\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Gas pore\u003c/td>\u003ctd>Round, scattered\u003c/td>\u003ctd>Good if several voxels wide\u003c/td>\u003ctd>Weak echo; clusters raise noise\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Keyhole pore\u003c/td>\u003ctd>Rounded or elongated, deep in the melt track\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>Weak to moderate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lack of fusion\u003c/td>\u003ctd>Flat, irregular, along the layers, may hold loose powder\u003c/td>\u003ctd>Good when open; poor when thin\u003c/td>\u003ctd>Good when the beam crosses the layers at right angles\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hot or cold crack\u003c/td>\u003ctd>Thin, often branching or across layers\u003c/td>\u003ctd>Unreliable when closed\u003c/td>\u003ctd>Depends on angle; angle beams may be needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Layer shift or recoater mark\u003c/td>\u003ctd>A plane across the section\u003c/td>\u003ctd>Shape visible; bond quality is not\u003c/td>\u003ctd>Often a layer-wide reflection\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Trapped powder\u003c/td>\u003ctd>Fills passages\u003c/td>\u003ctd>Visible if density differs enough\u003c/td>\u003ctd>Not suited to small passages\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Unwanted dense particle\u003c/td>\u003ctd>Point-like, brighter in CT\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>May be missed\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>\u003cstrong>Lack of fusion decides many arguments.\u003c/strong> A CT image can show a wide, open void beautifully and miss the thin edge that extends from it. NASA's chapter on CT makes the same point for tight cracks and touching interfaces: with no real separation there is little density change to image, and ultrasound is usually the better tool. Sound reflects from a very thin gap. It does so only if the beam hits it at a useful angle.\u003c/p>\u003cp>Print direction therefore belongs on the inspection drawing. If the build plate is horizontal, lack of fusion lies mostly parallel to it. The best ultrasonic entry face is the top or bottom of the build, not the convenient side wall.\u003c/p>"
    },
    {
      "heading": "Work out what CT can resolve before ordering a scan",
      "html": "\u003cp>CT takes many X-ray views and rebuilds the part in small volume elements called voxels. The voxel edge is close to the width of the scanned field divided by the number of detector pixels across it. A bigger part gives a coarser voxel.\u003c/p>\u003ctable>\u003ccaption>Example: voxel size on a detector 2,000 pixels wide (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Field of view\u003c/th>\u003cth>Voxel edge\u003c/th>\u003cth>Three voxels\u003c/th>\u003cth>Five voxels\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>20 mm\u003c/td>\u003ctd>0.010 mm\u003c/td>\u003ctd>0.03 mm\u003c/td>\u003ctd>0.05 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>60 mm\u003c/td>\u003ctd>0.030 mm\u003c/td>\u003ctd>0.09 mm\u003c/td>\u003ctd>0.15 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>200 mm\u003c/td>\u003ctd>0.100 mm\u003c/td>\u003ctd>0.30 mm\u003c/td>\u003ctd>0.50 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>400 mm\u003c/td>\u003ctd>0.200 mm\u003c/td>\u003ctd>0.60 mm\u003c/td>\u003ctd>1.00 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>These are geometric values. Real detectability is worse, because focal spot size, noise, scatter and part movement all blur the image. A void one voxel across may vanish in noise. Teams often ask for a flaw to cover at least three voxels in each direction. That is a planning rule to test, not a proof.\u003c/p>\u003cp>\u003cstrong>Thickness is the second gate.\u003c/strong> Dense alloys absorb X-rays strongly. Raising the energy gets more radiation through but reduces contrast and often sharpness. The longest path sets the limit, so a flat plate that is easy face-on may be impossible edge-on. As the scan rotates, both views are needed. Ask the CT provider to show grey-level values along the longest path, and compare them with noise.\u003c/p>\u003cp>A published probability-of-detection study shows how careful one must be with impressive numbers. The authors scanned a 17-4 stainless steel cylinder 5 mm in diameter, at voxel sizes from about 15 to 40 micrometres. Results on small designed cubes were very good. They also stated that thickness was not part of the study and that detection should fall as it grows. A result from a 5 mm pin cannot be carried over to a 50 mm lug.\u003c/p>\u003cp>\u003cstrong>Artefacts.\u003c/strong> Beam hardening darkens the middle of a dense section and can hide or imitate porosity. Rings, streaks from sharp edges and slight motion create false lines. The report should show how each was recognised.\u003c/p>"
    },
    {
      "heading": "Know where conventional UT and phased array earn their place",
      "html": "\u003cp>Ultrasonic testing sends sound from one face and times the echoes. It is quick, works in thick metal and responds well to flat flaws. It needs a reasonably smooth entry surface and a shape that the examiner can interpret.\u003c/p>\u003cp>Phased array ultrasonic testing, or PAUT, uses many small elements fired with controlled delays. It steers and focuses the beam and gives a sectional image. Full matrix capture records every transmit and receive pair, and the total focusing method builds an image from that data. NASA work presented in 2024 reported layer-related indications found by phased array in wire-fed electron beam material, and better signal-to-noise from the full-matrix approach. The same presentation showed a powder-bed comparison where CT did not show the seeded flaws before heat treatment. The lesson is that seeded flaws need independent confirmation too. They can close, partly fuse or never form as designed.\u003c/p>\u003cp>\u003cstrong>What limits sound in AM metal.\u003c/strong>\u003c/p>\u003cul>\u003cli>\u003cstrong>Grain structure.\u003c/strong> Tall grains that grow through many layers scatter sound and can bend the beam. Velocity may differ between build and transverse directions.\u003c/li>\u003cli>\u003cstrong>Roughness.\u003c/strong> An as-built face breaks up coupling. A local machined pad is often the cheapest improvement.\u003c/li>\u003cli>\u003cstrong>Near-surface zone.\u003c/strong> The first few millimetres under a contact probe may be hidden by the front echo. A delay line, immersion or a scan from the other face is needed.\u003c/li>\u003cli>\u003cstrong>Far wall shape.\u003c/strong> A sloping or ribbed back surface returns odd echoes and may remove the back-wall reference altogether.\u003c/li>\u003c/ul>\u003cp>\u003cstrong>Example: check velocity error.\u003c/strong> A block is 60 mm thick. The instrument is set at 5,900 m/s, but sound travels at 6,050 m/s along the build direction. The displayed thickness is 60 x 5,900 / 6,050 = 58.5 mm. A flaw 50 mm deep would be plotted at 48.8 mm. The error can place it in the wrong layer or in the wrong acceptance zone. Measure velocity on a coupon from the same alloy, machine, build direction and heat treatment.\u003c/p>"
    },
    {
      "heading": "Inspect before the geometry shuts the door",
      "html": "\u003cp>The finished shape is usually the hardest one to inspect. Look for an earlier state with simple faces and extra stock.\u003c/p>\u003ctable>\u003ccaption>A staged inspection route\u003c/caption>\u003cthead>\u003ctr>\u003cth>Stage\u003c/th>\u003cth>What can be done\u003c/th>\u003cth>What it settles\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>During the build\u003c/td>\u003ctd>Layer images, melt-pool and oxygen records\u003c/td>\u003ctd>Where to look closely; not a substitute for final inspection\u003c/td>\u003c/tr>\u003ctr>\u003ctd>On the plate after stress relief\u003c/td>\u003ctd>Visual check, dimensional scan, UT through flat stock\u003c/td>\u003ctd>Gross flaws before more money is spent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After removal, before HIP\u003c/td>\u003ctd>CT of selected parts\u003c/td>\u003ctd>Baseline porosity and trapped powder\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After HIP and heat treatment\u003c/td>\u003ctd>UT or CT of the volume\u003c/td>\u003ctd>Final condition of the metal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After finish machining and light etch\u003c/td>\u003ctd>Penetrant on exposed surfaces\u003c/td>\u003ctd>Pores and cracks opened by cutting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After any later process\u003c/td>\u003ctd>Repeat of the affected method\u003c/td>\u003ctd>Damage from grinding, plating or welding\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Hot isostatic pressing, or HIP, squeezes the part at high temperature and can close internal voids. It does not fix voids joined to the surface, because the gas enters them. Gas-filled pores may shrink and grow back during later heating. A clean CT after HIP can mean that a flaw healed. It can also mean that the gap is now too thin to image. Keep a few parts or coupons for sectioning when that distinction matters.\u003c/p>\u003cp>Penetrant on an as-built skin gives heavy background and often tells the inspector nothing. Schedule it after machining. If metal has been smeared over openings by blasting or machining, an approved etch comes first.\u003c/p>"
    },
    {
      "heading": "Prove the method on flaws you did not choose by luck",
      "html": "\u003cp>A side-drilled hole in a wrought block checks the instrument. It does not show that the technique finds lack of fusion in an AM part.\u003c/p>\u003cp>Build a representative article with the same alloy, machine family, parameters, thickness and surface. Include open voids of several sizes, flat layer-parallel gaps, and at least one flaw in each hard-to-reach area. Confirm true size by sectioning or high-resolution CT of the coupon. Then ask the examiner to inspect without the answer sheet.\u003c/p>\u003cp>\u003cstrong>Example: reading a small trial honestly.\u003c/strong> A technique finds 29 of 29 flaws of one size. With no misses, the 95% lower bound on detection is the value of p where p\u003csup>29\u003c/sup> = 0.05. That gives p of about 0.90. If only 10 of 10 are found, the bound is about 0.74. Both trials score 100%, yet they support very different claims. A count of ten flaws is useful for development and weak as proof.\u003c/p>\u003cp>Record false calls too. A technique that marks every grain boundary as a flaw will find everything and scrap the batch.\u003c/p>"
    },
    {
      "heading": "Set acceptance and coverage in writing",
      "html": "\u003cp>ISO/ASTM TR 52905 is a technical report on finding defects in AM parts. ASTM E3166 is a guide for examining metal aerospace AM parts after build. They help with method choice. They do not hand you an accept or reject limit for a particular bracket.\u003c/p>\u003cp>For space hardware, NASA-STD-6030 shows how firmly coverage can be written. Its highest class of parts must have quantitative examination of the full surface and volume, and any limits on coverage go into the part production plan. That is a sound model elsewhere: write the gap down and give it an owner.\u003c/p>\u003ctable>\u003ccaption>Example of a coverage statement for a machined bracket\u003c/caption>\u003cthead>\u003ctr>\u003cth>Zone\u003c/th>\u003cth>Method\u003c/th>\u003cth>Smallest flaw demonstrated\u003c/th>\u003cth>Remaining gap\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A: lug, 35 mm thick\u003c/td>\u003ctd>PAUT from two machined faces\u003c/td>\u003ctd>From trial article, zone A\u003c/td>\u003ctd>3 mm below entry face, covered from opposite side\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B: ribs, 4 mm thick\u003c/td>\u003ctd>CT\u003c/td>\u003ctd>From trial article, zone B\u003c/td>\u003ctd>Closed cracks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C: bore surface\u003c/td>\u003ctd>Penetrant after machining\u003c/td>\u003ctd>Procedure demonstration\u003c/td>\u003ctd>None at the surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>D: internal corner\u003c/td>\u003ctd>None effective\u003c/td>\u003ctd>Not demonstrated\u003c/td>\u003ctd>Engineering review; build coupon sectioned\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>If an indication exceeds the limit, first check for an artefact, then repeat with a second view or method. Do not grind until its depth is known, because opening a sealed void changes the evidence. Strength and life questions go to the design engineer. Routes for that decision are in the \u003ca href=\"/guides/nonconformance-disposition-production-examination-evidence\">nonconformance guide\u003c/a>.\u003c/p>"
    },
    {
      "heading": "What to put in the purchase order and the report",
      "html": "\u003cp>The order should name the part condition at inspection, build orientation, zones, smallest flaw to demonstrate, acceptance limits, data format and storage period. Say who approves a change of scan settings or build parameters. A new powder source, machine or scan strategy can change the flaw population, so it should trigger a review of the inspection as well.\u003c/p>\u003cp>For CT, the report should hold voxel size, energy, filter, number of views, geometry, material path, image-quality evidence and software version. For PAUT it should hold probe, element count, focal laws, velocity source, entry faces, sensitivity reference and coverage map. Both need part serial, build number, position on the plate, heat-treatment state, examiner and stored raw data.\u003c/p>\u003cp>Keep the raw data. A single screen picture cannot be re-examined when a later part fails. First production parts deserve special attention, and the \u003ca href=\"/practices/first-article-inspection-fai-with-ndt-integration\">first article guide\u003c/a> shows how inspection evidence joins the dimensional record.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is CT always the preferred method for additive manufactured parts?",
      "a": "No. It is strong for small and complex shapes and for open voids. Thick dense metal, large fields of view and tight planar flaws all reduce what it can show. Ultrasonic testing may be the better method for those."
    },
    {
      "q": "What voxel size is needed for a given flaw?",
      "a": "A common starting rule is a voxel no larger than one third of the smallest flaw dimension. Then demonstrate the result on a representative sample, because noise, blur and material thickness can make the true limit larger."
    },
    {
      "q": "Can phased array find lack of fusion between layers?",
      "a": "Yes, when the beam meets the layer plane close to a right angle and grain noise is low enough. A beam running along the layers may miss the same flaw."
    },
    {
      "q": "Does HIP remove the need for inspection?",
      "a": "No. It can close internal voids but does not repair surface-connected ones, trapped material or every crack. Inspect after HIP in the final metallurgical condition, and section samples when the bond itself is in question."
    },
    {
      "q": "Can in-process monitoring replace NDT?",
      "a": "Not by itself. Monitoring shows events during the build and can guide where to look. A link between a signal and a real flaw size must be demonstrated for that machine, alloy and parameter set."
    },
    {
      "q": "When should penetrant testing be done on an AM part?",
      "a": "After machining or finishing has given a suitable surface, and after etching where smeared metal may cover openings. On a rough as-built skin the background usually hides the result."
    }
  ],
  "related": [
    "/practices/first-article-inspection-fai-with-ndt-integration",
    "/practices/phased-array-ut-on-thick-wall-monobloc-forgings",
    "/guides/nonconformance-disposition-production-examination-evidence",
    "/processes"
  ],
  "references": [
    {
      "label": "NASA-STD-6030, Additive Manufacturing Requirements for Spaceflight Systems",
      "url": "https://standards.nasa.gov/sites/default/files/standards/NASA/Baseline/0/2021-04-21_nasa-std-6030-approveddocx.pdf"
    },
    {
      "label": "NASA: computed tomography book chapter (NTRS 20220004999)",
      "url": "https://ntrs.nasa.gov/api/citations/20220004999/downloads/CT%20book%20chapter_Final.docx.pdf"
    },
    {
      "label": "NASA: NDE of additive manufactured metals, ICAM 2024 presentation",
      "url": "https://ntrs.nasa.gov/api/citations/20240013267/downloads/ASTM-ICAM-2024-Burke_NDE.pdf"
    },
    {
      "label": "Probability of detection study for X-ray CT of additive metal parts (PMC8200929)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8200929"
    },
    {
      "label": "ISO/ASTM TR 52905, non-destructive testing of additive manufactured products",
      "url": "https://www.iso.org/standard/82539.html"
    },
    {
      "label": "ASTM E3166, examination of metal additively manufactured aerospace parts after build",
      "url": "https://store.astm.org/e3166-20e01.html"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://manufacturing-ndt-quality.vercel.app/practices/additive-manufactured-parts-ndt-cap-cct-vs-ut" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://manufacturing-ndt-quality.vercel.app/practices/additive-manufactured-parts-ndt-cap-cct-vs-ut", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
