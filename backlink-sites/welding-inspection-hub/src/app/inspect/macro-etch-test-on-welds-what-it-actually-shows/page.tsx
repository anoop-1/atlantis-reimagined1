// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "welding-inspection-hub",
  "path": "/inspect/macro-etch-test-on-welds-what-it-actually-shows",
  "title": "Macro-Etch Test on Welds: What It Shows and Misses",
  "description": "What a weld macro-etch shows: penetration, fusion, leg and throat size, bead sequence and dilution. How to cut, polish, etch, measure and report one well.",
  "h1": "The macro-etch test on welds: what one polished slice can tell you",
  "summary": "A macro-etch shows the shape of a weld at one cut: fusion to the root and side walls, bead sequence, heat-affected zone, leg and throat size, and flaws that the cut happens to cross. It does not show strength, toughness or the condition of the rest of the weld. Its value depends on where you cut and how well you prepare the surface.",
  "offer": "consulting",
  "handoff": "Use an independent laboratory or witness when the macro supports a procedure qualification, a dispute over weld size, or a decision about production already shipped.",
  "sections": [
    {
      "heading": "What you will see on the slice",
      "html": "\u003cp>Cut across a weld, polish the face and wipe it with a suitable acid. The weld metal, the heat-affected zone and the parent metal react at different rates, and a pattern appears that you can read by eye or with a low-power lens. This page is for a welding inspector who has to witness, judge or request that test.\u003c/p>\u003ctable>\u003ccaption>What the macro shows, and how far to trust it\u003c/caption>\u003cthead>\u003ctr>\u003cth>Feature\u003c/th>\u003cth>Visible?\u003c/th>\u003cth>Trust it for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Root fusion on a fillet or groove\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>This cut only\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Side wall and inter-run fusion\u003c/td>\u003ctd>Usually, if the finish is fine enough\u003c/td>\u003ctd>This cut only\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Leg length, throat, convexity\u003c/td>\u003ctd>Yes, measurable\u003c/td>\u003ctd>This cut, if it was square to the weld\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bead count and sequence\u003c/td>\u003ctd>Usually\u003c/td>\u003ctd>Comparison with the procedure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heat-affected zone width\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>Shape and symmetry\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pores, slag, larger cracks\u003c/td>\u003ctd>If the cut crosses them\u003c/td>\u003ctd>Presence, not absence elsewhere\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hardness, strength, toughness\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Needs mechanical tests\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fine cracks and grain-scale phases\u003c/td>\u003ctd>Rarely\u003c/td>\u003ctd>Needs a microscope\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last column is the point. One slice through a 600 mm weld looks at one plane. A clean macro says \"fused here\". It never says \"fused everywhere\".\u003c/p>"
    },
    {
      "heading": "Macro, micro and nick-break are different questions",
      "html": "\u003cp>A \u003cstrong>macro\u003c/strong> is viewed by eye or at low magnification, commonly up to about ten times. It is about geometry and gross soundness. A \u003cstrong>micro\u003c/strong> needs a finer polish and a microscope. It is about grain structure, phases and very small cracks. A \u003cstrong>nick-break\u003c/strong> splits the weld open along its length, and shows trapped slag and pores over an area instead of a line.\u003c/p>\u003cp>Choose by asking what would change your decision. If the argument is \"did the fillet reach the corner?\", a macro settles it for that position. If the argument is \"is the HAZ too hard?\", request a hardness traverse on the same section. If the argument is \"is there porosity along the run?\", the macro is the weakest tool of the three.\u003c/p>"
    },
    {
      "heading": "Choose the cut before you choose the saw",
      "html": "\u003cp>Location causes more bad conclusions than polishing does. Mark the cut on the part and photograph it before anyone starts a machine.\u003c/p>\u003cul>\u003cli>\u003cstrong>For a welder or procedure test\u003c/strong>, use the positions in the governing standard. Do not shift them to avoid an ugly start or stop.\u003c/li>\u003cli>\u003cstrong>For a production process check\u003c/strong>, cut at the place most likely to be cold: the first weld of the run, a start, a corner or the thicker side of a joint.\u003c/li>\u003cli>\u003cstrong>For a failure enquiry\u003c/strong>, let the investigator choose. Cutting can destroy the fracture face.\u003c/li>\u003cli>\u003cstrong>For a disputed weld size\u003c/strong>, take at least three cuts. A single thin place may be a local dip, and a single good place may hide a trend.\u003c/li>\u003c/ul>\u003cp>Keep the cut square to the weld axis. A slanted cut stretches everything in one direction. At 20 degrees off square, a 6.0 mm leg measured in the stretched direction reads 6.0 / cos 20 = 6.4 mm. That is enough to turn a reject into an accept.\u003c/p>\u003cp>Mark both halves, with an arrow for weld direction. Label the side that will be polished. After etching, two unlabelled coupons look remarkably alike.\u003c/p>"
    },
    {
      "heading": "Prepare the face so the etch tells the truth",
      "html": "\u003ch3>Cutting and grinding\u003c/h3>\u003cp>Use a cooled saw or abrasive cutter. A torch or a dry disc overheats the face and creates a false HAZ. Remove the cut-damaged layer, then grind through successively finer papers. Turn the sample a quarter turn at each step, so that you can see when the earlier scratches have gone. For a simple size check, a fine paper finish may be enough. To see thin fusion lines, go finer.\u003c/p>\u003ch3>Etching\u003c/h3>\u003cp>The etchant depends on the metal. Dilute nitric acid in alcohol is common for carbon steel at room temperature. Stainless steels, aluminium and nickel alloys need other reagents, some of them far more hazardous. ASTM E340 is a standard practice for macroetching metals and alloys. Take the solution, temperature and time from it or from the laboratory's own method, not from a forum post.\u003c/p>\u003cp>Acid work needs eye protection, gloves, ventilation and a rinse station. Add acid to the other liquid as the safety sheet instructs, never the reverse. Alcohol mixtures are flammable. Follow local rules for storage and waste.\u003c/p>\u003cp>Etch lightly, look, then etch again if required. An over-etched face goes dark and hides fine lines. Rinse, dry with alcohol and warm air, and photograph soon, because carbon steel starts to rust within minutes. A coat of clear lacquer keeps it for later.\u003c/p>\u003ctable>\u003ccaption>False readings from poor preparation\u003c/caption>\u003cthead>\u003ctr>\u003cth>What you see\u003c/th>\u003cth>What it may be\u003c/th>\u003cth>How to check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Thin dark line along the bevel\u003c/td>\u003ctd>Lack of fusion, or an etched fusion boundary\u003c/td>\u003ctd>Repolish and view unetched; a real gap remains\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Round dark dots\u003c/td>\u003ctd>Pores, or pits from over-etching\u003c/td>\u003ctd>Repolish lightly and compare\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Smooth face with no root line\u003c/td>\u003ctd>Smeared metal covering a gap\u003c/td>\u003ctd>Finer polish with light pressure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wide pale band on one side\u003c/td>\u003ctd>HAZ, or heat from cutting\u003c/td>\u003ctd>Look for the same band away from the weld\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stain running from a hole\u003c/td>\u003ctd>Trapped acid in a crack or pore\u003c/td>\u003ctd>Rinse, dry, look again under a lens\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Measure a fillet correctly",
      "html": "\u003cp>Use a scale in the photograph or a calibrated viewer. Write down the scale each time. Example, with illustrative numbers: on a printed photo, 10 mm of the scale bar measures 42 mm, so the enlargement is 4.2 times. A leg that measures 31.5 mm on the print is 31.5 / 4.2 = 7.5 mm on the part.\u003c/p>\u003cp>For an unequal fillet on a square corner, the theoretical throat comes from the triangle inside the legs.\u003c/p>\u003ctable>\u003ccaption>Example: throat of an unequal fillet\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Legs measured on the macro\u003c/td>\u003ctd>9.0 mm and 7.5 mm\u003c/td>\u003ctd>Given\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Product of the legs\u003c/td>\u003ctd>9.0 x 7.5\u003c/td>\u003ctd>67.5\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sloping face\u003c/td>\u003ctd>Square root of (81 + 56.25)\u003c/td>\u003ctd>11.72 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Theoretical throat\u003c/td>\u003ctd>67.5 / 11.72\u003c/td>\u003ctd>5.76 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Throat if both legs were 9.0 mm\u003c/td>\u003ctd>0.707 x 9.0\u003c/td>\u003ctd>6.36 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Reporting \"9 mm fillet\" would overstate the throat by 0.6 mm. For a concave face, the real throat is smaller again, so measure it from the root to the face directly. Root penetration beyond the corner can add effective throat, but only if the design code allows it to be counted and the procedure shows that it is repeatable.\u003c/p>"
    },
    {
      "heading": "Read bead sequence and dilution",
      "html": "\u003cp>Compare the bead count with the procedure. A drawing showing six passes and a macro showing three wide ones means the arc energy was probably different too. Look at tie-in between beads, at the last bead's position on the toe, and at whether both sides of a double joint overlap.\u003c/p>\u003cp>Dilution is the share of the weld that came from melted parent metal. It matters for dissimilar joints and overlay. Trace the original joint outline on the photo. Then measure the melted parent area and the added filler area. Example: 18 square millimetres of melted parent and 42 of filler give 18 / (18 + 42) = 30 percent dilution. The figure is an estimate, because the original edge has to be inferred. State how it was traced.\u003c/p>"
    },
    {
      "heading": "Decide what a finding means",
      "html": "\u003cp>Judge the section against the standard that called for it. Structural, pressure and pipeline codes do not share one macro table. They differ on how many sections are needed, whether a small root gap is tolerated and how fillet leg difference is limited. Look up the current edition of the code in the contract, for example \u003ca href=\"/standards\">AWS D1.1\u003c/a> for many structural steel jobs.\u003c/p>\u003cp>When a macro shows \u003ca href=\"/defects\">lack of fusion\u003c/a>, resist two temptations. The first is to cut a second sample a few centimetres away and keep the better one. The second is to reject only the coupon. Take these steps instead.\u003c/p>\u003col>\u003cli>Keep the failed section and both halves.\u003c/li>\u003cli>Hold production made with the same settings since the last good check.\u003c/li>\u003cli>Compare arc settings, torch angle, joint cleanliness and fit-up with the approved procedure.\u003c/li>\u003cli>Examine retained product with a method that can cover its length, such as \u003ca href=\"/ndt-methods\">ultrasonic testing\u003c/a> where the joint suits it.\u003c/li>\u003cli>Correct the cause, make a new sample and cut at the same relative position.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "How often to take a macro in production",
      "html": "\u003cp>Some robot and series production lines cut a sample every shift or after each tool change. There is no single right interval. Link it to how much product you are ready to hold if the next one fails. Example: a cell makes 60 parts a shift. One macro per shift puts up to 60 parts at risk. A macro at start, middle and end cuts the exposed batch to about 30, for two more sacrificed parts. The engineer picks the balance; the inspector should make it visible.\u003c/p>\u003cp>Trend the measurements as well. Root penetration of 1.8, 1.6, 1.3 and 1.0 mm over four shifts may all pass. The direction deserves attention before the fifth.\u003c/p>"
    },
    {
      "heading": "What to write in the report",
      "html": "\u003cul>\u003cli>Part, joint number, procedure and revision, welder or robot.\u003c/li>\u003cli>Cut location and orientation, with a photograph taken before cutting.\u003c/li>\u003cli>Preparation finish, reagent, time and temperature.\u003c/li>\u003cli>Viewing magnification and scale reference.\u003c/li>\u003cli>Measurements with locations drawn on the image.\u003c/li>\u003cli>Flaws seen, with size and position.\u003c/li>\u003cli>Standard and edition used for judgement, and the result.\u003c/li>\u003cli>Names of the examiner and any witness, with date.\u003c/li>\u003cli>Where the section is stored and for how long.\u003c/li>\u003c/ul>\u003cp>A photograph without a scale bar is an illustration, not a record, because nobody can check the size afterwards. So is a sentence such as \"macro satisfactory\" with no location.\u003c/p>"
    },
    {
      "heading": "Where the method stops",
      "html": "\u003cp>A macro cannot prove that a procedure gives enough strength or ductility. Tensile and bend tests do that. It cannot show whether hydrogen cracking will start tomorrow, and it may miss a crack that lies parallel to the cut face. It also consumes the part, which is why it belongs on test pieces, run-off plates and sampled products.\u003c/p>\u003cp>Used well, it is still one of the quickest ways to correct a weld setting. The welder sees the root, the sides and the bead sequence on one small surface. Show it to the person who made it. Ten minutes at the bench with the etched section often fixes what a month of rejection slips did not.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a macro-etch destructive?",
      "a": "Yes. The part must be cut to expose a full section. A surface can be polished and etched in place to show the edges of a weld, but that does not reveal penetration or root fusion."
    },
    {
      "q": "What magnification should be used?",
      "a": "Low power, often from unaided viewing up to about ten times. Follow the figure in the governing standard, since some state one. If you need more enlargement to decide, you may be asking a microscopy question."
    },
    {
      "q": "Can a macro replace bend tests for a welder?",
      "a": "Some codes accept macro sections for certain fillet or special joints, while others require bends, fracture tests or volumetric examination. The substitution must be written in the code. An inspector cannot agree to it informally."
    },
    {
      "q": "Why does the HAZ look wider on one side?",
      "a": "The plates may differ in thickness or grade, the arc may have been offset, or the cut may be slanted. Check the cut angle first, then the joint set-up, before blaming the welder."
    },
    {
      "q": "How should etched samples be stored?",
      "a": "Neutralise and rinse them, dry them fully, coat the face with clear lacquer and keep them in a dry labelled bag. Photograph before storage, because the coating will not last forever."
    },
    {
      "q": "Does a dark line at the root always mean rejection?",
      "a": "No. It may be an etched boundary, a permitted unfused land in a partial penetration joint, or a true gap. Repolish, look again without etching, and compare with the drawing and code."
    }
  ],
  "related": [
    "/inspect/weld-procedure-qualification-record-pqr-from-zero",
    "/inspect/gtaw-vs-gmaw-process-influence-on-weld-quality",
    "/defects",
    "/standards"
  ],
  "references": [
    {
      "label": "ASTM E340-23, Standard Practice for Macroetching Metals and Alloys",
      "url": "https://store.astm.org/e0340-23.html"
    },
    {
      "label": "Open Washington Pressbooks, welding college text, Soundness: Macro-Etch Test",
      "url": "https://openwa.pressbooks.pub/lwtechweldingpipe/?p=103"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://welding-inspection-hub.vercel.app/inspect/macro-etch-test-on-welds-what-it-actually-shows" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://welding-inspection-hub.vercel.app/inspect/macro-etch-test-on-welds-what-it-actually-shows", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
