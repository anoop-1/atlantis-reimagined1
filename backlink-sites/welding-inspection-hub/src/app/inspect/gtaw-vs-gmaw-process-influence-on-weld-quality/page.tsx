// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "welding-inspection-hub",
  "path": "/inspect/gtaw-vs-gmaw-process-influence-on-weld-quality",
  "title": "GTAW vs GMAW Weld Quality: What Inspectors Should Expect",
  "description": "How GTAW and GMAW shape weld quality: arc energy, transfer mode, lack of fusion, porosity, tungsten inclusions, spatter, test choice and in-process checks.",
  "h1": "GTAW vs GMAW: how the process shapes the flaws you should look for",
  "summary": "Neither process gives better welds by itself. GTAW (TIG) offers close control of the pool, so typical faults come from shielding, contamination and operator technique. GMAW (MIG/MAG) feeds wire continuously and quickly, so the main hidden risk is lack of fusion under a neat bead. Match your inspection to those habits instead of using one checklist for both.",
  "offer": "training",
  "handoff": "Training or outside support helps when inspectors must judge transfer mode at the machine, or when volumetric examination keeps finding fusion flaws that visual checks did not predict.",
  "sections": [
    {
      "heading": "What the process tells you to look for",
      "html": "\u003cp>An inspector walks up to two finished joints. Both look smooth. One was made by \u003cstrong>gas tungsten arc welding\u003c/strong> (GTAW, also called TIG), the other by \u003cstrong>gas metal arc welding\u003c/strong> (GMAW, also called MIG or MAG). The same smooth cap carries different odds underneath.\u003c/p>\u003ctable>\u003ccaption>First suspicion by process\u003c/caption>\u003cthead>\u003ctr>\u003cth>Flaw\u003c/th>\u003cth>GTAW\u003c/th>\u003cth>GMAW\u003c/th>\u003cth>What to watch for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lack of fusion at side wall\u003c/td>\u003ctd>Possible with a cold root or thick part\u003c/td>\u003ctd>More likely, above all with short-circuit transfer\u003c/td>\u003ctd>Pool running ahead of the arc\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tungsten inclusion\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>No, there is no tungsten electrode\u003c/td>\u003ctd>Dip, worn tip, excess current\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Spatter\u003c/td>\u003ctd>Very little\u003c/td>\u003ctd>Often\u003c/td>\u003ctd>Wrong setting, long arc, dirty steel\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Porosity\u003c/td>\u003ctd>Gas loss, damp or dirty filler\u003c/td>\u003ctd>Gas loss, wind, dirty steel, blocked nozzle\u003c/td>\u003ctd>Clusters at starts or along a windy side\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Root oxidation on stainless\u003c/td>\u003ctd>If purge is poor\u003c/td>\u003ctd>If purge is poor\u003c/td>\u003ctd>Dark or sugary inside\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crater crack\u003c/td>\u003ctd>If current stops suddenly\u003c/td>\u003ctd>If the crater is not filled\u003c/td>\u003ctd>Star-shaped marks at stops\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Burn-through on thin sheet\u003c/td>\u003ctd>Better controlled\u003c/td>\u003ctd>Easier to cause\u003c/td>\u003ctd>Gap, travel speed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cold lap at toe\u003c/td>\u003ctd>Uncommon\u003c/td>\u003ctd>Common if travel or voltage is wrong\u003c/td>\u003ctd>Rounded toe with a thin shadow\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The table shows tendencies, not a verdict. A careless GTAW root can be worse than a well-set GMAW joint.\u003c/p>"
    },
    {
      "heading": "Two arcs, two ways of adding metal",
      "html": "\u003cp>In GTAW the arc runs from a non-melting tungsten tip. The welder adds filler with the other hand or a feeder. Heat and metal are controlled separately, so the welder can pause, melt both root edges and then add wire. That control costs speed.\u003c/p>\u003cp>In GMAW the wire is the electrode. It melts and crosses the arc into the pool. Metal arrives as long as the trigger is held, whether or not the plate beneath is hot enough. This is the source of its most troublesome fault: metal lying against steel it has not joined.\u003c/p>\u003cp>That one difference explains much of the rest. When GTAW goes cold, the welder usually sees the filler refuse to flow. When GMAW goes cold, the bead continues to build and may look excellent.\u003c/p>"
    },
    {
      "heading": "Arc energy: compare it properly",
      "html": "\u003cp>Many people believe GTAW is the \"low heat\" process. It uses modest power, but it moves slowly. Work it out before repeating the claim.\u003c/p>\u003ctable>\u003ccaption>Example: arc energy for two passes (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Value\u003c/th>\u003cth>GTAW pass\u003c/th>\u003cth>GMAW pass\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Voltage\u003c/td>\u003ctd>12 V\u003c/td>\u003ctd>19 V\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Current\u003c/td>\u003ctd>130 A\u003c/td>\u003ctd>140 A\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Travel speed\u003c/td>\u003ctd>80 mm/min\u003c/td>\u003ctd>250 mm/min\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Power\u003c/td>\u003ctd>1,560 W\u003c/td>\u003ctd>2,660 W\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Arc energy\u003c/td>\u003ctd>1,560 x 60 / 80,000 = 1.17 kJ/mm\u003c/td>\u003ctd>2,660 x 60 / 250,000 = 0.64 kJ/mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>In this case the GTAW pass puts in nearly twice the arc energy per millimetre. With an efficiency factor, the gap narrows, because GMAW passes a larger share of its arc power into the work. The lesson for inspection is direct. On distortion-sensitive or heat-sensitive material, check travel speed as well as amps. On thick, cold plate, a fast GMAW pass deserves suspicion for fusion.\u003c/p>\u003cp>For pulsed or waveform-controlled machines, volts multiplied by average amps can be misleading. Use the instantaneous energy or power reading from the machine if the governing standard asks for it.\u003c/p>"
    },
    {
      "heading": "Ask which GMAW you are looking at",
      "html": "\u003cp>\"GMAW\" on a joint card is incomplete. The way metal crosses the arc changes the risk.\u003c/p>\u003cp>\u003cstrong>Short-circuit transfer\u003c/strong> touches the wire to the pool many times each second. It runs cool and suits thin sheet, open roots and out-of-position work. On thicker steel, its limited heat makes lack of fusion a well-known danger. Many codes and owners restrict it or demand special tests. Industry standard procedures exist specifically for this mode; one published by US mechanical contractors is labelled GMAW-S.\u003c/p>\u003cp>\u003cstrong>Globular transfer\u003c/strong> drops large, irregular blobs. It gives spatter and is usually avoided where quality matters.\u003c/p>\u003cp>\u003cstrong>Spray transfer\u003c/strong> sends a stream of fine drops at higher current, usually with an argon-rich gas. It gives strong penetration on flat and horizontal joints and a fluid pool that is hard to hold overhead.\u003c/p>\u003cp>\u003cstrong>Pulsed transfer\u003c/strong> switches between high and low current. It can give spray-like fusion at lower average heat, but only when program, wire and gas match.\u003c/p>\u003ctable>\u003ccaption>Questions to ask at the machine\u003c/caption>\u003cthead>\u003ctr>\u003cth>Ask\u003c/th>\u003cth>Acceptable answer\u003c/th>\u003cth>Warning\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Which transfer mode does the procedure name?\u003c/td>\u003ctd>A named mode with ranges\u003c/td>\u003ctd>\"Just normal MIG\"\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What gas is connected?\u003c/td>\u003ctd>Bottle label matches the procedure\u003c/td>\u003ctd>Mixed racks, unlabelled hose\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What wire is fitted?\u003c/td>\u003ctd>Class, size and batch recorded\u003c/td>\u003ctd>Spool cover missing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Where were amps and volts read?\u003c/td>\u003ctd>Calibrated meter during the arc\u003c/td>\u003ctd>Dial setting copied\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How far is the nozzle from the work?\u003c/td>\u003ctd>Distance stated and followed\u003c/td>\u003ctd>Long reach into a groove\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Listen too. A steady crackle often means short-circuiting. Spray makes a smoother hiss. Sound is a prompt to check the settings, not evidence for the report.\u003c/p>"
    },
    {
      "heading": "Shielding failures look different",
      "html": "\u003cp>GTAW often uses argon or an argon and helium mixture on the face. Carbon dioxide is not used because it attacks the hot tungsten. GMAW may use argon mixtures or carbon dioxide on steel. Both lose their cover in wind. GMAW may continue to run noisily through a poor shield, while GTAW soon shows a dirty tip and pool.\u003c/p>\u003cp>When you find \u003ca href=\"/defects\">porosity\u003c/a>, map it before talking about gas flow. Pores at starts suggest gas timing or contamination at the restart. Pores along the full length point to wrong gas, a leak or dirty material. Pores in one sector of a pipe point to a draught. Raising flow can make things worse, because a turbulent stream pulls in air.\u003c/p>\u003cp>Clean metal matters more for GTAW. There is no flux, and the slow pool gives oil and oxide time to react. GMAW solid wire also lacks flux and is less forgiving than people expect. Mill scale on a structural plate may be tolerated by one procedure and forbidden by another.\u003c/p>"
    },
    {
      "heading": "Which examination answers which worry",
      "html": "\u003cp>Lack of fusion on a bevel is flat and tilted. A radiograph may not show it well, because the beam passes through very little missing metal. \u003ca href=\"/ndt-methods\">Angle-beam ultrasonic testing\u003c/a> is often the better choice where thickness, access and grain allow it. For a tungsten inclusion, radiography is excellent: tungsten is denser than steel or aluminium and shows as a bright spot on film.\u003c/p>\u003ctable>\u003ccaption>Match the test to the suspected flaw\u003c/caption>\u003cthead>\u003ctr>\u003cth>Suspicion\u003c/th>\u003cth>Good choice\u003c/th>\u003cth>Weak choice\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>GMAW side wall lack of fusion\u003c/td>\u003ctd>Ultrasonic at bevel angle; section on trial piece\u003c/td>\u003ctd>Visual alone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>GTAW tungsten inclusion\u003c/td>\u003ctd>Radiography\u003c/td>\u003ctd>Penetrant, unless it breaks the surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crater crack on stainless\u003c/td>\u003ctd>Penetrant\u003c/td>\u003ctd>A photograph\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Oxidised root\u003c/td>\u003ctd>Internal visual\u003c/td>\u003ctd>External colour only\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cold lap at toe\u003c/td>\u003ctd>Close visual, surface test after light dressing\u003c/td>\u003ctd>Fillet gauge alone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scattered pores in the weld\u003c/td>\u003ctd>Radiography\u003c/td>\u003ctd>Surface method\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Qualification rules reflect the same concern. ASME Section IX, for example, lets radiography replace bend tests for many welder qualifications but excludes the short-circuiting mode of GMAW from that option. Check the wording in the edition you work to, including what it says about ultrasonic examination. The exact wording must come from the edition in the contract; the current listing is dated 2025. Do not assume that a radiograph can replace bend tests because it did for another process.\u003c/p>"
    },
    {
      "heading": "A practical in-process check",
      "html": "\u003cp>Finished-weld inspection arrives too late for the most likely GMAW fault. Use three short visits instead of one long one.\u003c/p>\u003col>\u003cli>\u003cstrong>Before welding:\u003c/strong> joint cleaned, gap measured, wire and gas verified, contact tip in good order, earth clamp on clean metal.\u003c/li>\u003cli>\u003cstrong>First 150 mm:\u003c/strong> read volts, amps and travel speed. Look at whether the arc stays at the leading edge of the pool. Stop if the pool rolls ahead.\u003c/li>\u003cli>\u003cstrong>At a stop:\u003c/strong> look at the bead edges before the next pass. Grind a high, rounded edge so that the next arc can reach the corner.\u003c/li>\u003cli>\u003cstrong>After the root:\u003c/strong> view the inside where possible. For a GTAW root covered by GMAW fill, accept the root first.\u003c/li>\u003c/ol>\u003cp>Example: the procedure allows 220 to 300 mm/min. A 150 mm length takes 45 seconds, so travel is 200 mm/min. That is under the minimum, and arc energy is therefore higher than planned. A tape and a phone stopwatch found it in under a minute. Report the reading and stop the weld for a decision; do not average it with a faster pass.\u003c/p>"
    },
    {
      "heading": "Mixed-process joints",
      "html": "\u003cp>Many pipe welds use GTAW for the root and GMAW, flux-cored or stick welding for the fill. This combines root control with fill speed. It also creates a boundary to watch. A thin GTAW root can melt through when a hot spray pass follows. A cold short-circuit pass may fail to melt into a tall root bead.\u003c/p>\u003cp>Record the thickness deposited by each process. Procedure and welder qualifications may be counted by process and deposit depth. Check the \u003ca href=\"/inspect/weld-procedure-qualification-record-pqr-from-zero\">supporting PQR\u003c/a> for both, and check that the person on each part is qualified for that part. When a flaw is found, its depth helps identify which process made it. A flaw at 3 mm from the inside of a joint with a 4 mm GTAW root points to the root, not to the fill team.\u003c/p>"
    },
    {
      "heading": "Respond to a finding by cause",
      "html": "\u003cp>Do not send \"lack of fusion, repair\" to the welder and leave. State position, depth and likely process. For GMAW, review transfer mode, voltage, wire extension, torch angle, travel and bevel access. For GTAW, review amps, joint thickness, pool size and whether filler was added before both edges melted.\u003c/p>\u003cp>Then check the neighbours. A wrong machine setting may affect all joints made since the last verified reading. If fusion flaws appear in two of five examined joints from one booth, a bigger sample from that booth makes more sense than an equal spread across the shop.\u003c/p>\u003cp>A weld repair may use a different process from the original. That is common and can be sensible, but it needs a procedure that covers the cavity, material and thickness. The record should not say \"TIG touch-up\" without a number.\u003c/p>"
    },
    {
      "heading": "The record, and what it cannot tell you",
      "html": "\u003cp>Keep process, transfer mode, wire or filler class, gas, tungsten type if used, polarity, readings, travel speed, welder, machine and pass sequence. Those fields allow a later engineer to connect a flaw with a cause. Images of the root and one intermediate layer are more useful than three more images of the cap.\u003c/p>\u003cp>Process choice does not predict acceptance. Skill, joint design, access, cleanliness and supervision often matter more. Mechanical properties also depend on filler, gas and cooling, which need qualification tests. When someone claims that \"TIG means high quality\", ask for the root view, the settings and the test result. The label on the machine is not evidence.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is TIG stronger than MIG?",
      "a": "Not by default. Strength depends on filler, parent metal, fusion, size and cooling. A sound weld from either process can meet the required strength if its procedure was qualified for that material and thickness."
    },
    {
      "q": "Why does a neat MIG bead fail a bend test?",
      "a": "The surface can be smooth while the side wall was never melted. Bending opens that thin gap. Review transfer mode, heat, torch angle and joint cleanliness instead of looking only at bead appearance."
    },
    {
      "q": "Can an inspector ban short-circuit transfer?",
      "a": "Only if the code, contract or procedure excludes it or the approved range is not being followed. If you have a technical concern, place a hold through the agreed route and ask the welding engineer for a decision."
    },
    {
      "q": "Which process is easier to inspect visually?",
      "a": "GTAW usually has little spatter and no slag, so its cap is clear to view. That helps surface checks only. Internal fusion, root condition and fine cracks still need suitable methods."
    },
    {
      "q": "Should tungsten inclusions always be repaired?",
      "a": "Apply the acceptance table in the governing code. Some treat isolated inclusions in a similar way to rounded slag or porosity, others set separate limits. Several inclusions show that technique or current needs correction."
    },
    {
      "q": "Does flux-cored welding count as GMAW?",
      "a": "It is normally classed as a separate process, even when the same power source and feeder are used. Its slag, wire and qualification details differ. Write the exact process on the joint card."
    }
  ],
  "related": [
    "/defects",
    "/ndt-methods",
    "/inspect/weld-procedure-qualification-record-pqr-from-zero"
  ],
  "references": [
    {
      "label": "UA/MCAA standard welding procedure specification GMAW-S-1 (short-circuiting transfer)",
      "url": "https://dev.mcaa.org/wp-content/uploads/_pda/2024/04/GMAW-S-1.pdf"
    },
    {
      "label": "TWI, Welding and joining process classification",
      "url": "https://www.twi-global.com/technical-knowledge/job-knowledge/welding-and-joining-process-classification-001"
    },
    {
      "label": "ANSI Webstore, ASME BPVC Section IX 2025 listing",
      "url": "https://webstore.ansi.org/standards/asme/bpvcix2025"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://welding-inspection-hub.vercel.app/inspect/gtaw-vs-gmaw-process-influence-on-weld-quality" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://welding-inspection-hub.vercel.app/inspect/gtaw-vs-gmaw-process-influence-on-weld-quality", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
