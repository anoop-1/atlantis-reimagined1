// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "lng-inspection-hub",
  "path": "/guides/lng-loading-arm-inspection-program",
  "title": "LNG Loading Arm Inspection: Swivels, Pins, Bearings, ERS Tests",
  "description": "LNG loading arm checks by component: swivel seals, structural bearings, pivot pins, balance system and emergency release, with a worked wear trend.",
  "h1": "LNG loading arm inspection program: from pivot pin to swivel",
  "summary": "Inspect an LNG loading arm as four separate machines: the product line and its swivels, the structure and its bearings, the balance and drive system, and the emergency release system. Check leakage and movement at every transfer, measure bearing clearance and pin condition on a fixed plan, and prove the shutdown and release functions by test, because looking at them proves nothing.",
  "offer": "inspection",
  "handoff": "Bring in outside help when a pin or bearing needs ultrasonic testing from a restricted face, when wear readings disagree with the maker’s limits, or when the arm must be taken down. Send the arm drawing, the last clearance readings and photographs of the access.",
  "faq": [
    {
      "q": "How often should LNG loading arm swivel seals be replaced?",
      "a": "Use the maker’s interval for that arm and size, counted in cycles as well as years. Bring the date forward if purge gas shows methane, nitrogen use rises, or frost returns at the same joint on several transfers."
    },
    {
      "q": "Does the annual pressure test cover the whole arm?",
      "a": "No. It proves the product line is tight at test pressure. Structural bearings, pivot pins, balance and the emergency release sequence each need their own check."
    },
    {
      "q": "Can a pivot pin be tested without removing it?",
      "a": "Often yes, by ultrasonic testing from the pin end if there is a clean, flat face. The result is only as good as the reference pin, and grease holes or grooves may leave a blind area that must be reported."
    },
    {
      "q": "Does ISO 16904 apply to an old arm?",
      "a": "The standard states that it does not apply to existing facilities. Its component definitions and test headings are still a helpful guide, but the legal and maker’s requirements for the installed arm come first."
    },
    {
      "q": "What does a stepping movement in the arm mean?",
      "a": "It often means dents in a bearing raceway, dried grease or ice. Repeat the movement warm and dry. If the step stays in the same angular position, measure the bearing clearance and sample the grease."
    },
    {
      "q": "Who decides whether a worn bearing can stay in service?",
      "a": "The arm maker or a qualified structural engineer, using the measured clearance, the trend and the loads. The inspection report should give the numbers and the measuring posture rather than a verdict on strength."
    }
  ],
  "related": [
    "/guides",
    "/guides/lng-inspection-package-boundaries",
    "/guides/lng-piping-weld-acceptance-criteria",
    "/terminals"
  ],
  "references": [
    {
      "label": "HSE safety bulletin CEMHD1-2021: marine loading arm failure",
      "url": "https://www.hse.gov.uk/safetybulletins/marine-loading-arm-failure.htm"
    },
    {
      "label": "ISO 16904:2016, marine transfer arms for LNG",
      "url": "https://www.iso.org/standard/57892.html"
    },
    {
      "label": "33 CFR 127.407, testing of LNG transfer systems",
      "url": "https://www.law.cornell.edu/cfr/text/33/127.407"
    },
    {
      "label": "SIGTTO: LNG marine loading arms and manifold draining, purging and disconnection",
      "url": "https://www.sigtto.org/publications/lng-marine-loading-arms-and-manifold-draining-purging-and-disconnection-procedure/"
    }
  ],
  "sections": [
    {
      "heading": "Start with the parts whose failure drops the arm",
      "html": "\u003cp>This guide is for the terminal maintenance engineer who has to write or repair the inspection plan for a set of marine arms. The usual plan is heavy on leak checks and light on structure. That is the wrong way round for the worst outcome. A weeping swivel seal is visible, cold and quickly reported. A corroding pivot pin gives almost no sign until the arm moves in a way it should not.\u003c/p>\n\u003cp>The UK Health and Safety Executive (HSE) published a bulletin in 2021 about a hydraulic arm that failed while it was being moved toward a ship. The arm was an 8-inch unit with 11 years in service. Bearing corrosion had led to complete fracture of a pivot pin, and the fracture began at the pin’s outer surface. The highest pivot joint was hard to reach and had not been greased. The bulletin does not say the arm carried LNG, but the pin, bearing and counterweight layout is common to many arms.\u003c/p>\n\u003cp>The lesson is simple. List the pins and bearings that hold the arm up, and find out for each one how grease reaches it, when that was last seen to happen, and what method could find a crack in it. Any line with no answer is the first job in the program.\u003c/p>"
    },
    {
      "heading": "Four systems, four different kinds of evidence",
      "html": "\u003cp>ISO 16904 covers the design, minimum safety needs, inspection and test procedures for LNG marine transfer arms at conventional onshore terminals. It was written for new equipment and says it does not apply to existing facilities. Even so, its division of the arm into parts is a useful skeleton for an in-service plan.\u003c/p>\n\u003ctable>\u003ccaption>What each system needs from the inspector\u003c/caption>\u003cthead>\u003ctr>\u003cth>System\u003c/th>\u003cth>Main parts\u003c/th>\u003cth>How it degrades\u003c/th>\u003cth>Evidence that counts\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Product line\u003c/td>\u003ctd>Inboard and outboard pipe, product swivels, triple swivel assembly at the ship end, coupler\u003c/td>\u003ctd>Seal wear, ice damage, damaged flange faces, weld cracks at supports\u003c/td>\u003ctd>Leak test under pressure, gas readings, seal cavity readings, dye penetrant results\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Structure\u003c/td>\u003ctd>Riser, trunnion and apex bearings, pivot pins, support frame, base bolts\u003c/td>\u003ctd>Raceway wear, brinelling, pin corrosion and fatigue, loose bolts, coating loss\u003c/td>\u003ctd>Clearance readings, grease samples, ultrasonic pin test, bolt check\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Balance and drive\u003c/td>\u003ctd>Counterweights, wire ropes or rigid links, sheaves, cylinders, hoses\u003c/td>\u003ctd>Broken wires, link pin wear, cylinder leakage, drift\u003c/td>\u003ctd>Balance test when empty, rope survey, drift measurement\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Release and shutdown\u003c/td>\u003ctd>Emergency release coupler, isolation valves, position sensors, accumulators, logic\u003c/td>\u003ctd>Sticking, low stored pressure, sensor offset, wrong set points\u003c/td>\u003ctd>Timed function test, sensor calibration, stored-pressure record\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>Keep a separate history for each system. If one work order covers the lot, the record tends to read “arm inspected, satisfactory”, and nobody can later tell whether the trunnion bearing was ever measured.\u003c/p>"
    },
    {
      "heading": "Swivels: read the seal before it reads as a leak",
      "html": "\u003cp>A swivel joint lets one pipe turn against another while holding cold liquid. The product seal sits next to the liquid. Outboard of it is usually a second barrier that keeps rain and salt air away from the ball races, and many designs feed dry nitrogen between the two. Moisture is the enemy: water that enters a race freezes on the next cooldown, and the ice then scores the seal face and the balls.\u003c/p>\n\u003cp>That arrangement gives the inspector an early warning. A rise in nitrogen use, or methane found in the purge outlet, shows the product seal is passing before any frost plume appears outside. Record both at every transfer with the arm cold and at pressure. A warm reading on an idle arm is worth little, since seal materials shrink more than the metal around them during cooldown.\u003c/p>\n\u003cul>\n\u003cli>Note the position of each frost patch by clock face and joint number. A patch in the same place on three ships in a row is a trend.\u003c/li>\n\u003cli>Turn the joint slowly by hand or on low hydraulic flow when it is warm. Listen and feel for steps, not just stiffness.\u003c/li>\n\u003cli>Check that the purge flow meter returns to its usual reading after the arm is stowed.\u003c/li>\n\u003cli>Look for ice bridges that could lock a joint while the ship is still moving.\u003c/li>\n\u003c/ul>\n\u003cp>Seal change intervals differ by maker, size and number of cycles. Take the figure from the arm’s own manual, then shorten it if the purge readings say so.\u003c/p>"
    },
    {
      "heading": "Structural bearings: turning clearance into a number",
      "html": "\u003cp>Structural bearings carry the weight and wind load of the arm and are separate from the product seals on most modern designs. ISO 16904 describes brinelling as permanent dents in the raceway caused by too much ball or roller load. Dents make the arm step as it turns, and each step hammers the race again.\u003c/p>\n\u003cp>Clearance is measured by rocking. Place a dial gauge between the fixed and moving rings, load the arm one way, set zero, then load it the other way. Repeat at four positions around the ring, always with the arm in the same posture. Changing posture moves the load and makes two readings impossible to compare.\u003c/p>\n\u003ch3>Example: from dial gauge to arm movement\u003c/h3>\n\u003cp>These figures are illustrative. A trunnion bearing has an 800 mm raceway and a rocking clearance of 0.40 mm. The tilt is 0.40 ÷ 800 = 0.0005 radian. On an inboard arm 9,000 mm long, the far end moves 9,000 × 0.0005 = 4.5 mm. That is too small to notice by eye on a moving arm, which is why the gauge is needed.\u003c/p>\n\u003ctable>\u003ccaption>Example trend with an assumed maker’s limit of 0.60 mm\u003c/caption>\u003cthead>\u003ctr>\u003cth>Survey\u003c/th>\u003cth>Clearance\u003c/th>\u003cth>Change since last\u003c/th>\u003cth>Cycles since last\u003c/th>\u003cth>Change per 100 cycles\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Year 1\u003c/td>\u003ctd>0.18 mm\u003c/td>\u003ctd>start\u003c/td>\u003ctd>start\u003c/td>\u003ctd>none\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Year 3\u003c/td>\u003ctd>0.24 mm\u003c/td>\u003ctd>0.06 mm\u003c/td>\u003ctd>200\u003c/td>\u003ctd>0.03 mm\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Year 5\u003c/td>\u003ctd>0.40 mm\u003c/td>\u003ctd>0.16 mm\u003c/td>\u003ctd>200\u003c/td>\u003ctd>0.08 mm\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>The remaining allowance is 0.60 − 0.40 = 0.20 mm. At the latest rate that is 0.20 ÷ 0.08 × 100 = 250 cycles. The average over the whole period would give about 364 cycles, and would be the wrong number to use, because wear is speeding up. The sensible action is a repeat reading after 50 to 100 cycles, a grease sample for metal particles, and a spare bearing enquiry now.\u003c/p>"
    },
    {
      "heading": "Pivot pins: what each method can and cannot see",
      "html": "\u003cp>Most of a pin is hidden inside its bore, so surface methods only reach the ends. The likely crack sits at the shear plane, where the pin passes from the lug to the bearing, or at a groove or grease hole.\u003c/p>\n\u003ctable>\u003ccaption>Choosing a method for a pivot pin\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Finds\u003c/th>\u003cth>Misses\u003c/th>\u003cth>Access needed\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Visual with the pin in place\u003c/td>\u003ctd>Rust staining, displaced seals, missing keeper plates, fresh metal dust\u003c/td>\u003ctd>Everything inside the bore\u003c/td>\u003ctd>Close view, usually from a lift or scaffold\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Straight-beam ultrasonic test from the pin end\u003c/td>\u003ctd>Large cracks across the pin axis\u003c/td>\u003ctd>Small cracks near geometry echoes, cracks hidden behind a grease drilling\u003c/td>\u003ctd>One clean, flat end face\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Angled or phased array beam from the end\u003c/td>\u003ctd>Smaller cracks starting at the outer surface near the shear plane\u003c/td>\u003ctd>Depends on the reference pin used; corrosion pits can mimic cracks\u003c/td>\u003ctd>End face large enough to move the probe\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Magnetic particle test after removal\u003c/td>\u003ctd>Fine surface cracks on ferritic steel pins\u003c/td>\u003ctd>Nothing useful on austenitic stainless pins, which need dye penetrant instead\u003c/td>\u003ctd>Pin drawn, cleaned and the arm supported\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>Ask for a reference pin of the same length, steel and drilling with a saw cut at the shear plane. Without one, an operator can only report that the back wall echo was seen. That shows the beam reached the far end, but it does not show that a crack covering a small part of the section would have been noticed.\u003c/p>\n\u003cp>Before testing, confirm that grease has actually reached the joint. Pump until clean grease appears at the seal, and catch the old grease. Red-brown grease points to rust in the bore, and a point that will not accept grease is a finding in its own right.\u003c/p>"
    },
    {
      "heading": "Balance, ropes and links",
      "html": "\u003cp>An arm is balanced empty so that small forces move it. Balance changes when insulation takes up water, parts are swapped for heavier ones, or a counterweight shifts. The check takes minutes: with the arm empty, dry and free of ice, move it to a mid position, release the drive and watch whether it stays. Repeat with the arm high and low, inboard and outboard.\u003c/p>\n\u003cp>On rope-balanced arms, inspect the rope where it bends over the sheave and where it enters the end fitting. Broken wires gather in both places. On rigid-link arms the rope is replaced by a pantograph rod with its own pins, and those pins belong on the same list as the main pivots.\u003c/p>\n\u003cp>Drift under hydraulic lock is a different fault. If a stowed arm creeps, compare the movement with ambient temperature first, since oil shrinks as it cools overnight. Movement that continues at steady temperature points to a cylinder seal or a leaking valve.\u003c/p>"
    },
    {
      "heading": "Emergency release and shutdown: test the function",
      "html": "\u003cp>The emergency release system (ERS) closes two valves and parts the coupler between them if the ship moves too far. ISO 16904 describes staged action, with an alarm and shutdown before release. No surface inspection can prove that sequence will happen. It needs a planned test with the arm drained, inerted, supported and barriered.\u003c/p>\n\u003col>\n\u003cli>Check the position sensors against measured arm positions, not only against the control screen.\u003c/li>\n\u003cli>Step the arm to each alarm limit and record the actual angle or extension at which the signal arrives.\u003c/li>\n\u003cli>Prove the shutdown signal reaches the pumps and valves on shore, and that the link with the ship gives the same result.\u003c/li>\n\u003cli>Time the valve closure and the coupler release, then compare with the acceptance test for that arm.\u003c/li>\n\u003cli>Isolate the hydraulic supply and confirm the stored pressure alone can still complete a release.\u003c/li>\n\u003cli>Reset, and have a second person verify that every pin, lock and inhibit has been returned to service.\u003c/li>\n\u003c/ol>\n\u003cp>The last step matters. Test pins left in place have the same effect as a failed release system, and the control panel may show nothing wrong. For wider shutdown boundaries, see the \u003ca href=\"/guides/lng-inspection-package-boundaries\">guide to LNG inspection package boundaries\u003c/a>.\u003c/p>"
    },
    {
      "heading": "What US waterfront rules ask for",
      "html": "\u003cp>For US waterfront facilities handling LNG, 33 CFR 127.407 sets a pressure test of the transfer system, including loading arms, hoses and piping, and a check of relief valve set pressures. The triggers are alteration or repair, an increase in maximum allowable working pressure, and time. The time limit is once each calendar year, with no more than 15 months between tests, for parts not kept continuously at cryogenic temperature.\u003c/p>\n\u003cp>The test pressure is 1.1 times the maximum allowable working pressure, held for at least 30 minutes. As an illustration, an arm rated at 18.0 bar would be tested at 18.0 × 1.1 = 19.8 bar. Log pressure and metal temperature together, because a stainless line warming in the sun will raise the gauge and can hide a slow leak.\u003c/p>\n\u003cp>That test proves tightness on the day. It says nothing about pins, bearings or release timing, so it cannot stand in for the rest of the program. Elsewhere, check the national rules, the port’s own conditions and the arm maker’s manual. The HSE bulletin also points owners to the joint SIGTTO and OCIMF jetty maintenance guide and the OCIMF loading arm specification.\u003c/p>"
    },
    {
      "heading": "Building the calendar and the record",
      "html": "\u003cp>Use three triggers together: every transfer, elapsed time and number of cycles. A busy arm wears its swivels while a quiet one suffers from standing water and dried grease.\u003c/p>\n\u003ctable>\u003ccaption>A starting layout to adjust with the maker’s manual\u003c/caption>\u003cthead>\u003ctr>\u003cth>Trigger\u003c/th>\u003cth>Work\u003c/th>\u003cth>Record\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Every transfer\u003c/td>\u003ctd>Frost patches, purge reading, smooth movement, coupler face\u003c/td>\u003ctd>Joint number, reading, photograph if abnormal\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Routine greasing\u003c/td>\u003ctd>Grease every point until clean, sample the main bearings\u003c/td>\u003ctd>Point number, volume taken, colour of old grease\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Annual shutdown\u003c/td>\u003ctd>Pressure test, balance, sensors, timed release, bolt check, rope or link survey\u003c/td>\u003ctd>As-found value before any adjustment\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Cycle count or trend\u003c/td>\u003ctd>Bearing clearance, pin ultrasonic test, swivel overhaul\u003c/td>\u003ctd>Posture, load direction, reference pin, coverage limits\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>Record as-found values before anything is adjusted. A sensor corrected from a 3-degree error to zero should not appear in the file as “checked, zero error”. The error is the information that sets the next interval.\u003c/p>"
    },
    {
      "heading": "Deciding what to do with a finding",
      "html": "\u003cp>Stop using the arm if it moves without command, if a pin or keeper has shifted, if a crack is confirmed in a load-carrying part, or if the release system does not complete its sequence. Support the arm before anyone goes near the joint. An arm that has lost a pin may be standing only because of friction.\u003c/p>\n\u003cp>A small seal leak that stops when the arm warms up can often be managed to the end of a planned period, but only under the terminal’s own gas limits and with the decision signed by the responsible person. Raised clearance below the maker’s limit calls for shorter intervals. Clearance above it goes to the maker or a structural engineer. The inspector supplies the measurement and its uncertainty; the engineer decides whether the arm can keep working.\u003c/p>\n\u003cp>When the arm comes off the jetty, inspect the riser weld, base bolts and support steel before the new unit covers them. The \u003ca href=\"/guides/fabrication-in-service-evidence-lng-handover\">handover evidence guide\u003c/a> explains how to carry those baseline readings into service.\u003c/p>"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://lng-inspection-hub.vercel.app/guides/lng-loading-arm-inspection-program" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://lng-inspection-hub.vercel.app/guides/lng-loading-arm-inspection-program", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
