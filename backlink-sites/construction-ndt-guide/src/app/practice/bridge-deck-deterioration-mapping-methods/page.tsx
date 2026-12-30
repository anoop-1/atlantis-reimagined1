// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "construction-ndt-guide",
  "path": "/practice/bridge-deck-deterioration-mapping-methods",
  "title": "Bridge Deck Deterioration Mapping: Which Test Finds What",
  "description": "How to map delamination, corrosion activity and poor concrete on a bridge deck, set the grid, overlay the maps and turn them into repair areas.",
  "h1": "Mapping bridge deck deterioration: methods, grids and repair areas",
  "summary": "No single test maps every kind of bridge deck damage. Sounding, impact-echo and infrared find delamination. Half-cell potential shows where corrosion is likely. Radar shows zones where moisture, chloride or cover makes corrosion more probable. Survey on one shared grid, overlay the layers, core the places where they disagree, and only then draw the repair boundary.",
  "offer": "reporting",
  "handoff": "Bring in support when several contractors deliver maps on different grids, or when the owner needs survey layers, cores and repair quantities held in one report that can be compared with the next survey.",
  "sections": [
    {
      "heading": "Match each layer of damage to a test that responds to it",
      "html": "\u003cp>A bridge engineer planning a deck survey is usually trying to decide between patching, an overlay and replacement. That choice depends on three separate conditions. The steel may be corroding. The concrete above it may have split away from the slab along the plane of the bars, which is delamination. The concrete itself may be weak or cracked. A deck can have one without the others.\u003c/p>\u003ctable>\u003ccaption>What each deck survey responds to\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Responds to\u003c/th>\u003cth>Does not show\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Chain drag and hammer sounding\u003c/td>\u003ctd>Shallow separations that ring hollow\u003c/td>\u003ctd>Early or deep delamination; anything under a thick asphalt overlay\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Impact-echo\u003c/td>\u003ctd>Depth of a separation or of the slab bottom\u003c/td>\u003ctd>Corrosion that has not yet cracked the concrete\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Infrared thermography\u003c/td>\u003ctd>Shallow delamination that heats or cools faster than sound deck\u003c/td>\u003ctd>Depth of the defect; anything on a dull, windy or wet day\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Half-cell potential\u003c/td>\u003ctd>Probability that steel is corroding at the time of test\u003c/td>\u003ctd>Rate of corrosion or steel lost\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Electrical resistivity\u003c/td>\u003ctd>How easily corrosion current can flow in the concrete\u003c/td>\u003ctd>Whether corrosion has started\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ground penetrating radar\u003c/td>\u003ctd>Signal loss at the top bars, cover depth, slab layout\u003c/td>\u003ctd>Delamination as such, unless it is open or water-filled\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ultrasonic surface waves\u003c/td>\u003ctd>Stiffness of the near-surface concrete\u003c/td>\u003ctd>Bar condition\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The Strategic Highway Research Program compared these techniques in project R06A. Its report, \u003cem>Nondestructive Testing to Identify Concrete Bridge Deck Deterioration\u003c/em>, is the reference to read before writing a survey scope.\u003c/p>"
    },
    {
      "heading": "How a deck gets from salt to spall",
      "html": "\u003cp>Chlorides from de-icing salt or sea spray work down through the cover and arrive first at cracks, joints and low-cover areas. Once enough reaches the top mat, the protective film on the steel breaks down. Rust takes up more room than the steel it replaces, so the concrete splits. The split often links bar to bar as a flat sheet. Traffic then breaks the sheet out as a spall.\u003c/p>\u003cp>This sequence explains why the maps do not match each other. Radar and half-cell can flag an area before there is any separation. Sounding only reacts once the split exists. A repair boundary drawn from sounding alone leaves salty, actively corroding concrete beside the new patch, and that edge often becomes the next failure.\u003c/p>\u003cul>\u003cli>Look first along expansion joints, drains, kerb lines, construction joints and wheel paths.\u003c/li>\u003cli>On continuous spans, look at the negative-moment zone over piers, where the top surface is in tension and cracks run across the deck.\u003c/li>\u003cli>On decks with stay-in-place metal forms, the soffit is hidden, so topside data carries the whole decision.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Set one grid before anybody unloads equipment",
      "html": "\u003cp>The most common reason a set of deck maps cannot be used is that each crew chose its own origin. Paint one grid, tie it to a joint and a kerb, and make every method report to it.\u003c/p>\u003ctable>\u003ccaption>Example: test effort on a deck 30 m long with a 9 m surveyed width (270 m², illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Spacing\u003c/th>\u003cth>Count\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Half-cell potential\u003c/td>\u003ctd>1.2 m along × 1.125 m across\u003c/td>\u003ctd>26 × 9 = 234 points\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Impact-echo\u003c/td>\u003ctd>0.6 m × 0.6 m\u003c/td>\u003ctd>51 × 16 = 816 points\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Radar, lines along the deck\u003c/td>\u003ctd>0.6 m between lines\u003c/td>\u003ctd>16 lines × 30 m = 480 m of scan\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chain drag\u003c/td>\u003ctd>Continuous\u003c/td>\u003ctd>270 m² swept, boundaries marked\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Halving the impact-echo spacing to 0.3 m would take the count to 101 × 31, or 3,131 points. Close spacing is best kept for the areas the first pass flags. A delaminated patch smaller than the grid can sit between points and never be tested, so write the smallest patch the survey is meant to find into the scope.\u003c/p>\u003cp>Radar lines should cross the top bars at close to a right angle. On many decks the top steel is transverse, so lines run with traffic. Check the drawings, because skewed decks differ.\u003c/p>"
    },
    {
      "heading": "Impact-echo: turn a frequency into a depth",
      "html": "\u003cp>A small steel ball or automated tapper strikes the surface. The stress wave bounces between the surface and the first reflector and sets up a resonance. For a plate, thickness is roughly 0.96 times the wave speed divided by twice the peak frequency.\u003c/p>\u003ctable>\u003ccaption>Example: reading peaks on a 200 mm deck with a measured wave speed of 4,000 m/s\u003c/caption>\u003cthead>\u003ctr>\u003cth>Peak frequency\u003c/th>\u003cth>Calculated depth\u003c/th>\u003cth>Reading\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>9.6 kHz\u003c/td>\u003ctd>200 mm\u003c/td>\u003ctd>Slab bottom, no split detected\u003c/td>\u003c/tr>\u003ctr>\u003ctd>24 kHz\u003c/td>\u003ctd>80 mm\u003c/td>\u003ctd>Separation near the level of the top bars\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Both peaks present\u003c/td>\u003ctd>200 mm and 80 mm\u003c/td>\u003ctd>Partial separation or edge of a delamination\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Low, 2 to 3 kHz, drum-like\u003c/td>\u003ctd>Formula does not apply\u003c/td>\u003ctd>Shallow, wide delamination flexing like a drum skin\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last row catches people out. A severe shallow delamination vibrates as a thin plate, and putting its low frequency into the formula returns a depth far greater than the deck. Measure wave speed at a place where the thickness is known from a core or an edge, and repeat it on each pour.\u003c/p>\u003cp>Impact-echo is slower than sounding, but it does not depend on the ear of the operator, and traffic noise affects it less. Background is on the \u003ca href=\"/methods\">impact-echo method page\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Half-cell, resistivity and radar: read them as likelihood",
      "html": "\u003cp>A half-cell survey measures the voltage between the reinforcement and a reference electrode placed on the surface. ASTM C876, written for uncoated reinforcing steel, sets out the test. Its 2009 edition describes a spacing of 1.2 m as satisfactory for rapid work on large horizontal surfaces, and asks for closer points where neighbouring readings differ sharply. Readings are commonly grouped by likelihood of active corrosion. Take the bands from the edition named in the contract, together with its notes on where they do not apply.\u003c/p>\u003cul>\u003cli>It needs a wired connection to the steel and proof that the mat is electrically continuous.\u003c/li>\u003cli>Epoxy-coated bars break that continuity, and the usual interpretation does not hold for them. Galvanised bars shift the readings.\u003c/li>\u003cli>Asphalt overlays, membranes and sealers insulate the surface.\u003c/li>\u003cli>Very wet concrete can give strongly negative values because oxygen is short, not because corrosion is fast. Gradients over a short distance say more than one low number.\u003c/li>\u003c/ul>\u003cp>Radar is treated the same way. Software picks the strength of the reflection at each top bar, corrects it for bar depth, and contours the result. Weak reflections point to conductive, salty, moist concrete. But deep bars also reflect weakly. A map without depth correction can simply be a cover map in disguise. Ask to see both plots side by side.\u003c/p>\u003cp>Surface moisture changes radar attenuation from one visit to the next. Survey after a dry spell, note the weather, and compare years with care.\u003c/p>"
    },
    {
      "heading": "Infrared works in a window of hours",
      "html": "\u003cp>Delaminated concrete is separated from the mass of the slab by a thin gap. In morning sun the thin top layer warms faster and shows as a hot patch. After sunset it cools faster and shows cold. Between the two there is a period when the patch and the deck read the same temperature and the defect disappears.\u003c/p>\u003ctable>\u003ccaption>Conditions to record with every infrared pass\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Why it matters\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Sun and cloud over the previous hours\u003c/td>\u003ctd>No heating means no contrast\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wind\u003c/td>\u003ctd>Strips heat from the surface and flattens the difference\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Standing water or damp\u003c/td>\u003ctd>Evaporation cools the deck and hides the pattern\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shade from barriers, signs, parked plant\u003c/td>\u003ctd>Leaves false cold shapes that move with the sun\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Oil, paint, patches, debris\u003c/td>\u003ctd>Changes how the surface emits heat\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Take ordinary photographs at the same time as the thermal images. Many odd shapes on a thermal map turn out to be a visible stain or a patch of different concrete. The strength of the method is speed: a vehicle-mounted camera can screen a deck with far less lane closure than point tests.\u003c/p>"
    },
    {
      "heading": "Overlay the layers and count the areas honestly",
      "html": "\u003cp>Do not add percentages from different maps. The same square metre may be on both. Work out the overlap first.\u003c/p>\u003ctable>\u003ccaption>Example: combining two maps on the 270 m² deck (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Area\u003c/th>\u003cth>m²\u003c/th>\u003cth>Share\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Delaminated by impact-echo\u003c/td>\u003ctd>21.6\u003c/td>\u003ctd>8.0%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>High attenuation by radar\u003c/td>\u003ctd>51.3\u003c/td>\u003ctd>19.0%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flagged by both\u003c/td>\u003ctd>14.0\u003c/td>\u003ctd>5.2%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Delaminated only\u003c/td>\u003ctd>7.6\u003c/td>\u003ctd>2.8%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Attenuated only\u003c/td>\u003ctd>37.3\u003c/td>\u003ctd>13.8%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flagged by either\u003c/td>\u003ctd>58.9\u003c/td>\u003ctd>21.8%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Adding the first two rows would have claimed 72.9 m². The true footprint is 58.9 m². It is the 37.3 m² of attenuated but still intact deck that shapes the decision. It is not spalling now, yet it may be where patches placed today will fail at the edges.\u003c/p>\u003cp>Repair quantities are larger again. Contractors cut square boxes, not contour lines, and each box runs past the edge of the unsound concrete. Give the owner both numbers: the measured damage and the squared-off repair area.\u003c/p>"
    },
    {
      "heading": "Use cores to settle arguments, not to decorate the report",
      "html": "\u003cp>Place each core to answer a question. Four kinds of location earn their hole.\u003c/p>\u003col>\u003cli>Where all methods agree the deck is bad. It confirms the depth of separation and lets you see the bar.\u003c/li>\u003cli>Where all methods agree it is good. It provides wave speed, thickness and a background chloride value.\u003c/li>\u003cli>Where radar is poor and impact-echo is sound. Chloride content by depth shows whether trouble is on its way.\u003c/li>\u003cli>Where impact-echo is poor and radar looks fine. The split may be from an old overlay bond failure, not corrosion.\u003c/li>\u003c/ol>\u003cp>Scan before coring so that the drill misses the bars, the tendons and any conduit. The choice of scanner is covered in \u003ca href=\"/practice/gpr-vs-rebar-locator-when-which\">radar or rebar locator\u003c/a>. Log every core against the grid, photograph it wet and dry, and list the agreements and the misses. A map that disagreed with three cores out of ten can still be used, provided the report says so.\u003c/p>"
    },
    {
      "heading": "Deliverables that will still be useful in five years",
      "html": "\u003cul>\u003cli>Raw files for each method, with the grid origin and direction described in words.\u003c/li>\u003cli>Contour maps at one scale, one north arrow and one colour logic, where the same colour always means worse.\u003c/li>\u003cli>Threshold values used for each map and the reason they were chosen.\u003c/li>\u003cli>Weather, surface state and traffic arrangement for each shift.\u003c/li>\u003cli>A table of cores: position, prediction, finding.\u003c/li>\u003cli>A list of zones not tested, such as shoulders under stored material.\u003c/li>\u003c/ul>\u003cp>Thresholds deserve the most attention. Moving a radar cut-off by a small amount can double the \"poor\" area on the same data. If the next survey uses a different cut-off, the owner will see deterioration that did not happen. Keep the numbers with the map. For the wider inspection setting, see \u003ca href=\"/structural\">bridge inspection\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is chain dragging still acceptable for bridge decks?",
      "a": "Yes, for finding developed delamination on bare concrete. It is quick and needs little equipment. It depends on the operator and misses early or deep separation, so pair it with another method when the result drives a rehabilitation choice."
    },
    {
      "q": "Can a deck be mapped through an asphalt overlay?",
      "a": "Partly. Radar passes through asphalt. Sounding, half-cell and most point tests do not work well unless holes are made or the overlay is removed. Overlay debonding can also be mistaken for deck delamination."
    },
    {
      "q": "Which method predicts future deterioration?",
      "a": "None predicts it alone. Half-cell, resistivity, chloride profiles and radar attenuation describe conditions that favour corrosion. Repeating the same survey at the same grid gives a trend, which is more useful than a single map."
    },
    {
      "q": "How many cores does a deck survey need?",
      "a": "There is no universal number. Take enough to test each category on the map: agreed bad, agreed good, and each type of disagreement. The owner’s specification may set a minimum."
    },
    {
      "q": "Why do radar and sounding maps look so different?",
      "a": "They measure different things. Radar reacts to moisture, chloride and cover depth. Sounding reacts to a physical gap. Early in a deck’s decline radar may show wide areas while sounding shows almost nothing."
    },
    {
      "q": "Can the survey be done without closing the bridge?",
      "a": "Vehicle-mounted radar and infrared can run at reduced or traffic speed on many decks. Contact tests need lane closures. A common plan is a fast screening pass followed by short closures over flagged areas."
    }
  ],
  "related": [
    "/structural",
    "/methods",
    "/practice/gpr-vs-rebar-locator-when-which"
  ],
  "references": [
    {
      "label": "Transportation Research Board: Nondestructive Testing to Identify Concrete Bridge Deck Deterioration",
      "url": "https://www.trb.org/Main/Blurbs/167278.aspx"
    },
    {
      "label": "National Academies Press: SHRP 2 bridge deck report, online edition",
      "url": "https://www.nap.edu/read/22771/chapter/1"
    },
    {
      "label": "AASHTO SHRP2: R06A fact sheet",
      "url": "https://shrp2.transportation.org/Documents/Renewal/R06A_SHRP2_Factsheet.pdf"
    },
    {
      "label": "FHWA InfoTechnology: GPR for delamination and corrosion in bridges",
      "url": "https://infotechnology.fhwa.dot.gov/?p=94"
    },
    {
      "label": "ASTM C876-09 preview: corrosion potentials of uncoated reinforcing steel in concrete",
      "url": "https://cdn.standards.iteh.ai/samples/68545/34abc66162bc44aca84d22a3f09653d1/ASTM-C876-09.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://construction-ndt-guide.vercel.app/practice/bridge-deck-deterioration-mapping-methods" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://construction-ndt-guide.vercel.app/practice/bridge-deck-deterioration-mapping-methods", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
