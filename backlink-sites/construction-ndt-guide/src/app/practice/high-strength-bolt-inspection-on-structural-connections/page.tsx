// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "construction-ndt-guide",
  "path": "/practice/high-strength-bolt-inspection-on-structural-connections",
  "title": "High-Strength Bolt Inspection for Structural Steel Connections",
  "description": "What to check before, during and after tightening high-strength structural bolts, by joint type and tightening method, and what a torque check cannot prove.",
  "h1": "Inspecting high-strength bolts in structural steel connections",
  "summary": "Bolt inspection works mainly by watching the process. Confirm the joint type on the drawings, check that bolts, nuts and washers match, witness pre-installation verification, see that plies are snug before final tightening, and then observe the chosen tightening method. A torque wrench applied afterwards cannot show the tension in a bolt unless it was calibrated on the same assemblies in the same condition.",
  "offer": "inspection",
  "handoff": "Call for an independent inspector when the contract requires a separate quality assurance role, when tightening was not witnessed, or when bolts in service show cracking, corrosion or looseness.",
  "sections": [
    {
      "heading": "Three joint types, three different inspections",
      "html": "\u003cp>The inspector’s first job is on paper. In North American practice the governing document is the RCSC \u003cem>Specification for Structural Joints Using High-Strength Bolts\u003c/em>, which AISC publishes; the edition used here as the reference is dated 2020. The project may name an earlier one, and that one then applies. The specification sorts joints into three types.\u003c/p>\u003ctable>\u003ccaption>What inspection has to show for each joint type\u003c/caption>\u003cthead>\u003ctr>\u003cth>Joint type\u003c/th>\u003cth>How it carries load\u003c/th>\u003cth>What the inspector must be able to say\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Snug-tightened\u003c/td>\u003ctd>Bolts bear on the sides of the holes\u003c/td>\u003ctd>Right bolt, all holes filled, plies in firm contact\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pretensioned\u003c/td>\u003ctd>Bearing, with tension locked into the bolt\u003c/td>\u003ctd>All of the above, and the tightening method was carried out as verified\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Slip-critical\u003c/td>\u003ctd>Friction between clamped surfaces\u003c/td>\u003ctd>All of the above, and the contact surfaces were prepared and kept as specified\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Treating every joint as slip-critical wastes effort and invites disputes. Treating a slip-critical joint as snug-tight can be dangerous. If the drawings do not say which type applies, send a question to the engineer before the first bolt goes in.\u003c/p>"
    },
    {
      "heading": "Know the parts in your hand",
      "html": "\u003cp>Bolts, nuts and washers work as a set. The bolt head carries a grade mark and a maker’s mark. ASTM F3125 brings the common structural grades into one document: A325 and A490 as heavy hex bolts, and F1852 and F2280 as twist-off types.\u003c/p>\u003cul>\u003cli>\u003cstrong>Grade.\u003c/strong> Compare the head mark with the drawing, then with the certificate for that lot.\u003c/li>\u003cli>\u003cstrong>Nut.\u003c/strong> The nut grade must be one that the specification allows with that bolt and finish. Galvanised bolts need nuts tapped oversize and lubricated.\u003c/li>\u003cli>\u003cstrong>Washer.\u003c/strong> Look for hardened washers where the method, hole type or bolt grade calls for them, and for plate washers over long slots where required.\u003c/li>\u003cli>\u003cstrong>Length.\u003c/strong> The bolt end should be at least flush with the face of the nut. Too long is also wrong: the nut can run out of thread before the joint is tight.\u003c/li>\u003cli>\u003cstrong>Lubrication.\u003c/strong> Black bolts should feel slightly oily. Dry or rusty threads mean more torque goes into friction and less into tension.\u003c/li>\u003c/ul>\u003cp>Storage belongs to inspection. Take from protected storage only what will be used in the shift and return the rest. Kegs left open in the rain are a frequent cause of failed verification tests. Re-oiling twist-off bolts on site is not a cure, because their function depends on the lubrication applied by the manufacturer.\u003c/p>"
    },
    {
      "heading": "Pre-installation verification: the test that counts most",
      "html": "\u003cp>Before pretensioned work starts, a sample of complete assemblies from each combination of diameter, length, grade and lot is tightened in a tension-measuring device on site. The crew uses its own tools and its own method. The device shows whether that method reaches the required tension with the margin stated in the specification.\u003c/p>\u003cp>The inspector should watch it, and look for four things: the assemblies came from the kegs going to the steel, the crew doing the work did the test, the snug condition was set first, and each result was written down with lot numbers.\u003c/p>\u003ctable>\u003ccaption>Example of a verification log (illustrative; required value taken as 100 units, target with margin as 105)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Assembly\u003c/th>\u003cth>Tension reached\u003c/th>\u003cth>Result\u003c/th>\u003cth>Action\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>112\u003c/td>\u003ctd>Above target\u003c/td>\u003ctd>Record\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>109\u003c/td>\u003ctd>Above target\u003c/td>\u003ctd>Record\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>101\u003c/td>\u003ctd>Above required value, below target\u003c/td>\u003ctd>Fail: stop, look for cause, do not average\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The average of those three is 107, which looks fine and means nothing. Each assembly has to pass. Look at lubrication, thread damage and the snug step, then repeat the test. Read the actual minimum tension, sample size and margin from the edition in the contract.\u003c/p>\u003cp>Bolts too short for the tension device can be checked with direct tension indicator washers that have themselves been verified.\u003c/p>"
    },
    {
      "heading": "Why torque alone is a poor witness",
      "html": "\u003cp>Torque on the nut is shared between friction under the nut, friction in the threads and useful stretch in the bolt. Only a small share becomes tension. The usual shorthand is torque = K × diameter × tension, where K gathers up all the friction.\u003c/p>\u003ctable>\u003ccaption>Example: one torque, very different tensions (450 N·m on a 22 mm bolt, illustrative K values)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Thread condition\u003c/th>\u003cth>K\u003c/th>\u003cth>Tension\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Clean, well lubricated\u003c/td>\u003ctd>0.15\u003c/td>\u003ctd>450 ÷ (0.15 × 0.022) = 136 kN\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Average\u003c/td>\u003ctd>0.20\u003c/td>\u003ctd>450 ÷ (0.20 × 0.022) = 102 kN\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dry or lightly rusted\u003c/td>\u003ctd>0.25\u003c/td>\u003ctd>450 ÷ (0.25 × 0.022) = 82 kN\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A wrench would click at the same setting for all three. The driest bolt carries 40 per cent less than the best. That is why published torque tables are not accepted for structural bolting, and why the calibrated wrench method requires wrenches to be set from tests on the day’s assemblies, not from a chart.\u003c/p>"
    },
    {
      "heading": "Snug first, always",
      "html": "\u003cp>Snug-tight means the plies have been drawn into firm contact. It is usually reached with a few impacts of an impact wrench or the full effort of a worker on an ordinary spud wrench. Every pretensioning method starts from there.\u003c/p>\u003col>\u003cli>Fill all the holes before tightening any bolt fully.\u003c/li>\u003cli>Begin at the stiffest part of the joint, normally the middle, and work towards the free edges.\u003c/li>\u003cli>Go round again. Tightening later bolts loosens the earlier ones as plates pull in.\u003c/li>\u003cli>Look at the edges for gaps and try to turn the nuts by hand.\u003c/li>\u003cli>Only then allow final tightening.\u003c/li>\u003c/ol>\u003cp>Thick end plates and splice plates with some distortion are the hard cases. If contact is still poor after several passes, more torque is not the answer. The engineer may allow shims. Pretension put into bolts while the plates are apart is spent on bending the plates.\u003c/p>"
    },
    {
      "heading": "What to observe for each tightening method",
      "html": "\u003ctable>\u003ccaption>Inspection points by method\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>What is seen when it is right\u003c/th>\u003cth>How it goes wrong\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Turn-of-nut\u003c/td>\u003ctd>Match-marks placed after snugging show the required rotation, with the other side held\u003c/td>\u003ctd>Marks added after turning; bolt head spinning with the nut\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Calibrated wrench\u003c/td>\u003ctd>Wrench set that day from tests of the same assemblies; hardened washer under the turned part\u003c/td>\u003ctd>Hose length, air pressure or lot changed since setting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Twist-off bolt\u003c/td>\u003ctd>Splined ends intact after snugging, sheared off after final pass\u003c/td>\u003ctd>Splines sheared while snugging, so the plies were never drawn together\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Direct tension indicator\u003c/td>\u003ctd>Washer bumps flattened so that the feeler gauge is refused in the specified number of gaps\u003c/td>\u003ctd>Washer reversed, wrong side turned, or bumps crushed during snugging\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Combined method\u003c/td>\u003ctd>Verified initial torque followed by specified rotation\u003c/td>\u003ctd>Treated as turn-of-nut from an unchecked start\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Turn-of-nut depends on rotation, not torque. Consider an M20 bolt of 2.5 mm thread pitch. A third of a turn moves the nut 0.83 mm. Stretching a 100 mm grip elastically to 125 kN takes only about 0.20 mm, using a shank area of 300 mm² and a steel stiffness of 205,000 N/mm². The remaining movement closes the plies and takes the bolt into its plastic range. There the tension curve is nearly flat, so small errors in rotation change tension very little. That is the strength of the method. The figures are for illustration; take the rotation for each length and slope from the specification table.\u003c/p>\u003cp>A sheared spline shows that a torque was reached. It does not show that the plies were together. For twist-off bolts the inspection happens between the two passes, and nobody can repeat it later.\u003c/p>"
    },
    {
      "heading": "Holes and contact surfaces",
      "html": "\u003cp>Check hole type against the detail: standard, oversize, short slot or long slot. Oversize and slotted holes bring extra washer rules and usually go with slip-critical design. Flame-cut or reamed corrections need approval, since torn edges can start cracks.\u003c/p>\u003cp>On slip-critical joints the contact face is part of the strength. Look before assembly, because nothing can be seen afterwards.\u003c/p>\u003cul>\u003cli>The surface class on the drawing matches what was prepared: clean mill scale, blast-cleaned, a tested coating or galvanising.\u003c/li>\u003cli>No oil, overspray, loose rust, burrs or dirt within the bolted area.\u003c/li>\u003cli>Any coating on the contact face is one with a slip rating at the thickness applied, and it has cured.\u003c/li>\u003cli>Masking lines are where the drawing puts them.\u003c/li>\u003c/ul>\u003cp>Paint on the contact face of a joint designed on bare steel is a defect even if every bolt is perfectly tight.\u003c/p>"
    },
    {
      "heading": "When nobody watched: arbitration",
      "html": "\u003cp>Sometimes tightening is finished before an inspector arrives, or two parties disagree. RCSC describes an arbitration procedure for that dispute. In outline, bolts of the same lot and condition are tightened in a tension device to establish an inspection torque. A sample in each joint is then tested with a manual wrench set to it, and movement of the nut counts against the bolt.\u003c/p>\u003cp>It is a fallback with weak points. Weathered threads need more torque to move, so an old bolt can pass while under-tensioned. The procedure cannot restore evidence of faying surfaces or snugging. Twist-off bolts with sheared ends may need a different approach. Agree on the lots, sample and acceptance rule in writing first, and do not begin by checking random bolts with an uncalibrated wrench. A wrench that keeps turning the nut also changes the joint it was meant to judge.\u003c/p>"
    },
    {
      "heading": "Bolts already in service",
      "html": "\u003cp>On an existing structure the questions change. The installation cannot be witnessed, so the inspector looks for symptoms.\u003c/p>\u003ctable>\u003ccaption>Signs on in-service bolts\u003c/caption>\u003cthead>\u003ctr>\u003cth>Sign\u003c/th>\u003cth>Possible meaning\u003c/th>\u003cth>Follow-up\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Rust bleeding from between plies\u003c/td>\u003ctd>Water in the joint, or movement\u003c/td>\u003ctd>Clean, look for fretting and slip marks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cracked paint around the nut\u003c/td>\u003ctd>Rotation or slip\u003c/td>\u003ctd>Mark the nut and recheck; report to the engineer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Missing head or nut\u003c/td>\u003ctd>Brittle fracture, fatigue or never installed\u003c/td>\u003ctd>Keep the pieces; treat others of the lot as suspect\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bulged plates along an edge\u003c/td>\u003ctd>Rust packed between the plies\u003c/td>\u003ctd>Check bolt tension loss and bending\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ultrasonic testing from the bolt end can find a crack across the shank, especially at the head fillet or the first engaged thread. It needs a flat end, a reference bolt with a notch, and care with thread echoes. Ultrasonic length measurement can give tension accurately, but only where the unloaded length was recorded before tightening or the bolt can be released. Neither method can look back and recover the installed tension of an ordinary bolt with no baseline.\u003c/p>\u003cp>Magnetic particle testing suits removed bolts. Highly hardened bolts can suffer delayed cracking when hydrogen is present, so fractures found days after tightening call for a laboratory, not just a replacement.\u003c/p>"
    },
    {
      "heading": "Findings, reuse and the record",
      "html": "\u003cp>Decide in advance what happens after a rejection. One loose bolt in a pretensioned joint is a sign to check its neighbours, since tension is shared. Replace a bolt that was turned far beyond its limit or shows stripped threads. Do not simply back it off and turn again.\u003c/p>\u003cp>Reuse is limited because a pretensioned bolt has stretched. The specification sets which grades and finishes may never be used twice, and what approval the others need. Touching up a bolt loosened by work on the bolts beside it is not normally counted as reuse.\u003c/p>\u003cul>\u003cli>Joint mark, joint type and drawing revision.\u003c/li>\u003cli>Bolt grade, diameter, length and lot; nut and washer lots.\u003c/li>\u003cli>Date and result of the verification test that covers those lots.\u003c/li>\u003cli>Tightening method, crew, and wrench or gauge identification.\u003c/li>\u003cli>Whether snugging and final tightening were observed, sampled or not seen.\u003c/li>\u003cli>Rejected bolts by position, with the action taken and the recheck.\u003c/li>\u003c/ul>\u003cp>Write \"not observed\" where that is true. It is the most useful entry in the log if a question comes up years later. Bolting records usually sit with the weld file; see steel weld inspection under AWS D1.5 and \u003ca href=\"/structural\">steel structure testing\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can bolts be checked with a torque wrench after installation?",
      "a": "Only within a defined arbitration procedure, with the inspection torque set from the same lot in the same condition. A chart torque or an uncalibrated wrench does not show whether the bolt has the required tension."
    },
    {
      "q": "Do snug-tight bolts need a torque test?",
      "a": "No. The inspector confirms the correct components, filled holes and firm contact between plies. Snug-tight is a condition of the joint, not a tension or torque value."
    },
    {
      "q": "Is a sheared spline proof that a twist-off bolt is tight?",
      "a": "It proves the installation torque was reached. If the plies were not snug first, or the lubrication was poor, tension may still be low. Observe snugging and the verification test."
    },
    {
      "q": "Which bolts can be reused?",
      "a": "It depends on grade, finish and the governing specification. Some may not be reused at all after pretensioning. Others may be reused only with the approval of the engineer. Check before the joint is taken apart."
    },
    {
      "q": "How many bolts should the inspector watch?",
      "a": "The quality plan and the building code set the level of observation. Watch more at the beginning, with each new crew, lot or tool, and on slip-critical joints. Random sampling after the work is a weak substitute."
    },
    {
      "q": "Can ultrasonic testing show bolt tension?",
      "a": "Yes, if the length before tightening is known or the bolt can be released to measure it. Without that baseline, stretch of a fraction of a millimetre cannot be separated from normal length tolerance."
    },
    {
      "q": "Do European projects follow the same rules?",
      "a": "No. Projects under Eurocode use European bolt assemblies and execution standards, with their own tightening methods and inspection stages. The vocabulary is similar, but the values and tests are not interchangeable."
    }
  ],
  "related": [
    "/structural",
    "/guides/construction-weld-inspection-rfq"
  ],
  "references": [
    {
      "label": "RCSC / AISC 348-20: Specification for Structural Joints Using High-Strength Bolts",
      "url": "https://www.aisc.org/globalassets/aisc/publications/standards/a348-20w.pdf"
    },
    {
      "label": "AISC Steel Solutions Center: methods for pretensioning connections",
      "url": "https://aisc.org/steel-solutions-center/engineering-faqs/methods-for-pretensioning-connections"
    },
    {
      "label": "Modern Steel Construction, SteelWise, October 2012",
      "url": "https://www.aisc.org/globalassets/modern-steel/steelwise/102012_steelwise.pdf"
    },
    {
      "label": "Caltrans BCM 55-1.03, attachment 2: Inspection Procedure for Checking Tension in High-Strength Bolts",
      "url": "https://dot.ca.gov/-/media/dot-media/programs/engineering/documents/structureconstruction/bcrp-vol2/bcm55103att02a11y.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://construction-ndt-guide.vercel.app/practice/high-strength-bolt-inspection-on-structural-connections" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://construction-ndt-guide.vercel.app/practice/high-strength-bolt-inspection-on-structural-connections", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
