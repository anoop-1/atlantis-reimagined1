// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "weld-quality-resource",
  "path": "/methods/phased-array-vs-radiography-girth-welds-which-finds-more",
  "title": "Phased Array vs Radiography on Girth Welds Compared",
  "description": "Which finds more girth weld flaws, phased array or radiography? Compare by flaw type, bevel angle, wall and access, with worked beam and contrast examples.",
  "h1": "Phased array or radiography on girth welds: which one finds the flaws you have?",
  "summary": "Neither method finds more flaws in every weld. Phased array ultrasonic testing is stronger on cracks and lack of fusion, and it measures depth. Radiography is stronger on porosity, slag and root shape, and it gives a picture that is easy to review. Choose from the welding process, bevel, wall, material and the acceptance rules that apply.",
  "offer": "inspection",
  "handoff": "Seek a qualified ultrasonic examiner when the bevel, material or wall falls outside the technique already proven on site, or when a written scan plan must be shown to work before radiography is dropped.",
  "sections": [
    {
      "heading": "Answer the question by flaw, not by method",
      "html": "\u003cp>The reader here is a project or QA engineer choosing how to examine circumferential pipe welds. The useful question is \"which flaw would hurt this line, and which method sees it?\" A sharp planar flaw at the bevel is far more serious than a scatter of small pores. If the welding process tends to leave bevel flaws, a method that looks straight along the pipe wall is a weak choice.\u003c/p>\u003ctable>\u003ccaption>Detection by flaw type in a carbon steel butt weld\u003c/caption>\u003cthead>\u003ctr>\u003cth>Flaw\u003c/th>\u003cth>Phased array\u003c/th>\u003cth>Radiography\u003c/th>\u003cth>Why\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Side wall lack of fusion\u003c/td>\u003ctd>Strong when the beam meets the bevel square on\u003c/td>\u003ctd>Weak unless the beam lines up with the bevel\u003c/td>\u003ctd>Thin, smooth and tilted\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lack of inter-run fusion\u003c/td>\u003ctd>Moderate\u003c/td>\u003ctd>Poor\u003c/td>\u003ctd>Lies nearly flat between beads\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack along the weld\u003c/td>\u003ctd>Strong with the right angle\u003c/td>\u003ctd>Depends on tilt and opening\u003c/td>\u003ctd>Tight, may be branched\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack across the weld\u003c/td>\u003ctd>Only with a dedicated scan\u003c/td>\u003ctd>Moderate if open and aligned\u003c/td>\u003ctd>Runs parallel to normal ultrasonic beams\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scattered porosity\u003c/td>\u003ctd>Weak to moderate, hard to size\u003c/td>\u003ctd>Strong\u003c/td>\u003ctd>Round pores return little sound\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Slag line\u003c/td>\u003ctd>Moderate to strong\u003c/td>\u003ctd>Strong\u003c/td>\u003ctd>Has volume and length\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Incomplete root penetration\u003c/td>\u003ctd>Strong\u003c/td>\u003ctd>Strong\u003c/td>\u003ctd>Clear geometry for both\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Root concavity or burn-through\u003c/td>\u003ctd>Hard to separate from normal root signals\u003c/td>\u003ctd>Strong\u003c/td>\u003ctd>Shape shows as density change\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>US nuclear research programmes run at Pacific Northwest National Laboratory have studied ultrasonic testing in place of radiography for piping welds. They are useful reading because they compare methods on welds with known flaws. Read the test conditions before you borrow a conclusion, since wall, material and flaw set all affect the result.\u003c/p>"
    },
    {
      "heading": "Why tilt defeats a radiograph",
      "html": "\u003cp>A radiograph records how much metal the rays pass through. A crack does not absorb anything. It shows only because the ray crosses a small gap of missing metal. How long that path is depends on tilt.\u003c/p>\u003cp>Take a fusion flaw with a face opening of 0.1 mm and a height of 4 mm in a 20 mm wall. The figures are illustrative.\u003c/p>\u003ctable>\u003ccaption>Example: missing metal seen by a ray through a thin planar flaw\u003c/caption>\u003cthead>\u003ctr>\u003cth>Tilt between ray and flaw face\u003c/th>\u003cth>Path through the gap\u003c/th>\u003cth>Share of a 20 mm wall\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>0 degrees, in line\u003c/td>\u003ctd>4.0 mm\u003c/td>\u003ctd>20 percent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>30 degrees, a common bevel\u003c/td>\u003ctd>0.1 / sin 30 = 0.2 mm\u003c/td>\u003ctd>1 percent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>90 degrees, flat to the ray\u003c/td>\u003ctd>0.1 mm\u003c/td>\u003ctd>0.5 percent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Spherical pore, 1.5 mm across\u003c/td>\u003ctd>1.5 mm\u003c/td>\u003ctd>7.5 percent\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The pore wins easily, even though it matters less. At 30 degrees the fusion flaw changes the thickness by one percent, spread over a blurred strip. Film quality indicators may be perfectly visible on the same shot. Good image quality proves the exposure was good; it does not prove that a tilted flaw would appear.\u003c/p>"
    },
    {
      "heading": "Why the scan plan decides the ultrasonic result",
      "html": "\u003cp>Phased array uses a probe with many small elements fired in sequence. The timing steers and focuses the beam, so one probe sweeps through a range of angles. The scan plan is a drawing that shows where those angles go inside the weld.\u003c/p>\u003cp>Beams reflect best from a surface they meet at right angles. A bevel face that leans 30 degrees from vertical is met squarely by a 60-degree beam. In a 20 mm wall, half a skip at 60 degrees covers 20 x tan 60 = 34.6 mm along the surface, and a full skip covers 69.3 mm. Those distances tell you how far back the probe must sit, and whether a nearby flange or elbow stops it.\u003c/p>\u003cp>Now narrow the bevel to 5 degrees, as on some mechanised pipeline joints. A square hit would need an 85-degree beam, which ordinary shear waves cannot give usefully. The answer is a tandem set-up, where one group of elements sends and another receives, or zoned probes built for that bevel. A standard sector scan copied from a 30-degree job may cross the weld, colour the screen and still miss the bevel.\u003c/p>\u003ch3>What to demand in a scan plan\u003c/h3>\u003cul>\u003cli>Bevel drawing as welded, not only as designed.\u003c/li>\u003cli>Focal laws, angles, probe position and coverage from both sides.\u003c/li>\u003cli>Heat-affected zone included, with the width stated.\u003c/li>\u003cli>Treatment of the near-surface and cap region, where a blind area often sits.\u003c/li>\u003cli>A separate approach for flaws across the weld.\u003c/li>\u003cli>Reference reflectors and the block's thickness and curvature.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Time-of-flight diffraction fills some gaps",
      "html": "\u003cp>Time-of-flight diffraction, or TOFD, uses signals from the tips of a flaw. It is less sensitive to tilt than reflected-beam methods and measures height well. It has weak areas close to both surfaces. Pairing it with phased array is popular because each covers part of what the other lacks. Two methods also create two data sets, so the procedure must say what happens when they disagree.\u003c/p>"
    },
    {
      "heading": "Compare the practical side",
      "html": "\u003ctable>\u003ccaption>Site conditions that push the choice one way\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Leans to phased array\u003c/th>\u003cth>Leans to radiography\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Radiation area cannot be cleared\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Space around the joint is tight\u003c/td>\u003ctd>Needs probe room beside the weld\u003c/td>\u003ctd>Needs access for source and film\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coarse-grained austenitic weld\u003c/td>\u003ctd>Special technique and proof needed\u003c/td>\u003ctd>Often simpler\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Very thin wall\u003c/td>\u003ctd>Near-field and geometry problems grow\u003c/td>\u003ctd>Good\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heavy wall\u003c/td>\u003ctd>Good, with depth information\u003c/td>\u003ctd>Long exposure, lower contrast\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rough cap or spatter beside the weld\u003c/td>\u003ctd>Poor coupling, lost data\u003c/td>\u003ctd>Little effect\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Liquid-filled pipe\u003c/td>\u003ctd>Possible with care\u003c/td>\u003ctd>Contrast drops sharply\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flaw height needed for an engineering decision\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>Not directly\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Permanent image for a mixed audience\u003c/td>\u003ctd>Data file needs trained readers\u003c/td>\u003ctd>Image is easier to review\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Radiography brings licensing, exclusion zones and source control. Phased array brings examiner skill, data files and longer set-up. A crew that welds thirty identical joints a day suits phased array well. A shop with six different bevels, two alloys and one flange per spool may spend more time on calibration blocks than on scanning.\u003c/p>"
    },
    {
      "heading": "Acceptance criteria can change the count",
      "html": "\u003cp>Suppose the same weld is examined both ways. Radiography reports one porosity cluster. Phased array reports two short fusion flaws. \"Which finds more\" now has no meaning until someone applies the rules.\u003c/p>\u003cp>Workmanship criteria usually judge length and type. Some codes also allow ultrasonic criteria based on height and length together, sometimes with limits drawn from fracture analysis. The same flaw might fail one table and pass the other. For that reason, a change of method is a contract matter. Before the switch, get written answers to four points.\u003c/p>\u003col>\u003cli>Does the construction code allow ultrasonic examination in place of radiography for this thickness and material?\u003c/li>\u003cli>Which acceptance table goes with it?\u003c/li>\u003cli>What demonstration on flawed samples is required, and who witnesses it?\u003c/li>\u003cli>What qualification must the examiner and the data analyst hold?\u003c/li>\u003c/ol>\u003cp>The \u003ca href=\"/guides/weld-acceptance-document-map\">acceptance document map\u003c/a> is a useful place to record those answers. Never apply a radiographic acceptance table to phased array signals because the numbers happen to be handy.\u003c/p>"
    },
    {
      "heading": "Prove the technique on your own weld",
      "html": "\u003cp>A demonstration block should share the pipe's material, wall, curvature and bevel. Put flaws where the welding process would put them. For a gas metal arc weld, that means bevel face and inter-run fusion flaws. For a manual root, add missed penetration and a short crack.\u003c/p>\u003cp>Ask the examiner to scan the sample without knowing the flaw positions. Then compare calls, misses and false calls with the known list. Section one or two flaws if there is doubt over the true size. Keep the raw data, because it becomes the reference for judging production scans.\u003c/p>\u003cp>Example: a sample holds ten flaws. The scan reports eight of them and two signals where nothing exists. That is 8 out of 10 detected, plus two false calls. With so few flaws, this does not establish a probability of detection. It shows that the technique can work, and it points to which two flaws need a better angle.\u003c/p>"
    },
    {
      "heading": "Use each method to check the other",
      "html": "\u003cp>A hybrid plan is often better than loyalty to one method. During the first production joints, examine a small group both ways and study the differences. If radiography shows pores that phased array ignored, decide whether they matter. If phased array finds bevel flaws that film did not show, look at the welding before you argue about the method.\u003c/p>\u003cp>Records should keep the comparison honest. Use the same zero point and direction for both, so that a flaw at 312 mm clockwise means the same place on film and on the scan. State the pipe surface used for the measurement, since outside and inside arc lengths differ. A flaw logged at 312 mm on one report and 288 mm on another may be a single flaw seen from two surfaces.\u003c/p>"
    },
    {
      "heading": "What to do with a reported flaw",
      "html": "\u003cp>Hold the joint and check the call before the grinder starts. For an ultrasonic call, repeat the scan by hand from both sides and mark position, depth and length on the pipe. For a radiographic call, look at the pipe surface at that point, because a cap undercut or spatter mark can explain an image.\u003c/p>\u003cp>Excavate to the reported depth plus a small margin, then confirm the flaw is gone with a surface method. Write down what was seen in the groove: slag, a smooth unfused face, a pore or nothing at all. After the refill, use the same volumetric method and settings again. These notes turn each repair into evidence about how well the method is calling flaws.\u003c/p>"
    },
    {
      "heading": "Honest limits on both sides",
      "html": "\u003cp>Phased array will not read well through loose paint, heavy scale or a rough cap edge. It can miss flaws in shadow behind a mismatch, and high-low at the root produces signals that look like missed penetration. Results lean heavily on the analyst.\u003c/p>\u003cp>Radiography cannot give flaw depth in a normal single shot. It struggles with laminar flaws and tight, tilted cracks. A clear film does not show that the weld is free from cracks.\u003c/p>\u003cp>Neither method reads toughness, hardness or residual stress. Neither replaces a visual check at fit-up, when misalignment and bevel errors can still be corrected with a grinder rather than a cut-out. If the line has already leaked or contains a known crack, sizing for a run-or-repair decision is a job for a specialist examiner and the owner's integrity engineer.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can phased array fully replace radiography on pipe welds?",
      "a": "Sometimes, when the construction code and the owner allow it and a suitable procedure has been demonstrated. Permission often depends on thickness, material and recorded data. Check the edition in force for the project, because these rules have changed over the years."
    },
    {
      "q": "Why does phased array report more rejects at the start of a project?",
      "a": "It may be finding planar flaws that were not visible before, or the threshold may be set too sensitively. Compare a few calls by sectioning or careful excavation. The answer tells you whether to change the welding or the technique."
    },
    {
      "q": "Is phased array better than ordinary angle-beam testing?",
      "a": "It covers more angles in one pass and stores an image, which helps review. The physics is the same, so a badly planned array scan can be worse than a careful manual one with the right probe."
    },
    {
      "q": "Which method suits thin small-bore pipe?",
      "a": "Radiography is often simpler there. Low-profile array probes can work on small diameters, but the lower thickness limit must be shown on a matching block instead of taken from a brochure."
    },
    {
      "q": "Does digital radiography fix the tilt problem?",
      "a": "No. It may improve contrast, speed and viewing, but the ray still has to cross enough missing metal. Changing the beam angle helps more than changing the detector."
    },
    {
      "q": "What should be kept in the final record?",
      "a": "Keep the raw data or image, the procedure and revision, calibration, scan plan, zero point, coverage gaps, examiner identity, every relevant indication and the acceptance table used. A pass result without the coverage statement is incomplete."
    }
  ],
  "related": [
    "/guides/repair-reexamination-evidence-chronology",
    "/methods/duplex-stainless-weld-inspection-watchouts",
    "/guides/weld-acceptance-document-map"
  ],
  "references": [
    {
      "label": "US Nuclear Regulatory Commission, NUREG/CR-7204, ultrasonic testing in lieu of radiography for carbon steel piping",
      "url": "https://www.nrc.gov/reading-rm/doc-collections/nuregs/contract/cr7204/index.html"
    },
    {
      "label": "Pacific Northwest National Laboratory, phased array in lieu of radiography for acceptance of carbon steel piping welds",
      "url": "https://www.pnnl.gov/publications/using-phased-array-ultrasonic-testing-lieu-radiography-acceptance-carbon-steel-piping"
    },
    {
      "label": "OSTI, An empirical study on ultrasonic testing in lieu of radiography for nuclear power plants",
      "url": "https://www.osti.gov/biblio/1111244"
    },
    {
      "label": "TWI, evaluation of phased array and laser optical techniques for root and hot pass inspection",
      "url": "https://twi-global.com/technical-knowledge/published-papers/evaluation-of-ultrasonic-phased-array-and-laser-optical-techniques-for-inspection-of-the-root-and-hot-pass-in-girth-welds"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://weld-quality-resource.vercel.app/methods/phased-array-vs-radiography-girth-welds-which-finds-more" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://weld-quality-resource.vercel.app/methods/phased-array-vs-radiography-girth-welds-which-finds-more", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
