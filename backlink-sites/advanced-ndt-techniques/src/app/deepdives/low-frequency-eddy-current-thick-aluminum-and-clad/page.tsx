// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "advanced-ndt-techniques",
  "path": "/deepdives/low-frequency-eddy-current-thick-aluminum-and-clad",
  "title": "Low-Frequency Eddy Current for Thick Aluminium and Clad",
  "description": "How to set up low-frequency eddy current for hidden cracks and corrosion in aluminium joints, alclad skin and stainless overlay, with depth tables and limits.",
  "h1": "Low-frequency eddy current on thick aluminium and clad metal",
  "summary": "Lowering the test frequency lets eddy currents reach through an outer aluminium skin to cracks or corrosion in the layer below. The price is a bigger probe, a blurred signal and a larger minimum flaw. Pick the frequency from conductivity and target depth, then prove it on a specimen with the same sheet stack, fasteners and gaps.",
  "offer": "training",
  "handoff": "Bring in help when technicians can null the instrument but disagree over fastener signals, or when a new sheet stack has no reference specimen. Useful inputs are the stack drawing, alloys, fastener material and impedance-plane screenshots.",
  "sections": [
    {
      "heading": "What the method is for",
      "html": "\u003cp>This guide is for the eddy current technician or Level III preparing a test for damage that the surface does not show. Typical targets are fatigue cracks growing from fastener holes in the second sheet of a lap joint, corrosion thinning on the hidden face of a skin, and cracks in thick aluminium plate or fittings.\u003c/p>\u003cp>High-frequency eddy current sees only the outer skin of the metal. It finds fine surface cracks very well and hidden ones not at all. Low-frequency eddy current, shortened here to LFEC, usually means working from roughly 100 Hz to some tens of kilohertz. The phrase has no single fixed boundary, so always give the actual frequency.\u003c/p>\u003cp>For aircraft, the maintenance manual or approved data sets the procedure, the probe and the reference standard. Nothing below replaces it. The physics explains why those instructions look as they do.\u003c/p>"
    },
    {
      "heading": "Pick frequency from depth: the numbers",
      "html": "\u003cp>Standard depth of penetration, written δ, is the depth at which current density has dropped to about 37 percent of its surface value. For non-magnetic metal, δ in millimetres is close to 503,000 divided by the square root of conductivity times frequency, using siemens per metre and hertz.\u003c/p>\u003ctable>\u003ccaption>Calculated δ for an alloy at 32 %IACS (18.6 MS/m)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Frequency\u003c/th>\u003cth>Standard depth δ\u003c/th>\u003cth>Phase shift at 4 mm depth, one way\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>100 Hz\u003c/td>\u003ctd>11.7 mm\u003c/td>\u003ctd>20 degrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>400 Hz\u003c/td>\u003ctd>5.8 mm\u003c/td>\u003ctd>39 degrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1 kHz\u003c/td>\u003ctd>3.7 mm\u003c/td>\u003ctd>62 degrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2 kHz\u003c/td>\u003ctd>2.6 mm\u003c/td>\u003ctd>88 degrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10 kHz\u003c/td>\u003ctd>1.2 mm\u003c/td>\u003ctd>196 degrees\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The 32 %IACS value is typical of a 7075-type alloy in a high-strength temper; measure yours, since temper changes it. The phase column uses the rule that current lags by one radian, 57.3 degrees, for each δ of depth.\u003c/p>\u003cp>Reading the table: at 10 kHz a flaw 4 mm down sits more than three standard depths deep, where current density is about 3 percent of the surface value. At 1 kHz it sits just over one δ deep, with 34 percent remaining. Drop to 100 Hz and 71 percent remains, but the deep and shallow signals now have nearly the same phase, so they become hard to tell apart.\u003c/p>\u003cp>That is the trade. Enough depth to reach the target, enough phase difference to separate it from lift-off and the near surface. Starting where the target lies at about one δ is a sensible first trial, followed by tests at half and double that frequency.\u003c/p>\u003cp>These sums assume a thick flat plate under a very large coil. A real coil reaches less deeply when its diameter is small compared with δ.\u003c/p>"
    },
    {
      "heading": "Probe size, and the flaw size it hides",
      "html": "\u003cp>Low frequency needs a coil with many turns and often a ferrite core. The field spreads over an area related to the coil diameter. A small probe at low frequency will not reach a deep layer; a large one smears a short crack into the background.\u003c/p>\u003ctable>\u003ccaption>Probe families compared\u003c/caption>\u003cthead>\u003ctr>\u003cth>Probe\u003c/th>\u003cth>Suits\u003c/th>\u003cth>Watch for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Reflection (driver and pick-up) spot probe\u003c/td>\u003ctd>Hidden corrosion, second-layer cracks between fasteners\u003c/td>\u003ctd>Edges within about one probe diameter\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ring probe centred on the fastener head\u003c/td>\u003ctd>Cracks growing out from under the head\u003c/td>\u003ctd>Off-centre placing mimics a crack\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sliding probe along a fastener row\u003c/td>\u003ctd>Fast screening of long joints\u003c/td>\u003ctd>Fastener type changes, tilt and row spacing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Array of low-frequency coils\u003c/td>\u003ctd>Corrosion maps over wide skin\u003c/td>\u003ctd>Coil-to-coil balance and coverage between coils\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Probe with magnetic field sensor\u003c/td>\u003ctd>Deep targets at a few hundred hertz\u003c/td>\u003ctd>Sensitivity to steel parts and stray fields\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Edge distance settles many probe choices. If the fastener row sits 12 mm from the sheet edge and the probe is 20 mm across, the edge will pull the signal on every hole. A shielded or smaller probe, a guide that keeps the distance constant, or a specimen with the same edge margin can each solve it. Whichever is chosen, scan parallel to the edge so that its effect stays steady.\u003c/p>\u003cp>Ring probes deserve patience. The operator slides the probe until the signal is lowest and symmetrical, and only then reads it. A crack makes one side of the fastener differ from the other, so record the clock position as well as the amplitude.\u003c/p>"
    },
    {
      "heading": "Set up on a stack that matches the joint",
      "html": "\u003cp>A single plate with a notch is a poor stand-in for a joint. Current behaves differently when sheets are separated by sealant, and fasteners distort the field strongly.\u003c/p>\u003col>\u003cli>Copy alloy, temper, sheet thickness, sheet order and total stack. Include substructure if it lies within about three δ.\u003c/li>\u003cli>Copy the fasteners. Steel, titanium and aluminium fasteners produce very different patterns.\u003c/li>\u003cli>Place notches in the correct layer and direction, at more than one length, with some holes left sound.\u003c/li>\u003cli>For corrosion, machine shallow pockets of known depth in the far face of the first sheet or near face of the second.\u003c/li>\u003cli>Add non-conductive shims to represent paint, and check that rotating the phase puts lift-off along one axis.\u003c/li>\u003cli>Set gain on the notch, scan the sound holes and note the spread. That scatter is your real detection floor.\u003c/li>\u003c/ol>\u003cp>\u003cstrong>Example (invented).\u003c/strong> Ten sound holes read between 8 and 14 percent of screen height. A 5 mm notch in the second layer reads 40 percent and a 2.5 mm notch reads 16 percent. An alarm at 25 percent catches the first and misses the second. Claiming 2.5 mm from this set-up would be wrong, however clear the notch looked when the operator knew where it was.\u003c/p>"
    },
    {
      "heading": "Separate thinning from a gap between sheets",
      "html": "\u003cp>In a lap joint, corrosion products push the sheets apart, a condition called pillowing. Sealant thickness also varies. Both alter the low-frequency signal, and a wider gap can look like metal loss.\u003c/p>\u003cp>Dual-frequency mixing helps. Collect one frequency that reaches the second layer and a higher one that mostly sees the first sheet. Scale and rotate the second signal so that subtracting it cancels the unwanted variable. Each mix removes roughly one nuisance, so choose the nuisance deliberately.\u003c/p>\u003ctable>\u003ccaption>Which variable does this look like?\u003c/caption>\u003cthead>\u003ctr>\u003cth>Signal behaviour\u003c/th>\u003cth>Probable meaning\u003c/th>\u003cth>Next check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Moves along the lift-off direction\u003c/td>\u003ctd>Paint thickness, probe tilt or surface bump\u003c/td>\u003ctd>Measure coating; look for dents\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Slow drift across several rows\u003c/td>\u003ctd>Conductivity or thickness taper\u003c/td>\u003ctd>Compare with the drawing and a conductivity reading\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Broad change between fasteners\u003c/td>\u003ctd>Thinning or gap change\u003c/td>\u003ctd>Second frequency; tap or ultrasonic check of outer sheet\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sharp change on one side of one fastener\u003c/td>\u003ctd>Crack, burr or nearby second fastener\u003c/td>\u003ctd>Ring probe reading, then compare with the same row\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Same change at every tenth hole\u003c/td>\u003ctd>Different fastener or hidden stringer\u003c/td>\u003ctd>Structural drawing\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Conductivity itself can be the finding. Overheated aluminium changes conductivity, so a patch with a steady shift but no thickness change may be heat damage. Confirm with a conductivity meter and a hardness test under approved instructions.\u003c/p>"
    },
    {
      "heading": "Alclad and other clad products behave differently",
      "html": "\u003cp>Alclad sheet carries a thin layer of purer aluminium on each face for corrosion protection. That layer conducts better than the core. At low frequency it is a small fraction of δ, so its influence is limited, though it does shift the balance point. At high frequency the instrument may be reading cladding alone. Never calibrate on bare sheet for an alclad skin.\u003c/p>\u003cp>Weld overlay on a steel vessel is a separate problem that uses the same instrument. Austenitic stainless overlay has very low conductivity, around 1.4 MS/m.\u003c/p>\u003ctable>\u003ccaption>Calculated δ in non-magnetic stainless overlay (1.4 MS/m)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Frequency\u003c/th>\u003cth>Standard depth δ\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>10 kHz\u003c/td>\u003ctd>4.3 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>50 kHz\u003c/td>\u003ctd>1.9 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>100 kHz\u003c/td>\u003ctd>1.3 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>500 kHz\u003c/td>\u003ctd>0.6 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>So a frequency called high on aluminium is a deep-reaching one on stainless. Below the overlay lies ferromagnetic steel, which dominates once the field reaches it. That strong response is useful for measuring overlay thickness, because the signal tracks the distance to the steel. For cracks in the overlay, use a frequency that keeps most current in the layer.\u003c/p>\u003cp>Overlay also contains some ferrite, which varies along each weld bead and gives a noisy, striped background. Scan along the beads first, then across them, and use a sample made by the same welding process. Cracks in the steel beneath the overlay need ultrasonic testing.\u003c/p>"
    },
    {
      "heading": "Scan plan and record for a lap joint",
      "html": "\u003col>\u003cli>Remove dirt and loose paint. Leave sound paint in place if its thickness is even and within the range shimmed during set-up.\u003c/li>\u003cli>Mark fastener numbers from a fixed frame or station. A finding without a hole number cannot be found again.\u003c/li>\u003cli>Scan the row, then the space between rows. Overlap passes by at least one third of the probe diameter unless your procedure says otherwise.\u003c/li>\u003cli>Check the reference specimen at the stated interval, and whenever the probe, cable or temperature changes.\u003c/li>\u003cli>Re-test each alarm with the ring probe and a second frequency. Save both impedance plots.\u003c/li>\u003cli>Map the result by hole, layer suspected, clock position and signal ratio to the reference notch.\u003c/li>\u003c/ol>\u003cp>Record the instrument, probe serial number, frequencies, gains, phase rotation, filters and specimen identity. Filters matter because a high-pass filter hides slow corrosion trends completely, while making cracks look crisp. The same discipline applies to arrays used in heat exchanger tubes.\u003c/p>"
    },
    {
      "heading": "Limits, and what to do with a finding",
      "html": "\u003cp>Tell the planner what will be missed as plainly as what will be found. A useful sentence names the layer, the shortest notch detected with margin, the fastener type and the areas left out.\u003c/p>\u003cp>LFEC gives an estimate of location and severity, not a photograph. Layer and depth come from phase and comparison with the specimen. A crack running parallel to the current flow, or hidden wholly beneath a steel fastener head, may give little signal. The same is true of small pits below the probe's resolution.\u003c/p>\u003cp>Edges, doublers and changes in section need their own reference cases or must be listed as not inspected. Where the stack is thicker than the frequency can reach, ultrasonic testing works only as far as the first sealant-free gap, since sound stops at air. Removing a fastener and probing the hole with a rotating bolt-hole probe is the usual confirmation for a hole crack.\u003c/p>\u003cp>Report a confirmed indication to the person who holds engineering authority for the structure. On aircraft that means the approved maintenance process decides repair, repeat inspection or replacement. The eddy current record supplies position, estimated length, layer and the confirming method. For uncoupled ultrasonic alternatives on plate, see \u003ca href=\"/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses\">where EMAT probes make sense\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How deep can low-frequency eddy current see in aluminium?",
      "a": "It depends on alloy, probe size and flaw size. At 100 Hz, δ is near 12 mm for a 32 %IACS alloy, but a useful signal also needs a large coil and a large flaw. State the depth proved on your specimen."
    },
    {
      "q": "What frequency should I start with for a second-layer crack?",
      "a": "Try the frequency at which the target depth equals about one standard depth, then compare half and double that value. Choose the one with the best separation from sound-fastener scatter."
    },
    {
      "q": "Can it tell corrosion from a sealant gap?",
      "a": "Not reliably with one frequency. A two-frequency mix reduces the effect of gap changes, and a specimen containing both conditions shows whether your mix works."
    },
    {
      "q": "Does cladding stop the test?",
      "a": "No, provided the reference sheet carries the same cladding. Trouble starts when bare sheet is used to calibrate for a clad part."
    },
    {
      "q": "Do steel fasteners make inspection impossible?",
      "a": "They make it harder. The magnetic response of steel is strong and varies from one fastener to the next. Use matching fasteners in the specimen and judge asymmetry around the head."
    },
    {
      "q": "Is it a replacement for a bolt-hole inspection?",
      "a": "No. A bolt-hole probe with the fastener removed can find much smaller cracks at each layer. LFEC is for finding which holes deserve that step when removal of every fastener is impractical."
    }
  ],
  "related": [
    "/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses",
    "/deepdives"
  ],
  "references": [
    {
      "label": "Evident: Depth of penetration in eddy current testing",
      "url": "https://ims.evidentscientific.com/en/learn/ndt-tutorials/eca-tutorial/what-is-eca/depth"
    },
    {
      "label": "Quality Magazine: Eddy current inspection of in-service aircraft structure",
      "url": "https://www.qualitymag.com/articles/96942-eddy-current-inspection-of-in-service-aircraft-structure"
    },
    {
      "label": "OSTI: Multifrequency eddy current inspection of corrosion in clad aluminum riveted lap joints",
      "url": "https://www.osti.gov/biblio/21054941"
    },
    {
      "label": "Iowa State University: Depth-selective SQUID eddy current techniques for second layer flaw detection",
      "url": "https://lib.dr.iastate.edu/qnde/1996/allcontent/51"
    },
    {
      "label": "TWI: What factors affect eddy currents?",
      "url": "https://www.twi-global.com/technical-knowledge/faqs/faq-what-factors-affect-eddy-currents"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://advanced-ndt-techniques.vercel.app/deepdives/low-frequency-eddy-current-thick-aluminum-and-clad" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://advanced-ndt-techniques.vercel.app/deepdives/low-frequency-eddy-current-thick-aluminum-and-clad", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
