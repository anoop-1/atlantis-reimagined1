// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "rail-ndt-resource",
  "path": "/rail/thermite-weld-inspection-on-continuous-welded-rail",
  "title": "Thermite Weld Inspection on Continuous Welded Rail",
  "description": "Inspect thermite rail welds before and after traffic: defect positions, 70, 45 and 0 degree probe set-ups, foot coverage limits, decisions and records.",
  "h1": "Thermite weld inspection on continuous welded rail",
  "summary": "Inspect a thermite rail weld after final grinding and cooling: check the record, alignment and collar by eye, then test head, web and foot with 0°, 45° or 37.5°, and 70° probes from both sides. The outer foot is hardest to reach, so report it clearly when it was not covered.",
  "offer": "inspection",
  "handoff": "Bring in outside testers when a possession has more welds than the local crew can test, or when a batch shows repeated foot echoes. Provide rail section, weld list, kit batches and the acceptance standard.",
  "related": [
    "/rail/rail-flaw-detection-vehicle-types-and-tradeoffs",
    "/track-assessment"
  ],
  "references": [
    {
      "label": "FRA Track Inspector Rail Defect Reference Manual (2015)",
      "url": "https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/15669/Final%20FRA%20Rail%20Manual%20July%2029%202015_031716.pdf"
    },
    {
      "label": "49 CFR 213.113, Defective rails",
      "url": "https://www.law.cornell.edu/cfr/text/49/213.113"
    },
    {
      "label": "EN 16729-5:2023, Non-destructive testing on welds in track",
      "url": "https://standards.iteh.ai/catalog/standards/cen/d8cbeb0a-6019-4212-b329-d2241a40baf1/en-16729-5-2023"
    },
    {
      "label": "RAILECT project: phased array testing of thermite rail welds",
      "url": "https://cordis.europa.eu/project/id/222425/reporting"
    },
    {
      "label": "Texas public project specification: rail weld ultrasonic testing",
      "url": "https://ftp.dot.state.tx.us/pub/txdot-info/hou/projects/hempstead-road-uprr/track/rail-weld.pdf"
    },
    {
      "label": "ARTC work instruction ETN-01-06: aluminothermic weld defects",
      "url": "https://extranet.artc.com.au/docs/eng/track-civil/workinstruct/rail/ETN-01-06.pdf"
    }
  ],
  "sections": [
    {
      "heading": "The order of checks on a new field weld",
      "html": "\u003cp>A thermite weld is a small casting made outdoors, joined to rolled steel on both sides. Inspect it in the order that lets each step help the next: identity, profile grinding, visual, alignment, then ultrasound. Testing a hot or badly ground weld wastes time and gives echoes nobody can defend.\u003c/p>\u003col>\u003cli>Match the weld number, track, rail, kilometre or milepost, kit batch and welder to the weld record.\u003c/li>\u003cli>Let the weld cool to the temperature allowed for the probes and couplant.\u003c/li>\u003cli>Check that risers, fins and mould sand are gone from the running surface, fishing area and foot edges.\u003c/li>\u003cli>Finish-grind the head, then measure alignment.\u003c/li>\u003cli>Look at the whole collar with a light and mirror, including the underside of the foot.\u003c/li>\u003cli>Test by ultrasound from the head, the web and the reachable upper faces of the foot.\u003c/li>\u003cli>Mark, record and release, or mark and hold.\u003c/li>\u003c/ol>\u003cp>The procedure of the track owner sets the limits. In Europe, EN 16729-5 describes visual and ultrasonic testing of welds in track for rail profiles to EN 13674-1. It does not say how many welds to test and does not approve the welding process, so the contract has to do both.\u003c/p>"
    },
    {
      "heading": "How a thermite weld goes wrong",
      "html": "\u003cp>Defects follow the pour. Preheat, gap, mould fit, tapping time and cooling each leave a recognisable fault, and each fault prefers one part of the section.\u003c/p>\u003ctable>\u003ccaption>Defect, cause and usual position in the weld\u003c/caption>\u003cthead>\u003ctr>\u003cth>Defect\u003c/th>\u003cth>Likely cause\u003c/th>\u003cth>Where to look\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lack of fusion\u003c/td>\u003ctd>Low or uneven preheat, rail ends cut out of square, misaligned mould\u003c/td>\u003ctd>Along the fusion faces, usually in the foot or head\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Porosity\u003c/td>\u003ctd>Moisture in the mould, luting, crucible or kit; early tapping\u003c/td>\u003ctd>Head, web or foot, open to the surface or hidden\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Slag or sand inclusion\u003c/td>\u003ctd>Luting or mould sand falling into the gap, dirty crucible, poor preheat\u003c/td>\u003ctd>Foot and web\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shrinkage cavity or crack\u003c/td>\u003ctd>Rail movement or vibration while the metal freezes, or low preheat\u003c/td>\u003ctd>Upright and across the rail, in the lower web and foot\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hot tear\u003c/td>\u003ctd>Shearing the head metal before the steel is solid enough\u003c/td>\u003ctd>Open tear on the gauge or field side of the head\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Finning and cold lap\u003c/td>\u003ctd>Poor mould fit, broken or misaligned mould, luting failure\u003c/td>\u003ctd>Foot edges and collar toes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fatigue crack\u003c/td>\u003ctd>Any of the above after traffic, or a sharp collar toe\u003c/td>\u003ctd>From head, web or foot, sometimes into the parent rail\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The causes and positions for casting faults follow a work instruction from the Australian Rail Track Corporation (ARTC). They are common patterns, not proof of cause for a given weld.\u003c/p>\u003cp>The Federal Railroad Administration (FRA) rail manual adds that a crack starting in the weld can move into the adjoining rail. For that reason, an in-service test should extend past the collar and not stop at the visible weld edge.\u003c/p>"
    },
    {
      "heading": "Grinding, alignment and the visual check",
      "html": "\u003cp>The visual check finds more than surface marks. A foot with a missing section of collar, a step between rail ends or metal that has run out through the luting all point to a poor pour inside. Record these signs before the grinder removes them.\u003c/p>\u003cp>Measure vertical and horizontal alignment with the straightedge length and tolerance named in the owner’s standard. A dipped weld is a dynamic load source at every wheel. A peaked weld may be ground, but repeated correction removes head metal and can expose porosity.\u003c/p>\u003cp>Look for blueing or a hard, glazed patch on the head. Heavy grinding heat can form a brittle surface layer that later cracks. Also look for arc strikes and copper from bonding leads close to the weld. Signal bonds and other attachments near a weld can start cracks of their own.\u003c/p>"
    },
    {
      "heading": "Probe positions that cover the section",
      "html": "\u003cp>Three beam directions form the core of a hand ultrasonic test (UT). One published public rail specification in Texas calls for 70°, 37.5° or 45°, and 0° probes on every thermite weld before the track opens. The jobs are different: 70° for transverse flaws across the head, 37.5° or 45° for the fillet, web and base, and 0° for head, web and base, with a side-of-head position for vertical splits.\u003c/p>\u003ctable>\u003ccaption>Example: where the beam lands for a 172 mm high rail section (geometry only)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Beam\u003c/th>\u003cth>Target\u003c/th>\u003cth>Distance from probe exit point to target\u003c/th>\u003cth>Sound path\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>70° from the running surface\u003c/td>\u003ctd>Flaw 10 mm deep in head\u003c/td>\u003ctd>27 mm\u003c/td>\u003ctd>29 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>70° from the running surface\u003c/td>\u003ctd>Flaw 30 mm deep in head\u003c/td>\u003ctd>82 mm\u003c/td>\u003ctd>88 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>45° from the running surface\u003c/td>\u003ctd>Foot below the web\u003c/td>\u003ctd>172 mm\u003c/td>\u003ctd>243 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>37.5° from the running surface\u003c/td>\u003ctd>Foot below the web\u003c/td>\u003ctd>132 mm\u003c/td>\u003ctd>217 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>0° from the running surface\u003c/td>\u003ctd>Foot below the web\u003c/td>\u003ctd>Directly below\u003c/td>\u003ctd>172 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Scan each angled probe towards the weld from both sides. Lack of fusion lies along a rail end face, so a beam from one direction may glance off while the beam from the other side returns. For the head, run the gauge, centre and field positions separately. One central pass does not fill the full width.\u003c/p>\u003cp>The outer foot is the weak spot. A beam from the running surface travels down the web and lights up only the strip of foot below it. The two foot flanges need a probe on their sloping upper faces or a dedicated fixture. If ballast, a sleeper or the collar prevents that, write “foot flanges not tested” in the report.\u003c/p>"
    },
    {
      "heading": "Tandem and phased array options",
      "html": "\u003cp>A single probe is poor at finding a smooth vertical face deep in the web, because the beam reflects forward instead of back. A tandem pair solves this: one probe sends, a second probe further along the head receives the reflection that has bounced off the foot. A frame keeps the two moving in opposite steps so that the test point travels up and down the weld centre line.\u003c/p>\u003cp>Phased array can form many of these paths without moving two probes by hand. The European RAILECT project built a clamp-on phased array prototype for one rail profile and reported a test time below 20 minutes per weld. It compared results with radiography and manual ultrasound. The project page also states that welds of this type were often checked only by eye, which leaves internal faults unknown.\u003c/p>\u003cp>Radiography shows porosity and slag well in a workshop sample, but it needs access on both sides, an exclusion zone and possession time. It is also weak on tight cracks that do not line up with the beam. Most railways therefore keep it for procedure trials and disputes.\u003c/p>"
    },
    {
      "heading": "Setting sensitivity for cast metal",
      "html": "\u003cp>The weld metal is coarse and scatters sound. A gain that suits rolled rail may lose a real flaw behind the centre line, while a gain set for the worst weld fills the screen with grass. Calibrate on a rail piece containing a thermite weld from the same process, with drilled holes in head, web and foot on the far side of the weld.\u003c/p>\u003cul>\u003cli>Check probe exit point and actual angle; wear on a rail wedge changes both.\u003c/li>\u003cli>Set the range so the foot corner echo appears before the last fifth of the screen.\u003c/li>\u003cli>Compare response through parent rail with response through weld metal, and record the transfer difference.\u003c/li>\u003cli>Use a 0° foot echo as a coupling check at each side of the collar.\u003c/li>\u003cli>Repeat the reference check at the start, the end, after a break and after any knock or cable fault.\u003c/li>\u003c/ul>\u003cp>Collar edges give steady echoes. Learn them on a sound weld from the same mould type and keep a sketch with the technique sheet. A flaw usually shows from only part of the width, shifts when the probe is angled slightly, or appears on one side of the weld and not the other.\u003c/p>"
    },
    {
      "heading": "Accept, repair or cut out",
      "html": "\u003cp>Do not borrow a limit from another railway. The Texas specification mentioned above calibrates on a 1/32 inch flat-bottom hole and rejects a single reflective surface of 1/16 inch or larger, or three or more 1/32 inch surfaces in the scan range. Those values belong to that contract, method and calibration.\u003c/p>\u003cp>After the weld enters service in the United States, a different rule applies. Under 49 CFR 213.113 a defective weld is a field or plant weld with discontinuities or pockets that individually exceed 5% of the rail head area, or 10% in the aggregate, oriented in or near the transverse plane. A weld defect that runs lengthwise through the weld section is treated as a split web instead. The remedial action depends on size and is listed in the table in paragraph (c). Read that table directly; no figure is repeated here.\u003c/p>\u003ctable>\u003ccaption>Example: field decisions for a new weld before it is released\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>First action\u003c/th>\u003cth>Usual next step\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Clear echo in the foot fusion face from both directions\u003c/td>\u003ctd>Hold the weld and mark it\u003c/td>\u003ctd>Cut out and re-weld; keep the piece for sectioning\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Single small echo in head, seen from one side\u003c/td>\u003ctd>Repeat with second operator and other angle\u003c/td>\u003ctd>Compare with contract limit; re-test after some traffic if accepted\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Surface pores after grinding\u003c/td>\u003ctd>Measure group size, dress lightly\u003c/td>\u003ctd>Accept, head repair or replace as the owner’s standard allows\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Loss of foot echo through the web\u003c/td>\u003ctd>Check coupling, then scan the web from its side\u003c/td>\u003ctd>Treat as a possible cavity until disproved\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alignment out of tolerance, no echo\u003c/td>\u003ctd>Re-measure when cool\u003c/td>\u003ctd>Grind, re-align or cut out\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A cut-out creates two new problems: a closure rail with two welds instead of one, and a change in rail length that affects stress-free temperature. Tell the track engineer before the saw starts, not after.\u003c/p>"
    },
    {
      "heading": "Testing welds already in traffic",
      "html": "\u003cp>For older welds, the main threats are fatigue from the collar toe, web cracks along old shrinkage and transverse growth in the head. A detector car sees much of the head and web, but it has only a moment over each weld and will treat collar echoes as normal. Hand testing is worth planning where a line has a history of weld breaks, where kits from one batch have failed, or where a car reports repeated loss of bottom echo.\u003c/p>\u003cp>Rank welds by consequence and evidence: bridges and tunnels, tight curves, dipped welds, welds poured in poor weather, welds near insulated joints and welds with a missing record. A rail break in cold weather opens a gap, so finish the priority list before the coldest months.\u003c/p>\u003cp>Operators who test only parent rail need extra practice on cast welds. The guide on \u003ca href=\"/rail/rail-flaw-detection-vehicle-types-and-tradeoffs\">rail flaw detection vehicles\u003c/a> explains what a car hands over to a walking crew, and what it cannot resolve at speed.\u003c/p>"
    },
    {
      "heading": "Record for each weld",
      "html": "\u003cul>\u003cli>Weld number, line, track, rail side, position and coordinates\u003c/li>\u003cli>Rail section and grade on each side, kit type and batch, welder, date and rail temperature\u003c/li>\u003cli>Alignment readings with the straightedge length used\u003c/li>\u003cli>Visual findings, with photographs of both collar sides and the foot\u003c/li>\u003cli>Instrument, probes, actual angles, reference piece and gain\u003c/li>\u003cli>Each beam direction and surface scanned, and the parts that could not be reached\u003c/li>\u003cli>Position, depth, length, amplitude and beam direction for each echo\u003c/li>\u003cli>Decision, limit applied, paint mark, operator and time released to traffic\u003c/li>\u003c/ul>\u003cp>Keep the kit batch and weather in the same file as the test result. When three welds from one shift show the same foot echo, that link leads to the cause within minutes. Without it, each weld looks like bad luck.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How soon after pouring can ultrasonic testing start?",
      "a": "Once the weld has been ground and has cooled below the limit of the probe and couplant. Sound velocity also changes with temperature, so a weld that is still warm shifts the plotted position."
    },
    {
      "q": "Does a good visual result mean the weld is sound?",
      "a": "No. Lack of fusion in the foot, web cavities and most porosity cannot be seen from outside. The visual check finds mould and pour faults that tell you where to look harder."
    },
    {
      "q": "Which defect matters most in a thermite weld?",
      "a": "Planar faults such as lack of fusion and cracks across the rail, because they grow under bending. In the foot they are also under tension when the wheel is over the weld and hard to reach by probe."
    },
    {
      "q": "Can one 0° probe test the weld?",
      "a": "It can show cavities, horizontal faults and loss of the foot echo. It cannot be relied on for vertical or transverse planes, which reflect little sound back to it. Angled probes are needed as well."
    },
    {
      "q": "Can a flaw detection vehicle replace the hand test?",
      "a": "Not for acceptance of a new weld. A car screens long lengths from the running surface and misses the outer foot. Hand testing takes time at one place and uses more directions."
    },
    {
      "q": "Should the test cover rail beyond the collar?",
      "a": "Yes. The heat-affected zone sits outside the visible collar and cracks may run into the parent rail. The technique sheet should give the scanned length on both sides."
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://rail-ndt-resource.vercel.app/rail/thermite-weld-inspection-on-continuous-welded-rail" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://rail-ndt-resource.vercel.app/rail/thermite-weld-inspection-on-continuous-welded-rail", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
