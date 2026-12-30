// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "construction-ndt-guide",
  "path": "/practice/post-tensioned-cable-inspection-impact-echo-and-ut",
  "title": "Post-Tensioned Tendon Inspection: Impact-Echo and UT Limits",
  "description": "What impact-echo and ultrasonic testing can show about grout voids and strand in post-tensioned concrete, what they miss, and when to open the duct.",
  "h1": "Inspecting post-tensioned tendons with impact-echo and ultrasonics",
  "summary": "Impact-echo and low-frequency ultrasonic imaging can point to likely grout voids in internal ducts when the duct is shallow, the wall is accessible and the duct position is known. Neither shows strand corrosion or measures tendon force. Treat them as a way to choose where to open the duct, and give anchorages and high points first priority because that is where voids collect.",
  "offer": "consulting",
  "handoff": "Seek independent technical support when a procedure must be written around a mock-up, when results will decide where stressed tendons are opened, or when a contractor’s void report needs a second reading.",
  "sections": [
    {
      "heading": "The short answer for an owner with suspect grout",
      "html": "\u003cp>If you own or maintain a post-tensioned bridge or building and someone has raised doubts about the tendons, the task is not to \"scan the cables\". It is to find the few places where the steel is most likely to be unprotected, and look at them safely. Non-destructive testing narrows the search. Direct viewing through a small opening settles it.\u003c/p>\u003cp>Start with the tendon type, because it decides which test has any chance.\u003c/p>\u003ctable>\u003ccaption>Tendon type decides the test\u003c/caption>\u003cthead>\u003ctr>\u003cth>Tendon type\u003c/th>\u003cth>Protection\u003c/th>\u003cth>Tests with a realistic role\u003c/th>\u003cth>Main blind spot\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Internal bonded, metal duct\u003c/td>\u003ctd>Cement grout inside a corrugated steel duct\u003c/td>\u003ctd>Impact-echo, ultrasonic shear-wave imaging, magnetic methods in some layouts\u003c/td>\u003ctd>Radar stops at the metal duct\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Internal bonded, plastic duct\u003c/td>\u003ctd>Cement grout inside a plastic duct\u003c/td>\u003ctd>Impact-echo with caution, ultrasonic imaging, radar\u003c/td>\u003ctd>Debonding of the smooth duct looks like a void\u003c/td>\u003c/tr>\u003ctr>\u003ctd>External, in a plastic pipe inside a box girder\u003c/td>\u003ctd>Grout or wax in an exposed pipe\u003c/td>\u003ctd>Visual, sounding, ultrasonics on the pipe, magnetic flux methods\u003c/td>\u003ctd>Deviator blocks and anchor zones\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Unbonded single strand in slabs\u003c/td>\u003ctd>Grease and plastic sheath\u003c/td>\u003ctd>Exposure at anchors, visual, engineer-directed checks of the strand\u003c/td>\u003ctd>No grout exists, so a void survey has no meaning\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last row matters for parking structures and flat slabs. Many are unbonded, and an impact-echo survey for grout voids would answer a question that does not apply.\u003c/p>"
    },
    {
      "heading": "Where the voids and the corrosion sit",
      "html": "\u003cp>Grout is pumped in as a liquid. Air rises, and so does bleed water, which separates from the cement before it sets. Both collect at the top of the tendon profile. Later the water may be absorbed or drain away, leaving an empty pocket with bare strand inside.\u003c/p>\u003cul>\u003cli>\u003cstrong>Crests over piers.\u003c/strong> The high point of a draped tendon, and a little to the downhill side.\u003c/li>\u003cli>\u003cstrong>Anchorages.\u003c/strong> Behind the anchor plate and in the trumpet, especially at the higher end.\u003c/li>\u003cli>\u003cstrong>Vents and grout ports.\u003c/strong> Poorly sealed ones become a route for salt water.\u003c/li>\u003cli>\u003cstrong>Segment joints.\u003c/strong> Dry or poorly glued joints can let water reach the duct.\u003c/li>\u003cli>\u003cstrong>Deviators.\u003c/strong> On external tendons, the pipe passes through concrete here and cannot be seen.\u003c/li>\u003c/ul>\u003cp>A void is not the same as corrosion. A dry, sealed pocket may leave the strand bright for decades. The reverse also holds: a full duct can hide corrosion where the grout is soft, segregated or contaminated with chloride. A test that finds only voids will pass that second duct.\u003c/p>"
    },
    {
      "heading": "How impact-echo reads a duct",
      "html": "\u003cp>A light strike sends a compression wave into the concrete. The wave reflects between the test surface and whatever lies behind it, and the repeated echo appears as a peak in the frequency spectrum. A solid wall gives one peak. Air reflects the wave with a change of sign, and steel or dense grouted strand reflects it without one, so the formulas differ by a factor of two.\u003c/p>\u003ctable>\u003ccaption>Example: expected peaks for a 250 mm web, duct face 100 mm deep, wave speed 4,000 m/s (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Formula\u003c/th>\u003cth>Expected peak\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Solid web, no duct\u003c/td>\u003ctd>0.96 × 4,000 ÷ (2 × 0.250)\u003c/td>\u003ctd>7.7 kHz\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Empty duct (air boundary)\u003c/td>\u003ctd>0.96 × 4,000 ÷ (2 × 0.100)\u003c/td>\u003ctd>19.2 kHz\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Grouted duct with strand near the face (stiff boundary)\u003c/td>\u003ctd>0.96 × 4,000 ÷ (4 × 0.100)\u003c/td>\u003ctd>9.6 kHz\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Voided duct, wave forced around it\u003c/td>\u003ctd>Not a formula: compare with the solid web\u003c/td>\u003ctd>Thickness peak shifts lower, for example 7.2 kHz\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>In practice the shift is often the most dependable sign. A drop from 7.7 to 7.2 kHz is about 6 per cent. An apparent wall thickness of 267 mm where the drawing and a sound area both say 250 mm deserves attention. But a thicker web, a slower mix or a nearby edge can produce the same shift, so the reference reading must come from the same pour, close by and away from ducts.\u003c/p>"
    },
    {
      "heading": "Conditions that defeat impact-echo",
      "html": "\u003cul>\u003cli>\u003cstrong>Small or deep ducts.\u003c/strong> The reflector has to be wide compared with its depth. A narrow duct in a thick section returns little.\u003c/li>\u003cli>\u003cstrong>Partial voids.\u003c/strong> A crescent of air at the top of a duct faces upward. Tested from the side of a web, it presents almost no width to the wave.\u003c/li>\u003cli>\u003cstrong>Two ducts, one behind another.\u003c/strong> The near one hides the far one.\u003c/li>\u003cli>\u003cstrong>Plastic ducts.\u003c/strong> If the grout has shrunk away from the wall by a hair, the wave stops there and the duct reads as empty though it is full.\u003c/li>\u003cli>\u003cstrong>Congested anchor zones.\u003c/strong> Spirals, plates and changing geometry create many echoes. These are also the areas you most want to test.\u003c/li>\u003cli>\u003cstrong>Rough or curved surfaces.\u003c/strong> Poor transducer contact and edge reflections add false peaks.\u003c/li>\u003c/ul>\u003cp>For these reasons a sound result should be worded as \"no indication of a full-section void at the tested points\". It should not say the tendon is fully grouted.\u003c/p>"
    },
    {
      "heading": "What ultrasonic testing adds",
      "html": "\u003cp>Ordinary weld-testing frequencies die out quickly in concrete because the aggregate scatters them. Concrete instruments use tens of kilohertz. Three quite different techniques share the name \"UT\", and the scope should say which one is meant.\u003c/p>\u003ctable>\u003ccaption>Three ultrasonic techniques and their place on a tendon job\u003c/caption>\u003cthead>\u003ctr>\u003cth>Technique\u003c/th>\u003cth>Set-up\u003c/th>\u003cth>Useful for\u003c/th>\u003cth>Not useful for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Pulse velocity through the web\u003c/td>\u003ctd>Transmitter and receiver on opposite faces\u003c/td>\u003ctd>Finding a slower path at a voided section, quality of surrounding concrete\u003c/td>\u003ctd>Depth or shape of the void\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shear-wave array imaging\u003c/td>\u003ctd>Array of dry-contact probes on one face, moved along a grid\u003c/td>\u003ctd>A cross-section picture showing ducts, back wall and strong reflectors\u003c/td>\u003ctd>Reading the strand condition; seeing behind the first duct\u003c/td>\u003c/tr>\u003ctr>\u003ctd>High-frequency test from the strand end\u003c/td>\u003ctd>Probe on the cut wire or bar end at the anchor\u003c/td>\u003ctd>Breaks or heavy loss close to the anchorage, mainly in solid bars\u003c/td>\u003ctd>Long lengths of grouted seven-wire strand\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Shear waves do not travel in air or in water, so an array image cannot by itself tell a dry void from a wet one. In array images the phase of the echo can help to separate an air-backed reflector from a steel-backed one. That judgement needs a mock-up or a duct of known condition on the same structure.\u003c/p>\u003cp>Testing from the strand end is limited by physics. In a seven-wire strand held in grout, energy leaks out along the length, so the useful distance is short. A solid high-strength bar behaves better. General background sits on the page about \u003ca href=\"/methods\">ultrasonic pulse velocity\u003c/a>.\u003c/p>"
    },
    {
      "heading": "A working sequence for one tendon group",
      "html": "\u003col>\u003cli>Collect the stressing records, grout logs, tendon profile and drainage history. A grout log that shows lower volume than the duct needs is stronger evidence than any scan.\u003c/li>\u003cli>Walk the structure. Look for rust stains, wet joints, white deposits, cracks along the duct line and broken vent caps.\u003c/li>\u003cli>Locate the ducts with radar and mark their centre lines. Testing a point 60 mm off the duct proves nothing.\u003c/li>\u003cli>Set the reference: at least one location of solid concrete and, if possible, one duct that will be opened regardless of the scan.\u003c/li>\u003cli>Test at close centres along the crest and anchor regions, then at wider centres elsewhere. Record every point, including poor signals.\u003c/li>\u003cli>Rank the locations as probable void, uncertain or no indication.\u003c/li>\u003cli>Have the engineer choose openings from all three ranks. Opening only the bad ones will never reveal how many voids the test missed.\u003c/li>\u003cli>Inspect with a borescope, sample the grout, note moisture and photograph the strand.\u003c/li>\u003cli>Seal the opening with a material and method the engineer has approved, the same day where possible.\u003c/li>\u003c/ol>\u003cp>Drilling into a duct with stressed strand is hazardous. A nicked wire can break, and an unbonded tendon can release energy along its whole length. The engineer sets the drilling method, the depth stop and the exclusion zone. This is not a task for a general coring crew.\u003c/p>"
    },
    {
      "heading": "Score the survey against the openings",
      "html": "\u003cp>Suppose 20 locations were opened after testing. The table shows how the counts turn into statements an owner can use.\u003c/p>\u003ctable>\u003ccaption>Example: checking test calls at 20 opened locations (invented figures, for illustration)\u003c/caption>\u003cthead>\u003ctr>\u003cth>\u003c/th>\u003cth>Void found\u003c/th>\u003cth>No void found\u003c/th>\u003cth>Total\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Test called a void\u003c/td>\u003ctd>7\u003c/td>\u003ctd>3\u003c/td>\u003ctd>10\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Test called no void\u003c/td>\u003ctd>2\u003c/td>\u003ctd>8\u003c/td>\u003ctd>10\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Total\u003c/td>\u003ctd>9\u003c/td>\u003ctd>11\u003c/td>\u003ctd>20\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The test found 7 of 9 real voids, or 78 per cent. Of its 10 void calls, 7 were right, or 70 per cent. It missed 2 of the 10 locations it had passed. With numbers this small the true rates could be a good deal better or worse, and they apply only to this duct type and depth. Even so, they tell the owner more than \"the survey was successful\".\u003c/p>\u003cp>Set the acceptance of the method before the work starts. If missing one void in five is not tolerable at the anchorages, plan to open all the anchorages and use testing for the free length.\u003c/p>"
    },
    {
      "heading": "Finding strand corrosion and broken wires",
      "html": "\u003cp>Voids are only half the question. For the steel itself other tools apply, and each has narrow conditions. Magnetic flux leakage magnetises the strand and looks for field escaping at a break or section loss. It suits external tendons and shallow internal ones; ordinary reinforcement between the sensor and the tendon confuses it. Acoustic monitoring listens for wire breaks as they happen, so it reports the future, not the past. Half-cell readings do not reach strand enclosed in a metal or plastic duct.\u003c/p>\u003cp>Remaining force is a different matter again. On a free length of external tendon, an engineer can estimate it from vibration frequency. On a bonded internal tendon there is no simple field test, and the structural engineer has to reason from strand condition, cracking and deflection. Decisions about capacity, load limits or strengthening belong to that engineer.\u003c/p>"
    },
    {
      "heading": "What the record needs",
      "html": "\u003cul>\u003cli>Tendon number, span, distance from a named anchorage and the web face tested.\u003c/li>\u003cli>Duct material, measured cover to the duct and how it was measured.\u003c/li>\u003cli>Impactor or probe type, frequency range, wave speed and the reference location.\u003c/li>\u003cli>Raw waveforms, not only the coloured plot.\u003c/li>\u003cli>The call for each point, including \"no usable signal\".\u003c/li>\u003cli>For each opening: photograph, void length seen, water present, grout texture, strand corrosion graded on the scale named by the engineer.\u003c/li>\u003cli>Sealing material, date and the person who checked it.\u003c/li>\u003c/ul>\u003cp>Give each opening a permanent number and mark it on the as-built drawing. The next inspector will want to look in the same place. For how these surveys sit within a full bridge programme, see \u003ca href=\"/structural\">bridge NDT\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can impact-echo detect voids in plastic ducts?",
      "a": "Sometimes, but with more false calls than in metal ducts. A tiny gap between duct and grout reflects the wave like an empty duct. Calibrate on a duct that will be opened and report the uncertainty."
    },
    {
      "q": "Can GPR see inside a post-tensioning duct?",
      "a": "Not through a metal duct, which reflects the radio pulse completely. With a plastic duct radar may show the strand or changes inside, depending on depth and the bars above. Its main job is to locate the duct."
    },
    {
      "q": "Does a grout void mean the tendon must be replaced?",
      "a": "No. It means the strand there may lack protection. The engineer looks at moisture, chloride, strand condition and the extent of the void before choosing regrouting, monitoring or a structural remedy."
    },
    {
      "q": "Can ultrasonic testing measure tension in a tendon?",
      "a": "Not in ordinary field conditions for grouted strand. External tendons can be assessed by vibration methods, and new stressing is checked by jack pressure and elongation."
    },
    {
      "q": "How are unbonded slab tendons inspected?",
      "a": "By reviewing water entry, checking anchor pockets, exposing the sheath at selected points and examining the strand under engineer control. Grout void testing does not apply because the strand sits in grease."
    },
    {
      "q": "Which part of the bridge should be tested first?",
      "a": "High points of the profile and the anchorages, followed by vents, segment joints and any place with staining or past leakage. A uniform grid across the whole structure spreads effort too thin."
    }
  ],
  "related": [
    "/structural",
    "/methods",
    "/practice/gpr-vs-rebar-locator-when-which"
  ],
  "references": [
    {
      "label": "Florida Department of Transportation, structures manuals: NDT methods",
      "url": "https://www.fdot.gov/docs/default-source/content-docs/structures/manuals/NDTMethods.pdf"
    },
    {
      "label": "NCHRP Research Report 848: capabilities and limitations of NDE methods for post-tensioning and stay cables",
      "url": "https://www.nap.edu/read/24779/chapter/6"
    },
    {
      "label": "Texas A&M University: Jones thesis, 2015",
      "url": "https://oaktrust.library.tamu.edu/bitstream/1969.1/187473/1/JONES-THESIS-2015.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://construction-ndt-guide.vercel.app/practice/post-tensioned-cable-inspection-impact-echo-and-ut" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://construction-ndt-guide.vercel.app/practice/post-tensioned-cable-inspection-impact-echo-and-ut", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
