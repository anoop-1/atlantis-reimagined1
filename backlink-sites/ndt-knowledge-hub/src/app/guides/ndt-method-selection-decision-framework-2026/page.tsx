// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-knowledge-hub",
  "path": "/guides/ndt-method-selection-decision-framework-2026",
  "title": "NDT Method Selection: A Decision Framework for Engineers",
  "description": "Choose an NDT method from the damage, not the brochure. Five gates, a method comparison table, three worked choices and a record of your decision.",
  "h1": "NDT Method Selection Decision Framework for Inspection Engineers",
  "summary": "Start with the flaw that would matter, not with a method. State its type, depth, direction and smallest size of concern. Then pass each candidate method through five gates: physics, material and geometry, access and condition, proof of performance, and the use of the result. Methods that fail a gate drop out. Choose among the survivors, and write down what the chosen one will miss.",
  "offer": "consulting",
  "handoff": "Ask for independent Level III input when the damage mechanism is uncertain, when two methods must be compared on a mock-up, or when a contractor proposes to replace the method the code or the owner's plan names.",
  "related": [
    "/guides/surface-or-volumetric-ndt-question-map",
    "/guides/method-limitations-stakeholder-question-record",
    "/guides/reading-ut-a-scans-without-getting-fooled"
  ],
  "sections": [
    {
      "heading": "The question to settle before any method is named",
      "html": "\u003cp>This framework is written for an inspection engineer who must put a method on a work scope and defend it later. The usual starting point, \"should this be UT or RT?\", is the second question. The first one is about the flaw.\u003c/p>\u003cp>Write one sentence with five blanks: \u003cem>The examination needs to find\u003c/em> [type of flaw], \u003cem>starting at\u003c/em> [surface or depth], \u003cem>lying\u003c/em> [direction], \u003cem>in\u003c/em> [material and thickness], \u003cem>of at least\u003c/em> [size].\u003c/p>\u003cp>Here is a filled-in example: \"The examination needs to find cracks starting at the inside weld toe, running along the weld, in 0.75 in. carbon steel, of at least 0.08 in. depth.\" That sentence has already ruled out half the methods. It also tells a contractor what to demonstrate.\u003c/p>\u003cp>If the size blank cannot be filled, stop there. The size that matters comes from the acceptance standard, or from the owner's engineer working on the strength of the part. An examiner cannot supply it. With no size, every method looks good enough.\u003c/p>"
    },
    {
      "heading": "Five gates, in order",
      "html": "\u003cp>Take every candidate through the gates one at a time. The order saves work, because the cheap questions come first.\u003c/p>\u003col>\u003cli>\u003cstrong>Physics.\u003c/strong> Does this flaw disturb the thing the method measures? A tight crack hardly changes the thickness of metal an X-ray crosses. It changes a sound path a great deal.\u003c/li>\u003cli>\u003cstrong>Material and geometry.\u003c/strong> Is the metal magnetic, conductive, coarse-grained? Is there room for the beam to reach the flaw at a useful angle?\u003c/li>\u003cli>\u003cstrong>Access and condition.\u003c/strong> One side or both? Coated, hot, insulated, wet? Can people be cleared away?\u003c/li>\u003cli>\u003cstrong>Proof.\u003c/strong> Has this technique, with this kind of equipment and people, found this kind of flaw on a realistic sample?\u003c/li>\u003cli>\u003cstrong>Use of the result.\u003c/strong> Will the output answer the decision? A yes or no, a length, a depth and a trend are four different products.\u003c/li>\u003c/ol>\u003cp>A method that fails a gate is out, however familiar it is. If all of them fail, the scope is wrong, not the methods. Change the access, the timing or the size asked for, and start again.\u003c/p>"
    },
    {
      "heading": "What each common method senses, and what defeats it",
      "html": "\u003cp>The table is a first filter for gates one and two. It draws on a comparison in a US Air Force funded damage tolerance handbook and on common practice. It deliberately leaves out detection sizes. That handbook warns that the crack sizes in its own comparison hold only for well-trained inspectors in good production settings.\u003c/p>\u003ctable>\u003ccaption>Method filter for metals\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>What it senses\u003c/th>\u003cth>Good match\u003c/th>\u003cth>Poor match\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Visual (VT)\u003c/td>\u003ctd>Light from the surface\u003c/td>\u003ctd>Shape, size, corrosion, open flaws\u003c/td>\u003ctd>Anything below the surface or hidden by a coating\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrant (PT)\u003c/td>\u003ctd>Liquid held in an open flaw\u003c/td>\u003ctd>Surface cracks in non-porous metal of any type\u003c/td>\u003ctd>Filled, smeared or painted-over cracks; porous surfaces\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic particle (MT)\u003c/td>\u003ctd>Leakage of magnetic field\u003c/td>\u003ctd>Fine surface cracks in ferritic steel, some just below\u003c/td>\u003ctd>Austenitic stainless, aluminium; cracks along the field\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Eddy current (ET)\u003c/td>\u003ctd>Change in induced current\u003c/td>\u003ctd>Tubing, surface cracks through thin coatings\u003c/td>\u003ctd>Deep flaws; parts where geometry and lift-off swamp the signal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ultrasonic (UT)\u003c/td>\u003ctd>Reflected or diffracted sound\u003c/td>\u003ctd>Planar flaws, thickness, depth\u003c/td>\u003ctd>Coarse grain, rough or tiny parts, flaws edge-on to the beam\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Radiographic (RT)\u003c/td>\u003ctd>Difference in material crossed\u003c/td>\u003ctd>Porosity, slag, missing metal, castings\u003c/td>\u003ctd>Tight cracks not lined up with the beam; depth is not given\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Notice the \"poor match\" column for each volumetric method. UT and RT fail for different reasons. RT needs the flaw in line with the beam. UT needs it more or less square to the beam. That is why the two are often described as complementary, and why swapping one for the other is a change of question.\u003c/p>"
    },
    {
      "heading": "Asking for proof without being fooled by a number",
      "html": "\u003cp>Sales literature likes a single probability of detection. The number means little without its conditions. Guidance prepared by Pacific Northwest National Laboratory for the US nuclear regulator explains that detection curves depend on the flaws in the sample set and on how false calls are treated. Data sets built in different ways can disagree.\u003c/p>\u003cp>So ask for the conditions, not the headline.\u003c/p>\u003cul>\u003cli>What flaws were in the samples: real cracks, implanted ones, or machined notches? A notch is wider and easier.\u003c/li>\u003cli>Did the samples match the job in thickness, material, weld shape and surface?\u003c/li>\u003cli>Were the examiners told that flaws were present?\u003c/li>\u003cli>How many calls were made on clean metal?\u003c/li>\u003cli>Was it the same procedure, probe and software that will come to site?\u003c/li>\u003c/ul>\u003cp>Comparisons between methods need the same care. A study for the US regulator, NUREG/CR-7204, reviewed replacing radiography with ultrasonics on carbon steel piping welds. Phased array UT found all but very small volumetric flaws, and did much better than standard radiography on planar flaws. The report also says that telling one flaw type from another leaned on the operator's experience, and that radiography may have an edge there. It names the lack of performance demonstration standards as a gap. A fair summary is \"better for planar flaws, under these conditions, with qualified people\". It is not \"UT beats RT\".\u003c/p>"
    },
    {
      "heading": "Worked choice 1: toe cracks under paint",
      "html": "\u003cp>These three cases are invented to show the reasoning. They are not recommendations for a particular asset.\u003c/p>\u003cp>\u003cstrong>The need.\u003c/strong> A ferritic steel bracket carries a cyclic load. Fatigue cracks are expected at the outside weld toe, running along it. The toe is painted. The smallest length of concern set by the engineer is 0.25 in.\u003c/p>\u003ctable>\u003ccaption>Case 1 through the gates\u003c/caption>\u003cthead>\u003ctr>\u003cth>Candidate\u003c/th>\u003cth>Physics\u003c/th>\u003cth>Material and shape\u003c/th>\u003cth>Access and condition\u003c/th>\u003cth>Outcome\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>VT\u003c/td>\u003ctd>Weak on tight cracks\u003c/td>\u003ctd>Fine\u003c/td>\u003ctd>Paint hides them\u003c/td>\u003ctd>First look only\u003c/td>\u003c/tr>\u003ctr>\u003ctd>PT\u003c/td>\u003ctd>Good if open\u003c/td>\u003ctd>Fine\u003c/td>\u003ctd>Needs bare metal\u003c/td>\u003ctd>Possible after stripping\u003c/td>\u003c/tr>\u003ctr>\u003ctd>MT\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>Magnetic steel suits it\u003c/td>\u003ctd>Thick paint reduces sensitivity\u003c/td>\u003ctd>Preferred on bare or thinly coated toe, as the procedure allows\u003c/td>\u003c/tr>\u003ctr>\u003ctd>ET\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>Weld toe shape adds noise\u003c/td>\u003ctd>Can work through thin paint\u003c/td>\u003ctd>Worth a trial if stripping is a problem\u003c/td>\u003c/tr>\u003ctr>\u003ctd>RT\u003c/td>\u003ctd>Poor, the crack may not line up\u003c/td>\u003ctd>Fine\u003c/td>\u003ctd>Two-sided access and clearance\u003c/td>\u003ctd>Rejected at gate one\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The decision turns on paint. If the coating can come off, MT is the simple answer, with the field applied across the toe and then in a second direction. If it cannot, a weld ET technique proved on a painted sample of the same shape earns its place. RT is not a \"stronger\" choice here. It asks about missing metal, and there is hardly any missing.\u003c/p>"
    },
    {
      "heading": "Worked choice 2: wall loss inside an elbow",
      "html": "\u003cp>\u003cstrong>The need.\u003c/strong> A 6 in. carbon steel elbow may be thinning by erosion. The damage is local, on the inside of the outer bend. The minimum thickness and the smallest pit of concern are set by the owner.\u003c/p>\u003cp>All the crack methods drop out at gate one. PT and MT look at the outside surface. The candidates are spot thickness readings, a scanned thickness map, and profile or density radiography.\u003c/p>\u003cp>The real choice is about coverage. Suppose the area at risk is 8 in. by 6 in. and readings are taken on a 2 in. grid, counting both edges. That is 5 by 4, or 20 points. A pit 0.5 in. across can sit between points and never be touched. Tightening the grid to 0.5 in. gives 17 by 13, or 221 points. At that density a scanned map is usually the more sensible tool, because it also shows the shape of the loss.\u003c/p>\u003ctable>\u003ccaption>Case 2: what each output lets the engineer do\u003c/caption>\u003cthead>\u003ctr>\u003cth>Output\u003c/th>\u003cth>Supports\u003c/th>\u003cth>Does not support\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>20 spot readings\u003c/td>\u003ctd>A general thinning trend, if the points are repeated\u003c/td>\u003ctd>A claim that no local pit is present\u003c/td>\u003c/tr>\u003ctr>\u003ctd>221 hand readings\u003c/td>\u003ctd>A coarse picture of local loss\u003c/td>\u003ctd>Exact repeat positions, unless the grid is marked well\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scanned map with position data\u003c/td>\u003ctd>Minimum value, location and shape of the thin area\u003c/td>\u003ctd>A rate, until a second map exists\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Profile radiograph\u003c/td>\u003ctd>Wall at the edge of the pipe image\u003c/td>\u003ctd>The wall at every angle around the pipe\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The outcome depends on the question in gate five. A trend needs repeatable points. A search needs coverage. A plan that asks for \"UT\" without saying which will get whichever is quicker.\u003c/p>"
    },
    {
      "heading": "Worked choice 3: a repair weld with one free side",
      "html": "\u003cp>\u003cstrong>The need.\u003c/strong> A 1.5 in. thick ferritic butt weld has been repaired. The concern is lack of side-wall fusion, which is planar and lies along the bevel. Only one plate is free. A nozzle blocks the other side. The construction code names the examination method for the original weld.\u003c/p>\u003cp>Gate zero applies here: is there a choice at all? If the code or contract names RT, moving to UT needs the route that document provides, and the owner's agreement. Settle that in writing before arguing about physics.\u003c/p>\u003cp>Assume a substitution is allowed. UT suits a planar flaw on the bevel, if the beam can strike it nearly square. For a 30 degree bevel, a 60 degree beam on the first or second leg meets one fusion face well. From one side only, the far face and the near face are reached on different legs, and the nozzle may cut the travel short. Draw the beam on the real cross-section before promising coverage.\u003c/p>\u003cul>\u003cli>If the sketch shows full coverage of both faces, UT with a demonstrated procedure is the lead choice.\u003c/li>\u003cli>If part of one face cannot be reached, say so, and look at grinding the cap flush so the probe can cross it.\u003c/li>\u003cli>Add MT on the surface in either case. UT is not at its strongest right at the scanning surface.\u003c/li>\u003cli>If RT is retained, record that a side-wall flaw off the beam direction may leave no clear image.\u003c/li>\u003c/ul>\u003cp>The sketch decides this one. No table can.\u003c/p>"
    },
    {
      "heading": "Combining methods without paying twice for one answer",
      "html": "\u003cp>Two methods are worth having when their blind spots differ. Two methods with the same blind spot give comfort and little else.\u003c/p>\u003ctable>\u003ccaption>Pairings and what the second method adds\u003c/caption>\u003cthead>\u003ctr>\u003cth>Pair\u003c/th>\u003cth>What the second adds\u003c/th>\u003cth>Weak reason to pair\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>VT then MT\u003c/td>\u003ctd>Tight cracks the eye cannot see\u003c/td>\u003ctd>\"The form has two boxes\"\u003c/td>\u003c/tr>\u003ctr>\u003ctd>MT then UT\u003c/td>\u003ctd>Flaws below the surface\u003c/td>\u003ctd>Using UT to confirm the length of a surface crack already seen\u003c/td>\u003c/tr>\u003ctr>\u003ctd>RT and UT on the same weld\u003c/td>\u003ctd>Planar flaws beside volumetric ones\u003c/td>\u003ctd>Averaging two results that disagree\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Screening then detailed UT\u003c/td>\u003ctd>Speed over long lengths, then measurement\u003c/td>\u003ctd>Treating the screening result as a thickness\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Set the rule for disagreement before the work begins. If one method reports a flaw and the other does not, the finding stands until somebody explains it. \"Two out of three\" is not an engineering argument, because the methods are not voting on the same question.\u003c/p>"
    },
    {
      "heading": "The one-page decision record",
      "html": "\u003cp>Someone will ask in five years why PT was used and not ET. Give them one page. These entries are enough.\u003c/p>\u003col>\u003cli>The flaw sentence with its five blanks filled, and who supplied the size.\u003c/li>\u003cli>Codes, contracts or plans that fix or limit the method.\u003c/li>\u003cli>Candidates considered, and the gate at which each one fell.\u003c/li>\u003cli>The chosen technique, with procedure number and revision.\u003c/li>\u003cli>Evidence that it works: sample description, date, result, and who witnessed it.\u003c/li>\u003cli>What it will not find, in plain words.\u003c/li>\u003cli>Areas that cannot be reached, and what is being done about them.\u003c/li>\u003cli>What triggers a review: new damage, a change of process conditions, or a missed flaw.\u003c/li>\u003c/ol>\u003cp>Entry six is the one that gets left out. A statement such as \"will not detect cracks across the weld\" is uncomfortable to sign. It is also what stops the next person from reading a clean report as proof of a sound part. Record it even if a second method covers the gap.\u003c/p>\u003cp>A finding needs a path as well. Name who receives it, how quickly, and who may rule on it. The examiner describes the flaw. Whether equipment stays in service is for the owner's authorized inspector or engineer.\u003c/p>"
    },
    {
      "heading": "Mistakes that this framework is meant to stop",
      "html": "\u003cul>\u003cli>\u003cstrong>Choosing by habit.\u003c/strong> The site has always used PT, so a magnetic steel weld gets PT. MT may be faster and can show flaws just below the surface.\u003c/li>\u003cli>\u003cstrong>Choosing by equipment.\u003c/strong> A new phased array set exists, so it must be used. Gate four asks what it has been shown to find.\u003c/li>\u003cli>\u003cstrong>Confusing record with result.\u003c/strong> A stored image is useful. It does not make the method sensitive to the flaw you care about.\u003c/li>\u003cli>\u003cstrong>Forgetting timing.\u003c/strong> Examining a crack-prone steel before any hold period ends can give a clean result on a weld that cracks the next day.\u003c/li>\u003cli>\u003cstrong>Leaving out people.\u003c/strong> Certification must match the method and technique. A thickness qualification does not cover weld scanning unless the employer's written practice says so.\u003c/li>\u003c/ul>\u003cp>For a quicker first sort between surface and through-wall questions, use the \u003ca href=\"/guides/surface-or-volumetric-ndt-question-map\">question map\u003c/a>. To explain a method's limits to a manager, use the \u003ca href=\"/guides/method-limitations-stakeholder-question-record\">stakeholder question record\u003c/a>. Descriptions of each technique are under \u003ca href=\"/methods\">methods\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "What is the first step in choosing an NDT method?",
      "a": "Describe the flaw: its type, where it starts, which way it lies, the material and the smallest size that matters. A method can only be judged against that description."
    },
    {
      "q": "Which method is better for welds, UT or RT?",
      "a": "Neither in general. UT suits planar flaws such as cracks and lack of fusion. RT shows volumetric flaws such as porosity and slag well. The code, access and flaw of concern decide."
    },
    {
      "q": "Can I replace radiography with ultrasonics to avoid clearing the area?",
      "a": "Only if the governing code and the owner allow it, and usually with conditions on procedure, equipment, people and recorded data. Convenience alone is not a basis."
    },
    {
      "q": "Who decides the smallest flaw size to look for?",
      "a": "The acceptance standard or the owner's engineer. The Level III then says whether a technique can find that size and what demonstration would show it."
    },
    {
      "q": "Is one probability of detection figure enough to pick a method?",
      "a": "No. The figure depends on the samples, the flaw types, the examiners and the way false calls were counted. Ask for those conditions and compare them with your job."
    },
    {
      "q": "How often should a method choice be reviewed?",
      "a": "Review it when something changes: a new damage mechanism, a different material, a changed procedure, or a flaw found later that the examination should have seen."
    }
  ],
  "references": [
    {
      "label": "US NRC: NUREG/CR-7204, applying ultrasonic testing in lieu of radiography",
      "url": "https://www.nrc.gov/reading-rm/doc-collections/nuregs/contract/cr7204/index.html"
    },
    {
      "label": "Pacific Northwest National Laboratory for US NRC: guidance on probability of detection",
      "url": "https://www.nrc.gov/docs/ML2216/ML22166A038.pdf"
    },
    {
      "label": "Damage Tolerance Design Handbook: comparison of NDI methods",
      "url": "https://afgrow.net/applications/DTDHandbook/Sections/page3_1_1_9.aspx"
    },
    {
      "label": "US NRC: NDE Technology and Codes Student Manual, classification and interpretation of indications",
      "url": "https://www.nrc.gov/docs/ML1214/ML12146A174.pdf"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-knowledge-hub.vercel.app/guides/ndt-method-selection-decision-framework-2026" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-knowledge-hub.vercel.app/guides/ndt-method-selection-decision-framework-2026", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
