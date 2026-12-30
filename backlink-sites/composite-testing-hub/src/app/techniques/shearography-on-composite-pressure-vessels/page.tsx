// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "composite-testing-hub",
  "path": "/techniques/shearography-on-composite-pressure-vessels",
  "title": "Shearography on Composite Pressure Vessels Explained",
  "description": "How shearography finds impact damage and delamination in wound pressure vessels: loading, shear setting, fringe reading, coverage, limits and records.",
  "h1": "Shearography on wound pressure vessels: loading, reading the fringes and knowing the limits",
  "summary": "Shearography compares two laser images of a vessel, one before and one after a small load, and shows where the surface slope changed. On a wound vessel it is good at finding impact damage and delamination over wide areas without contact. It does not measure remaining strength, and a poor load choice can hide a real defect.",
  "offer": "consulting",
  "handoff": "Ask for outside support when a loading procedure has to be proved on a new vessel design, or when fringe images need an independent reading before a vessel is returned to use.",
  "sections": [
    {
      "heading": "What the picture shows, and what it does not",
      "html": "\u003cp>A laser spreads light over the vessel and the rough surface returns a grainy speckle pattern. Optics in the camera overlay that pattern on a copy of itself shifted sideways by a few millimetres. This shift is the shear. The instrument stores the overlay, the vessel is loaded slightly, and a second overlay is taken. Subtracting one from the other leaves dark and bright fringes wherever the surface has tilted.\u003c/p>\u003cp>So the image is a map of slope change, not of depth, thickness or height. A delamination makes the skin above it bulge a little more than its surroundings. The bulge rises on one side and falls on the other, which gives the familiar pair of lobes side by side, often compared with a butterfly.\u003c/p>\u003cp>For the technician or engineer deciding whether to use it, the short answer is this: choose shearography when the question is \"where is this wrap damaged?\" and the vessel can be given a small, safe load. Choose something else when the question is \"how deep?\" or \"how strong?\".\u003c/p>"
    },
    {
      "heading": "Why a filament-wound wall suits the method",
      "html": "\u003cp>Winding leaves a repeating pattern of crossed bands, resin-rich valleys and changing thickness near the domes. Ultrasound scatters from all of it. Shearography is less troubled, because the whole outer surface moves together under a uniform load and only local differences stand out. The camera also filters out rigid movement of the vessel to a large degree, since both halves of the overlay move by the same amount. That makes the method usable outside a laboratory.\u003c/p>\u003cul>\u003cli>\u003cstrong>Delamination between wound layers\u003c/strong> appears as a compact double lobe.\u003c/li>\u003cli>\u003cstrong>Impact damage\u003c/strong> gives a bright, sometimes irregular disturbance, usually wider than the mark on the surface.\u003c/li>\u003cli>\u003cstrong>Cut or missing bands\u003c/strong> show as a line or step that follows the winding angle.\u003c/li>\u003cli>\u003cstrong>Wrap separated from the liner\u003c/strong> produces a broad, low disturbance.\u003c/li>\u003cli>\u003cstrong>Normal construction\u003c/strong> gives regular features: band crossings, dome build-up, and the strain change at a girth weld in a metal liner.\u003c/li>\u003c/ul>\u003cp>NASA saw several of these when it assessed flight vessels, including impact damage, minor tape delamination and the strain concentration at a girth weld. ASTM E2581, the standard practice for the method on polymer composites, names filament-wound pressure vessels within its scope and sets no accept or reject limits.\u003c/p>"
    },
    {
      "heading": "Choosing the load",
      "html": "\u003cp>The load is the heart of the technique. It should be just large enough to make the target defect move, and small enough to leave the vessel unharmed. Pressure is the natural choice for a vessel, because it loads the wrap in the way service does.\u003c/p>\u003ctable>\u003ccaption>Ways to load a wound vessel for shearography\u003c/caption>\u003cthead>\u003ctr>\u003cth>Loading\u003c/th>\u003cth>How it is applied\u003c/th>\u003cth>Good for\u003c/th>\u003cth>Watch out for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Internal pressure step\u003c/td>\u003ctd>Raise or lower gas pressure by a small, measured amount\u003c/td>\u003ctd>Whole-body view, damage at any clock position\u003c/td>\u003ctd>Pressure safety, and slow drift as gas temperature settles\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Radiant heat\u003c/td>\u003ctd>Lamp for a few seconds, then record while cooling\u003c/td>\u003ctd>Shallow delamination, vessels that cannot be pressurised\u003c/td>\u003ctd>Uneven heating reads as false fringes; stay below the resin limit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vacuum hood\u003c/td>\u003ctd>Window sealed to the surface\u003c/td>\u003ctd>Flat or gently curved patches\u003c/td>\u003ctd>Hard to seal on small diameters and domes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vibration\u003c/td>\u003ctd>Small shaker or ultrasonic exciter\u003c/td>\u003ctd>Loose, shallow defects\u003c/td>\u003ctd>Needs a time-averaged recording and more tuning\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>NASA’s tests used less than 5 psi on carbon-wrapped bottles, and moved a Kevlar test tank between 70 and 90 psi. Those are examples of how small the step can be compared with working pressure, not settings to copy. The approved step for your vessel comes from a written procedure, the manufacturer, or trials on a sacrificial vessel with known damage.\u003c/p>\u003cp>Take images on the way down as well as on the way up. Unloading is often quieter, and it is safer to approach once the vessel is at the lower pressure.\u003c/p>"
    },
    {
      "heading": "Sensitivity in numbers",
      "html": "\u003cp>For light arriving and leaving roughly square to the surface, one full fringe corresponds to a slope change equal to the laser wavelength divided by twice the shear distance. The example turns that into something physical.\u003c/p>\u003ctable>\u003ccaption>Example: how small a bulge makes one fringe. Figures are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Quantity\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Green laser wavelength\u003c/td>\u003ctd>Given\u003c/td>\u003ctd>532 nm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shear distance at the surface\u003c/td>\u003ctd>Chosen\u003c/td>\u003ctd>10 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Slope change for one fringe\u003c/td>\u003ctd>0.000532 mm ÷ (2 × 10 mm)\u003c/td>\u003ctd>0.0000266, or 26.6 micrometres per metre\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Delamination 30 mm wide, straight-sided bulge\u003c/td>\u003ctd>Half width\u003c/td>\u003ctd>15 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Height that gives that slope\u003c/td>\u003ctd>15 mm × 0.0000266\u003c/td>\u003ctd>0.0004 mm, or 0.4 micrometre\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Less than half a micrometre of lift is visible. Doubling the shear distance doubles the sensitivity but blurs small features and merges neighbours. A common starting point is a shear a little smaller than half the smallest defect width, adjusted on a reference piece. Record the shear distance and direction. Without them, nobody can repeat or size the indication.\u003c/p>\u003cp>Direction counts too. The camera sees slope along the shear axis only. A long, thin delamination lying parallel to that axis may be faint, so take a second set with the shear turned by ninety degrees.\u003c/p>"
    },
    {
      "heading": "Planning coverage around a cylinder",
      "html": "\u003cp>Curvature limits each view. Towards the edge of the visible arc the surface turns away, light falls off and the calculated slope no longer means the same thing. Use only the central part and overlap the neighbours.\u003c/p>\u003ctable>\u003ccaption>Example: number of views on a vessel. Figures are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Circumference, 500 mm diameter\u003c/td>\u003ctd>3.1416 × 500\u003c/td>\u003ctd>1,571 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Usable view 300 mm round × 400 mm along, 20% overlap\u003c/td>\u003ctd>300 × 0.8 and 400 × 0.8\u003c/td>\u003ctd>Steps of 240 mm and 320 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Positions around\u003c/td>\u003ctd>1,571 ÷ 240 = 6.5\u003c/td>\u003ctd>7\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Positions along a 1,200 mm cylinder\u003c/td>\u003ctd>1 + (1,200 − 400) ÷ 320 = 3.5\u003c/td>\u003ctd>4\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Views on the cylinder\u003c/td>\u003ctd>7 × 4\u003c/td>\u003ctd>28\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Domes, six views each\u003c/td>\u003ctd>2 × 6\u003c/td>\u003ctd>12, making 40 in total\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Each view needs its own load step or a share in one. If a single pressure step serves all forty, the camera must be moved and the baseline retaken every time, which is not possible with one loading. Plan the pressure cycles with the camera moves, and check that the total number of cycles is acceptable for the vessel.\u003c/p>"
    },
    {
      "heading": "A working sequence for the day",
      "html": "\u003col>\u003cli>Check the label, the last inspection record and any reported impact. Do not pressurise a vessel whose damage is unknown until the responsible engineer agrees.\u003c/li>\u003cli>Clean and dry the surface. Gloss may need a removable matt coating that the manufacturer accepts.\u003c/li>\u003cli>Mark a clock position and distance grid that will appear in the images.\u003c/li>\u003cli>Image a reference panel or a vessel with known damage, using the same laser, shear and stand-off.\u003c/li>\u003cli>Let the vessel temperature settle, then record a pair with no load change. This shows the noise you must read through.\u003c/li>\u003cli>Apply the load step, record, and repeat from the same start point. A real defect returns in the same place with the same shape.\u003c/li>\u003cli>Turn the shear direction and repeat over anything doubtful.\u003c/li>\u003cli>Mark the outline on the vessel, photograph it in white light, and save the raw phase files.\u003c/li>\u003c/ol>\u003ch3>Two hazards to control before the first image\u003c/h3>\u003cp>Pressure comes first. Keep people outside the agreed distance while the load changes, read the gauge remotely, and use a regulator and relief valve that cannot exceed the approved step. The laser comes second. Expanding the beam lowers its intensity, but a glossy wrap or a polished boss can still reflect it. Follow the laser class on the equipment label, screen the area, and supply eyewear rated for that wavelength where the safety assessment calls for it. Tell nearby crews when shots are planned, because their vibration can also spoil the image.\u003c/p>"
    },
    {
      "heading": "Reading indications without fooling yourself",
      "html": "\u003cp>Three questions sort most images. Does the feature repeat? Does it scale when the load step is doubled? Does it move when the lamp or the camera moves? Repeat and scale suggest structure. Movement suggests set-up.\u003c/p>\u003cul>\u003cli>\u003cstrong>Broad parallel fringes across the view\u003c/strong> come from the whole vessel growing or tilting. Remove them in software only after saving the original.\u003c/li>\u003cli>\u003cstrong>Shimmering patches\u003c/strong> come from warm air or draughts.\u003c/li>\u003cli>\u003cstrong>Loss of speckle contrast\u003c/strong> means the surface moved too far between images. Use a smaller step.\u003c/li>\u003cli>\u003cstrong>Regular spots at band crossings\u003c/strong> are construction. Compare with another vessel of the same batch.\u003c/li>\u003c/ul>\u003cp>Size is read from the distance between the outer edges of the two lobes, less the shear distance, then corrected with the reference defect. Quote it as an estimate. Deep defects look smaller and weaker than shallow ones of equal size because the thicker layer above them bends less.\u003c/p>"
    },
    {
      "heading": "Pulse thermography or lock-in thermography as the second look",
      "html": "\u003cp>Heat-based imaging is the usual partner, since it reacts to blocked heat flow and not to movement. There are two families. Pulse, or flash, thermography fires a short burst and films the cooling. Lock-in thermography warms the surface in a slow repeating wave and measures the delay of the response.\u003c/p>\u003ctable>\u003ccaption>Example: time and depth for a carbon laminate, taking a through-thickness diffusivity of 0.4 mm² per second. Figures are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Case\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Pulse, defect 2 mm deep\u003c/td>\u003ctd>2² ÷ 0.4\u003c/td>\u003ctd>Contrast develops at around 10 seconds\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pulse, defect 4 mm deep\u003c/td>\u003ctd>4² ÷ 0.4\u003c/td>\u003ctd>Around 40 seconds, with much weaker contrast\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lock-in at 0.1 Hz\u003c/td>\u003ctd>√(0.4 ÷ (π × 0.1))\u003c/td>\u003ctd>Thermal diffusion length 1.1 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lock-in at 0.01 Hz\u003c/td>\u003ctd>√(0.4 ÷ (π × 0.01))\u003c/td>\u003ctd>3.6 mm, but each cycle takes 100 seconds\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Choose pulse for shallow defects and speed. Choose lock-in for uneven heating, poor surface finish or deeper targets, because its phase image is less affected by paint and lamp position. Choose neither if the wrap is thick and the damage sits near the liner. In NASA’s trials, a slow heat soak of a large Kevlar vessel, holding the surface rise under 10 °C, showed deeper defects than flash did.\u003c/p>"
    },
    {
      "heading": "Reporting, and the decision that follows",
      "html": "\u003cp>The report should let another person repeat the test. Include vessel identity, method document, laser wavelength, stand-off, shear distance and direction, load type with start and end values, temperature, reference used and its smallest visible defect, raw and processed images, grid location and estimated size. The overwrap and liner checks that belong around it are set out in the guide to \u003ca href=\"/techniques/composite-overwrapped-pressure-vessel-copv-inspection\">COPV inspection\u003c/a>.\u003c/p>\u003cp>An indication is a reason to act, not a verdict. NASA stated that the size of its indications could not be tied to a specific loss of strength. If the governing document has a limit for the damage, compare against it. If it has none, hold the vessel and refer it to the manufacturer or the owner’s engineer.\u003c/p>\u003ch3>Limits to state every time\u003c/h3>\u003cul>\u003cli>Broken single fibres and stress rupture are not detected.\u003c/li>\u003cli>Damage near the liner of a thick wall may not move the surface.\u003c/li>\u003cli>Areas under straps, labels and steep dome curves were seen poorly or not at all.\u003c/li>\u003cli>A clean image applies to the load used, on the day it was used.\u003c/li>\u003c/ul>"
    }
  ],
  "faq": [
    {
      "q": "Does shearography need contact or couplant?",
      "a": "No. The camera and laser stand off from the surface. The vessel only needs a clean, fairly matt finish, a steady position and a way to apply a small load."
    },
    {
      "q": "Can shearography be done on an empty vessel?",
      "a": "Yes, with heat, vibration or a vacuum hood. Internal pressure usually gives a more even picture, but it brings pressure safety controls with it."
    },
    {
      "q": "How is shearography different from holography?",
      "a": "Holography maps displacement and is very sensitive to vibration. Shearography maps the slope of that displacement and compares the surface with itself, so ordinary workshop movement disturbs it less."
    },
    {
      "q": "Will paint hide the damage?",
      "a": "A sound, thin, matt paint normally helps. Flaking paint moves on its own and creates false indications, and thick filler can bridge a shallow defect. Note the coating in the report."
    },
    {
      "q": "Can the depth of a delamination be read from the fringes?",
      "a": "Not directly. Two defects of different size and depth can give similar fringes. Use ultrasound or thermography timing if depth affects the decision."
    },
    {
      "q": "How should inspectors be qualified?",
      "a": "Under the certification scheme the contract or authority names, with training and practice on wound vessels as well as flat panels. Ask to see results on a reference vessel with known damage."
    }
  ],
  "related": [
    "/techniques/composite-overwrapped-pressure-vessel-copv-inspection",
    "/techniques/sandwich-panel-honeycomb-core-defects-and-detection",
    "/methods"
  ],
  "references": [
    {
      "label": "ASTM E2581: shearography of polymer matrix composites, sandwich core and filament-wound pressure vessels",
      "url": "https://store.astm.org/e2581-14r23.html"
    },
    {
      "label": "NASA: nondestructive methods supporting COPV assessments (AIAA-2007-2324)",
      "url": "https://ntrs.nasa.gov/api/citations/20070010588/downloads/20070010588.pdf"
    },
    {
      "label": "NASA White Sands: page on the ASTM E2581 shearography practice",
      "url": "https://www.nasa.gov/centers-and-facilities/white-sands/standard-practice-for-shearography-of-polymer-matrix-composites-sandwich-core-materials-and-filament-wound-pressure-vessels-in-aerospace-applications-astm-e2581/"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://composite-testing-hub.vercel.app/techniques/shearography-on-composite-pressure-vessels" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://composite-testing-hub.vercel.app/techniques/shearography-on-composite-pressure-vessels", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
