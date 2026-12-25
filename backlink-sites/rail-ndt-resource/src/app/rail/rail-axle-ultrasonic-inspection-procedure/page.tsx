// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "rail-ndt-resource",
  "path": "/rail/rail-axle-ultrasonic-inspection-procedure",
  "title": "Rail Axle Ultrasonic Inspection: Writing the Procedure",
  "description": "How to write a railway axle ultrasonic procedure: crack sites, near-end, far-end, high-angle and bore scans, probe geometry, reference axles and records.",
  "h1": "How to write an ultrasonic inspection procedure for railway axles",
  "summary": "A sound axle procedure starts from a crack map, combines near-end, high-angle and far-end scans, and proves each on a reference axle with notches at real crack sites. No single scan covers a solid axle well. Unexplained echoes mean the axle is held, the seat exposed and a surface method used.",
  "offer": "consulting",
  "handoff": "Outside help is useful when a new axle drawing has no technique sheet, or when operators disagree on seat echoes. Send the drawing, the current procedure and stored traces from a known sound axle.",
  "related": [
    "/rail/rolling-stock-wheel-set-ndt-paut-and-mt",
    "/wheel-inspection"
  ],
  "references": [
    {
      "label": "TWI: Review of rail axle inspection methods (2003)",
      "url": "https://www.twi-global.com/technical-knowledge/published-papers/review-of-rail-axle-inspection-methods-september-2003"
    },
    {
      "label": "TWI: Inspection reliability and periodicity for rail axle inspection (2006)",
      "url": "https://www.twi-global.com/technical-knowledge/published-papers/inspection-reliability-and-periodicity-for-rail-axle-inspection-june-2006"
    },
    {
      "label": "ASNT Materials Evaluation: railcar axle inspection review (2024)",
      "url": "https://source.asnt.org/20s0u1v/31"
    },
    {
      "label": "TWI: AxleInspect phased array system for solid axles",
      "url": "https://www.twi-global.com/media-and-events/insights/development-of-phased-array-ultrasonic-testing-inspection-system-for-testing-solid-railway-axles"
    },
    {
      "label": "EN 16910-1:2018, NDT requirements for wheelsets in maintenance",
      "url": "https://www.evs.ee/en/evs-en-16910-1-2018"
    }
  ],
  "sections": [
    {
      "heading": "What the procedure has to settle first",
      "html": "\u003cp>Start with a drawing, not a flaw detector. Mark every place on the axle where a fatigue crack can start, then ask which beam reaches it with the wheels and bearings in the condition you will find them. A scan that cannot be drawn on that sheet should not be in the procedure.\u003c/p>\u003cp>Four decisions follow from the drawing: which surfaces are free to couple on, which scans are combined, what artificial defect sets sensitivity, and what happens to an axle that gives an unexplained echo. The rest of the document supports those four.\u003c/p>\u003cp>Write one procedure per axle family. Two axles with the same journal size can have different seat lengths, relief grooves and end drilling, and each change moves the echo pattern. If the drawing number on the job card is not in the scope table, testing stops until a technique sheet exists.\u003c/p>"
    },
    {
      "heading": "Where solid and hollow axles crack",
      "html": "\u003cp>A rotating axle sees bending that reverses once per turn, so cracks run across the axle, starting from the outside surface. They favour changes in diameter, the edges of press fits, and surface damage on the body.\u003c/p>\u003ctable>\u003ccaption>Crack sites on a typical outside-journal axle and the access left when wheels stay on\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>What starts the crack\u003c/th>\u003cth>Access with wheelset assembled\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Journal fillet and backing ring area\u003c/td>\u003ctd>Fretting, water entry, bending at the radius\u003c/td>\u003ctd>Hidden; reached from the axle end\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wheel seat, near the inner or outer edge\u003c/td>\u003ctd>Fretting under the press fit\u003c/td>\u003ctd>Hidden; reached from the end or from the body\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Relief groove or transition beside the seat\u003c/td>\u003ctd>Stress concentration, corrosion\u003c/td>\u003ctd>Partly visible; reached from the body\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Mid-span body\u003c/td>\u003ctd>Corrosion pits, impact dents, tool marks\u003c/td>\u003ctd>Open to surface methods once clean\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Gear, brake disc or motor bearing seats on powered axles\u003c/td>\u003ctd>Fretting and extra geometry\u003c/td>\u003ctd>Often hidden on both sides\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hollow axle outer surface\u003c/td>\u003ctd>Same as solid\u003c/td>\u003ctd>Reached through the bore\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Published work from TWI notes that many axles are withdrawn for corrosion pits and ballast dents rather than for confirmed cracks. The procedure should therefore separate surface damage found by eye from crack indications found by ultrasound, because the two lead to different workshop action.\u003c/p>"
    },
    {
      "heading": "Choosing between the four scans",
      "html": "\u003cp>Ultrasonic testing (UT) of a solid axle is a set of partial views. None of the manual scans is strong everywhere, and combining them on paper is not the same as combining their coverage.\u003c/p>\u003ctable>\u003ccaption>What each ultrasonic scan sees and where it is weak\u003c/caption>\u003cthead>\u003ctr>\u003cth>Scan\u003c/th>\u003cth>Probe position\u003c/th>\u003cth>Strong for\u003c/th>\u003cth>Weak for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Far-end\u003c/td>\u003ctd>0° longitudinal on the end face, range set to the full length\u003c/td>\u003ctd>Large cracks anywhere, with quick coverage from one end\u003c/td>\u003ctd>Small mid-span cracks; crowded geometry echoes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Near-end\u003c/td>\u003ctd>Angled or refracted longitudinal beam on the end face\u003c/td>\u003ctd>Journal fillet, bearing area, outer part of the seat\u003c/td>\u003ctd>Anything shadowed by drilled holes or beyond the first big diameter step\u003c/td>\u003c/tr>\u003ctr>\u003ctd>High-angle\u003c/td>\u003ctd>Shear wave from the body surface\u003c/td>\u003ctd>Seat edges and transitions under a fitted wheel\u003c/td>\u003ctd>Painted, pitted or curved surfaces with poor coupling\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bore\u003c/td>\u003ctd>Angle probes on a rotating head inside a hollow axle\u003c/td>\u003ctd>Transverse cracks on the outside surface along the length\u003c/td>\u003ctd>Solid axles; dirty or damaged bores\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>TWI collected expert estimates of crack depths needed for reliable detection. In its 2006 paper, 90% probability of detection was put at about 3 mm depth for near-end and high-angle scans and about 12 mm for the far-end scan. Those are estimates for the conditions studied. They are a warning against using the far-end scan alone, not numbers to copy into an acceptance table.\u003c/p>"
    },
    {
      "heading": "Working out probe angles and stand-off",
      "html": "\u003cp>Do the geometry before buying wedges. For an end-face scan, treat the axle as a cylinder and measure the angle from the axle centreline. If the probe sits a distance r from the centre and the target is on the opposite side at radius R and axial distance L, the beam angle is the arctangent of (R + r) / L. For a target on the same side it is the arctangent of (R - r) / L.\u003c/p>\u003cp>For a high-angle scan on a plain body of diameter D, a shear beam at refracted angle θ meets the far wall after an axial distance of D × tan θ. The path length is D / cos θ.\u003c/p>\u003ctable>\u003ccaption>Example: beam geometry for an illustrative axle, all dimensions invented\u003c/caption>\u003cthead>\u003ctr>\u003cth>Case\u003c/th>\u003cth>Inputs\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>End scan to opposite journal fillet\u003c/td>\u003ctd>r = 45 mm, R = 65 mm, L = 250 mm\u003c/td>\u003ctd>23.7° from the axis, 273 mm path\u003c/td>\u003c/tr>\u003ctr>\u003ctd>End scan to same-side fillet\u003c/td>\u003ctd>r = 45 mm, R = 65 mm, L = 250 mm\u003c/td>\u003ctd>4.6° from the axis, 251 mm path\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Body scan at 45°\u003c/td>\u003ctd>D = 160 mm\u003c/td>\u003ctd>160 mm stand-off, 226 mm path\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Body scan at 50°\u003c/td>\u003ctd>D = 160 mm\u003c/td>\u003ctd>191 mm stand-off, 249 mm path\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Check the result against obstacles. Cap screw holes, centre holes and stamped characters take away part of an end face, so a probe position that works at one clock angle may be blocked at the next. State the allowed probe radius and the number of positions, and show the blocked sectors.\u003c/p>\u003cp>For a body scan, confirm there is room for the probe between the wheel hub, brake discs and gearbox. If only one direction is possible, say so in the coverage statement.\u003c/p>"
    },
    {
      "heading": "Reference axle, sensitivity and range",
      "html": "\u003cp>Calibration on a small block proves the instrument. It does not prove the inspection. Use a reference axle, or a full-section piece with the same end drilling, seats and transitions, and put saw cuts or spark-eroded notches at the sites on the crack map.\u003c/p>\u003cul>\u003cli>Machine notches transverse to the axis, with depths and lengths measured and recorded.\u003c/li>\u003cli>Place at least one notch under a fitted ring or wheel seat, because a press fit changes the echo from the interface.\u003c/li>\u003cli>Put one notch close to a geometry echo, so that operators practise separating the two.\u003c/li>\u003cli>Set the range so the far wall or end echo stays on screen as a live check on coupling.\u003c/li>\u003cli>Record a gain level for the reference notch, then a separate scanning gain.\u003c/li>\u003cli>Repeat the check at the start and end of the shift, after any probe or cable change, and whenever the end echo drops without cause.\u003c/li>\u003c/ul>\u003cp>A full-length scan also limits pulse rate. For a 2.2 m axle and a steel velocity of 5.92 mm per microsecond, the pulse needs about 743 microseconds to travel out and back. Several echoes may still be ringing when the next pulse fires, so a rate near the theoretical limit of roughly 1,350 per second would create ghosts. Set it far lower and prove it: a true echo stays put when the pulse rate changes.\u003c/p>\u003cp>Frequency is a compromise. ASNT’s review of railcar axle testing gives 2.25 to 5 MHz as the usual band. In TWI’s trial, 5 MHz probes resolved shallower defects than 2 MHz, but coarse-grained axles can swallow the higher frequency.\u003c/p>"
    },
    {
      "heading": "Scan sequence on the shop floor",
      "html": "\u003col>\u003cli>Identify the axle: serial number, end, drawing, material, wheels on or off.\u003c/li>\u003cli>Clean both end faces to bare metal. Remove raised stamping burrs that lift the probe, but never dress out identity marks.\u003c/li>\u003cli>Look over the body under good light and mark pits, dents, arc strikes and grinding.\u003c/li>\u003cli>Check that the back-wall response lies inside the range set on the reference axle. An axle that transmits poorly needs its own correction or another method.\u003c/li>\u003cli>Run the far-end scan from both ends. Compare the screen with the stored trace for that drawing.\u003c/li>\u003cli>Run the near-end scan through a full turn at each permitted probe radius.\u003c/li>\u003cli>Run the high-angle scan along the body towards each seat, with overlap between passes of at least the proportion written in the technique sheet.\u003c/li>\u003cli>Re-check sensitivity. If it has fallen beyond the allowed tolerance, test again every axle since the last good check.\u003c/li>\u003c/ol>\u003cp>Keep the operator’s time realistic. TWI added a caution to its laboratory figures because the trial had no time limit; a shop line does. Fix a maximum number of axles per operator per shift from your own trials, and rotate people between screen work and handling.\u003c/p>"
    },
    {
      "heading": "Telling a crack from a press-fit echo",
      "html": "\u003cp>Fretted seats scatter sound. So do lubricant-filled gaps, ring edges and machined grooves. Give operators a fixed routine so the decision is not a matter of confidence.\u003c/p>\u003cul>\u003cli>\u003cstrong>Turn the axle or move the probe round.\u003c/strong> A machined step shows at all clock positions. A crack usually rises and falls over an arc.\u003c/li>\u003cli>\u003cstrong>Plot the range.\u003c/strong> Convert the path and angle to a point on the drawing. If it falls on a step, compare amplitude with the opposite end.\u003c/li>\u003cli>\u003cstrong>Approach from another side.\u003c/strong> A transverse crack at a seat edge should answer the near-end and the high-angle scan, though not always at equal height.\u003c/li>\u003cli>\u003cstrong>Look at the end echo.\u003c/strong> A deep crack shadows what lies behind it.\u003c/li>\u003cli>\u003cstrong>Change frequency or angle.\u003c/strong> Mode-converted signals move in a way that a direct reflector does not.\u003c/li>\u003c/ul>\u003cp>If two of these checks disagree, the result is “unresolved”, and the axle is held. The usual next step is to press off the wheel or bearing and use magnetic particle testing on the exposed seat. Eddy current and alternating current field measurement are other surface options. The companion page on \u003ca href=\"/rail/rolling-stock-wheel-set-ndt-paut-and-mt\">wheelset phased array and magnetic particle zones\u003c/a> covers that stage.\u003c/p>"
    },
    {
      "heading": "Phased array: when it earns its place",
      "html": "\u003cp>A phased array probe sweeps many beam angles from one spot, so one encoded turn on the end face can cover several transitions. TWI’s AxleInspect prototype used this idea on solid axles, with a 360° encoded scan and end faces of about 110 to 160 mm diameter. The published description covers laboratory trials with artificial defects and says validation work was still needed.\u003c/p>\u003cp>The gain is a stored picture that a second person can review. The cost is a larger set-up burden: each focal law needs proof, and a sector scan displays many geometry lines that look alarming to a new operator. Keep manual scans in the procedure until your own comparison, on the same axles, shows what the array adds and what it drops.\u003c/p>"
    },
    {
      "heading": "Decisions, intervals and the record",
      "html": "\u003cp>Do not write a repair allowance for a transverse fatigue crack in an ultrasonic procedure. The usual workshop outcome is quarantine, confirmation and a decision under the axle owner’s maintenance rules. In North America, check the current Association of American Railroads (AAR) manual and 49 CFR Part 215 for freight cars. In Europe, EN 16910-1 sets out requirements for non-destructive testing (NDT) of wheelsets during maintenance.\u003c/p>\u003cp>Inspection intervals belong to the owner’s engineer. One route calculates crack growth from the size the inspection can find to the size that fails, then fits more than one inspection into that window. Another uses the full detection curve and accepts that small cracks are sometimes found and large ones sometimes missed. Both need an honest detection figure for the actual procedure.\u003c/p>\u003cul>\u003cli>Axle serial number, drawing, end identification and assembly state\u003c/li>\u003cli>Procedure and technique sheet revision\u003c/li>\u003cli>Instrument, probes, wedges, cables and their serial numbers\u003c/li>\u003cli>Reference axle number and gain for each scan\u003c/li>\u003cli>Areas not covered, with the reason\u003c/li>\u003cli>Every reportable echo with clock position, axial position, range and amplitude against reference\u003c/li>\u003cli>Stored traces where the equipment allows it\u003c/li>\u003cli>Name and certification level of the operator, and of the reviewer\u003c/li>\u003c/ul>\u003cp>Manual axle testing traditionally left no trace beyond a signature. A stored end-echo pattern for each axle fixes that cheaply, and the next inspection can compare against it.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can an axle be tested with the wheels and bearings still fitted?",
      "a": "Yes, in part. End-face and body scans can look under fitted parts, but bearing caps normally have to come off and some sectors may stay blocked. The report should show which areas were not reached."
    },
    {
      "q": "Is the far-end scan enough for routine work?",
      "a": "It is fast, but it is the least sensitive of the manual scans. TWI’s expert estimates put its reliable detection depth several times deeper than that of near-end and high-angle scans. Use it as one part of a set."
    },
    {
      "q": "Does magnetic particle testing make ultrasound unnecessary?",
      "a": "Only on surfaces that are bare and accessible. Magnetic particles cannot show a crack under a pressed-on wheel. Ultrasound covers hidden seats, while magnetic particle testing gives better sensitivity on exposed steel."
    },
    {
      "q": "What reference defect should be used?",
      "a": "Transverse notches at real crack sites in a section matching the axle drawing. Choose the depth from the owner’s crack-growth work and the governing standard, then prove that operators can find it repeatedly."
    },
    {
      "q": "Why do two axles of one type give different end echoes?",
      "a": "Grain size, heat treatment, end-face finish and coupling all change transmission. If the difference exceeds the correction allowed in the procedure, treat it as a test limitation and not as a pass."
    },
    {
      "q": "How are hollow axles tested?",
      "a": "A rotating head carrying angle probes runs through the bore and looks outwards. The scan is normally automated and recorded, and TWI describes it as better than end scans for surface-breaking defects near mid-span."
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://rail-ndt-resource.vercel.app/rail/rail-axle-ultrasonic-inspection-procedure" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://rail-ndt-resource.vercel.app/rail/rail-axle-ultrasonic-inspection-procedure", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
