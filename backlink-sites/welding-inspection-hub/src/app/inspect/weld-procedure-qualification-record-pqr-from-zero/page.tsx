// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "welding-inspection-hub",
  "path": "/inspect/weld-procedure-qualification-record-pqr-from-zero",
  "title": "Weld PQR Explained: Build a Qualification Record From Zero",
  "description": "What a weld PQR is, how it supports a WPS, how to plan the test coupon, record actual values, read tensile and bend results, and spot a weak PQR in review.",
  "h1": "The weld procedure qualification record (PQR), built step by step",
  "summary": "A PQR is the record of one welded test coupon: the exact conditions used and the results of the tests cut from it. It proves that a welding method can give the required properties. It is not the instruction the welder follows; that is the WPS. Plan the coupon from the production range first, then record actual values as welding happens.",
  "offer": "consulting",
  "handoff": "Independent review helps when an old PQR must support new materials or thicknesses, or when the original coupon data has gaps that a customer or authorised inspector will question.",
  "sections": [
    {
      "heading": "The idea in one example",
      "html": "\u003cp>Suppose you are a junior welding engineer and the shop will weld 12 to 25 mm carbon steel plate with a process it has not used before. You cannot test every production joint to destruction. So you weld one plate under controlled conditions, cut it up and test the pieces. If they pass, you have evidence that this combination of metal, filler, heat and technique works.\u003c/p>\u003cp>The sheet that records what you did and what the pieces did is the \u003cstrong>procedure qualification record\u003c/strong>, or PQR. From it you write a \u003cstrong>welding procedure specification\u003c/strong>, or WPS, which tells welders what range they may work in.\u003c/p>\u003ctable>\u003ccaption>Three documents that are often confused\u003c/caption>\u003cthead>\u003ctr>\u003cth>Document\u003c/th>\u003cth>Answers\u003c/th>\u003cth>Written\u003c/th>\u003cth>Can it change?\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>PQR\u003c/td>\u003ctd>What happened on one coupon?\u003c/td>\u003ctd>During and after the test\u003c/td>\u003ctd>No, apart from corrections that are identified and justified\u003c/td>\u003c/tr>\u003ctr>\u003ctd>WPS\u003c/td>\u003ctd>What may the welder do?\u003c/td>\u003ctd>Before production\u003c/td>\u003ctd>Yes, within limits; otherwise requalify\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Welder qualification record\u003c/td>\u003ctd>Can this person deposit sound metal?\u003c/td>\u003ctd>After a performance test\u003c/td>\u003ctd>Extended or renewed under its own rules\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A short memory aid: the PQR looks back, the WPS looks forward, and the welder record looks at a person.\u003c/p>"
    },
    {
      "heading": "Start from production, not from the coupon",
      "html": "\u003cp>Beginners often weld whatever plate is lying near the machine. Then they discover that it qualifies the wrong thickness. Work backwards.\u003c/p>\u003col>\u003cli>List the production materials, thickness range, joint types, positions, filler, heat treatment and any toughness or hardness requirement.\u003c/li>\u003cli>Find the construction code. It tells you which qualification standard applies: Section IX for much ASME work, AWS D1.1 for many steel structures, API 1104 for many pipelines, or an ISO standard.\u003c/li>\u003cli>Read that standard's variables for your process.\u003c/li>\u003cli>Choose a coupon whose qualified range covers production with some room.\u003c/li>\u003cli>Add customer rules, which may demand impacts, hardness or macros beyond the code.\u003c/li>\u003c/ol>\u003cp>Do not mix codes in one step. A coupon tested to one standard can sometimes support another, but only after you compare every variable and test. Similar-looking bend specimens are not enough.\u003c/p>"
    },
    {
      "heading": "Understand the variables before welding",
      "html": "\u003cp>A welding variable is a condition that may alter the result: base metal group, filler class, thickness, preheat, shielding gas, current type, heat treatment. Standards sort them by consequence.\u003c/p>\u003cp>\u003cstrong>Essential\u003c/strong> variables change the mechanical properties. Go outside the range and a new qualification is needed. \u003cstrong>Supplementary essential\u003c/strong> variables, in ASME language, join the list when toughness testing is required. \u003cstrong>Nonessential\u003c/strong> variables must still be stated in the WPS but can be changed by revising it.\u003c/p>\u003cp>The sorting depends on the process and the standard. A gas change that is minor for one process can be essential for another. Always use the table for your own process in the edition named by the contract. ASME Section IX is reissued regularly, and the 2025 edition is listed by the ANSI webstore. An older PQR does not become void only because a new edition appears, but its use for a new WPS has to be checked under the current rules.\u003c/p>\u003ctable>\u003ccaption>How production facts shape the coupon\u003c/caption>\u003cthead>\u003ctr>\u003cth>Production fact\u003c/th>\u003cth>Question for the standard\u003c/th>\u003cth>Coupon consequence\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Plate from 12 to 25 mm\u003c/td>\u003ctd>What thickness range does one coupon qualify?\u003c/td>\u003ctd>Pick a thickness that covers both ends\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Two steels joined\u003c/td>\u003ctd>Does each fall in the same material group?\u003c/td>\u003ctd>Match groups, not just trade names\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Service at low temperature\u003c/td>\u003ctd>Are impact tests needed?\u003c/td>\u003ctd>Add specimens; watch arc energy and position\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Post-weld heat treatment\u003c/td>\u003ctd>Is treatment a separate qualification?\u003c/td>\u003ctd>Treat the coupon in the same way\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Two processes in one joint\u003c/td>\u003ctd>What thickness does each deposit?\u003c/td>\u003ctd>Record each layer's process and depth\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Record the coupon as it happens",
      "html": "\u003cp>The most common weakness is a PQR filled in from the draft WPS after welding. It shows ranges such as \"100 to 140 A\", which means nobody wrote the real number. A PQR needs what was read on the day.\u003c/p>\u003cp>Prepare a pass sheet. Give one person the job of reading meters and timing travel, so the welder can weld.\u003c/p>\u003ctable>\u003ccaption>Example: pass sheet for the first four passes (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Pass\u003c/th>\u003cth>Process\u003c/th>\u003cth>Filler size\u003c/th>\u003cth>Amps\u003c/th>\u003cth>Volts\u003c/th>\u003cth>Travel, mm/min\u003c/th>\u003cth>Interpass, °C\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>GTAW\u003c/td>\u003ctd>2.4 mm\u003c/td>\u003ctd>118\u003c/td>\u003ctd>11\u003c/td>\u003ctd>72\u003c/td>\u003ctd>24, start\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>GTAW\u003c/td>\u003ctd>2.4 mm\u003c/td>\u003ctd>135\u003c/td>\u003ctd>12\u003c/td>\u003ctd>85\u003c/td>\u003ctd>96\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>SMAW\u003c/td>\u003ctd>3.2 mm\u003c/td>\u003ctd>122\u003c/td>\u003ctd>23\u003c/td>\u003ctd>140\u003c/td>\u003ctd>131\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>SMAW\u003c/td>\u003ctd>3.2 mm\u003c/td>\u003ctd>126\u003c/td>\u003ctd>23\u003c/td>\u003ctd>148\u003c/td>\u003ctd>158\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Pass 4 gives arc energy of 23 x 126 x 60 / (148 x 1,000) = 1.17 kJ/mm. Work it out for each pass, not once from averages. If impacts are required, the highest value may set the limit for the WPS.\u003c/p>\u003cp>Also write down plate heat numbers, filler batch, gas flow, joint sketch with real root gap, cleaning, back-gouging and the welder's name. Keep the material certificates with the sheet. \"A36 plate\" without a certificate is a guess.\u003c/p>"
    },
    {
      "heading": "Send the right pieces to the laboratory",
      "html": "\u003cp>Mark the coupon before cutting: top, direction of welding and specimen positions. The standard shows where each piece is taken. It also states the number, size and preparation.\u003c/p>\u003cul>\u003cli>\u003cstrong>Tensile tests\u003c/strong> pull a strip across the weld to measure strength.\u003c/li>\u003cli>\u003cstrong>Bend tests\u003c/strong> fold a strip to open up poor fusion or low ductility.\u003c/li>\u003cli>\u003cstrong>Impact tests\u003c/strong> strike a notched bar at a set temperature when toughness is specified.\u003c/li>\u003cli>\u003cstrong>Hardness surveys\u003c/strong> check the heat-affected zone when service or the client requires it.\u003c/li>\u003cli>\u003cstrong>\u003ca href=\"/inspect/macro-etch-test-on-welds-what-it-actually-shows\">Macro sections\u003c/a>\u003c/strong> show fusion and bead placement, mandatory for some joints.\u003c/li>\u003c/ul>\u003cp>A visual or radiographic check before cutting saves time. It does not replace mechanical tests in a groove weld procedure qualification.\u003c/p>\u003ch3>Check a tensile result yourself\u003c/h3>\u003cp>Example with illustrative values: a strip is 19.0 mm wide and 12.5 mm thick, so its area is 237.5 square millimetres. It breaks at 124 kN. Strength is 124,000 / 237.5 = 522 MPa. If the lowest specified strength of the parent steel is 485 MPa, the result is above it. Then look at where it broke. A break in the parent metal is reassuring. A break in the weld at that value may still pass, but look at the fracture face for pores or unfused areas.\u003c/p>\u003ch3>Read a bend result with care\u003c/h3>\u003cp>The report should state former diameter, specimen thickness, angle and any opening with its length. \"Bend OK\" is not data. A corner crack may be judged differently from one in the middle of the face, so the laboratory should say where the opening began and whether a flaw caused it.\u003c/p>"
    },
    {
      "heading": "Write the WPS from the evidence",
      "html": "\u003cp>The WPS may be wider than the PQR, but only as far as the standard permits. One coupon at 126 A does not limit production to 126 A. The limits come from variable tables, the filler maker's range and good practice.\u003c/p>\u003cp>Take each line of the WPS and point to its support. Thickness range points to the coupon thickness and the table. Preheat points to the coupon start temperature. Heat treatment points to the furnace chart. If a line has no support, either it is a nonessential choice or something is missing. This line-by-line check takes an hour and finds nearly all serious errors.\u003c/p>"
    },
    {
      "heading": "Review someone else's PQR",
      "html": "\u003cp>Suppose a subcontractor sends you a PQR dated 2009. Read it in the order below, which puts the likely stoppers first.\u003c/p>\u003ctable>\u003ccaption>Review sequence and warning signs\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Warning sign\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Identity\u003c/td>\u003ctd>Company name differs, or PQR was bought or borrowed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Material\u003c/td>\u003ctd>Trade name only, no group or certificate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thickness\u003c/td>\u003ctd>Range on the WPS exceeds what the coupon supports\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Actual values\u003c/td>\u003ctd>Ranges in place of readings\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heat treatment\u003c/td>\u003ctd>Box left blank rather than \"none\"\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tests\u003c/td>\u003ctd>Specimen count or size does not match the standard\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dates\u003c/td>\u003ctd>Laboratory report earlier than welding\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Signature\u003c/td>\u003ctd>No certification by the responsible organisation\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Dates deserve a second look. Tests before welding, or filler certificates issued after use, signal either careless typing or something worse. Ask for the raw laboratory sheet, not a retyped summary.\u003c/p>\u003cp>Under ASME rules the organisation that does production welding carries responsibility for its own qualifications, with defined exceptions such as certain standard procedures and shared control. A PQR sent by a friend at another shop is not, by itself, your qualification.\u003c/p>"
    },
    {
      "heading": "A simple day plan for the test weld",
      "html": "\u003cp>Good evidence depends on ordinary preparation. The order below suits a first qualification.\u003c/p>\u003col>\u003cli>\u003cstrong>The day before:\u003c/strong> check meter calibration, thermometer, filler certificates and plate heat numbers. Mark specimen positions on the plate.\u003c/li>\u003cli>\u003cstrong>Before the arc:\u003c/strong> photograph the fit-up and measure root gap and bevel angle at three places.\u003c/li>\u003cli>\u003cstrong>During welding:\u003c/strong> one person reads, one person writes. Stop if a reading is missed, since a passed moment cannot be measured again.\u003c/li>\u003cli>\u003cstrong>After cooling:\u003c/strong> complete visual examination, photograph both faces and transfer the plate number to every strip before it is cut.\u003c/li>\u003cli>\u003cstrong>When results arrive:\u003c/strong> compare specimen numbers with the cutting sketch, repeat the area and strength sums, then complete the record.\u003c/li>\u003c/ol>\u003cp>Leave spare material at both ends. A 50 mm allowance saves repeating the whole test because one bend strip was cut too narrow. Keep the tested specimens as well, labelled and dry, until the record has been reviewed and accepted. A reviewer who questions a fracture surface can then look at the piece itself instead of a photograph.\u003c/p>"
    },
    {
      "heading": "When a test fails",
      "html": "\u003cp>Stop and keep every piece. Find out whether the specimen, the machine or the weld was at fault. A machining notch can break a sound bend specimen. A tensile grip can slip. Standards allow retests in some cases and set conditions for them. Do not simply cut extra pieces until enough of them pass.\u003c/p>\u003cp>If the weld itself failed, change the cause and weld a new coupon with a new number. Keep the failed record. It shows honest development, and it stops the next engineer from repeating the same setting.\u003c/p>"
    },
    {
      "heading": "What a PQR does not prove",
      "html": "\u003cp>A PQR does not show that every welder can make the joint. It does not show that production fit-up, access or wind will match the test bay. It says little about fatigue, corrosion or cracking under heavy restraint unless those were tested. A small, free plate cools and moves differently from a thick nozzle in a stiff shell.\u003c/p>\u003cp>That is why production still needs qualified welders, supervision and examination. If joint design, restraint or service is unusual, the engineer may ask for a mock-up with extra tests. Treat the PQR as the floor under the procedure, and check the \u003ca href=\"/standards\">Section IX overview\u003c/a> or your own governing code for the exact rules.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can one PQR support several WPSs?",
      "a": "Yes. One record may support more than one instruction if each stays inside the qualified ranges. The reverse is also common: one WPS may combine two or more PQRs, for example to cover thickness or two processes."
    },
    {
      "q": "Does a PQR expire?",
      "a": "In ASME practice it does not lapse through age alone. It must still be valid evidence for the variables, tests and service now required. Contracts may add their own age or witness limits."
    },
    {
      "q": "Who should sign the record?",
      "a": "The organisation responsible for the qualification certifies it, following the governing standard. A laboratory signs its own test report. A third-party witness signature is an addition required by some contracts, not a universal rule."
    },
    {
      "q": "Can I correct a mistake on an old PQR?",
      "a": "Correct it only with evidence, such as an original certificate or pass sheet. Mark the change, date and reason. Never add a value because it \"must have been\" that number."
    },
    {
      "q": "What is a prequalified WPS?",
      "a": "Some structural codes list joint details, materials and limits that may be used without a separate qualification test. Every condition must be met. Move one item outside the limits and testing is usually needed."
    },
    {
      "q": "Do I need a separate PQR for repairs?",
      "a": "Not always. The existing qualification may cover the repair if material, process, thickness, heat treatment and other variables fit. Shallow excavations, wet conditions or no heat treatment often need separate review."
    }
  ],
  "related": [
    "/standards",
    "/inspect/macro-etch-test-on-welds-what-it-actually-shows",
    "/inspect/gtaw-vs-gmaw-process-influence-on-weld-quality"
  ],
  "references": [
    {
      "label": "ANSI Webstore, ASME BPVC Section IX 2025 listing",
      "url": "https://webstore.ansi.org/standards/asme/bpvcix2025"
    },
    {
      "label": "American Petroleum Institute, guidance on auditing the welding process (WI-2016)",
      "url": "https://www.api.org/-/media/Files/Certification/Monogram-APIQR/0_API-Monogram-APIQR/Resources/WI-2016_Guidance_on_Auditing_Welding_Process_20230206.pdf"
    },
    {
      "label": "Cornell Legal Information Institute, 49 CFR 192.225 Welding procedures",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.225"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://welding-inspection-hub.vercel.app/inspect/weld-procedure-qualification-record-pqr-from-zero" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://welding-inspection-hub.vercel.app/inspect/weld-procedure-qualification-record-pqr-from-zero", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
