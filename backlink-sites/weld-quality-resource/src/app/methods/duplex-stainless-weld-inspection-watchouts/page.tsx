// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "weld-quality-resource",
  "path": "/methods/duplex-stainless-weld-inspection-watchouts",
  "title": "Duplex Stainless Weld Inspection: Ferrite, Tint and UT",
  "description": "How to inspect duplex stainless steel welds: ferrite checks, heat input records, heat tint, intermetallic phases, penetrant and ultrasonic limits, and repairs.",
  "h1": "Inspecting duplex stainless steel welds: what a sound-looking weld can hide",
  "summary": "A duplex weld can pass visual, penetrant and volumetric examination and still fail in service, because the usual problem is the wrong microstructure rather than a flaw. Inspect the process as it runs: filler, shielding gas, heat input, interpass temperature and root colour. Then check ferrite, look for cracks and fusion faults, and treat every repair as a new thermal cycle.",
  "offer": "inspection",
  "handoff": "Bring in outside help when nobody on site has qualified an ultrasonic technique on duplex weld metal, or when ferrite readings and procedure records disagree and an independent examination is needed.",
  "sections": [
    {
      "heading": "What to check first on a duplex weld",
      "html": "\u003cp>This page is for the shop or site inspector who signs off duplex piping, vessels and structural welds. Start with the welding record, not the weld cap. Compare the filler batch, shielding and backing gas, arc energy and interpass temperature with the qualified procedure. If any of those four is missing, a clean surface tells you little.\u003c/p>\u003cp>Duplex stainless steel is a two-phase alloy. It holds roughly equal parts ferrite and austenite. Ferrite brings strength and resistance to stress corrosion cracking. Austenite brings toughness and holds much of the nitrogen that protects against pitting. Welding melts and reheats that balance, and the cooling rate decides what comes back.\u003c/p>\u003cp>Cool too fast and too little austenite reforms. The weld or heat-affected zone (HAZ) turns out rich in ferrite, with chromium nitrides trapped inside it. Cool too slowly, or reheat too often, and brittle intermetallic phases such as sigma form. Neither condition makes a visible indication. That is why the inspector's most useful hour is spent beside the welder.\u003c/p>"
    },
    {
      "heading": "How each condition forms and what shows it",
      "html": "\u003cp>The table separates microstructure problems from ordinary welding flaws. The two groups need different evidence, and mixing them up is the most common gap in a duplex inspection plan.\u003c/p>\u003ctable>\u003ccaption>Duplex weld conditions matched to evidence\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Usual cause\u003c/th>\u003cth>Where it sits\u003c/th>\u003cth>What can show it\u003c/th>\u003cth>What will miss it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>High ferrite\u003c/td>\u003ctd>Fast cooling, no filler, low nitrogen\u003c/td>\u003ctd>Root, cap toes, narrow HAZ\u003c/td>\u003ctd>Ferrite reading, metallography\u003c/td>\u003ctd>Visual, penetrant, ultrasonic\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sigma and related phases\u003c/td>\u003ctd>High arc energy, hot interpass, repeated repair\u003c/td>\u003ctd>Reheated root and mid-wall beads\u003c/td>\u003ctd>Metallography, impact and corrosion tests\u003c/td>\u003ctd>A magnetic gauge used alone\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Loss of nitrogen at the root\u003c/td>\u003ctd>Poor gas mix or purge\u003c/td>\u003ctd>Inside surface\u003c/td>\u003ctd>Corrosion test, root colour as a warning\u003c/td>\u003ctd>External visual\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hydrogen cracking\u003c/td>\u003ctd>Damp consumables, hydrogen in gas, high ferrite, restraint\u003c/td>\u003ctd>Weld metal and HAZ\u003c/td>\u003ctd>Penetrant if open, ultrasonic if buried\u003c/td>\u003ctd>Early examination before cracking finishes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lack of side wall fusion\u003c/td>\u003ctd>Sluggish pool, tight bevel\u003c/td>\u003ctd>Fusion face\u003c/td>\u003ctd>Angle-beam ultrasonic\u003c/td>\u003ctd>Penetrant, often radiography\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Arc strikes\u003c/td>\u003ctd>Poor earthing, careless starts\u003c/td>\u003ctd>Parent metal beside the joint\u003c/td>\u003ctd>Visual, penetrant\u003c/td>\u003ctd>Examination limited to the weld width\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Arc strikes deserve special attention. A strike is a tiny weld with no filler and an extreme cooling rate. It leaves a small ferrite-rich spot with poor corrosion resistance. Grinding it smooth is part of the repair, but the procedure should also say whether the spot needs further examination.\u003c/p>"
    },
    {
      "heading": "Watch heat input as a range, not a ceiling",
      "html": "\u003cp>With carbon steel most people think only of a maximum. Duplex has a floor as well. The procedure should state both ends, together with a maximum interpass temperature. Lean, standard and super duplex grades do not share one set of limits, so take the figures from the approved procedure and the producer's datasheet for that grade.\u003c/p>\u003cp>Arc energy is simple to work out from a stopwatch, a tape and the meter readings. The example below uses illustrative figures for a manual tungsten arc pass.\u003c/p>\u003ctable>\u003ccaption>Example: arc energy and heat input for one pass (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Voltage and current\u003c/td>\u003ctd>11 V and 120 A\u003c/td>\u003ctd>1,320 W\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Travel speed\u003c/td>\u003ctd>140 mm welded in 2 min\u003c/td>\u003ctd>70 mm/min\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Arc energy\u003c/td>\u003ctd>1,320 x 60 / (70 x 1,000)\u003c/td>\u003ctd>1.13 kJ/mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heat input with a thermal efficiency of 0.6\u003c/td>\u003ctd>1.13 x 0.6\u003c/td>\u003ctd>0.68 kJ/mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Notice the last two lines. Some codes and procedures quote arc energy, others heat input after an efficiency factor. The same pass reads 1.13 or 0.68. Write down which one you calculated. A record that says only \"0.9 kJ/mm\" cannot be compared with anything.\u003c/p>\u003cp>Measure interpass temperature on the spot where the next bead will land, just before the arc starts. A contact thermometer on bright metal is easier to trust than an infrared gun, because shiny stainless steel reflects its surroundings. Temperature crayons must be low in halogens and kept off the weld itself.\u003c/p>\u003cp>Watch small-bore joints closely. A thin pipe has little metal to carry heat away, so interpass temperature climbs quickly even with a skilled welder. Two joints welded in rotation often solve the problem better than one joint welded without a pause.\u003c/p>"
    },
    {
      "heading": "Take ferrite readings that mean something",
      "html": "\u003cp>Three approaches are common. Point counting on a polished section gives a volume percentage and sees the whole through-wall structure, but it destroys the sample. A magnetic gauge reads the surface quickly and leaves the part intact. Calculated ferrite from chemistry predicts weld metal only and says nothing about the HAZ.\u003c/p>\u003cp>Do not swap units. \u003cstrong>Ferrite number\u003c/strong> (FN) is a magnetic scale used for weld metal. \u003cstrong>Percent ferrite\u003c/strong> is a volume fraction. The two are not equal for duplex alloys. The report must use the unit in the specification, and any conversion must be one the engineer has accepted.\u003c/p>\u003ch3>Before the reading\u003c/h3>\u003col>\u003cli>Check the gauge on reference standards that cover the duplex range, not only the low range used for austenitic weld metal.\u003c/li>\u003cli>Grind lightly and polish the spot. Ripples lift the probe and lower the reading.\u003c/li>\u003cli>Confirm that wall thickness, curvature and distance from the edge stay within the gauge maker's limits.\u003c/li>\u003cli>Mark locations on the weld map: cap centre, both toes, and the root where access allows.\u003c/li>\u003c/ol>\u003ch3>What the gauge cannot tell you\u003c/h3>\u003cp>The HAZ beside a duplex weld can be a fraction of a millimetre wide. A gauge probe averages a much bigger volume, so a \"HAZ reading\" is mostly parent metal or weld metal. Sigma is not magnetic. As it grows it consumes ferrite, so a low ferrite reading may be the only hint, and a normal reading does not clear the joint.\u003c/p>\u003cp>Example: five cap readings of 48, 52, 45, 55 and 50 average 50 percent. That is a tidy result. If the root reads 68 percent on the same joint, the average of all six is 53 and still looks tidy. Report each location. An average that hides the root has removed the one number worth acting on.\u003c/p>"
    },
    {
      "heading": "Read the root colour and the purge record",
      "html": "\u003cp>Heat tint is an oxide film. Under it lies a thin layer that has lost chromium. On duplex pipe in seawater, brine or produced water, that layer is where pitting often starts. The project needs an agreed colour reference, viewed under similar light, for the inside surface.\u003c/p>\u003cp>Ask for the purge gas type, the oxygen reading at the start of welding and the point where purging stopped. The purge should continue through enough passes to protect the root from reheating. An oxygen meter reading taken at the inlet proves nothing about the joint. Take it at the vent, or as close to the weld as the dam arrangement permits.\u003c/p>\u003cp>Cleaning is a corrosion step as well as a cosmetic one. Brushes must be stainless and used only on stainless steel. A coarse grinding disc can remove tint yet leave a rough, smeared surface that performs badly. Pickling restores the surface more fully, but it needs chemical controls, rinsing and disposal. Duplex resists pickling acids better than 316L, so time and strength have to be set for the grade.\u003c/p>"
    },
    {
      "heading": "Surface and volumetric examination on two-phase metal",
      "html": "\u003ch3>Magnetic particle testing\u003c/h3>\u003cp>Duplex is magnetic, so people sometimes propose magnetic particles. The two phases have different permeability, and the fusion line can hold powder with no flaw present. Penetrant testing is normally the cleaner choice for surface-breaking flaws. Use penetrant materials with controlled chloride and sulphur content where the specification asks for it, and remove all residue.\u003c/p>\u003ch3>Ultrasonic testing\u003c/h3>\u003cp>Weld metal in duplex has coarse, directional grains. Sound scatters, bends and changes speed with direction. Compared with carbon steel, expect more noise, lower penetration and position errors on far-side flaws. Some practical answers follow.\u003c/p>\u003cul>\u003cli>Build the calibration block from the same grade, product form and thickness, with a weld in it.\u003c/li>\u003cli>Compare shear waves with angled compression waves on that block before choosing.\u003c/li>\u003cli>Scan from both sides. A fusion flaw on the far side of the weld may be lost if the beam has to cross the weld metal.\u003c/li>\u003cli>Record the noise level. A sensitivity setting that lifts grain noise above the evaluation threshold is not a working technique.\u003c/li>\u003c/ul>\u003ch3>Radiography\u003c/h3>\u003cp>Film or digital radiography shows porosity, slag and root shape well. It is weak on tight side wall flaws that are not in line with the beam. Coarse grain can also cause mottling that resembles fine porosity. A second exposure with a slightly changed angle usually separates the two.\u003c/p>"
    },
    {
      "heading": "Decide what to do with a finding",
      "html": "\u003cp>Send each finding to the person who can close it. A crack or fusion flaw goes to the welding team as a repair. An abnormal ferrite value goes to the welding engineer, because removing 3 mm of weld does not tell anyone why the balance moved.\u003c/p>\u003ctable>\u003ccaption>Disposition route by type of finding\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Hold\u003c/th>\u003cth>Evidence to gather\u003c/th>\u003cth>Who decides\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Root ferrite above the specified range\u003c/td>\u003ctd>Joint and others by the same welder and gas batch\u003c/td>\u003ctd>Gas certificate, arc energy sheet, repeat readings\u003c/td>\u003ctd>Welding engineer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Interpass limit exceeded once\u003c/td>\u003ctd>Joint\u003c/td>\u003ctd>Temperature log, position, number of passes affected\u003c/td>\u003ctd>Welding engineer, with a test ring if needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dark blue or black root\u003c/td>\u003ctd>Joint\u003c/td>\u003ctd>Internal photograph, oxygen log\u003c/td>\u003ctd>Corrosion or materials engineer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Linear penetrant indication\u003c/td>\u003ctd>Joint\u003c/td>\u003ctd>Length, position, photo, depth after light grinding\u003c/td>\u003ctd>Inspector to the code, then welding engineer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Unmarked filler used\u003c/td>\u003ctd>All joints from that shift\u003c/td>\u003ctd>Alloy verification, issue log\u003c/td>\u003ctd>Quality manager\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Repairs need a limit. Each excavation and refill exposes nearby metal to another cycle in the range where intermetallic phases form. The repair procedure should state how many attempts are allowed at one place, the smallest cavity that can be refilled without chilling the weld, and which examinations are repeated. The \u003ca href=\"/guides/repair-reexamination-evidence-chronology\">repair evidence sequence\u003c/a> helps keep each attempt separate.\u003c/p>\u003cp>Do not accept a proposal to \"stress relieve\" the joint like carbon steel. Heating duplex through the middle temperature range promotes the very phases you want to avoid. If heat treatment is required, it is a full solution anneal with fast cooling, under a specific procedure.\u003c/p>"
    },
    {
      "heading": "What the inspection file should contain",
      "html": "\u003cul>\u003cli>Material grade by its designation, heat numbers and filler batch for each joint.\u003c/li>\u003cli>Shielding and backing gas certificates, with nitrogen content where the procedure relies on it.\u003c/li>\u003cli>Arc energy sheet for the root, second pass and a sample of fill passes, with the formula used.\u003c/li>\u003cli>Interpass temperatures with time and location.\u003c/li>\u003cli>Ferrite values by position, gauge serial number, reference standard and unit.\u003c/li>\u003cli>Internal photographs with the joint number in view.\u003c/li>\u003cli>Examination reports, with the ultrasonic reference block identified.\u003c/li>\u003cli>Repair history, including rejected attempts.\u003c/li>\u003c/ul>\u003cp>Link the file to the \u003ca href=\"/guides/weld-acceptance-document-map\">weld acceptance document map\u003c/a> so that each requirement has a source. Duplex projects often stack a construction code, a client specification and a sour service standard. The strictest line is not always in the longest document.\u003c/p>"
    },
    {
      "heading": "Where these checks stop",
      "html": "\u003cp>No portable method proves that a finished duplex weld is free from intermetallic phases. Field metallography sees the polished surface only. Hardness testing may pick up severe embrittlement but can miss smaller amounts that still reduce toughness. The real control is a qualified procedure, followed closely, with test pieces that were sectioned, etched, impact tested and corrosion tested.\u003c/p>\u003cp>If the records show that the thermal cycle went outside the procedure, more scanning will not repair the evidence. The owner's materials engineer may ask for a replica, a removed sample or a replacement joint. That decision depends on the fluid, the temperature and the consequence of a leak, and it does not belong to the inspector alone.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is ferrite testing required on every duplex weld?",
      "a": "That depends on the construction code and the client specification. Many specifications ask for readings on the procedure test piece and on a percentage of production joints. Read the extent, the unit, the locations and the accepted range together, because a percentage without locations can be met by testing only easy caps."
    },
    {
      "q": "Can I use a magnetic gauge meant for 308L welds?",
      "a": "Only if its range and reference standards cover duplex levels. Gauges for ordinary austenitic weld metal are often set up for low ferrite. Outside its calibrated range the display may still show a number, but that number has no backing."
    },
    {
      "q": "Does a weld need to be ferrite tested before or after pickling?",
      "a": "Either order can work if the surface is smooth, clean and dry. Testing first lets you correct a local problem before chemical work. If grinding for the gauge breaks a pickled surface, restore that surface afterwards and record it."
    },
    {
      "q": "Why does the procedure forbid welding thin duplex without filler?",
      "a": "Duplex filler normally carries extra nickel to help austenite reform in the weld. Without filler, and with quick cooling, the fused metal can be mostly ferrite. Autogenous procedures do exist for some products, but they rely on nitrogen in the gas or a later solution anneal."
    },
    {
      "q": "How long should I wait before looking for hydrogen cracks?",
      "a": "Follow the delay in the specification. If it is silent, ask the welding engineer, because cracking can develop after the joint has cooled. Restraint, ferrite level, thickness and possible moisture all push toward waiting longer."
    },
    {
      "q": "Is a straw-coloured root acceptable?",
      "a": "It may be, but only against the colour chart named for the project. Light straw tint is often tolerated where dark blue is not. The service matters: a dry air line and a seawater line deserve different limits."
    }
  ],
  "related": [
    "/methods/orbital-welding-inspection-semiconductor-pharma-piping",
    "/guides/repair-reexamination-evidence-chronology",
    "/guides/weld-acceptance-document-map"
  ],
  "references": [
    {
      "label": "Practical Guidelines for the Fabrication of Duplex Stainless Steels",
      "url": "https://www.edelstahl-rostfrei.de/fileadmin/user_upload/ISER/downloads/Guidelines_Fabrication_Duplex_EN.pdf"
    },
    {
      "label": "ISO 8249:2018, ferrite number in weld metal (preview pages)",
      "url": "https://webstore.ansi.org/preview-pages/ISO/preview_ISO+8249-2018.pdf"
    },
    {
      "label": "University of North Texas Digital Library, Metallurgical Evaluation of Cast Duplex Stainless Steels and their Weldments",
      "url": "https://digital.library.unt.edu/ark:/67531/metadc794320/m1/75/"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://weld-quality-resource.vercel.app/methods/duplex-stainless-weld-inspection-watchouts" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://weld-quality-resource.vercel.app/methods/duplex-stainless-weld-inspection-watchouts", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
