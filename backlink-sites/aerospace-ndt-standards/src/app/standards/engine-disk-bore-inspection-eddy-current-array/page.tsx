// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "aerospace-ndt-standards",
  "path": "/standards/engine-disk-bore-inspection-eddy-current-array",
  "title": "Engine Disk Bore Inspection With Eddy Current Array",
  "description": "How eddy current array is set up for an engine disk bore: skin depth, coverage, channel balance, edge blind zones, findings and what to record.",
  "h1": "Engine disk bore inspection with eddy current array",
  "summary": "Eddy current array finds small surface and near-surface cracks in an engine disk bore by sweeping a row of coils around it and recording a map. It works when the fixture keeps lift-off steady, every channel is balanced on the same notch, passes overlap and the bore edges get their own probe. Buried flaws still need ultrasonic testing.",
  "offer": "consulting",
  "handoff": "If a manual task calls for array inspection and the shop procedure is still a draft, an independent Level III review can check coverage, channel balance and the record format before the first part is scanned.",
  "related": [
    "/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control",
    "/standards/nadcap-audit-readiness-aerospace-ndt-shop",
    "/blog/aerospace-digital-twin-for-fleet-integrity"
  ],
  "references": [
    {
      "label": "FAA Advisory Circular 33.70-2, damage tolerance of hole features in rotor life-limited parts",
      "url": "https://www.faa.gov/sites/faa.gov/files/2022-11/AC33.70-2.pdf"
    },
    {
      "label": "NTSB safety recommendation letter A-00-121 to -124, turbine disk inspection",
      "url": "https://www.ntsb.gov/safety/safety-recs/recletters/A00_121_124.pdf"
    },
    {
      "label": "NTSB investigation DCA96MA068, engine fan hub fracture",
      "url": "https://www.ntsb.gov/investigations/pages/dca96ma068.aspx"
    },
    {
      "label": "Aviation Pros, eddy current technology in engine inspection",
      "url": "https://www.aviationpros.com/home/article/10377232/eddy-current-technology"
    }
  ],
  "sections": [
    {
      "heading": "What the array does in a disk bore, and what it leaves to other methods",
      "html": "\u003cp>Eddy current array is used in a disk bore for one reason: to find small cracks that are open to, or just under, the bore surface. A row of coils sweeps the bore together. Each coil responds to a local change in conductivity, geometry or spacing, and the instrument draws the result as a flat map of the bore called a C-scan.\u003c/p>\u003cp>This article is for one reader: the engineer at an engine overhaul shop who has been handed a manual revision that calls for array inspection of a high-pressure disk, and who has to turn it into a work card, a fixture and a record. The questions that decide whether that job goes well are practical ones. Does every part of the bore pass under a coil? Do all coils respond alike? What happens at the edges, where the signal is worst and the stress is high?\u003c/p>\u003cp>An array does not replace ultrasonic testing (UT) for buried flaws, and it does not replace fluorescent penetrant inspection (FPI) for the rest of the disk. It covers a surface with a known, recorded scan. That is its real advantage over a hand-held pencil probe.\u003c/p>"
    },
    {
      "heading": "Why the bore is a different problem from the bolt holes",
      "html": "\u003cp>A disk is a thick ring that carries the pull of its own mass and its blades. Hoop stress rises toward the centre, so the bore is thick, heavily loaded and expected to survive the full life of the part. It also stays cooler than the rim in service, so damage there is usually fatigue rather than creep.\u003c/p>\u003cp>Drilled bolt holes have a separate history. They are small, deep for their diameter, and cut with tools that can overheat or drag the metal. A bore is large and turned. FAA Advisory Circular 33.70-2, which deals with circular holes in life-limited rotor parts, leaves the bore out of its scope because bore anomalies do not look like the anomalies found in drilled holes. That matters when someone quotes a hole detection figure for a bore job. The figure was not made for it.\u003c/p>\u003cul>\u003cli>\u003cstrong>Low-cycle fatigue cracks\u003c/strong> tend to grow in the radial-axial plane, because hoop stress opens them. On the bore surface they appear as lines running along the bore, parallel to the engine axis.\u003c/li>\u003cli>\u003cstrong>Machining and handling damage\u003c/strong> such as scores, tool dwell marks and nicks can start a crack earlier than the life analysis assumed.\u003c/li>\u003cli>\u003cstrong>Melt and forging anomalies\u003c/strong> are mostly buried. If one breaks into the bore it may show as a conductivity change without a sharp crack signal.\u003c/li>\u003cli>\u003cstrong>Corrosion pits\u003c/strong> are a concern on steel parts and at contact faces where moisture sits.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Eddy current, penetrant and ultrasonic compared for this one surface",
      "html": "\u003cp>The three methods are often listed as if they were interchangeable. For a bore they answer different questions, and a manual may call for more than one.\u003c/p>\u003ctable>\u003ccaption>What each method contributes at a disk bore\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Eddy current array\u003c/th>\u003cth>Fluorescent penetrant\u003c/th>\u003cth>Ultrasonic\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Tight surface crack, clean metal\u003c/td>\u003ctd>Strong, if its direction suits the coil\u003c/td>\u003ctd>Good only if the crack is open and dry inside\u003c/td>\u003ctd>Possible, but surface noise limits it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack closed by smeared metal\u003c/td>\u003ctd>Often still visible to the field\u003c/td>\u003ctd>Commonly missed, because nothing can enter\u003c/td>\u003ctd>Depends on angle and depth\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack filled with oxide or soil\u003c/td>\u003ctd>Usually little affected\u003c/td>\u003ctd>Badly affected\u003c/td>\u003ctd>Little affected\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Buried anomaly\u003c/td>\u003ctd>Only within the shallow skin depth\u003c/td>\u003ctd>No\u003c/td>\u003ctd>The main tool\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coverage evidence\u003c/td>\u003ctd>Encoded map of every pass\u003c/td>\u003ctd>Inspector statement\u003c/td>\u003ctd>Encoded scan where automated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Whole disk in one step\u003c/td>\u003ctd>No, one feature at a time\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>Partly\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The weakness of penetrant on rotating parts is documented. In its investigation of a fan hub separation, the US National Transportation Safety Board (NTSB) found that FPI had failed to detect a fatigue crack of detectable size. It also raised drying, developer coverage on hole walls and the lack of a second, independent inspection.\u003c/p>\u003cp>A later NTSB safety letter dealt with a high-pressure turbine disk that burst during a ground run. The fatigue began at the corner between a blade slot bottom and the aft face. The Board noted that blending can smear metal over a crack and hide it from penetrant, and asked for eddy current inspection of the slot bottoms. The lesson carries over to bores: if a surface has been blended, ask what the blending did before trusting a liquid method.\u003c/p>"
    },
    {
      "heading": "Choosing frequency from depth, not from habit",
      "html": "\u003cp>Eddy currents crowd toward the surface. The standard depth of penetration, usually written as the Greek letter delta, is the depth at which the current density has fallen to about 37 per cent of its surface value. For a non-magnetic alloy it can be estimated as 503 times the square root of resistivity divided by frequency, with resistivity in ohm-metres, frequency in hertz and the answer in metres.\u003c/p>\u003ctable>\u003ccaption>Example: estimated standard depth, using illustrative resistivity values\u003c/caption>\u003cthead>\u003ctr>\u003cth>Frequency\u003c/th>\u003cth>Titanium alloy, 1.70 × 10\u003csup>-6\u003c/sup> ohm-m\u003c/th>\u003cth>Nickel alloy, 1.25 × 10\u003csup>-6\u003c/sup> ohm-m\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>500 kHz\u003c/td>\u003ctd>0.93 mm\u003c/td>\u003ctd>0.80 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2 MHz\u003c/td>\u003ctd>0.46 mm\u003c/td>\u003ctd>0.40 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6 MHz\u003c/td>\u003ctd>0.27 mm\u003c/td>\u003ctd>0.23 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A higher frequency keeps the current shallow and gives a cleaner response to a small crack. It also reacts more to lift-off, which is the gap between coil and metal, and to surface finish. A lower frequency tolerates the gap better but spreads the field, so a small crack changes less of it.\u003c/p>\u003cp>Magnetic steels do not follow this simple formula, because permeability enters it and varies from place to place. In every case the frequency on the work card is the one in the approved instruction. The calculation is there to help the engineer understand it, and to spot a typing error, not to change it.\u003c/p>"
    },
    {
      "heading": "Building the scan: fixture, contact and coil direction",
      "html": "\u003cp>Most trouble in bore scanning is mechanical. The probe body has to match the bore radius, stay square to the surface and hold a steady gap through a full turn. A flexible array pressed on by a compliant pad copes with small changes in diameter. A rigid contoured shoe is more repeatable but fits one part number.\u003c/p>\u003cul>\u003cli>Mount the disk on a turntable, or centre the probe arm on the bore, and measure run-out before fitting the probe.\u003c/li>\u003cli>Fit an encoder that reads angle at the part, not at the motor. A slipping drive then shows as an error instead of a false map.\u003c/li>\u003cli>Protect the coils with a wear film and record when it was changed. A new film changes lift-off, so the reference must be scanned again.\u003c/li>\u003cli>Check coil topology against crack direction. A coil pair that responds well to axial cracks may be weak on circumferential ones.\u003c/li>\u003c/ul>\u003cp>Orientation deserves its own trial. Put axial, circumferential and slanted notches in the reference and look at all three. If one direction is weak, the manual may accept it because the expected fatigue crack runs the other way. That should be a stated choice, not something discovered later.\u003c/p>"
    },
    {
      "heading": "Worked example: passes, overlap and scan time",
      "html": "\u003cp>The figures below are illustrative. They show the arithmetic a work card should be able to support.\u003c/p>\u003ctable>\u003ccaption>Example: bore 120 mm in diameter and 80 mm wide\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Single coil\u003c/th>\u003cth>32-element array\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Distance around the bore\u003c/td>\u003ctd>120 × 3.1416 = 377 mm\u003c/td>\u003ctd>377 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Width covered in one turn\u003c/td>\u003ctd>1 mm, stepped every 0.5 mm\u003c/td>\u003ctd>32 mm, stepped every 28 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Turns needed\u003c/td>\u003ctd>80 ÷ 0.5 + 1 = 161\u003c/td>\u003ctd>(80 − 32) ÷ 28 = 1.7, so 2 more after the first = 3\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time per turn at 100 mm/s\u003c/td>\u003ctd>3.77 s\u003c/td>\u003ctd>3.77 s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scan time, no set-up\u003c/td>\u003ctd>161 × 3.77 = 607 s, about 10 min\u003c/td>\u003ctd>3 × 3.77 = 11 s\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The saving is real, but it is scan time only. Mounting, reference scans and review take far longer than eleven seconds. A trade article on engine work makes the same point from the shop side: a contoured array of 32 sensors covered a dovetail in one pass where a conventional probe needed about 40.\u003c/p>\u003cp>Two checks come out of the same numbers. The 4 mm overlap must be larger than the positioning error of the axial slide, or a gap can open between passes. And at 100 mm/s, a data point every 0.25 mm needs 400 samples each second on every channel. If the instrument is set lower than that, a short crack may be represented by one or two points.\u003c/p>"
    },
    {
      "heading": "Balancing the channels so that one weak coil cannot hide a crack",
      "html": "\u003cp>With a single coil there is one sensitivity to set. With an array there are dozens, plus the wiring and multiplexer behind them. Each channel must be brought to the same response on the same notch. The step is called normalisation, and it is the part of the procedure most worth witnessing.\u003c/p>\u003cp>Example: every channel should read 5.0 V on the reference notch, and the rejection level is half of that, 2.5 V. Channel 7 has drifted and reads 3.9 V, which is 78 per cent of target. A crack that would give 2.9 V on a healthy channel gives 2.9 × 0.78 = 2.26 V on channel 7. It falls below the line and passes.\u003c/p>\u003cp>So the procedure needs a tolerance for channel spread, a rule for a dead channel, and a repeat reference scan at the end of the job. If the closing scan is out of tolerance, everything since the last good one is scanned again.\u003c/p>\u003cp>For its own hole-feature data, AC 33.70-2 describes a calibration notch 0.030 in. long by 0.015 in. deep, with rejection set at the notch response or half of it. It also expects the user to show that the calibration level can be reached on the actual part. Take the principle to a bore, but take the numbers from the engine manual.\u003c/p>"
    },
    {
      "heading": "Edges, slots and blade tips: where a flat map misleads",
      "html": "\u003cp>At the end of the bore the field runs out of metal. The signal swings hard and can bury a corner crack, which is exactly where stress and handling damage meet. A bore array that scans the cylinder well may have no valid data in the last millimetre or two. The width of that blind strip should be measured on a notched corner reference and written on the card, with a second probe assigned to cover it.\u003c/p>\u003cul>\u003cli>\u003cstrong>Keyways, oil holes and flanges:\u003c/strong> treat each as its own zone with its own reference and gating.\u003c/li>\u003cli>\u003cstrong>Blade slots:\u003c/strong> a shaped probe follows the slot. Slot bottoms and the corners at each face need separate attention.\u003c/li>\u003cli>\u003cstrong>Blade tips:\u003c/strong> eddy current suits a coated or rubbed tip, where penetrant may be blocked by coating or smeared metal. Penetrant remains quicker for scanning a whole bare airfoil. Coating thickness changes lift-off, so the reference needs a similar coating.\u003c/li>\u003c/ul>\u003cp>The same thinking applies when an array indication sits next to a geometric edge. Compare it with the matching position on the other side of the part. Symmetry points to geometry. A one-sided signal needs a closer look.\u003c/p>"
    },
    {
      "heading": "From an indication to a disposition",
      "html": "\u003cp>An indication is a signal that needs a decision. The scan does not make it. The route is set by the manual, and a sensible order is as follows.\u003c/p>\u003col>\u003cli>Freeze the set-up. Repeat the scan over the area without changing gain or filters.\u003c/li>\u003cli>Clean the spot by the approved method, check for a scratch, metal pick-up or a lifted probe, then scan once more.\u003c/li>\u003cli>Confirm with a single high-frequency coil, and with penetrant or magnified visual inspection if the manual allows. A penetrant result that shows nothing does not cancel a repeatable eddy current signal.\u003c/li>\u003cli>Record position by angle from a fixed datum and distance from a named face, with length along the bore.\u003c/li>\u003cli>Quarantine the disk and pass the data to the holder of the design or to the engineer the manual names. Blending is not a way of finding out how deep it is.\u003c/li>\u003c/ol>\u003cp>Amplitude is not depth. A long shallow score and a short deep crack can give similar voltages. Treat any depth figure as an estimate unless the technique has been qualified for sizing on that alloy and geometry.\u003c/p>"
    },
    {
      "heading": "What the inspection record needs to show",
      "html": "\u003cp>Someone may open this record in ten years, after the disk has moved to another engine. It should let them repeat the scan and see that coverage was complete.\u003c/p>\u003cul>\u003cli>Part number, serial number, cycles since new and the manual task with its revision.\u003c/li>\u003cli>Instrument, probe and cable serial numbers, software version and set-up file name.\u003c/li>\u003cli>Reference standard serial number and the opening and closing scans, channel by channel.\u003c/li>\u003cli>Raw data for every pass, not only a picture, with angle datum, index and measured overlap.\u003c/li>\u003cli>Zones with no valid data and how each was covered.\u003c/li>\u003cli>Every indication, including those cleared, with the reason it was cleared.\u003c/li>\u003cli>Name and certification level of the operator and of the person who reviewed the data.\u003c/li>\u003c/ul>\u003cp>AC 33.70-2 adds a point for planners. If a rotor life analysis takes credit for eddy current inspection, the Airworthiness Limitations section has to call that inspection out. The work card should therefore show whether the task is a mandatory limitation or a shop choice, since only one of those may be varied. For how such data can follow a serial number through its life, see \u003ca href=\"/blog/aerospace-digital-twin-for-fleet-integrity\">the article on fleet integrity records\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Limits to state before anyone relies on the result",
      "html": "\u003cp>A clean map means that no crack large enough to cross the threshold, in a direction the coils can see, was present in the scanned zone on that day. It says nothing about buried flaws below the skin depth. It does not cover the blind strip at the edges. It may not reveal distorted or overheated metal that has not yet cracked. The FAA circular describes etch inspection as the foremost means of finding that kind of anomaly in holes.\u003c/p>\u003cp>Probability of detection, or POD, is a property of the whole system: part, probe, fixture, threshold and people. A curve made on flat plates or bolt holes should not be quoted for a bore without a written argument for why it transfers. Wider method choices are set out on the \u003ca href=\"/methods\">methods page\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can eddy current array replace FPI on an engine disk?",
      "a": "Not by itself. An array covers one feature at a time, while penetrant looks at the whole exposed surface. Many tasks use both, with eddy current on the highly stressed features. The engine manual decides which inspections are required."
    },
    {
      "q": "How small a crack can an array find in a disk bore?",
      "a": "There is no single answer. It depends on alloy, surface finish, coil size, lift-off and threshold. The figure has to come from a detection study on a matching geometry, or from the approved instruction. The length of the calibration notch is not the same thing as the detectable crack size."
    },
    {
      "q": "Why are the edges of the bore scanned separately?",
      "a": "The field is distorted when a coil passes the end of the metal, and the edge signal can cover a corner crack. A separate probe and a notched corner reference are normally needed for that strip."
    },
    {
      "q": "Does shot peening affect the result?",
      "a": "It can. Peening roughens the surface and changes the near-surface metal, which raises background noise. The reference standard should have a similar surface, and the noise level should be measured on the real part before the threshold is trusted."
    },
    {
      "q": "How often should the array be checked on the reference standard?",
      "a": "At the start and end of each job as a minimum, and after any change of probe, cable, wear film or set-up file. The approved procedure sets the interval. If the closing check fails, the parts scanned since the last good check are scanned again."
    },
    {
      "q": "Is a C-scan image enough for the file?",
      "a": "No. An image has fixed colours and filters, so a reviewer cannot change the phase or look at one channel. Keep the raw data and the set-up file with the image."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://aerospace-ndt-standards.vercel.app/standards/engine-disk-bore-inspection-eddy-current-array" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://aerospace-ndt-standards.vercel.app/standards/engine-disk-bore-inspection-eddy-current-array", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
