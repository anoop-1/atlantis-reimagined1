// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "tank-inspection-resource",
  "path": "/tanks/tank-floor-mfl-vs-paut-which-fits-the-job",
  "title": "Tank Floor MFL vs PAUT: Which Method Fits Which Area",
  "description": "Compare MFL and phased array UT for tank floors by plate thickness, lining, coverage time and edge access, with worked figures and a scope table.",
  "h1": "Tank floor MFL or PAUT: choose by area, not by tank",
  "summary": "Use magnetic flux leakage to screen the open floor and phased array ultrasonics to size what it finds and to cover areas a scanner cannot. On thin, reasonably clean plate MFL is far quicker. As plate gets thicker, or when you need a true depth profile, ultrasonics takes over. Most floors need both, with the boundary between them written into the scope.",
  "offer": "inspection",
  "handoff": "If your scope has to cover a whole floor in a short outage, an inspection contractor can propose the split between flux leakage and ultrasonics and mark on the drawing what neither will reach.",
  "sections": [
    {
      "heading": "Short verdict for the person writing the scope",
      "html": "\u003cp>Asking \"MFL or PAUT?\" for a whole tank is the wrong question. Ask it for each area. The open plate, the strip beside the shell, the annular ring, the lap seams and the metal under fittings all have different geometry. One technique rarely suits all five.\u003c/p>\u003ctable>\u003ccaption>Method by floor area\u003c/caption>\u003cthead>\u003ctr>\u003cth>Floor area\u003c/th>\u003cth>First choice\u003c/th>\u003cth>Second step\u003c/th>\u003cth>Reason\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Open plate about 6 to 10 mm thick\u003c/td>\u003ctd>MFL scanner\u003c/td>\u003ctd>UT at indications\u003c/td>\u003ctd>Fast coverage, both faces respond\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thicker annular plates\u003c/td>\u003ctd>Encoded UT or PAUT\u003c/td>\u003ctd>Manual UT\u003c/td>\u003ctd>Magnets struggle to saturate thick steel\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Strip next to the shell\u003c/td>\u003ctd>PAUT or manual UT\u003c/td>\u003ctd>Visual check of the fillet weld\u003c/td>\u003ctd>Scanner body cannot reach the corner\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lap seams and the plate edges beneath\u003c/td>\u003ctd>Visual and vacuum box for the weld\u003c/td>\u003ctd>UT beside the seam\u003c/td>\u003ctd>The step lifts the magnets and upsets the signal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Below striker plates and supports\u003c/td>\u003ctd>UT from the side, or removal\u003c/td>\u003ctd>Visual once exposed\u003c/td>\u003ctd>The top surface is covered\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plate under thick fibreglass\u003c/td>\u003ctd>MFL\u003c/td>\u003ctd>UT through a prepared window\u003c/td>\u003ctd>Thick laminate rarely passes sound well\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "What each instrument is really measuring",
      "html": "\u003cp>\u003cstrong>Magnetic flux leakage (MFL)\u003c/strong> pushes a strong magnetic field along the plate. Missing metal squeezes the field and some of it escapes above the surface. Sensors record that leakage. Its strength depends on pit volume, shape, plate thickness, magnet lift-off and speed. Depth is inferred from a comparison with machined pits in a reference plate, so it is an estimate.\u003c/p>\u003cp>\u003cstrong>Phased array ultrasonic testing (PAUT)\u003c/strong>, used here as a zero-degree corrosion scan, sends sound down through the plate and times the echo from the far face. An encoder ties each reading to a position. The output is a colour map of remaining thickness, plus a cross-section through any pit. It measures time, and time converts to thickness if the sound velocity is right.\u003c/p>\u003cp>That difference settles most arguments. The magnetic tool answers \"is metal missing here?\" across a wide path. The ultrasonic tool answers \"how much is left at this point?\" under a narrow probe.\u003c/p>"
    },
    {
      "heading": "Thickness and pit size: published limits to test against",
      "html": "\u003cp>A technology comparison published by a scanner manufacturer gives useful planning figures. For permanent-magnet scanners it cites suitability up to about 12.5 mm of wall, or 20 mm with reduced sensitivity. It cites reliable detection of 20 percent loss up to 10 mm, and of 40 percent loss up to 13 mm. On clean, unpitted plate 20 percent loss is a fair expectation, while on rougher plate it moves toward 40 percent.\u003c/p>\u003cp>For ultrasonics the same paper says the trouble lies at the other end. Below about 6 mm, echoes get harder to separate and more gain is needed. It also reports that lake-shaped pits are found readily, whereas cone-shaped pits and poor surfaces give weaker results.\u003c/p>\u003cp>Convert a percentage into millimetres before accepting it. On 6.35 mm (1/4 inch) plate, a 40 percent reporting level flags pits with about 3.8 mm or less remaining. A 20 percent level flags those with about 5.1 mm or less. If the calculated thickness needed today to reach the next inspection is 4.5 mm, a 40 percent threshold would let some unacceptable pits pass unreported.\u003c/p>"
    },
    {
      "heading": "Top face or underside?",
      "html": "\u003cp>Which face has the pit changes the repair and the future rate. A basic flux leakage system cannot say, because it responds to both. The manufacturer paper adds that for deep pits of half the wall or more, sensitivity is greater to the remote side. Some later scanners add separate surface-sensing coils or probes to sort the two. Ask to see that feature work on a plate with pits on each side.\u003c/p>\u003cp>Ultrasonics has its own trap. Couplant fills a top-side pit, and sound crosses couplant at roughly a quarter of its speed in steel. An echo from the pit surface through 1 mm of couplant therefore arrives as if from about 4 mm of steel. In 10 mm plate the gauge can show 4 mm left, which reads as a 6 mm pit on the underside. The same source gives that example. A look at the surface, a pit gauge and a straightedge settle it in a minute.\u003c/p>"
    },
    {
      "heading": "Worked coverage estimate for one floor",
      "html": "\u003cp>Example, all rates illustrative. A tank of 36.6 m diameter has a floor area of about 1,052 m². Assume an MFL head 250 mm wide moving at 0.5 m/s, and a PAUT scan covering 45 mm per pass at 50 mm/s.\u003c/p>\u003ctable>\u003ccaption>Example: pure scanning time, before overlap, set-up and proving (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>MFL\u003c/th>\u003cth>PAUT\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Area rate\u003c/td>\u003ctd>0.25 × 0.5 × 3,600 = 450 m²/h\u003c/td>\u003ctd>0.045 × 0.05 × 3,600 = 8.1 m²/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Whole floor, 1,052 m²\u003c/td>\u003ctd>About 2.3 h\u003c/td>\u003ctd>About 130 h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10 percent of the floor\u003c/td>\u003ctd>Not usual\u003c/td>\u003ctd>About 13 h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>A 100 mm strip along the shell, 11.5 m²\u003c/td>\u003ctd>Cannot reach\u003c/td>\u003ctd>About 1.4 h\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Real jobs take much longer than either figure. Cleaning, plate marking, overlap, tight plates, fittings and UT proving fill the shifts. The ratio is the point: covering a whole floor by phased array is a different size of job, justified only when the plate or the damage demands it.\u003c/p>\u003cp>The strip in the last row is only about 1 percent of the area. It also contains the 3 inch (76 mm) band that API 653 treats as the critical zone. Reporting \"99 percent scanned\" can therefore describe a job that missed the most highly stressed part of the floor.\u003c/p>"
    },
    {
      "heading": "Surface and lining conditions that change the choice",
      "html": "\u003cul>\u003cli>\u003cstrong>Loose scale and blast debris:\u003c/strong> magnets collect it, sensors lift and noise climbs. Sweep again after blasting.\u003c/li>\u003cli>\u003cstrong>Sound thin epoxy:\u003c/strong> both methods can usually work. Include the coating in the reference check.\u003c/li>\u003cli>\u003cstrong>Glass-reinforced lining several millimetres thick:\u003c/strong> the comparison paper reports 20 percent loss still being seen by MFL through 6 mm of fibreglass on a floor of similar thickness, while noting that ultrasonics is seldom suited to it.\u003c/li>\u003cli>\u003cstrong>Heavily pitted top face:\u003c/strong> neither tool performs well. Expect many false calls from one and lost echoes from the other, and allow time for pit gauging.\u003c/li>\u003cli>\u003cstrong>Water or sludge film:\u003c/strong> tolerable for a coupled ultrasonic probe if clean, a slip hazard and a wheel problem for a scanner.\u003c/li>\u003cli>\u003cstrong>Plate that is not carbon steel:\u003c/strong> austenitic stainless floors will not carry the magnetic field, so flux leakage is ruled out.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Proving trial: twenty minutes that prevents a dispute",
      "html": "\u003cp>Before the first production lane, run the actual equipment and operator over a reference plate. It should match the floor in thickness and grade family, with flat-bottomed or ball-ended pits of known depth on both faces. Lay a sheet of the lining thickness on top. The UK Health and Safety Executive published a recommended practice, RR481, based on trials on plates with implanted defects. It is a sound basis for the trial and for the wording of the report.\u003c/p>\u003col>\u003cli>Run the plate in both directions at the planned production speed.\u003c/li>\u003cli>Write down which pits were reported and which were missed.\u003c/li>\u003cli>Raise the speed until the smallest required pit disappears, then set the limit well below that.\u003c/li>\u003cli>Repeat with the lining simulator in place.\u003c/li>\u003cli>Let the ultrasonic operator size the same pits without knowing their depths.\u003c/li>\u003cli>Agree the reporting threshold in millimetres remaining, and sign it.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "Three floors, three different scopes",
      "html": "\u003cp>\u003cstrong>Older fuel tank, 6.35 mm lap-welded floor, thin epoxy.\u003c/strong> Screen all open plate magnetically. Prove each indication by ultrasonics, then cover the shell strip, sump surround and striker plates by hand. Phased array earns its place where pits cluster, since a depth map shows whether several patches or one new plate makes more sense.\u003c/p>\u003cp>\u003cstrong>Large crude tank with a 12.7 mm annular ring.\u003c/strong> Split the job. The central plates suit a scanner, but the ring is near or past the thickness at which a permanent-magnet unit keeps its sensitivity. Specify encoded ultrasonics for the full ring. The ring carries the shell bending load, so the slower method is spent where it matters most.\u003c/p>\u003cp>\u003cstrong>Small tank with a thick fibreglass lining.\u003c/strong> Magnetic screening through the laminate comes first. Pick a few calls of different strength, remove lining in small windows and measure bare steel. If the measured depths do not follow the screening order, the calibration does not represent the floor, and more windows are needed.\u003c/p>\u003cp>In all three cases the visual examination comes before any instrument. A person with a lamp finds torn lining, coating blisters, weld undercut and plate bulges that change where the probes should go.\u003c/p>"
    },
    {
      "heading": "When neither tool is the answer",
      "html": "\u003cp>Some floor questions are not about wall loss at all. A suspected through-hole calls for a vacuum box or tracer gas. Cracking at the shell-to-floor fillet calls for a surface method such as magnetic particle testing. A floor that rocks underfoot calls for a level survey and perhaps a look at the pad.\u003c/p>\u003cp>Low-frequency electromagnetic and pulsed eddy current tools are sometimes offered for thick coatings or awkward plates. Treat them like any newcomer: ask what volume of loss they average over, and make them find known pits on your reference plate.\u003c/p>"
    },
    {
      "heading": "Sizing errors and how much margin to leave",
      "html": "\u003cp>The manufacturer paper reports opposite tendencies. Flux leakage tended to overstate pit depth by about 10 percent, and ultrasonics tended to understate it by about 10 percent. Do not subtract these as if they were corrections. Use them as a reason to repeat readings close to a repair limit.\u003c/p>\u003cp>Example with illustrative numbers: a pit reads 3.0 mm remaining on 6.35 mm plate, so the measured depth is 3.35 mm. If the true depth were 10 percent greater, it would be 3.69 mm and only 2.66 mm would remain. Should the limit for this interval be 2.8 mm, that pit is not safely acceptable on one reading. Clean it, scan it on a finer grid and record the lowest repeatable value.\u003c/p>"
    },
    {
      "heading": "Wording to put in the scope and the report",
      "html": "\u003cul>\u003cli>Areas by method, drawn on the plate layout, with the shell strip and fittings shown separately.\u003c/li>\u003cli>Reporting threshold as remaining thickness, together with the percentage equivalent.\u003c/li>\u003cli>Required overlap, maximum speed and frequency of reference checks.\u003c/li>\u003cli>Rule for proving: every indication, or a stated sample above a stated level.\u003c/li>\u003cli>Face of each defect, and how that was established.\u003c/li>\u003cli>Raw encoded files handed over, not only pictures.\u003c/li>\u003cli>A list of plates or parts not examined, with the reason and an alternative.\u003c/li>\u003c/ul>\u003cp>If a bidder offers one tool for everything, ask how it handles the last 100 mm at the wall. The reply usually shows whether the floor has been thought through. Neither instrument decides whether the floor may return to service. The tank inspector does that, from thicknesses, rates and the calculation.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can PAUT replace MFL completely?",
      "a": "Technically it can cover a floor, but the time is many times greater for thin open plate. It makes sense on small tanks, thick plate, stainless floors or areas with confirmed heavy damage."
    },
    {
      "q": "Will MFL find cracks in floor welds?",
      "a": "It should not be relied on for that. Weld seams disturb the magnetic signal. Use visual examination, vacuum box testing and surface methods such as magnetic particle testing for floor welds."
    },
    {
      "q": "Does the lining have to come off first?",
      "a": "Often not. Both techniques may work through sound thin coatings if the reference check includes them. Thick laminate favours magnetic screening, with small windows cut for ultrasonic sizing."
    },
    {
      "q": "What minimum plate thickness suits ultrasonics?",
      "a": "There is no single cut-off. Below about 6 mm the near-surface zone takes a larger share of the wall, so probe choice and a reference block of matching thickness matter more."
    },
    {
      "q": "Who should pick the reporting threshold?",
      "a": "The owner and tank inspector, using the remaining thickness needed for the planned interval. The examiner then shows in the trial that the equipment can meet it."
    },
    {
      "q": "Why do two scans of the same floor disagree?",
      "a": "Differences in cleaning, speed, threshold, lane layout and scanner type are common causes. Compare ultrasonic readings at the same marked pits before concluding that corrosion has grown."
    }
  ],
  "related": [
    "/tanks/soil-side-corrosion-on-tank-floors-and-detection",
    "/guides/tank-floor-shell-roof-rfq",
    "/above-ground"
  ],
  "references": [
    {
      "label": "UK HSE RR481: recommended practice for magnetic flux leakage inspection of tank floors",
      "url": "https://hse.gov.uk/Research/rrhtm/rr481.htm"
    },
    {
      "label": "Eddyfi: magnetic flux leakage technology comparison (PDF)",
      "url": "https://www.eddyfi.com/doc/Downloadables/magnetic_flux_leakage_technology_comparison-01.pdf"
    },
    {
      "label": "API Standard 653, public 2003 copy incorporated by reference in US federal rules (check the current edition before use)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.653.2003.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://tank-inspection-resource.vercel.app/tanks/tank-floor-mfl-vs-paut-which-fits-the-job" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://tank-inspection-resource.vercel.app/tanks/tank-floor-mfl-vs-paut-which-fits-the-job", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
