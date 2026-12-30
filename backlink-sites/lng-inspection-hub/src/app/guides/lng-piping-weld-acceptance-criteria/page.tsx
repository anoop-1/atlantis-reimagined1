// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "lng-inspection-hub",
  "path": "/guides/lng-piping-weld-acceptance-criteria",
  "title": "LNG Piping Weld Acceptance Criteria Under ASME B31.3 Explained",
  "description": "Which weld limits apply to LNG piping: fluid service, extent of examination, a dated reinforcement table, progressive sampling sums and cold-service checks.",
  "h1": "LNG piping weld acceptance criteria: ASME B31.3 in cold service",
  "summary": "LNG process piping is usually judged to ASME B31.3, using the column of its acceptance table that matches the fluid service and the examination method. Low temperature adds toughness proof for the plate, weld and welding procedure. It does not automatically tighten the flaw limits. Extra limits come from the LNG code named in the contract, the owner’s specification or an engineering assessment.",
  "offer": "consulting",
  "handoff": "A Level III review helps when radiographs and ultrasonic results disagree, when an ultrasonic procedure must be written for austenitic welds, or when the project documents give two limits for one weld. Send the line list, specification and examples.",
  "faq": [
    {
      "q": "Does ASME B31.3 have a separate acceptance table for LNG?",
      "a": "There is no table headed LNG. The limits follow fluid service, weld type and method. LNG codes and owner specifications may then add examination extent, toughness needs or tighter limits."
    },
    {
      "q": "Are flaw limits stricter because the pipe is cold?",
      "a": "Not automatically. Cold service mainly adds proof of toughness for pipe, filler and procedure. A project may still set lower flaw limits, and those apply if they are in the contract."
    },
    {
      "q": "Can ultrasonic testing replace radiography on LNG pipe welds?",
      "a": "B31.3 allows ultrasonic examination as an alternative in defined conditions, but the contract must accept it. The procedure should be proved on austenitic weld blocks of the same thickness, with the known blind zones reported."
    },
    {
      "q": "What happens when one weld in a sample fails?",
      "a": "The code requires more welds from the same lot to be examined, in steps that can end in full examination. The number at each step comes from the edition in the contract."
    },
    {
      "q": "Is lack of fusion ever accepted?",
      "a": "The rules vary by service group and weld type, so check the table before answering. Many owner specifications do not accept it at all in cryogenic lines. A confirmed plane of any size should be sized and reviewed, not renamed as slag."
    },
    {
      "q": "Who may accept a weld outside the limits?",
      "a": "Not the examiner. Workmanship rejects are repaired or replaced, unless the owner’s engineer accepts them by a documented assessment that the code and contract allow."
    }
  ],
  "related": [
    "/guides/fabrication-in-service-evidence-lng-handover",
    "/guides/cryogenic-tank-inspection-9-percent-nickel-steel",
    "/guides/lng-loading-arm-inspection-program",
    "/tools/lng-inspection-package-boundaries"
  ],
  "references": [
    {
      "label": "Los Alamos National Laboratory welding standard: ASME B31.3 examination and acceptance (2006)",
      "url": "https://engstandards.lanl.gov/esm/welding/vol2/WFP%202-01-Att-2-R1.pdf"
    },
    {
      "label": "49 CFR Part 193, federal safety standards for LNG facilities",
      "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-D/part-193"
    }
  ],
  "sections": [
    {
      "heading": "Find the right limit in five steps",
      "html": "\u003cp>This is written for the welding or NDT coordinator who has a stack of reports for stainless LNG lines and has been asked a plain question: accept or repair? The answer depends on paperwork as much as on the image. Work through these steps in order.\u003c/p>\n\u003col>\n\u003cli>\u003cstrong>Contract edition.\u003c/strong> Find the exact edition of ASME B31.3 in the contract. A later edition on someone’s desk does not apply unless it has been adopted.\u003c/li>\n\u003cli>\u003cstrong>Fluid service.\u003c/strong> Read the service category from the line list. The designer and owner set it; the inspector does not.\u003c/li>\n\u003cli>\u003cstrong>Weld type.\u003c/strong> Decide whether the joint is a girth butt weld, longitudinal weld, fillet, socket weld or branch connection.\u003c/li>\n\u003cli>\u003cstrong>Examination method.\u003c/strong> Visual limits and radiographic limits are listed separately. Some flaws appear in both, others in only one.\u003c/li>\n\u003cli>\u003cstrong>Overlay.\u003c/strong> Check the LNG code, such as NFPA 59A or EN 1473 with its supporting piping rules, and the owner’s specification for anything tighter. For US facilities, 49 CFR Part 193 brings NFPA 59A into the rules by reference.\u003c/li>\n\u003c/ol>\n\u003cp>Write the results of the five steps at the top of the weld inspection plan. Most disputes over a film turn out to be disputes over step two or step five.\u003c/p>"
    },
    {
      "heading": "Fluid service decides the column",
      "html": "\u003cp>B31.3 groups piping by the hazard of the contents and how hard the pipe is worked. The acceptance table has separate columns because a small cooling water line and a cyclic hydrocarbon line do not carry the same risk.\u003c/p>\n\u003ctable>\u003ccaption>How the B31.3 service groups relate to LNG lines\u003c/caption>\u003cthead>\u003ctr>\u003cth>Group\u003c/th>\u003cth>Plain meaning\u003c/th>\u003cth>Typical LNG plant use\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Normal fluid service\u003c/td>\u003ctd>The default for process lines\u003c/td>\u003ctd>Most LNG rundown, send-out, boil-off and vapour return lines\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Severe cyclic conditions\u003c/td>\u003ctd>Lines where repeated bending or thermal strain governs the design\u003c/td>\u003ctd>Only where the stress engineer says so, for instance some lines with frequent cooldown\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Category D\u003c/td>\u003ctd>Low-hazard fluid, limited pressure and temperature\u003c/td>\u003ctd>Utility water or air, never the LNG itself\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Category M\u003c/td>\u003ctd>Highly toxic fluid with exposure risk\u003c/td>\u003ctd>Not normal for LNG; may appear for some feed gas treatment streams\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>High pressure\u003c/td>\u003ctd>Designed to a separate chapter by owner’s choice\u003c/td>\u003ctd>Rare; confirm on the line list\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>A loading line that is cooled for each ship and then left to warm deserves a direct question to the stress engineer: has the cycle count been checked, and is this line “severe cyclic”? If the answer changes after welding, the examination extent and limits can change with it, and completed joints may need more work.\u003c/p>"
    },
    {
      "heading": "Flaw types and how they are judged",
      "html": "\u003cp>The table below explains the logic without repeating numbers that vary by service column and edition. Take the figures from the contract copy.\u003c/p>\n\u003ctable>\u003ccaption>Reading a weld flaw in an austenitic LNG line\u003c/caption>\u003cthead>\u003ctr>\u003cth>Flaw\u003c/th>\u003cth>How the code treats it in general\u003c/th>\u003cth>Best seen by\u003c/th>\u003cth>Cold-service comment\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Crack\u003c/td>\u003ctd>Not accepted\u003c/td>\u003ctd>Penetrant if open to the surface; ultrasonic if buried\u003c/td>\u003ctd>Find the cause before repair; crater cracks are common in stainless welds\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Lack of fusion\u003c/td>\u003ctd>Tightly restricted; rules differ by service and weld type\u003c/td>\u003ctd>Ultrasonic on the bevel\u003c/td>\u003ctd>Radiography can miss it when the plane lies across the beam\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Incomplete penetration\u003c/td>\u003ctd>Limited by depth and length, or not accepted\u003c/td>\u003ctd>Radiography, internal visual\u003c/td>\u003ctd>Creates a crevice and a stress raiser at the root\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Porosity and slag\u003c/td>\u003ctd>Limited by size, spacing and total within a length\u003c/td>\u003ctd>Radiography\u003c/td>\u003ctd>Often reveals poor gas cover or cleaning, which also affects toughness\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Undercut\u003c/td>\u003ctd>Limited by depth\u003c/td>\u003ctd>Visual with a depth gauge\u003c/td>\u003ctd>Matters more on thin schedule 10S pipe\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Root concavity\u003c/td>\u003ctd>Accepted if total joint thickness is kept\u003c/td>\u003ctd>Radiography, internal camera\u003c/td>\u003ctd>Compare film density with adjacent pipe\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Excess root or cap metal\u003c/td>\u003ctd>Limited by height for the wall thickness\u003c/td>\u003ctd>Visual, profile gauge\u003c/td>\u003ctd>Internal excess can disturb flow near pumps and meters\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>A report that says “linear indication, reject” is not finished. It should name the flaw, give length and location, and quote the table column used.\u003c/p>"
    },
    {
      "heading": "A worked check on wall, reinforcement and undercut",
      "html": "\u003cp>A welding standard published by Los Alamos National Laboratory in 2006 sets out B31.3 visual limits of that time. It is useful as an example because the figures can be read freely. Confirm each one against your own edition.\u003c/p>\n\u003ctable>\u003ccaption>Weld reinforcement height in the 2006 laboratory standard\u003c/caption>\u003cthead>\u003ctr>\u003cth>Nominal wall\u003c/th>\u003cth>Limit, inch\u003c/th>\u003cth>Limit, mm\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Up to 1/4 in (6.4 mm)\u003c/td>\u003ctd>1/16\u003c/td>\u003ctd>1.6\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Over 1/4 to 1/2 in (12.7 mm)\u003c/td>\u003ctd>1/8\u003c/td>\u003ctd>3.2\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Over 1/2 to 1 in (25.4 mm)\u003c/td>\u003ctd>5/32\u003c/td>\u003ctd>4.0\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Over 1 in\u003c/td>\u003ctd>3/16\u003c/td>\u003ctd>4.8\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003ch3>Example: 10-inch schedule 10S line\u003c/h3>\n\u003cp>The nominal wall is 4.19 mm, so the first row applies and the cap may stand no more than 1.6 mm above the pipe. The inspector measures 1.4 mm on the cap and 0.5 mm of undercut on one side.\u003c/p>\n\u003cp>The same document limits undercut to 1/32 inch, or 0.79 mm, and adds that it must not cut into the minimum required wall. The measured 0.5 mm is below the depth figure. But on this thin pipe, 0.5 mm is 0.5 ÷ 4.19 = 12% of the wall. On a 12.7 mm wall it would be only 4%. Acceptance tables and specifications often cap undercut as a share of wall thickness as well, and the smaller of the two values rules. The report should show both sums.\u003c/p>\n\u003cp>Now add the mill tolerance. If the pipe can be 12.5% under nominal, the wall could be 4.19 × 0.875 = 3.67 mm before any undercut. Less 0.5 mm, that leaves 3.17 mm. The designer’s minimum wall is then the number to compare with, not the nominal size on the drawing.\u003c/p>"
    },
    {
      "heading": "Extent of examination and progressive sampling",
      "html": "\u003cp>Accepting one weld is not the same as accepting a lot. For normal fluid service, B31.3 has long used random examination of a small share of welds, with more examined if a fault appears. The 2006 laboratory document describes a 5% sample of each welder’s welds in a lot, with two more examined after a reject.\u003c/p>\n\u003ch3>Example: one reject in a lot of 60\u003c/h3>\n\u003cp>Assume 60 girth welds by one welder, treated as one lot. The example uses a 5% start and two further welds for each failure. Check the number at every step in the contract edition, because project rules can differ.\u003c/p>\n\u003cul>\n\u003cli>First sample: 60 × 0.05 = 3 welds. One fails.\u003c/li>\n\u003cli>Second step: two more welds of the same kind, by the same welder, are examined for that failure.\u003c/li>\n\u003cli>If both pass, repair and re-examine the failed weld, and accept the lot. Total looked at: 5 of 60, or 8.3%.\u003c/li>\n\u003cli>If one of the two fails, two more are examined for it. The total becomes 7 of 60, or 11.7%.\u003c/li>\n\u003cli>If either of those fails, the whole lot is examined or replaced as the rule requires.\u003c/li>\n\u003c/ul>\n\u003cp>Define the lot before welding starts. A lot formed after the results are known can be drawn to dilute a poor welder. Also decide who picks the samples. If the fabricator chooses, tie-ins and awkward positions tend to be left out.\u003c/p>\n\u003cp>Flammable cryogenic service commonly has a higher examination percentage than this base level, set by the LNG code or by the owner. Many projects ask for every LNG butt weld to be volumetrically examined. Treat the B31.3 percentage as a floor and read the overlay.\u003c/p>"
    },
    {
      "heading": "What cold service really adds",
      "html": "\u003cp>Austenitic stainless steels such as 304L and 316L stay ductile at LNG temperature. The weld metal is usually the weaker partner in toughness, since it contains some ferrite and more oxygen than the pipe. The B31.3 rules therefore look at base metal, weld metal and heat-affected zone, and call for impact tests in defined cases. Those tests belong to the procedure qualification and filler batch, before the first production weld.\u003c/p>\n\u003cp>At the weld, the inspector should confirm:\u003c/p>\n\u003cul>\n\u003cli>the welding procedure is qualified for the minimum design metal temperature on the line list;\u003c/li>\n\u003cli>the filler heat or batch matches the tested one, where the project requires batch tests;\u003c/li>\n\u003cli>ferrite readings fall inside the project’s range, with neither too little to resist hot cracking nor so much that toughness suffers;\u003c/li>\n\u003cli>interpass temperature and heat input were recorded for each welder;\u003c/li>\n\u003cli>back purge oxygen was low enough to avoid a coarse, oxidised root.\u003c/li>\n\u003c/ul>\n\u003cp>Shrinkage matters as well. Stainless pipe contracts by roughly 3 mm for each metre when cooled from room temperature to LNG temperature. A 40 m straight run shortens by about 120 mm. If a loop or bellows does not take that movement, the welds next to anchors see the strain. A weld that passed its film can still leak after cooldown because of a support error.\u003c/p>"
    },
    {
      "heading": "Choosing between radiography and ultrasonic testing",
      "html": "\u003cp>Thin stainless pipe is an awkward case for both methods. Radiography gives a clear picture of porosity, slag and root shape on a 4 mm wall. Ultrasonic testing has very little wall to work with, and coarse weld grains scatter the beam. On thicker headers the balance shifts, and ultrasonic testing becomes the better way to find lack of fusion and to measure flaw height.\u003c/p>\n\u003ctable>\u003ccaption>Method choice by joint\u003c/caption>\u003cthead>\u003ctr>\u003cth>Joint\u003c/th>\u003cth>First choice\u003c/th>\u003cth>Second look\u003c/th>\u003cth>Known blind spot\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Thin girth weld, both sides free\u003c/td>\u003ctd>Radiography\u003c/td>\u003ctd>Penetrant on the cap, camera on the root\u003c/td>\u003ctd>Fine lack of side-wall fusion\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Thicker girth weld\u003c/td>\u003ctd>Phased array with angled longitudinal waves, on a proven procedure\u003c/td>\u003ctd>Radiography on selected welds\u003c/td>\u003ctd>Zone just under the probe surface\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pipe to valve or cast fitting\u003c/td>\u003ctd>Radiography\u003c/td>\u003ctd>One-sided ultrasonic scan from the pipe\u003c/td>\u003ctd>Cast side is noisy and geometry limits angles\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Socket and fillet welds\u003c/td>\u003ctd>Visual plus penetrant\u003c/td>\u003ctd>Leak test\u003c/td>\u003ctd>Root fusion is not seen by either method\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Set-on branch\u003c/td>\u003ctd>Visual and penetrant, by layer if specified\u003c/td>\u003ctd>Special ultrasonic scan\u003c/td>\u003ctd>Changing weld shape around the saddle\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>Do not transfer limits between methods. Radiographic length limits assume a shadow with unknown height. Ultrasonic acceptance may rest on signal level, or on measured height and length. The code or an approved case must say which set applies. A report using one method’s results with the other’s limits is not valid evidence.\u003c/p>"
    },
    {
      "heading": "Borderline results: a decision path",
      "html": "\u003cp>Take a 9 mm slag line on a film where the calculated limit is 8 mm. The film measurement may carry an error of 1 mm or so. The temptation is to measure again until it reads 8. A sounder path is this:\u003c/p>\n\u003col>\n\u003cli>Confirm the film meets its own quality needs: image quality indicator visible, density in range, weld fully covered.\u003c/li>\n\u003cli>Have a second qualified interpreter read it without seeing the first result.\u003c/li>\n\u003cli>If they differ, use the stricter reading or examine by another accepted method. Record both opinions.\u003c/li>\n\u003cli>If it fails, repair. Do not ask the inspector to waive it.\u003c/li>\n\u003cli>If repair would do more harm, for example a third repair in the same spot, the owner’s engineer may consider an engineering assessment outside the workmanship limits.\u003c/li>\n\u003c/ol>\n\u003cp>Workmanship limits are quality limits. A weld slightly over them is not certain to fail, and a weld just under them has not been shown to last for ever. Only an assessment with loads, toughness and flaw height can speak to that, and it belongs to the owner’s engineer.\u003c/p>"
    },
    {
      "heading": "Repairs and the record to keep",
      "html": "\u003cp>Repair of stainless LNG pipe costs more than time. Each cycle adds heat, distortion and a higher chance of cracking. Limit the number of attempts in the specification, remove the flaw fully, prove removal with penetrant, weld with a qualified repair procedure, and repeat the original examination over the repair plus a margin each side.\u003c/p>\n\u003cp>The weld history sheet should hold:\u003c/p>\n\u003cul>\n\u003cli>line, spool and weld number, with position marked from a fixed zero point;\u003c/li>\n\u003cli>pipe heat numbers, filler batch and welder identity;\u003c/li>\n\u003cli>service group, code edition and acceptance column;\u003c/li>\n\u003cli>every examination with date, procedure revision and coverage limits;\u003c/li>\n\u003cli>original flaw description, repair length and the new result;\u003c/li>\n\u003cli>pressure and leak test package number.\u003c/li>\n\u003c/ul>\n\u003cp>Once insulation goes on, that sheet is the weld. Take the surface photographs before cladding, and note support positions. The \u003ca href=\"/guides/fabrication-in-service-evidence-lng-handover\">fabrication-to-service evidence guide\u003c/a> covers the transfer to operations, and the \u003ca href=\"/guides/cryogenic-tank-inspection-9-percent-nickel-steel\">9% nickel tank guide\u003c/a> deals with the different rules for tank seams.\u003c/p>"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://lng-inspection-hub.vercel.app/guides/lng-piping-weld-acceptance-criteria" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://lng-inspection-hub.vercel.app/guides/lng-piping-weld-acceptance-criteria", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
