// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "power-generation-ndt",
  "path": "/plant/turbine-blade-root-inspection-eddy-current-and-paut",
  "title": "Turbine Blade Root Inspection: Eddy Current and PAUT",
  "description": "Choose between eddy current and phased array for turbine blade roots and disk steeples: what each one reaches, mock-ups, sizing error and the record.",
  "h1": "Blade root inspection with eddy current and phased array: choosing by root type and access",
  "summary": "Use eddy current when the blade is out and you can touch the root hooks. Use phased array ultrasonics when the blade stays in the disk and sound can reach the hooks from the platform, the airfoil or the disk face. Decide which side you are testing, blade or disk, and prove the set-up on a notched mock-up of that exact root.",
  "offer": "consulting",
  "handoff": "Ask for a specialist when the root drawing is missing, when no mock-up exists for the row, or when a blades-in result will decide whether a rotor is opened. Provide the row number, root type, steel grade and any earlier crack reports.",
  "sections": [
    {
      "heading": "Two parts can crack, and they need different tests",
      "html": "\u003cp>A blade root is the shaped foot that locks a blade into the rotor disk. The matching teeth on the disk are called steeples. When people ask for a “root inspection”, they may mean either half. Settle this before anyone orders probes, because the sound path, the access side and the likely crack type all change.\u003c/p>\u003cp>Blade roots tend to crack by fatigue, sometimes helped by corrosion pits. Disk attachments in the wet stages tend to crack by stress corrosion cracking (SCC), which grows in branches under steady load in a corrosive film. An EPRI paper describes SCC on the disk side as mostly found in multi-hook fir-tree designs, starting at the hook corners.\u003c/p>\u003ctable>\u003ccaption>Match the row to the test\u003c/caption>\u003cthead>\u003ctr>\u003cth>Root design\u003c/th>\u003cth>Where cracks start\u003c/th>\u003cth>Blade in place\u003c/th>\u003cth>Blade removed\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Axial or curved fir tree\u003c/td>\u003ctd>Hook corners, often near the ends of the root\u003c/td>\u003ctd>Phased array from platform or disk face\u003c/td>\u003ctd>Eddy current with a probe shaped to each hook\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pinned finger root\u003c/td>\u003ctd>Edges of the pin holes in blade and disk fingers\u003c/td>\u003ctd>Phased array on outer fingers, limited on inner ones\u003c/td>\u003ctd>Eddy current inside the holes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>T-root or straddle root on a continuous rim\u003c/td>\u003ctd>Inner corner of the hook, blade or rim side\u003c/td>\u003ctd>Angled phased array from the rim sides\u003c/td>\u003ctd>Magnetic particle and eddy current on hooks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dovetail in gas turbine compressor disks\u003c/td>\u003ctd>Pressure face near the edge of contact\u003c/td>\u003ctd>Eddy current only at exposed edges\u003c/td>\u003ctd>Eddy current along the pressure face\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Why the last rows come first",
      "html": "\u003cp>The final low-pressure blades are long and heavy, so the pull on their roots is large. They also run in wet steam, where salts can concentrate. Turbine builders number rows back from the exhaust: L-0 is the last row and L-1 the one before it.\u003c/p>\u003cp>That is why inspection plans often begin with L-0 and L-1. Rows further forward still need a place on the list, since a resonance problem or a design fault can affect any stage. Check the failure record of your own model before you copy an order from another plant.\u003c/p>\u003cp>Start with these questions for each row: has the model a known problem, has the unit run off its normal speed or on low load for long periods, and did the last outage find pits? The turbine maker’s service letters answer the first one, and nobody else can.\u003c/p>"
    },
    {
      "heading": "Eddy current: sensitive, but only where the coil touches",
      "html": "\u003cp>Eddy current testing (ET) uses a small coil to drive currents in the metal surface. A crack forces the current to go round it, and the coil sees the change. It needs no couplant, works through thin oxide and finds short surface cracks that a dye may miss when they are packed tight with oxide.\u003c/p>\u003cp>What it cannot do is look into the metal. In blade steels the useful depth is very small, because most are magnetic. ET tells you that a surface crack is there and roughly how long it is. Depth is an estimate at most.\u003c/p>\u003ch3>Set-up that works on hooks\u003c/h3>\u003col>\u003cli>Clean the root by a method the turbine maker accepts. Heavy blasting can smear metal over a crack.\u003c/li>\u003cli>Use a probe shoe cut to the hook radius, so that the coil stays square to the surface through the corner.\u003c/li>\u003cli>Set sensitivity on a notch in the same steel, in the same corner radius. A flat block does not show the edge effect.\u003c/li>\u003cli>Scan along the hook, and index by less than the coil width.\u003c/li>\u003cli>Repeat every signal with the probe turned, then confirm with magnetic particle testing or a microscope.\u003c/li>\u003cli>Demagnetize where local magnetism changes the signal, and note that you did.\u003c/li>\u003c/ol>\u003cp>An early industry study noted that field checks usually relied on visual and magnetic particle testing, and that some stress corrosion cracks had been missed. That is a good reason to use ET as a second method on the hooks with the highest stress. It is not a reason to drop magnetic particle testing, which covers the rest of the root quickly.\u003c/p>"
    },
    {
      "heading": "Phased array: seeing the hook from somewhere else",
      "html": "\u003cp>Phased array ultrasonic testing (PAUT) uses a probe with many small elements. Timed firing steers and focuses the beam. For a hidden hook, this allows one probe position to sweep several hooks, where a single-angle probe would need several wedges and a lot of faith.\u003c/p>\u003cp>EPRI’s work on disk attachments found that conventional ultrasonics suffered from false calls, poor repeatability and weak sizing. The reason is easy to see: a healthy hook corner is itself a strong reflector. The crack signal arrives just before or after the corner signal, sometimes by a millimetre or two of path.\u003c/p>\u003ch3>How a technique is built\u003c/h3>\u003cp>First, a section drawing or a scan of a spare blade gives the true shape. Next, beam paths are drawn from every surface the probe can sit on. Then a wedge is cut to that surface, and the angles are chosen to hit the crack face squarely. A doctoral project at the University of Warwick on last-stage roots went further and used a continuously curved wedge to bend sound into areas a flat wedge could not serve, with frames made for each blade shape.\u003c/p>\u003ctable>\u003ccaption>Questions to put to a PAUT procedure\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>A useful answer looks like\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Which hooks and which side are covered?\u003c/td>\u003ctd>A coloured section, hook by hook, with gaps marked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What is the smallest notch found on the mock-up?\u003c/td>\u003ctd>Length, height and position, with the signal image\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How is the corner signal told from a crack?\u003c/td>\u003ctd>Time difference, plus a comparison with sound blades\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What happens if the platform is worn or repaired?\u003c/td>\u003ctd>A contact check and a stop rule\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Can a second operator repeat it?\u003c/td>\u003ctd>Two scans of the same blade, side by side\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Sizing error, with a worked example",
      "html": "\u003cp>A paper to the Canadian Nuclear Society described phased array trials on low-pressure turbines at the Darlington station in 1996, 1999 and 2000. It covered L-0 and L-1 blade roots and rotor steeples. The stated sizing accuracy was plus or minus 0.8 mm for height and 1.8 mm for length, with location within plus or minus 4 mm. That was a custom technique with purpose-made probes and mock-ups, so take it as a good result and not as a default.\u003c/p>\u003ctable>\u003ccaption>Example: what those errors do to one reading (invented indication)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Quantity\u003c/th>\u003cth>Measured\u003c/th>\u003cth>Allowance\u003c/th>\u003cth>Value passed to the engineer\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Length along the hook\u003c/td>\u003ctd>6.0 mm\u003c/td>\u003ctd>plus 1.8 mm\u003c/td>\u003ctd>7.8 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Height into the metal\u003c/td>\u003ctd>1.5 mm\u003c/td>\u003ctd>plus 0.8 mm\u003c/td>\u003ctd>2.3 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Length ÷ height\u003c/td>\u003ctd>4.0\u003c/td>\u003ctd>\u003c/td>\u003ctd>3.4\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The height grows by just over half once the allowance is added, which matters more than the change in length. If the engineer’s limit for that hook were 2.0 mm, the plain reading would pass and the honest one would not. Report both figures and let the owner’s engineer or the turbine maker choose the margin.\u003c/p>"
    },
    {
      "heading": "Mock-ups: the part of the budget not to cut",
      "html": "\u003cp>A mock-up is a real or copied root with notches cut at known places. Without one, nobody can say which hook corner is really being seen.\u003c/p>\u003cul>\u003cli>Use the same steel family. A rotor forging and a stainless blade steel can carry sound at different speeds.\u003c/li>\u003cli>Put notches where cracks start, not where they are easy to cut. Include one at each end of the root.\u003c/li>\u003cli>Use at least two depths, one of them near the size that matters to the engineer.\u003c/li>\u003cli>Assemble the blade in a disk segment for blades-in work, since contact pressure changes the echoes.\u003c/li>\u003cli>Hide some notches from the operator for a blind check before the outage.\u003c/li>\u003c/ul>\u003cp>Machined notches are kinder than service cracks. A tight branched SCC crack returns a weaker, broken echo. Ask how the technique behaved on a piece with a real crack, if one exists.\u003c/p>"
    },
    {
      "heading": "Blades in or blades out?",
      "html": "\u003cp>Removing a row costs days and can damage pins, locking pieces and covers. Leaving it in place saves time but accepts a blind zone. Earlier EPRI-linked work showed a middle route: visual and eddy current checks through hand holes, with only small covers removed, on seven turbines of one design.\u003c/p>\u003ctable>\u003ccaption>Decision guide for one row\u003c/caption>\u003cthead>\u003ctr>\u003cth>Situation\u003c/th>\u003cth>Lean towards\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>No history of cracking, technique proven on this root\u003c/td>\u003ctd>Blades-in phased array on all blades\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cracks found on a sister unit\u003c/td>\u003ctd>Blades-in scan, then remove a few to confirm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Signals in one group of blades\u003c/td>\u003ctd>Remove those, plus neighbours, for surface tests\u003c/td>\u003c/tr>\u003ctr>\u003ctd>No mock-up and a known design problem\u003c/td>\u003ctd>Remove a sample set and test by hand\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Row already coming out for other work\u003c/td>\u003ctd>Eddy current and magnetic particle on every root and steeple\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>When blades do come out, test the disk while it is bare. It is a common regret to clean, test and refit 100 roots and then find that no one looked at the steeples. Agree the hold point on the outage schedule, using the \u003ca href=\"/guides/outage-inspection-priority-work-pack\">priority work pack guide\u003c/a> if several trades want the rotor.\u003c/p>"
    },
    {
      "heading": "After a crack signal",
      "html": "\u003col>\u003cli>Freeze the area. No grinding, polishing or refit until the signal is recorded.\u003c/li>\u003cli>Repeat with the same set-up, then with a second operator.\u003c/li>\u003cli>Confirm by another route: a different angle, or a surface test with the blade out.\u003c/li>\u003cli>Check the same hook on the blades either side and on the opposite side of the disk.\u003c/li>\u003cli>Send the location, both size figures and images to the owner’s engineer and the turbine maker.\u003c/li>\u003cli>Keep the cracked blade. The fracture surface shows whether it was fatigue or SCC, and that sets the scope for the other end of the machine.\u003c/li>\u003c/ol>\u003cp>Light dressing of pits, blade replacement, removing a pair to keep balance, or running with a limit are all engineering decisions. A test result feeds them. It does not make them.\u003c/p>"
    },
    {
      "heading": "Records that survive a change of contractor",
      "html": "\u003cp>Number blades from a fixed mark on the rotor and state the direction of counting as seen from the exhaust or the generator end. More root data is lost to a reversed count than to a bad scan.\u003c/p>\u003cul>\u003cli>Row, blade number, hook number, inlet or exhaust side, concave or convex face.\u003c/li>\u003cli>Probe, wedge, angle range, focus depth and software set-up file.\u003c/li>\u003cli>Mock-up drawing with the notch list and the images recorded on the day.\u003c/li>\u003cli>Raw scan files for every blade, including the clean ones.\u003c/li>\u003cli>Blades not tested and the reason.\u003c/li>\u003c/ul>\u003cp>Raw files let next outage’s analyst place two scans beside each other. Software may flag differences, but a trained person has to judge whether contact, wear or a crack caused them.\u003c/p>"
    },
    {
      "heading": "What this inspection does not cover",
      "html": "\u003cp>Root testing says nothing about erosion on the leading edge, cracks at lacing wire holes or looseness of covers. Those need visual and surface tests of the airfoil. Turbine blades in the hot section of a gas turbine have coatings and cooling holes, and the main tools there are borescopes and fluorescent penetrant, as described under hot section inspection.\u003c/p>\u003cp>Rotor bores, disk keyways and the generator end of the shaft line also need their own procedures. Generator retaining rings share the SCC problem but have a different shape and alloy. See \u003ca href=\"/plant/generator-stator-and-rotor-ndt-techniques\">generator stator and rotor techniques\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is phased array better than eddy current for blade roots?",
      "a": "They answer different questions. Eddy current finds short surface cracks on hooks you can touch. Phased array looks at hooks that are hidden inside the assembled joint."
    },
    {
      "q": "Can blade roots be tested without opening the turbine?",
      "a": "Sometimes a few rows can be reached through hand holes or man-ways with special tooling. Full coverage normally needs the casing open, even if the blades stay in the rotor."
    },
    {
      "q": "Does magnetic particle testing still have a place?",
      "a": "Yes. On removed steel blades it is fast and shows cracks over the whole root. Eddy current then checks the critical corners and any doubtful lines."
    },
    {
      "q": "How small a crack can phased array find in a root?",
      "a": "There is no general figure. It depends on root shape, access, steel and technique, so ask for the smallest notch found on a mock-up of the same root."
    },
    {
      "q": "Should every blade in the row be tested?",
      "a": "For blades-in work, usually yes, since setting up takes longer than scanning. If a sample is used, choose it by history and position, and agree beforehand what result expands it to the full row."
    },
    {
      "q": "Who decides if a blade with an indication can run?",
      "a": "The owner’s engineer with the turbine maker. They need the size, the measuring allowance, the location and the operating plan."
    }
  ],
  "related": [
    "/plant/generator-stator-and-rotor-ndt-techniques",
    "/plant/steam-piping-creep-damage-monitoring-program"
  ],
  "references": [
    {
      "label": "Canadian Nuclear Society: In-situ examination of turbine components",
      "url": "https://proceedings.cns-snc.ca/index.php/pcns/article/view/3552"
    },
    {
      "label": "OSTI: Phased array ultrasonic approach to turbine blade attachment inspection",
      "url": "https://www.osti.gov/biblio/72639"
    },
    {
      "label": "University of Warwick thesis: Ultrasonic phased array testing in the power generation industry",
      "url": "https://wrap.warwick.ac.uk/id/eprint/49401"
    },
    {
      "label": "OSTI: In-service inspection of steam turbine blades without disassembly",
      "url": "https://www.osti.gov/biblio/5579556"
    },
    {
      "label": "OSTI: Inspection techniques for the detection of corrosion related cracks in steam turbine blades",
      "url": "https://www.osti.gov/biblio/5387895"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://power-generation-ndt.vercel.app/plant/turbine-blade-root-inspection-eddy-current-and-paut" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://power-generation-ndt.vercel.app/plant/turbine-blade-root-inspection-eddy-current-and-paut", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
