// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "advanced-ndt-techniques",
  "path": "/deepdives/automated-ut-scanner-deployment-2026",
  "title": "Automated UT Scanner Deployment: Set-Up, Speed and Data",
  "description": "Plan an automated UT scanner job: choosing the carrier, working out scan time, checking the encoder, spotting bad data and agreeing what the client gets.",
  "h1": "Deploying an automated ultrasonic scanner: a site plan that survives the first shift",
  "summary": "An automated ultrasonic scanner job succeeds or fails on four things settled before mobilising: a surface the probe can ride, a scan speed the electronics can sustain, an encoder checked over a real distance, and a rule for rescanning lost data. Calculate the shift from strip count and line rate, then add time for access, couplant and rescans.",
  "offer": "inspection",
  "handoff": "Outside help makes sense when the scan has to be qualified on a representative sample, or when nobody on site has set up the chosen scanner before. Send the drawing, surface photographs, access details and the smallest flaw that matters.",
  "sections": [
    {
      "heading": "Decide first whether the job needs a scanner at all",
      "html": "\u003cp>This plan is for the Level III or inspection coordinator who has to put an automated ultrasonic testing (AUT) scanner on a vessel, tank or pipe and come back with usable data. The machine earns its place when position matters as much as the reading. That covers wall-loss maps to be compared years apart, long weld seams, and areas where a person should not stand for hours.\u003c/p>\u003cp>It does not earn its place on a handful of thickness points, on short welds broken up by nozzles, or on a surface so rough that a hand-held probe barely couples. In those cases set-up takes longer than the inspection. A manual scan with an encoder on the probe is often the better middle course.\u003c/p>\u003ctable>\u003ccaption>Which carrier suits which job\u003c/caption>\u003cthead>\u003ctr>\u003cth>Carrier\u003c/th>\u003cth>Where it works\u003c/th>\u003cth>What usually stops it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Hand-pushed encoded frame\u003c/td>\u003ctd>Short welds, patches around supports, trial scans\u003c/td>\u003ctd>Uneven speed; the operator is still at the work face\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chain or band scanner on pipe\u003c/td>\u003ctd>Girth welds with clear pipe each side of the cap\u003c/td>\u003ctd>Nearby elbows, clamps or insulation; a band not square to the pipe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic-wheel crawler\u003c/td>\u003ctd>Large carbon steel shells and tank walls\u003c/td>\u003ctd>Austenitic steel, thick or loose coating, lap plates, wet scale\u003c/td>\u003c/tr>\u003ctr>\u003ctd>XY raster frame\u003c/td>\u003ctd>Small dense maps of pitting or suspected hydrogen damage\u003c/td>\u003ctd>The frame has to be re-fixed for every window\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vacuum or track-mounted scanner\u003c/td>\u003ctd>Non-magnetic plate and composite structure\u003c/td>\u003ctd>Rough or porous surface that leaks vacuum\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Survey the surface before you quote a single metre",
      "html": "\u003cp>Most lost data comes from the gap under the probe, not from the electronics. A flat wedge crossing a proud weld cap, a run of spatter or a lifted paint edge tilts, and the beam goes somewhere the set-up file does not know about. A corrosion map across flaking paint shows white patches that look like missing plate.\u003c/p>\u003cul>\u003cli>Run a straightedge along each scan line and mark every place the probe would rock.\u003c/li>\u003cli>Measure coating thickness at several points, and tap-test for disbonded paint. Sound crosses thin, well-bonded paint; it does not cross an air gap.\u003c/li>\u003cli>Mark lap patches, nameplates, brackets, thermowells and insulation rings on a sketch with their distance from the datum.\u003c/li>\u003cli>Check the metal temperature through a whole day, because a sunlit shell can be far hotter by early afternoon.\u003c/li>\u003cli>Look for old grinding. A shallow hollow left by an earlier repair lifts one side of a wide phased array wedge.\u003c/li>\u003c/ul>\u003cp>On curved plate, ask how the wedge is contoured. A wedge ground for the wrong diameter touches along one line only. For a map on pipe, orient the array so that its long side runs along the pipe axis wherever the scanner allows it, since that direction is straight.\u003c/p>\u003cp>Write the outcome as a coverage forecast: percent of the area that can be scanned, percent that needs surface preparation, and percent that will be left to manual probing. Give the client that figure before the job starts. It avoids an argument about gaps in the final map.\u003c/p>"
    },
    {
      "heading": "Work out the scan time from line rate, not brochure speed",
      "html": "\u003cp>Two limits decide speed. The first is mechanical. The second is how fast the instrument can finish a full set of firings, called the line rate. Multiply line rate by the distance between lines to get the fastest speed that leaves no gaps.\u003c/p>\u003cp>\u003cstrong>Example (illustrative figures).\u003c/strong> The instrument completes 60 full lines each second with the chosen averaging and range. The procedure asks for one line per 1 mm of travel. The fastest gap-free speed is 60 × 1 = 60 mm/s. A crawler rated for 150 mm/s would lose more than half of the lines if driven flat out.\u003c/p>\u003ctable>\u003ccaption>Example: time to map one 500 mm × 500 mm window\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Single probe raster\u003c/th>\u003cth>64-element linear array\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Step between strips\u003c/td>\u003ctd>3 mm\u003c/td>\u003ctd>35 mm (40 mm effective width, 5 mm overlap)\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Strips needed\u003c/td>\u003ctd>168\u003c/td>\u003ctd>15\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Travel speed\u003c/td>\u003ctd>150 mm/s\u003c/td>\u003ctd>100 mm/s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time per strip, with turnaround\u003c/td>\u003ctd>3.33 + 0.7 = 4.03 s\u003c/td>\u003ctd>5 + 2 = 7 s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scan time per window\u003c/td>\u003ctd>677 s, about 11.3 minutes\u003c/td>\u003ctd>105 s, about 1.8 minutes\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The array wins by a factor of about six on the clock. It does not win in every spot: a wide aperture is worse than a small focused probe at sizing a narrow pit, because the pit fills only a small share of the beam. Many jobs therefore use the array to find thin areas and a focused probe to size the worst of them.\u003c/p>\u003cp>Now add what the table leaves out: moving the staging, cleaning, resetting the datum, changing batteries, calibration checks and rescans. Time those on the first window and use the measured rate for the rest of the plan.\u003c/p>"
    },
    {
      "heading": "Prove the encoder over distance",
      "html": "\u003cp>The encoder ties each signal to a place. When it is wrong, the ultrasonic data can be perfect and the map still useless. Wheels wear, slip on wet paint and climb over spatter.\u003c/p>\u003cp>\u003cstrong>Worked check.\u003c/strong> A 30.0 mm encoder wheel rolls 94.2 mm per turn. After wear to 29.7 mm it rolls 93.3 mm, but the software still counts 94.2 mm. The error is 1 percent. On a 2,000 mm run by the screen, the scanner has really moved 1,980 mm, so the last indication is plotted 20 mm from its true position. That is enough to miss it when someone comes back with a grinder.\u003c/p>\u003col>\u003cli>Tape a measured length on the actual scan surface, as long as the longest continuous scan if possible.\u003c/li>\u003cli>Drive it forwards and record the difference between tape and display.\u003c/li>\u003cli>Drive it back to the start. A failure to return to zero points to slip or backlash, not to a wrong wheel diameter.\u003c/li>\u003cli>Repeat with couplant running, because a dry check says nothing about a wet wheel.\u003c/li>\u003cli>Compare the result with the tolerance and interval in the governing procedure or code, and record both numbers.\u003c/li>\u003c/ol>\u003cp>For closed girth-weld scans, overlap the start point. A clear feature at the start should reappear at the end one pipe circumference later. This is a free check on every weld.\u003c/p>"
    },
    {
      "heading": "Control the probe path as carefully as the gain",
      "html": "\u003cp>Weld scanning depends on the distance between the probe and the weld centreline. In phased array work it is called index offset; in time-of-flight diffraction (TOFD) the pair must straddle the centreline evenly. A crawler that wanders does not simply lose sensitivity. It moves the beam off the fusion face.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> A 60 degree shear beam is aimed at the bevel. The guide band sits 3 mm too far back. Along the beam, a 3 mm sideways error becomes a vertical shift of 3 ÷ tan 60° = 1.7 mm where the beam meets the same plane. On a thin wall that can put a lack-of-fusion flaw between two scan zones.\u003c/p>\u003cp>Scribe a reference line parallel to the weld before the cap is hidden by couplant. Photograph the scanner against it at the start, middle and end. On long seams use a laser line or a physical rail in place of steering by eye.\u003c/p>\u003cp>Cable drag is the hidden cause of drift on vertical shells. Support the umbilical above the machine so its weight does not steer the crawler downhill. A magnetic crawler also needs a separate fall-arrest line, fixed to structure and not to the machine frame.\u003c/p>"
    },
    {
      "heading": "Know a bad scan while the scanner is still attached",
      "html": "\u003cp>Set the rule for acceptable data before the first scan. The operator then has authority to stop, and the analyst does not have to discover gaps from an office two days later.\u003c/p>\u003ctable>\u003ccaption>Reading faults on the live display\u003c/caption>\u003cthead>\u003ctr>\u003cth>What the screen shows\u003c/th>\u003cth>Likely cause\u003c/th>\u003cth>Action at the wall\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Thin evenly spaced blank lines\u003c/td>\u003ctd>Travel faster than the line rate allows\u003c/td>\u003ctd>Slow down; rescan the strip\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Broad blank band that follows the path\u003c/td>\u003ctd>Couplant starvation or an air bubble under the wedge\u003c/td>\u003ctd>Raise flow, purge the wedge, repeat\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Blank patch at the same place on two passes\u003c/td>\u003ctd>Surface obstruction or loose coating\u003c/td>\u003ctd>Clean, then probe by hand\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Backwall steps by a constant amount\u003c/td>\u003ctd>Wrong gate or echo, often a coating echo being timed\u003c/td>\u003ctd>Check the A-scan before calling wall loss\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Smooth slope across a whole strip\u003c/td>\u003ctd>Wedge lifting at one edge or genuine taper\u003c/td>\u003ctd>Turn the probe 180 degrees and rescan\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Readings near half or double the wall\u003c/td>\u003ctd>Gate has jumped to a different backwall echo or a mid-wall reflector\u003c/td>\u003ctd>Verify by manual thickness reading\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last row deserves care. A reading of half the expected wall may be a lamination and not an error. Do not filter such points out until a person has looked at the raw waveform.\u003c/p>\u003cp>Keep unprocessed waveforms, not only the coloured map. Without them, nobody can later tell a gating mistake from a corrosion pit.\u003c/p>"
    },
    {
      "heading": "Plan the data before it exists",
      "html": "\u003cp>A map at 1 mm by 3 mm over the 500 mm window above holds 501 × 168 = 84,168 waveforms. At 512 one-byte samples each, that is about 43 MB. A shell with 200 such windows gives 8.6 GB before any phased array channels are added. Check that the instrument, the site laptop and the transfer method can carry it.\u003c/p>\u003cp>Name files from the asset outward: equipment number, component, window, scan direction, revision. Put the datum in the file as well as in the report. The follow-on problem of matching files to locations is covered in \u003ca href=\"/blog/encoded-paut-data-is-worthless-without-location-identity\">why encoded data needs a location identity\u003c/a>, and storage habits in \u003ca href=\"/blog/paut-data-management-bottleneck\">the phased array data bottleneck\u003c/a>.\u003c/p>\u003ch3>Agree the deliverable\u003c/h3>\u003cul>\u003cli>The coverage actually achieved, drawn on the component, with every gap explained.\u003c/li>\u003cli>The minimum reading for each window, its coordinates, and whether it was confirmed by hand.\u003c/li>\u003cli>The set-up file, reference block identity, sensitivity setting and the before-and-after calibration checks.\u003c/li>\u003cli>Raw data in a format the owner can open, plus the software name and version.\u003c/li>\u003cli>A list of indications with position, length, height where measured, and the technique used to size them.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Handle findings and limits honestly",
      "html": "\u003cp>When the map shows a thin area, clean the spot and confirm it with a small-diameter probe at right angles to the first scan. Record both readings. Then pass the data to the owner's engineer, who decides what it means for service. The inspector reports thickness and position, not fitness.\u003c/p>\u003cp>A scanner in thickness mode is close to blind to tight vertical cracks, since they reflect little sound straight back. An angled weld scan will likewise not map general corrosion well. If both threats are credible, plan two scans.\u003c/p>\u003cp>Edges are another blind strip. The probe centre cannot reach the last part of a plate beside a nozzle or support ring, so state the width of that strip in millimetres. In a TOFD set-up, remember the near-surface zone hidden by the lateral wave; the trade-offs are set out in when to combine phased array and TOFD.\u003c/p>\u003cp>Automation removes some operator variation in probe movement. It leaves interpretation to people. Keep the scanner operator and the analyst in contact through the first windows, and have the analyst open real files on site before the staging moves.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How fast can an automated UT scanner move?",
      "a": "As fast as the instrument line rate multiplied by the spacing between recorded lines. If it finishes 60 lines a second and you need one per millimetre, the limit is 60 mm/s, whatever the motor can do."
    },
    {
      "q": "Can a magnetic crawler run on stainless steel?",
      "a": "Not on ordinary austenitic grades, which are not attracted enough to hold it. Use a band, a track or a vacuum-held scanner. Duplex steel is partly magnetic, so test the holding force on a sample with the full payload."
    },
    {
      "q": "Does paint have to be removed before scanning?",
      "a": "Not always. Thin paint that is firmly bonded can be scanned if the calibration allows for it and the timing method excludes its thickness. Loose, blistered or patchy paint must come off."
    },
    {
      "q": "How often should the encoder be checked?",
      "a": "At the interval in the governing procedure. Good practice adds a check after any wheel change, any fall or knock, and whenever a scan fails to close on its start point."
    },
    {
      "q": "How much missing data is acceptable?",
      "a": "Take the limit from the code or written procedure. If neither gives one, agree it before the scan, and say whether two adjacent missing lines count differently from the same number spread out."
    },
    {
      "q": "Who should sign the results?",
      "a": "A person certified in the technique used, at the level the employer's written practice and the contract require for interpretation. Being trained to drive the scanner is a separate skill."
    }
  ],
  "related": [
    "/automation",
    "/phased-array",
    "/deepdives/guided-wave-screening-program-design"
  ],
  "references": [
    {
      "label": "Eddyfi: The efficiency of phased array UT for corrosion mapping",
      "url": "https://blog.eddyfi.com/en/the-efficiency-of-phased-array-ut-for-corrosion-mapping"
    },
    {
      "label": "Evident: MapROVER motorised corrosion mapping scanner",
      "url": "https://ims.evidentscientific.com/en/products/industrial-scanners/maprover"
    },
    {
      "label": "Los Alamos National Laboratory: ultrasonic examination procedure NDE-UT-501",
      "url": "https://engstandards.lanl.gov/esm/welding/vol6/ITM-1306-NDE-UT-501.pdf"
    },
    {
      "label": "University of Strathclyde: Crawler-based automated non-contact ultrasonic inspection of large structural assets",
      "url": "https://strathprints.strath.ac.uk/id/eprint/82473"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://advanced-ndt-techniques.vercel.app/deepdives/automated-ut-scanner-deployment-2026" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://advanced-ndt-techniques.vercel.app/deepdives/automated-ut-scanner-deployment-2026", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
