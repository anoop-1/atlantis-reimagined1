// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-knowledge-hub",
  "path": "/guides/practical-rt-film-interpretation-from-density-to-defect",
  "title": "RT Film Interpretation: From Film Density to Weld Defect",
  "description": "Interpret weld radiographs in order: prove the film first, check density and the IQI, separate artifacts from images, then name, measure and record each flaw.",
  "h1": "Practical RT Film Interpretation: From Density to Defect",
  "summary": "Judge the film before you judge the weld. Confirm its identity, density, image quality indicator (IQI) and freedom from backscatter and artifacts. Only then read the image: darker areas mean less metal in the beam, lighter areas mean more. Name each indication from its shape, edges and position in the joint, compare it with the acceptance standard, and record what the film cannot show.",
  "offer": "training",
  "handoff": "Ask for a second qualified interpreter when film quality is in dispute, when a set of old radiographs has to be reviewed, or when a new interpreter needs supervised reading on films with confirmed answers.",
  "related": [
    "/methods/radiographic-testing",
    "/guides/reading-ut-a-scans-without-getting-fooled",
    "/guides/surface-or-volumetric-ndt-question-map"
  ],
  "sections": [
    {
      "heading": "Two decisions, never one",
      "html": "\u003cp>A film interpreter makes two separate decisions. Is this film fit to be read? And what does it show? Mixing them causes most of the bad calls in a reading room. A flaw found on a poor film is still a finding. A \u003cem>clean\u003c/em> poor film is nothing at all.\u003c/p>\u003cp>This guide follows a person reading X-ray or gamma-ray film of butt welds in steel. Numbers are taken from public summaries of ASME Section V, Article 2. Check them against the edition and the referencing code on your job, which also hold the acceptance limits. Digital images share the shapes described here, but have their own quality measures.\u003c/p>\u003col>\u003cli>Identify the film and match it to the weld.\u003c/li>\u003cli>Check the density.\u003c/li>\u003cli>Check the IQI and the unsharpness record.\u003c/li>\u003cli>Look for backscatter, artifacts and processing marks.\u003c/li>\u003cli>Map the weld: root, faces, toes and base metal.\u003c/li>\u003cli>Find, name and measure indications.\u003c/li>\u003cli>Compare with the acceptance standard.\u003c/li>\u003cli>Record, including doubts.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "Set up the room and your eyes first",
      "html": "\u003cp>Give your eyes several minutes in low light after coming in from daylight. Switch off lamps that reflect in the film. The viewer must be bright enough to see through the darkest area you have to read, and its light should be variable. Mask the edges, because light leaking round a film shrinks what you can see in the dark parts.\u003c/p>\u003cp>Handle film by its edges with clean, dry hands or gloves. Keep a magnifier for detail only. Scan at normal distance first. Shapes that span several inches are easy to miss through a lens.\u003c/p>\u003cp>Before starting, get the paperwork: weld map, technique sheet, material, thickness, weld procedure and any earlier repair film. A dark line in the middle of a weld means one thing on a joint with an open root. It means another where a backing ring was used.\u003c/p>"
    },
    {
      "heading": "Density: working the numbers",
      "html": "\u003cp>Density is a measure of how dark the film is. It is logarithmic. Density 2.0 passes one hundredth of the light. Density 3.0 passes one thousandth. A densitometer reads it. Your eye does not.\u003c/p>\u003cp>Under the commonly published Article 2 rules, single film in the area of interest needs a density of at least 1.8 for X-ray and 2.0 for gamma ray. The maximum is 4.0. For two films viewed together, the pair needs at least 2.6, and each one at least 1.3. The density in the weld must also stay close to the density at the IQI: no more than 15 percent lower or 30 percent higher.\u003c/p>\u003ctable>\u003ccaption>Worked density check, invented gamma-ray film\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Reading\u003c/th>\u003cth>Range allowed\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Through the body of the IQI\u003c/td>\u003ctd>2.50\u003c/td>\u003ctd>2.0 to 4.0\u003c/td>\u003ctd>Pass\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lightest part of weld\u003c/td>\u003ctd>2.20\u003c/td>\u003ctd>2.125 to 3.25\u003c/td>\u003ctd>Pass: 2.50 x 0.85 = 2.125\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dark band at mid-length\u003c/td>\u003ctd>3.10\u003c/td>\u003ctd>2.125 to 3.25\u003c/td>\u003ctd>Pass: 2.50 x 1.30 = 3.25\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld at the film end\u003c/td>\u003ctd>3.40\u003c/td>\u003ctd>2.125 to 3.25\u003c/td>\u003ctd>Outside the band, though below 4.0\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last line is the one people wave through, since 3.40 is a readable density. It still is not represented by that IQI. A second IQI in the darker region, or a new exposure, is the kind of remedy to look for in the code. The affected length should not be accepted from this film as it stands.\u003c/p>\u003cp>Check the densitometer too. Published study material gives a calibration interval of no more than 90 days, a tolerance of 0.05 density units and a check at the start of the shift.\u003c/p>"
    },
    {
      "heading": "Image quality, sharpness and scatter",
      "html": "\u003cp>The IQI, or penetrameter, is a small wire set or a drilled plaque. If the required wire or hole is visible, the exposure was able to show a change of that size. It does not prove that a crack of the same size would show. A crack is not a hole.\u003c/p>\u003ctable>\u003ccaption>Quality checks before reading\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Good\u003c/th>\u003cth>Reject or ask\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>IQI type and size\u003c/td>\u003ctd>Matches the thickness and material on the technique sheet\u003c/td>\u003ctd>Wrong group or no visible number\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Required wire or hole\u003c/td>\u003ctd>Seen clearly in the required place\u003c/td>\u003ctd>Seen only when you know where to look\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Source or film side\u003c/td>\u003ctd>Film-side IQI carries a letter F\u003c/td>\u003ctd>Placement not stated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Location markers\u003c/td>\u003ctd>Every one visible and in sequence\u003c/td>\u003ctd>Overlap between films cannot be shown\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Letter B on the film back\u003c/td>\u003ctd>Not visible, or darker than its surroundings\u003c/td>\u003ctd>Light B on a darker background: backscatter reached the film\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Identification\u003c/td>\u003ctd>Weld, date, repair status all legible\u003c/td>\u003ctd>Any doubt about which weld this is\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003ch3>Geometric unsharpness\u003c/h3>\u003cp>Unsharpness is the blur caused by a source that is not a point. The formula is source size times the distance from the weld's source side to the film, divided by the distance from source to weld. As an example: a 0.12 in. source, 1.1 in. from the weld surface to the film, and 12 in. from source to weld. That gives 0.12 x 1.1 / 12 = 0.011 in. The published limit for material under 2 in. thick is 0.020 in., so this passes. Bring the source in to 6 in. and the blur doubles to 0.022 in. It then fails, although the density may be perfect.\u003c/p>\u003cp>So a soft-looking film is a reason to open the technique sheet. Blur hides fine cracks before it hides anything else.\u003c/p>"
    },
    {
      "heading": "Artifacts: marks that were never in the weld",
      "html": "\u003cp>Film records everything that happens to it. Look at suspicious marks by reflected light, tilting the film so both surfaces show. A scratch or a pressure mark often gives itself away on the surface.\u003c/p>\u003ctable>\u003ccaption>Common false images\u003c/caption>\u003cthead>\u003ctr>\u003cth>Mark\u003c/th>\u003cth>Usual cause\u003c/th>\u003cth>Quick test\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Thin, sharp line, light or dark\u003c/td>\u003ctd>Scratch on film or on the lead screen\u003c/td>\u003ctd>Reflected light; a screen mark repeats on other films\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crescent shape\u003c/td>\u003ctd>Film bent or kinked during handling\u003c/td>\u003ctd>Lies anywhere, ignores the weld line\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Branching, tree-like mark\u003c/td>\u003ctd>Static discharge\u003c/td>\u003ctd>Shape is unlike any weld flaw\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Round spots\u003c/td>\u003ctd>Chemical splash, water or trapped air in processing\u003c/td>\u003ctd>Appear in base metal and film margin too\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Streaks in one direction\u003c/td>\u003ctd>Uneven development or drying\u003c/td>\u003ctd>Follow the way the film hung or travelled\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Even grey veil\u003c/td>\u003ctd>Old film, heat, light leak or stray radiation\u003c/td>\u003ctd>Check the unexposed edge\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>If two films were loaded in the holder, compare them. A real image is on both, in the same place. A mark on only one belongs to that film. With a single film, a mark that crosses the area of interest and cannot be explained means another exposure. Arguing it away is not interpretation.\u003c/p>"
    },
    {
      "heading": "Read the weld as a cross-section",
      "html": "\u003cp>The film is flat, but the weld is not. Put the joint sketch beside the viewer and find four zones on the film: root in the centre, the fusion faces on each side of it, the toes at the edges of the cap, and the base metal beyond.\u003c/p>\u003cp>The basic rule comes next. Less metal in the beam gives a darker image. More metal, or denser metal, gives a lighter one. A void, a slag line and a low cap are all darker. Excess weld metal, spatter and tungsten are lighter.\u003c/p>\u003cp>Position then narrows the choices. A straight dark line at the centre of the root suggests incomplete penetration. The same line set to one side suggests lack of fusion on a bevel. At the edge of the cap, it suggests undercut. Look at the weld itself before you decide. Many \"flaws\" near the toes are surface marks that anyone can see and touch.\u003c/p>"
    },
    {
      "heading": "Naming the indication",
      "html": "\u003cp>The descriptions below follow a public interpretation guide from the National Certified Pipe Welding Bureau and the US regulator's training manual. Use them as a pattern guide and confirm against reference radiographs.\u003c/p>\u003ctable>\u003ccaption>What the image looks like and what else it could be\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Tone and shape\u003c/th>\u003cth>Position\u003c/th>\u003cth>Often confused with\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Porosity\u003c/td>\u003ctd>Dark, round or slightly drawn out; single, grouped or in a line\u003c/td>\u003ctd>Anywhere in the weld\u003c/td>\u003ctd>Water spots, surface pits\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wormhole\u003c/td>\u003ctd>Dark with a tail\u003c/td>\u003ctd>Root or body\u003c/td>\u003ctd>A slag fragment\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Slag\u003c/td>\u003ctd>Dark, jagged, uneven\u003c/td>\u003ctd>Between passes, along bevels\u003c/td>\u003ctd>Rough cap surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Incomplete penetration\u003c/td>\u003ctd>Dark, straight, well-defined edges\u003c/td>\u003ctd>Weld centreline\u003c/td>\u003ctd>Root concavity\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lack of fusion\u003c/td>\u003ctd>Thin dark line, straight on one edge\u003c/td>\u003ctd>Along the bevel, parallel to the weld\u003c/td>\u003ctd>Undercut, elongated slag\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Root concavity\u003c/td>\u003ctd>Dark, broad, soft edges\u003c/td>\u003ctd>Centre of the root\u003c/td>\u003ctd>Incomplete penetration\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Undercut\u003c/td>\u003ctd>Dark, irregular\u003c/td>\u003ctd>Just off the root image, or along the cap edge\u003c/td>\u003ctd>Lack of fusion\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Mismatch\u003c/td>\u003ctd>A step in tone from one plate to the other\u003c/td>\u003ctd>Whole joint\u003c/td>\u003ctd>A change of wall thickness\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tungsten\u003c/td>\u003ctd>Bright, sharp outline\u003c/td>\u003ctd>Anywhere in a TIG pass\u003c/td>\u003ctd>Spatter on the surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Burn-through\u003c/td>\u003ctd>Dark patch, sometimes with light globules\u003c/td>\u003ctd>Root\u003c/td>\u003ctd>A large pore\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crack\u003c/td>\u003ctd>Faint, jagged line, changes width\u003c/td>\u003ctd>Along or across the weld\u003c/td>\u003ctd>Film scratch, fine lack of fusion\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Edges are the best clue. Machined or unmelted edges are straight, so lack of penetration and lack of fusion tend to have at least one straight side. Molten metal and gas give curves. Slag takes the shape of whatever trapped it.\u003c/p>"
    },
    {
      "heading": "Three close calls, talked through",
      "html": "\u003cp>\u003cstrong>Centre line, dark and broad.\u003c/strong> Is it concavity or missing penetration? Look at the edges first. Soft and fading suggests concavity. Straight and crisp suggests unmelted land. Then compare its density with the base metal and look inside the pipe if you can. The limits for the two are usually very different.\u003c/p>\u003cp>\u003cstrong>A row of small round pores.\u003c/strong> Each one may be acceptable by size. Pores in line at the root or along a bevel can also mark lack of fusion between them. Measure the group as a group, note the alignment, and use the aligned porosity rule if the standard has one.\u003c/p>\u003cp>\u003cstrong>A faint line that comes and goes.\u003c/strong> Move your head, change the light level, and use the magnifier last. If it might be a crack, treat it as unresolved. A crack shows only when enough of its depth lies along the beam. As a simple illustration, a flaw 0.20 in. deep tilted 10 degrees from the beam is spread sideways by about 0.035 in. (0.20 x sin 10 degrees). A tight crack spread over that width gives almost no contrast. Another exposure angle or an \u003ca href=\"/methods/ultrasonic-testing\">ultrasonic\u003c/a> scan asks a better question than a longer stare.\u003c/p>"
    },
    {
      "heading": "Measure, judge, and write it so another reader agrees",
      "html": "\u003cp>Measure length on the film with a transparent scale. Correct it only if your procedure says how, since the image is slightly enlarged. Width on the film is not depth in the metal. Darkness suggests depth, but density alone is not a depth measurement unless a calibrated technique was used.\u003c/p>\u003cp>Then open the acceptance standard. It may set limits by type, by length, by total length in a stated length of weld, and by spacing. Work through each one. An example with invented limits shows why: three slag lines of 0.20, 0.25 and 0.15 in. may each be shorter than a 0.33 in. limit. Together they make 0.60 in. If the total allowed in that length were 0.50 in., the weld would fail on the sum.\u003c/p>\u003cul>\u003cli>Film number, weld, location marker interval and exposure number\u003c/li>\u003cli>Densities at IQI, lightest and darkest weld areas\u003c/li>\u003cli>IQI type, required and seen\u003c/li>\u003cli>Each indication: type, distance from marker, length, and position across the weld\u003c/li>\u003cli>Artifacts noted and how they were identified\u003c/li>\u003cli>Accept or reject, with the paragraph used\u003c/li>\u003cli>Unresolved items and what was asked for\u003c/li>\u003cli>Interpreter's name, level, date and signature\u003c/li>\u003c/ul>\u003cp>Write \"slag, 0.25 in. long, 3.1 in. from marker 2, left of root\" and a second reader can put a finger on it. Write \"minor slag\" and that reader starts again.\u003c/p>\u003cp>A rejected area needs its position transferred to the weld, on the correct side of the correct joint. Film can be turned over by accident, so use the markers and not your memory of left and right. After repair, the new film is read beside the old one.\u003c/p>"
    },
    {
      "heading": "Limits every film reader should state",
      "html": "\u003cp>Radiography gives a shadow. It shows that something is there and where it lies in two directions, but not how deep it is in the wall. It is strong on porosity, slag and missing metal. It is weak on tight planar flaws that do not line up with the beam. A clean film means no rejectable image was seen on a film of proven quality. It does not mean the weld has no cracks.\u003c/p>\u003cp>Say so when someone asks for more. If a planar flaw is the concern, use the \u003ca href=\"/guides/surface-or-volumetric-ndt-question-map\">question map\u003c/a> to pick a second method. The \u003ca href=\"/methods/radiographic-testing\">radiographic testing overview\u003c/a> covers sources, exposure and radiation safety, which only licensed and trained people may handle.\u003c/p>\u003cp>What happens to a weld in service is a separate decision. The interpreter reports against the criterion. The owner's engineer decides what an old flaw means for equipment already running.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "What film density is acceptable for weld radiographs?",
      "a": "Public summaries of ASME Section V, Article 2 give a minimum of 1.8 for X-ray and 2.0 for gamma ray on single film, with a maximum of 4.0. The weld must also stay within minus 15 and plus 30 percent of the density at the IQI."
    },
    {
      "q": "Are cracks always dark on film?",
      "a": "When they show, yes, because metal is missing along the crack. Many tight cracks do not show at all, as they are not lined up with the beam."
    },
    {
      "q": "How do I tell lack of fusion from slag?",
      "a": "Look at the edges and the position. Lack of fusion tends to be thin and straight along the bevel. Slag is usually wider, with ragged edges. The two often occur together, so describe what you see."
    },
    {
      "q": "What does a light letter B on the film mean?",
      "a": "It means radiation scattered back from behind reached the film. A light B on a darker background is normally a reason to reject the film. A dark B is not, by itself."
    },
    {
      "q": "Can I accept a film with a scratch across the weld?",
      "a": "Not in the scratched area, unless a second film from the same exposure shows that area clearly. Otherwise the scratch could be hiding an indication."
    },
    {
      "q": "Does the same reading order work for digital images?",
      "a": "The order does: prove the image, then read it. The quality checks differ, and contrast or zoom settings can hide or create features, so view the original data under the approved settings."
    }
  ],
  "references": [
    {
      "label": "National Certified Pipe Welding Bureau: radiograph interpretation guide",
      "url": "https://mcaa.org/ncpwb/wp-content/uploads/sites/4/2016/07/NCPWB-TR-RadiographInterpretation.pdf"
    },
    {
      "label": "US NRC: NDE Technology and Codes Student Manual, classification and interpretation of indications",
      "url": "https://www.nrc.gov/docs/ML1214/ML12146A174.pdf"
    },
    {
      "label": "Iowa State University: radiography",
      "url": "https://dev-nde.engineering.iastate.edu/NDETechniques/Radiography/index.xhtml"
    },
    {
      "label": "NASA: Radiography training handbook, volume IV, making a radiograph",
      "url": "https://ntrs.nasa.gov/api/citations/19680019315/downloads/19680019315.pdf"
    },
    {
      "label": "ASME: BPVC Section V, Nondestructive Examination",
      "url": "https://www.asme.org/codes-standards/find-codes-standards/bpvc-section-v-nondestructive-examination"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-knowledge-hub.vercel.app/guides/practical-rt-film-interpretation-from-density-to-defect" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-knowledge-hub.vercel.app/guides/practical-rt-film-interpretation-from-density-to-defect", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
