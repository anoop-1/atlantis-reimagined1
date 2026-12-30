// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "advanced-ndt-techniques",
  "path": "/deepdives/full-matrix-capture-fmc-tfm-when-it-justifies-its-cost",
  "title": "FMC and TFM: When Full Matrix Capture Is Worth the Effort",
  "description": "Decide when full matrix capture and the total focusing method beat phased array: near-field range, wave modes, file size, scan speed, checks and a trial plan.",
  "h1": "Full matrix capture and TFM: when the extra effort pays back",
  "summary": "Full matrix capture (FMC) with the total focusing method (TFM) pays back when small or oddly angled flaws lie within the near field of the array and the image will change a decision. It pays back poorly on long, simple welds already covered by an accepted phased array procedure. The burden is slower scanning, large files and more ways to choose the wrong image.",
  "offer": "reporting",
  "handoff": "Get outside review when a specification names TFM without stating wave paths, grid or acceptance basis, or when two analysts read the same image differently. Supply the set-up file, the raw matrix where kept, and the reference block scan.",
  "sections": [
    {
      "heading": "A decision table before the theory",
      "html": "\u003cp>The reader in mind is a Level III who must say yes or no to TFM on a specific component. Start with what would change if the picture were sharper. If acceptance rests on amplitude and length from a qualified phased array ultrasonic testing (PAUT) procedure, a prettier picture changes nothing.\u003c/p>\u003ctable>\u003ccaption>Does the job justify it?\u003c/caption>\u003cthead>\u003ctr>\u003cth>Situation\u003c/th>\u003cth>Verdict\u003c/th>\u003cth>Reason\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Sizing a known small crack at a weld root\u003c/td>\u003ctd>Good case\u003c/td>\u003ctd>Focusing at every point sharpens tip signals within range\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Clustered damage such as early hydrogen attack or step-wise cracking\u003c/td>\u003ctd>Good case, on trial samples\u003c/td>\u003ctd>Shape and grouping carry the diagnosis\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Partial-penetration or complex joint with awkward faces\u003c/td>\u003ctd>Good case\u003c/td>\u003ctd>Several wave paths can be imaged from one capture\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Long pipeline girth welds at production pace\u003c/td>\u003ctd>Usually no\u003c/td>\u003ctd>Zoned or sectorial scanning is faster and already qualified\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thick wall beyond the array's near field\u003c/td>\u003ctd>Usually no\u003c/td>\u003ctd>No array can focus well beyond that distance\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coarse austenitic weld\u003c/td>\u003ctd>Trial first\u003c/td>\u003ctd>Focusing helps, yet grain scatter and bent paths remain\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plain corrosion mapping\u003c/td>\u003ctd>Seldom\u003c/td>\u003ctd>A linear scan gives thickness with much lighter files\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "What is captured, and what is only calculated",
      "html": "\u003cp>FMC is a way of collecting data. Each element fires alone while all elements listen. With N elements the result is N × N waveforms. TFM is arithmetic done afterwards or in real time: for each pixel, software works out the travel time from every transmitter to the pixel and back to every receiver, then adds the matching samples.\u003c/p>\u003cp>The separation matters. The capture does not depend on the picture you ask for later. If raw data is kept, a different wave path or grid can be tried without returning to site. If only the image is saved, that freedom has gone.\u003c/p>\u003cp>Instrument makers also offer relatives of the full capture. Plane wave imaging fires all the elements together at a few angles, which puts more energy into the part and shortens the cycle. Phase-based imaging ignores amplitude and adds signs or phases, which suits diffraction from crack tips. Both answer different weaknesses, so name the exact one in the procedure in place of the word TFM alone.\u003c/p>"
    },
    {
      "heading": "The data arithmetic that sets scan speed",
      "html": "\u003cp>\u003cstrong>Example (illustrative).\u003c/strong> A 64-element probe gives 64 × 64 = 4,096 waveforms per position. A 34 microsecond window sampled at 50 MHz holds 1,700 samples. At two bytes each, one position is 4,096 × 1,700 × 2 = 13.9 MB.\u003c/p>\u003ctable>\u003ccaption>Example: storage for a 1,000 mm weld at 1 mm spacing\u003c/caption>\u003cthead>\u003ctr>\u003cth>What is saved\u003c/th>\u003cth>Per position\u003c/th>\u003cth>For 1,001 positions\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Full matrix\u003c/td>\u003ctd>13.9 MB\u003c/td>\u003ctd>13.9 GB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Half matrix (2,080 waveforms)\u003c/td>\u003ctd>7.07 MB\u003c/td>\u003ctd>7.08 GB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>One 200 × 200 pixel image, two bytes per pixel\u003c/td>\u003ctd>80 kB\u003c/td>\u003ctd>80 MB\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The half matrix relies on reciprocity: sound going from element 5 to element 40 follows the same route as from 40 to 5. It is a fair saving when the electronics behave alike in both directions.\u003c/p>\u003cp>Now check speed. Sixty-four firings spaced 100 microseconds apart take 6.4 milliseconds, so physics alone would allow 156 positions a second. Moving 13.9 MB each time through a link that carries 400 MB/s allows only about 28. At 1 mm spacing that is 28 mm/s. Real-time imaging without raw storage moves the limit to the processor instead.\u003c/p>\u003cp>Agree beforehand which you need. Many projects save images for the whole weld and raw matrices only at indications and on the calibration block.\u003c/p>"
    },
    {
      "heading": "Near field: the boundary no software can cross",
      "html": "\u003cp>Focusing works only within the near field of the aperture. For a rough estimate take aperture squared divided by four times the wavelength.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> Sixty-four elements at 0.6 mm pitch make a 38.4 mm aperture. For 5 MHz compression waves in steel the wavelength is 5.9 ÷ 5 = 1.18 mm. The near-field estimate is 38.4² ÷ (4 × 1.18) = 312 mm. With only 16 active elements the aperture is 9.6 mm and the same sum gives 19.5 mm.\u003c/p>\u003cp>Two lessons follow. A large array on a direct contact path has plenty of reach. A small array on a wedge has little, and the wedge path uses some of it. Beyond the limit, TFM still paints an image, but resolution drops steadily and flaws stretch sideways.\u003c/p>\u003cp>Element width also matters. A narrow element spreads sound over a wide range of angles; a wide one does not illuminate pixels far to the side. Each single element carries much less energy than a full phased array firing, so deep or attenuating material may simply run out of signal.\u003c/p>"
    },
    {
      "heading": "Choose the wave path from the flaw, not from the menu",
      "html": "\u003cp>Every pixel is drawn on the assumption that sound took a stated route. Direct paths reach the flaw and return. Skip paths bounce from the backwall first. Mode-converted paths change between shear (T) and compression (L). Pick the wrong route and a real flaw can appear in the wrong place, faintly, or not at all.\u003c/p>\u003ctable>\u003ccaption>Common choices for weld flaws\u003c/caption>\u003cthead>\u003ctr>\u003cth>Flaw\u003c/th>\u003cth>Path to try first\u003c/th>\u003cth>Reason\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lack of fusion on a steep bevel\u003c/td>\u003ctd>Self-tandem, for example TT-T\u003c/td>\u003ctd>Sound bounces off the backwall, then the flaw face, then returns\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vertical root crack open to the inner surface\u003c/td>\u003ctd>TT with corner reflection, plus a tip-focused image\u003c/td>\u003ctd>Corner gives detection; tip gives height\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Porosity or slag\u003c/td>\u003ctd>Direct T-T or L-L\u003c/td>\u003ctd>Rounded reflectors return sound in most directions\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Mid-wall lamination\u003c/td>\u003ctd>Direct L-L at normal incidence\u003c/td>\u003ctd>Flat face looks straight at the probe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack tilted away from vertical\u003c/td>\u003ctd>At least two paths compared\u003c/td>\u003ctd>A small tilt can shift the best response from one path to another\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Limit the list of paths in the procedure. Each extra image takes time to compute and time to interpret, and a reviewer facing six pictures of one position tends to trust the brightest. Two well-chosen paths, each tied to a named flaw, make a clearer procedure than every view the software can offer.\u003c/p>\u003cp>Skip paths need the true wall thickness. If the software is told 20.0 mm and the plate is 19.0 mm, reflected paths are drawn wrongly by up to twice that error in travel distance. Measure thickness at the scan line and enter it. A weld with mismatch or a counterbore breaks the flat-backwall assumption entirely.\u003c/p>"
    },
    {
      "heading": "Grid, amplitude and calibration checks",
      "html": "\u003cp>The grid is the spacing of the pixels. Too coarse, and the brightest point of an echo falls between pixels, so measured amplitude depends on luck. Too fine, and the frame rate collapses with no gain in detail.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> Shear waves at 5 MHz in steel have a wavelength of 3.24 ÷ 5 = 0.65 mm. A pixel at one fifth of that is 0.13 mm. A 40 mm × 40 mm region then needs about 308 × 308 = 94,900 pixels. Each pixel sums 4,096 delayed values, or some 389 million additions for each frame.\u003c/p>\u003cp>Codes that accept the method set a limit on how much amplitude may vary with grid position, together with rules for demonstrating it. Read that figure in the edition your contract cites. Then test it: shift the grid in small steps over one side-drilled hole and record the spread in peak amplitude.\u003c/p>\u003cul>\u003cli>Check each element for sensitivity. A dead element is easily hidden in a TFM image because the remaining ones fill in.\u003c/li>\u003cli>Measure wedge angle, height and first-element position from the block instead of trusting the engraved values.\u003c/li>\u003cli>Confirm sensitivity over the whole region of interest with holes at several depths and side positions, since brightness is not even across the frame.\u003c/li>\u003cli>Record velocity for both wave types if any path converts mode.\u003c/li>\u003cli>Repeat the block image after the scan with the same settings file.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Standards, qualification and people",
      "html": "\u003cp>ISO 23865 covers general use of FMC/TFM and related technologies in ultrasonic testing. Separate documents deal with weld testing, and ASME Section V has its own rules for full matrix techniques. The construction code, not Section V, decides whether the method can replace the examination it requires. Confirm that link before promising anything.\u003c/p>\u003cp>Acceptance criteria are the common gap. Limits written for workmanship and amplitude cannot simply be applied to a TFM image with different gain and geometry. Limits based on flaw height and length suit it better, provided sizing error has been demonstrated.\u003c/p>\u003cp>A PAUT certificate does not prove skill with TFM. Interpreters need practice at spotting the wrong-path artefact, the mirrored echo and the wedge reflection. Add blind specimens to the training: flawed and clean, viewed by path. A good entry point is comparing two methods side by side, as in \u003ca href=\"/deepdives/automated-ut-scanner-deployment-2026\">phased array against TOFD\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Run a trial that can say no",
      "html": "\u003cp>Compare against the technique you would use otherwise, not against nothing. Use the same specimen, access and time allowance.\u003c/p>\u003col>\u003cli>Choose three to six flaws of the type that matters, with true size known from manufacture or later sectioning, plus one clean length.\u003c/li>\u003cli>Scan with the current PAUT set-up and with the proposed TFM set-up. Fix both before seeing the results.\u003c/li>\u003cli>Ask two interpreters to size every indication separately.\u003c/li>\u003cli>Compare missed flaws, false calls, height error, set-up time and scanning time.\u003c/li>\u003cli>Write down the decision each image would lead to. Count only the cases where that decision changed.\u003c/li>\u003c/ol>\u003ctable>\u003ccaption>Example trial score (invented figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Measure\u003c/th>\u003cth>PAUT\u003c/th>\u003cth>TFM\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Flaws found out of 5\u003c/td>\u003ctd>5\u003c/td>\u003ctd>5\u003c/td>\u003c/tr>\u003ctr>\u003ctd>False calls on clean length\u003c/td>\u003ctd>1\u003c/td>\u003ctd>0\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Average height error\u003c/td>\u003ctd>1.1 mm\u003c/td>\u003ctd>0.5 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scan time for 1 m\u003c/td>\u003ctd>2 minutes\u003c/td>\u003ctd>9 minutes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Decisions changed\u003c/td>\u003ctd>Reference\u003c/td>\u003ctd>2 of 5\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>On these numbers, the sensible plan is a fast PAUT scan along the weld, then TFM at the few places where flaw height decides the outcome. That hybrid is how the method often fits real work. It also keeps storage to a manageable amount; naming and retention are discussed in \u003ca href=\"/blog/paut-data-management-bottleneck\">managing phased array data\u003c/a>.\u003c/p>"
    },
    {
      "heading": "What the image will not tell you",
      "html": "\u003cp>A sharp picture can be confidently wrong. Artefacts arise where sound took a path other than the assumed one, and they can look as crisp as real flaws. View each candidate in a second path and check that its position holds.\u003c/p>\u003cp>Smooth, badly oriented planar flaws may still send sound away from every element. Tight closed cracks may pass sound straight through. Neither case is cured by adding pixels.\u003c/p>\u003cp>Report the probe, wedge, wave path, region, grid, velocities, thickness entered, reference block results and software version. Say whether raw data was kept. When an indication exceeds the criterion, or when height is uncertain, hand the measured size with its error band to the engineer responsible for the component.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is TFM better than phased array?",
      "a": "For small flaws inside the near field it often gives a clearer image and better height sizing. For long simple welds, PAUT is faster and has wider acceptance. Many jobs use both."
    },
    {
      "q": "What is the difference between FMC and TFM?",
      "a": "FMC is the data collection, with each element firing in turn and all receiving. TFM is the calculation that turns those signals into an image focused at each pixel."
    },
    {
      "q": "Do I have to store the raw FMC data?",
      "a": "Follow the code and contract. Without raw data you cannot rebuild the image with another path or grid. A practical compromise is to store it at indications and calibrations."
    },
    {
      "q": "Does TFM work on austenitic welds?",
      "a": "It can help, but coarse grains bend and scatter sound, so a flaw may be displaced or lost. Lower frequency, compression waves and a matching welded mock-up are the starting points."
    },
    {
      "q": "How many elements do I need?",
      "a": "Enough aperture to keep the flaw depth well inside the near field, with a pitch small enough to avoid false images from grating effects. Calculate the aperture first, then choose the count."
    },
    {
      "q": "Can a dead element spoil the result?",
      "a": "One dead element out of 64 may barely show, which is the danger. Several together reduce sensitivity in one direction. Check them individually before and after the work."
    }
  ],
  "related": [
    "/phased-array",
    "/deepdives/automated-ut-scanner-deployment-2026",
    "/blog/paut-data-management-bottleneck"
  ],
  "references": [
    {
      "label": "ISO 23865:2021 Ultrasonic testing: general use of FMC/TFM and related technologies",
      "url": "https://www.iso.org/standard/78034.html"
    },
    {
      "label": "Evident: TFM amplitude fidelity estimation using an analytical model",
      "url": "https://ims.evidentscientific.com/en/learn/white-papers/total-focusing-method-amplitude-fidelity-estimation-using-an-analytical-model"
    },
    {
      "label": "Evident: 4 essentials for a code-compliant TFM strategy for weld inspection",
      "url": "https://ims.evidentscientific.com/en/insights/4-essentials-for-building-your-code-compliant-tfm-strategy-for-weld-inspection"
    },
    {
      "label": "Evident: 5 pitfalls to avoid when performing a TFM inspection",
      "url": "https://ims.evidentscientific.com/en/insights/5-pitfalls-avoid-tfm-inspection"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://advanced-ndt-techniques.vercel.app/deepdives/full-matrix-capture-fmc-tfm-when-it-justifies-its-cost" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://advanced-ndt-techniques.vercel.app/deepdives/full-matrix-capture-fmc-tfm-when-it-justifies-its-cost", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
