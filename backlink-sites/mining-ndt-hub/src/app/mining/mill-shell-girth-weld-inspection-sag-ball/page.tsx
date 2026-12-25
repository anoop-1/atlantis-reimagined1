// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "mining-ndt-hub",
  "path": "/mining/mill-shell-girth-weld-inspection-sag-ball",
  "title": "Mill Shell Girth Weld Inspection for SAG and Ball Mills",
  "description": "How to inspect SAG and ball mill shell girth welds: where fatigue cracks start, outside and inside access, UT probe angles, wash checks and what to record.",
  "h1": "Mill Shell Girth Weld Inspection on SAG and Ball Mills",
  "summary": "Inspect the shell-to-head and shell-to-flange girth welds first, because bending and stiffness changes meet there. Use magnetic particle testing on the outside weld toes, angle-beam ultrasonics from outside for cracks starting under the liners, and straight-beam readings beside the weld for slurry wash. Mark every result by angle around the shell so it can be found again.",
  "offer": "inspection",
  "handoff": "Call in an ultrasonic weld team when cracks may start on the liner side, or when a known crack needs its height for an engineer. Ask for a written scan plan and a calibration block of matching thickness before the shutdown date is fixed.",
  "sections": [
    {
      "heading": "Which welds to test, and with what",
      "html": "\u003cp>You are the reliability engineer with a mill stopping for a reline. You have a few shifts, one side of the shell in reach, and a question from the plant manager: is the shell cracked? Put the time here, in this order.\u003c/p> \u003ctable>\u003ccaption>Weld priority for a fabricated mill shell\u003c/caption>\u003cthead>\u003ctr>\u003cth>Order\u003c/th>\u003cth>Weld or area\u003c/th>\u003cth>First test\u003c/th>\u003cth>Second test\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>1\u003c/td>\u003ctd>Shell to end plate or end flange, feed and discharge\u003c/td>\u003ctd>MT on the outside toe, full circle\u003c/td>\u003ctd>Angle-beam UT for the inside toe and root\u003c/td>\u003c/tr> \u003ctr>\u003ctd>2\u003c/td>\u003ctd>Any girth weld already repaired\u003c/td>\u003ctd>MT plus UT over the repair and 300 mm beyond each end\u003c/td>\u003ctd>Compare with the repair map\u003c/td>\u003c/tr> \u003ctr>\u003ctd>3\u003c/td>\u003ctd>Mid-shell girth welds and their crossings with long seams\u003c/td>\u003ctd>MT at crossings\u003c/td>\u003ctd>UT sample, then extend if anything is found\u003c/td>\u003c/tr> \u003ctr>\u003ctd>4\u003c/td>\u003ctd>Shell plate beside welds and around bolt holes\u003c/td>\u003ctd>Straight-beam UT for wash\u003c/td>\u003ctd>Close visual when liners are off\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>The reason for order one is not only tradition. A Brazilian conference paper modelled an industrial ball mill, checked the model with strain gauges on the running shell, and found the two shell-to-end-plate welds to be the critical ones. The cracks had been expected at the weld toe. Your mill may differ, so ask the manufacturer for its stress plot and adjust the order.\u003c/p>"
    },
    {
      "heading": "What a girth weld goes through on each turn",
      "html": "\u003cp>A mill shell is a rotating beam. It hangs between two bearings, carries liners, ore, balls and water, and turns under that load. A point on the shell is pulled when it is at the bottom and squeezed when it is at the top. Each full turn is therefore at least one stress cycle, and the shape of the cycle is made more uneven by the charge lying to one side.\u003c/p> \u003cp>The number of turns is what makes small flaws matter. Take a mill at 10 revolutions per minute, running 92 per cent of the year. These numbers are an example only.\u003c/p> \u003cul>\u003cli>10 × 60 = 600 turns an hour\u003c/li>\u003cli>600 × 24 = 14,400 turns a day\u003c/li>\u003cli>14,400 × 365 × 0.92 = 4,835,520 turns a year\u003c/li>\u003c/ul> \u003cp>Nearly five million cycles a year puts the shell in the long-life part of the fatigue curve. A technical review of large mill shells explains that nominal stress is the right input for weld fatigue curves, that cast heads and trunnions need their own curves, and that mean stress matters at long life. It also points to ultrasonics for discontinuities between weld passes and to radiography for shrinkage in castings.\u003c/p> \u003cp>Changes in duty count too. In the Brazilian study a change from overflow to grate discharge, together with new rubber liners, raised the calculated stress range at one end weld from 66 to 87 megapascals. If your mill has a new liner design, a higher ball charge or a faster drive, last decade's clean report was written for a different load.\u003c/p>"
    },
    {
      "heading": "How girth welds crack in service",
      "html": "\u003cp>Three patterns cover most of what an inspector meets.\u003c/p> \u003cp>\u003cstrong>Toe crack on the outside.\u003c/strong> It starts where the weld cap meets the plate, runs round the shell, and may appear as several short cracks on slightly different levels that later join. It is open to MT.\u003c/p> \u003cp>\u003cstrong>Crack from the liner side.\u003c/strong> It begins at the inside toe or at a wash groove beside the weld. Nothing shows outside until it is deep or until slurry weeps. Only UT from outside, or a direct look with liners off, will find it early.\u003c/p> \u003cp>\u003cstrong>Growth from a welding flaw.\u003c/strong> Lack of fusion or trapped slag inside the joint can grow in both directions. Old records from the fabricator help here, since a flaw that was accepted at build is a different case from one that is new.\u003c/p> \u003cp>The end stage is quick. The same Brazilian paper concluded that cracks which had gone through the wall grow fast and that brittle fracture then becomes the likely failure, while part-depth cracks were more likely to end in plastic collapse. The practical meaning is that a slurry weep on a girth weld is a reason to stop and test, not a housekeeping note.\u003c/p>"
    },
    {
      "heading": "Outside access: what can be done with the liners in",
      "html": "\u003cp>A good part of the job needs no reline. With the mill isolated and the guards off, the outside of most girth welds can be reached by turning the shell in steps.\u003c/p> \u003col>\u003cli>Agree the isolation with operations. The mill must not move while people touch it, and the charge must be at rest at the bottom. An off-centre charge can roll the shell back when the brake is released.\u003c/li>\u003cli>Divide the circle into sectors. Twelve sectors of 30 degrees are common. Use the liner bolt rows as permanent landmarks.\u003c/li>\u003cli>Inch the mill so that the work area is at a comfortable height, then isolate again. Repeat this each time. The inching plan is often the longest task of the shift.\u003c/li>\u003cli>Clean the weld and a band on each side wide enough for the ultrasonic probe to travel.\u003c/li>\u003cli>Test MT first, then UT, so that any grinding of the cap is finished before the probe goes on.\u003c/li>\u003c/ol> \u003cp>The ring gear, its flange and the guard hide part of one end weld. Write that length down as untested instead of leaving it out of the report. Lagging, sound covers and old lifting lugs cause the same problem in a smaller way.\u003c/p>"
    },
    {
      "heading": "Ultrasonic scan set-up on thick shell plate",
      "html": "\u003cp>Angle-beam shear waves are sent from the plate beside the weld. The first leg reaches the inside surface; the second leg comes back up through the weld. The distance the probe needs depends on plate thickness and angle.\u003c/p> \u003ctable>\u003ccaption>Example: probe distance for 75 mm plate, flat-plate geometry\u003c/caption>\u003cthead>\u003ctr>\u003cth>Beam angle\u003c/th>\u003cth>Surface distance to reach the inside face\u003c/th>\u003cth>Sound path, one leg\u003c/th>\u003cth>Surface distance for two legs\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>45°\u003c/td>\u003ctd>75 mm\u003c/td>\u003ctd>106 mm\u003c/td>\u003ctd>150 mm\u003c/td>\u003c/tr> \u003ctr>\u003ctd>60°\u003c/td>\u003ctd>130 mm\u003c/td>\u003ctd>150 mm\u003c/td>\u003ctd>260 mm\u003c/td>\u003c/tr> \u003ctr>\u003ctd>70°\u003c/td>\u003ctd>206 mm\u003c/td>\u003ctd>219 mm\u003c/td>\u003ctd>412 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>The table is thickness multiplied by the tangent of the angle, and thickness divided by its cosine. It shows why a liner bolt head or a flange 150 mm from the weld can block a 60 degree scan of the whole joint. Draw the scan on a full-size section first. If one side is blocked, the drawing will show how much of the weld is only seen from the other side.\u003c/p> \u003cp>A few points are peculiar to mills:\u003c/p> \u003cul>\u003cli>Rubber backing and slurry packed behind the plate change the back-wall echo strength but not its position.\u003c/li>\u003cli>Bolt holes give strong corner echoes. Mark their rows on the shell before scanning.\u003c/li>\u003cli>The inside weld cap was often left as welded. Its shape gives an echo close to where a toe crack would be, so compare several positions along the weld and look for the signal that stands out.\u003c/li>\u003cli>Cast heads may scatter sound. Try the probe on the casting itself before promising a result there.\u003c/li>\u003c/ul> \u003cp>Phased array lets one probe cover many angles and stores the picture for next year. Time-of-flight diffraction, which measures the arrival of signals from crack tips, is used to size crack height, though it is weak close to the surfaces. Either needs a procedure proved on a block that represents the plate and weld.\u003c/p>"
    },
    {
      "heading": "Inside work and slurry wash",
      "html": "\u003cp>When liners come off, use the chance. Look at the liner-side toe, the plate under joints between liners, and the area round every bolt hole. Slurry that gets behind a liner scours the shell. A Canadian Mining Journal article on wet mills says this wash often goes unseen for long periods, that missing or damaged rubber backing is a common reason, and that wall thickness of head, trunnion or shell can be measured from outside without removing liners.\u003c/p> \u003cp>Take straight-beam readings on a grid in the plate next to each girth weld. A coarse grid finds broad thinning. A narrow groove at the weld toe can slip between points, so scan continuously along the toe on both sides wherever the first readings drop.\u003c/p> \u003cp>Wash and cracking feed each other. A groove beside the weld reduces section and concentrates stress at the exact place where cracks start. If both are found in the same sector, tell the engineer in one drawing, not in two separate reports.\u003c/p> \u003cp>Entry into the mill is confined space work under a suspended or stuck charge hazard, with liners that can fall. The site's entry permit and the reline contractor's method control it. The inspector waits until the area overhead has been declared safe.\u003c/p>"
    },
    {
      "heading": "Reading the result and choosing the next step",
      "html": "\u003cp>Fabrication acceptance tables were written for new welds. They help to describe a flaw, yet they do not say how long a cracked rotating shell can run. That is a fracture and fatigue calculation, and it belongs to the mill's designer or the owner's engineer.\u003c/p> \u003cp>What the engineer needs from the inspector is specific: crack length, height, depth below the surface, which toe, angle round the shell, and the measured thickness beside it. With these the options are usually:\u003c/p> \u003cul>\u003cli>\u003cstrong>Grind and blend\u003c/strong> a shallow toe crack, then prove by MT that it is gone and by UT how much thickness is left.\u003c/li>\u003cli>\u003cstrong>Monitor\u003c/strong> a small flaw with a set recheck date and a written stop size.\u003c/li>\u003cli>\u003cstrong>Reduce load\u003c/strong>, for example ball charge, until the repair window. Finite element work is used to check this.\u003c/li>\u003cli>\u003cstrong>Gouge and reweld\u003c/strong> to a qualified procedure. The Brazilian mill was repaired by removing the failed welds, laying a new multi-pass weld and applying post-weld heat treatment. Shell distortion and gear alignment have to be controlled during such work.\u003c/li>\u003c/ul> \u003cp>After any weld repair, test on completion and again after a short period back in service. An early second look tells you if the cause is still there.\u003c/p>"
    },
    {
      "heading": "The report page that lets you compare years",
      "html": "\u003cp>Unroll the shell on paper. The horizontal scale is degrees from a punched zero mark; the vertical scale is distance along the mill axis from the feed flange. Draw girth welds, long seams, bolt rows and the manhole. Put each finding on that map.\u003c/p> \u003cp>Give positions in millimetres as well. On an example shell of 10.4 m outside diameter, the circumference is 3.1416 × 10.4 = 32.67 m, so one degree is about 91 mm. \"At about four o'clock\" can hide a crack that has grown by half a metre.\u003c/p> \u003cp>The rest of the page should hold:\u003c/p> \u003cul>\u003cli>mill hours, speed, and tonnes since the last test\u003c/li>\u003cli>liner type and ball charge at the time\u003c/li>\u003cli>procedure number, probe, angle, frequency, and calibration block\u003c/li>\u003cli>lengths of weld not tested, with the reason\u003c/li>\u003cli>each flaw: start angle, end angle, height, depth, side\u003c/li>\u003cli>raw phased array files, named by weld and sector\u003c/li>\u003c/ul> \u003cp>If the mill is one of several, use the same map layout for all of them. The bolt side of the shell deserves its own sheet; see \u003ca href=\"/mining/crusher-and-mill-liner-bolt-inspection-strategies\">liner bolt inspection strategies\u003c/a>.\u003c/p>"
    },
    {
      "heading": "When to look again",
      "html": "\u003cp>There is no interval in this article because no single number suits a small rubber-lined ball mill and a large SAG mill alike. Build your own from the manufacturer's manual, the calculated stress at the critical welds, the last result and the changes in duty since then.\u003c/p> \u003cp>Some events should trigger a test outside the calendar: a slurry weep, a drive trip with a hard restart on a settled charge, a dropped or missing liner that left bare plate, a bearing failure that changed support, or a run above the design charge. Trunnion and gear inspection can share the same stop, since the guards are off and the isolation is in place.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can girth welds be tested without removing the mill liners?",
      "a": "Largely, yes. Magnetic particle testing covers the outside toes, and angle-beam ultrasonics from the outside plate can look for cracks starting on the liner side. Areas behind the ring gear or blocked by bolts may remain untested and should be listed."
    },
    {
      "q": "Which is more likely to crack, a SAG mill or a ball mill?",
      "a": "Neither can be ruled out. Cracking depends on stress range, weld detail, wash and load history for the individual shell. Use the designer stress data and your own findings, not the mill type, to set priority."
    },
    {
      "q": "Is radiography useful on a mill shell?",
      "a": "It can show slag, porosity and some lack of fusion in new or repaired welds. It needs access to both sides, thick plate means long exposures, and people must be kept clear. Tight fatigue cracks can be missed if the beam is not lined up with them, so ultrasonics is the usual choice in service."
    },
    {
      "q": "What does a slurry leak at a weld mean?",
      "a": "Treat it as a possible through-wall crack until testing shows otherwise. Stop the mill under your site procedure, find the source, and test beyond both ends of the wet area. Slurry can also travel from a loose liner bolt."
    },
    {
      "q": "Do weld acceptance codes decide if a cracked mill can run?",
      "a": "No. Construction codes judge new workmanship. Continued operation with a crack needs a fracture and fatigue assessment by the mill designer or a qualified engineer using measured flaw size and actual load."
    },
    {
      "q": "How long after a weld repair should the shell be retested?",
      "a": "Test after the weld has cooled and any delay set in the welding procedure. Then plan an early check at the next suitable stop, because a repair that did not remove the cause can crack again."
    }
  ],
  "related": [
    "/mining/crusher-and-mill-liner-bolt-inspection-strategies",
    "/mining",
    "/guides/mining-component-inspection-priorities"
  ],
  "references": [
    {
      "label": "COBEM 2003 paper COB03-0709: fatigue and fracture analysis of a ball mill shell",
      "url": "https://archive.abcm.org.br/anais/cobem/2003/html/pdf/COB03-0709.pdf"
    },
    {
      "label": "911Metallurgist: Structural analysis of large grinding mill shells",
      "url": "https://www.911metallurgist.com/blog/structural-analysis-large-grinding-mill-shells/"
    },
    {
      "label": "Canadian Mining Journal: What you don't see can hurt your mill",
      "url": "https://canadianminingjournal.com/features/what-you-dont-see-can-hurt-your-mill"
    },
    {
      "label": "Metso: What you do not see can hurt your mill",
      "url": "https://www.metso.com/insights/blog/mining-and-metals/blog-what-you-do-not-see-can-hurt-your-mill/"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://mining-ndt-hub.vercel.app/mining/mill-shell-girth-weld-inspection-sag-ball" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://mining-ndt-hub.vercel.app/mining/mill-shell-girth-weld-inspection-sag-ball", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
