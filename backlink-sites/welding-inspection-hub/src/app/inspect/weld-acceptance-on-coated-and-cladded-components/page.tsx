// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "welding-inspection-hub",
  "path": "/inspect/weld-acceptance-on-coated-and-cladded-components",
  "title": "Weld Acceptance on Coated, Clad and Overlaid Components",
  "description": "Inspect welds under paint, metallic coating, cladding or overlay: what to remove, which test works, thickness and chemistry checks, and acceptance pitfalls.",
  "h1": "Weld acceptance on coated, clad and overlaid components",
  "summary": "First find out what the layer is. Paint hides a weld and is usually removed or allowed for. Zinc contaminates a weld and must be kept out of it. Cladding and weld overlay are part of the component, so their bond, thickness, chemistry and surface cracks need their own acceptance limits. One set of weld limits rarely covers all three.",
  "offer": "inspection",
  "handoff": "Call in a qualified ultrasonic or surface examiner when the layer cannot be removed, when disbonding must be mapped, or when the required overlay thickness has to be proven after machining.",
  "sections": [
    {
      "heading": "Identify the layer before you pick a test",
      "html": "\u003cp>\"Coated\" can mean a 0.1 mm film of zinc, 0.3 mm of paint, 1 mm of thermal spray or 6 mm of welded nickel alloy. An inspector who treats them the same will reject sound work and pass bad work. This page is for the inspector asked to accept a weld that has one of these layers on it, beside it or under it.\u003c/p>\u003ctable>\u003ccaption>Four layers and what they mean for the weld\u003c/caption>\u003cthead>\u003ctr>\u003cth>Layer\u003c/th>\u003cth>Role\u003c/th>\u003cth>Effect on inspection\u003c/th>\u003cth>Usual approach\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Paint or epoxy\u003c/td>\u003ctd>Barrier\u003c/td>\u003ctd>Hides surface-breaking flaws\u003c/td>\u003ctd>Inspect before painting; strip locally later\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Zinc from galvanizing\u003c/td>\u003ctd>Barrier and sacrificial\u003c/td>\u003ctd>Can cause porosity and cracking if welded over\u003c/td>\u003ctd>Remove before welding, restore after\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Roll-bonded or explosion-bonded cladding\u003c/td>\u003ctd>Corrosion-resistant face, sometimes strength\u003c/td>\u003ctd>Bond line reflects sound\u003c/td>\u003ctd>Test bond and use a layered weld procedure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld overlay\u003c/td>\u003ctd>Corrosion or wear face\u003c/td>\u003ctd>Coarse grain, rough face, diluted chemistry\u003c/td>\u003ctd>Test surface, bond, thickness and chemistry\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ask three questions for each one. Is the layer counted in the design thickness? Does the service fluid touch it? May it be removed and restored? The answers decide what is an acceptable flaw.\u003c/p>"
    },
    {
      "heading": "Best timing: test the weld before the layer goes on",
      "html": "\u003cp>The easiest coated weld to inspect is one that has no coating yet. Put a hold point in the plan after welding and any heat treatment, and before blasting or painting. Shot blasting can smear metal over a fine crack. If blasting has already happened, a penetrant test needs a light etch or careful grinding to reopen the surface, where the material and procedure allow that.\u003c/p>\u003cp>Fabricators often paint to within 50 to 100 mm of a joint and leave the strip bare. Make sure that the strip is wide enough for the ultrasonic probe path, not only for the welder's torch. A 60-degree probe on 20 mm plate needs about 70 mm for a full skip, plus the length of the probe itself.\u003c/p>"
    },
    {
      "heading": "Paint in place: what can be done through it",
      "html": "\u003cp>Sometimes the coating cannot come off, perhaps on a tank in service. Each method then has a price.\u003c/p>\u003cp>\u003cstrong>Visual\u003c/strong> examination through paint can show rust bleed, a straight crack in the film or poor profile. It cannot accept the metal beneath.\u003c/p>\u003cp>\u003cstrong>Penetrant\u003c/strong> testing does not work through paint. Removal must expose metal without closing the flaw.\u003c/p>\u003cp>\u003cstrong>Magnetic particle\u003c/strong> testing may work through a thin, even, tightly bonded, non-magnetic layer if the procedure allows it and has been proven at that thickness. Sensitivity drops as the layer gets thicker. Confirm it on a test piece with the same coating and a known crack.\u003c/p>\u003cp>\u003cstrong>Eddy current and alternating current field measurement\u003c/strong> can find surface cracks through some non-conducting layers. They need trained examiners and reference flaws. TWI has published material on using the field measurement method on storage tank welds.\u003c/p>\u003cp>\u003cstrong>Ultrasonic\u003c/strong> flaw detection needs even coupling. Loose or uneven paint gives lost signal that looks like a clean weld.\u003c/p>\u003cp>Thickness readings suffer from a quieter error. Sound travels more slowly in paint than in steel, but the gauge assumes steel.\u003c/p>\u003ctable>\u003ccaption>Example: paint error on an ordinary single-echo thickness reading (illustrative speeds)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>True paint thickness\u003c/td>\u003ctd>Measured separately\u003c/td>\u003ctd>0.30 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sound speed in paint and steel\u003c/td>\u003ctd>Assumed\u003c/td>\u003ctd>2,400 and 5,900 m/s\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Paint as the gauge reads it\u003c/td>\u003ctd>0.30 x 5,900 / 2,400\u003c/td>\u003ctd>0.74 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>True steel\u003c/td>\u003ctd>Given\u003c/td>\u003ctd>9.60 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Displayed value\u003c/td>\u003ctd>9.60 + 0.74\u003c/td>\u003ctd>10.34 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The reading is high by 0.74 mm, on the unsafe side. Subtracting the paint's own 0.30 mm still leaves 0.44 mm of error. Echo-to-echo mode avoids much of this if the gauge can lock on two back-wall echoes. Bare metal at the point is the simplest answer when permitted.\u003c/p>"
    },
    {
      "heading": "Zinc and other metallic coatings",
      "html": "\u003cp>Galvanized steel must be cleaned back before welding. Zinc boils far below the melting point of steel, so vapour passes through the pool and leaves holes. It can also penetrate grain boundaries and crack some restrained joints. The fumes are a health hazard and need ventilation and respiratory protection.\u003c/p>\u003cp>At fit-up, check that zinc has been removed from both faces, the root area and the back side, over the width stated in the procedure. After welding, look at the toes for cracks as well as at the cap for pores. A \u003ca href=\"/ndt-methods\">magnetic particle test\u003c/a> on cleaned carbon steel suits this. Then record coating repair separately. A cold-spray silver finish can hide a poor weld as well as a good one.\u003c/p>"
    },
    {
      "heading": "Clad plate: two materials, one joint",
      "html": "\u003cp>Clad plate has a structural backing, often carbon or low-alloy steel, and a thin corrosion-resistant face. The butt weld is normally built in stages: steel filler for the backing, a buffer layer, then corrosion-resistant filler on the clad side. Steel filler that melts into the cladding picks up its chromium and nickel and may form a hard, crack-prone band. For that reason the clad face is often stripped back beside the groove before welding.\u003c/p>\u003cp>Inspect in the same order.\u003c/p>\u003col>\u003cli>Plate certificate for both materials, and for the bond test.\u003c/li>\u003cli>Strip-back width and proof that no cladding remains in the steel weld path. A copper sulphate check is a common shop method on steel, used under a written instruction and cleaned off after.\u003c/li>\u003cli>Volumetric examination of the backing weld before the clad layers cover it, if the plan allows.\u003c/li>\u003cli>Penetrant test of the finished clad side.\u003c/li>\u003cli>Chemistry check of the last layer.\u003c/li>\u003c/ol>\u003cp>Misalignment has a sharper effect here than on plain plate. If the clad face is 3 mm thick and the plates are offset by 1.5 mm, half the clad thickness is out of line. Measure the offset on the clad side, not only on the outside.\u003c/p>"
    },
    {
      "heading": "Overlay thickness: do the subtraction",
      "html": "\u003cp>Buying \"6 mm of overlay\" is not the same as having 6 mm of useful alloy. The rough cap must be machined, and the first layer contains melted base steel.\u003c/p>\u003ctable>\u003ccaption>Example: useful overlay after machining (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>mm\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Deposited height above the original surface\u003c/td>\u003ctd>6.2\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Removed to clean up the face\u003c/td>\u003ctd>1.1\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lower zone with chemistry outside the limit\u003c/td>\u003ctd>0.8\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Useful thickness remaining\u003c/td>\u003ctd>6.2 - 1.1 - 0.8 = 4.3\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Required useful thickness\u003c/td>\u003ctd>3.0\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Margin\u003c/td>\u003ctd>1.3\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The original surface must be known. Record a datum before overlay, or machine a step in a test piece. A magnetic coating gauge may help measure non-magnetic overlay on steel, within its range and with matching reference pieces. It is unreliable if the overlay itself is slightly magnetic, as some stainless overlays are.\u003c/p>"
    },
    {
      "heading": "Dilution and chemistry",
      "html": "\u003cp>Iron from the base steel weakens the corrosion resistance of a nickel alloy overlay. The first layer picks up the most, and the second much less. The sums show why. Take 12 percent dilution per layer, a filler with 0.4 percent iron and a base with 98 percent iron.\u003c/p>\u003cp>Layer one holds 0.12 x 98 + 0.88 x 0.4 = 12.1 percent iron. Layer two melts into layer one, so it holds 0.12 x 12.1 + 0.88 x 0.4 = 1.8 percent. These are ideal averages. A real bead overlap varies, so a specification sets the limit and says at what depth it applies.\u003c/p>\u003cp>Portable X-ray fluorescence reads a shallow layer. Measure at the finished surface, after machining, on clean metal. A pass before machining is not proof, because cutting deeper moves the surface toward the diluted zone. The instrument does not measure carbon in the usual way, so low-carbon grades need another method if carbon has to be verified.\u003c/p>"
    },
    {
      "heading": "Bond and buried flaws",
      "html": "\u003cp>For bond quality, a straight-beam probe looks for reflection from the bond line. A sound bond returns little; a separated area reflects strongly and the back-wall signal drops. ISO 17405 describes manual ultrasonic testing of claddings on steel applied by welding, rolling or explosion. It sets neither acceptance criteria nor the extent of testing, so the order must state both. ASTM A578 covers straight-beam examination of rolled steel plate and includes acceptance levels. Its older editions named clad plate in the title, but the 2017 edition does not. Confirm with the purchaser how it applies to a clad plate before quoting a level.\u003c/p>\u003cp>Overlay grain is coarse, so noise rises. Probes with two elements angled together can improve results near the surface. The reference block should carry the same overlay process and thickness, with flat-bottom holes at the bond. For \u003ca href=\"/ndt-methods\">angle-beam ultrasonic testing\u003c/a> of a weld through cladding, show that the sound really reaches the root. A beam can bend or scatter at the interface, so the plotted position may be wrong. A published US laboratory study of dissimilar metal overlay specimens shows how much effort goes into proving such techniques.\u003c/p>"
    },
    {
      "heading": "Accept, repair or refer",
      "html": "\u003ctable>\u003ccaption>What to do with common findings\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Immediate step\u003c/th>\u003cth>Referral\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Crack that stops within overlay\u003c/td>\u003ctd>Mark; do not grind through blindly\u003c/td>\u003ctd>Welding engineer; find out whether base metal is involved\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack that reaches backing steel\u003c/td>\u003ctd>Hold; size with a suitable method\u003c/td>\u003ctd>Owner's engineer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Small rounded pore on clad face\u003c/td>\u003ctd>Compare with the clad limit, not the general weld limit\u003c/td>\u003ctd>Corrosion engineer if no limit exists\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Disbond area\u003c/td>\u003ctd>Map edges on a grid\u003c/td>\u003ctd>Purchaser, against plate or overlay specification\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Overlay too thin after machining\u003c/td>\u003ctd>Grid thickness and chemistry\u003c/td>\u003ctd>Designer; decide on another layer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Paint removed for testing\u003c/td>\u003ctd>Tag as open\u003c/td>\u003ctd>Coating inspector for restoration\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A pore that a structural weld table would allow may be unacceptable where a corrosive fluid can sit in it. The reverse also happens. Fine cracks across a hard-facing layer are normal for some wear alloys and may be allowed by the specification, while the same \u003ca href=\"/defects\">cracks\u003c/a> in a corrosion-resistant overlay are not.\u003c/p>\u003cp>Repairs on overlay over low-alloy steel can create a hard zone in the backing. Ask whether the repair cavity reached the steel, what thickness remains, and whether preheat or heat treatment applies. After refilling, repeat surface, thickness and chemistry checks in that area.\u003c/p>"
    },
    {
      "heading": "Record the layers as well as the weld",
      "html": "\u003cul>\u003cli>Material and thickness of backing and layer, with certificates.\u003c/li>\u003cli>Datum used for overlay thickness.\u003c/li>\u003cli>Stage of each test: before coating, after machining, after heat treatment.\u003c/li>\u003cli>Coating condition and thickness if a test was done through it, with the proof piece.\u003c/li>\u003cli>Reference block details.\u003c/li>\u003cli>Chemistry locations, instrument and depth relative to the original surface.\u003c/li>\u003cli>Map of disbonded or thin areas.\u003c/li>\u003cli>Coating repair and holiday test results, where needed.\u003c/li>\u003c/ul>\u003cp>Write \"examined through coating\" on the report in plain words. A reader ten years from now may otherwise assume bare metal and compare results that are not alike.\u003c/p>"
    },
    {
      "heading": "What these checks cannot promise",
      "html": "\u003cp>A good bond scan does not prove corrosion resistance. Correct surface chemistry does not prove freedom from cracks beneath. A clean result through paint covers only the flaw size shown on the trial piece. When removal is refused, the report should state the limitation and its reason, so the owner can decide whether the remaining uncertainty is acceptable.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can I accept a painted weld by visual inspection?",
      "a": "You can report the condition of the painted surface. You cannot confirm that fine cracks, undercut or pores are absent below it. If acceptance of the metal is required, remove the paint or use a method proven through that coating."
    },
    {
      "q": "Is overlay part of the pressure-bearing thickness?",
      "a": "That is a design decision under the applicable code. Some designs count bonded cladding under stated conditions; others treat it purely as corrosion protection. Check the drawing or ask the designer before using a combined thickness."
    },
    {
      "q": "Do I need to remove galvanizing after welding to inspect?",
      "a": "The weld zone should already be free of zinc if it was cleaned correctly. Inspect before the zinc repair is applied. If repair paint is already there, remove it locally."
    },
    {
      "q": "Why does stainless overlay attract a magnet?",
      "a": "Many stainless weld fillers leave a small amount of ferrite to resist hot cracking, and ferrite is magnetic. A weak pull is not proof of wrong material. Use chemistry and, if specified, a ferrite check."
    },
    {
      "q": "How many overlay layers are enough?",
      "a": "Enough to meet useful thickness and chemistry at the finished surface. Two layers are common for low iron limits, but a low-dilution process may do it in one. The procedure test should decide."
    },
    {
      "q": "Should the test be repeated after heat treatment?",
      "a": "Often yes, if the specification requires it or if the materials can crack during heating. Record which result is the final one, because an earlier clean report does not cover later thermal cycles."
    }
  ],
  "related": [
    "/ndt-methods",
    "/defects",
    "/inspect/macro-etch-test-on-welds-what-it-actually-shows"
  ],
  "references": [
    {
      "label": "ISO 17405:2022 standard page, ultrasonic testing of claddings",
      "url": "https://www.iso.org/standard/83006.html"
    },
    {
      "label": "ASTM A578/A578M-17, straight-beam ultrasonic examination of rolled steel plates",
      "url": "https://store.astm.org/a0578_a0578m-17.html"
    },
    {
      "label": "Pacific Northwest National Laboratory, ultrasonic evaluation of two dissimilar metal weld overlay specimens",
      "url": "https://www.pnnl.gov/publications/ultrasonic-evaluation-two-dissimilar-metal-weld-overlay-specimens"
    },
    {
      "label": "TWI, ACFM for storage tank weld inspection",
      "url": "https://twi-global.com/media-and-events/insights/acfm-storage-tank-weld-inspection"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://welding-inspection-hub.vercel.app/inspect/weld-acceptance-on-coated-and-cladded-components" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://welding-inspection-hub.vercel.app/inspect/weld-acceptance-on-coated-and-cladded-components", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
