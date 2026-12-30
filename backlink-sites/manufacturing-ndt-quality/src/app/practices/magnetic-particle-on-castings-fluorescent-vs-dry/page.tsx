// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "manufacturing-ndt-quality",
  "path": "/practices/magnetic-particle-on-castings-fluorescent-vs-dry",
  "title": "Magnetic Particle on Castings: Wet Fluorescent or Dry?",
  "description": "How a foundry chooses between dry powder and wet fluorescent magnetic particle testing on steel and iron castings, by surface, defect type and stage.",
  "h1": "Magnetic Particle Testing of Castings: Choosing Wet Fluorescent or Dry Powder",
  "summary": "Use dry powder with a yoke or prods on rough, as-cast or warm surfaces, and where the target is hot tears, cold shuts or cavities found before welding. Use wet fluorescent on blasted, ground or machined surfaces where fine cracks matter. Many castings need both: dry in the cleaning room, wet fluorescent on finished critical areas after heat treatment.",
  "offer": "inspection",
  "handoff": "Outside help makes sense when a purchase order calls for magnetic particle testing that the foundry has no approved procedure or qualified examiner for, or when large castings must be examined in the yard or machine shop.",
  "sections": [
    {
      "heading": "Pick the technique from the surface and the stage",
      "html": "\u003cp>This guide is for the foundry quality engineer who has to write a casting technique sheet, or defend one to a customer. The choice between dry and wet is usually argued as a question of sensitivity. On a casting it is first a question of surface.\u003c/p>\u003cp>Magnetic particle testing, or MT, works by magnetising a ferromagnetic part and applying fine iron-based particles. A crack that cuts across the field forces some of the field out of the metal. The particles gather at that leakage field and draw the crack. Fine particles in liquid respond to weak leakage fields. They also settle into every pit and sand print on an as-cast skin, so the background hides the crack they were meant to show.\u003c/p>\u003ctable>\u003ccaption>Starting choice by casting condition\u003c/caption>\u003cthead>\u003ctr>\u003cth>Casting condition\u003c/th>\u003cth>First choice\u003c/th>\u003cth>Why\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>As-cast skin after shake-out and rough blast\u003c/td>\u003ctd>Dry powder, contrasting colour\u003c/td>\u003ctd>Larger particles bridge the texture and roll off when air is applied\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shot-blasted skin, medium roughness\u003c/td>\u003ctd>Dry, or wet fluorescent after a trial area\u003c/td>\u003ctd>Trial shows whether background is tolerable\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Riser pads and gate stubs after burning and grinding\u003c/td>\u003ctd>Dry for the in-process check\u003c/td>\u003ctd>Metal may still be warm and the grind is coarse\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Machined flange faces, seats and bores\u003c/td>\u003ctd>Wet fluorescent\u003c/td>\u003ctd>Clean background, fine cracks matter, field can be controlled\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fillets and section changes after final heat treatment\u003c/td>\u003ctd>Wet fluorescent where the surface allows\u003c/td>\u003ctd>Quench cracks can be tight and branched\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld repair excavations\u003c/td>\u003ctd>Dry, with visible-light viewing\u003c/td>\u003ctd>Cavity is rough, awkward to darken and needs quick turnaround\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Treat the table as a starting point for a technique trial. The customer specification can take the decision away. If it names fluorescent particles, a dry result is not a substitute, however good the picture looks.\u003c/p>"
    },
    {
      "heading": "What each technique is really looking for in a casting",
      "html": "\u003cp>Castings fail in ways that forgings and welds do not. The defect tells you where to look and how hard the search will be.\u003c/p>\u003ctable>\u003ccaption>Casting discontinuities and how the two techniques respond\u003c/caption>\u003cthead>\u003ctr>\u003cth>Discontinuity\u003c/th>\u003cth>Where it sits\u003c/th>\u003cth>Dry powder\u003c/th>\u003cth>Wet fluorescent\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Hot tear\u003c/td>\u003ctd>Junctions, fillets and places where the mould restrained contraction\u003c/td>\u003ctd>Strong, ragged indication when open\u003c/td>\u003ctd>Strong, but may bleed out over a wide area\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shrinkage reaching the surface\u003c/td>\u003ctd>Under risers and at heavy isolated sections\u003c/td>\u003ctd>Shows as a patch or feathery cluster\u003c/td>\u003ctd>Shows more detail and more background\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cold shut\u003c/td>\u003ctd>Thin sections and points where metal streams met\u003c/td>\u003ctd>Good if open to the surface\u003c/td>\u003ctd>Better where the fold is tight\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Quench crack\u003c/td>\u003ctd>Holes, sharp corners, thin-to-thick changes\u003c/td>\u003ctd>Can be missed when tight\u003c/td>\u003ctd>Preferred\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Grinding crack\u003c/td>\u003ctd>Hard surfaces after heavy grinding\u003c/td>\u003ctd>Often missed\u003c/td>\u003ctd>Preferred, on a smooth surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sand or slag inclusion at the skin\u003c/td>\u003ctd>Cope surfaces and near ingates\u003c/td>\u003ctd>Diffuse, rounded build-up\u003c/td>\u003ctd>Many small indications that need sorting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chaplet or chill not fused\u003c/td>\u003ctd>Core support points and chill locations\u003c/td>\u003ctd>Circular outline\u003c/td>\u003ctd>Clear outline, easily confused with an edge effect\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The Steel Founders' Society of America makes a useful point about proportion. Its paper on examination methods says MT is very good at tight cracks that the eye misses, and also picks up shallow inclusions and porosity that usually have little effect on performance. A more sensitive technique raises both counts. A foundry that moves a rough valve body from dry to fluorescent without changing the acceptance level should expect more grinding, not only more cracks.\u003c/p>\u003cp>\u003cstrong>Do not count on depth.\u003c/strong> Dry powder with half-wave direct current can respond to some discontinuities just below the skin. That response depends on size, shape and depth, and it fades fast. Neither technique replaces a volumetric method for internal shrinkage.\u003c/p>"
    },
    {
      "heading": "Set up dry powder so that it shows hot tears",
      "html": "\u003cp>Dry work on castings is simple to do and simple to do badly. Most weak results come from powder being thrown at the part.\u003c/p>\u003col>\u003cli>Remove loose sand, scale and blast dust. Dry powder needs a dry surface. Oil or condensation turns it to paste.\u003c/li>\u003cli>Choose a powder colour that contrasts with the metal. Grey on dark scale is a common reason for a missed tear. Red, yellow or black may each be right on different alloys and finishes.\u003c/li>\u003cli>Magnetise first and keep the current on. Dust the powder on lightly while the field is active, so that particles are still moving when they meet the leakage field.\u003c/li>\u003cli>Lift off the excess with a gentle air stream, still with the field on. The stream should clear the background without stripping the indication.\u003c/li>\u003cli>Look while powder is moving. Weak indications form and disappear as the air passes.\u003c/li>\u003cli>Turn the field roughly ninety degrees and repeat. A crack lying along the first field direction may give nothing at all.\u003c/li>\u003c/ol>\u003cp>A yoke is the safer tool on hardenable alloys because it passes no current through the casting. Prods push current directly into the metal and can reach awkward shapes, but poor contact can leave arc burns. On a higher-carbon or low-alloy steel an arc burn is a small hard spot that may crack. If the drawing or procedure bars prods on finished surfaces, that is the reason. Where a burn does occur, record it, remove it and re-examine the place.\u003c/p>\u003cp>Half-wave direct current gives powder extra mobility and helps with open tears that extend downward. Alternating current keeps the field near the surface and leaves less residual magnetism. Name the current type on the technique sheet, since the two can give different pictures of the same area.\u003c/p>"
    },
    {
      "heading": "Set up wet fluorescent so that background does not win",
      "html": "\u003cp>Wet fluorescent work moves the difficulty from powder handling to bath, light and rinse control. On a casting the background is the main opponent.\u003c/p>\u003cp>\u003cstrong>Bath strength.\u003c/strong> Particle concentration is checked by letting a sample settle in a graduated tube. A strong bath floods a blasted surface with glow. A weak one starves fine cracks. The settling sample also shows contamination, which matters in a foundry because sand fines and blast dust wash off the part and into a recirculating tank. Set your own limits from the particle maker's data and the governing practice, and log each reading.\u003c/p>\u003cp>\u003cstrong>Lighting.\u003c/strong> The examiner needs enough ultraviolet radiation (UV-A) at the surface and very little white light. A curtained booth handles small castings. A turbine casing on the shop floor needs a tent, or night work, or a different technique. Measure both values where the examiner is looking, including inside the deepest pocket. A reading taken in the open at the front of the casting says nothing about the bore. ASTM E709 is the usual source for the required light levels and eye adaptation time; use the edition named in the order.\u003c/p>\u003cp>\u003cstrong>Sequence.\u003c/strong> In the continuous method the bath is applied, flow stops, and the magnetising shots follow at once. If the hose is still running after the current stops, it can wash away a fine indication. Drainage matters too. On a casting with ribs and pockets, plan the tilt so the bath does not pool in the fillet that needs the closest look.\u003c/p>\u003cp>\u003cstrong>Trial area.\u003c/strong> Before the technique is fixed, run a patch with the roughest approved finish. If the examiner cannot separate a known fine indication from the glow around it, improve the surface or go back to dry.\u003c/p>"
    },
    {
      "heading": "Work out coverage before quoting the time",
      "html": "\u003cp>Large castings are often under-examined because nobody counted yoke positions. A short calculation prevents it.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> The figures are illustrative. A flange pad measures 1,200 mm by 400 mm. The yoke legs are 150 mm apart, and the approved procedure accepts a strip 75 mm wide between them.\u003c/p>\u003cul>\u003cli>First direction: 1,200 / 150 = 8 positions along, and 400 / 75 = 5.3, so 6 rows. That gives 48 positions.\u003c/li>\u003cli>Second direction, turned ninety degrees: 400 / 150 = 2.7, so 3 positions, and 1,200 / 75 = 16 rows. That also gives 48 positions.\u003c/li>\u003cli>Total for the pad: 96 positions, before overlap at the edges and repeats.\u003c/li>\u003c/ul>\u003cp>If the shop card shows ten minutes for this pad, the sheet and the work do not match. The answer may be a wider approved strip shown by a field check, a coil or cable wrap, or multidirectional equipment. The answer is not fewer positions with the same signature.\u003c/p>\u003cp>Field strength needs a check at the place being examined, not at the easiest place to put a gauge. Castings change section constantly. Field takes the easy route through heavy metal and can leave a thin web or an outside corner weakly magnetised. Use an artificial-flaw indicator or a tangential field meter at the fillet, the web and the pad, as the procedure allows, and mark those points on the sketch.\u003c/p>"
    },
    {
      "heading": "Sort indications before calling them defects",
      "html": "\u003cp>Castings give false patterns. Sharp corners, section changes, a weld repair with different magnetic properties, and metal writing from contact with another part can all hold particles. Demagnetise, clean and repeat when a pattern looks wrong. A real crack returns in the same place with the same shape.\u003c/p>\u003cp>ASTM A903/A903M is the common surface acceptance document for steel castings. It sets an indication as linear when its length is at least three times its width, and nonlinear when it is less. Only indications with a major dimension over 1/16 in. (1.6 mm) count as relevant. The order must state the acceptance level, and a drawing is needed where levels differ by location.\u003c/p>\u003ctable>\u003ccaption>Example: applying the relevance and shape rules\u003c/caption>\u003cthead>\u003ctr>\u003cth>Indication size\u003c/th>\u003cth>Length to width\u003c/th>\u003cth>Relevant size?\u003c/th>\u003cth>Shape\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1.4 mm x 0.3 mm\u003c/td>\u003ctd>4.7\u003c/td>\u003ctd>No, 1.6 mm or less\u003c/td>\u003ctd>Not classified further, though a crack still needs thought\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5 mm x 2 mm\u003c/td>\u003ctd>2.5\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>Nonlinear\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6 mm x 2 mm\u003c/td>\u003ctd>3.0\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>Linear\u003c/td>\u003c/tr>\u003ctr>\u003ctd>12 mm x 0.5 mm\u003c/td>\u003ctd>24\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>Linear\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Size the indication in the particles, not the opening seen after wiping. Bleed-out makes wet indications wider than the crack, which can push a marginal shape below the 3:1 ratio. When a short, broad indication looks like a tight crack that has bled, wipe it, reapply lightly and watch it form.\u003c/p>\u003cp>ASTM E125 is a different tool. It is a set of reference photographs for dry powder indications on ferrous castings, graded by type and severity. If an order quotes E125, a wet fluorescent examination does not give a like-for-like comparison. Raise that with the buyer before the casting is examined. More on how documents fit together is on the \u003ca href=\"/standards\">standards page\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Place MT at the right points in the casting route",
      "html": "\u003cp>One examination at the end is the costliest place to find a tear. The casting has been heat treated and may be machined. A repair now means welding, another heat treatment and lost size.\u003c/p>\u003ctable>\u003ccaption>Where to examine and what the result can change\u003c/caption>\u003cthead>\u003ctr>\u003cth>Stage\u003c/th>\u003cth>Technique that usually fits\u003c/th>\u003cth>Decision it supports\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>After shake-out, blast and riser removal\u003c/td>\u003ctd>Dry on known tear sites\u003c/td>\u003ctd>Scrap, repair or change the gating\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After excavation for repair\u003c/td>\u003ctd>Dry in the cavity\u003c/td>\u003ctd>Confirm the crack is fully removed before welding\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After repair welding and any heat treatment\u003c/td>\u003ctd>Dry or fluorescent, set by finish\u003c/td>\u003ctd>Accept the repair\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After final heat treatment\u003c/td>\u003ctd>Fluorescent on critical areas\u003c/td>\u003ctd>Find quench and delayed cracks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After finish machining\u003c/td>\u003ctd>Fluorescent\u003c/td>\u003ctd>Accept seats, bores and faces\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Machining can open shrinkage that was hidden below the skin, so a clean rough casting does not clear the finished face. The opposite waste happens as well. Strict limits on small inclusions in a surface that will be cut away produce grinding with no benefit. Mark machining stock on the MT sketch so examiners know which skin survives.\u003c/p>\u003cp>For repeat castings, plot the indications by position. Five tears at the same rib junction in one batch are a feeding or restraint problem. Send that map to the methods engineer with the pouring data. The \u003ca href=\"/guides/nonconformance-disposition-production-examination-evidence\">nonconformance disposition guide\u003c/a> covers the evidence to keep when a part is repaired or accepted by concession.\u003c/p>"
    },
    {
      "heading": "Write a record that survives a customer audit",
      "html": "\u003cp>A line reading \"MT 100%, OK\" proves very little on a complex casting. The record should let another examiner repeat the work.\u003c/p>\u003cul>\u003cli>Casting serial, heat number, pattern revision, alloy and heat-treatment state at the time of test.\u003c/li>\u003cli>Surface condition of each area, including any that was ground to allow the test.\u003c/li>\u003cli>Technique: dry or wet, visible or fluorescent, particle product and batch, bath reading for the shift.\u003c/li>\u003cli>Equipment, current type, field direction, yoke spacing or coil details, and where field was checked.\u003c/li>\u003cli>Light readings at the surface, including the worst pocket.\u003c/li>\u003cli>Areas not examined, with the reason. Deep cores and trapped corners belong here.\u003c/li>\u003cli>Each relevant indication with position, length, shape, photograph and disposition.\u003c/li>\u003cli>Demagnetising step and residual field where the order limits it.\u003c/li>\u003cli>Procedure revision, acceptance document and level, examiner name and certification level.\u003c/li>\u003c/ul>\u003cp>MT has one absolute limit. It works only on ferromagnetic metal. Austenitic stainless and nickel alloy castings need liquid penetrant instead. Duplex grades are partly magnetic and give uneven results, so penetrant is normally the safer plan for them as well. Grey and ductile iron can be examined with MT, but graphite and rough skin raise the background, and a trial casting is worth the time.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is fluorescent magnetic particle testing always more sensitive than dry powder?",
      "a": "On smooth, clean surfaces it finds finer surface cracks. On a rough as-cast skin the background glow can hide them, and dry powder may give the clearer result. Compare both on a real casting with the roughest finish you will accept."
    },
    {
      "q": "Can dry powder be used on a warm casting?",
      "a": "Usually yes, within the temperature limit given by the powder maker and the procedure. Water or oil baths have much lower limits, which is one reason dry powder suits checks made soon after burning or welding."
    },
    {
      "q": "Do castings need two field directions?",
      "a": "Yes, unless the specification says otherwise. A crack parallel to the field may give no indication. Two passes at about ninety degrees cover the directions that a single pass would miss."
    },
    {
      "q": "Which document sets acceptance for magnetic particle testing of steel castings?",
      "a": "The purchase order decides. ASTM A903/A903M is widely used and gives levels for magnetic particle and penetrant results. ASTM E125 gives reference photographs for dry powder on ferrous castings. MSS SP-53 is used for valve and flange components."
    },
    {
      "q": "Will magnetic particle testing find shrinkage inside a casting?",
      "a": "Not reliably. It finds shrinkage that reaches the surface and sometimes a large cavity just below it. Internal soundness needs ultrasonic testing or radiography, chosen for the section thickness and grain structure."
    },
    {
      "q": "Should castings be demagnetised after the test?",
      "a": "Do it when the residual field would disturb machining, welding, bearings or instruments, or when the order requires it. Heat treatment above the Curie temperature removes the magnetism, so a casting going back to the furnace may not need a separate step."
    }
  ],
  "related": [
    "/practices/phased-array-ut-on-thick-wall-monobloc-forgings",
    "/guides/nonconformance-disposition-production-examination-evidence",
    "/practices/first-article-inspection-fai-with-ndt-integration",
    "/processes"
  ],
  "references": [
    {
      "label": "ASTM A903/A903M, surface acceptance standards for steel castings",
      "url": "https://store.astm.org/a0903_a0903m-99r24.html"
    },
    {
      "label": "Steel Founders' Society of America: Utilizing NDE Methods for Steel Casting Performance",
      "url": "https://www.sfsa.org/sc3/downloads/Utilizing%20NDE%20Methods%20for%20Steel%20Casting%20Performance.pdf"
    },
    {
      "label": "Steel Founders' Society of America: non-destructive testing for casting designers",
      "url": "https://www.sfsa.org/subject-areas/education/information-for-casting-designers/non-destructive-testing/"
    },
    {
      "label": "ASTM E125, reference photographs for magnetic particle indications on ferrous castings",
      "url": "https://webstore.ansi.org/standards/astm/astme125632018"
    },
    {
      "label": "ASTM E709, Standard Guide for Magnetic Particle Testing",
      "url": "https://standards.iteh.ai/catalog/standards/astm/0baa23fc-bb71-45d2-80f3-e84a5b4e3fe0/astm-e709-21"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://manufacturing-ndt-quality.vercel.app/practices/magnetic-particle-on-castings-fluorescent-vs-dry" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://manufacturing-ndt-quality.vercel.app/practices/magnetic-particle-on-castings-fluorescent-vs-dry", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
