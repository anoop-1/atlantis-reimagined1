// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "aerospace-ndt-standards",
  "path": "/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control",
  "title": "Aerospace FPI Process Control: What Each Check Protects",
  "description": "Aerospace fluorescent penetrant process control explained: cleaning, dwell, rinse, drying, developer time, daily checks and what to do when one fails.",
  "h1": "Fluorescent penetrant inspection process control for aerospace parts",
  "summary": "Aerospace FPI process control keeps cleaning, dwell, removal, drying, developer and lighting within proven limits, because a line that has drifted shows the same blank surface as a sound part. The largest losses come from wet or smeared cracks, over-rinsing and overheated dye. Each check should lead straight to the parts affected if it fails.",
  "offer": "consulting",
  "handoff": "Shops that inherit an older penetrant procedure can have it compared, step by step, with the current ASTM E1417 edition and the customer supplement by an outside Level III.",
  "related": [
    "/standards/engine-disk-bore-inspection-eddy-current-array",
    "/standards/nadcap-audit-readiness-aerospace-ndt-shop",
    "/guides/customer-supplement-flowdown-job-pack-traceability"
  ],
  "references": [
    {
      "label": "FAA-sponsored review of fluorescent penetrant inspection literature (US DOT ROSA P 94150)",
      "url": "https://rosap.ntl.bts.gov/view/dot/94150/dot_94150_DS1.pdf"
    },
    {
      "label": "FAA-sponsored study of cleaning and drying before FPI (US DOT ROSA P 94495)",
      "url": "https://rosap.ntl.bts.gov/view/dot/94495/dot_94495_DS1.pdf"
    },
    {
      "label": "Quality Magazine, ASTM E1417 key changes and updates",
      "url": "https://www.qualitymag.com/articles/96943-astm-e1417-key-changes-and-updates"
    },
    {
      "label": "NTSB investigation DCA96MA068, engine fan hub fracture",
      "url": "https://www.ntsb.gov/investigations/pages/dca96ma068.aspx"
    }
  ],
  "sections": [
    {
      "heading": "The control problem: a clean-looking part proves nothing",
      "html": "\u003cp>Fluorescent penetrant inspection (FPI) is a chain of chemical and timing steps. A good line shows a crack as a bright line under ultraviolet light. A line that has drifted shows nothing, and nothing is also what a sound part looks like. Process control exists because the inspector cannot tell those two results apart by looking at the part.\u003c/p>\u003cp>The person this is written for runs an FPI line in a machining or overhaul shop and signs the daily checks. The job is to know which checks catch which failures, so that a bad reading leads to the right parts being recalled. A shop that logs numbers without knowing what they protect will keep an excellent log of a failing line.\u003c/p>\u003cp>The controlling documents are normally ASTM E1417, the customer's own specification and the part technique sheet. The customer's document wins where it is tighter. This page explains the reasons behind the controls. Take limits from the edition your contract names.\u003c/p>"
    },
    {
      "heading": "How a crack becomes visible, step by step",
      "html": "\u003cp>Penetrant enters a crack by capillary action. The surface film is then washed away while the liquid in the crack stays put. Developer draws some of it back out and spreads it into a mark wide enough to see. Each stage can fail in its own way.\u003c/p>\u003ctable>\u003ccaption>Failure at each stage and the evidence that would reveal it\u003c/caption>\u003cthead>\u003ctr>\u003cth>Stage\u003c/th>\u003cth>What goes wrong\u003c/th>\u003cth>Evidence worth keeping\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Pre-clean and dry\u003c/td>\u003ctd>Oil, scale, water or solvent fills the crack first\u003c/td>\u003ctd>Cleaning method, water-break check, dryer temperature and time\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrant dwell\u003c/td>\u003ctd>Too short, or the film dries on the part\u003c/td>\u003ctd>Start and stop time for each load\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Emulsifier or rinse\u003c/td>\u003ctd>Over-removal pulls liquid out of the crack\u003c/td>\u003ctd>Contact time, concentration, rinse time and pressure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dry\u003c/td>\u003ctd>Heat dulls the dye, or wet areas stay cloudy\u003c/td>\u003ctd>Oven reading and time in the oven\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Developer\u003c/td>\u003ctd>Missing in holes and slots, or applied too thick\u003c/td>\u003ctd>Coverage check under both kinds of light\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Viewing\u003c/td>\u003ctd>Glare, dirty lamp, eyes not adapted, faded dye\u003c/td>\u003ctd>Lamp reading, ambient light reading, inspector's start time\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Read the table from bottom to top when a known defect has been missed. The last stages are the quickest to test. The first are the ones most often at fault, and the hardest to prove afterwards.\u003c/p>"
    },
    {
      "heading": "Cleaning and drying carry more risk than the penetrant tank",
      "html": "\u003cp>An FAA-sponsored literature review collected the evidence on contaminated cracks. In one Rolls-Royce study, cracks holding water had to be about 40 times larger to reach the same detection level, and cracks holding solvent about 12 times larger. No change of penetrant can recover that loss.\u003c/p>\u003cp>Mechanical cleaning causes a quieter problem. Blasting and abrading move soft metal across the crack mouth. A companion FAA study of engine alloys found that wet glass bead, plastic media at 80 psi and 240 or 320 grit abrasive damaged the surface and lost indications. It did not recommend wet glass bead or the 240 and 320 grits before FPI on critical rotating parts. Its results for nickel alloys were more settled than those for titanium.\u003c/p>\u003cp>Drying gave better news. The same work compared a hot-water flash dry of at least 150 °F with an oven at up to 225 °F and found no significant difference at the temperatures tested. Either can work. What cannot work is a part pulled out early because the next load is waiting.\u003c/p>\u003cul>\u003cli>Write the cleaning method on the technique sheet by name, not as \"clean as required\".\u003c/li>\u003cli>If metal has been smeared, specify an etch and a full residue rinse. Acid left behind weakens the dye.\u003c/li>\u003cli>Watch cleaner chemistry. The review reports possible harm where silicates exceed 0.5 per cent.\u003c/li>\u003cli>Do not follow one penetrant type with another on the same part without a proven cleaning step. Old residue lowers the brightness of the new.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Titanium airframe parts need their own cleaning plan",
      "html": "\u003cp>Titanium fittings, bulkheads and fastener holes crack from fatigue, fretting and tooling damage. The metal smears easily when machined with a dull tool or dressed by hand, and hot work can leave a hard, oxygen-rich layer known as alpha case. Both change what penetrant can reach.\u003c/p>\u003cp>For a machined titanium part the usual answer is a controlled chemical etch before inspection, with the amount removed measured on a coupon. One study quoted in the FAA review needed at least 0.0002 in. (0.0051 mm) of metal removed from sanded aluminium to restore detection of quench cracks. That is a research result on another alloy, so it is not a limit to copy to titanium. The drawing decides how much a part can lose.\u003c/p>\u003cp>Fastener holes are the other weak spot. Dye is slow to rinse from a small deep hole and developer rarely coats the wall evenly. Where the hole is the critical site, eddy current with a rotating probe is commonly the primary method and penetrant covers the open surface.\u003c/p>"
    },
    {
      "heading": "Dwell, emulsifier and rinse: three clocks that interact",
      "html": "\u003cp>Long penetrant dwell is mostly harmless if the film stays wet. The FAA review found typical minimum dwell times from 5 to 60 minutes across specifications, and one engine maker's trial gave its highest sensitivity at 30 minutes. The time for a given part comes from its technique sheet, and tight fatigue cracks sit at the long end.\u003c/p>\u003cp>Removal works the other way: the shortest time that leaves a readable background is the target. In data quoted by the review, stretching the rinse from 25 to 60 seconds cut sensitivity by 38 per cent for a water-washable system. Going from 20 to 60 seconds cost about 13 per cent for a medium-sensitivity post-emulsifiable system and about 4 per cent for a high-sensitivity one. That gap is one reason post-emulsifiable systems are favoured for fatigue-critical parts.\u003c/p>\u003cp>Example: suppose a water-washable indication starts at 100 brightness units. After the longer rinse it would sit near 62. The matching figures for the other two systems would be about 87 and 96. If the inspector needs 70 units to notice the mark on that surface, only the first system has failed. The units and the threshold are invented for illustration. The percentages come from the review.\u003c/p>\u003cp>Emulsifier needs both a concentration check and a timed immersion. A strong bath with a correct timer still over-removes. If the refractometer reads high, record the bath correction and look back at the loads processed since the last good reading.\u003c/p>"
    },
    {
      "heading": "Heat, light and time: how brightness is lost",
      "html": "\u003cp>Dye is an organic compound and heat destroys it. The review puts the start of decomposition near 160 °F (71 °C) and nearly complete loss close to 200 °F (94 °C). This is why the drying oven after penetrant is controlled more tightly than the one before it. Confusing the two ovens on a work card is an easy mistake with a serious result.\u003c/p>\u003cp>Ultraviolet light also fades an indication while it is being studied. An inspector who returns to a doubtful mark five times may be looking at a weaker mark each time. Photograph it early, then evaluate.\u003c/p>\u003cp>Moisture is the third cause. Developer on a damp part gives dull, milky marks. Dry powder needs a dry surface, and a cold part brought in from another building may gather condensation that nobody notices.\u003c/p>\u003cp>Developer itself is not optional on fatigue-critical work. In one data set in the review, inspection without developer never reached 90 per cent detection, even with cracks up to 19 mm long. With developer it reached that level at 2 mm.\u003c/p>"
    },
    {
      "heading": "Which checks belong to the shift, the week and the year",
      "html": "\u003cp>ASTM E1417 sets a table of checks and maximum intervals, and allows a longer interval only with evidence. Recent revisions have moved several of them. The changes below are as summarised in a Quality Magazine review. Confirm each one in the edition you are audited to.\u003c/p>\u003ctable>\u003ccaption>Reported E1417 changes and what each check protects\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Reported change\u003c/th>\u003cth>Failure it catches\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Ultraviolet lamp integrity\u003c/td>\u003ctd>Weekly to daily\u003c/td>\u003ctd>Cracked or dirty filter, failed light-emitting diode\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lamp warm-up\u003c/td>\u003ctd>Ten minutes for lamps that are not LED; LED exempt\u003c/td>\u003ctd>Low output at the start of a shift\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrant brightness\u003c/td>\u003ctd>Quarterly to twice a year\u003c/td>\u003ctd>Aged or contaminated penetrant\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dryer oven verification\u003c/td>\u003ctd>Quarterly to twice a year\u003c/td>\u003ctd>Burned dye from a drifting controller\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water pressure, water temperature and air pressure gauges\u003c/td>\u003ctd>Twice a year to yearly calibration\u003c/td>\u003ctd>Hidden over-washing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water content of certain water-based penetrants\u003c/td>\u003ctd>Weekly refractometer check\u003c/td>\u003ctd>Diluted bath with less dye per crack\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Alongside the instrument checks sits the system performance test, run on a known defect panel before parts are processed. It tests the whole chain, including people. Compare the panel with a photograph of its result when new, not with last week's memory. A panel that is poorly cleaned loses its own cracks over time, so a slow fade can mean a dirty panel, a tired line or both.\u003c/p>\u003cp>When a check fails, the question is always the same: which parts went through since the last pass? The answer has to come from the log within minutes. That is why load numbers and times matter as much as readings.\u003c/p>"
    },
    {
      "heading": "Worked example: sizing a rack to the developer window",
      "html": "\u003cp>Developer needs a minimum time to draw dye out, and marks spread and blur if they are left too long. The specification gives both ends of that window. The planner has to fit the inspection between them.\u003c/p>\u003ctable>\u003ccaption>Example: one rack, using an illustrative window of 10 to 120 minutes\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>40 parts on the rack\u003c/th>\u003cth>31 parts on the rack\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Wait before the first part\u003c/td>\u003ctd>10 min\u003c/td>\u003ctd>10 min\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Viewing at 3.5 min each\u003c/td>\u003ctd>140 min\u003c/td>\u003ctd>108.5 min\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Age of the last part when finished\u003c/td>\u003ctd>150 min\u003c/td>\u003ctd>118.5 min\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inside the 120 min limit?\u003c/td>\u003ctd>No, late by 30 min\u003c/td>\u003ctd>Yes, with 1.5 min spare\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The limit works out as (120 − 10) ÷ 3.5 = 31.4, so 31 parts is the largest rack. A margin of ninety seconds is thin. One doubtful indication would use it up. A sensible planner would load 24 to 26, or put a second inspector on the rack.\u003c/p>\u003cp>The same sum can be run for penetrant dwell, where a slow manual rinse station holds the later parts in the bath longer than the first ones. Overlong developer time on the tail of a rack is a common hidden fault, because the first parts always look good.\u003c/p>"
    },
    {
      "heading": "Viewing: the step that depends on a person",
      "html": "\u003cp>The booth must be dark enough, the lamp strong enough at the working distance, and the inspector adapted to the dark. Measure lamp output where the part is held, not at the filter face. White clothing, stray fluorescent residue on gloves and light from a monitor all raise the background.\u003c/p>\u003cp>Turn the part. A crack at the root of a fillet can be hidden by a bead of trapped developer. Holes, slots and threads need a mirror or a small light guide. The NTSB's inquiry into a fan hub fracture made this concrete. It concluded that a detectable crack had been missed at FPI, and it recommended work on drying, developer coverage of hole walls, tracking of development time and better fixtures for handling large parts.\u003c/p>\u003cp>A wipe-and-redevelop test helps to separate a surface smear from a real opening. Wipe once with a lightly dampened swab, apply developer again and watch for the mark to return. How many times this may be done should be stated in the procedure, since each wipe removes some dye.\u003c/p>"
    },
    {
      "heading": "Handling a relevant indication, and the record that supports it",
      "html": "\u003col>\u003cli>Note the length, shape and position before anyone touches the mark.\u003c/li>\u003cli>Photograph it with a scale while it is fresh.\u003c/li>\u003cli>Judge it against the acceptance criteria named on the drawing or in the manual, and no others.\u003c/li>\u003cli>If blending is allowed, etch and inspect again afterwards. Blending alone can close the crack mouth.\u003c/li>\u003cli>If it is a crack in a life-limited part, stop and send it to the engineering authority. Do not process it a second time to see whether it goes away.\u003c/li>\u003c/ol>\u003cp>The record ties a serial number to a load, and the load to a set of conditions. It should name the penetrant family and batch, technique sheet and revision, dwell and emulsifier times, oven used, developer type, lamp and meter serial numbers, inspector and result. A line saying \"FPI accepted\" cannot be defended when a daily check later turns out to have failed. The \u003ca href=\"/guides/customer-supplement-flowdown-job-pack-traceability\">job pack traceability guide\u003c/a> shows how to carry customer supplements through the same paperwork.\u003c/p>"
    },
    {
      "heading": "What a controlled line still cannot find",
      "html": "\u003cp>FPI sees only flaws open to the inspected surface. It misses buried flaws, cracks packed with oxide or old coating, and cracks held shut by compressive stress from peening. Porous coatings give a background that hides everything. The length it shows is the surface length, and says little about depth.\u003c/p>\u003cp>Good control narrows the spread of results. It does not turn FPI into a measurement. Where a missed crack would be critical, a second method on the high-stress feature gives more protection than a second penetrant pass, because the second pass shares the weaknesses of the first. The \u003ca href=\"/standards/engine-disk-bore-inspection-eddy-current-array\">disk bore article\u003c/a> works through one such case.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Which standard controls aerospace FPI?",
      "a": "ASTM E1417 is the usual process standard, with the customer's specification on top. The drawing or manual gives the acceptance criteria. Always work to the edition named in the contract."
    },
    {
      "q": "Why is the oven temperature after penetrant so important?",
      "a": "Fluorescent dye breaks down with heat. An FAA-sponsored review puts the start of the loss near 160 °F and almost complete loss near 200 °F. An oven that has drifted upward can weaken every indication in a load with no visible sign."
    },
    {
      "q": "Can parts be grit blasted before penetrant inspection?",
      "a": "Only if the approved procedure allows it, and usually with an etch afterwards. Blasting can move metal across a crack opening. FAA-sponsored work found lost indications after several common media."
    },
    {
      "q": "What should happen when the daily panel test fails?",
      "a": "Stop the line, find the cause and repeat the test. Then identify every part processed since the last good test and decide with the responsible Level 3 which must be cleaned and inspected again."
    },
    {
      "q": "Is a longer penetrant dwell always safer?",
      "a": "It rarely harms if the film stays wet, but it does not repair poor cleaning. A penetrant that dries on the surface becomes hard to remove and raises the background."
    },
    {
      "q": "Does FPI measure crack depth?",
      "a": "No. The brightness and spread of a mark give a rough hint of volume at most. Depth needs another method or controlled removal under engineering direction."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://aerospace-ndt-standards.vercel.app/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://aerospace-ndt-standards.vercel.app/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
