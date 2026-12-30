// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "aerospace-ndt-standards",
  "path": "/standards/magnetic-particle-on-landing-gear-components",
  "title": "Magnetic Particle Testing of Landing Gear at Overhaul",
  "description": "How to plan magnetic particle testing on landing gear: overhaul sequence, field direction, chrome and grinding burns, hydrogen baking and records.",
  "h1": "Magnetic particle testing on landing gear components",
  "summary": "Magnetic particle testing finds surface cracks in high-strength steel landing gear parts, but only for the stage of overhaul at which it is done. Strip the plating, magnetise in two directions, prove the field at fillets and lugs, and test again after machining, plating and grinding. It does not reveal grinding burns, embrittlement or deep flaws.",
  "offer": "inspection",
  "handoff": "Where a gear or structural steel component needs on-site magnetic particle testing to a written procedure, send the drawing, coating condition and acceptance standard with the enquiry.",
  "related": [
    "/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control",
    "/standards/nadcap-audit-readiness-aerospace-ndt-shop",
    "/tools/aerospace-ndt-supplier-review"
  ],
  "references": [
    {
      "label": "UK CAA Paper 2000/06, surface treatments and fatigue of 300M steel",
      "url": "https://www.caa.co.uk/our-work/publications/documents/content/caa-paper-200006"
    },
    {
      "label": "NASA PRC-5003 Rev E, process specification for chromium plating",
      "url": "https://www.nasa.gov/wp-content/uploads/2026/07/prc-5003-rev-e-for-signature.pdf?emrc=678dd4"
    },
    {
      "label": "Airlines for America, evaluation of Barkhausen noise on chromed landing gear parts",
      "url": "https://airlines.org/wp-content/uploads/2015/10/240900-Evaluation-of-Barkhausen-Piotrowski.pdf"
    },
    {
      "label": "ASTM E1444/E1444M, standard practice for magnetic particle testing",
      "url": "https://store.astm.org/e1444_e1444m-26.html"
    }
  ],
  "sections": [
    {
      "heading": "Where magnetic particle testing earns its place on a landing gear",
      "html": "\u003cp>Magnetic particle testing (MT) is the main surface crack inspection for steel landing gear parts at overhaul. It is quick, it covers long cylinders and pins in a few shots, and it can show a tight crack that penetrant would struggle to enter. It works only on ferromagnetic steel, only at or very near the surface, and only when the field crosses the crack.\u003c/p>\u003cp>The reader in mind is the inspector or planner in a gear shop who receives a stripped cylinder and has to decide the order of work: when to test, how to magnetise it, and what to test again after plating. The order matters more here than on almost any other part. Several overhaul steps can create cracks after a perfectly good inspection.\u003c/p>\u003cp>The controlling documents are the component maintenance manual, the customer's specification and usually ASTM E1444. Currents, field strengths and acceptance limits come from those, not from a general article.\u003c/p>"
    },
    {
      "heading": "The steel, the coatings and the ways they fail",
      "html": "\u003cp>Main fittings, pistons, axles, side braces and pins are often made from high-strength low-alloy steels such as 4340 and 300M. These steels carry very high loads for their weight. The price is a small critical crack size and a strong dislike of hydrogen, corrosion pits and local overheating. Some newer gears use titanium or stainless parts, and not all of those respond to a magnet.\u003c/p>\u003ctable>\u003ccaption>Damage by area on a typical gear\u003c/caption>\u003cthead>\u003ctr>\u003cth>Area\u003c/th>\u003cth>Likely damage\u003c/th>\u003cth>Why it starts there\u003c/th>\u003cth>Usual crack direction\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Fillets between barrel and lugs\u003c/td>\u003ctd>Fatigue\u003c/td>\u003ctd>Bending and drag loads meet at a change of section\u003c/td>\u003ctd>Around the fillet\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lug bores and under bushings\u003c/td>\u003ctd>Fretting, corrosion, fatigue\u003c/td>\u003ctd>Trapped moisture and small movement\u003c/td>\u003ctd>Radial from the bore\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chromed piston and pin surfaces\u003c/td>\u003ctd>Grinding cracks, burns, fatigue from burns\u003c/td>\u003ctd>Heat from plunge grinding\u003c/td>\u003ctd>Often a fine network, or across the grinding direction\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thread roots and grooves\u003c/td>\u003ctd>Fatigue\u003c/td>\u003ctd>Sharp notch\u003c/td>\u003ctd>Around the thread\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inner bore of the cylinder\u003c/td>\u003ctd>Pitting, stress corrosion\u003c/td>\u003ctd>Water in the fluid, damaged finish\u003c/td>\u003ctd>Often along the axis\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Axle journals\u003c/td>\u003ctd>Heat damage, wear, fatigue\u003c/td>\u003ctd>Bearing or brake distress\u003c/td>\u003ctd>Mixed\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>UK Civil Aviation Authority Paper 2000/06 shows why the finish system counts as much as the steel. It studied how shot peening, grit blasting and cadmium plating affect the fatigue life of 300M. The work was prompted by the failure of a main gear outer cylinder that grew from small fatigue cracks. Cadmium protects against corrosion, but its plating process has to be controlled because it can bring hydrogen into the steel.\u003c/p>"
    },
    {
      "heading": "Getting the overhaul sequence right",
      "html": "\u003cp>A magnetic test is a snapshot. Each later process can undo it. Lay the job out so that every step able to crack the steel is followed by a step able to find the crack.\u003c/p>\u003col>\u003cli>Receive the part and look at it before cleaning. Fluid stains, paint cracks and worn witness marks point to where to look later.\u003c/li>\u003cli>Strip paint, cadmium and chrome by methods the manual allows. Acid stripping can introduce hydrogen, so any relief bake is part of this step.\u003c/li>\u003cli>Clean and dry the bare steel, then carry out the first full test in at least two directions.\u003c/li>\u003cli>Remove corrosion and damage by controlled machining. Check removed areas for overheating, commonly by temper etch, then test those areas again.\u003c/li>\u003cli>Shot peen where required. Peening goes after the main crack inspection, because it can close the mouth of a fine crack.\u003c/li>\u003cli>Plate, start the embrittlement relief bake in time, and grind.\u003c/li>\u003cli>Inspect the ground surface for grinding damage and test again as the manual directs.\u003c/li>\u003cli>Demagnetise, clean off every trace of particles, protect and release.\u003c/li>\u003c/ol>\u003cp>The step most often argued about is the test after plating. Some manuals ask for it, some use another method on the chrome, and some specify both. The planner should find that line in the manual before the part is booked in.\u003c/p>"
    },
    {
      "heading": "Magnetising a tube: what the current does at each surface",
      "html": "\u003cp>A crack is found when it cuts across the field lines and forces them out of the steel. That means two field directions as a minimum. A current through a conductor along the axis gives a circular field and shows lengthwise cracks, inside and out. A coil or yoke gives a lengthwise field and shows cracks that run around the part.\u003c/p>\u003cp>For hollow cylinders the central conductor is preferred. No current passes through the part, so there is no risk of an arc burn on high-strength steel. An arc strike is a serious defect in its own right: a small spot that has been melted and hardened in an instant.\u003c/p>\u003ctable>\u003ccaption>Example: central conductor in a cylinder, bore 100 mm, outside 140 mm\u003c/caption>\u003cthead>\u003ctr>\u003cth>Current\u003c/th>\u003cth>Field at the bore, I ÷ (3.1416 × 0.100 m)\u003c/th>\u003cth>Field at the outside, I ÷ (3.1416 × 0.140 m)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>3,000 A\u003c/td>\u003ctd>9.5 kA/m (about 120 oersted)\u003c/td>\u003ctd>6.8 kA/m (about 86 oersted)\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4,200 A\u003c/td>\u003ctd>13.4 kA/m (about 168 oersted)\u003c/td>\u003ctd>9.5 kA/m (about 120 oersted)\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The field falls as the radius grows. At 3,000 A the outside surface sees only 100 ÷ 140, or 71 per cent, of the field at the bore. To give the outer surface what the bore had, the current must rise to 3,000 × 1.4 = 4,200 A. A shop that sets current on the bore and then inspects the outside has quietly run a weaker test. The current and diameters are illustrative. The adequacy of the field on a real part is shown with flux indicators and a field meter, as the procedure requires.\u003c/p>\u003cp>Lengthwise fields have a different trap. Short, thick parts magnetise poorly in a coil because their own ends oppose the field. A pin 120 mm long and 75 mm across has a length-to-diameter ratio of only 1.6. Placing steel pieces of similar diameter at each end makes it behave like a longer bar. On a complex forging, no single formula describes the field, so prove it at each fillet and lug.\u003c/p>"
    },
    {
      "heading": "Bath, light and particles",
      "html": "\u003cp>Wet fluorescent particles are the normal choice for this class of work, applied by the continuous method. The bath flows over the part, the flow stops, and the current fires while the film is still on the surface. Let the hose run on after the shot and it will wash away the mark that was just formed.\u003c/p>\u003cul>\u003cli>\u003cstrong>Concentration.\u003c/strong> Too thin and small cracks do not build up. Too thick and the background hides them. Settling tests show the trend.\u003c/li>\u003cli>\u003cstrong>Contamination.\u003c/strong> Hydraulic fluid and cleaning residue change how the bath wets the steel. A film that breaks into beads leaves dry patches.\u003c/li>\u003cli>\u003cstrong>Water or oil carrier.\u003c/strong> Water-based baths need corrosion inhibitor and wetting agent. Check the manual, since bare high-strength steel left wet can pit.\u003c/li>\u003cli>\u003cstrong>Lighting.\u003c/strong> Ultraviolet output and ambient light are measured where the part is viewed, including inside a bore.\u003c/li>\u003c/ul>\u003cp>Example: a shop's own bath limits are 0.15 to 0.30 mL settled volume. Monday reads 0.24 and Wednesday reads 0.17. Both are inside the limits, but the drop is 0.07 ÷ 0.24 = 29 per cent in two days. Waiting for a failed reading would be the wrong response. Drag-out, a poor agitator or a leaking tank is thinning the bath, and the next check may fail with two days of gear parts behind it. These limits are invented to show the reasoning.\u003c/p>"
    },
    {
      "heading": "Chrome, grinding burns and the crack nobody can see",
      "html": "\u003cp>Hard chrome is not magnetic and is laced with fine cracks of its own. It puts a gap between the steel and the particles. A thin layer may let a base-metal crack show faintly. A thicker one can hide it. This is why the manual normally asks for the plating to come off before the main inspection.\u003c/p>\u003cp>Grinding chrome is risky because the heat goes through to the steel below. A burn re-hardens or softens a thin zone and leaves tensile stress. It may crack at once, or only in service. A paper presented through Airlines for America describes the failure of a wide-body pin where grinding burns under the chrome were at the origin.\u003c/p>\u003cp>The same paper evaluated Barkhausen noise, a magnetic technique that listens to the way magnetic domains move under stress. It could detect burns through the chrome, and etching after stripping matched its findings. Magnetic particle testing found cracks in some of the flagged areas. The response changed with chrome thickness, so it needs its own reference and is not a simple pass-or-fail tool. The lesson for MT is direct: no particle indication means no open crack. It does not mean no burn.\u003c/p>"
    },
    {
      "heading": "Hydrogen, baking and why time of test matters",
      "html": "\u003cp>Plating, acid cleaning and corrosion can all put hydrogen into steel. In high-strength steel under tensile stress it gathers at the most stressed points and can cause cracking hours or days later. A part tested too soon may pass and then crack on the shelf.\u003c/p>\u003cp>The remedy is a bake started soon after plating. As one published example, NASA specification PRC-5003 for chromium plating calls for 23 hours at 375 °F, starting within four hours, on parts at or above 40 HRC, with alloys such as those covered by AMS 2759/9 treated separately. Other specifications and other steels differ, so the plating order must quote its own.\u003c/p>\u003ctable>\u003ccaption>Example: checking a bake record against that 4-hour and 23-hour rule\u003c/caption>\u003cthead>\u003ctr>\u003cth>Event\u003c/th>\u003cth>Clock\u003c/th>\u003cth>Check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Part leaves the plating tank\u003c/td>\u003ctd>09:10 Monday\u003c/td>\u003ctd>Start of the delay\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Part loaded into the oven\u003c/td>\u003ctd>12:40 Monday\u003c/td>\u003ctd>3 h 30 min, inside 4 h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Part reaches temperature\u003c/td>\u003ctd>14:05 Monday\u003c/td>\u003ctd>Start of the soak\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Earliest end of bake\u003c/td>\u003ctd>13:05 Tuesday\u003c/td>\u003ctd>14:05 plus 23 h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Oven opened by the shift\u003c/td>\u003ctd>12:30 Tuesday\u003c/td>\u003ctd>Only 22 h 25 min, so it is short\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Two points come out of this. The procedure has to say whether the four hours end when the part is loaded or when it is hot: here the second reading gives 4 h 55 min, which would fail. And the inspector should see the bake chart before testing, because a magnetic test cannot reveal embrittlement that has not yet produced a crack.\u003c/p>"
    },
    {
      "heading": "Reading indications on forged, threaded and machined steel",
      "html": "\u003cp>Gear parts give plenty of false calls. Particles collect at thread roots, splines, press-fit lines and sharp changes of section. Cold-worked scratches and areas of different hardness can hold a weak pattern. Magnetic writing, caused by contact with another magnetised part, gives fuzzy lines that vanish after demagnetising.\u003c/p>\u003cul>\u003cli>A crack indication is usually sharp, holds its position and returns after the part is demagnetised, cleaned and tested again.\u003c/li>\u003cli>A forging lap often runs at an angle to the surface and may follow the flow of the metal.\u003c/li>\u003cli>A grinding crack pattern is shallow, fine and repeated.\u003c/li>\u003cli>A subsurface inclusion gives a broader, softer line. The method may not show it at all with alternating current.\u003c/li>\u003c/ul>\u003cp>If the mark remains, record it before any metal is removed: length, direction, distance from a datum and a photograph. Then compare it with the limits in the manual. Many high-strength gear parts allow no cracks at all. Blending is a repair, so it needs the manual's limits on depth and radius, a temper etch and a further test. If the damage exceeds those limits, the design authority decides. The inspector's work ends with an accurate report.\u003c/p>"
    },
    {
      "heading": "Demagnetising and cleaning are part of the inspection",
      "html": "\u003cp>Leftover magnetism attracts metal debris to seals and bearings, disturbs nearby instruments and can deflect an arc during later welding nearby. Demagnetise by reversing the field while reducing it to zero, then check with a calibrated meter at the ends, lugs and section changes. Long parts are often laid east to west so that the earth's field does not leave its own pattern.\u003c/p>\u003cp>A circular field may be left with no reading outside the part, because the flux closes on itself. Follow a circular shot with a lengthwise one before the final demagnetising step, and the remaining field can then be measured.\u003c/p>\u003cp>Clean promptly. Particles left in a bore or oil passage become grit in a seal. Protect bare steel at once, since fingerprints on ground 4340 can rust within a shift.\u003c/p>"
    },
    {
      "heading": "What goes in the gear record",
      "html": "\u003ctable>\u003ccaption>Record items and the question each one answers later\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Question it answers\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Part and serial number, landings or cycles, manual revision\u003c/td>\u003ctd>Which part, and to which instructions?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stage of overhaul at each test\u003c/td>\u003ctd>Was it tested after grinding, or only before?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetising method, current, direction and shot locations\u003c/td>\u003ctd>Could the test have seen this crack?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Field check positions and results\u003c/td>\u003ctd>Was the field shown at the fillets, not only on the barrel?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bath check, lamp and meter identity\u003c/td>\u003ctd>Was the line in control that day?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Areas not tested, such as those under a fixed bushing\u003c/td>\u003ctd>What is still unknown?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Indication map with photographs and disposition\u003c/td>\u003ctd>Has it been here before?\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Residual field reading and cleaning sign-off\u003c/td>\u003ctd>Was it left fit for assembly?\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A sketch with shot positions saves the next shop hours. For a planning view across several suppliers, the \u003ca href=\"/tools/aerospace-ndt-supplier-review\">supplier review tool\u003c/a> lists the evidence to ask for.\u003c/p>"
    },
    {
      "heading": "Limits of the method on this hardware",
      "html": "\u003cp>MT will not find a deep flaw in a thick lug, a crack under a bushing that was left in place, or damage in a titanium or austenitic stainless part. It gives length and not depth. It says nothing about loss of cadmium, wrong hardness or remaining life. Ultrasonic testing, eddy current, temper etch and Barkhausen noise fill some of those gaps, each with its own qualification.\u003c/p>\u003cp>State these limits in the report in ordinary words. A gear that has \"passed MT\" has passed for open cracks, on the surfaces reached, in the directions covered, at that stage of the overhaul. Everything else needs another line in the plan.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can magnetic particle testing be done through chrome plating?",
      "a": "Only to a limited extent. Chrome is not magnetic, so it separates the particles from the steel and can hide a crack below. Most overhaul instructions remove the plating before the main test. Follow the component maintenance manual."
    },
    {
      "q": "Why test a landing gear part more than once?",
      "a": "Stripping, machining, plating and grinding can each cause cracks. A test before those steps cannot show damage they create, so a further check follows the steps that carry the risk."
    },
    {
      "q": "Is penetrant an acceptable substitute on landing gear steel?",
      "a": "It is used where the material is not magnetic or where the manual allows it. On magnetic steel MT is usually preferred, because it can show fine cracks that contain oxide or are partly closed."
    },
    {
      "q": "Why is a central conductor used instead of clamping the part?",
      "a": "The current flows through the conductor and not through the steel, so there is no contact point to arc. It also magnetises the inside surface, which a direct current shot through the part does poorly."
    },
    {
      "q": "Can MT detect a grinding burn?",
      "a": "No. It detects cracks that a burn may have caused. The burn itself is found by temper etch on bare steel, or by a qualified technique such as Barkhausen noise where the instructions permit."
    },
    {
      "q": "How much residual magnetism is acceptable?",
      "a": "The limit is given in the process specification or the manual. It is checked with a field meter at the ends and at changes of section after demagnetising. Parts near bearings or instruments may have a tighter limit."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://aerospace-ndt-standards.vercel.app/standards/magnetic-particle-on-landing-gear-components" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://aerospace-ndt-standards.vercel.app/standards/magnetic-particle-on-landing-gear-components", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
