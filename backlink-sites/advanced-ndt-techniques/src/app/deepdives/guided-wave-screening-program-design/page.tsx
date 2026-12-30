// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "advanced-ndt-techniques",
  "path": "/deepdives/guided-wave-screening-program-design",
  "title": "Guided Wave Screening Program Design for Pipelines",
  "description": "Design a guided wave screening program for pipelines: pick suitable segments, space collars, set call levels, verify by direct examination and write the record.",
  "h1": "Designing a guided wave screening program for long pipelines",
  "summary": "Build the program around verification, not range. Guided wave testing points to places where pipe cross-section changes; it does not measure remaining wall. Rank segments by threat and suitability, space collars from the achieved range at the required sensitivity, set dead zones aside for another method, and commit in advance to exposing and measuring a planned share of indications.",
  "offer": "inspection",
  "handoff": "Ask for specialist support when segments are cased, buried under heavy coating or fall under a pipeline safety rule, and when follow-up wall measurements are needed at called locations. Provide alignment sheets, coating type, wall schedule and past dig results.",
  "sections": [
    {
      "heading": "Begin with the question the screening must answer",
      "html": "\u003cp>Guided wave testing (GWT) wraps a collar of transducers around a pipe and sends low-frequency sound along the wall in both directions. Anything that alters the amount of steel, or its stiffness, sends part of the wave back. One set-up can look at tens of metres that nobody can touch. That is its value to an integrity engineer planning work on pipe racks, road crossings, wall penetrations and buried sections.\u003c/p>\u003cp>A sound program question reads like this: where on these 14 crossings is external corrosion likely to be deep enough to need exposing this year? A poor one reads: what is the wall thickness of this line? The first can be answered by screening plus digs. The second needs direct ultrasonic measurement or an in-line tool.\u003c/p>\u003cp>Decide what a clean result will allow. If it only sets priority, modest sensitivity may do. If it will count as a regulatory assessment, the rule's own requirements govern everything that follows.\u003c/p>"
    },
    {
      "heading": "Sort segments by suitability before booking a crew",
      "html": "\u003cp>Range depends far more on what surrounds the pipe than on the instrument. Sound leaks into soil, concrete and sticky coatings.\u003c/p>\u003ctable>\u003ccaption>Suitability sort for typical segments\u003c/caption>\u003cthead>\u003ctr>\u003cth>Segment\u003c/th>\u003cth>Prospect\u003c/th>\u003cth>Planning note\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Bare or painted pipe on a rack\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>Welded supports and branches will shorten the view\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Insulated line, dry\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>Remove only a short band for the collar\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fusion-bonded epoxy, buried\u003c/td>\u003ctd>Moderate\u003c/td>\u003ctd>Soil still draws energy out; test one location first\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coal tar or bitumen wrap\u003c/td>\u003ctd>Poor to moderate\u003c/td>\u003ctd>High loss, and it changes with temperature and age\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Concrete-encased or concrete-coated\u003c/td>\u003ctd>Poor\u003c/td>\u003ctd>Use only for the first stretch at a wall entry\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cased crossing\u003c/td>\u003ctd>Moderate\u003c/td>\u003ctd>Spacers, end seals and any contact with the casing reflect sound\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Section with many bends and tees\u003c/td>\u003ctd>Poor\u003c/td>\u003ctd>Wave shape distorts at bends; do not interpret past a tee or flange\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Add the threat column yourself. Give priority to segments where external corrosion is plausible and access is hard. GWT has little to say about narrow axial cracks, so drop segments where stress corrosion cracking is the main threat and pick another method.\u003c/p>"
    },
    {
      "heading": "Work out how big a five percent call really is",
      "html": "\u003cp>Sensitivity is quoted as a share of cross-sectional area (CSA), the ring of steel seen when the pipe is cut. Translate that into a defect shape and share it with everyone who will use the results.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> A pipe of 219.1 mm outside diameter with an 8.18 mm wall has a steel area of π × (219.1 − 8.18) × 8.18 = 5,420 mm². Five percent of it is 271 mm².\u003c/p>\u003ctable>\u003ccaption>Example: defects on that pipe and their share of CSA\u003c/caption>\u003cthead>\u003ctr>\u003cth>Defect\u003c/th>\u003cth>Area lost\u003c/th>\u003cth>Share of CSA\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Patch at half wall depth, 66 mm around the pipe\u003c/td>\u003ctd>270 mm²\u003c/td>\u003ctd>5.0%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shallow band, 1 mm deep, 270 mm around\u003c/td>\u003ctd>270 mm²\u003c/td>\u003ctd>5.0%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Through-wall pit 33 mm wide\u003c/td>\u003ctd>270 mm²\u003c/td>\u003ctd>5.0%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Through-wall pit 10 mm wide\u003c/td>\u003ctd>82 mm²\u003c/td>\u003ctd>1.5%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The same sum should be repeated for every pipe size in the program. On a larger pipe the ring of steel is bigger, so a five percent call stands for a much larger absolute loss. A single sensitivity figure across all sizes therefore gives uneven protection, and small lines are screened more finely than large ones.\u003c/p>\u003cp>The first three can send back echoes of similar size, although the half-wall patch needs prompt follow-up, the shallow band is the mildest and the 33 mm pit is already leaking. The fourth is also a leak and could be missed. No amount of data review will change this; it follows from what the wave responds to.\u003c/p>\u003cp>Defect length along the pipe also affects the echo, and so does the steepness of its edges. Gradual, smooth thinning reflects weakly. Say in the program document that isolated pitting is a known gap and name the method that covers it.\u003c/p>"
    },
    {
      "heading": "Turn attenuation into collar spacing",
      "html": "\u003cp>Plan spacing from a decibel budget. Take how far the noise lies below a full reflector at the collar, subtract the size of the echo you want, then subtract a margin above noise. What remains is spent on travel, out and back.\u003c/p>\u003cp>\u003cstrong>Example (illustrative).\u003c/strong> Noise lies 60 dB below a full reflector. A 5 percent change is treated as roughly 26 dB down, which is a simplification; real calibration uses known welds. The margin is 6 dB. That leaves 60 − 26 − 6 = 28 dB.\u003c/p>\u003ctable>\u003ccaption>Example: one-way reach for a 28 dB budget\u003c/caption>\u003cthead>\u003ctr>\u003cth>One-way loss\u003c/th>\u003cth>Out-and-back loss per metre\u003c/th>\u003cth>Reach before the budget is used\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>0.1 dB/m\u003c/td>\u003ctd>0.2 dB\u003c/td>\u003ctd>140 m\u003c/td>\u003c/tr>\u003ctr>\u003ctd>0.5 dB/m\u003c/td>\u003ctd>1.0 dB\u003c/td>\u003ctd>28 m\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1.0 dB/m\u003c/td>\u003ctd>2.0 dB\u003c/td>\u003ctd>14 m\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2.0 dB/m\u003c/td>\u003ctd>4.0 dB\u003c/td>\u003ctd>7 m\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Girth welds, bends and supports each use up more. For a 120 m buried run at 0.5 dB/m, one collar covers up to 56 m, 28 each way. After allowing 6 m of overlap, useful coverage is about 50 m, so three positions are needed, not one. A proposal that promises the whole run from a single dig should show its loss figure.\u003c/p>\u003cp>Let the first location decide the rest. Measure loss from the decay of girth-weld echoes, calculate spacing again, and write a stop rule: if the reach falls below an agreed length, the crew reports back before digging more pits.\u003c/p>"
    },
    {
      "heading": "Give the dead zone and the ends to another method",
      "html": "\u003cp>Close to the collar the receivers are still ringing from the outgoing pulse, and the wave has not settled into its pattern. Nothing there can be read normally. The length depends on frequency, pulse length and equipment, so take it from the actual record.\u003c/p>\u003cp>Because the pipe is already exposed at the collar, cover that zone with ultrasonic thickness scanning around the full circumference plus visual examination. Where two collars face each other, each can view the other's dead zone if the overlap is long enough.\u003c/p>\u003cp>There is a similar shadow beyond large reflectors. A flange returns almost everything, which marks the end of the test in that direction. A girth weld hides a small defect that lies directly beside it. List such places with start and end distances, as not assessed.\u003c/p>\u003cul>\u003cli>Collar zone: hands-on ultrasonic grid.\u003c/li>\u003cli>Soil-to-air interface: strip the coating and inspect directly, since corrosion favours this line and the coating change itself causes an echo.\u003c/li>\u003cli>Beyond a tee, flange or second elbow: new collar position.\u003c/li>\u003cli>Under touching supports: guided wave result plus a close-range method from the side.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Collect data that can be defended",
      "html": "\u003cp>Most systems use a torsional wave, which twists the pipe and is little affected by liquid inside. Its basic mode travels near 3,260 m/s at every frequency, so distance is straightforward. At 30 kHz the wavelength is about 109 mm. Compare that with the few millimetres used in weld inspection and the coarse resolution makes sense.\u003c/p>\u003col>\u003cli>Run a sweep of several frequencies. Real features persist, while interference patterns come and go.\u003c/li>\u003cli>Check transducer coupling and balance around the ring before accepting a record.\u003c/li>\u003cli>Identify known features first: welds, supports, drains, branches. Check their spacing against drawings.\u003c/li>\u003cli>Set the distance-amplitude curves from girth welds, and record the assumed weld reflection value.\u003c/li>\u003cli>Look at the symmetrical and non-symmetrical parts of each echo. A weld is mostly symmetrical; a corrosion patch on one side is not.\u003c/li>\u003cli>Repeat the shot if noise is above the limit written in the procedure.\u003c/li>\u003c/ol>\u003cp>Weld caps vary, so a curve based on assumed weld size may be off by several decibels. Where one weld is exposed, measure its cap. When the instrument allows focusing on a suspected distance, use it to estimate how far around the pipe the feature extends.\u003c/p>"
    },
    {
      "heading": "Set a call system that leads to action",
      "html": "\u003ctable>\u003ccaption>Example call categories and responses\u003c/caption>\u003cthead>\u003ctr>\u003cth>Category\u003c/th>\u003cth>Typical evidence\u003c/th>\u003cth>Planned response\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A: likely severe\u003c/td>\u003ctd>Strong, clearly one-sided echo at several frequencies\u003c/td>\u003ctd>Expose first; measure the wall fully\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B: probable\u003c/td>\u003ctd>Echo above the call level, one-sided\u003c/td>\u003ctd>Expose within the program period\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C: possible\u003c/td>\u003ctd>Close to noise, or seen at some frequencies only\u003c/td>\u003ctd>Second collar position or sample dig\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Feature\u003c/td>\u003ctd>Matches a drawing item\u003c/td>\u003ctd>Confirm identity; no dig\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Not assessed\u003c/td>\u003ctd>Noise too high, shadow or dead zone\u003c/td>\u003ctd>Assign another method\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>These categories are a planning aid, not a severity rating by wall thickness. Do not let a spreadsheet convert category B into a percentage of wall lost.\u003c/p>\u003ch3>Verify, including places called clean\u003c/h3>\u003cp>Dig-only-at-calls programs never learn what they miss. Include some locations reported as clear, chosen before results are known. At every dig, record the measured CSA loss, maximum depth, length and position. Compare those with the call.\u003c/p>\u003cp>\u003cstrong>Example (invented).\u003c/strong> Twelve calls exposed: nine show corrosion, two are clamps and one shows nothing. Four clear locations exposed: three clean, one with a 12 mm wide deep pit. The false-call count is acceptable. The pit is the important result, because it confirms the known blind spot and argues for adding a pitting-sensitive method on that coating type.\u003c/p>"
    },
    {
      "heading": "Rules, records and reassessment",
      "html": "\u003cp>For US gas transmission lines, 49 CFR Part 192 Appendix F sets criteria for integrity assessments that use guided wave ultrasonics. At the time of writing it asks for a detection threshold no higher than 5% of CSA, a signal at least twice the noise, at least three frequencies, and both torsional and longitudinal waves. It bars the method on shorted casings and sets deadlines for following up every indication above the threshold. Read the current text before writing the scope; federal pipeline rules are amended from time to time. Cased crossings have further PHMSA guidance. Elsewhere, the operator's integrity plan and the national regulator decide what the test may count toward.\u003c/p>\u003cp>The report for each shot should give the collar position from a permanent marker, pipe size and wall, coating, temperature, frequencies, achieved range in each direction at the stated sensitivity, noise level, all features identified, and lengths not assessed. Keep the raw file. Photographs of the collar and pit help the next crew find the same spot.\u003c/p>\u003cp>Repeating a test at the same place can show change, yet only if coating, temperature and collar placement are similar. Permanently fitted rings remove one of those variables on critical, hard-to-reach pipe. Set the repeat interval from corrosion rate, consequence and direct measurements, with the owner's integrity engineer making that decision.\u003c/p>\u003cp>When a call is confirmed, measure the damage properly. An encoded scan, as described in the \u003ca href=\"/deepdives/automated-ut-scanner-deployment-2026\">automated scanner site plan\u003c/a>, gives the engineer a wall map. For short lengths under pipe supports, compare against \u003ca href=\"/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses\">shear horizontal wave probes\u003c/a>. Then update the segment ranking with what the pit showed, because a program that never changes its ranking is only collecting plots.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How far can guided waves test from one location?",
      "a": "Tens of metres each way on clean above-ground pipe is common. Heavy bitumen coating or concrete can cut it to a few metres. Use the range achieved on the first shot, at the sensitivity you need."
    },
    {
      "q": "Does it measure wall thickness?",
      "a": "No. It shows where cross-section changes and gives a rough share of area lost. Depth has to be measured directly at the location, normally with ultrasonic testing."
    },
    {
      "q": "Can it find small deep pits?",
      "a": "Often not. A 10 mm through-wall hole in a 219 mm pipe with an 8.2 mm wall removes only 1.5 percent of the cross-section, well below a five percent target."
    },
    {
      "q": "Must the line be shut down?",
      "a": "Usually not. Torsional waves travel in full liquid lines and gas lines. Very hot surfaces, flow noise and vibration can still prevent a good record."
    },
    {
      "q": "How many digs should verify the results?",
      "a": "There is no universal count. Cover all severe calls, a share of the lesser ones and several clear locations, then increase the number if the first digs disagree with the calls."
    },
    {
      "q": "Is it accepted for regulated pipelines?",
      "a": "In some cases, under conditions. In the US, check Appendix F to 49 CFR Part 192 for gas transmission lines and confirm any notification duty with the operator's compliance staff."
    },
    {
      "q": "Can the wave pass an elbow?",
      "a": "One long-radius bend may be passable with reduced confidence beyond it. Treat data after a second bend, a tee or a flange as unsuitable for a clean statement."
    }
  ],
  "related": [
    "/deepdives/automated-ut-scanner-deployment-2026",
    "/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses",
    "/regions-and-project-planning"
  ],
  "references": [
    {
      "label": "49 CFR Part 192 Appendix F: criteria for integrity assessments using guided wave ultrasonic testing",
      "url": "https://www.law.cornell.edu/cfr/text/49/appendix-F_to_part_192"
    },
    {
      "label": "PHMSA: guided wave checklist for cased crossings",
      "url": "https://www.phmsa.dot.gov/sites/phmsa.dot.gov/files/docs/technical-resources/pipeline/cased-crossings-and-gwut/59031/guidedwavechecklist110107.pdf"
    },
    {
      "label": "PHMSA: White paper on guided wave",
      "url": "https://primis-meetings.phmsa.dot.gov/archive/PHMSA_White_Paper_on_Guided_Wave.pdf"
    },
    {
      "label": "TWI: Technical insight on guided wave long range ultrasonic testing",
      "url": "https://www.twi-global.com/media-and-events/insights/technical-insight-guided-wave-long-range-ultrasonic-testing"
    },
    {
      "label": "Imperial College London: improved guided wave inspection of buried and coated structures",
      "url": "https://www.imperial.ac.uk/non-destructive-evaluation/research/monitoring/archived-projects/improved-guided-wave-inspection-of-buried-and-coated-structures-/"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://advanced-ndt-techniques.vercel.app/deepdives/guided-wave-screening-program-design" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://advanced-ndt-techniques.vercel.app/deepdives/guided-wave-screening-program-design", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
