// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-safety-compliance",
  "path": "/compliance/lockout-tagout-for-ut-and-mt-on-rotating-equipment",
  "title": "Lockout Tagout for UT and MT on Rotating Machinery",
  "description": "Isolation steps a technician confirms before ultrasonic or magnetic particle testing on shafts, rotors, fans and pumps, with test-and-position control.",
  "h1": "Lockout and tagout before UT or MT on a shaft, rotor or fan",
  "summary": "Before touching rotating equipment, the inspecting technician should see every energy source isolated, apply a personal lock, and watch the zero energy state being proved. Turning the part to reach the next test area is a planned release of control, with its own steps, not a casual nudge.",
  "offer": "training",
  "handoff": "Ask the plant's authorised isolation person or an engineer to review the plan when the machine has process fluid, gravity or spring energy, more than one feed, or a drive that can restart from a remote control system.",
  "sections": [
    {
      "heading": "What the technician must be able to say yes to",
      "html": "\u003cp>Lockout means a lock physically holds an isolating device so the machine cannot be energised; tagout means a warning tag records that it must not be operated. For US general industry the governing standard is OSHA 1910.147, control of hazardous energy. In Great Britain HSE publishes HSG253 on safe isolation of plant and equipment. Before the probe or yoke goes on, the technician should be able to answer yes to all of these.\u003c/p>\u003cul>\u003cli>I know which machine this is, by tag number, at the machine and at the isolation point.\u003c/li>\u003cli>I have seen the list of energy sources, not only the motor breaker.\u003c/li>\u003cli>My own lock is on the isolation point or on the group lockbox.\u003c/li>\u003cli>Someone has tried to start or move it, and it did not.\u003c/li>\u003cli>I know who may remove locks and what happens if the shift ends.\u003c/li>\u003c/ul>\u003cp>If any answer is no, the technician does not start. Say so to the person issuing the work, name the missing item and ask for it. This is an ordinary part of inspection work and costs far less than an injury or a survey that has to be repeated.\u003c/p>\u003cp>The client's procedure normally governs on the client's site, and the inspection company's own rules add to it rather than replace it. Send the technician's training record and ask for the machine's isolation procedure before travel, so that any induction or lock issue is solved before the shutdown window opens.\u003c/p>"
    },
    {
      "heading": "Find every source of energy",
      "html": "\u003cp>A rotating machine can move with its motor dead. A fan windmills in a draught, a pump spins backwards from a standing column of liquid, a coupled conveyor runs back under load, and a flywheel coasts.\u003c/p>\u003ctable>\u003ccaption>Energy sources around rotating equipment\u003c/caption>\u003cthead>\u003ctr>\u003cth>Source\u003c/th>\u003cth>Example\u003c/th>\u003cth>Control to expect\u003c/th>\u003cth>How to prove it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Electrical\u003c/td>\u003ctd>Motor, heater, control supply\u003c/td>\u003ctd>Isolator locked off\u003c/td>\u003ctd>Try start locally and remotely; qualified person checks absence of voltage\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fluid pressure\u003c/td>\u003ctd>Pump casing, turbine inlet\u003c/td>\u003ctd>Valves locked, lines drained or blanked\u003c/td>\u003ctd>Open drain or gauge shows zero\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Gravity\u003c/td>\u003ctd>Raised counterweight, incline\u003c/td>\u003ctd>Block, pin or lower\u003c/td>\u003ctd>Visual check of the support\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stored mechanical\u003c/td>\u003ctd>Tensioned belt, spring, flywheel\u003c/td>\u003ctd>Release or restrain\u003c/td>\u003ctd>Part stays still when released by the planned method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>External flow\u003c/td>\u003ctd>Draught through a fan\u003c/td>\u003ctd>Dampers closed, rotor restrained\u003c/td>\u003ctd>No movement over a watch period\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The scope section of 1910.147 sends some electrical exposures to the electrical rules in Subpart S, so do not assume one lockout procedure covers work near exposed conductors.\u003c/p>"
    },
    {
      "heading": "The order of steps",
      "html": "\u003cp>The OSHA sequence is: prepare for shutdown, shut down, isolate, apply lockout or tagout devices, relieve or restrain stored energy, then verify isolation. Release runs the other way with its own checks: inspect the work area, confirm people are clear, have each device removed by the person who applied it in the normal case, and notify those affected.\u003c/p>\u003cp>Some servicing done during normal production is outside the standard, including a narrow minor servicing case where the task is routine, repetitive, integral to production and protected by effective alternative measures. An inspection shutdown to crack test a shaft is unlikely to meet that description; decide it with the site's safety lead, not at the machine.\u003c/p>"
    },
    {
      "heading": "Magnetic particle testing on an isolated machine",
      "html": "\u003cp>Isolating the machine does not remove the hazards the test brings. A yoke or prod unit is itself energised equipment. Check its cable, use the electrical protection the site requires for portable equipment, and keep wet bath away from connections. Prods carry current through the part, so poor contact arcs; ask the owner whether arc marks are acceptable on a journal, seal face or bearing seat before choosing them. Current passed through an assembled rotor can also seek a path through bearings, so the technique sheet should say where the current flows.\u003c/p>\u003cp>Magnetic particle testing can leave residual magnetism that attracts swarf in service. Record the demagnetisation step and the residual field reading against the limit the owner or procedure gives. The \u003ca href=\"/compliance/fume-control-during-magnetic-particle-and-penetrant\">consumables vapour guide\u003c/a> covers bath and aerosol exposure inside guards and housings.\u003c/p>"
    },
    {
      "heading": "Ultrasonic testing and the turning problem",
      "html": "\u003cp>Shaft, fillet and keyway examinations often need the part rotated so the probe can stay in a comfortable position. That means the machine will move while someone is around it. Under 1910.147, temporary removal of locks for testing or positioning follows a set order: clear tools and materials, move employees away, remove the devices, energise and do the positioning or test, then de-energise and reapply the isolation.\u003c/p>\u003ctable>\u003ccaption>Example rotation log for a pump shaft (positions are illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Action\u003c/th>\u003cth>Checked by\u003c/th>\u003cth>Note\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>Probe and tools removed, hands clear\u003c/td>\u003ctd>Technician\u003c/td>\u003ctd>Couplant wiped from walkway\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>Locks removed or barring device engaged per procedure\u003c/td>\u003ctd>Authorised person\u003c/td>\u003ctd>Method named on permit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>Shaft turned from 0 to 90 degrees\u003c/td>\u003ctd>Operator\u003c/td>\u003ctd>Reference punch mark used\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>Isolation reapplied and reverified\u003c/td>\u003ctd>All lock holders\u003c/td>\u003ctd>Try-start repeated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>Scan resumed at sector 90 to 180\u003c/td>\u003ctd>Technician\u003c/td>\u003ctd>Sector recorded on data sheet\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Barring by hand or with a turning gear still releases restraint. Write down which method is allowed. A sketch with numbered sectors stops the other half of the job being lost: a missed sector on a shaft looks exactly like a clean one in a report.\u003c/p>"
    },
    {
      "heading": "Contractors, groups and shift change",
      "html": "\u003cp>When an outside contractor works on plant, 1910.147 has the employer and contractor exchange their lockout procedures. In group lockout, one authorised employee holds primary responsibility and each person attaches a personal lock or tag; signing a sheet is not the same as holding a lock. Shift change needs an orderly transfer so the machine is never unprotected between one person's lock coming off and the next going on.\u003c/p>\u003cp>Training matters too. Affected people need to understand what the locks mean, authorised people need the method, and retraining follows changes to machines or procedures. The procedure itself is inspected at least annually by an authorised employee who does not use it, with a record of machine, date, employees and inspector.\u003c/p>"
    },
    {
      "heading": "Matching the plan to the machine",
      "html": "\u003cp>A generic lockout form hides the differences between machines. Walk the drive train with the operator and draw it: driver, coupling, gearbox, driven item, and anything connected by belt, chain or process fluid. Ask what can push the shaft from each end.\u003c/p>\u003ctable>\u003ccaption>What to check by machine type\u003c/caption>\u003cthead>\u003ctr>\u003cth>Machine\u003c/th>\u003cth>Easy to miss\u003c/th>\u003cth>Before the probe goes on\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Centrifugal pump\u003c/td>\u003ctd>Back flow spinning the impeller, hot casing\u003c/td>\u003ctd>Suction and discharge isolated, temperature checked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Induced draught fan\u003c/td>\u003ctd>Windmilling from stack draught\u003c/td>\u003ctd>Dampers secured and rotor restrained\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Belt conveyor pulley\u003c/td>\u003ctd>Belt tension and load on an incline\u003c/td>\u003ctd>Load run off or belt clamped by the site method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Gearbox output shaft\u003c/td>\u003ctd>Backlash and a second driver\u003c/td>\u003ctd>All drivers isolated, coupling state recorded\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Turbine rotor on a turning gear\u003c/td>\u003ctd>Automatic start of the gear\u003c/td>\u003ctd>Turning gear control isolated or placed under the test order\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Standby unit\u003c/td>\u003ctd>Auto changeover logic\u003c/td>\u003ctd>Remote and automatic start defeated at the isolator\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Standby equipment is the one that surprises people, because it looks idle and the control system is waiting for a reason to start it. Ask for the isolation to be at the energy isolating device itself, never at a selector switch or a screen.\u003c/p>"
    },
    {
      "heading": "Surface access and what it does to the examination",
      "html": "\u003cp>Guards removed for access expose nip points and sharp keys. Ask who removes them, where they are stored and who confirms refitting. Paint, grease and corrosion on a shaft affect both couplant contact and particle mobility; cleaning them off is a task with its own solvent and hand hazards, done inside the isolation, not before it.\u003c/p>\u003cp>For UT, note which surfaces were reachable, the probe angles used and any sector masked by a coupling hub, key or bearing. For MT, note the field direction for each magnetisation, because a crack lying along the field may not show, and fillet radii often need a second direction. These limits belong in the report whether or not anything was found.\u003c/p>\u003ctable>\u003ccaption>Record entries that let a reviewer trust the survey\u003c/caption>\u003cthead>\u003ctr>\u003cth>Entry\u003c/th>\u003cth>Example wording (illustrative)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Isolation reference\u003c/td>\u003ctd>Certificate number and lock box identity\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Position datum\u003c/td>\u003ctd>Zero at drive end keyway, angles clockwise viewed from drive end\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coverage\u003c/td>\u003ctd>Fillet fully examined except the arc hidden by the coupling\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Test energy\u003c/td>\u003ctd>Equipment identity, calibration or lifting check reference\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Disposition\u003c/td>\u003ctd>Indication reported to owner; machine left isolated\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "When something does not feel right",
      "html": "\u003cp>Stop work if the shaft moves unexpectedly, a lock is missing, an unfamiliar tag appears, the permit has expired or someone asks for a quick restart to check alignment. Step clear, tell the authorised person, and do not resume until isolation has been verified again from the start. Nobody should feel they need to argue for that; the crew lead should say so at the briefing. A lunch break is also a reason to look again: confirm your lock is still where you left it and that no new work has been added to the same isolation.\u003c/p>"
    },
    {
      "heading": "A worked case: the fan that moves with its breaker locked",
      "html": "\u003cp>Example, invented for teaching. A technician is asked to crack test blade root welds on an induced draught fan. The motor breaker is locked and a try-start proves the motor dead. While preparing the surface the technician sees the wheel creep a few degrees.\u003c/p>\u003cp>The electrical isolation worked and the job is still unsafe, because the stack is drawing air through the casing. The right move is to step out, report it, and have the plan revised: inlet and outlet dampers closed and secured, and the wheel physically restrained by the method the site engineer approves. Then everyone verifies again, and only after that does the technician reach in.\u003c/p>\u003ctable>\u003ccaption>Before and after the revision\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>First plan\u003c/th>\u003cth>Revised plan\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Energy sources listed\u003c/td>\u003ctd>Motor supply\u003c/td>\u003ctd>Motor supply and stack draught\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Controls\u003c/td>\u003ctd>Breaker lock\u003c/td>\u003ctd>Breaker lock, damper locks, rotor restraint\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Verification\u003c/td>\u003ctd>Try-start\u003c/td>\u003ctd>Try-start plus watch for movement\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Repositioning the wheel\u003c/td>\u003ctd>Pushed by hand\u003c/td>\u003ctd>Restraint removed under a written step, moved, restrained and checked again\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Time lost here is usually under a shift. Ask about draught, back flow and counterweights when the job is quoted, so the dampers and restraint are on the work order before the crew arrives. Write the near miss down, because the next fan on the same duct has the same behaviour.\u003c/p>"
    },
    {
      "heading": "Findings, records and handback",
      "html": "\u003cp>Put the isolation certificate number on the inspection report beside the component identification. If a crack-like indication is found, keep the isolation in place while the owner decides; do not let a restart happen on a verbal message. Report location, length, orientation and method, and leave fitness for service to the owner's engineer.\u003c/p>\u003cp>At handback, remove the yoke, probes, wedges, rags and marking tools, count them, and state whether guards were removed and refitted by the site. The \u003ca href=\"/tools/inspection-mobilization-record-review\">mobilisation record review tool\u003c/a> can help check the job paperwork before arrival.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a tag alone enough?",
      "a": "OSHA permits tagout in limited circumstances with added measures, but a lock is the stronger control. Follow the site's energy control procedure and the standard, and do not choose tagout because a lock is inconvenient."
    },
    {
      "q": "Can the technician rely on the operator's lock?",
      "a": "Under group lockout each authorised person attaches a personal device. Relying on another person's lock leaves you unprotected if that person removes it and goes home."
    },
    {
      "q": "Does pressing stop count as isolation?",
      "a": "No. A stop button or control system command does not isolate energy. An energy isolating device such as a breaker or valve has to be operated and secured, then verified."
    },
    {
      "q": "Who removes a lock left by someone who has gone off site?",
      "a": "Only the employer under its documented procedure, after confirming the person is away and making sure they are told before returning to work. A technician should never cut a lock."
    },
    {
      "q": "Is battery powered UT equipment part of the lockout?",
      "a": "It is not a machine energy source, but it still belongs on the tool count and needs care around wet surfaces and tight guards."
    }
  ],
  "related": [
    "/compliance/fume-control-during-magnetic-particle-and-penetrant",
    "/tools/inspection-mobilization-record-review",
    "/compliance/confined-space-entry-for-ndt-permits-and-rescue",
    "/compliance"
  ],
  "references": [
    {
      "label": "OSHA 29 CFR 1910.147 Control of hazardous energy",
      "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147"
    },
    {
      "label": "HSE HSG253: The safe isolation of plant and equipment",
      "url": "https://www.hse.gov.uk/pubns/books/hsg253.htm"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-safety-compliance.vercel.app/compliance/lockout-tagout-for-ut-and-mt-on-rotating-equipment" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-safety-compliance.vercel.app/compliance/lockout-tagout-for-ut-and-mt-on-rotating-equipment", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
