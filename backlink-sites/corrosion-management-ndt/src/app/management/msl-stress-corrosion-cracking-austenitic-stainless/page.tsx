// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "corrosion-management-ndt",
  "path": "/management/msl-stress-corrosion-cracking-austenitic-stainless",
  "title": "Chloride and Polythionic SCC in Austenitic Stainless Steel",
  "description": "Chloride versus polythionic acid stress corrosion cracking in austenitic stainless steel: when each occurs, where to look, which NDT finds it and what to do.",
  "h1": "Stress Corrosion Cracking of Austenitic Stainless Steel: Chloride or Polythionic Acid?",
  "summary": "Two cracking mechanisms catch 300-series stainless steel in refineries. Chloride cracking needs chlorides, water, tension and usually warmth, and it can grow in service. Polythionic acid cracking strikes during shutdown, when sulphide scale on sensitised steel meets air and moisture. Thickness readings find neither. Ask when the crack formed and whether the steel was sensitised.",
  "offer": "inspection",
  "handoff": "Bring in crack-detection specialists when stainless equipment is opened after chloride exposure or an unprotected shutdown. Agree the cleaning method, the weld list and the ultrasonic set-up beforehand, and keep any sizing results for the owner's engineer.",
  "sections": [
    {
      "heading": "One alloy family, two very different days",
      "html": "\u003cp>This guide is for the unit inspector who has a branching crack indication on a 304 or 321 stainless line and a restart date. Stress corrosion cracking (SCC) needs three things together: a susceptible metal, a specific environment and tensile stress. Residual stress from welding or cold forming is enough. The line does not have to be under pressure.\u003c/p>\u003cp>The first question is which environment did it, because the answer decides where else to look.\u003c/p>\u003ctable>\u003ccaption>The two mechanisms compared\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Chloride SCC\u003c/th>\u003cth>Polythionic acid SCC\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>When does it happen?\u003c/td>\u003ctd>In service, or while warm and wet\u003c/td>\u003ctd>At shutdown, on opening, or at start-up\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What is needed?\u003c/td>\u003ctd>Chloride, liquid water, tension, usually warmth\u003c/td>\u003ctd>Sulphide scale, air, moisture, tension\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Must the steel be sensitised?\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Yes, in practice\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Usual crack path\u003c/td>\u003ctd>Through the grains, with many branches\u003c/td>\u003ctd>Along the grain boundaries\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Which side?\u003c/td>\u003ctd>Outside under insulation, or inside where water dries\u003c/td>\u003ctd>Inside, on the sulphided process side\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Typical places\u003c/td>\u003ctd>Insulated warm lines, thermowells, deadlegs, exchanger tubes\u003c/td>\u003ctd>Hydroprocessing and reformer piping, heater tubes, reactor internals\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Main defence\u003c/td>\u003ctd>Keep chlorides and water off warm steel\u003c/td>\u003ctd>Keep air and water off the scale, or neutralise it\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Sensitised means that chromium carbides have formed at the grain edges after time at high temperature. The metal beside them is short of chromium. Welding can do it in a narrow band. Years of hot service can do it to a whole tube.\u003c/p>"
    },
    {
      "heading": "Chloride cracking: a little salt goes a long way",
      "html": "\u003cp>Bulk water analysis misleads people here. Water with a modest chloride level can be harmless in a full pipe. The same water dripping on to warm steel dries and leaves its salt. The next drop adds more. A simple mass balance shows the effect.\u003c/p>\u003ctable>\u003ccaption>Example: 50 ppm chloride water drying on a warm surface\u003c/caption>\u003cthead>\u003ctr>\u003cth>Water evaporated\u003c/th>\u003cth>Concentration factor\u003c/th>\u003cth>Chloride in the liquid left\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>None\u003c/td>\u003ctd>1\u003c/td>\u003ctd>50 ppm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>90%\u003c/td>\u003ctd>10\u003c/td>\u003ctd>500 ppm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>99%\u003c/td>\u003ctd>100\u003c/td>\u003ctd>5,000 ppm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>In this illustrative case, a film that is almost dry holds a hundred times the starting level. That is why cracks favour places that wet and dry in turn: under insulation, at a vapour line, in a crevice, or behind a leaking tracer.\u003c/p>\u003cp>Salt can also arrive as air. A 2013 safety bulletin from the UK Health and Safety Executive describes long reactor thermowells that drew in outside air as they cooled and pushed it out as they heated. Most of the cracks were in the extension above the vessel, where nobody expected process chloride.\u003c/p>\u003cp>Temperature matters too. API 571, the refinery damage mechanism document, is usually cited for a value near 60 °C as the point above which chloride cracking becomes a concern. Read the current edition for its wording. Do not treat the figure as a safe floor. Heavy salt, high stress or acid conditions can bring cracking at lower temperatures.\u003c/p>\u003cp>Nickel content has a large effect. The common 304, 316, 321 and 347 grades sit in the vulnerable range. The molybdenum in 316 helps against pitting and gives only modest help against cracking. Duplex and high-nickel alloys resist better, within limits of their own.\u003c/p>"
    },
    {
      "heading": "Polythionic acid cracking: the shutdown problem",
      "html": "\u003cp>In hot sulphur service, stainless steel grows a thin sulphide scale. It does no harm while the unit runs. Open the equipment, let in air and moisture, and the scale reacts to form polythionic acids. If the steel beneath is sensitised and stressed, cracks can form quickly. They may appear between the first walkdown and the restart.\u003c/p>\u003cul>\u003cli>A line that was sound at the last inspection can leak at start-up, with no process upset to blame.\u003c/li>\u003cli>A hydrotest or a water wash can supply the moisture.\u003c/li>\u003cli>Damage is worst at welds, bends and supports, where stress and sensitisation meet.\u003c/li>\u003cli>Stabilised grades such as 321 and 347 resist sensitising, and low-carbon grades resist it for a time. Long exposure at high temperature can still catch them.\u003c/li>\u003c/ul>\u003cp>NACE SP0170 (earlier issued as RP0170) is the practice for protecting stainless equipment from this cracking during a shutdown. It covers keeping air out with dry nitrogen, keeping surfaces dry, and washing with an alkaline soda ash solution. Solution strength, chloride limits and contact rules should come from the current document and the site procedure. An uncontrolled wash can bring in chlorides and trade one mechanism for the other.\u003c/p>"
    },
    {
      "heading": "Where to put the inspection hours",
      "html": "\u003ctable>\u003ccaption>Priority list for a mixed stainless system\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Suspect mechanism\u003c/th>\u003cth>Reach it by\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Insulated line with a damaged jacket, running warm\u003c/td>\u003ctd>Chloride, outside\u003c/td>\u003ctd>Stripping, then surface examination of the bottom and welds\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Thermowell or instrument tapping in wet chloride service\u003c/td>\u003ctd>Chloride, inside or in the crevice\u003c/td>\u003ctd>Removal, or angled ultrasonics from outside where shape allows\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tubes near the top tubesheet of a vertical cooler\u003c/td>\u003ctd>Chloride where water dries\u003c/td>\u003ctd>Eddy current from the tube bore\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bellows expansion joint\u003c/td>\u003ctd>Either; thin, cold-worked and highly stressed\u003c/td>\u003ctd>Visual and penetrant where open; often replacement\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heater outlet piping opened to air\u003c/td>\u003ctd>Polythionic, inside\u003c/td>\u003ctd>Internal penetrant at welds, or ultrasonics from outside\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Clad or overlay vessel after hot service\u003c/td>\u003ctd>Polythionic in the layer\u003c/td>\u003ctd>Internal penetrant of attachment welds\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Socket welds and drain stubs\u003c/td>\u003ctd>Either\u003c/td>\u003ctd>Outside penetrant plus targeted ultrasonics\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>For chloride cracks under insulation, the strip decision comes first. The guide on \u003ca href=\"/management/cui-inspection-strategy-when-to-strip-insulation\">when to strip insulation\u003c/a> covers it.\u003c/p>"
    },
    {
      "heading": "Which method finds the cracks",
      "html": "\u003cp>Magnetic particle testing is ruled out. Austenitic stainless steel is not magnetic enough for it. Thickness gauging is ruled out as well, because almost no wall is lost.\u003c/p>\u003ctable>\u003ccaption>Detection methods for SCC in 300-series steel\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Good for\u003c/th>\u003cth>Watch for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Liquid penetrant\u003c/td>\u003ctd>Cracks open to a surface you can reach and clean\u003c/td>\u003ctd>Cracks packed with salt or product; smeared metal after grinding\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Eddy current, surface array\u003c/td>\u003ctd>Fast cover of large areas, less cleaning\u003c/td>\u003ctd>Weld crowns, local magnetic patches, lift-off\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Eddy current, tube bore\u003c/td>\u003ctd>Exchanger tubes\u003c/td>\u003ctd>Tubesheet edge and U-bends need the right probe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Angle-beam or phased array ultrasonics\u003c/td>\u003ctd>Inside cracks from outside, plus height estimates\u003c/td>\u003ctd>Coarse grain in welds scatters sound; branches hide the tip\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Acoustic emission\u003c/td>\u003ctd>Live equipment with growing cracks\u003c/td>\u003ctd>Noise; it points to an area and sizes nothing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Field metallography\u003c/td>\u003ctd>Crack path, sensitised structure\u003c/td>\u003ctd>Shows one small polished spot only\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Use low-halogen penetrant materials where the procedure asks for them, and remove all residue. Clean with stainless brushes that have never touched carbon steel. If a fine penetrant line looks doubtful, polish lightly and repeat. Do not reach for the grinder.\u003c/p>"
    },
    {
      "heading": "Worked example: setting up ultrasonics from the outside",
      "html": "\u003cp>Take an 8 mm wall and a 45 degree shear wave. The beam travels to the inside surface, turns, and returns to the outside. The sum tells you how far from the weld the probe must be able to move.\u003c/p>\u003cul>\u003cli>Surface distance to the inside wall: 8 × tan 45° = 8 mm.\u003c/li>\u003cli>Sound path to the inside wall: 8 ÷ cos 45° = 11.3 mm.\u003c/li>\u003cli>Surface distance for a full skip back to the outside: 16 mm.\u003c/li>\u003cli>Sound path for the full skip: 22.6 mm.\u003c/li>\u003c/ul>\u003cp>An inside crack shows its corner echo near 11 mm of sound path. An outside crack shows near 23 mm. If the weld crown or a support keeps the probe exit point further back than 8 mm, the first leg cannot reach a crack at the root line on that side. Raise the angle, use a second skip, or grind the crown flush with approval.\u003c/p>\u003cp>Prove the set-up on a reference piece in the same grade and thickness, with notches and, if available, real SCC. A clean machined notch is an easy target. A branched crack gives several weak echoes spread over a patch. Operators trained only on fatigue cracks may call that patch grain noise.\u003c/p>"
    },
    {
      "heading": "Reading the pattern on the metal",
      "html": "\u003cp>Look before cutting. The pattern steers the next step.\u003c/p>\u003col>\u003cli>\u003cstrong>Spider or lightning shapes spreading from a stain or pit\u003c/strong> suggest chloride. Look for white salt or wet insulation at the same spot.\u003c/li>\u003cli>\u003cstrong>A dense net of fine cracks beside a weld on the process side\u003c/strong> suggests polythionic acid, most of all if the unit has just been opened.\u003c/li>\u003cli>\u003cstrong>A single straight crack at a support or branch\u003c/strong> may be fatigue. Ask about vibration and thermal cycling.\u003c/li>\u003cli>\u003cstrong>Cracks only on cold-bent sections\u003c/strong> point to residual stress as the driver.\u003c/li>\u003c/ol>\u003cp>Only a section under the microscope settles it. Through-grain branching supports chloride. Grain-edge cracking supports polythionic acid, though chloride can also run along the grains when steel is sensitised. Ask the laboratory for the crack path, the degree of sensitisation, and chloride and sulphur at the crack tip.\u003c/p>"
    },
    {
      "heading": "What to do when a crack is confirmed",
      "html": "\u003ctable>\u003ccaption>First decisions after a finding\u003c/caption>\u003cthead>\u003ctr>\u003cth>Situation\u003c/th>\u003cth>Do now\u003c/th>\u003cth>Do not\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Crack on live equipment\u003c/td>\u003ctd>Clear the area, tell operations and the owner's engineer\u003c/td>\u003ctd>Strip more insulation next to it without a plan\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack found with equipment open\u003c/td>\u003ctd>Map extent with a second method; keep surfaces dry\u003c/td>\u003ctd>Water-wash until the solution is approved\u003c/td>\u003c/tr>\u003ctr>\u003ctd>One weld cracked on a line\u003c/td>\u003ctd>Examine all welds with the same exposure\u003c/td>\u003ctd>Repair one and close the job\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shallow cracks proposed for grinding\u003c/td>\u003ctd>Get the engineer's minimum wall; repeat penetrant after each pass\u003c/td>\u003ctd>Assume the crack ends where the colour fades\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld repair proposed\u003c/td>\u003ctd>Check sensitisation and salt removal first\u003c/td>\u003ctd>Weld over contaminated metal; cracks run ahead of the weld\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>SCC does not follow a steady rate that can be trended like wall loss. It may sit for years and then grow through the wall in a short time. A second inspection date is therefore not a control in itself. Remove the environment, lower the stress or change the alloy. Any case for running with a known crack is fitness-for-service work for the owner's engineer.\u003c/p>"
    },
    {
      "heading": "Prevention notes worth putting in the plan",
      "html": "\u003cp>\u003cstrong>Against chloride:\u003c/strong>\u003c/p>\u003cul>\u003cli>Coat warm stainless steel before insulating it. Bare stainless under insulation relies on luck and sealant.\u003c/li>\u003cli>Buy insulation suited to stainless steel. ASTM C692 is the test for whether a thermal insulation tends to cause external cracking.\u003c/li>\u003cli>Control hydrotest water quality, then drain and dry at once.\u003c/li>\u003cli>Keep PVC tape, marine air exposure and wash-down water in mind. All bring chlorides.\u003c/li>\u003c/ul>\u003cp>\u003cstrong>Against polythionic acid:\u003c/strong>\u003c/p>\u003cul>\u003cli>List every stainless item in hot sulphur service before the shutdown, with its grade and hours at temperature.\u003c/li>\u003cli>Decide item by item: nitrogen, dry air control, or soda ash wash.\u003c/li>\u003cli>Give one person authority over opening order, so that nothing sits open and unprotected overnight.\u003c/li>\u003cli>Record when each item was opened, how it was protected and when it was closed.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "The record to leave behind",
      "html": "\u003cp>A crack report without exposure history is half a report. Alongside the indication map, keep the grade confirmed by material test, wall temperature range, insulation state, water and deposit analysis, shutdown dates and protection used. Add the method, surface condition, reference standard and the areas that could not be reached.\u003c/p>\u003cp>State the negative result with care. \"No penetrant indications on the outside of welds 1 to 12\" is accurate. \"No SCC\" is not, when nobody has seen the inside. More on the damage itself is on the stress corrosion cracking page, and the \u003ca href=\"/management\">risk-based inspection page\u003c/a> shows how such findings change a ranking.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is 316 stainless steel immune to chloride cracking?",
      "a": "No. The molybdenum in 316 improves pitting resistance, but the grade still cracks in hot, wet chloride service. Duplex or higher-nickel alloys are the usual step up, chosen by a materials engineer."
    },
    {
      "q": "Can thickness readings show stress corrosion cracking?",
      "a": "No. SCC removes almost no metal, so the wall reads normal until it leaks. It needs surface crack detection or angled ultrasonics aimed at the crack."
    },
    {
      "q": "What does \"sensitised\" mean?",
      "a": "Chromium carbides have formed along the grain edges after heating, leaving the metal beside them low in chromium. Such steel is open to polythionic acid cracking and to other attack along the grains."
    },
    {
      "q": "Why wash with soda ash at shutdown?",
      "a": "The alkaline solution neutralises acids as they form and leaves a protective residue. The mix, chloride limit and method should follow NACE SP0170 and the site procedure."
    },
    {
      "q": "Can a stress corrosion crack be ground out?",
      "a": "Sometimes, if it is shallow and enough wall remains. Branches often run deeper than they look. Check with penetrant after each pass, and let the owner's engineer approve the remaining wall."
    },
    {
      "q": "Will stress relief heat treatment solve it?",
      "a": "It lowers residual stress, but the wrong temperature can sensitise the steel or distort the part. It needs a materials engineer's procedure for that grade and service."
    }
  ],
  "related": [
    "/management/cui-inspection-strategy-when-to-strip-insulation",
    "/management",
    "/standards"
  ],
  "references": [
    {
      "label": "HSE Research Report RR902: chloride stress corrosion cracking",
      "url": "https://www.hse.gov.uk/Research/rrhtm/rr902.htm"
    },
    {
      "label": "HSE safety bulletin HID 2-2013: chloride induced stress corrosion cracking of stainless steel thermowells",
      "url": "https://www.hse.gov.uk/safetybulletins/thermowell-corrosion.htm"
    },
    {
      "label": "NACE RP0170: protection of austenitic stainless steels from polythionic acid SCC (preview)",
      "url": "https://webstore.ansi.org/preview-pages/NACE/preview_NACE+Standard+RP0170-2004.pdf"
    },
    {
      "label": "ASTM C692: influence of thermal insulations on external SCC of austenitic stainless steel",
      "url": "https://store.astm.org/standards/c692"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://corrosion-management-ndt.vercel.app/management/msl-stress-corrosion-cracking-austenitic-stainless" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://corrosion-management-ndt.vercel.app/management/msl-stress-corrosion-cracking-austenitic-stainless", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
