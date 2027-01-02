// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-equipment-reviews",
  "path": "/reviews/calibration-blocks-buying-guide-2026",
  "title": "UT Calibration Blocks: How to Choose and Order",
  "description": "Choose ultrasonic calibration blocks by job: distance, angle, sensitivity, thickness or phased array. Includes order wording and receipt checks.",
  "h1": "Choosing ultrasonic calibration and reference blocks",
  "summary": "Buy blocks from the procedures outward. Most shops need a standard block for distance and beam angle, a sensitivity block that matches the parts inspected, and step blocks for thickness work. Phased array adds its own block. Material, thickness and reflector type matter more than the brand on the case.",
  "offer": "inspection",
  "handoff": "Outside help is useful when a procedure calls for a reference block that nobody on site can specify from the governing code, or when a Level III has to approve a substitute block.",
  "sections": [
    {
      "heading": "Start from the procedure, not the catalogue",
      "html": "\u003cp>This guide is for the person who signs the purchase request for an ultrasonic testing (UT) group. The safe order of work is simple. Read each written procedure, list every block it names, then buy that list. A block that no procedure calls for sits on a shelf. A missing one stops a job.\u003c/p>\u003cp>Ultrasonic blocks do three different things, and buyers often mix them up. A standardisation block checks the instrument and probe: time base, beam exit point, refracted angle and resolution. A sensitivity block, often called a basic calibration or reference block, sets the gain against a known reflector in material like the part. A step block sets zero and velocity for thickness gauging.\u003c/p>\u003ctable>\u003ccaption>Which block answers which question\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question on the job\u003c/th>\u003cth>Block family\u003c/th>\u003cth>What it cannot tell you\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Is the screen distance right and where does the beam leave the wedge?\u003c/td>\u003ctd>IIW type (ISO 2400 block No. 1 is the common reference)\u003c/td>\u003ctd>Whether your sensitivity suits the part\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Can a small angle probe be set up in the field?\u003c/td>\u003ctd>Small block such as ISO 7963 block No. 2 or a miniature angle beam block\u003c/td>\u003ctd>Fine resolution or linearity\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What echo height should count at this depth?\u003c/td>\u003ctd>Procedure-specific block with drilled holes or notches\u003c/td>\u003ctd>Anything about a different alloy or thickness range\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is the wall reading true?\u003c/td>\u003ctd>Step block in the same alloy\u003c/td>\u003ctd>Behaviour on a pitted or coated surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Are the array elements and delay laws working?\u003c/td>\u003ctd>ISO 19675 type phased array block\u003c/td>\u003ctd>Acceptance of any indication\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Read the reflector before you read the price list",
      "html": "\u003cp>The reflector machined into a block decides what the echo means. A side-drilled hole (SDH) is a hole running parallel to the scan surface. It reflects the same way from any beam angle, which makes it convenient for building a distance amplitude correction (DAC) curve or time corrected gain (TCG) set-up. A flat-bottom hole (FBH) is a disc facing the beam and is mostly used with straight beams. A notch is a surface slot that imitates a crack open to the inside or outside face, and it is the usual reference for pipe and thin plate.\u003c/p>\u003ctable>\u003ccaption>Reflector types compared\u003c/caption>\u003cthead>\u003ctr>\u003cth>Reflector\u003c/th>\u003cth>Good for\u003c/th>\u003cth>Watch for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Side-drilled hole\u003c/td>\u003ctd>Angle beam DAC and TCG at several depths\u003c/td>\u003ctd>Hole position must let each leg of the beam reach it cleanly\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flat-bottom hole\u003c/td>\u003ctd>Straight beam sensitivity on plate, bar and forgings\u003c/td>\u003ctd>A tilted probe or hole bottom changes amplitude sharply\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Surface notch\u003c/td>\u003ctd>Surface-breaking flaws and thin sections\u003c/td>\u003ctd>Depth tolerance and orientation must be certified\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Radius\u003c/td>\u003ctd>Range setting with angle probes\u003c/td>\u003ctd>Not a sensitivity reference by itself\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Hole sizes, notch depths and block thickness ranges come from the governing code or specification, not from habit. ASME Section V Article 4, ASTM E164 and the product standards each set their own rules. Copy the drawing requirement into the order.\u003c/p>"
    },
    {
      "heading": "Material match, with the arithmetic",
      "html": "\u003cp>Sound speed differs between alloys, and a block in the wrong material carries that difference into every reading. Published longitudinal velocities are close to 5920 metres per second for carbon steel and about 5740 for some austenitic stainless grades. Treat these as typical values and verify your own material.\u003c/p>\u003cp>Example, with illustrative figures. A gauge is set on carbon steel at 5920 m/s and then used on stainless at 5740 m/s without resetting. The true wall is 10.00 mm. The gauge measures time, then multiplies by the speed it was told. The display reads 10.00 multiplied by 5920 divided by 5740, which is 10.31 mm. The error is about three percent and it reads thick, which is the unsafe direction for a corrosion survey.\u003c/p>\u003cp>Angle beams move too. Take a wedge velocity of 2337 m/s and a wedge cut to give 60 degrees in steel with a shear velocity of 3230 m/s. The incident angle is then about 38.8 degrees. Put the same wedge on a material with a shear velocity of 3120 m/s and Snell's law gives a refracted angle of about 56.8 degrees. A defect plotted at 60 degrees would be placed at the wrong depth and offset.\u003c/p>\u003cul>\u003cli>Ask for the block in the same material specification or material group as the part, as the procedure defines it.\u003c/li>\u003cli>State the heat treatment and product form, such as plate, pipe or forging.\u003c/li>\u003cli>Curved parts usually need a curved block within the range the code allows.\u003c/li>\u003cli>Surface finish should resemble the scanning surface, or the procedure should include a transfer correction.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Temperature belongs in the block plan",
      "html": "\u003cp>Steel slows as it warms. Evident's high temperature guidance gives a rule of thumb of about one percent per 55 °C of rise, with the exact value depending on alloy. Store the step block near the parts it serves, or let both settle to a similar temperature before zeroing. For hot piping, set velocity on a sample of the same material at the working temperature, or apply a documented correction.\u003c/p>\u003cp>Code procedures also limit how far the block temperature may differ from the part during examination. Look up that limit in the edition you work to and record both temperatures on the sheet.\u003c/p>"
    },
    {
      "heading": "Phased array needs a little more",
      "html": "\u003cp>A phased array (PAUT) unit fires many elements with timed delays. A block for it has to confirm things a single crystal never raises: that each element responds, that sensitivity is even across the sector, and that the wedge delay is right at every angle. ISO 19675 specifies the dimensions, material and manufacture of a steel calibration block for this technique. BSI lists BS EN ISO 19675:2024 as the current edition.\u003c/p>\u003cp>A standard block does not replace the procedure block. Keep both on the order. If the work is on a thick weld, check that the block offers holes deep enough to cover the whole search depth. For probe choices that drive block thickness, see \u003ca href=\"/reviews/phased-array-probe-buying-guide-frequency-and-aperture\">the phased array probe guide\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Wording for the purchase order",
      "html": "\u003cp>Most disputes over a new block start with a vague line such as \"one calibration block, steel\". Put the facts in the order so the supplier can quote the right thing and the inspector can reject the wrong one.\u003c/p>\u003ctable>\u003ccaption>Fields to state on every block order\u003c/caption>\u003cthead>\u003ctr>\u003cth>Field\u003c/th>\u003cth>Example entry (illustrative)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Standard and drawing\u003c/td>\u003ctd>Procedure UT-07 rev 2, block drawing B-3\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Material\u003c/td>\u003ctd>Carbon steel plate, same material group as the vessel shell\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thickness and curvature\u003c/td>\u003ctd>38 mm flat\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reflectors\u003c/td>\u003ctd>Side-drilled holes at quarter, half and three-quarter depth, sizes per the drawing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Documents wanted\u003c/td>\u003ctd>Material certificate and dimensional report with serial number\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Marking\u003c/td>\u003ctd>Permanent serial, material and standard stamped clear of scan surfaces\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Receipt inspection and care",
      "html": "\u003cp>Check a new block before it enters service. This takes under an hour and protects every reading that follows.\u003c/p>\u003col>\u003cli>Match the serial number on the block to both certificates.\u003c/li>\u003cli>Measure overall thickness and width with a calibrated caliper or micrometer.\u003c/li>\u003cli>Check hole positions with pins and a height gauge, or send the block to a dimensional laboratory if the drawing tolerance is tight.\u003c/li>\u003cli>Scan the block and look for unexpected echoes from laminations or inclusions.\u003c/li>\u003cli>Record a baseline screen capture for each reflector with the probe and settings noted.\u003c/li>\u003c/ol>\u003cp>In service, dry steel blocks after use, oil them lightly and plug drilled holes so couplant does not pool inside. Never grind a scratched scanning face without re-certifying the block. A hired kit should arrive with its blocks listed by serial; the \u003ca href=\"/guides/rented-ndt-kit-handover-record-reconciliation\">rental handover reconciliation guide\u003c/a> shows how to close that loop.\u003c/p>"
    },
    {
      "heading": "Substitutes, transfer corrections and borrowed blocks",
      "html": "\u003cp>Sooner or later the exact block is not available. A technician is on a platform with a 22 mm reference block and a 25 mm part, or a client hands over a block of unknown origin and asks for it to be used. Treat each case as a written technical question, not a shrug.\u003c/p>\u003cp>First, ask what the block is being used to establish. A range setting survives a thickness difference far better than a sensitivity setting does. Second, ask what the code says about the permitted difference in thickness, curvature and material. Third, decide whether a transfer correction can close the gap. That correction is a measured comparison of signal between block and part, and it accounts for surface and attenuation, not for a wrong reflector.\u003c/p>\u003ctable>\u003ccaption>Judging a proposed substitute\u003c/caption>\u003cthead>\u003ctr>\u003cth>What differs\u003c/th>\u003cth>Likely effect\u003c/th>\u003cth>Reasonable response\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Surface finish only\u003c/td>\u003ctd>Less energy into the part\u003c/td>\u003ctd>Measure and apply a transfer correction\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Curvature, block flat and part round\u003c/td>\u003ctd>Contact and beam spread change\u003c/td>\u003ctd>Obtain a curved block if outside the code range\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alloy group\u003c/td>\u003ctd>Velocity and attenuation change\u003c/td>\u003ctd>Do not use for sensitivity; get the right material\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reflector type, notch for drilled hole\u003c/td>\u003ctd>A different reference level altogether\u003c/td>\u003ctd>Needs procedure change and approval\u003c/td>\u003c/tr>\u003ctr>\u003ctd>No serial or certificate\u003c/td>\u003ctd>Nothing can be traced\u003c/td>\u003ctd>Use for practice only\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Label practice blocks clearly and store them apart. A surprising number of field errors start with an offcut that looked official.\u003c/p>"
    },
    {
      "heading": "Keeping the block register",
      "html": "\u003cp>A register is the cheapest part of the system and the first thing an auditor or client asks to see. One line per block is enough: serial number, material, thickness, reflectors, certificate references, owner, location, last check and condition. Add a photograph of each scanning face so later damage is obvious.\u003c/p>\u003ctable>\u003ccaption>Example register lines (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Serial\u003c/th>\u003cth>Block\u003c/th>\u003cth>Checked\u003c/th>\u003cth>Note\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>CB-014\u003c/td>\u003ctd>38 mm plate, three drilled holes\u003c/td>\u003ctd>March\u003c/td>\u003ctd>Light surface rust removed, echoes unchanged\u003c/td>\u003c/tr>\u003ctr>\u003ctd>CB-021\u003c/td>\u003ctd>Five step carbon steel\u003c/td>\u003ctd>March\u003c/td>\u003ctd>Smallest step worn; measured and updated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>CB-030\u003c/td>\u003ctd>Notched pipe segment\u003c/td>\u003ctd>Not yet\u003c/td>\u003ctd>Quarantined: certificate missing\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Tie the register to the calibration sheets by serial number. If a block later proves wrong, that link tells you which reports used it and which parts may need a second look. Decide in advance who reviews that list and how the client is told.\u003c/p>"
    },
    {
      "heading": "Curved parts: when a flat block is not enough",
      "html": "\u003cp>Pipe and vessel work raises a geometry question that plate work never does. A flat wedge on a curved surface touches along a line or at two edges, so the beam leaves at a slightly different place and angle, and some energy never enters. A flat block hides this, because on the block the contact is perfect.\u003c/p>\u003cp>Decide at the quoting stage which diameters the group will examine. List them, then let the code rule group them into the fewest reference blocks and wedge contours it permits.\u003c/p>\u003cp>Example, illustrative: a 30 mm wide flat wedge placed across a pipe of 200 mm outside diameter leaves a gap at each edge of about 100 minus the square root of 100 squared less 15 squared, which is 1.1 mm. On a 600 mm diameter the same sum gives about 0.4 mm. The first clearly needs a contoured shoe and probably a curved reference piece; the second may pass, depending on the limit your procedure states.\u003c/p>\u003cul>\u003cli>Cut curved reference pieces from pipe of known material and heat treatment.\u003c/li>\u003cli>Put notches or holes both inside and outside where the procedure asks for both.\u003c/li>\u003cli>Mark which wedge contour belongs to which block.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "A starter set, and when to stop",
      "html": "\u003cp>Example: a small shop doing carbon steel weld examination and wall thickness surveys might list an IIW type block, a small field block, one procedure reference block for each thickness range it actually examines, and a step block spanning the walls it surveys. Adding stainless work means a second step block and a second reference block, not a correction factor typed from memory.\u003c/p>\u003cp>Do not buy for work you have not won. Hire or borrow a special block for a one-off job, provided its certificates travel with it. Substituting one block for another is a technical decision for the Level III named in your written practice, and it should be written down.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can one IIW block serve every ultrasonic job?",
      "a": "No. It checks range, exit point and angle well, but it does not set acceptance sensitivity for your part. The procedure block does that."
    },
    {
      "q": "Does a stainless part need a stainless block?",
      "a": "Usually the procedure asks for the same material group, because velocity, attenuation and grain structure all differ. Read the clause before ordering."
    },
    {
      "q": "How often should a block be recertified?",
      "a": "Follow your quality system and any contract clause. Recheck sooner after a drop, corrosion, grinding or an unexplained shift in a reference echo."
    },
    {
      "q": "Is a dimensional report needed as well as a material certificate?",
      "a": "Yes in practice. The material certificate says what the metal is, while the dimensional report shows the reflectors sit where the drawing puts them."
    },
    {
      "q": "Can a block be made in our own machine shop?",
      "a": "It can, if the shop can hold the drawing tolerances and prove them. Keep the material traceability and have the measurements recorded by someone other than the machinist."
    }
  ],
  "related": [
    "/reviews/phased-array-probe-buying-guide-frequency-and-aperture",
    "/reviews/ut-couplant-glycerin-vs-gel-vs-paste-when-each-fits",
    "/ultrasonic",
    "/guides/ndt-equipment-demo-checklist"
  ],
  "references": [
    {
      "label": "BSI: BS EN ISO 19675:2024, PAUT calibration block",
      "url": "https://knowledge.bsigroup.com/products/non-destructive-testing-ultrasonic-testing-specification-for-a-calibration-block-for-phased-array-testing-paut-1"
    },
    {
      "label": "Evident: ultrasonic test and reference blocks",
      "url": "https://ims.evidentscientific.com/en/probes/single-and-dual-element/test-blocks"
    },
    {
      "label": "Evident: high temperature ultrasonic testing",
      "url": "https://ims.evidentscientific.com/en/applications/high-temperature-ultrasonic-testing"
    }
  ],
  "modified": "2027-01-01"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-equipment-reviews.vercel.app/reviews/calibration-blocks-buying-guide-2026" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-equipment-reviews.vercel.app/reviews/calibration-blocks-buying-guide-2026", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
