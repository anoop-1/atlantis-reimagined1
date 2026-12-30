// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "manufacturing-ndt-quality",
  "path": "/practices/inline-ut-on-tube-mills-defect-detection",
  "title": "Inline UT on Tube Mills: What It Catches and Misses",
  "description": "What inline ultrasonic testing detects on welded and seamless tube, what gets past it, and how to set notches, speed, seam tracking and reject marking.",
  "h1": "Inline Ultrasonic Testing on Tube Mills: What It Catches, What It Misses",
  "summary": "Inline ultrasonic testing on a tube mill reliably finds longitudinal reflectors such as lack of fusion, hook cracks and trim faults when they are as reflective as the reference notch. It can pass a tight cold weld that reflects little sound. Treat it as fast process control, and keep flattening tests, metallography and a final test after sizing and pressure testing.",
  "offer": "inspection",
  "handoff": "A mill may want outside help to review a system set-up against the product standard, to check suspect tube by hand with ultrasonic testing, or to give a second opinion on disputed seam indications.",
  "sections": [
    {
      "heading": "The short answer for a mill quality manager",
      "html": "\u003cp>An inline ultrasonic system does two jobs. It warns the welder operator that the process is drifting, and it marks lengths that contain reflectors above a set level. Those jobs need different settings. The first wants a sensitive trend display. The second wants a stable alarm, a proven delay to the marker and a rule for every reject.\u003c/p>\u003cp>Problems start when one alarm is asked to do both, or when an inline pass is sold as proof of weld strength. Ultrasonic testing, or UT, measures reflected sound. It does not measure bond strength. Electric resistance welded (ERW) tube can contain a joint with thin oxide and poor toughness that returns a small echo.\u003c/p>\u003ctable>\u003ccaption>What an inline seam test sees on ERW tube\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>How it forms\u003c/th>\u003cth>Inline UT response\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Open lack of fusion\u003c/td>\u003ctd>Low heat, low squeeze, strip edges not parallel\u003c/td>\u003ctd>Strong when it lies along the weld plane and is as deep as the reference\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cold weld with contact\u003c/td>\u003ctd>Edges forged together with little bonding\u003c/td>\u003ctd>Weak or variable; a clean, tight interface may pass\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrator (trapped oxide)\u003c/td>\u003ctd>Oxide not squeezed out of the weld\u003c/td>\u003ctd>Seen when large or grouped; small isolated ones can be lost\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hook crack\u003c/td>\u003ctd>Strip inclusions turned upward at the squeeze\u003c/td>\u003ctd>Often good, but inclined face favours one beam direction\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lamination near the edge\u003c/td>\u003ctd>Rolled-in fault in the strip\u003c/td>\u003ctd>Needs a straight beam; angle beams may show little\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scarfing gouge or bead left on\u003c/td>\u003ctd>Trim tool wear, chatter or loss\u003c/td>\u003ctd>Seen as thickness change or a false seam alarm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stitching or pin holes\u003c/td>\u003ctd>Unstable welding power\u003c/td>\u003ctd>Depends on pulse spacing at line speed\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Where the test head sits changes the result",
      "html": "\u003cp>A mill has several possible test points. Each sees a different product.\u003c/p>\u003cp>\u003cstrong>Soon after welding and trimming.\u003c/strong> The feedback is quick. The operator learns of a fault while the coil is still running. The tube may still be hot, the inside may hold trim swarf, and the weld has not been sized. Hot metal affects coupling water, probe life and sound velocity.\u003c/p>\u003cp>\u003cstrong>After cooling, before the cut-off.\u003c/strong> This is the usual position. Temperature is steadier and the seam is close to where the forming section left it. The tube is still continuous, so there are no end effects.\u003c/p>\u003cp>\u003cstrong>Off line, on finished lengths.\u003c/strong> The tube has been sized, straightened, heat treated and perhaps pressure tested. A crack opened by those steps exists now and did not exist earlier. End zones become a problem because probes must land and lift off, leaving a short untested length that needs hand testing or cropping.\u003c/p>\u003cp>Many product standards care about the last point more than the first. Read the clause that says when the test of record takes place. An inline result obtained before heat treatment or the hydrostatic test may be good process control and still not satisfy the order. The \u003ca href=\"/automation\">automation page\u003c/a> lists other stages where a test head can be fitted.\u003c/p>"
    },
    {
      "heading": "Know what the standards ask for, and what they leave open",
      "html": "\u003cp>ASTM E273 is a practice for the weld zone of welded pipe and tube. It describes contact and unfocused immersion methods for outside diameters of 2 in. (50 mm) and larger, with walls from 1/8 in. to 1-1/16 in. (3 mm to 27 mm) Focused immersion and phased array may go beyond that range. It calls for examining the weld from both sides, and for beads to be trimmed or rolled where they would give false reflections. It sets no acceptance limits. Buyer and mill must do that.\u003c/p>\u003cp>ISO 10893-11 deals with automated ultrasonic testing of the weld seam in steel tubes. API 5L covers line pipe and has its own reference reflectors. A 2026 technical paper from the equipment maker Karl Deutsch, on phased array testing of ERW tube, cites all three documents. It reports longitudinal notches called N5 and N10 and a 3.2 mm hole as the reference reflectors used.\u003c/p>\u003ctable>\u003ccaption>Example: notch depth for a percentage-of-wall notch\u003c/caption>\u003cthead>\u003ctr>\u003cth>Wall\u003c/th>\u003cth>5% notch\u003c/th>\u003cth>10% notch\u003c/th>\u003cth>12.5% wall loss for comparison\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>4.0 mm\u003c/td>\u003ctd>0.20 mm\u003c/td>\u003ctd>0.40 mm\u003c/td>\u003ctd>0.50 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6.4 mm\u003c/td>\u003ctd>0.32 mm\u003c/td>\u003ctd>0.64 mm\u003c/td>\u003ctd>0.80 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>9.5 mm\u003c/td>\u003ctd>0.48 mm\u003c/td>\u003ctd>0.95 mm\u003c/td>\u003ctd>1.19 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>12.7 mm\u003c/td>\u003ctd>0.64 mm\u003c/td>\u003ctd>1.27 mm\u003c/td>\u003ctd>1.59 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The arithmetic is only wall times percentage. Standards add minimum and maximum depths, widths and lengths, so check the text before ordering a reference tube.\u003c/p>\u003cp>A notch is a clean machined slot at right angles to the surface. Real seam faults are rough, inclined, partly closed or filled with oxide. An alarm set at notch height means \"reflects at least this much\". It does not mean \"at least this deep\". Keep that sentence next to the display.\u003c/p>"
    },
    {
      "heading": "Check that the beam reaches the inside surface",
      "html": "\u003cp>Angle beams in tube travel round the wall by skipping between the outside and inside surfaces. In thick-walled small tube, a beam that is too shallow never touches the inside. It passes from outside to outside, and an inside notch goes unseen.\u003c/p>\u003cp>The limit follows from geometry. The sine of the largest useful refracted angle equals 1 minus twice the wall divided by the outside diameter.\u003c/p>\u003ctable>\u003ccaption>Largest refracted angle that still reaches the inside surface\u003c/caption>\u003cthead>\u003ctr>\u003cth>Outside diameter\u003c/th>\u003cth>Wall\u003c/th>\u003cth>1 - 2t/D\u003c/th>\u003cth>Largest angle\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>50 mm\u003c/td>\u003ctd>3 mm\u003c/td>\u003ctd>0.88\u003c/td>\u003ctd>61.6 degrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>60 mm\u003c/td>\u003ctd>6 mm\u003c/td>\u003ctd>0.80\u003c/td>\u003ctd>53.1 degrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>50 mm\u003c/td>\u003ctd>8 mm\u003c/td>\u003ctd>0.68\u003c/td>\u003ctd>42.8 degrees\u003c/td>\u003c/tr>\u003ctr>\u003ctd>40 mm\u003c/td>\u003ctd>10 mm\u003c/td>\u003ctd>0.50\u003c/td>\u003ctd>30.0 degrees\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A 45 degree shear beam works for the first two tubes. It misses the inside surface of the third. The crossover for 45 degrees is a wall-to-diameter ratio of about 0.146. Beyond that, the set-up needs a smaller shear angle, and longitudinal waves may then travel in the wall at the same time. That is specialist work and needs proof on a tube with inside and outside notches.\u003c/p>\u003cp>Beam direction counts as well. Test the seam from both sides in the clockwise and anticlockwise directions. A hook crack leaning away from one probe faces the other. Add a straight beam where strip-edge laminations matter.\u003c/p>"
    },
    {
      "heading": "Match pulse rate to line speed",
      "html": "\u003cp>An inline system samples the tube. If the mill speeds up and the pulse rate stays fixed, the samples spread apart and short faults fall between them.\u003c/p>\u003cp>\u003cstrong>Example, illustrative figures.\u003c/strong> The aim is at least three pulses from each beam on a 3.2 mm target. The largest pitch is 3.2 / 3 = 1.07 mm. A phased array unit fires 2,000 pulses per second and shares them between four beam laws, so each law gets 500.\u003c/p>\u003cul>\u003cli>Maximum speed: 500 x 1.0667 = 533 mm per second.\u003c/li>\u003cli>In mill terms: 533 x 60 / 1,000 = 32 m per minute.\u003c/li>\u003cli>With eight laws, each law gets 250 pulses, and the limit falls to 16 m per minute.\u003c/li>\u003c/ul>\u003cp>Beam width gives some help and electronics take some away, because alarm logic may ask for several hits in a row before it reacts. That filter removes water-bubble noise. It also removes short penetrators. Record the hit count in the technique sheet, and prove it at production speed. A static check on the bench shows amplitude and nothing about sampling.\u003c/p>"
    },
    {
      "heading": "Keep the probes on the seam",
      "html": "\u003cp>The weld line wanders and rolls as the tube twists. An inline head that watches the ten o'clock position while the seam has moved to eleven is testing good strip.\u003c/p>\u003cp>There are three ways to deal with roll. An operator can steer the head by hand. A tracker can follow the bead, the heat line or a painted mark. A wide phased array scan can cover enough of the circumference to accept some movement. The Karl Deutsch paper takes the third route, with an operator joystick for larger deviation, and measures bead thickness during the same pass.\u003c/p>\u003cp>Whichever is used, write down the covered arc and the greatest roll it allows. Then test it. Rotate the reference tube off centre by the stated tolerance and confirm the notch still alarms on both sides.\u003c/p>\u003cp>\u003cstrong>Trim condition.\u003c/strong> An inside bead that is left high reflects sound from its flanks and looks like a crack. A gouge reflects as well. A thickness trace across the weld separates these from a true seam fault and warns of a worn tool. Swarf lying inside a tube gives moving, erratic echoes that do not repeat on a second pass.\u003c/p>\u003cp>\u003cstrong>Coupling.\u003c/strong> Watch a coupling signal on every channel. A blocked water line gives a quiet screen, and a quiet screen looks exactly like perfect tube. Loss of coupling must raise its own alarm and tag the length as untested.\u003c/p>"
    },
    {
      "heading": "Get the reject to the right place",
      "html": "\u003cp>Finding the fault is half the task. The marker and cut-off have to act on the same piece of tube.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> The test head is 18 m before the cut-off and the line runs at 30 m per minute. The tube takes 18 / 30 = 0.6 minutes, or 36 seconds, to arrive. If the speed changes during that time, a fixed timer marks the wrong place. An encoder counts distance instead. With an encoder error of 0.2%, the position error over 18 m is 36 mm, which sets the least margin to add each side of the mark.\u003c/p>\u003cp>Reference checks set the size of a recall. If a check fails, everything since the last good check is in doubt.\u003c/p>\u003ctable>\u003ccaption>Example: tube at risk after a failed check at 30 m per minute\u003c/caption>\u003cthead>\u003ctr>\u003cth>Interval between checks\u003c/th>\u003cth>Length to hold\u003c/th>\u003cth>12 m tubes to retest\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1 hour\u003c/td>\u003ctd>1,800 m\u003c/td>\u003ctd>150\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2 hours\u003c/td>\u003ctd>3,600 m\u003c/td>\u003ctd>300\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4 hours\u003c/td>\u003ctd>7,200 m\u003c/td>\u003ctd>600\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Those figures assume the mill ran without a stop. They explain why bundles should stay on the mill floor until the closing check is done. Product standards state a longest interval, and a shorter one is often the better bargain.\u003c/p>"
    },
    {
      "heading": "Prove the weld with tests that UT cannot replace",
      "html": "\u003cp>Because a tight cold weld can hide, the mill needs evidence of bond quality from destructive tests. Flattening, flaring, reverse bend and impact tests each load the seam in a different way. Choose them from the product standard. A polished section across the weld shows the flow lines, the squeeze and the heat pattern, and often explains an ultrasonic trend before anything is rejected.\u003c/p>\u003cp>Link the data. Plot seam amplitude against welding power, frequency, speed and squeeze position. A slow rise that stays below the alarm is a better signal than the first reject. When a trend starts, cut a section from that length even though it passed.\u003c/p>\u003cp>Published work on old seams supports the caution. A report for the US pipeline regulator PHMSA compared field techniques on ERW pipe. It noted that cold welds and hook cracks can give similar amplitude signals, so ordinary readings often do not separate the two. Imaging methods did better at naming the flaw type. A mill faces the same difficulty at far higher speed.\u003c/p>\u003cul>\u003cli>\u003cstrong>Alarm confirmed by hand UT:\u003c/strong> cut the area out, section one sample, and correct the process.\u003c/li>\u003cli>\u003cstrong>Alarm not confirmed:\u003c/strong> check for swarf, bead shape and coupling loss, then look at the raw data before release.\u003c/li>\u003cli>\u003cstrong>Repeated alarms at a fixed spacing:\u003c/strong> look for a roll mark or a damaged forming roll with that circumference.\u003c/li>\u003cli>\u003cstrong>Alarms that begin with a new coil:\u003c/strong> examine the strip edge and the inclusion content.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Seamless mills need a different scan plan",
      "html": "\u003cp>Seamless tube has no seam to follow, so the whole circumference must be tested. Either the tube spins past the probes, the probes spin round the tube, or a ring of phased array elements steers the beam electronically. Coverage is a helix. The advance per turn must be smaller than the effective probe width, with overlap.\u003c/p>\u003cp>The faults differ too. Expect inside laps and plug scores from piercing, outside laps and seams from the billet, and eccentric walls. Longitudinal notches prove the search for laps. Transverse notches need a beam along the axis. Wall measurement belongs in the same pass because eccentricity can be the most frequent reason for rejection. If the order asks only for longitudinal testing, say so on the certificate, because a reader may assume more.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can inline ultrasonic testing detect a cold weld in ERW tube?",
      "a": "Only sometimes. An open or oxide-filled interface reflects well. A tight, partly bonded one may reflect almost nothing and still fail a flattening test. Mechanical tests and metallographic sections remain necessary."
    },
    {
      "q": "Does an inline test replace the final test in the product standard?",
      "a": "It depends on the order. Many standards fix the point at which the test of record is made, often after heat treatment or hydrostatic testing. Check the clause and agree it with the buyer."
    },
    {
      "q": "What does an N10 notch mean?",
      "a": "It is a machined slot with a depth of ten percent of the nominal wall, subject to limits in the standard. It sets the sensitivity. It is not a measure of the smallest or the deepest fault that will be found."
    },
    {
      "q": "Is phased array better than single probes on a tube mill?",
      "a": "It can cover a wider arc, change angles between sizes and tolerate some seam roll. The same physics applies to tight interfaces, and more beam laws can lower the allowable line speed."
    },
    {
      "q": "How often should the system be checked on a reference tube?",
      "a": "Use the interval in the product standard as the longest one, and check after any size change, probe change or stop for a fault. Work out how much tube would need retesting before choosing the interval."
    },
    {
      "q": "Why do false alarms rise when the scarfing tool wears?",
      "a": "A ragged or uneven inside bead reflects sound in the same region as a seam fault. Trending the thickness across the weld shows tool wear early and lets the crew change it before good tube is rejected."
    }
  ],
  "related": [
    "/automation",
    "/practices/magnetic-particle-on-castings-fluorescent-vs-dry",
    "/guides/production-ndt-first-article-to-batch",
    "/standards"
  ],
  "references": [
    {
      "label": "ASTM E273, ultrasonic testing of the weld zone of welded pipe and tubing",
      "url": "https://store.astm.org/e0273-25.html"
    },
    {
      "label": "Karl Deutsch: Online Testing of ERW Welded Tubes with PAUT (2026 paper)",
      "url": "https://www.karldeutsch.de/wp-content/uploads/2026/05/2026-04-09_Online-Testing-of-ERW-Welded-Tubes-with-PAUT_Full-Paper.pdf"
    },
    {
      "label": "PHMSA research report on ERW seam flaw characterisation, Phase 2 Task 2",
      "url": "https://primis.phmsa.dot.gov/rd/FileGet/11628/Ph2Task2_FINAL.pdf"
    },
    {
      "label": "Evident: In-Line ERW Tube Inspection System",
      "url": "https://ims.evidentscientific.com/en/products/tube-inspection/in-line-erw"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://manufacturing-ndt-quality.vercel.app/practices/inline-ut-on-tube-mills-defect-detection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://manufacturing-ndt-quality.vercel.app/practices/inline-ut-on-tube-mills-defect-detection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
