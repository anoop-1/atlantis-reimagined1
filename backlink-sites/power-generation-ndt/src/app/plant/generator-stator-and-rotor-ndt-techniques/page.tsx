// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "power-generation-ndt",
  "path": "/plant/generator-stator-and-rotor-ndt-techniques",
  "title": "Generator Stator and Rotor NDT: What to Test and When",
  "description": "Plan generator stator and rotor testing: core flux tests, wedges, retaining rings and rotor teeth, with rotor-in and rotor-out scopes compared.",
  "h1": "Generator stator and rotor NDT: choosing the scope for a minor or major outage",
  "summary": "Decide first whether the rotor stays in. With the rotor in place you can check the core with a low-flux test, sound the wedges and scan retaining rings from outside. With it removed you can run a full-flux test, test rotor teeth and take the rings off. Rings made of 18Mn-5Cr steel deserve attention first, because moisture can crack them.",
  "offer": "reporting",
  "handoff": "Specialist support is sensible for air-gap robot work, retaining ring scanning and any full-flux core test. The report should put electrical results, crack tests and photographs into one location system, so agree the template before the first test.",
  "sections": [
    {
      "heading": "Two machines in one casing",
      "html": "\u003cp>A generator owner has two separate inspection problems. The stator is a stack of thin insulated steel sheets holding insulated copper bars. It fails electrically: the core overheats, bars loosen, insulation breaks down. The rotor is a solid steel forging spinning at 3,000 or 3,600 revolutions a minute in most two-pole machines. It fails mechanically as well, by cracking.\u003c/p>\u003cp>So “generator NDT” is a mix. Core flux and insulation tests belong to the electrical team. Ultrasonic, eddy current and penetrant tests belong to NDT technicians. Trouble starts when each group reports to a different person and nobody compares results at the same slot.\u003c/p>\u003ctable>\u003ccaption>Problem, part and test\u003c/caption>\u003cthead>\u003ctr>\u003cth>Part\u003c/th>\u003cth>What goes wrong\u003c/th>\u003cth>Test\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Stator core\u003c/td>\u003ctd>Shorted sheets make a hot spot\u003c/td>\u003ctd>Low-flux scan, or full-flux test with a thermal camera\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stator wedges\u003c/td>\u003ctd>Loose wedges let bars vibrate\u003c/td>\u003ctd>Tap test or mechanical wedge tester, visual for dust\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stator bars\u003c/td>\u003ctd>Damp, dirty or aged insulation\u003c/td>\u003ctd>Insulation resistance and further electrical tests\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Core clamping parts\u003c/td>\u003ctd>Loose teeth, cracked fingers\u003c/td>\u003ctd>Visual by mirror or borescope\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Retaining rings\u003c/td>\u003ctd>Stress corrosion cracks, mostly from the inside\u003c/td>\u003ctd>Eddy current outside, ultrasonics for inside, all surfaces if removed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rotor teeth and dovetails\u003c/td>\u003ctd>Fatigue cracks\u003c/td>\u003ctd>Eddy current or penetrant on exposed steel, ultrasonics through it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rotor forging, fans, couplings\u003c/td>\u003ctd>Surface cracks at changes of shape\u003c/td>\u003ctd>Magnetic particle, penetrant or ultrasonics\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Rotor in or rotor out: what each scope buys",
      "html": "\u003cp>Pulling a large rotor takes days, crane time and clear floor. It also carries a risk of its own, since a slip can bruise the core. For a mid-life machine with clean history, a robot in the air gap may answer enough questions to defer the pull.\u003c/p>\u003ctable>\u003ccaption>Scope comparison for planning\u003c/caption>\u003cthead>\u003ctr>\u003cth>Task\u003c/th>\u003cth>Rotor in place\u003c/th>\u003cth>Rotor removed\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Core surface visual\u003c/td>\u003ctd>Robot camera, if the gap allows\u003c/td>\u003ctd>By eye, with lights\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Core flux test\u003c/td>\u003ctd>Low flux only\u003c/td>\u003ctd>Low or full flux\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wedge tightness\u003c/td>\u003ctd>Robot tapping head\u003c/td>\u003ctd>Hand test on every wedge\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Retaining ring outside surface\u003c/td>\u003ctd>Yes, by rotating the shaft or moving a scanner\u003c/td>\u003ctd>Yes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Retaining ring bore\u003c/td>\u003ctd>Ultrasonics from outside only\u003c/td>\u003ctd>Rings off, all surfaces\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rotor teeth under the rings\u003c/td>\u003ctd>No, or very limited\u003c/td>\u003ctd>Yes, when rings are off\u003c/td>\u003c/tr>\u003ctr>\u003ctd>End windings\u003c/td>\u003ctd>Partly, with a borescope\u003c/td>\u003ctd>Full view\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>One inspection company, DEKRA, gives 17 mm as the minimum entrance gap for its vehicle. That is the space between the retaining ring and the stator bore, not the air gap along the rotor body. Measure the entrance at several positions before booking a robot, and send the drawing, because step irons, baffles and ring size decide whether it fits. Other vehicles have other limits.\u003c/p>"
    },
    {
      "heading": "Finding shorted core sheets",
      "html": "\u003cp>Each sheet in the core is coated so that current cannot jump to the next. Where the coating is damaged, by a dropped tool or a rubbing object, currents circulate and heat the steel. Heat damages more coating, and the spot can grow until iron melts.\u003c/p>\u003ctable>\u003ccaption>The two core tests side by side\u003c/caption>\u003cthead>\u003ctr>\u003cth>\u003c/th>\u003cth>Low-flux test\u003c/th>\u003cth>Full-flux (ring or loop) test\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Level of flux\u003c/td>\u003ctd>About 3 to 4 percent of rated, according to POWER\u003c/td>\u003ctd>About 80 to 100 percent\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What is measured\u003c/td>\u003ctd>Tiny fault currents, by a pick-up coil along the teeth\u003c/td>\u003ctd>Surface temperature, by thermal camera\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Power needed\u003c/td>\u003ctd>A small supply\u003c/td>\u003ctd>A large cable loop and a medium-voltage source\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Good at\u003c/td>\u003ctd>Finding and placing damage, before and after repair\u003c/td>\u003ctd>Showing how hot the damage really gets\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weak at\u003c/td>\u003ctd>Core ends, deep damage and signals from odd joints\u003c/td>\u003ctd>Damage deep below the surface, slow warm-up\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003ch3>Example: reading a thermal picture\u003c/h3>\u003cp>After an hour at test flux, the general core surface in this made-up case is 38 °C. One tooth shows 47 °C. The figure to report is the difference, 9 °C, together with how fast it is still rising. A reading of 47 °C alone means nothing, because the hall may be hot or cold. Compare the difference with the limit in the maker’s manual or the standard named in the test plan, and write that source on the report.\u003c/p>\u003cp>For the low-flux test, the current level that triggers a closer look is also set in the test instruction. State the excitation used. A trace taken at one level cannot be laid over a trace taken at another without correcting for it.\u003c/p>\u003cp>Before a full-flux test, clear every loose metal item from the bore. This is a job for an experienced electrical test lead, with barriers and an agreed stop temperature.\u003c/p>"
    },
    {
      "heading": "Wedges, bars and what the dust is telling you",
      "html": "\u003cp>Wedges close the slots and hold the stator bars down. When they shrink or their springs relax, the bars move at twice the supply frequency and wear their insulation. The tap test uses the sound and feel of a light blow: tight wedges ring short and hard, loose ones sound hollow. A mechanical tester gives a number and removes some of the opinion.\u003c/p>\u003cp>Map the results slot by slot. A few loose wedges spread around the bore may matter less than several in a row at the end of one slot, where the bar has least support. The re-wedging limit comes from the generator maker.\u003c/p>\u003cp>Dust is evidence. Light powder near wedges suggests insulation wear, and reddish powder near steel suggests fretting. Oil turns either into a dark paste. Take a sample and a photograph before anyone wipes the area.\u003c/p>\u003ch3>Example: polarization index\u003c/h3>\u003cp>Polarization index (PI) is the insulation resistance at ten minutes divided by the resistance at one minute. With 800 megohms at one minute and 2,400 at ten, the PI is 2,400 ÷ 800 = 3.0. If the next winding reads 700 and 770, its PI is 1.1. The one-minute values are close, but the second winding is hardly charging, which often points to moisture or dirt. Dry and clean it, then repeat at a similar temperature. The numbers are invented to show the method, and the pass level belongs to the applicable standard and the maker.\u003c/p>"
    },
    {
      "heading": "Retaining rings: the part that cannot be allowed to fail",
      "html": "\u003cp>Retaining rings hold the rotor end windings against centrifugal force. They are shrunk on, highly stressed all the time and hard to inspect from the bore. A burst ring destroys the machine and can throw heavy pieces through the hall. The US Nuclear Regulatory Commission’s review of the subject counted 32 ring failures and put most of them down to stress corrosion cracking started mainly by water.\u003c/p>\u003cp>The alloy is the first question. Older nonmagnetic rings of 18Mn-5Cr steel crack in the presence of moisture. The replacement alloy, 18Mn-18Cr, resists this far better. If the plant cannot show which alloy is fitted, treat the answer as unknown and find out before the outage.\u003c/p>\u003cp>An article in Power Engineering describes a 1990 failure only 19 months after a full rings-off inspection. The crack was less than half an inch deep, and the hydrogen dryer had been out of order. The lesson is that a clean test does not protect a wet machine. Dew point records and dryer faults belong in the ring file.\u003c/p>\u003ctable>\u003ccaption>Steps for a susceptible ring\u003c/caption>\u003cthead>\u003ctr>\u003cth>Stage\u003c/th>\u003cth>Action\u003c/th>\u003cth>Next step if something is found\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Records\u003c/td>\u003ctd>Confirm alloy, age, last test and wet periods\u003c/td>\u003ctd>Unknown alloy: check chemistry on the ring\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Outside, ring fitted\u003c/td>\u003ctd>Visual for water marks, rust, pits and red powder; eddy current on the surface\u003c/td>\u003ctd>Any crack-like signal: plan removal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Through the wall, ring fitted\u003c/td>\u003ctd>Ultrasonics aimed at the bore and shrink-fit area\u003c/td>\u003ctd>Signal not explained by shape: plan removal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ring removed\u003c/td>\u003ctd>Eddy current over the whole surface, plus penetrant where allowed\u003c/td>\u003ctd>Crack: engineer and maker decide, usually replacement\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Before refitting\u003c/td>\u003ctd>Dry, clean, protect; keep the test record\u003c/td>\u003ctd>None\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ultrasonic signals from the bore need care. The shrink-fit edge, locking key grooves and ventilation holes all return echoes. EPRI guidance on rotor maintenance warns that ultrasonics may miss some defects on the underside. Do not use water or a damp couplant pad on an 18Mn-5Cr ring without a drying step, and check that penetrant and cleaner chemicals are approved for it.\u003c/p>"
    },
    {
      "heading": "Rotor teeth and wedge dovetails",
      "html": "\u003cp>Between the winding slots, the forging forms long teeth. Their upper edges carry the grooves that hold the slot wedges. EPRI’s 2006 rotor report separates two cases. Top tooth cracks occur under the retaining rings and are linked to start-stop stress. Dovetail cracks occur along the body, are more likely near the middle, where the shaft bends most, and are linked to fretting, unbalanced current and frequent starts.\u003c/p>\u003cp>Cracks tend to begin at sharp features such as cross-slots, or at the gaps between wedge ends. That gives a short list of places instead of several hundred metres of groove.\u003c/p>\u003cul>\u003cli>Rings off: eddy current or penetrant on the tooth tops and the ring seat.\u003c/li>\u003cli>Wedges out: eddy current along the groove with a shaped probe, cross-slots first.\u003c/li>\u003cli>Wedges in: ultrasonics from the tooth top, with phased array where the groove shape needs several angles.\u003c/li>\u003cli>Hardness checks near blue or burnt patches, since arcing can harden the steel.\u003c/li>\u003c/ul>\u003cp>A calibration piece with notches in the groove corner is needed for the shaped-probe and ultrasonic work, for the same reasons given for \u003ca href=\"/plant/turbine-blade-root-inspection-eddy-current-and-paut\">turbine blade roots\u003c/a>. The EPRI report does not recommend running with known flaws in top teeth or dovetails. Call the generator maker the same day.\u003c/p>"
    },
    {
      "heading": "Putting the outage together",
      "html": "\u003cp>Order matters more here than in most plant work, since some tests spoil the evidence for others.\u003c/p>\u003col>\u003cli>Read vibration, temperature and dew point trends before shutdown, and list anything unusual.\u003c/li>\u003cli>Take insulation readings soon after isolation, before the windings have time to pick up moisture.\u003c/li>\u003cli>Photograph dust, oil and rust before cleaning.\u003c/li>\u003cli>Do the low-flux scan and wedge map, then decide whether a full-flux test is needed.\u003c/li>\u003cli>Test rings and rotor steel while the rotor is on stands and the hall is quiet.\u003c/li>\u003cli>Repeat the low-flux scan as the last job before the rotor goes back, to catch damage caused during the outage.\u003c/li>\u003c/ol>\u003cp>Control loose items from the first hour. Count tools in and out of the bore, tape over openings at night, and keep the count sheet with the test records. For the daily exchange between electrical and NDT teams, the \u003ca href=\"/guides/rolling-report-handover-outage-dossier\">rolling report guide\u003c/a> gives a workable pattern.\u003c/p>"
    },
    {
      "heading": "One location system for every test",
      "html": "\u003cp>Agree four labels before testing: slot number, distance from the turbine end, clock position seen from the exciter end, and top or bottom bar. Put them on every sheet. A core signal at slot 14, 2.1 m, and a dusty wedge at slot 14, 2.0 m, are then obviously one story.\u003c/p>\u003cul>\u003cli>Test, instrument, settings and calibration date.\u003c/li>\u003cli>Ambient and core temperature, and humidity for electrical tests.\u003c/li>\u003cli>Full traces and scan files, not only pass or fail.\u003c/li>\u003cli>Ring alloy, serial number and the areas not scanned.\u003c/li>\u003cli>Repairs, with before and after readings at the same place.\u003c/li>\u003c/ul>\u003cp>Reporting software can overlay these layers and show a trend. It does not know whether a limit is right for the machine, so somebody must enter the maker’s value and sign for it.\u003c/p>"
    },
    {
      "heading": "What stays uncertain after a clean result",
      "html": "\u003cp>Rotor-in inspection leaves the ring bore and hidden teeth only partly examined. Low-flux testing can miss damage far below the surface. Insulation resistance shows moisture and dirt, not remaining life. A clean report should list these gaps in its first page and not in a footnote.\u003c/p>\u003cp>Intervals are set by the maker’s guidance, the alloy of the rings, running hours, starts and the insurer. A plant that has had a wet lay-up, a loss of hydrogen dryer or a motoring event should ask for a fresh decision and should not wait for the calendar.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can generator retaining rings be inspected without removing the rotor?",
      "a": "The outside surface can be scanned with eddy current, and the bore can be checked by ultrasonics from outside. Removing the rings is the only way to test every surface directly."
    },
    {
      "q": "What is the difference between a low-flux and a full-flux core test?",
      "a": "A low-flux test uses a few percent of rated flux and measures small fault currents. A full-flux test energizes the core close to working level and measures how hot damaged areas become."
    },
    {
      "q": "Why does moisture matter so much for 18Mn-5Cr rings?",
      "a": "That steel is prone to stress corrosion cracking when wet under high stress. Cracks can grow between inspections, so dry storage and a working hydrogen dryer matter as much as testing."
    },
    {
      "q": "Is a wedge tap test still acceptable?",
      "a": "Yes, when done by an experienced person and mapped slot by slot. A mechanical tester gives numbers that are easier to compare from one outage to the next."
    },
    {
      "q": "Does a low insulation reading mean a rewind?",
      "a": "Not by itself. Clean, dry and repeat at a similar temperature, then look at the polarization index and other electrical tests. The electrical engineer decides what follows."
    },
    {
      "q": "Who should lead the generator scope?",
      "a": "One generator engineer should own it, with an electrical test lead and an NDT Level III for the crack testing methods. Split ownership is how results at the same slot fail to be compared."
    }
  ],
  "related": [
    "/plant/turbine-blade-root-inspection-eddy-current-and-paut",
    "/guides/outage-inspection-priority-work-pack"
  ],
  "references": [
    {
      "label": "US NRC: Generic issue on generator retaining ring rupture",
      "url": "https://www.nrc.gov/sr0933/Section%203.%20New%20Generic%20Issues/030r1.html"
    },
    {
      "label": "EPRI 1013458: Main generator rotor maintenance, lessons learned",
      "url": "https://restservice.epri.com/publicdownload/000000000001013458/0/Product"
    },
    {
      "label": "POWER: Robotic generator inspections and testing",
      "url": "https://www.powermag.com/minimize-risks-with-robotic-generator-inspections-and-comprehensive-testing"
    },
    {
      "label": "Power Engineering: Retaining ring replacement",
      "url": "https://www.power-eng.com/operations-maintenance/retaining-ring-replacement-can-prevent-catastrophic-generator-failure/"
    },
    {
      "label": "OSTI: Advanced techniques for retaining ring inspection",
      "url": "https://www.osti.gov/biblio/72641"
    },
    {
      "label": "OSTI: Guidelines for evaluation of generator retaining rings",
      "url": "https://www.osti.gov/biblio/6800444"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://power-generation-ndt.vercel.app/plant/generator-stator-and-rotor-ndt-techniques" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://power-generation-ndt.vercel.app/plant/generator-stator-and-rotor-ndt-techniques", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
