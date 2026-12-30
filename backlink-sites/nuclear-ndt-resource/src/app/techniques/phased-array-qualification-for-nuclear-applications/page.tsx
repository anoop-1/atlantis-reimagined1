// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "nuclear-ndt-resource",
  "path": "/techniques/phased-array-qualification-for-nuclear-applications",
  "title": "Phased Array Qualification for Nuclear Weld Exams",
  "description": "What Section XI Appendix VIII qualification asks of a phased array procedure, how it differs from a practice block, and how to work out RMS sizing error.",
  "h1": "Phased array qualification for nuclear welds: performance demonstration, practice blocks and sizing error",
  "summary": "A phased array procedure is qualified for a Section XI weld exam by performance demonstration under Appendix VIII, using controlled specimens with real or realistic cracks whose details the candidate does not know. A block you design yourself is useful for setting up, practising and checking a scan plan. It does not qualify the procedure, the equipment or the examiner.",
  "offer": "training",
  "handoff": "Appendix VIII demonstrations run through the industry's own program, not through a consultant. General phased array theory and scan-plan practice are different: outside training can prepare an examiner before the formal demonstration and help an engineer read the data afterwards.",
  "sections": [
    {
      "heading": "A practice block is not a qualification",
      "html": "\u003cp>The question often arrives like this. A procedure author has a phased array unit, a list of welds and a budget for a test block. Which flaws should go into the block so that the procedure is qualified? For exams that Appendix VIII governs, no choice of flaws will do it. The rules require a demonstration on specimens held under control, with flaw positions unknown to the person being tested.\u003c/p>\u003ctable>\u003ccaption>Three kinds of specimen and what each can support\u003c/caption>\u003cthead>\u003ctr>\u003cth>Specimen\u003c/th>\u003cth>Who knows the flaws\u003c/th>\u003cth>Good for\u003c/th>\u003cth>Does not show\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Calibration block\u003c/td>\u003ctd>Everyone; machined holes or notches\u003c/td>\u003ctd>Setting range, beam angles and sensitivity\u003c/td>\u003ctd>That cracks will be found\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Practice or mock-up block\u003c/td>\u003ctd>The site or vendor\u003c/td>\u003ctd>Scan plan checks, access rehearsal, training, comparing probes\u003c/td>\u003ctd>Independent proof of detection or sizing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Performance demonstration set\u003c/td>\u003ctd>Only the administrator\u003c/td>\u003ctd>Qualification of procedure, equipment and personnel for that supplement\u003c/td>\u003ctd>Ability on components outside its range\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Machined notches explain much of the confusion. A notch has a flat face and a clean corner, so it returns a strong echo. A stress corrosion crack is tight, branched and rough. A technique that finds every notch may still miss the crack beside it. That gap is the reason performance demonstration exists.\u003c/p>"
    },
    {
      "heading": "Which rules apply to which weld",
      "html": "\u003cp>Appendix VIII is divided into supplements by component. The NRC document used for this article, a relief request with supporting industry data, refers to three that matter for piping:\u003c/p>\u003cul>\u003cli>\u003cstrong>Supplement 2\u003c/strong> for wrought austenitic piping welds.\u003c/li>\u003cli>\u003cstrong>Supplement 10\u003c/strong> for dissimilar metal welds.\u003c/li>\u003cli>\u003cstrong>Supplement 14\u003c/strong> for a coordinated demonstration of 10, 2 and 3 from the inside surface.\u003c/li>\u003c/ul>\u003cp>Qualification does not carry across by itself. A procedure demonstrated on stainless piping is not qualified for a nickel alloy nozzle weld. Nor does an outside-surface demonstration cover an exam from inside. Range matters too: diameter, thickness, access from one or both sides, crown condition and the presence of a weld overlay are all limits printed in the qualified procedure.\u003c/p>\u003cp>In the United States, 10 CFR 50.55a makes Section XI binding and adds conditions. One of them is easy to overlook when booking people. Personnel qualified under Appendix VIII must receive eight hours of hands-on training every year on specimens that contain cracks. Licensees using the 2001 Edition or later may apply the annual practice rules in Appendix VII, VII-4240, instead. The regulation also carries single-side access conditions for older code editions. For head nozzles the position is different again, and is covered in the \u003ca href=\"/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification\">head penetration article\u003c/a>.\u003c/p>\u003cp>Not every ultrasonic exam in a nuclear plant is an Appendix VIII exam. Thickness readings, construction welds and balance-of-plant work follow other code sections or the plant's own procedures. Decide this first, since it sets the kind of evidence you need.\u003c/p>"
    },
    {
      "heading": "What phased array adds, and what it leaves unchanged",
      "html": "\u003cp>A phased array probe is a row or grid of small elements fired with controlled delays. It can steer and focus the beam without moving the probe. For a weld with a wide crown or a nearby fitting, one probe position can sweep a range of angles and reach a volume that would need several fixed probes.\u003c/p>\u003col>\u003cli>It improves \u003cstrong>coverage\u003c/strong> where the probe cannot travel far.\u003c/li>\u003cli>It improves \u003cstrong>imaging\u003c/strong>, because the root, the counterbore and a crack appear in their real relation to each other.\u003c/li>\u003cli>It allows \u003cstrong>encoded records\u003c/strong> that another analyst can review without going back into the dose field.\u003c/li>\u003cli>It does not change \u003cstrong>metal\u003c/strong>. Coarse austenitic grains still scatter and bend the beam, whatever the display shows.\u003c/li>\u003cli>It does not remove the need to show \u003cstrong>detection\u003c/strong> by test.\u003c/li>\u003c/ol>\u003cp>A published study for the NRC gives a balanced picture. NUREG/CR-7204 compared phased array with radiography on carbon steel pipe welds. Ultrasound found all the planar flaws that radiography saw except two small lack-of-fusion flaws. It also found planar flaws that radiography had missed. On the other side, it missed 35 unintended volumetric flaws, most under 4 mm. The authors noted that grinding the crown flush improved scanning, and that telling planar from volumetric flaws depended on the analyst. The work was on carbon steel only, so do not carry it over to stainless or nickel alloy welds.\u003c/p>"
    },
    {
      "heading": "Write the essential variables first",
      "html": "\u003cp>A demonstrated procedure is a fixed recipe. Change an ingredient and the evidence may no longer apply. Before spending on specimens, write the list of variables you will hold constant. It becomes both the procedure and the checklist for the exam crew.\u003c/p>\u003ctable>\u003ccaption>Variables to freeze, and why each one matters\u003c/caption>\u003cthead>\u003ctr>\u003cth>Variable\u003c/th>\u003cth>What to state\u003c/th>\u003cth>Effect if it drifts\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Probe\u003c/td>\u003ctd>Model, frequency, element count, pitch, array layout\u003c/td>\u003ctd>Beam shape and grating lobes change\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wedge\u003c/td>\u003ctd>Angle, contour range, velocity, wear limit\u003c/td>\u003ctd>All calculated angles shift\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Focal law\u003c/td>\u003ctd>Active aperture, angle range and step, focal depth, wave mode\u003c/td>\u003ctd>Sensitivity and spot size change\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Instrument and software\u003c/td>\u003ctd>Model and version\u003c/td>\u003ctd>Different delay rounding or display processing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scan\u003c/td>\u003ctd>Pattern, index step, overlap, speed, encoder resolution\u003c/td>\u003ctd>Gaps between passes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Calibration\u003c/td>\u003ctd>Block, reflector, correction curve, check interval\u003c/td>\u003ctd>Amplitudes cannot be compared\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Analysis\u003c/td>\u003ctd>Views used, order of review, threshold, sizing method\u003c/td>\u003ctd>Two analysts reach different answers\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Treat a software update as a change. Vendors alter default palettes, gates and filters, and an analyst trained on one display can read another wrongly. Record the version on every data sheet and block updates during the outage.\u003c/p>"
    },
    {
      "heading": "Check that the aperture can focus at the depth you need",
      "html": "\u003cp>An array can focus only inside its near field. Beyond that distance a longer delay law does nothing useful. A quick estimate for a flat active aperture is N = D\u003csup>2\u003c/sup>f / 4v, where D is the aperture, f the frequency and v the sound velocity. It ignores wedge path and rectangular shape, so use it for screening and then model the real probe.\u003c/p>\u003ctable>\u003ccaption>Example: near-field estimate at 5 MHz with shear waves at 3.23 mm/µs\u003c/caption>\u003cthead>\u003ctr>\u003cth>Active aperture\u003c/th>\u003cth>Working\u003c/th>\u003cth>Near-field length\u003c/th>\u003cth>Useful for focusing on a root at 60 mm sound path?\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>10 mm\u003c/td>\u003ctd>100 × 5 ÷ (4 × 3.23)\u003c/td>\u003ctd>38.7 mm\u003c/td>\u003ctd>No; the root lies beyond it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>16 mm\u003c/td>\u003ctd>256 × 5 ÷ (4 × 3.23)\u003c/td>\u003ctd>99.1 mm\u003c/td>\u003ctd>Yes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>20 mm\u003c/td>\u003ctd>400 × 5 ÷ (4 × 3.23)\u003c/td>\u003ctd>154.8 mm\u003c/td>\u003ctd>Yes, but the probe is larger and needs flatter contact\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The small aperture still detects. It simply cannot concentrate energy at that depth, so claiming a focused beam in the procedure would be wrong. In austenitic welds a lower frequency and longitudinal waves are often chosen to get through the grains. Both choices lengthen the wavelength. Repeat the sum with the values you will really use.\u003c/p>\u003cp>Contact is the next limit. A long rigid wedge on a rough crown or a tapered nozzle lifts off, and some elements lose coupling. The image may still look tidy. Monitor coupling through a reference echo, and include surface preparation in the scan plan as a requirement with a flatness limit.\u003c/p>"
    },
    {
      "heading": "Sizing error, worked by hand",
      "html": "\u003cp>Depth sizing is judged by the root mean square (RMS) of the errors across a set of flaws. The NRC document cited here gives a depth-sizing limit of 0.125 in. RMS, and shows why it matters. For large-bore welds examined from the inside, the demonstrated values were 0.224 in. for Supplement 10 and 0.367 in. for Supplement 2. Both exceed the limit, which is why the licensee sought relief.\u003c/p>\u003ctable>\u003ccaption>Example: two analysts sizing the same five cracks (error in inches, measured minus true)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Crack\u003c/th>\u003cth>Analyst A error\u003c/th>\u003cth>A squared\u003c/th>\u003cth>Analyst B error\u003c/th>\u003cth>B squared\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>+0.05\u003c/td>\u003ctd>0.0025\u003c/td>\u003ctd>+0.05\u003c/td>\u003ctd>0.0025\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>-0.08\u003c/td>\u003ctd>0.0064\u003c/td>\u003ctd>-0.08\u003c/td>\u003ctd>0.0064\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>+0.10\u003c/td>\u003ctd>0.0100\u003c/td>\u003ctd>+0.30\u003c/td>\u003ctd>0.0900\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>-0.12\u003c/td>\u003ctd>0.0144\u003c/td>\u003ctd>-0.12\u003c/td>\u003ctd>0.0144\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>+0.06\u003c/td>\u003ctd>0.0036\u003c/td>\u003ctd>+0.06\u003c/td>\u003ctd>0.0036\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cstrong>Mean of squares\u003c/strong>\u003c/td>\u003ctd>\u003c/td>\u003ctd>0.00738\u003c/td>\u003ctd>\u003c/td>\u003ctd>0.02338\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cstrong>RMS error\u003c/strong>\u003c/td>\u003ctd>\u003c/td>\u003ctd>\u003cstrong>0.086 in.\u003c/strong>\u003c/td>\u003ctd>\u003c/td>\u003ctd>\u003cstrong>0.153 in.\u003c/strong>\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The two agree on four cracks out of five. One bad call takes B past the limit, because squaring makes large errors dominate. The lesson for training is to hunt for the outlier. Analyst B does not need more practice on everything. Crack 3 needs to be reopened: was the tip signal confused with a weld interface, or was the crack skewed?\u003c/p>\u003cp>RMS also hides direction. An analyst who always undersizes can pass and still give the engineer unsafe numbers. Plot the errors with their signs. Small samples like this one are for practice only and prove nothing about qualification.\u003c/p>"
    },
    {
      "heading": "Use your own block well",
      "html": "\u003cp>Once it is clear that the block is for preparation, it can be designed for that purpose. Copy the access problem and the metal rather than collecting flaws.\u003c/p>\u003cul>\u003cli>Make it from the same product form and welding process as the plant weld, with the same crown and counterbore.\u003c/li>\u003cli>Include the obstruction: a fitting, a taper or a branch at true distance.\u003c/li>\u003cli>Add a few notches at the root and at the far side, to check coverage and the sound path.\u003c/li>\u003cli>If budget allows, add implanted or grown cracks in the heat affected zone and in weld metal, some skewed.\u003c/li>\u003cli>Leave clean lengths. Practice on a block with a flaw everywhere teaches people to call everything.\u003c/li>\u003cli>Keep the flaw drawing away from trainees, and change the orientation between sessions.\u003c/li>\u003cli>Document the block: material certificate, weld record, flaw sizes with method and tolerance.\u003c/li>\u003c/ul>\u003cp>Run the full job on it. Set up in the protective clothing that will be worn, collect data at field speed, send files to the analyst at the other end of the site, and time every step. Errors found in rehearsal are usually ordinary ones, such as a scan direction reversed or an encoder wheel slipping on couplant.\u003c/p>"
    },
    {
      "heading": "Evidence to collect before the exam starts",
      "html": "\u003cp>The plant reviewer should be able to match four things: the qualified procedure, the equipment on the bench, the named person and the weld. A mismatch in any one stops the exam.\u003c/p>\u003col>\u003cli>Procedure number and revision, with the qualification document that lists its supplement and range.\u003c/li>\u003cli>Weld drawing showing diameter, thickness, materials, access and crown, checked against that range.\u003c/li>\u003cli>Probe, wedge, instrument and software identity, checked against the essential variables.\u003c/li>\u003cli>Each examiner's qualification scope and expiry, vision record and annual crack-specimen practice.\u003c/li>\u003cli>Scan plan with the predicted coverage and the way limits will be reported.\u003c/li>\u003cli>Raw data storage, naming and the reviewer's access to it.\u003c/li>\u003c/ol>\u003cp>If the weld falls outside the range, say so early. The options are a different qualified procedure, an extension of the demonstration, or an alternative put to the regulator by the licensee. The \u003ca href=\"/techniques/asme-section-xi-isi-program-essentials\">ISI planning article\u003c/a> explains where that step sits in the outage schedule. The \u003ca href=\"/tools/nuclear-ndt-document-support-boundary\">document boundary tool\u003c/a> helps separate a format check from a nuclear approval.\u003c/p>"
    },
    {
      "heading": "What passing does not promise",
      "html": "\u003cp>A pass shows that a procedure and a person met the detection and sizing criteria on one set of specimens. Field conditions add heat, dose, poor posture, time pressure and surfaces nobody would choose for a test. Demonstrated skill also fades without use, which is the purpose of the yearly practice rule.\u003c/p>\u003cp>Cast stainless steel, thick dissimilar metal welds, overlays and flaws in unusual directions remain hard. Call the technique owner or a specialist in performance demonstration when any of them is in scope, and before a relief request is written. Accepting a flaw for continued service is an engineering decision by the owner. The scan supplies measurements with a stated error, and nothing more.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can a plant qualify phased array on its own demonstration block?",
      "a": "Not for an exam governed by Appendix VIII. That needs performance demonstration on controlled specimens with unknown flaws. The plant's own block is for set-up, rehearsal and training."
    },
    {
      "q": "What is PDI in nuclear ultrasonic testing?",
      "a": "PDI is the Performance Demonstration Initiative, the industry program used by United States plants to carry out Appendix VIII qualification of ultrasonic procedures, equipment and personnel."
    },
    {
      "q": "What is the RMS depth-sizing limit?",
      "a": "The NRC document cited here states 0.125 in. for depth sizing in piping weld demonstrations. Check the supplement and code edition that apply to your component, since criteria are set by supplement."
    },
    {
      "q": "Does conventional UT qualification cover phased array?",
      "a": "No. Phased array has its own essential variables, and the qualification belongs to a particular procedure, equipment set and person."
    },
    {
      "q": "Do Appendix VIII examiners need annual practice?",
      "a": "Yes, under 10 CFR 50.55a. The regulation requires eight hours of hands-on training each year on specimens that contain cracks. Plants on newer code editions may use the annual practice rules in Appendix VII instead."
    },
    {
      "q": "Is phased array better than radiography for nuclear piping welds?",
      "a": "They see different things. An NRC-sponsored study on carbon steel pipe found phased array stronger on planar flaws, while it missed many small volumetric ones. The code and the regulator decide which may be used."
    }
  ],
  "related": [
    "/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification",
    "/techniques/asme-section-xi-isi-program-essentials",
    "/techniques"
  ],
  "references": [
    {
      "label": "NRC-docketed relief request with industry sizing data for Appendix VIII supplements (ML13029A592)",
      "url": "https://www.nrc.gov/docs/ML1302/ML13029A592.pdf"
    },
    {
      "label": "NUREG/CR-7204: phased array ultrasonic testing compared with radiography on carbon steel piping",
      "url": "https://www.nrc.gov/docs/ml1525/ml15253a674.pdf"
    },
    {
      "label": "10 CFR 50.55a, Codes and standards (Cornell LII copy)",
      "url": "https://www.law.cornell.edu/cfr/text/10/50.55a"
    },
    {
      "label": "Federal Register, 30 August 2024: ASME Code editions and 10 CFR 50.55a",
      "url": "https://www.govinfo.gov/content/pkg/FR-2024-08-30/html/2024-19235.htm"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://nuclear-ndt-resource.vercel.app/techniques/phased-array-qualification-for-nuclear-applications" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://nuclear-ndt-resource.vercel.app/techniques/phased-array-qualification-for-nuclear-applications", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
