// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pipeline-integrity-guide",
  "path": "/case-studies/pipeline-rehabilitation-options-composite-vs-steel-sleeve",
  "title": "Composite Wrap vs Steel Sleeve: Choosing a Pipeline Repair",
  "description": "Compare composite wraps, Type A and Type B steel sleeves and pipe replacement by defect type, with load-sharing and carbon equivalent examples and hold points.",
  "h1": "Composite wrap, steel sleeve or cut-out: choosing a pipeline repair",
  "summary": "Pick the repair by defect, not by habit. A composite wrap reinforces pipe weakened by external metal loss. A Type A steel sleeve also reinforces but does not hold pressure. A Type B sleeve is welded to the pipe and can contain a leak or a through-wall flaw. Cracks, growing internal corrosion, leaks and poor steel narrow the choice quickly, sometimes to replacement.",
  "offer": "inspection",
  "handoff": "Outside inspection helps before installation, to map the wall and check for cracks and laminations at the weld zones, and after it, to examine sleeve welds. Pressure and repair design stay with the owner’s engineer.",
  "sections": [
    {
      "heading": "Decision table: defect first, repair second",
      "html": "\u003cp>The person this page has in mind is standing beside an open trench with a measured defect and a crew waiting. The table gives a first filter. The operator’s repair manual, the applicable regulation and the design of the specific repair product decide the final answer.\u003c/p>\u003ctable>\u003ccaption>First filter for common defects\u003c/caption>\u003cthead>\u003ctr>\u003cth>Defect\u003c/th>\u003cth>Composite wrap\u003c/th>\u003cth>Type A sleeve\u003c/th>\u003cth>Type B sleeve\u003c/th>\u003cth>Cut-out\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>External metal loss, no leak\u003c/td>\u003ctd>Common choice\u003c/td>\u003ctd>Suitable\u003c/td>\u003ctd>Suitable, more than needed\u003c/td>\u003ctd>For extensive loss\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Internal corrosion still active\u003c/td>\u003ctd>Only with a design for continued growth\u003c/td>\u003ctd>Same limit\u003c/td>\u003ctd>Often considered\u003c/td>\u003ctd>Often considered\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Leak or through-wall flaw\u003c/td>\u003ctd>Only systems designed and accepted for leaks\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Suitable, with a safe welding plan\u003c/td>\u003ctd>Suitable\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack\u003c/td>\u003ctd>Not a default; remove or qualify first\u003c/td>\u003ctd>Only under a manual that permits it\u003c/td>\u003ctd>Often used, subject to engineering review\u003c/td>\u003ctd>Often used\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plain dent\u003c/td>\u003ctd>With filler and an assessment\u003c/td>\u003ctd>With filler and an assessment\u003c/td>\u003ctd>With filler and an assessment\u003c/td>\u003ctd>If severe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dent with a gouge or crack\u003c/td>\u003ctd>After damage is removed and assessed\u003c/td>\u003ctd>After damage is removed and assessed\u003c/td>\u003ctd>Subject to assessment\u003c/td>\u003ctd>Often preferred\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Faulty girth weld\u003c/td>\u003ctd>Special design for axial load needed\u003c/td>\u003ctd>Gives little axial strength\u003c/td>\u003ctd>Possible, with attention to fit and axial load\u003c/td>\u003ctd>Common\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Two columns are often confused. Type A and Type B sleeves look alike in a stock yard. The difference is the end welds, and with them the ability to hold pressure.\u003c/p>"
    },
    {
      "heading": "How a composite repair carries load",
      "html": "\u003cp>A composite repair is a system of three parts: a filler that rebuilds the outside shape, an adhesive, and layers of fibre in resin wrapped around the pipe. The filler matters more than its appearance suggests. It passes load from the thinned steel to the wrap, so a void under the wrap leaves the defect without support.\u003c/p>\u003cp>Fibre layers are usually much less stiff than steel. The wrap picks up load mainly when the pipe expands after installation. If a wrap is applied at full pressure and the pressure never rises, the thinned steel goes on carrying nearly all of the stress it had before. This is why pressure is commonly lowered during the work.\u003c/p>\u003ctable>\u003ccaption>Example: sharing of added load when pressure is restored\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Composite wrap\u003c/th>\u003cth>Steel sleeve\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Pipe\u003c/td>\u003ctd>610 mm × 9.5 mm steel\u003c/td>\u003ctd>610 mm × 9.5 mm steel\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Repair thickness\u003c/td>\u003ctd>12 mm\u003c/td>\u003ctd>9.5 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stiffness in the hoop direction (assumed)\u003c/td>\u003ctd>25 GPa\u003c/td>\u003ctd>207 GPa\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stiffness × thickness, repair\u003c/td>\u003ctd>300\u003c/td>\u003ctd>1,966.5\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stiffness × thickness, pipe\u003c/td>\u003ctd>1,966.5\u003c/td>\u003ctd>1,966.5\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Share of added load taken by the repair\u003c/td>\u003ctd>300 ÷ 2,266.5 = 13%\u003c/td>\u003ctd>50%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Added load for a rise of 1.4 MPa\u003c/td>\u003ctd>427 N per mm of length\u003c/td>\u003ctd>427 N per mm of length\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Added stress in the pipe wall\u003c/td>\u003ctd>39 MPa\u003c/td>\u003ctd>22 MPa\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The example treats the pipe as full thickness, with perfect contact and elastic behaviour. Its figures are illustrative. At a corroded area the steel is thinner and may yield, so the wrap takes a larger share there. Repair design standards handle that properly. The lesson is that a wrap is not simply added wall thickness.\u003c/p>"
    },
    {
      "heading": "Where steel sleeves differ",
      "html": "\u003ch3>Type A: reinforcement only\u003c/h3>\u003cp>Two half shells are placed around the pipe and joined along their sides. The ends are not welded to the pipe. The sleeve restrains bulging at the defect, provided it fits tightly and a hardenable filler occupies the gaps. It cannot hold a leak. Water can enter at the open ends, so the edges need sealing and a coating that protection current can live with.\u003c/p>\u003ch3>Type B: a pressure-containing part\u003c/h3>\u003cp>Here the ends are joined to the pipe with circumferential fillet welds. If the defect leaks later, the sleeve and its welds see full line pressure. They must be designed for it. The space between pipe and sleeve may also fill with product, which changes how the original defect is loaded.\u003c/p>\u003cp>The end fillet welds are the weak point. They are made on a pipe with flowing product that pulls heat away, which leaves hard steel beside the weld. Hard steel, hydrogen and stress together cause cracking that may appear hours after the weld has cooled.\u003c/p>"
    },
    {
      "heading": "Checks before anyone welds on a live line",
      "html": "\u003cp>Welding on pipe in service brings two opposite risks. Too much heat on a thin wall can burn through. Too little heat, with fast cooling, makes hard, crack-prone steel. The procedure has to steer between them for the actual wall, flow and steel.\u003c/p>\u003ctable>\u003ccaption>Hold points for in-service sleeve welding\u003c/caption>\u003cthead>\u003ctr>\u003cth>Hold point\u003c/th>\u003cth>What to establish\u003c/th>\u003cth>Stop if\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Wall at the weld zones\u003c/td>\u003ctd>Ultrasonic thickness around the full circumference at both ends\u003c/td>\u003ctd>Wall is below the procedure limit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Laminations\u003c/td>\u003ctd>Straight-beam scan of the same bands\u003c/td>\u003ctd>A lamination lies under the weld\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Steel chemistry\u003c/td>\u003ctd>Mill record or field analysis\u003c/td>\u003ctd>Carbon equivalent exceeds the qualified range\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flow and pressure\u003c/td>\u003ctd>Agreed limits, held during welding\u003c/td>\u003ctd>Control room cannot maintain them\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fit-up\u003c/td>\u003ctd>Gap between sleeve end and pipe\u003c/td>\u003ctd>Gap exceeds the procedure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Seam weld\u003c/td>\u003ctd>Pipe seam ground flush only as permitted\u003c/td>\u003ctd>Seam type or condition is unknown\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Atmosphere\u003c/td>\u003ctd>Gas tests and trench ventilation\u003c/td>\u003ctd>Any unsafe reading\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Carbon equivalent (CE) gives a quick view of how readily a steel hardens. Take an example steel with 0.22% carbon, 1.20% manganese, 0.05% chromium, 0.02% molybdenum, 0.01% vanadium, 0.05% nickel and 0.15% copper. The common formula is C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15. That gives 0.22 + 0.20 + 0.016 + 0.013 = 0.45. Whether 0.45 is acceptable depends on the range of the qualified welding procedure, not on a general rule.\u003c/p>"
    },
    {
      "heading": "Pressure reduction: why the number needs a reason",
      "html": "\u003cp>Crews often ask for a percentage cut before they approach a defect. The purpose is to put a margin between the present stress and the highest stress the defect has recently survived. It follows that the recent pressure at the defect matters, not the design pressure on a drawing.\u003c/p>\u003ctable>\u003ccaption>Example: hoop stress before and after a 20% cut\u003c/caption>\u003cthead>\u003ctr>\u003cth>Quantity\u003c/th>\u003cth>At 7.0 MPa\u003c/th>\u003cth>At 5.6 MPa\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Hoop stress, P × D ÷ 2t, sound pipe\u003c/td>\u003ctd>225 MPa\u003c/td>\u003ctd>180 MPa\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Share of 359 MPa minimum yield\u003c/td>\u003ctd>63%\u003c/td>\u003ctd>50%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Correct the pressure for elevation and for distance from the nearest gauge. A defect at the bottom of a valley in a liquid line sees more pressure than the station reports. Hold the reduced pressure until the repair reaches its working condition, which for a wrap means the resin has cured at the temperature that was measured, not the one that was planned.\u003c/p>\u003cp>The operator’s engineer sets the reduction. Regulations may also fix one for certain conditions, and the US rules on repair criteria were under proposed revision in July 2026.\u003c/p>"
    },
    {
      "heading": "Rules and standards that frame the choice",
      "html": "\u003cp>In the United States, permanent field repair of imperfections and damage on gas transmission lines is covered by 49 CFR 192.713, and leaks by 192.717. The regulator has also published questions and answers on temporary and permanent repairs. Hazardous liquid lines fall under Part 195. Each needs to be read in its current form.\u003c/p>\u003cp>ASME PCC-2 is the best-known repair standard for pressure equipment and piping. Its 2022 edition has articles on composite systems (401, 402 and 405) and on full encirclement steel sleeves (206). ASME now lists a 2026 edition, so confirm which one your manual or contract names. ISO 24817 also deals with composite repairs. A product tested under one of these is qualified within stated limits of temperature, substrate, defect type and service life. Ask for those limits, not for a certificate cover page.\u003c/p>\u003cul>\u003cli>Check that the system tested is the one supplied: same fibre, resin, filler and primer.\u003c/li>\u003cli>Check that the installer’s qualification covers the pipe size and orientation.\u003c/li>\u003cli>Check that the design life matches the plan for the line. A shorter life means a future task that somebody must own.\u003c/li>\u003cli>Check that later in-line tools can recognise the repair. Some composite wraps need a steel marker so that they show on the log.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Inspecting the finished repair",
      "html": "\u003cp>Acceptance checks differ by repair type because the failure modes differ. A wrap fails through poor bonding, voids or poor cure. A Type B sleeve fails through weld cracking.\u003c/p>\u003ctable>\u003ccaption>What to examine after installation\u003c/caption>\u003cthead>\u003ctr>\u003cth>Repair\u003c/th>\u003cth>Checks\u003c/th>\u003cth>What they will not show\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Composite wrap\u003c/td>\u003ctd>Layer count, wrap length past the defect, resin hardness, tap test, edges\u003c/td>\u003ctd>Weak adhesion that still sounds solid\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Type A sleeve\u003c/td>\u003ctd>Contact and filler, side welds, edge sealing\u003c/td>\u003ctd>Voids hidden in the middle of the annulus\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Type B sleeve\u003c/td>\u003ctd>Visual and magnetic particle testing of end fillets after the delay in the procedure; ultrasonic testing where geometry allows\u003c/td>\u003ctd>Small cracks under a poor weld profile\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cut-out\u003c/td>\u003ctd>Full examination of tie-in welds and pipe records\u003c/td>\u003ctd>Defects just beyond the new pipe\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Before anything is covered, prove that the defect being buried is the one in the report. Record the joint, the distance from the girth weld, the clock position and final dimensions after grinding or cleaning. Those numbers also feed the \u003ca href=\"/case-studies/ili-data-validation-workflow-anomaly-truth-table\">validation of the inspection run\u003c/a> that found the defect.\u003c/p>"
    },
    {
      "heading": "When a longer rehabilitation makes more sense",
      "html": "\u003cp>Repairs treat points. If defects are close together, or the coating has failed over a long section, single repairs become a slow and uneven way of rebuilding the line.\u003c/p>\u003cul>\u003cli>\u003cstrong>Recoat in place\u003c/strong> when the steel is still sound and the coating is the root cause.\u003c/li>\u003cli>\u003cstrong>Replace a section\u003c/strong> when defects are dense, the seam type is suspect or the line needs to be made piggable.\u003c/li>\u003cli>\u003cstrong>Lower the operating pressure\u003c/strong> when the line has spare capacity and the integrity engineer agrees that the margin solves the problem.\u003c/li>\u003cli>\u003cstrong>Insert a liner or smaller pipe\u003c/strong> when reduced capacity is acceptable and excavation is difficult. Pressure limits need separate design.\u003c/li>\u003c/ul>\u003cp>Example: a section has 14 defects that need repair across six joints of 12 m. That is one for every 5 m or so (72 ÷ 14 = 5.1). If each repair extends 1.2 m along the pipe, 16.8 m of the 72 m would be covered, before any allowance for access. At that density a cut-out deserves a proper comparison, because sixteen further metres of unknown pipe under wraps will complicate every later inspection.\u003c/p>\u003cp>Whatever is chosen, find the cause. Wrapping corrosion that began under loose coating protects one spot and leaves its neighbours. The page on \u003ca href=\"/case-studies/pipeline-coating-disbondment-detection-tools\">detecting disbonded coating\u003c/a> covers that search.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a composite wrap a permanent repair?",
      "a": "It can be, where the regulation accepts the method and testing and design support the required life. The word permanent should be backed by a design life, a temperature range and a defect type. Without those it is only a label."
    },
    {
      "q": "Can a composite repair be used on a leaking pipe?",
      "a": "Some systems are designed and tested for through-wall defects, mostly at low pressure and for limited conditions. Transmission line rules may not accept them. A Type B sleeve or a cut-out is the more usual answer for a leak."
    },
    {
      "q": "Why not use Type B sleeves for everything?",
      "a": "Because the end welds bring their own risks: burn-through, hydrogen cracking and high local stress. For plain external corrosion, a reinforcement that needs no welding on the pipe avoids those risks altogether."
    },
    {
      "q": "Does grinding out a crack make a wrap acceptable?",
      "a": "Possibly. Removal must be proved by a surface crack test, and the remaining wall must be measured and assessed. The case then becomes one of metal loss with a known shape. The operator’s procedure sets the depth and length limits for grinding."
    },
    {
      "q": "Will an in-line inspection tool still see the defect under a repair?",
      "a": "A flux leakage tool will still see the metal loss and will also show a steel sleeve. A composite wrap may be invisible unless a marker was installed. Keep a repair list matched to joints so that old, repaired features are not dug again."
    },
    {
      "q": "What records should stay with the repair?",
      "a": "Defect dimensions and photographs, wall readings at weld zones, pressures during the work, material batch numbers, cure or weld records, inspection results, installer or welder qualifications, coordinates and the approval of the responsible engineer."
    }
  ],
  "related": [
    "/case-studies/ili-data-validation-workflow-anomaly-truth-table",
    "/case-studies/pipeline-coating-disbondment-detection-tools"
  ],
  "references": [
    {
      "label": "PHMSA fact sheet: Pipeline repairs",
      "url": "https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/fspipelinerepairs"
    },
    {
      "label": "PHMSA: Temporary and permanent repair FAQs (2022)",
      "url": "https://www.phmsa.dot.gov/sites/phmsa.dot.gov/files/2022-11/PHMSA%20Temporary-Permanent%20Repair%20FAQs.pdf"
    },
    {
      "label": "ASME PCC-2 2022 table of contents",
      "url": "https://www.asme.org/getmedia/6adee048-ce17-4a4e-be87-e3e35e6ab89d/pcc-2_2022_toc.pdf"
    },
    {
      "label": "49 CFR 192.713, Transmission lines: permanent field repair of imperfections and damages (FindLaw)",
      "url": "https://codes.findlaw.com/cfr/title-49-transportation/cfr-sect-49-192-713/"
    },
    {
      "label": "49 CFR 192.717, Transmission lines: permanent field repair of leaks (FindLaw)",
      "url": "https://codes.findlaw.com/cfr/title-49-transportation/cfr-sect-49-192-717/"
    },
    {
      "label": "PHMSA repair criteria notice of proposed rulemaking, July 2026",
      "url": "https://www.phmsa.dot.gov/sites/phmsa.dot.gov/files/2026-07/PHMSA%20Pipeline%20Repair%20Criteria%20NPRM.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pipeline-integrity-guide.vercel.app/case-studies/pipeline-rehabilitation-options-composite-vs-steel-sleeve" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pipeline-integrity-guide.vercel.app/case-studies/pipeline-rehabilitation-options-composite-vs-steel-sleeve", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
