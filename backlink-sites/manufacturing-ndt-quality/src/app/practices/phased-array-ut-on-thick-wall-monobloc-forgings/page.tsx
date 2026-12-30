// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "manufacturing-ndt-quality",
  "path": "/practices/phased-array-ut-on-thick-wall-monobloc-forgings",
  "title": "Phased Array UT on Thick-Wall Monobloc Forgings",
  "description": "Plan phased array ultrasonic testing of thick monobloc forgings: stage, aperture, focus limits, sensitivity, scan coverage, sizing and what to record.",
  "h1": "Phased Array Ultrasonic Testing of Thick-Wall Monobloc Forgings",
  "summary": "Phased array testing suits thick monobloc forgings when the array is large enough for the depth, the frequency suits the grain size, and the forging is tested after heat treatment while its shape is still simple. Focusing helps only inside the near field. Beyond it, array size and sensitivity matter more. The order still needs an acceptance limit agreed before melting starts.",
  "offer": "inspection",
  "handoff": "Call in an outside examiner when the forge has no array or procedure suited to the section, when buyer and maker disagree on an indication, or when a receiving test is wanted before machining begins.",
  "sections": [
    {
      "heading": "What a buyer should settle before the ingot is poured",
      "html": "\u003cp>This guide is for the purchaser's quality engineer responsible for a large one-piece forging, such as a rotor, press column, heavy shaft or thick shell. Monobloc means the part is forged from one ingot, with no welded or shrunk-on sections. A flaw deep inside cannot be exchanged for a new piece. It is found, understood and accepted, or the forging is lost.\u003c/p>\u003cp>Agree on five points in the order: test stage, scan directions, reference reflector, recording level and acceptance limit. Ultrasonic testing documents often define how to scan and report but leave the last point to the parties. ASTM A388 is widely used for steel forgings. The 2016a edition covers straight and angle beam contact testing. It has no phased array instructions, so a phased array procedure needs its own approval even when A388 is quoted. The publisher now lists a 2026 edition. The figures quoted here come from the 2016a text. The surface finish, test stage, frequency and shift check also appear in the 2023 edition, but confirm every value in the edition your contract names.\u003c/p>\u003ctable>\u003ccaption>Clauses that prevent disputes later\u003c/caption>\u003cthead>\u003ctr>\u003cth>Point in the order\u003c/th>\u003cth>Weak wording\u003c/th>\u003cth>Useful wording\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Stage\u003c/td>\u003ctd>UT after forging\u003c/td>\u003ctd>UT after final heat treatment for properties, before bores and grooves are cut\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Method\u003c/td>\u003ctd>PAUT per standard\u003c/td>\u003ctd>Named procedure and revision, approved with a demonstration\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sensitivity\u003c/td>\u003ctd>Suitable level\u003c/td>\u003ctd>Flat-bottom hole size or DGS curve at each depth zone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Recording\u003c/td>\u003ctd>Record defects\u003c/td>\u003ctd>Record every indication over the stated level, plus loss of back echo\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Acceptance\u003c/td>\u003ctd>Free of injurious flaws\u003c/td>\u003ctd>Limits by zone for size, spacing, cluster and any planar type\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Where flaws hide in a heavy forging",
      "html": "\u003cp>Start with the ingot. The centre freezes last, so shrinkage, segregation and inclusions collect there and towards the top. Forging closes the cavities if temperature, pressure and reduction reach the core. If they do not, the centre keeps loose, unwelded porosity.\u003c/p>\u003ctable>\u003ccaption>Flaw types, location and expected echo\u003c/caption>\u003cthead>\u003ctr>\u003cth>Flaw\u003c/th>\u003cth>Usual place\u003c/th>\u003cth>Echo behaviour\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Unclosed centre porosity\u003c/td>\u003ctd>Axis, heaviest section\u003c/td>\u003ctd>Many small echoes, falling back echo\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Forging burst\u003c/td>\u003ctd>Centre, after working too cold or too fast\u003c/td>\u003ctd>Strong, irregular, may lie across the axis\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hydrogen flakes\u003c/td>\u003ctd>Inner zone of susceptible steels\u003c/td>\u003ctd>Clusters of sharp planar echoes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Slag or refractory inclusion\u003c/td>\u003ctd>Along metal flow\u003c/td>\u003ctd>Good from the side, weaker from the end\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Segregation band with cracks\u003c/td>\u003ctd>Off-centre streaks\u003c/td>\u003ctd>Grouped echoes along the length\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lap or fold\u003c/td>\u003ctd>Near the surface\u003c/td>\u003ctd>Easily lost in the front echo; magnetic particle testing finds it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Quench crack\u003c/td>\u003ctd>Surface, fillets and bores\u003c/td>\u003ctd>Angle beam or surface method needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coarse grain\u003c/td>\u003ctd>Thick, lightly worked areas\u003c/td>\u003ctd>High noise and weak back echo without a flaw\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Hydrogen flakes deserve special care because they can appear some time after cooling. A test made on a warm forging, or directly after forging, may be too early. Follow the steelmaker's hydrogen control and hold time, and test after final heat treatment.\u003c/p>\u003cp>Flow lines give direction to inclusions. They are drawn out along the axis of a shaft, so radial beams strike them broadside. A burst across the axis can be edge-on to those same beams. That is why end-face or angled scans are added.\u003c/p>"
    },
    {
      "heading": "Choose aperture first, then frequency",
      "html": "\u003cp>The active width of the array decides how well the beam stays together over distance. Near-field length is roughly N = D\u003csup>2\u003c/sup>f / 4c. D is active width, f frequency and c sound velocity. The table uses 5.92 mm per microsecond for longitudinal waves in steel. The formula is for a round probe, so treat the array values as estimates.\u003c/p>\u003ctable>\u003ccaption>Near-field length at 2 MHz in steel\u003c/caption>\u003cthead>\u003ctr>\u003cth>Active width\u003c/th>\u003cth>Near field\u003c/th>\u003cth>What it means\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>24 mm\u003c/td>\u003ctd>49 mm\u003c/td>\u003ctd>Beam spreads through nearly all of a thick forging\u003c/td>\u003c/tr>\u003ctr>\u003ctd>32 mm\u003c/td>\u003ctd>86 mm\u003c/td>\u003ctd>Useful for thinner shells and upper zones\u003c/td>\u003c/tr>\u003ctr>\u003ctd>64 mm\u003c/td>\u003ctd>346 mm\u003c/td>\u003ctd>Can focus through the upper part of a heavy section\u003c/td>\u003c/tr>\u003ctr>\u003ctd>100 mm\u003c/td>\u003ctd>845 mm\u003c/td>\u003ctd>Large contact area; needs a wide, true surface\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>\u003cstrong>No delay law focuses beyond the near field.\u003c/strong> A screen may let the operator type a focus depth of 1,000 mm for a 64 mm array. The physics will not follow. At that range the array still helps, because a larger source spreads less.\u003c/p>\u003cp>Eddyfi has published an example for giant rotors, using a 2 MHz matrix array with a 64 mm square active area. It gives a beam about 60 mm wide at 2,000 mm of steel, against 190 mm for a conventional 24 mm probe. Those are maker figures for one set-up. They show the direction of the gain, and the need to check beam width on your own block.\u003c/p>\u003cp>\u003cstrong>Frequency.\u003c/strong> Higher frequency gives shorter waves and better resolution. It also loses more energy in coarse grain. A388 in its 2016a edition names 2.25 MHz as the nominal straight-beam frequency and prefers 1 MHz for coarse austenitic material. Try two frequencies on the thickest section. Keep the one with better signal-to-noise at full depth, not the sharper picture near the surface.\u003c/p>"
    },
    {
      "heading": "Test while the forging still has simple faces",
      "html": "\u003cp>The best window falls after the heat treatment that sets the mechanical properties and before drilling holes, cutting keyways or machining final steps. A388 in the edition cited takes the same view and allows later stress relief. A cylinder with square ends gives clean paths. A finished rotor with wheel slots does not.\u003c/p>\u003cp>Surface finish matters more for a wide array than for a small probe. One raised machining ridge lifts part of the aperture and spoils the delay pattern. That A388 edition limits roughness to 250 microinches (6 micrometres) unless otherwise stated. Curvature is a separate limit. A flat array on a convex shaft touches along a line, with a couplant wedge on each side. Use a shaped shoe, a flexible array, water coupling or curved delay laws, then check the result on a curved reference piece.\u003c/p>\u003cp>\u003cstrong>Bored forgings need another correction.\u003c/strong> The back echo from a central bore is not the same as one from a flat far wall. The curved surface spreads the sound. If the examiner sets gain from the bore echo without a correction, the forging is tested at the wrong sensitivity. Ask to see the correction in the calculation sheet.\u003c/p>"
    },
    {
      "heading": "Set sensitivity by depth and check the arithmetic",
      "html": "\u003cp>Two methods are common. One uses flat-bottom holes, or FBHs, in reference blocks. The other uses a DGS diagram, which relates distance, gain and equivalent reflector size to the back echo. In DGS, the reported size is the disc that would give the same echo under ideal conditions. A rough or tilted flaw can be much larger than its equivalent size.\u003c/p>\u003cp>In the far field, the ratio between a disc of diameter d and a flat parallel back wall at the same depth s is about pi d\u003csup>2\u003c/sup> / 2 lambda s. Here lambda is the wavelength, 2.96 mm at 2 MHz. Material loss is ignored because both paths are equal.\u003c/p>\u003ctable>\u003ccaption>Example: echo from a disc compared with the back wall\u003c/caption>\u003cthead>\u003ctr>\u003cth>Disc diameter\u003c/th>\u003cth>Depth\u003c/th>\u003cth>Level below back echo\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>3.2 mm\u003c/td>\u003ctd>500 mm\u003c/td>\u003ctd>39 dB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3.2 mm\u003c/td>\u003ctd>1,000 mm\u003c/td>\u003ctd>45 dB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3.2 mm\u003c/td>\u003ctd>2,000 mm\u003c/td>\u003ctd>51 dB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1.6 mm\u003c/td>\u003ctd>1,000 mm\u003c/td>\u003ctd>57 dB\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The figures explain a frequent disappointment. A back echo at 80% of the screen looks healthy, yet a 1.6 mm disc at one metre would return about one seven-hundredth of its amplitude. Extra gain helps only if grain noise lies lower still. Measure noise at the critical depth and report the margin. Do not promise a small hole size across the whole section because it was visible at 200 mm.\u003c/p>\u003cp>Reference sizes in the supplementary table of A388-16a rise with thickness: 1/16 in. below 1.5 in., 1/8 in. from 1.5 to 6 in., and 1/4 in. above 6 in. A critical rotor may need a stricter level from its own specification.\u003c/p>\u003cp>Each focal law needs its own sensitivity check. Steered beams lose energy, so a flaw seen at 0 degrees and at 30 degrees will not appear equal until angle gain has been corrected.\u003c/p>"
    },
    {
      "heading": "Build a scan plan that reaches the axis from more than one side",
      "html": "\u003cp>For a solid shaft, scan radially around the full circumference. Every point is then seen from several sides. Add axial scans from each end where length and grain allow, and steered beams for bursts lying across the axis. For a thick ring or shell, scan from a cylindrical face and one end face, with circumferential angle beams in both directions.\u003c/p>\u003cp>\u003cstrong>Example: scan time.\u003c/strong> A body is 1,000 mm in diameter and 3,000 mm long. The proven beam covers 40 mm along the axis. With 15% overlap, the step is 34 mm.\u003c/p>\u003cul>\u003cli>Tracks: 3,000 / 34 = 88.2, so 89.\u003c/li>\u003cli>Circumference: 3,142 mm. At 150 mm per second, one turn takes about 21 seconds.\u003c/li>\u003cli>Scan time: 89 x 20.9 = 1,864 seconds, or about 31 minutes, without set-up, repeats or end scans.\u003c/li>\u003c/ul>\u003cp>\u003cstrong>Then check repetition rate.\u003c/strong> Sound needs 2 x 1,000 / 5.92 = 338 microseconds to cross the metre and return. Later echoes must fade before the next pulse, or they appear as ghost flaws. If trials show that 500 pulses per second is clean, and five beam angles share them, each angle fires 100 times per second. At 150 mm per second that is one pulse each 1.5 mm. More angles would need a slower scan.\u003c/p>\u003cp>Encode both axes. An unencoded picture of a rotor cannot be compared with a repeat scan or placed on the machining drawing. Mark zero on the forging in a place that machining will not remove.\u003c/p>"
    },
    {
      "heading": "Judge an indication without rushing to size it",
      "html": "\u003cp>Work through the data in the same order each time.\u003c/p>\u003col>\u003cli>Confirm coupling and the back echo. A lost back echo with no flaw signal can mean poor contact, coarse grain, a sloping flaw or a broad area of porosity.\u003c/li>\u003cli>Move the probe and change the pulse rate. A ghost echo shifts when the rate changes. A real reflector stays at the same depth.\u003c/li>\u003cli>View it from the opposite side and at other angles. A round inclusion looks similar from each side. A planar flaw changes strongly.\u003c/li>\u003cli>Compare its extent with beam width. If the drop-off length equals the beam width at that depth, the flaw is smaller than the beam and has no measured length.\u003c/li>\u003cli>Classify as single point, cluster, travelling, planar or continuous, as defined in the procedure.\u003c/li>\u003cli>Plot it on the finished-part drawing. An inclusion in machining stock and one below a fillet are different problems.\u003c/li>\u003c/ol>\u003cp>A 6 dB drop is suited to flaws wider than the beam. At depth, a beam may be 60 mm wide, so a 60 mm drop-off length can come from a tiny reflector. Report \"not larger than beam width, equivalent size from DGS\" instead of a false length.\u003c/p>\u003cp>The recording level is not the rejection level. A388-16a asks for indications from 10% of the nominal back reflection in the back-reflection method, or from 100% of the reference in the block and DGS methods. It also asks for a loss of back echo greater than 50% to be recorded. The specification or the design engineer decides what is acceptable. If the case goes to concession, send position, equivalent size, type, nearby indications and stress direction. Fracture analysis belongs to the owner's engineer.\u003c/p>"
    },
    {
      "heading": "Records and the limits that should be stated",
      "html": "\u003cp>A useful report contains forging and heat number, ingot end orientation, heat-treatment state, sketch with dimensions at test, finish, probe and array details, focal-law file, velocity, wedge, reference blocks, transfer correction, coverage map, noise at each depth zone, calibration times, indication list and encoded raw data. A388-16a calls for sensitivity checks at least each eight-hour shift. If a check fails, repeat the work back to the last good one.\u003c/p>\u003cp>State the blind areas. They normally include the first millimetres below the entry face, corners near the ends, areas under steps, and any zone where noise reaches the recording level. Surface-breaking laps and cracks still need magnetic particle testing on ferritic steel or penetrant on nonmagnetic alloys. See the \u003ca href=\"/practices/magnetic-particle-on-castings-fluorescent-vs-dry\">particle technique comparison\u003c/a> for choosing between dry and fluorescent methods.\u003c/p>\u003cp>A phased array image is easier to explain than a single trace. It does not make an unsuitable frequency, a poor surface or a missing scan direction acceptable. For rotors, look also at the product-specific standards, such as ASTM A418 for turbine and generator rotor forgings.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does ASTM A388 cover phased array testing?",
      "a": "The 2016a edition describes contact straight and angle beam testing and has no phased array instructions. Later editions exist, including one from 2026, so check the contract edition. A phased array procedure should be approved separately with a demonstration on suitable reflectors."
    },
    {
      "q": "Can a phased array focus at any depth in a forging?",
      "a": "No. Focusing works only inside the near field of the active aperture. For a 64 mm aperture at 2 MHz in steel that is roughly 350 mm. Deeper than that, a larger aperture limits beam spread but cannot focus."
    },
    {
      "q": "When should a monobloc forging be ultrasonically tested?",
      "a": "After heat treatment for mechanical properties and before holes, slots and final steps restrict access. Many buyers add a test after rough machining. A surface test after final machining is still needed for laps and cracks."
    },
    {
      "q": "What does an equivalent flat-bottom hole size mean?",
      "a": "It is the size of an ideal flat disc that would return the same echo at that depth. It is a way of comparing amplitude. A tilted, rough or irregular flaw may be much larger than the equivalent value."
    },
    {
      "q": "Why has the back echo dropped when no flaw is visible?",
      "a": "Check coupling and geometry first. Then consider coarse grain, distributed porosity or a flaw angled so that it sends sound away. A loss that repeats must be reported and investigated from another direction."
    },
    {
      "q": "Which ultrasonic frequency suits a thick steel forging?",
      "a": "Around 2 MHz is a usual start for fine-grained steel, with 1 MHz considered for coarse structures. The right choice is the one with enough signal above noise at the deepest zone of that forging."
    }
  ],
  "related": [
    "/practices/magnetic-particle-on-castings-fluorescent-vs-dry",
    "/practices/additive-manufactured-parts-ndt-cap-cct-vs-ut",
    "/guides/nonconformance-disposition-production-examination-evidence",
    "/standards"
  ],
  "references": [
    {
      "label": "ASTM A388/A388M-16a, ultrasonic examination of steel forgings (sample)",
      "url": "https://cdn.standards.iteh.ai/samples/95225/dc9a6847aa3d45eab63ef037daf9a8b7/ASTM-A388-A388M-16a.pdf"
    },
    {
      "label": "ASTM A388/A388M, 2026 edition",
      "url": "https://store.astm.org/a0388_a0388m-26.html"
    },
    {
      "label": "Eddyfi: inspection of giant rotors with a matrix array",
      "url": "https://blog.eddyfi.com/en/heavy-metal-rock-solid-inspection-of-giant-rotors"
    },
    {
      "label": "ASTM A418/A418M, ultrasonic examination of turbine and generator rotor forgings",
      "url": "https://webstore.ansi.org/standards/astm/astma418a418m152020"
    },
    {
      "label": "Evident: heavy forging inspection",
      "url": "https://ims.evidentscientific.com/en/automated-inspection/heavy-forging-inspection"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://manufacturing-ndt-quality.vercel.app/practices/phased-array-ut-on-thick-wall-monobloc-forgings" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://manufacturing-ndt-quality.vercel.app/practices/phased-array-ut-on-thick-wall-monobloc-forgings", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
