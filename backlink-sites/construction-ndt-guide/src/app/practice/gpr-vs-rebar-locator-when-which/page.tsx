// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "construction-ndt-guide",
  "path": "/practice/gpr-vs-rebar-locator-when-which",
  "title": "GPR or Rebar Locator? Choosing a Concrete Scanning Method",
  "description": "When a cover meter is enough, when ground penetrating radar is needed, and when to use both before coring, drilling or checking cover on concrete.",
  "h1": "GPR or rebar locator: which one for which concrete scanning job",
  "summary": "Use a rebar locator (cover meter) for the depth, position and approximate size of the first layer of steel in lightly reinforced concrete. Use ground penetrating radar when you must see deeper steel, post-tensioning ducts, plastic conduit, slab thickness or a second mat. Before coring or drilling into anything critical, use both, then prove the depth reading at one exposed bar.",
  "offer": "consulting",
  "handoff": "Outside help makes sense when the slab holds stressed tendons, when the two instruments disagree, or when a scanning procedure and report format must be written for repeat use across a project.",
  "sections": [
    {
      "heading": "Start with the question, not the instrument",
      "html": "\u003cp>This guide is for the site engineer or concrete quality lead who has to order a scan, or decide what to do with one. Both instruments are often sold as ways to \"find rebar\". They measure different things, and the right choice follows from the decision waiting on the result.\u003c/p>\u003ctable>\u003ccaption>Pick by the decision you need to make\u003c/caption>\u003cthead>\u003ctr>\u003cth>Job\u003c/th>\u003cth>First choice\u003c/th>\u003cth>Add the other when\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Check cover on a new wall or column\u003c/td>\u003ctd>Cover meter\u003c/td>\u003ctd>Bars are bundled, lapped or closer together than the meter can separate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Drill anchors 60 mm into a slab soffit\u003c/td>\u003ctd>Cover meter plus radar\u003c/td>\u003ctd>Always, if conduit or tendons could be present\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Core through a suspended slab\u003c/td>\u003ctd>Radar\u003c/td>\u003ctd>Use the cover meter to confirm the first bars and tell metal from non-metal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Find plastic conduit or an empty plastic duct\u003c/td>\u003ctd>Radar\u003c/td>\u003ctd>The cover meter helps by showing that the target is not steel\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Estimate bar diameter for a load check\u003c/td>\u003ctd>Cover meter, then expose a bar\u003c/td>\u003ctd>Radar gives spacing and layer count, but not a dependable diameter\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Measure slab thickness from one side\u003c/td>\u003ctd>Radar or impact-echo\u003c/td>\u003ctd>A cover meter cannot do it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Count bars in a second mat\u003c/td>\u003ctd>Radar\u003c/td>\u003ctd>The meter mostly sees the nearer mat\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>One rule covers most site errors: a clear screen is not proof of clear concrete. Each tool has blind spots, and the report should name the ones that applied on the day.\u003c/p>"
    },
    {
      "heading": "What each instrument senses",
      "html": "\u003cp>\u003cstrong>Rebar locator, or cover meter.\u003c/strong> A coil in the probe sets up a changing magnetic field. Steel close to the probe disturbs it, either by its magnetic properties or through eddy currents, which are small circulating currents in the metal. The disturbance grows with bar size and falls away steeply with distance. Concrete is almost invisible to the field, so moisture, age and voids have little effect. Anything metallic in range does affect it.\u003c/p>\u003cp>\u003cstrong>Ground penetrating radar, or GPR.\u003c/strong> An antenna sends a short radio pulse into the concrete. Part of it returns from any boundary where the electrical properties change: steel, air, water, plastic or the back of the slab. The instrument records travel time, not distance. Depth is calculated from an assumed wave speed, and that assumption is the main source of depth error.\u003c/p>\u003cp>The practical difference is this. The cover meter is a short-range tool that is blind to non-metals and steady in wet concrete. Radar reaches further and sees more kinds of target, but wet, salty or very young concrete weakens it, and its picture needs trained interpretation.\u003c/p>"
    },
    {
      "heading": "Radar depth is a travel-time sum: work it once by hand",
      "html": "\u003cp>Radio waves in concrete travel at about 300 divided by the square root of the relative permittivity, in millimetres per nanosecond. Relative permittivity describes how strongly the material slows the wave. It rises as concrete gets wetter. The depth is half the two-way travel time multiplied by the speed.\u003c/p>\u003ctable>\u003ccaption>Example: the same echo at 1.0 nanosecond, read with different settings (calculated, illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Assumed permittivity\u003c/th>\u003cth>Wave speed, mm/ns\u003c/th>\u003cth>Depth shown\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>134\u003c/td>\u003ctd>67 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6\u003c/td>\u003ctd>122\u003c/td>\u003ctd>61 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8\u003c/td>\u003ctd>106\u003c/td>\u003ctd>53 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10\u003c/td>\u003ctd>95\u003c/td>\u003ctd>47 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Nothing about the bar changed between those rows. Only the setting did, and the reading moved by 20 mm. That matters when the drill stop is set from the screen.\u003c/p>\u003cp>Now correct a real reading. In this example the unit is set to 6 and shows a bar at 55 mm. A small breakout finds it at 48 mm. The true permittivity is 6 × (55 ÷ 48)\u003csup>2\u003c/sup>, which is about 7.9. A second bar on the same scan shown at 82 mm is really at 82 × 48 ÷ 55, or about 72 mm. Do this check in each area where moisture, mix or age changes.\u003c/p>\u003cp>Shape fitting is the other route. A bar crossed at right angles draws a hyperbola, and software matches its curve to a speed. It works best on a single clean bar. It misleads when the bar was crossed at an angle, because the curve looks wider and the fitted speed comes out wrong.\u003c/p>"
    },
    {
      "heading": "Antenna choice sets what radar can separate",
      "html": "\u003cp>Higher frequency gives finer detail and less reach. A useful working figure is one quarter of the wavelength, which is close to the smallest vertical gap that can be separated under good conditions. The table uses a permittivity of 8, so a speed of 106 mm/ns.\u003c/p>\u003ctable>\u003ccaption>Wavelength and quarter wavelength in concrete at permittivity 8 (calculated)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Centre frequency\u003c/th>\u003cth>Wavelength\u003c/th>\u003cth>Quarter wavelength\u003c/th>\u003cth>Typical use\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>2.6 GHz\u003c/td>\u003ctd>41 mm\u003c/td>\u003ctd>10 mm\u003c/td>\u003ctd>Shallow mats, thin slabs, conduit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1.6 GHz\u003c/td>\u003ctd>66 mm\u003c/td>\u003ctd>17 mm\u003c/td>\u003ctd>General slab and wall scanning\u003c/td>\u003c/tr>\u003ctr>\u003ctd>900 MHz\u003c/td>\u003ctd>118 mm\u003c/td>\u003ctd>29 mm\u003c/td>\u003ctd>Thicker members, second mat\u003c/td>\u003c/tr>\u003ctr>\u003ctd>400 MHz\u003c/td>\u003ctd>265 mm\u003c/td>\u003ctd>66 mm\u003c/td>\u003ctd>Below-slab and subgrade targets\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Real reach depends on moisture, chlorides and how dense the top steel is. Ask the operator for the depth at which targets were actually seen on this structure, not the figure on the brochure.\u003c/p>"
    },
    {
      "heading": "Where the cover meter goes wrong",
      "html": "\u003cul>\u003cli>\u003cstrong>Close bars.\u003c/strong> When clear spacing is small compared with cover, neighbouring bars merge into one broad signal. Cover then reads low and the bar count is unreliable.\u003c/li>\u003cli>\u003cstrong>Laps and bundles.\u003c/strong> Two bars side by side look like one larger, shallower bar. A strip of low cover readings at a regular height on a column is often the lap zone.\u003c/li>\u003cli>\u003cstrong>Wrong bar size entered.\u003c/strong> Many meters calculate cover from an entered diameter. If the drawing says 16 mm and the site used 20 mm, the reading comes out too shallow.\u003c/li>\u003cli>\u003cstrong>Crossing steel.\u003c/strong> Read midway between the links or transverse bars. Reading on top of a crossing adds their signal to the main bar.\u003c/li>\u003cli>\u003cstrong>Other metal.\u003c/strong> Tie wire, chairs, embedded plates, metal deck and nearby formwork can all pull the reading.\u003c/li>\u003cli>\u003cstrong>Non-magnetic bars.\u003c/strong> Austenitic stainless steel may be missed by magnetic instruments. Glass fibre bars are invisible to every type.\u003c/li>\u003c/ul>\u003cp>BS 1881-204 is the long-standing British guidance document for electromagnetic cover meters. A European standard on the same subject, EN 12504-5, has been listed by BSI as a project, so check the status of both before citing either in a specification. The manufacturer’s spacing chart for the exact probe is the document that tells you whether the bars on your job can be separated. More on measured error is in the companion page on cover meter and radar accuracy.\u003c/p>"
    },
    {
      "heading": "Where radar goes wrong",
      "html": "\u003cul>\u003cli>\u003cstrong>Dense top mat.\u003c/strong> Steel reflects nearly all the energy. A tight mesh works like a screen, and tendons beneath it may never appear.\u003c/li>\u003cli>\u003cstrong>Target directly under a bar.\u003c/strong> A conduit tied along the underside of a bar sits in its shadow. Scan in both directions and look between bars.\u003c/li>\u003cli>\u003cstrong>Young or wet concrete.\u003c/strong> Free water slows and absorbs the pulse. Results improve as the slab dries, so a scan at a few days old can be poor and a repeat a month later good.\u003c/li>\u003cli>\u003cstrong>Salt.\u003c/strong> Chloride-laden pore water conducts, which drains the signal. On bridge decks that weakness becomes useful, as the page on \u003ca href=\"/practice/bridge-deck-deterioration-mapping-methods\">deck deterioration mapping\u003c/a> explains.\u003c/li>\u003cli>\u003cstrong>Metal deck.\u003c/strong> Radar cannot see through a steel sheet. Scan from the top and treat the deck as the floor of the image.\u003c/li>\u003cli>\u003cstrong>Lines parallel to a target.\u003c/strong> Run along a bar and it appears as a flat band that can pass for a slab boundary. Two perpendicular passes remove the doubt.\u003c/li>\u003c/ul>\u003cp>Radar does not label its targets. A round echo may be a bar, a conduit or a tendon. Depth, spacing, drape along the span and the cover meter response are what separate them.\u003c/p>"
    },
    {
      "heading": "A two-instrument scan before coring",
      "html": "\u003col>\u003cli>Get the structural drawings. Note tendon profile, bar layout, slab thickness and any services. If the drawings show post-tensioning, stop and bring in the engineer before any mark-up is used for drilling.\u003c/li>\u003cli>Mark an area larger than the core, so that patterns can be followed in from both sides. A half-metre margin around a 150 mm core is a sensible starting point.\u003c/li>\u003cli>Sweep the cover meter both ways. Mark each near-surface bar in one colour.\u003c/li>\u003cli>Collect radar lines on a tight grid, in both directions. Lines at 50 mm to 100 mm suit small targets; wider spacing can step over a conduit running parallel to the lines.\u003c/li>\u003cli>Compare. A target seen by both is probably steel near the surface. A shallow target seen only by radar is probably non-metallic, or too small for the meter.\u003c/li>\u003cli>Isolate electrical circuits where conduit is possible. Many locators include a live-cable mode, but it needs current flowing, so a silent reading does not prove the cable is dead.\u003c/li>\u003cli>Mark the approved core position, the exclusion lines and the date on the concrete. Photograph it with a scale.\u003c/li>\u003cli>Drill with a stop set for proven depth and stop at any change in feel, colour of slurry or metal contact.\u003c/li>\u003c/ol>\u003ctable>\u003ccaption>Reading the pair of results\u003c/caption>\u003cthead>\u003ctr>\u003cth>Cover meter\u003c/th>\u003cth>Radar\u003c/th>\u003cth>Likely meaning\u003c/th>\u003cth>Next step\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Strong\u003c/td>\u003ctd>Strong, regular spacing\u003c/td>\u003ctd>Top mat bar\u003c/td>\u003ctd>Mark and avoid\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weak or none\u003c/td>\u003ctd>Strong, shallow, single line\u003c/td>\u003ctd>Plastic conduit or duct\u003c/td>\u003ctd>Isolate services, widen the scan\u003c/td>\u003c/tr>\u003ctr>\u003ctd>None or weak\u003c/td>\u003ctd>Strong, depth changes along the span\u003c/td>\u003ctd>Draped tendon\u003c/td>\u003ctd>Stop; engineer review\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Strong\u003c/td>\u003ctd>Blurred band\u003c/td>\u003ctd>Congested or lapped steel\u003c/td>\u003ctd>Move the core or open a small window\u003c/td>\u003c/tr>\u003ctr>\u003ctd>None\u003c/td>\u003ctd>None\u003c/td>\u003ctd>No target within the working range of either\u003c/td>\u003ctd>State that range in the report\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "What the scan report has to say",
      "html": "\u003cp>A sketch with crosses on it is not a record. The person using it next month needs to know what was scanned, how deep the scan was good for, and what was not seen.\u003c/p>\u003cul>\u003cli>Member, grid reference and the face scanned, with the origin of the grid marked on a photograph.\u003c/li>\u003cli>Instrument model, serial number, probe or antenna frequency, and last calibration or function check.\u003c/li>\u003cli>Permittivity or wave speed used, and how it was obtained: breakout, known thickness or curve fitting.\u003c/li>\u003cli>Bar diameter entered in the cover meter, and whether it came from a drawing or an exposed bar.\u003c/li>\u003cli>Deepest depth at which a real target was seen in that area.\u003c/li>\u003cli>Areas not scanned and why: upstand, furniture, wet surface, metal deck.\u003c/li>\u003cli>Targets listed by type with a confidence word such as confirmed, probable or unknown.\u003c/li>\u003cli>Name and qualification of the operator.\u003c/li>\u003c/ul>\u003cp>Colour conventions vary between contractors. Put the key on the drawing and next to the marks on the slab.\u003c/p>"
    },
    {
      "heading": "When neither tool is enough",
      "html": "\u003cp>Radar and cover meters locate things. They do not tell you whether a tendon is stressed, whether a bar has corroded or whether a duct is full of grout. Those questions belong to other tests, including impact-echo and careful exposure; see \u003ca href=\"/practice/post-tensioned-cable-inspection-impact-echo-and-ut\">post-tensioned tendon inspection\u003c/a>.\u003c/p>\u003cp>Very thick members, heavily congested pile caps and transfer beams may need tests from both faces, or radiography by a licensed specialist with an exclusion zone. Often the cheaper answer is a small hand-dug window at the one location that matters. If the consequence of hitting something is severe and the scan is unclear, move the hole.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can GPR measure the diameter of a rebar?",
      "a": "Not dependably. Radar gives position, spacing and depth. The strength of the echo changes with bar size, but also with depth, moisture and surface contact. Use a cover meter for an estimate and expose one bar to confirm it."
    },
    {
      "q": "Is a rebar locator safe to use before drilling into a post-tensioned slab?",
      "a": "Not on its own. It may pick up a metal duct or strand near the surface but can miss a deeper one, and reinforcement above can hide it. Use radar in two directions, the tendon drawings and the engineer’s permission."
    },
    {
      "q": "How soon after a pour can a slab be scanned?",
      "a": "A cover meter works from the day the surface can be walked on. Radar improves as the concrete dries, so test a known bar first and postpone the scan if the known target is unclear."
    },
    {
      "q": "Does epoxy coating on bars affect either tool?",
      "a": "Both still detect the steel, because the coating is thin and non-metallic. The calculated cover is to the steel, so allow for coating thickness only where the specification is that tight."
    },
    {
      "q": "Can radar find voids under a slab?",
      "a": "It can show a likely void where there is an air gap below the concrete, especially if the void is large. Thin gaps are hard to identify. Confirm with a small drilled hole before planning grout."
    },
    {
      "q": "Do I need a licence to operate GPR?",
      "a": "Radar units transmit radio energy, and rules on who may use them differ by country. Ask the supplier which authorisation applies where the unit will be used."
    }
  ],
  "related": [
    "/methods",
    "/structural"
  ],
  "references": [
    {
      "label": "FHWA InfoTechnology: GPR for locating reinforcement in bridges",
      "url": "https://infotechnology.fhwa.dot.gov/ground-penetrating-radar-locating-reinforcement"
    },
    {
      "label": "BSI: BS 1881-204, recommendations on the use of electromagnetic covermeters",
      "url": "https://knowledge.bsigroup.com/products/testing-concrete-recommendations-on-the-use-of-electromagnetic-covermeters"
    },
    {
      "label": "BSI standards development: BS EN 12504-5, determination of concrete cover using electromagnetic covermeters",
      "url": "https://standardsdevelopment.bsigroup.com/projects/2023-01726"
    },
    {
      "label": "NISTIR 4988: Performance of Electromagnetic Covermeters for Nondestructive Assessment of Steel Reinforcement",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir4988.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://construction-ndt-guide.vercel.app/practice/gpr-vs-rebar-locator-when-which" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://construction-ndt-guide.vercel.app/practice/gpr-vs-rebar-locator-when-which", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
