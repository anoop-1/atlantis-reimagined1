// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "composite-testing-hub",
  "path": "/techniques/wind-blade-trailing-edge-bond-line-inspection",
  "title": "Wind Blade Trailing Edge Bond Line Inspection Guide",
  "description": "How to inspect a wind turbine blade trailing edge bond line: failure causes, ultrasonic set-up, rope or drone access, sizing, records and repair triage.",
  "h1": "Trailing edge bond line inspection on wind turbine blades",
  "summary": "Inspect a blade trailing edge in two passes. Use close visual or drone images to find open cracks, then ultrasound from the shell surface to find voids, missing adhesive and disbonds that have not opened. Map each finding by distance from the root and by lost bond width. Ultrasound shows gaps in contact; it cannot prove that touching surfaces are strongly bonded.",
  "offer": "reporting",
  "handoff": "Get outside help if the bond geometry drawing is missing, a disbond needs sizing before a repair decision, or several contractors’ blade reports have to be read side by side.",
  "sections": [
    {
      "heading": "The short version for a blade engineer planning a campaign",
      "html": "\u003cp>The trailing edge is the long, thin rear seam where the two blade shells meet. It is closed with thick paste adhesive, it is hard to see during manufacture, and it is flexed every time the blade turns. Cameras find it once it has cracked open. Ultrasound finds many of the flaws that come before that.\u003c/p>\u003cp>If the budget allows ultrasound on only part of the fleet, spend it on blades with visible trailing edge cracks, lightning or transport damage in that zone, a known adhesive problem in the build batch, and at the large-chord region and just outboard of the root. Published failure studies point to those places more often than to the tip.\u003c/p>"
    },
    {
      "heading": "Inside the joint",
      "html": "\u003cp>Blade shells are moulded as two halves. Towards the rear, each shell is usually a light sandwich panel that tapers to solid glass laminate where the adhesive goes. Workers lay a bead of paste on one shell, close the mould and squeeze. Nobody sees whether the paste spread to the full width. Many designs add glass laminate over the outside of the seam.\u003c/p>\u003cul>\u003cli>\u003cstrong>Adhesive thickness varies.\u003c/strong> It fills whatever gap the shells leave, so it may be a few millimetres in one place and several times that in another.\u003c/li>\u003cli>\u003cstrong>The width varies too.\u003c/strong> It is wide near the root and narrow towards the tip.\u003c/li>\u003cli>\u003cstrong>The inner edge is hidden\u003c/strong> except where a person or a crawler camera can enter the root end.\u003c/li>\u003cli>\u003cstrong>The core stops somewhere nearby.\u003c/strong> That edge gives an ultrasonic signal that a newcomer may call a disbond.\u003c/li>\u003c/ul>\u003cp>Obtain the section drawings at several radius stations before scanning. Without them the inspector is guessing at the width that should be bonded, and lost width is the number that matters.\u003c/p>"
    },
    {
      "heading": "How trailing edges fail",
      "html": "\u003cp>A 2022 open review of blade failure research, linked below, collects the main mechanisms. Edgewise bending is the main driver, with flapwise and torsion loads adding to it. Under load the rear panels can buckle in a wave, and that wave peels the joint apart. Longer blades carry higher gravity loads in the edgewise direction, which raises that risk.\u003c/p>\u003ctable>\u003ccaption>Crack and flaw patterns at the trailing edge\u003c/caption>\u003cthead>\u003ctr>\u003cth>Pattern\u003c/th>\u003cth>Likely origin\u003c/th>\u003cth>Seen from outside?\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lengthwise crack along the seam\u003c/td>\u003ctd>Peel from panel buckling, or poor bond area\u003c/td>\u003ctd>Yes, once it reaches the surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crosswise cracks through the adhesive\u003c/td>\u003ctd>Edgewise fatigue plus stress left by curing\u003c/td>\u003ctd>Often only when they reach the coating\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack at one shell face\u003c/td>\u003ctd>Poor surface preparation or a dry area\u003c/td>\u003ctd>No, until the edge opens\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack in the middle of the adhesive\u003c/td>\u003ctd>Trapped air or overload of a thick bond\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Missing or narrow adhesive\u003c/td>\u003ctd>Bead too small, or shells did not close\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Laminate crack beside the joint\u003c/td>\u003ctd>Bond crack that has moved into the shell\u003c/td>\u003ctd>Usually\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Trapped air bubbles and poorly wetted areas act as starters. The review also describes a 14.3 m blade tested in fatigue with deliberate trailing edge debonds: those debonds grew, while debonds between skin and core in the same blade did not. That is a good reason to repeat the scan on a known trailing edge disbond and not to rely on a single measurement.\u003c/p>"
    },
    {
      "heading": "Ultrasound: which set-up for which question",
      "html": "\u003cp>Glass laminate and paste adhesive absorb sound heavily, so frequencies are low compared with steel work. Sandia National Laboratories compared a wide set of methods on thick blade specimens. Phased array at 1.5 MHz came out as the most widely suitable, with a zone of roughly 5 to 10 mm beneath the surface where flaws were hard to see. A 1 MHz wheel probe suited the thick spar cap, and 500 kHz was used to reach the bond line.\u003c/p>\u003ctable>\u003ccaption>What each method offered on blade laminates and adhesive joints\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Useful for\u003c/th>\u003cth>Weak point\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Phased array, about 1.5 MHz\u003c/td>\u003ctd>Mapping voids, missing adhesive and laminate flaws\u003c/td>\u003ctd>Near-surface blind zone; needs couplant and steady pressure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Single-element pulse-echo\u003c/td>\u003ctd>Spot checks and sizing edges\u003c/td>\u003ctd>Slow for long seams\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Air-coupled pitch-catch, 120 to 225 kHz\u003c/td>\u003ctd>Dry, one-sided scanning\u003c/td>\u003ctd>Less sensitive\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flash or lamp thermography\u003c/td>\u003ctd>Quick look at shallow flaws\u003c/td>\u003ctd>Missed deep bond line inserts in the trial\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Microwave\u003c/td>\u003ctd>Some near-side flaws\u003c/td>\u003ctd>Missed deeper and bond line flaws, grease and mould release\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tap test\u003c/td>\u003ctd>Marking obvious open areas by hand\u003c/td>\u003ctd>Depends on the operator; poor on thick shells\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Sandia’s later blind trials gave probability of detection figures for spar cap and shear web joints. The trailing edge appeared only as a feedback specimen, where inspectors were told the answers. So those published figures should not be quoted as trailing edge performance. If the owner needs a figure, it has to come from trials on trailing edge pieces.\u003c/p>"
    },
    {
      "heading": "Setting the gates: a worked example",
      "html": "\u003cp>An ultrasonic gate is a time window that the instrument watches. A flaw outside the gated window does not appear on the scan image, so published trials explored several gates together with depth-corrected gain.\u003c/p>\u003ctable>\u003ccaption>Example: echo times from one shell. Sound speeds and thicknesses are illustrative; measure them on a sample.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Interface\u003c/th>\u003cth>Working\u003c/th>\u003cth>Echo arrives at\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Shell to adhesive, laminate 8 mm at 2.8 mm per µs\u003c/td>\u003ctd>2 × 8 ÷ 2.8\u003c/td>\u003ctd>5.7 µs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Extra time through adhesive, 6 mm at 2.4 mm per µs\u003c/td>\u003ctd>2 × 6 ÷ 2.4\u003c/td>\u003ctd>5.0 µs more\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Adhesive to opposite shell\u003c/td>\u003ctd>5.7 + 5.0\u003c/td>\u003ctd>10.7 µs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Back of the opposite shell, another 8 mm\u003c/td>\u003ctd>10.7 + 5.7\u003c/td>\u003ctd>16.4 µs\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Place one gate just around 5.7 µs. A strong echo there means air behind the near shell: no adhesive, or a disbond at that face. A second gate at 10.7 µs watches the far face. A third at 16.4 µs watches the outside of the other shell, and losing that echo is a warning that something above has blocked the sound.\u003c/p>\u003cp>If the first interface is open, everything beyond it is in shadow. Scan from the other shell as well. The thickness of the adhesive will shift the second and third gates along the blade, so check them at every section change.\u003c/p>\u003ch3>Temperature moves the gates\u003c/h3>\u003cp>Sound travels more slowly in warm resin and adhesive than in cold. A gate set in a cool workshop can therefore sit slightly early on a blade that has been in the sun. Keep the reference piece beside the blade until both feel the same, check its echo positions, and check again when sun or shade changes. Record the surface temperature with each set-up. If an expected echo has moved, reset the gate before judging any missing bond signal.\u003c/p>"
    },
    {
      "heading": "Rope access, platform or drone",
      "html": "\u003cp>Drones have replaced a great deal of rope work for photographs. They have not replaced contact testing in ordinary practice. A drone gives sharp, repeatable images of a whole blade in one visit and keeps people off the rope. A technician can press a probe, feel a loose edge, clean a stain to see whether it is a crack, and mark the surface.\u003c/p>\u003cul>\u003cli>\u003cstrong>Send the drone first\u003c/strong> when the question is which blades have open cracks. Fix the camera distance and overlap so that images from different years can be compared.\u003c/li>\u003cli>\u003cstrong>Send a technician\u003c/strong> when a visible crack needs its true length, when ultrasound is specified, or when the edge must be opened and cleaned.\u003c/li>\u003cli>\u003cstrong>Use a platform\u003c/strong> for long scans or repairs, where stable posture affects the quality of the data.\u003c/li>\u003cli>\u003cstrong>Use the inside\u003c/strong> near the root. A crawler camera or a person under confined space rules can see the inner edge of the adhesive.\u003c/li>\u003c/ul>\u003cp>Whichever route is used, the rotor must be locked and isolated under the site’s rules, with wind limits, rescue cover and dropped-object controls in place. The \u003ca href=\"/tools/composite-inspection-access-brief\">access brief tool\u003c/a> helps gather those points before mobilisation.\u003c/p>"
    },
    {
      "heading": "Coverage and time on the blade",
      "html": "\u003ctable>\u003ccaption>Example: scanning 30 m of trailing edge. Figures are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Bond width to cover\u003c/td>\u003ctd>From the drawing\u003c/td>\u003ctd>80 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Probe covers 50 mm, passes overlap by 10 mm\u003c/td>\u003ctd>50 + 40\u003c/td>\u003ctd>90 mm in two passes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Distance on one shell\u003c/td>\u003ctd>2 × 30 m\u003c/td>\u003ctd>60 m\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Both shells\u003c/td>\u003ctd>2 × 60 m\u003c/td>\u003ctd>120 m\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pure scan time at 2 m per minute\u003c/td>\u003ctd>120 ÷ 2\u003c/td>\u003ctd>60 minutes\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>An hour of scanning is not an hour of work. Rope moves, cleaning, couplant, calibration checks and wind stops can take several times longer. Ask the contractor to state scanning time and access time separately. That shows whether slow progress comes from the technique or from the weather.\u003c/p>\u003cp>Rain erosion, old filler, vortex generators and bolted-on serrations break contact. List those gaps as untested length. A line reading \"trailing edge scanned\" hides them.\u003c/p>"
    },
    {
      "heading": "Sizing, triage and repair",
      "html": "\u003cp>Report the radius station, the shell side, the length along the blade, and the bonded width lost. Suppose the adhesive should be 80 mm wide and 35 mm of it shows no bond. That is 44 percent lost and 45 mm remaining. The engineer can use that. \"Moderate disbond\" is of no use to anyone.\u003c/p>\u003ctable>\u003ccaption>A triage pattern to agree with the blade engineer\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Immediate step\u003c/th>\u003cth>Follow-up\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Open lengthwise crack, or shells that move by hand\u003c/td>\u003ctd>Keep the turbine stopped and call the blade engineer\u003c/td>\u003ctd>Size both ends by ultrasound before repair\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Closed disbond with a large share of the width lost\u003c/td>\u003ctd>Refer before restart\u003c/td>\u003ctd>Repair or short-interval repeat, as the engineer directs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Isolated void with good bond around it\u003c/td>\u003ctd>Record and mark\u003c/td>\u003ctd>Repeat at the next planned access\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coating crack with sound bond below\u003c/td>\u003ctd>Seal to keep water out\u003c/td>\u003ctd>Compare images next season\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Unclear signal near the core edge\u003c/td>\u003ctd>Check the drawing, scan from the other shell\u003c/td>\u003ctd>Close out with a written reason\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Size limits must come from the blade manufacturer or the engineer responsible for the blade. No general limit fits every design. Before a repair, find both ends of the disbond with ultrasound, because the visible crack is usually shorter than the hidden one. After it, scan again with the same gates and keep both files.\u003c/p>"
    },
    {
      "heading": "What the file should hold, and where trust should stop",
      "html": "\u003cp>Keep the blade serial number, build batch if known, drawing issue, probe and settings, sound speed check, reference block, scan start and end stations, raw data, screen images, untested lengths and surface photographs. Tie them to one blade map so that the next scan can be laid over this one. The page on \u003ca href=\"/blog/digital-twin-for-composite-structure-integrity\">digital records for composite structures\u003c/a> covers that overlay approach.\u003c/p>\u003cp>Ultrasound depends on contact. Contaminated adhesive that touches the shell passes sound and passes the test. So does adhesive that is under-cured. A clear scan therefore says \"no gap larger than the reference was found on this length\", and build records have to answer for the rest.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can a drone detect a trailing edge disbond?",
      "a": "A camera drone can show a crack that has opened or a step between the shells. It cannot see a closed disbond inside the joint. That needs ultrasound or another method that reaches through the shell."
    },
    {
      "q": "How often should the trailing edge be scanned?",
      "a": "Follow the blade manufacturer’s maintenance manual and the owner’s risk plan. Shorten the interval for a known disbond, after lightning or overspeed events, and when a batch problem is reported."
    },
    {
      "q": "Why scan from both shells?",
      "a": "An open gap reflects nearly all the sound. Anything behind it is hidden. Scanning from the other side shows whether the opposite face is bonded and gives a second measure of the lost width."
    },
    {
      "q": "Can ultrasound tell good adhesive from weak adhesive?",
      "a": "Not reliably. It detects voids, gaps and large porosity. Weak adhesion with full contact normally looks the same as a sound bond."
    },
    {
      "q": "Is the Sandia detection data valid for my trailing edge?",
      "a": "Only as background. The blind specimens represented spar cap and shear web joints. A trailing edge has different thickness, curvature and access, so run a trial on representative pieces."
    },
    {
      "q": "Should cracks be sealed straight away?",
      "a": "Keep water out, but size the crack first. Filler over an unmeasured crack removes the visual evidence and can block couplant for the ultrasonic check that follows."
    }
  ],
  "related": [
    "/tools/composite-inspection-access-brief",
    "/guides/composite-inspection-access-brief",
    "/blog/digital-twin-for-composite-structure-integrity",
    "/defects"
  ],
  "references": [
    {
      "label": "Root Causes and Mechanisms of Failure of Wind Turbine Blades: Overview (open access)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9101399/"
    },
    {
      "label": "Sandia National Laboratories: screening of NDI methods for wind turbine blades",
      "url": "https://www.osti.gov/servlets/purl/1242772"
    },
    {
      "label": "Sandia SAND2017-8032X: probability of detection for wind blade inspection",
      "url": "https://www.osti.gov/servlets/purl/1374030"
    },
    {
      "label": "Sandia presentation on conventional and advanced blade NDI results",
      "url": "https://www.osti.gov/servlets/purl/1582288"
    },
    {
      "label": "DTU: initiation of trailing edge failure in full-scale wind turbine blade test",
      "url": "https://orbit.dtu.dk/en/publications/initiation-of-trailing-edge-failure-in-full-scale-wind-turbine-bl/"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://composite-testing-hub.vercel.app/techniques/wind-blade-trailing-edge-bond-line-inspection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://composite-testing-hub.vercel.app/techniques/wind-blade-trailing-edge-bond-line-inspection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
