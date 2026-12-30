// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pressure-vessel-ndt",
  "path": "/operation/pressure-vessel-nozzle-weld-inspection-deep-dive",
  "title": "Pressure Vessel Nozzle Weld Inspection: Methods and Limits",
  "description": "Nozzle weld inspection explained for in-service vessels: set-on and set-in joints, repads, crack sites, UT beam geometry, MT and PT, and coverage records.",
  "h1": "Nozzle weld inspection on in-service pressure vessels",
  "summary": "Inspect a nozzle weld by first finding out how it was made. A set-in nozzle, a set-on nozzle and a nozzle with a reinforcing pad put their fusion faces in different planes and block different scan paths. Use magnetic particle or penetrant testing for toe cracks, angle-beam ultrasonics for buried and inside-surface flaws, and write down honestly the part of the weld that no beam reached.",
  "offer": "inspection",
  "handoff": "A nozzle with a pad, tight access or a history of cracking may need a specialist ultrasonic procedure proved on a mock-up. Sizing a crack for continued operation is a task for the owner’s engineer.",
  "sections": [
    {
      "heading": "Identify the joint before choosing a method",
      "html": "\u003cp>The reader in mind is the engineer writing a nozzle scope for a shutdown, or the Level II who has been handed one that says “UT nozzle welds, 100 per cent”. That instruction cannot be carried out until someone knows the joint type.\u003c/p>\u003cp>Three details decide the whole job. Does the nozzle neck pass through the shell opening (set-in), or sit on top of the shell (set-on)? Is the attachment weld full penetration, or are there partial-penetration welds and fillets? Is there a separate reinforcing plate, often called a repad?\u003c/p>\u003cp>The answers are on the fabrication drawing. If the drawing is lost, a thickness scan around the neck helps. On a set-in nozzle the shell stops at the neck. On a set-on nozzle the shell plate runs beneath the neck wall up to the bore.\u003c/p>\u003ctable>\u003ccaption>How joint type changes the examination\u003c/caption>\u003cthead>\u003ctr>\u003cth>Joint\u003c/th>\u003cth>Where the fusion faces lie\u003c/th>\u003cth>Beam that meets them well\u003c/th>\u003cth>Typical blind area\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Set-in, full penetration\u003c/td>\u003ctd>Close to the nozzle wall, running through the shell thickness\u003c/td>\u003ctd>Angle beam from the shell surface, aimed at the nozzle; straight beam from inside the bore\u003c/td>\u003ctd>Lower part of the weld on the far side of the root when the bore is closed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Set-on, full penetration\u003c/td>\u003ctd>Close to the shell outer surface, running through the neck thickness\u003c/td>\u003ctd>Angle beam from the neck; straight beam from inside the shell, if entered\u003c/td>\u003ctd>Weld root near the bore corner when the neck is short\u003c/td>\u003c/tr>\u003ctr>\u003ctd>With reinforcing pad\u003c/td>\u003ctd>As above, plus pad fillets\u003c/td>\u003ctd>Same beams, but access moves outward beyond the pad or to the neck side\u003c/td>\u003ctd>Shell weld hidden under the pad\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Partial penetration\u003c/td>\u003ctd>An unfused land exists by design\u003c/td>\u003ctd>Any beam will show the land\u003c/td>\u003ctd>A crack starting from the land looks like the land itself\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Where cracks and thinning start",
      "html": "\u003cp>A nozzle is a hole in a stressed cylinder with a pipe pulling on it. Stress is highest at the opening edge and changes with position around it. For a radial nozzle in a cylinder under internal pressure, the highest membrane stress at the bore corner is normally on the plane that contains the vessel axis. Piping loads, thermal movement and vibration add their own pattern on top.\u003c/p>\u003cul>\u003cli>\u003cstrong>Outside weld toes.\u003c/strong> Fatigue from vibration or thermal cycling starts here, on the shell side or the neck side. Cracks usually run along the toe.\u003c/li>\u003cli>\u003cstrong>Inner bore corner.\u003c/strong> Thermal cycling, for example cold feed into a hot vessel, can open cracks that spread out from the corner like spokes.\u003c/li>\u003cli>\u003cstrong>Inside heat-affected zone.\u003c/strong> Wet hydrogen sulfide, amine, caustic and similar services can crack hard or unrelieved weld zones from the process side.\u003c/li>\u003cli>\u003cstrong>Neck wall.\u003c/strong> Dead legs and drains thin by stagnant water; flowing nozzles thin by erosion on the side the stream hits.\u003c/li>\u003cli>\u003cstrong>Under the pad.\u003c/strong> Water that enters a failed pad seal corrodes the hidden faces of the shell and pad.\u003c/li>\u003cli>\u003cstrong>Buried weld flaws.\u003c/strong> Lack of fusion and slag left from fabrication. Many have sat harmlessly for decades; the question is whether they have grown.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Surface methods come first",
      "html": "\u003cp>Most service cracks that matter can be found from the surface where they begin, provided that surface can be reached. Wet fluorescent magnetic particle testing is the usual choice for carbon and low-alloy steel. Penetrant testing is used for austenitic stainless steel, nickel alloys and other materials that cannot be magnetised.\u003c/p>\u003cp>On a nozzle the yoke feet do not sit flat, and one of the two field directions is always awkward. Position the yoke across the toe so that the field crosses a crack running along it, and move round the nozzle with overlapping placements. Then turn through about 90 degrees for cracks that run across the weld. Check field strength and direction on the curved part, not on flat plate beside it. Articulated legs are close to a necessity on small nozzles.\u003c/p>\u003cp>Clean the toe properly. Paint, scale and rough weld profile can hold particles in a line that copies a crack. Light dressing of the toe often settles the matter, but it removes metal and needs the inspector’s agreement first.\u003c/p>"
    },
    {
      "heading": "Angle-beam geometry worked through",
      "html": "\u003cp>For ultrasonics from the shell plate, the beam travels to the inside surface and back. The full-skip distance on flat plate is 2 × thickness × the tangent of the beam angle. The table is for a 1.0 in. shell.\u003c/p>\u003ctable>\u003ccaption>Skip distance on 1.0 in. plate\u003c/caption>\u003cthead>\u003ctr>\u003cth>Beam angle\u003c/th>\u003cth>Half skip (in.)\u003c/th>\u003cth>Full skip (in.)\u003c/th>\u003cth>Sound path at full skip (in.)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>45°\u003c/td>\u003ctd>1.00\u003c/td>\u003ctd>2.00\u003c/td>\u003ctd>2.83\u003c/td>\u003c/tr>\u003ctr>\u003ctd>60°\u003c/td>\u003ctd>1.73\u003c/td>\u003ctd>3.46\u003c/td>\u003ctd>4.00\u003c/td>\u003c/tr>\u003ctr>\u003ctd>70°\u003c/td>\u003ctd>2.75\u003c/td>\u003ctd>5.49\u003c/td>\u003ctd>5.85\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>\u003cstrong>Example.\u003c/strong> A pad reaches 4.0 in. out from the nozzle, its fillet adds 0.5 in., and the probe’s exit point is 0.6 in. behind its front edge. The closest the beam can start is 5.1 in. from the neck. A 60° beam lands back at the outer surface at 3.46 in., so its first full skip never gets to the weld. A 70° beam reaches 5.49 in., so it can touch the upper part of the weld on a path of nearly 6 in. The bottom of the weld would need one and a half skips. Each extra bounce loses energy and adds position error.\u003c/p>\u003cp>Curvature matters as well. When the beam travels round the circumference, the angle at the inner wall is steeper than the angle in the wedge. For a 25 in. outside radius and 24 in. inside radius, a 60° beam meets the inner wall at about 64°, and a 70° beam at about 78°. Anything above roughly 74° in the shell passes by without touching the inner wall at all. The same probe scanning parallel to the vessel axis behaves as if the plate were flat. Coverage therefore changes as the probe goes round the nozzle.\u003c/p>"
    },
    {
      "heading": "What phased array and time-of-flight add",
      "html": "\u003cp>Phased array ultrasonic testing (PAUT) sweeps a range of angles from one probe position, which helps where standing room is short. It does not cancel geometry. The weld normal turns relative to the probe as the scan moves round the opening, so a fixed probe setting drifts away from the ideal incidence.\u003c/p>\u003cp>A TWI paper on a thick reactor feedwater nozzle shows how much effort a hard case takes. The developers used a two-dimensional matrix probe so that the beam could be skewed as well as steered, a purpose-built scanner, and beam modelling before the trials. In that work electronic skew improved detection of flaws turned out of line. An ordinary linear array can skew only when the probe itself is turned.\u003c/p>\u003cp>Time-of-flight diffraction (TOFD) needs a probe on each side of the weld at matching height. On a nozzle that arrangement is seldom possible, except on some large set-on or forged designs. If a scope lists TOFD for a small set-in nozzle, ask for the sketch that shows where the second probe goes.\u003c/p>\u003cp>Radiography is awkward for the same reasons: film cannot lie flat against a corner joint and thickness changes sharply across the image. Butt welds between a neck and its flange are different, and suit it well.\u003c/p>"
    },
    {
      "heading": "Pads, telltale holes and the shell you cannot see",
      "html": "\u003cp>A reinforcing pad on the outside of an ASME vessel normally has a small telltale hole. It was used to test the pad welds with low-pressure air, and in service it vents the gap. A leak of product at that hole means the shell or the inner weld beneath the pad has been breached. Treat it as a leak to be controlled straight away, not as a housekeeping item.\u003c/p>\u003cul>\u003cli>Find every hole and record whether it is open, greased, painted over or plugged. A permanent plug that holds pressure defeats the purpose.\u003c/li>\u003cli>Look for rust staining or damp insulation under it.\u003c/li>\u003cli>Take shell thickness from inside when the vessel is open; that is the direct way to measure plate under a pad.\u003c/li>\u003cli>Do not read through the pad and call it shell. An air gap separates the plates, so the probe reports pad thickness only.\u003c/li>\u003cli>Examine the outer pad fillet with a surface method, since it carries load and is the seal that keeps water out.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Choosing which nozzles to open up",
      "html": "\u003cp>Examining every nozzle in full seldom makes good use of a shutdown. Rank them on what can cause damage and on what a leak would do.\u003c/p>\u003ctable>\u003ccaption>Example: ranking five nozzles on one column (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Nozzle\u003c/th>\u003cth>Reason for concern\u003c/th>\u003cth>Suggested examination\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Feed, 10 in.\u003c/td>\u003ctd>Feed colder than contents, daily flow swings\u003c/td>\u003ctd>Internal surface method at bore corner; angle beam from shell\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reflux, 4 in.\u003c/td>\u003ctd>Water and chlorides near top\u003c/td>\u003ctd>Neck thickness on four sides; internal visual examination\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Level bridle, 2 in., two off\u003c/td>\u003ctd>Vibration, unsupported piping, stagnant leg\u003c/td>\u003ctd>Toe crack check outside; neck thickness\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Relief outlet, 8 in.\u003c/td>\u003ctd>Heavy valve above, reaction loads\u003c/td>\u003ctd>Toe crack check, repad fillet, support condition\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Manway, 24 in.\u003c/td>\u003ctd>Opened every outage, large opening\u003c/td>\u003ctd>Visual, gasket face, attachment weld if earlier records show flaws\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Relief connections bring their own questions about support and isolation. They are treated in the article on \u003ca href=\"/operation\">relief valve tie-ins\u003c/a>.\u003c/p>"
    },
    {
      "heading": "The coverage record",
      "html": "\u003cp>“100 per cent UT, no recordable indications” is a poor record for a nozzle. The useful record allows the next examiner to repeat the scan and lets the inspector see the gap. Ask for the following items on each nozzle sheet.\u003c/p>\u003col>\u003cli>Joint sketch with real dimensions: shell and neck thickness, weld size, pad size, bore and weld cap width.\u003c/li>\u003cli>Clock datum and direction. State whether 0° is the top, north, or the vessel axis, and viewed from where.\u003c/li>\u003cli>Scan surfaces, beam angles, probe details, sensitivity block and transfer correction.\u003c/li>\u003cli>Beam plots for at least two planes: along the vessel axis and at right angles to it.\u003c/li>\u003cli>Coverage reached, in degrees of arc and in weld depth, with the reason for each gap.\u003c/li>\u003cli>Each indication: position round the nozzle, depth, length, height if sized, amplitude and which angles saw it.\u003c/li>\u003cli>Comparison with fabrication or earlier service records.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "When an indication is found",
      "html": "\u003cp>First decide whether it is real. Corner reflections from the bore, the unfused land and weld cap echoes all give steady signals around the full circumference. A flaw tends to appear over part of the arc, and it moves on the screen differently from the geometry echo beside it.\u003c/p>\u003cp>Next ask when it dates from. A buried flaw matching a construction record is a different matter from one at the inside surface in cracking service. Repeat the scan with a second angle, and use a surface method from the inside if entry is possible.\u003c/p>\u003cp>After that the finding goes to the inspector and the owner’s engineer. The choices are to accept it under the construction or inspection code, remove it by grinding and measure what is left, repair by a qualified organisation, or have the flaw assessed for continued service. The examiner supplies size, position and uncertainty. The examiner does not decide that the vessel may run.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can a nozzle weld with a repad be fully inspected by UT?",
      "a": "Usually not from outside. The pad moves the probe away from the weld and stops sound from passing directly into the shell. Access from the neck, the bore or the inside of the vessel can recover some coverage, and the rest should be stated as not examined."
    },
    {
      "q": "Which is better for nozzle toe cracks, MT or PT?",
      "a": "Magnetic particle testing on ferromagnetic steel, because it is quicker and can show cracks filled with scale. Penetrant testing is used where the material cannot be magnetised, and it needs the crack open and clean at the surface."
    },
    {
      "q": "What is the difference between set-in and set-on nozzles?",
      "a": "A set-in nozzle passes into a hole cut to the neck outside diameter, so the weld joins the shell edge to the neck. A set-on nozzle rests on the shell outer surface, so the weld joins the end of the neck to the shell face."
    },
    {
      "q": "Does phased array replace manual shear wave on nozzles?",
      "a": "It gives more angles from each position and a stored image. Manual probes are still useful in tight corners and for following up an indication. Neither can see a zone that its beam does not cross."
    },
    {
      "q": "Why does the telltale hole matter in service?",
      "a": "It shows leakage that would otherwise build pressure between pad and shell. Keep it open to atmosphere or closed only with material that cannot hold pressure."
    },
    {
      "q": "How often should nozzle welds be examined?",
      "a": "API 510 does not set one interval for all nozzles. The inspector sets the extent and timing from the damage expected, earlier findings and the inspection interval of the vessel."
    }
  ],
  "related": [
    "/operation",
    "/fabrication",
    "/guides/vessel-thickness-weld-repair-scope"
  ],
  "references": [
    {
      "label": "TWI, Development of an automated scanner and phased array technique for nozzle welds",
      "url": "https://www.twi-global.com/technical-knowledge/published-papers/development-of-an-automated-scanner-and-phased-array-ultrasonic-testing-technique-for-the-inspection-of-nozzle-welds"
    },
    {
      "label": "UK Health and Safety Executive, COMAH technical measures: Inspection and non-destructive testing",
      "url": "https://hse.gov.uk/comah/sragtech/techmeasndt.htm"
    },
    {
      "label": "Eddyfi Technologies, Nozzle weld inspection in a 3D environment",
      "url": "https://blog.eddyfi.com/en/putting-ultrasonic-nozzle-weld-inspection-into-perspective-with-a-3d-environment"
    },
    {
      "label": "API 510, Pressure Vessel Inspection Code, 9th edition 2006 (public copy)",
      "url": "https://law.resource.org/pub/us/cfr/ibr/002/api.510.2006.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pressure-vessel-ndt.vercel.app/operation/pressure-vessel-nozzle-weld-inspection-deep-dive" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pressure-vessel-ndt.vercel.app/operation/pressure-vessel-nozzle-weld-inspection-deep-dive", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
