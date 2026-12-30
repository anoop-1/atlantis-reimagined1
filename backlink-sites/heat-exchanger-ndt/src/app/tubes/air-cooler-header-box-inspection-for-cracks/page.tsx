// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "heat-exchanger-ndt",
  "path": "/tubes/air-cooler-header-box-inspection-for-cracks",
  "title": "Air Cooler Header Box Inspection for Cracks: Where to Look",
  "description": "Where air cooler header boxes crack, which welds to scan from outside, ultrasonic skip distances, plug sheet checks and what to do when a crack is found.",
  "h1": "Air cooler header boxes: finding cracks in the welds, plug sheet and ligaments",
  "summary": "Put the effort on the long corner welds that join the top and bottom plates to the plug sheet and tubesheet. Most cracks driven by the process start inside, so an outside surface test alone will miss them. Combine angle beam ultrasonics from the top and bottom plates with internal viewing through plug holes, then check plug seats, partition welds and nozzles.",
  "offer": "inspection",
  "handoff": "Get specialist support when the header is in sour or hydroprocessing service, is made of duplex steel or shows any crack-like signal, because the scan plan and the repair both depend on the weld detail and metal.",
  "sections": [
    {
      "heading": "Which welds to put first",
      "html": "\u003cp>A header box is a flat-sided pressure vessel. Flat plates bend under pressure, and the bending peaks at the corners, which is exactly where the long welds are. A review of duplex steel reactor effluent air coolers by the engineering firm Becht says the most significant failures were ruptures at the top and bottom plate welds to the plug sheet and tubesheet. That is one metal in one service. The geometry behind it applies to all header boxes.\u003c/p>\u003ctable>\u003ccaption>Header box locations in order of attention\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Why cracks start there\u003c/th>\u003cth>First test\u003c/th>\u003cth>What it misses\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Top and bottom plate to tubesheet\u003c/td>\u003ctd>Bending, weld residual stress, wet process side\u003c/td>\u003ctd>Angle beam ultrasonic from the plate\u003c/td>\u003ctd>Tight flaws lying along the beam\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Top and bottom plate to plug sheet\u003c/td>\u003ctd>Same, with a machined face alongside\u003c/td>\u003ctd>Angle beam ultrasonic from the plate\u003c/td>\u003ctd>Area shadowed by the weld cap\u003c/td>\u003c/tr>\u003ctr>\u003ctd>End plate welds\u003c/td>\u003ctd>Three-way corner, frequent start and stop points\u003c/td>\u003ctd>Magnetic particle outside, ultrasonic where flat\u003c/td>\u003ctd>Internal corner\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Partition or stiffener plate welds\u003c/td>\u003ctd>Different temperatures on each side\u003c/td>\u003ctd>Borescope through plug holes\u003c/td>\u003ctd>Cracks hidden by scale\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Nozzle to header weld\u003c/td>\u003ctd>Pipe load, inlet turbulence\u003c/td>\u003ctd>Outside surface test plus ultrasonic\u003c/td>\u003ctd>Root on set-on details\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ligaments between plug holes\u003c/td>\u003ctd>Thread damage, over-torque\u003c/td>\u003ctd>Penetrant around the seats\u003c/td>\u003ctd>Start deep in the thread\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "How the header design changes the job",
      "html": "\u003cp>Three common designs exist. A plug header has a threaded plug opposite each tube. A cover plate header has a bolted flat cover that comes off for full access. A bonnet or manifold type uses a curved or pipe-like shell. Check the drawing before planning, because the outside view can mislead.\u003c/p>\u003cp>With a plug header you never get direct hands-on access to the inside corner. Each plug hole gives a view roughly the size of the tube. With a cover plate header the inside welds can be cleaned and tested directly, which makes wet fluorescent magnetic particle testing possible on carbon steel. If the choice is still open at the design stage, inspection access is a fair argument for removable covers where the pressure allows it.\u003c/p>\u003cp>Look also for split headers. A multi-pass cooler puts hot inlet tubes and cooler outlet tubes in one box. API 661, the refinery standard for these units, limits the temperature difference between passes that one undivided header may see. Check the edition used for your unit and compare it with present operation. A cooler moved to a new duty may have passed that limit without anyone changing the header.\u003c/p>"
    },
    {
      "heading": "Worked example: the movement a one-piece header has to absorb",
      "html": "\u003cp>The figures below are an example only. Take carbon steel tubes 9.0 m long with an expansion rate of 12 millionths per degree Celsius. The top pass averages 60 °C hotter than the bottom pass.\u003c/p>\u003col>\u003cli>Free growth difference = 0.000012 × 9,000 mm × 60 = 6.5 mm.\u003c/li>\u003cli>If the two passes are 250 mm apart, free rotation = 6.5 ÷ 250 = 0.026 radian.\u003c/li>\u003cli>In degrees that is 0.026 × 57.3 = about 1.5 degrees.\u003c/li>\u003c/ol>\u003cp>The real header does not move that far, because the tubes and side frames hold it. The part that cannot move becomes stress in the tube joints and corner welds. This explains why distortion and cracking belong in the same inspection. Before scanning, put a straightedge and level on the plug sheet, measure bow at mid-length and compare with the last set of readings. Check too that the header can slide on its supports. Paint ridges, seized bolts and piping that pushes on the nozzle all point to restraint.\u003c/p>"
    },
    {
      "heading": "Damage mechanisms by service",
      "html": "\u003ctable>\u003ccaption>What the process tells you to expect\u003c/caption>\u003cthead>\u003ctr>\u003cth>Service\u003c/th>\u003cth>Possible damage\u003c/th>\u003cth>Where and what it looks like\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Wet hydrogen sulphide, carbon steel\u003c/td>\u003ctd>Sulphide stress cracking in hard welds; blistering and stepwise cracking in plate\u003c/td>\u003ctd>Inside surface near welds; or flat, layered signals in the plate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Amine or caustic without stress relief\u003c/td>\u003ctd>Stress corrosion cracking\u003c/td>\u003ctd>Branched cracks beside welds, starting inside\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hydroprocessing effluent with ammonium bisulphide\u003c/td>\u003ctd>Erosion-corrosion at the inlet; cracking of hard or high-ferrite duplex welds\u003c/td>\u003ctd>Thin inlet end; weld and heat-affected zone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>High-pressure hydrogen, hot\u003c/td>\u003ctd>High temperature hydrogen attack\u003c/td>\u003ctd>Fissures in weld zone, needs a dedicated ultrasonic method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cyclic duty, frequent fan or steam changes\u003c/td>\u003ctd>Thermal fatigue\u003c/td>\u003ctd>Toes, partition welds, corners\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Outdoor, wet lagging or trapped dirt\u003c/td>\u003ctd>External corrosion\u003c/td>\u003ctd>Under brackets, at the bottom plate\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The Becht review ties duplex cracking to operating pressure above about 1,000 psig together with ammonium bisulphide above 3.5 percent by weight. It describes the affected welds as high in ferrite. So for duplex units, fabrication ferrite readings and the repair history are as useful as the scan. Material heat treatment records matter in the same way for carbon steel in sour service.\u003c/p>"
    },
    {
      "heading": "Setting out the ultrasonic scan",
      "html": "\u003cp>Work from the outside of the top and bottom plates, aiming at the corner weld. The plate must have enough clean, flat width for the probe to move back from the weld. The table shows how much. Skip distance is plate thickness multiplied by the tangent of the beam angle; double that for the full skip.\u003c/p>\u003ctable>\u003ccaption>Example: probe stand-off for a 20 mm plate\u003c/caption>\u003cthead>\u003ctr>\u003cth>Beam angle\u003c/th>\u003cth>To the far surface (half skip)\u003c/th>\u003cth>Back to the near surface (full skip)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>45°\u003c/td>\u003ctd>20 × 1.000 = 20 mm\u003c/td>\u003ctd>40 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>60°\u003c/td>\u003ctd>20 × 1.732 = 35 mm\u003c/td>\u003ctd>69 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>70°\u003c/td>\u003ctd>20 × 2.747 = 55 mm\u003c/td>\u003ctd>110 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Then add the probe’s own length in front of and behind the beam exit point. If a stiffener, nozzle or lifting lug stands 60 mm from the weld, a full-skip 70 degree scan is not possible there, and the report should mark that length as limited. Phased array gives several angles from one probe position, which helps in tight space. It does not cancel the geometry.\u003c/p>\u003cp>Scan first with a straight beam. Laminations or stepwise cracking in the plate will block angled sound and can be damage in their own right. Then scan for flaws running along the weld and, with the beam turned, for flaws across it. Cracks across the weld are typical of some stress corrosion cases and are easily forgotten.\u003c/p>\u003cp>The tubesheet side is the harder one. Fins and tubes sit close behind it, so there is little or no scanning surface beyond the weld. Rely on the plate side and say so in the coverage sketch. Weld root details matter as well. A corner joint made with a partial penetration or a backing strip gives a steady root echo along the whole length, which only a drawing or a mock-up can explain.\u003c/p>"
    },
    {
      "heading": "Looking through the plug holes",
      "html": "\u003cp>Remove plugs in a pattern, not only where they come out easily. Include both ends, both sides of each partition, the inlet nozzle area and any row with past leaks. A borescope with a side view can show the corner weld, the partition weld and the tube ends. Clean first: scale bridges cracks. Take pictures with the plug hole number in the file name. A borescope finds open cracks and gross corrosion. It does not find tight cracks reliably, so a clean picture never replaces the ultrasonic scan.\u003c/p>\u003cp>Tube ends seen from the plug side deserve a note too. Inlet erosion or a leaking expansion joint at the tube end can look like a header leak from outside. The \u003ca href=\"/tubes/tube-to-tubesheet-weld-inspection-techniques\">tube joint guide\u003c/a> explains which test suits that weld. For thinning of the tubes, use a method suited to finned carbon steel, not the header scan.\u003c/p>"
    },
    {
      "heading": "Plug seats, threads and gaskets",
      "html": "\u003cp>Most header leaks are at plugs, and most plug leaks are not cracks. An industry article in Heat Exchanger World lists wrong gasket material, damaged spot faces, thread wear and poor torque control among the main causes. Inspect the seat before reaching for a bigger wrench.\u003c/p>\u003cul>\u003cli>Look for dents, pits and turning marks on the spot face. A radial scratch is a direct leak path.\u003c/li>\u003cli>Check threads with a gauge. Galling is common where plug and header are both stainless or nickel alloy.\u003c/li>\u003cli>Penetrant test the ring around the hole, then between holes. A crack from hole to hole takes away ligament.\u003c/li>\u003cli>Fit new gaskets of the specified metal and hardness. Do not reuse crushed ones.\u003c/li>\u003cli>Record torque, lubricant and sequence. A changed lubricant changes the bolt-up load at the same torque.\u003c/li>\u003c/ul>\u003cp>Enlarging a damaged hole to the next thread size removes metal from the ligament. It needs a design check by the owner’s engineer before drilling, however small the change looks.\u003c/p>"
    },
    {
      "heading": "Access and safety at the header",
      "html": "\u003cp>The header sits high up, beside fans that can start remotely. Isolate and lock the fan drives, and allow for natural rotation in wind. Treat trapped liquid behind plugs as pressurised until proven otherwise; loosen each plug slowly from one side. In sour service, iron sulphide scale can self-heat when it dries, and gas can collect inside the box. The site permit has to cover both.\u003c/p>\u003cp>Plan the inspection by header face. A platform on the plug side often gives no reach to the bottom plate, so the lower corner welds go unscanned year after year. If scaffolding is needed for that, put it in the scope early. Mark any weld length that cannot be reached on the header sketch, with the reason, so that it is not mistaken for a length that was scanned and found sound. Give the owner a proposal for reaching it next time.\u003c/p>"
    },
    {
      "heading": "What to do with a crack",
      "html": "\u003col>\u003cli>Confirm it with a second technique or a different angle, and mark both ends on the metal.\u003c/li>\u003cli>Extend the scan to the whole weld run and the matching weld at the opposite corner and other header.\u003c/li>\u003cli>Check hardness of the weld and heat-affected zone where cracking from hydrogen sulphide is possible.\u003c/li>\u003cli>Decide with the materials engineer whether a sample or replica is needed before grinding removes the evidence.\u003c/li>\u003cli>Have the owner’s engineer decide on repair, reduced operation or replacement. Any fitness-for-service work is theirs.\u003c/li>\u003cli>After repair, repeat the same scan and store the settings for the next opening.\u003c/li>\u003c/ol>\u003cp>Grinding a shallow surface crack can look like the end of the matter. It is not if the cause is still there. A header that cracked in one corner under sour service has three more long corner welds with the same steel, same fluid and often the same welder. Keep the crack map, thickness grid and bow readings together so the next team can see growth. The wider bundle work belongs in the tube bundle program.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can header box cracks be found without shutting down?",
      "a": "Some can. Outside ultrasonic scans are possible at moderate surface temperature with suitable probes. Internal viewing, plug seat checks and most surface tests need the unit isolated. Confirm the temperature range of the procedure first."
    },
    {
      "q": "Is magnetic particle testing of the outside enough?",
      "a": "No, unless the only concern is outside fatigue. Cracking driven by the process begins on the wet inside surface and may be deep before it reaches the outer weld."
    },
    {
      "q": "Why does the plug sheet look bowed?",
      "a": "Pressure bends flat plate, and uneven pass temperatures add rotation. A small steady bow may date from fabrication. A change between two inspections is the figure to report to the engineer."
    },
    {
      "q": "Do duplex headers avoid cracking?",
      "a": "They resist many forms of corrosion, but welds with too much ferrite can crack when hydrogen enters the metal in severe sour service. Ask for the fabrication ferrite readings and weld repair list."
    },
    {
      "q": "How many plugs should come out?",
      "a": "Enough to view every type of location: ends, inlet, partitions and past leak areas. The owner may set a larger number by risk. Report which holes were used so the next campaign can choose others."
    },
    {
      "q": "Can a leaking plug be welded shut?",
      "a": "Seal welding is sometimes proposed. It heats a plate full of holes, blocks access to that tube and may need stress relief in sour service. Treat it as an engineered repair, with a proper review first."
    }
  ],
  "related": [
    "/tubes/tube-to-tubesheet-weld-inspection-techniques",
    "/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision"
  ],
  "references": [
    {
      "label": "Becht: duplex stainless steel reactor effluent air coolers in hydroprocessing units",
      "url": "https://becht.com/becht-blog/entry/risk-assessment-of-refinery-hydroprocessing-unit-reactor-effluent-air-coolers-reacs-made-of-duplex-stainless-steel-dss/"
    },
    {
      "label": "Heat Exchanger World: header plug leaks, causes and resolution",
      "url": "https://heat-exchanger-world.com/air-cooled-heat-exchangers-header-plug-leaks-common-causes-and-resolution/"
    },
    {
      "label": "R&D Journal (SciELO South Africa): cover type header box design procedure",
      "url": "https://www.scielo.org.za/j/rd/a/ggNZWSzgRTxhp8gtV93ystL/?lang=en"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://heat-exchanger-ndt.vercel.app/tubes/air-cooler-header-box-inspection-for-cracks" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://heat-exchanger-ndt.vercel.app/tubes/air-cooler-header-box-inspection-for-cracks", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
