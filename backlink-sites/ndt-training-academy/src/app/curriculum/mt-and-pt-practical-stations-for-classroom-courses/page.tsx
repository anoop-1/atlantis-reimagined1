// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "title": "MT and PT Practical Stations for the Classroom",
  "description": "Set up magnetic particle and penetrant benches: specimen choice, yoke lift check, E165 dwell values, an 80-minute rotation, safety and records.",
  "h1": "MT and PT practical stations for classroom courses",
  "summary": "Give each bench a mapped specimen, a written instruction, an equipment check and a score sheet, and keep the two methods apart so residue does not spoil parts. Verify the yoke with a test weight, measure penetrant temperature and dwell, and rotate pairs so penetrant waiting time is used.",
  "handoff": "A school or employer may need help when no one can characterise its practice specimens or approve the bench procedures, or when students need supervised practical time on real weld geometry.",
  "sections": [
    {
      "heading": "What the stations must let a student prove",
      "html": "\u003cp>A magnetic particle testing (MT) or liquid penetrant testing (PT) station is useful when a student can run the whole process on a part with a known answer, and an instructor can check both the steps and the result. That needs four things at each bench: a specimen with documented discontinuities, a written instruction, a way to verify the equipment and consumables, and a score sheet.\u003c/p>\u003cp>This page is for instructors setting up a classroom bay for a group of about eight. It covers layout, checks, timing, cleaning and records. It does not replace the procedure your Level III approves.\u003c/p>\u003cp>Keep the two methods apart physically. Penetrant residue contaminates magnetic bath and hides indications, and iron particles stain penetrant parts. A shared table is the quickest way to lose a good specimen.\u003c/p>"
    },
    {
      "heading": "Choose specimens for the lesson, not for appearance",
      "html": "\u003cp>Each specimen should teach one point. Record where every discontinuity lies on a drawing that students do not see, with a photograph taken under the correct light after verification.\u003c/p>\u003ctable>\u003ccaption>Specimen set for a two-method bay\u003c/caption>\u003cthead>\u003ctr>\u003cth>Specimen\u003c/th>\u003cth>Method\u003c/th>\u003cth>Teaching point\u003c/th>\u003cth>Common student error\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Fillet weld with a toe crack\u003c/td>\u003ctd>MT\u003c/td>\u003ctd>Field must cross the crack\u003c/td>\u003ctd>Magnetising in one direction only\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plate weld with a crack running across the bead\u003c/td>\u003ctd>MT\u003c/td>\u003ctd>Second yoke position at 90 degrees\u003c/td>\u003ctd>Legs placed too far apart\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Machined shaft section with a fine lap\u003c/td>\u003ctd>MT\u003c/td>\u003ctd>Non-relevant indications at section changes\u003c/td>\u003ctd>Calling a keyway a crack\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Austenitic stainless weld\u003c/td>\u003ctd>PT\u003c/td>\u003ctd>Why MT is the wrong method here\u003c/td>\u003ctd>Short dwell on tight cracks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Aluminium casting with porosity\u003c/td>\u003ctd>PT\u003c/td>\u003ctd>Bleed-out grows with time\u003c/td>\u003ctd>Wiping solvent straight onto the surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Non-cracked blank\u003c/td>\u003ctd>Both\u003c/td>\u003ctd>Reporting a clean result with confidence\u003c/td>\u003ctd>Inventing an indication\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Buy or commission cracked specimens with a certificate or map where possible. Home-made cracks from quenching can work for practice but are poor assessment pieces unless a Level III has characterised them. Clean each part the same day it is used, because dried penetrant in a crack can stop the next student seeing anything.\u003c/p>"
    },
    {
      "heading": "The magnetic particle bench",
      "html": "\u003cp>A hand yoke, visible particles in suspension, white contrast paint, a field indicator such as a pie gauge or shim, and a certified test weight cover most classroom work. A fluorescent set-up adds a darkened booth, an ultraviolet lamp and a light meter.\u003c/p>\u003cp>Start every session with the yoke lift check. A yoke maker's data sheet shows a certified weight of 10 lb (4.5 kg) for alternating current yokes and cites the ASME Boiler and Pressure Vessel Code and ASTM standards E709, E1444 and E3024. Have students lift at the leg spacing they intend to use and write the result in the station log. Direct current yokes use a different weight, so read the requirement in your procedure.\u003c/p>\u003col>\u003cli>Check the lift and record it.\u003c/li>\u003cli>Clean the test area and apply contrast paint thinly if the instruction calls for it.\u003c/li>\u003cli>Place the legs, check field direction with the indicator, then apply particles while the field is on.\u003c/li>\u003cli>Stop the particle flow before releasing the current so the indications are not washed away.\u003c/li>\u003cli>Turn the yoke about 90 degrees and repeat over the same area.\u003c/li>\u003cli>Record, then clean and demagnetise if the part or instruction requires it.\u003c/li>\u003c/ol>\u003cp>Have each student say aloud which discontinuity direction the present yoke position can find. Flux running from leg to leg shows cracks lying roughly across that line and can miss those running along it.\u003c/p>"
    },
    {
      "heading": "The penetrant bench and its clocks",
      "html": "\u003cp>The visible, solvent-removable system in cans is the simplest for classrooms. Add a water-washable fluorescent line only if you have a wash station, drainage arrangements and a proper viewing booth.\u003c/p>\u003cp>ASTM E165/E165M-23 gives a temperature range for penetrant materials and parts of 40 to 125 degrees Fahrenheit (4 to 52 degrees Celsius) unless the procedure is qualified at the temperature used. Dwell time follows the manufacturer, and its Table 2 gives guide values. Put a surface thermometer and a timer on the bench so these are measured, not assumed.\u003c/p>\u003ctable>\u003ccaption>Values read in the ASTM E165/E165M-23 preview\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Value stated\u003c/th>\u003cth>How to teach it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Part and material temperature\u003c/td>\u003ctd>40 to 125 degrees F\u003c/td>\u003ctd>Record before applying penetrant\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Guide dwell, welds and castings\u003c/td>\u003ctd>5 minutes\u003c/td>\u003ctd>Compare with the can's data sheet and the procedure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Guide dwell, wrought material laps and cracks\u003c/td>\u003ctd>10 minutes\u003c/td>\u003ctd>Use on forged specimens\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dwell at 40 to 50 degrees F\u003c/td>\u003ctd>At least 20 minutes\u003c/td>\u003ctd>Discuss cold-shop work\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Developing time\u003c/td>\u003ctd>At least 10 minutes\u003c/td>\u003ctd>Start the clock when developer is dry\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A procedure may demand longer than a guide value. The stricter written instruction wins. Teach removal as a separate skill: wipe with a dry lint-free cloth, then a cloth lightly dampened with remover, and never flood the surface.\u003c/p>"
    },
    {
      "heading": "Rotating eight students without idle time",
      "html": "\u003cp>Penetrant is slow and magnetic particle work is fast, so pair them. The example below uses four pairs and the figures are illustrative. One penetrant run takes 5 minutes precleaning and drying, 10 minutes dwell, 5 minutes removal, 10 minutes developing and 10 minutes interpretation and notes, for 40 minutes. A magnetic particle run on one weld takes about 20 minutes including the lift check.\u003c/p>\u003ctable>\u003ccaption>Example 80-minute rotation\u003c/caption>\u003cthead>\u003ctr>\u003cth>Minutes\u003c/th>\u003cth>Pairs A and B\u003c/th>\u003cth>Pairs C and D\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>0 to 40\u003c/td>\u003ctd>PT station, one full run each part\u003c/td>\u003ctd>MT station, two welds per pair\u003c/td>\u003c/tr>\u003ctr>\u003ctd>40 to 80\u003c/td>\u003ctd>MT station, two welds per pair\u003c/td>\u003ctd>PT station, one full run each part\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>In 80 minutes every pair completes one penetrant run and inspects two welds magnetically. Use the penetrant dwell for a short written question at the bench, such as why a crack filled with old oil gives no bleed-out. Four rotations fill most of a day and leave time for cleaning.\u003c/p>"
    },
    {
      "heading": "Chemicals, light and current",
      "html": "\u003cp>Read the safety data sheet for every can before the course and keep copies in the bay. Many removers and developers are flammable and give off vapour, so ventilate, keep ignition sources away and remember that an energised yoke is electrical equipment near wet or flammable material. Do not apply flammable sprays while current is flowing near the spot.\u003c/p>\u003cul>\u003cli>Nitrile gloves and eye protection at both benches.\u003c/li>\u003cli>Ultraviolet lamps with intact filters; no looking into the beam, and no photochromic lenses during fluorescent viewing.\u003c/li>\u003cli>Yoke cables inspected for damage, used with protected supply.\u003c/li>\u003cli>A labelled waste container for solvent cloths and spent cans, emptied under your site's rules.\u003c/li>\u003c/ul>\u003cp>Light levels for visible and fluorescent viewing belong in the procedure. Measure them with a calibrated meter at the part, and let students take the reading themselves so the value is more than a line in a manual.\u003c/p>"
    },
    {
      "heading": "Scoring the practical and keeping records",
      "html": "\u003cp>Score process and result separately. A student who finds every flaw while skipping precleaning has not passed the station, because the same habit on a dirty part will hide a crack.\u003c/p>\u003ctable>\u003ccaption>Example station record fields\u003c/caption>\u003cthead>\u003ctr>\u003cth>Field\u003c/th>\u003cth>MT\u003c/th>\u003cth>PT\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Equipment check\u003c/td>\u003ctd>Lift result, indicator direction, lamp reading\u003c/td>\u003ctd>Temperature, lamp or white-light reading\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Consumables\u003c/td>\u003ctd>Particle batch, bath check if used\u003c/td>\u003ctd>Penetrant, remover and developer batch\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Process\u003c/td>\u003ctd>Current type, leg spacing, two directions\u003c/td>\u003ctd>Dwell and developing times\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Result\u003c/td>\u003ctd>Location, length, linear or rounded\u003c/td>\u003ctd>Location, size of bleed-out, linear or rounded\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Retain the sheets with the course file. A certification practical under SNT-TC-1A is set by the employer's written practice, so a classroom score is evidence of training and not a certification result. The \u003ca href=\"/training/mt-pt-training\">magnetic and penetrant training page\u003c/a> on this site shows how these benches fit a wider course.\u003c/p>"
    },
    {
      "heading": "Lay out the bay so the order of work is obvious",
      "html": "\u003cp>Students copy the room. If the remover sits nearer than the precleaner, someone will spray it first. Set each bench left to right in process order and label the positions. For penetrant: precleaner, thermometer, penetrant, timer, dry wipes, remover, developer, viewing light, record sheet. For magnetic particle work: surface preparation, contrast paint, field indicator, yoke, particles, light, record sheet.\u003c/p>\u003cp>Give the penetrant line its own drip area so a part under dwell is not knocked or wiped by a passing sleeve. Tag every part under dwell with the pair's name and the start time. A grease pencil card is enough, and it lets the instructor see at a glance who has cut a dwell short.\u003c/p>\u003cp>Put the sealed assessment parts in a locked box. Keep the answer map with the instructor, away from the benches.\u003c/p>"
    },
    {
      "heading": "Faults worth staging on purpose",
      "html": "\u003cp>A student learns what a good result looks like from a clean run, and learns judgement from a spoiled one. Once the basic sequence is secure, set faults and ask the pair to find and explain them.\u003c/p>\u003ctable>\u003ccaption>Staged faults for the two benches\u003c/caption>\u003cthead>\u003ctr>\u003cth>Staged fault\u003c/th>\u003cth>Bench\u003c/th>\u003cth>What the student should notice\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Part left oily before penetrant\u003c/td>\u003ctd>PT\u003c/td>\u003ctd>Weak or missing bleed-out on a known crack\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Remover sprayed straight on the part\u003c/td>\u003ctd>PT\u003c/td>\u003ctd>Shallow indications fade or vanish\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Developer applied thickly\u003c/td>\u003ctd>PT\u003c/td>\u003ctd>Fine indications are masked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Yoke legs lifted off a painted ridge\u003c/td>\u003ctd>MT\u003c/td>\u003ctd>Field indicator response drops\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Only one yoke position used\u003c/td>\u003ctd>MT\u003c/td>\u003ctd>The second mapped crack is not found\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bath not agitated\u003c/td>\u003ctd>MT\u003c/td>\u003ctd>Too few particles reach the part\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Tell students afterwards that the fault was deliberate and repeat the run correctly on the same part, after cleaning it. The comparison stays with people far longer than a warning on a slide. Never stage a safety fault, such as a missing guard or a damaged cable; discuss those from photographs.\u003c/p>"
    },
    {
      "heading": "Photographs, drawings and dimensions",
      "html": "\u003cp>Require each finding to be sketched with two dimensions from a marked datum and a length. A rounded or linear call follows the definition in the acceptance document the class is using, so hand out that page instead of letting students rely on memory. A photograph is a useful addition, with a scale in the frame and the part number visible, but glare often hides what the eye saw. For fluorescent work, record the lamp and the camera settings if pictures are kept.\u003c/p>\u003cp>Measure an indication's size from the developer bleed-out at the time your procedure states. Bleed-out spreads, so two students measuring ten minutes apart can report different values from one crack.\u003c/p>"
    },
    {
      "heading": "Limits of classroom stations",
      "html": "\u003cp>Bench parts are clean, well lit and at comfortable height. Field welds may be overhead, painted, hot or rough. Neither method sees a discontinuity that is buried well below the surface: penetrant needs an opening at the surface, and a yoke reaches only a shallow depth below it. Tell students this so that they ask for another method when the concern is internal.\u003c/p>\u003cp>Add at least one exercise on a rough or coated surface and let students state that a valid inspection needs surface preparation first. Saying the area cannot yet be inspected is a correct answer.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can one yoke serve both a demonstration and student practice?",
      "a": "Yes for a very small class, but the group will queue. One yoke per pair keeps hands busy and lets the instructor compare technique side by side."
    },
    {
      "q": "How should penetrant specimens be cleaned between groups?",
      "a": "Remove developer and surface penetrant, then soak or ultrasonically clean in a compatible solvent and dry fully. Check the indication again before using the part for assessment."
    },
    {
      "q": "Is aerosol penetrant acceptable for teaching?",
      "a": "It is common and convenient. Use it with ventilation, read the safety data sheet and keep one family of materials together rather than mixing brands on a part."
    },
    {
      "q": "Do students need to see fluorescent techniques?",
      "a": "If their employer uses them, yes, with dark adaptation and ultraviolet measurement included. Otherwise a short demonstration explains the difference without building a second bay."
    },
    {
      "q": "What should a student do when the field indicator shows nothing?",
      "a": "Stop and check contact, leg spacing, current and orientation before inspecting. Particles applied without an adequate field give a clean-looking part that proves nothing."
    }
  ],
  "related": [
    "/training/mt-pt-training",
    "/curriculum/eye-exam-jaeger-near-vision-ndt-acceptance",
    "/curriculum/designing-a-level-ii-ut-course-syllabus",
    "/curriculum"
  ],
  "references": [
    {
      "label": "ASTM E165/E165M-23 preview: liquid penetrant testing for general industry",
      "url": "https://cdn.standards.iteh.ai/samples/115849/632fddac78d1498bbe12483841f3f32b/ASTM-E165-E165M-23.pdf"
    },
    {
      "label": "Magnaflux: yoke test weight product data sheet",
      "url": "https://www.magnaflux.com/Files/Product-Data-Sheets/Accessories/Yoke-Test-Weight_Product-Data-Sheet_English.pdf"
    },
    {
      "label": "ASNT: 10 key \"shalls\" of SNT-TC-1A",
      "url": "https://www.asnt.org/standards-publications/blog/10-key-shalls-of-snt-tc-1a"
    }
  ],
  "site": "ndt-training-academy",
  "path": "/curriculum/mt-and-pt-practical-stations-for-classroom-courses",
  "offer": "training",
  "modified": "2027-01-01"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-training-academy.vercel.app/curriculum/mt-and-pt-practical-stations-for-classroom-courses" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-training-academy.vercel.app/curriculum/mt-and-pt-practical-stations-for-classroom-courses", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
