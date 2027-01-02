// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-equipment-reviews",
  "path": "/reviews/digital-rt-detectors-flat-panel-vs-line-scan",
  "title": "Flat Panel vs Line Scan Digital X-ray Detectors",
  "description": "Compare flat panel and line scan X-ray detectors for industrial inspection: geometry, scatter, speed, image quality, standards and buying checks.",
  "h1": "Digital radiography detectors: flat panel or line scan",
  "summary": "A flat panel records an area in one exposure and suits varied or static parts. A line scanner builds an image as the part or detector moves, which suits long, uniform or conveyed work and limits scatter. Decide from part geometry, throughput and required image quality, then prove it on your own samples.",
  "offer": "training",
  "handoff": "Radiography must be planned and carried out by a properly licensed radiography provider, and a radiography Level III should approve the technique and image quality requirements.",
  "sections": [
    {
      "heading": "Two ways to build an image",
      "html": "\u003cp>This guide explains the technology to a quality engineer or inspection manager comparing detectors. It is not an offer of radiography work. Radiation sources and X-ray machines are regulated, and only authorised organisations with trained people may use them.\u003c/p>\u003cp>A flat panel detector, called a digital detector array (DDA) in standards, is a two dimensional matrix of pixels. Many use a scintillator that turns X-rays into light above an array of photodiodes and thin-film transistors; others use CMOS sensors or direct conversion layers. A line scan detector, or linear diode array (LDA), is one narrow row or a few rows. Motion supplies the second dimension.\u003c/p>\u003ctable>\u003ccaption>Core differences\u003c/caption>\u003cthead>\u003ctr>\u003cth>Point\u003c/th>\u003cth>Flat panel\u003c/th>\u003cth>Line scan\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Image formed by\u003c/td>\u003ctd>One or several averaged exposures of an area\u003c/td>\u003ctd>Successive lines during movement\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Beam shape\u003c/td>\u003ctd>Cone covering the panel\u003c/td>\u003ctd>Thin fan through a slit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Needs motion control\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Yes, steady and synchronised\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scatter reaching sensor\u003c/td>\u003ctd>Higher, managed by shielding and filters\u003c/td>\u003ctd>Lower because the fan is tightly collimated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Natural fit\u003c/td>\u003ctd>Castings, assemblies, varied shots\u003c/td>\u003ctd>Pipe, plate, long welds, conveyed parts\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Geometry and sharpness, with numbers",
      "html": "\u003cp>Any radiographic image blurs according to the source spot size and the distances. Geometric unsharpness equals focal spot size multiplied by object-to-detector distance, divided by source-to-object distance.\u003c/p>\u003cp>Example, illustrative: a 3 mm focal spot, 600 mm from source to the flaw plane and 10 mm from there to the sensor, gives 3 times 10 divided by 600, or 0.05 mm. Move the part 100 mm off the detector and it rises to 0.5 mm. Panels with protective covers or a standoff on curved pipe add distance, so include it.\u003c/p>\u003cp>Magnification is source-to-detector distance over source-to-object distance. In the first case it is about 1.02, so a 200 micrometre pixel represents about 196 micrometres at the part. Raising magnification shrinks the effective pixel but grows the blur, and a small focal spot is what makes it worthwhile. In a line scanner the geometry is magnified only across the fan; along the travel direction, line timing and speed set the scale.\u003c/p>\u003cp>Write the three distances on the technique sheet together with the focal spot from the tube certificate. A reviewer can then recompute the blur without visiting the room, and a changed fixture shows up as a changed number instead of an unexplained soft image.\u003c/p>"
    },
    {
      "heading": "Speed, noise and data",
      "html": "\u003cp>A panel gains signal-to-noise ratio (SNR) by longer exposure or frame averaging. With random noise, SNR rises with the square root of the number of frames, so four frames roughly double it and sixteen quadruple it. A line scanner has one pass per line, so SNR depends on beam output, dwell time per line and any time delay integration built into the sensor.\u003c/p>\u003cp>Line scan speed follows from pixel size and line rate. Example: 0.4 mm lines read 250 times each second allow 0.4 times 250, or 100 mm per second. Running faster than that without changing the line rate stretches or skips the image. Halving the pixel pitch to 0.2 mm at the same rate halves the speed to 50 mm per second.\u003c/p>\u003ctable>\u003ccaption>Example file sizes at 16 bits per pixel (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Image\u003c/th>\u003cth>Pixels\u003c/th>\u003cth>Raw size\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Panel frame\u003c/td>\u003ctd>2048 by 2048\u003c/td>\u003ctd>about 8.4 MB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>One metre line scan, 0.2 mm lines, 1536 pixel row\u003c/td>\u003ctd>1536 by 5000\u003c/td>\u003ctd>about 15.4 MB\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Plan storage and retention before purchase. A busy station can create many gigabytes a week, and contract records may have to be kept for years in a readable format.\u003c/p>"
    },
    {
      "heading": "Image quality terms the specification will use",
      "html": "\u003cp>Three measurements carry most of the argument between buyer and supplier. Basic spatial resolution describes the smallest detail the system separates, usually checked with a duplex wire gauge. Normalised SNR scales the measured noise figure so that systems with different resolutions can be compared. Contrast sensitivity is shown with image quality indicators placed on the part.\u003c/p>\u003cp>Bad pixels are a normal feature of panels. ASTM E2597 covers manufacturing characterisation of digital detector arrays, and the user needs a bad pixel map, a correction method and a limit on clusters near areas of interest. Line arrays show a failed element as a streak along the whole image, which is easy to see and hard to ignore.\u003c/p>"
    },
    {
      "heading": "Standards to name in the enquiry",
      "html": "\u003ctable>\u003ccaption>Documents commonly cited\u003c/caption>\u003cthead>\u003ctr>\u003cth>Document\u003c/th>\u003cth>What it covers\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>ASTM E2698\u003c/td>\u003ctd>Practice for radiographic examination using digital detector arrays; assumes an X-ray source, and some requirements may not apply above 450 kV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ASTM E2736\u003c/td>\u003ctd>Guide for digital detector array radiography\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ASTM E2737\u003c/td>\u003ctd>Performance evaluation and long-term stability of detector array systems\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ASTM E2597\u003c/td>\u003ctd>Manufacturing characterisation of detector arrays\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ISO 17636-2\u003c/td>\u003ctd>Radiographic testing of welds with digital detectors\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The construction code decides which of these applies and whether digital radiography is permitted for the joint at all. Check the current edition and any customer addendum. Do not assume a line scan system qualifies under a document written for area arrays; ask the supplier to state the basis and have your Level III confirm it.\u003c/p>"
    },
    {
      "heading": "Site conditions and handling",
      "html": "\u003cp>Panels are solid but not indestructible. Drops, water, temperature swings and prolonged high energy exposure shorten their life. Calibration images (offset and gain) must be taken under conditions like those in use, and repeated when temperature or energy changes noticeably. Some detectors show a faint ghost of the previous image after a heavy exposure.\u003c/p>\u003cp>Line scanners bring mechanical issues instead: encoder accuracy, vibration, backlash and alignment of the fan with the sensor row. A slightly twisted slit shades one end of every image. On pipe, the track or roller bed becomes part of the inspection system and needs its own checks.\u003c/p>"
    },
    {
      "heading": "Worked selection and trial plan",
      "html": "\u003cp>Example A, illustrative: a foundry shoots many different valve bodies in a shielded room. Shapes change every few minutes and several angles are needed. A panel with a manipulator fits.\u003c/p>\u003cp>Example B: a mill checks long seam welds that travel past a fixed tube. Each part is the same and the length far exceeds any panel. A line scanner synchronised to the conveyor avoids stitching many static images.\u003c/p>\u003cp>Run a trial before choosing. Send the same sample set with known flaws to each supplier.\u003c/p>\u003col>\u003cli>Fix tube voltage, current, distances and time per part, and record them.\u003c/li>\u003cli>Place the image quality indicators required by the code.\u003c/li>\u003cli>Measure resolution and normalised SNR from unprocessed data.\u003c/li>\u003cli>Have an interpreter review images without knowing the flaw locations.\u003c/li>\u003cli>Time the whole cycle, including handling and review.\u003c/li>\u003cli>Confirm the file can be opened without the vendor's workstation.\u003c/li>\u003c/ol>\u003cp>The \u003ca href=\"/guides/ndt-equipment-demo-checklist\">demonstration checklist\u003c/a> helps record the results, and surface cracks that radiography misses may be better found with \u003ca href=\"/reviews/magnetic-particle-yoke-vs-prod-vs-coil-real-world\">magnetic particle methods\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Bit depth, grey levels and what the screen hides",
      "html": "\u003cp>Detectors commonly deliver 14 or 16 bits of grey level, far more than a monitor or an eye can show at once. A 14 bit image holds 16,384 levels and a 16 bit image 65,536. The interpreter uses window and level controls to look through that range a slice at a time. Two things follow.\u003c/p>\u003cp>First, a thickness step in the part can be examined without a second exposure, provided neither the thin nor the thick region is saturated or starved. Second, a flaw can sit unseen simply because nobody adjusted the window over that region. Write the viewing steps into the procedure, including the monitor requirements the code sets and the ambient light in the reading room.\u003c/p>\u003cul>\u003cli>Keep the unprocessed original with every report image.\u003c/li>\u003cli>Record filters applied, and view the raw data before accepting a filtered appearance.\u003c/li>\u003cli>Agree the file format for handover; ASTM E2339 defines DICONDE, a standard for industrial inspection images and data based on the medical DICOM format, so ask suppliers to confirm support.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Calibration routine and drift",
      "html": "\u003cp>A digital detector is corrected before it produces a usable picture. An offset (dark) image removes the signal present with no radiation. A gain image, taken with even exposure and no part, evens out pixel to pixel response. The bad pixel map then replaces failed elements from neighbours.\u003c/p>\u003ctable>\u003ccaption>When to repeat corrections (planning guide, confirm with procedure and maker)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Trigger\u003c/th>\u003cth>Why it matters\u003c/th>\u003cth>Record\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Start of shift\u003c/td>\u003ctd>Dark signal shifts with temperature\u003c/td>\u003ctd>Time and ambient temperature\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Change of tube voltage or filter\u003c/td>\u003ctd>Gain response depends on beam quality\u003c/td>\u003ctd>New technique identifier\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Detector moved or knocked\u003c/td>\u003ctd>Connections and alignment may change\u003c/td>\u003ctd>Repeat baseline check\u003c/td>\u003c/tr>\u003ctr>\u003ctd>New shading or ghosting seen\u003c/td>\u003ctd>Gain map no longer matches\u003c/td>\u003ctd>Images before and after\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A common mistake is a gain image taken with a holder or part left in the beam. That pattern is then subtracted from every later shot and can create or erase features. Look at the corrected blank image before starting work.\u003c/p>"
    },
    {
      "heading": "Total cost of use, without price lists",
      "html": "\u003cp>Detector choice drives more than the sensor itself, and the items below are easy to leave out of a comparison.\u003c/p>\u003ctable>\u003ccaption>Items to compare across suppliers\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Flat panel question\u003c/th>\u003cth>Line scan question\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Handling\u003c/td>\u003ctd>What is the drop rating and repair route?\u003c/td>\u003ctd>What alignment is needed after transport?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Mechanics\u003c/td>\u003ctd>Is a manipulator needed?\u003c/td>\u003ctd>Who supplies the conveyor or crawler and encoder?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Software\u003c/td>\u003ctd>Is measurement and SNR tooling included?\u003c/td>\u003ctd>How are line timing and speed linked?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Spares\u003c/td>\u003ctd>Lead time for a loaner panel\u003c/td>\u003ctd>Can sensor modules be swapped singly?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Training\u003c/td>\u003ctd>Hours for operators and interpreters\u003c/td>\u003ctd>Extra set-up skill for motion control\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ask each supplier which code-required measurements the software performs and which the user must do by hand. Then ask how a future software update is validated, because a changed filter can alter how an image reads.\u003c/p>"
    },
    {
      "heading": "Writing the requirement so suppliers can answer it",
      "html": "\u003cp>A vague request for a digital system brings back brochures. A requirement with numbers and samples brings back evidence. State the work, then the performance, then the conditions.\u003c/p>\u003ctable>\u003ccaption>Example requirement lines (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Topic\u003c/th>\u003cth>Wording\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Parts\u003c/td>\u003ctd>Carbon steel pipe butt welds, 100 to 300 mm diameter, walls up to 15 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Code\u003c/td>\u003ctd>Name the construction code, testing standard and editions\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Quality\u003c/td>\u003ctd>Indicator and resolution values the code requires at each thickness, shown on our samples\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Throughput\u003c/td>\u003ctd>Thirty joints a shift including set-up and review\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Environment\u003c/td>\u003ctd>Workshop floor, stated temperature range, dust and vibration\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Records\u003c/td>\u003ctd>Unprocessed files exportable without licence dongle\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ask each bidder to mark every line met, not met or met with conditions, and to attach the images that support it. Score the answers with the interpreter who will live with the system. Keep the rejected trial images too, since they explain the decision a year later.\u003c/p>"
    },
    {
      "heading": "Limits that no detector removes",
      "html": "\u003cp>Radiography shows differences in absorbed radiation along the beam. A tight crack or lack of fusion lying at an angle to the beam can be invisible on the finest sensor. Depth is not given by a single view. Software may filter, measure and flag features, yet acceptance remains the decision of a qualified interpreter working to the stated criteria. Record any processing applied so a reviewer can repeat it.\u003c/p>\u003cp>None of this means one technique replaces another. For planar flaws in thick butt welds, the inspection plan may call for ultrasonic examination alongside or instead of radiography, where the construction code and the owner permit it. Decide that from the expected damage or fabrication flaw and its likely orientation, then choose equipment. Buying the detector first and asking what it can find afterwards gets the order backwards.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a flat panel always sharper than a line scanner?",
      "a": "No. Sharpness depends on pixel pitch, scintillator, geometry and motion accuracy. Compare measured basic spatial resolution under your own set-up."
    },
    {
      "q": "Why does a line scanner handle thick or scattering parts well?",
      "a": "Its thin fan beam irradiates little material at once, so less scattered radiation reaches the sensor and lowers contrast."
    },
    {
      "q": "Can panels be used with isotope sources?",
      "a": "That depends on the detector, and ASTM E2698 assumes an X-ray source. Check the governing document and the detector maker's limits."
    },
    {
      "q": "Does digital detection remove radiation licensing duties?",
      "a": "No. The source is what is regulated, so the same licensing, training and controlled area requirements apply."
    },
    {
      "q": "How is a detector verified over time?",
      "a": "By repeating a defined set of measurements against the baseline, as described in performance and long-term stability practices such as ASTM E2737."
    }
  ],
  "related": [
    "/reviews/magnetic-particle-yoke-vs-prod-vs-coil-real-world",
    "/reviews/calibration-blocks-buying-guide-2026",
    "/guides/ndt-equipment-demo-checklist",
    "/reviews"
  ],
  "references": [
    {
      "label": "ASTM E2698-26: radiographic examination using digital detector arrays",
      "url": "https://store.astm.org/e2698-26.html"
    },
    {
      "label": "ASTM E2736: guide for digital detector array radiography",
      "url": "https://store.astm.org/e2736-17r22.html"
    },
    {
      "label": "ASTM E2597: manufacturing characterisation of digital detector arrays",
      "url": "https://store.astm.org/e2597_e2597m-22.html"
    }
  ],
  "modified": "2027-01-01"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-equipment-reviews.vercel.app/reviews/digital-rt-detectors-flat-panel-vs-line-scan" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-equipment-reviews.vercel.app/reviews/digital-rt-detectors-flat-panel-vs-line-scan", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
