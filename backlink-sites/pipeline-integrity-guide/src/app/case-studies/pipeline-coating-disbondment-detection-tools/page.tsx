// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pipeline-integrity-guide",
  "path": "/case-studies/pipeline-coating-disbondment-detection-tools",
  "title": "Detecting Disbonded Pipeline Coating: Surveys, EMAT and Digs",
  "description": "Learn why DCVG and close-interval surveys can miss disbonded pipeline coating, what EMAT adds, and how to record a dig so that shielding is proved, not guessed.",
  "h1": "How to detect disbonded pipeline coating, and why surveys can miss it",
  "summary": "Disbonded coating has lost its grip on the steel but may still be in one piece. Above-ground electrical surveys find holes, not lost adhesion, so they can pass over it. Electromagnetic acoustic (EMAT) in-line tools can indicate disbonded areas. Excavation confirms them. Metal-loss runs and records of coating type show where to look when no such tool can be run.",
  "offer": "inspection",
  "handoff": "Field support is worth arranging when exposed pipe needs wall thickness mapping or crack testing at the same visit, since a trench is open only once and the evidence under loose coating is lost as soon as it is cleaned.",
  "sections": [
    {
      "heading": "A hole and a loose coating are different faults",
      "html": "\u003cp>Corrosion technicians use the word fault for two conditions that behave in opposite ways. A holiday is a hole. It exposes steel to soil, draws cathodic protection (CP) current and leaves an electrical trace at the surface. Disbondment is lost adhesion. The film may be whole, with a thin gap behind it that fills with water.\u003c/p>\u003cp>The risk depends on whether current can follow the water. If the loose film lets current through, or cracks open as it fails, the steel behind it may stay protected. If the film is a good insulator, it shields the steel, and corrosion or cracking can go on behind a survey that looks perfect.\u003c/p>\u003ctable>\u003ccaption>Coating type and usual behaviour when adhesion is lost\u003c/caption>\u003cthead>\u003ctr>\u003cth>Coating\u003c/th>\u003cth>How it tends to fail\u003c/th>\u003cth>Shielding concern\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Polyethylene tape, field applied\u003c/td>\u003ctd>Wrinkles, tents over seam welds, slides under soil load\u003c/td>\u003ctd>High\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heat-shrink sleeves at girth welds\u003c/td>\u003ctd>Edges lift where preheat or cleaning was poor\u003c/td>\u003ctd>High\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Extruded or multi-layer polyolefin\u003c/td>\u003ctd>Separates at an interface, often from a cut end\u003c/td>\u003ctd>High if the outer layer stays whole\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coal tar and asphalt enamel\u003c/td>\u003ctd>Becomes brittle, cracks and may absorb water\u003c/td>\u003ctd>Varies with condition\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fusion-bonded epoxy\u003c/td>\u003ctd>Blisters or loses adhesion while often still passing some current\u003c/td>\u003ctd>Usually lower\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "What each above-ground survey responds to",
      "html": "\u003cp>All surface surveys need current to leave or enter the pipe through the coating. That single fact explains most missed disbondment.\u003c/p>\u003ctable>\u003ccaption>Survey response to three coating conditions\u003c/caption>\u003cthead>\u003ctr>\u003cth>Survey\u003c/th>\u003cth>Open holiday\u003c/th>\u003cth>Loose coating with an opening\u003c/th>\u003cth>Loose coating, intact film\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Direct current voltage gradient (DCVG)\u003c/td>\u003ctd>Good response\u003c/td>\u003ctd>Responds to the opening only\u003c/td>\u003ctd>No response expected\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alternating current voltage gradient (ACVG)\u003c/td>\u003ctd>Good response\u003c/td>\u003ctd>Responds to the opening only\u003c/td>\u003ctd>No response expected\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Close-interval potential survey\u003c/td>\u003ctd>Shows weak protection if the fault is large\u003c/td>\u003ctd>May look normal\u003c/td>\u003ctd>Looks normal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC current attenuation\u003c/td>\u003ctd>Shows sections with high loss\u003c/td>\u003ctd>Partial\u003c/td>\u003ctd>Little or none\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Soil resistivity and pH\u003c/td>\u003ctd>No direct response\u003c/td>\u003ctd>No direct response\u003c/td>\u003ctd>No direct response; shows ground conditions\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The middle column is the trap. A crew finds a small opening, grades it as minor and moves on. The opening may be the edge of a sheet that has come loose for half a joint. The electrical signal describes the size of the hole and says nothing about the area behind it.\u003c/p>\u003cp>So a good survey result supports only a limited statement: few openings were found and measured potentials met the criterion. It does not support the statement that the coating is bonded. US gas rules now call for certain coating surveys after construction backfill and as part of external corrosion control, in 49 CFR 192.319 and 192.461. Those surveys look for coating damage. Check the current text for when they apply and what must be repaired.\u003c/p>"
    },
    {
      "heading": "Worked example: grading a DCVG indication and what it leaves out",
      "html": "\u003cp>DCVG technicians often express a fault as a percentage of the total voltage shift on the pipe, written %IR. The pipe signal at the fault is interpolated between test stations on each side. The numbers here are an illustrative example.\u003c/p>\u003ctable>\u003ccaption>Example: %IR calculation\u003c/caption>\u003cthead>\u003ctr>\u003cth>Quantity\u003c/th>\u003cth>Value\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Signal at station A, 0 m\u003c/td>\u003ctd>300 mV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Signal at station B, 1,000 m\u003c/td>\u003ctd>240 mV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fault position\u003c/td>\u003ctd>400 m\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipe signal at the fault\u003c/td>\u003ctd>300 − (400 ÷ 1,000) × 60 = 276 mV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Total soil signal, fault centre to remote earth\u003c/td>\u003ctd>69 mV\u003c/td>\u003c/tr>\u003ctr>\u003ctd>%IR\u003c/td>\u003ctd>69 ÷ 276 × 100 = 25%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Many procedures would put 25% in a middle band. Take the band limits from your own procedure. The value ranks the opening against others found with the same current settings. It gives no depth of corrosion, no area of lost adhesion and no warning of cracks.\u003c/p>\u003cp>Now add a record that says this joint has tape coating from the 1960s and lies on a wet slope. The rank should rise, though the electrical reading has not changed. Coating history belongs in the ranking rule, not in a footnote.\u003c/p>"
    },
    {
      "heading": "Finding loose coating from inside the pipe",
      "html": "\u003cp>EMAT in-line tools make sound in the steel without liquid. Bonded coating absorbs part of that sound as it travels around the wall. Where the coating is loose, less is absorbed and the received signal is stronger. Mapped along the line, this gives a picture of probable disbondment on every joint. The technique is described in more detail in the \u003ca href=\"/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat\">tool selection guide\u003c/a>.\u003c/p>\u003cul>\u003cli>Ask which coating types the vendor has verified, since damping differs between thick enamel and thin epoxy.\u003c/li>\u003cli>Ask for the smallest reportable patch, and whether partial adhesion is reported or ignored.\u003c/li>\u003cli>Give the vendor the as-built coating record, joint by joint, because a coating change can look like a fault.\u003c/li>\u003cli>Request results as an area per joint as well as a feature list.\u003c/li>\u003c/ul>\u003cp>Example: a joint of 610 mm pipe is 12 m long, so its outside surface is π × 0.610 × 12 = 23.0 m². If the tool reports loose patches adding up to 3.4 m², then 14.8% of the joint is affected. Ranking joints by percentage, then overlaying wall loss and crack signals, is more useful than a list of several thousand patches.\u003c/p>\u003cp>A standard metal-loss tool helps in another way. External corrosion that keeps returning at the same clock position, spirals along a tape overlap or sits beside every girth weld is the footprint of a coating failure mode. The tool found the result, not the loose coating, but the pattern tells you where similar coating is likely to be failing.\u003c/p>\u003cp>Check the result against at least two exposures before trusting the map: one joint reported as heavily loose and one reported as sound. If both agree with the tool, the ranking of the remaining joints gains weight. If the sound joint proves loose, ask for the signal threshold to be reviewed before more digs are planned.\u003c/p>"
    },
    {
      "heading": "Reading the trench before it is cleaned",
      "html": "\u003cp>Confirmation happens in the excavation, and most of the evidence is gone within minutes of the coating coming off. Agree the sequence with the crew in advance.\u003c/p>\u003col>\u003cli>Photograph the coating as found, with station, clock position and flow direction in view.\u003c/li>\u003cli>Map wrinkles, blisters, tears and soil packed under the film before touching anything.\u003c/li>\u003cli>Take soil and groundwater samples beside the pipe, away from spoil that has dried.\u003c/li>\u003cli>Make a small cut at a blister or wrinkle and test the liquid with pH paper straight away.\u003c/li>\u003cli>Note the colour and texture of deposits and take a sealed sample if cause matters.\u003c/li>\u003cli>Test adhesion by knife or peel method at bonded and suspect areas.\u003c/li>\u003cli>Remove the coating in stages, marking the limit of lost adhesion on the steel.\u003c/li>\u003cli>Clean, then measure wall loss and test for cracks before recoating.\u003c/li>\u003c/ol>\u003cp>Liquid pH is a strong clue. Clearly alkaline liquid suggests protection current has been reaching the steel. Liquid close to neutral, under an intact film with good potentials outside, suggests the current is being blocked. Neither result stands alone, because fresh groundwater entering during excavation can dilute the sample.\u003c/p>"
    },
    {
      "heading": "What the deposits and damage pattern suggest",
      "html": "\u003cp>The next table helps a field engineer turn observations into a working theory. Laboratory work may be needed to settle it.\u003c/p>\u003ctable>\u003ccaption>Field clues under loose coating\u003c/caption>\u003cthead>\u003ctr>\u003cth>Observation\u003c/th>\u003cth>Likely meaning\u003c/th>\u003cth>Next step\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>White deposit, alkaline liquid, clean dark steel\u003c/td>\u003ctd>Protection is reaching the surface\u003c/td>\u003ctd>Record extent; low corrosion concern at this spot\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Near-neutral liquid, pale deposit that darkens or turns orange in air\u003c/td>\u003ctd>Little protection behind the film\u003c/td>\u003ctd>Measure wall and test for cracks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Black deposit with a sulphur smell\u003c/td>\u003ctd>Bacterial activity is possible\u003c/td>\u003ctd>Sample before cleaning; follow gas safety precautions\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fine axial cracks in groups on lightly corroded steel\u003c/td>\u003ctd>Stress corrosion cracking\u003c/td>\u003ctd>Stop, protect the area, call the crack specialist\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metal loss along a tape spiral or sleeve edge\u003c/td>\u003ctd>Water track at an overlap\u003c/td>\u003ctd>Check the same detail on nearby joints\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bare, dry steel with no deposit\u003c/td>\u003ctd>Loose coating but little water\u003c/td>\u003ctd>Look at drainage and seasonal water level\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>If cracks appear, treat the pipe as more than a coating problem. Pressure may have to come down before work continues, which is a decision for the operator’s integrity engineer. The page on \u003ca href=\"/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat\">pipeline crack management\u003c/a> covers what follows.\u003c/p>"
    },
    {
      "heading": "Building a search plan when EMAT is not possible",
      "html": "\u003cp>Small diameters, tight bends and missing traps rule out many lines. The search then relies on records and planned exposures. Score each joint group with facts you can prove.\u003c/p>\u003ctable>\u003ccaption>Example scoring for a line with no EMAT access\u003c/caption>\u003cthead>\u003ctr>\u003cth>Factor\u003c/th>\u003cth>Score 0\u003c/th>\u003cth>Score 1\u003c/th>\u003cth>Score 2\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Coating\u003c/td>\u003ctd>Fusion-bonded epoxy\u003c/td>\u003ctd>Enamel in good condition\u003c/td>\u003ctd>Tape or shrink sleeves\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ground\u003c/td>\u003ctd>Dry sand\u003c/td>\u003ctd>Seasonally wet\u003c/td>\u003ctd>Wet clay or slope\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pipe temperature\u003c/td>\u003ctd>Ambient\u003c/td>\u003ctd>Warm at times\u003c/td>\u003ctd>Continuously warm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>History\u003c/td>\u003ctd>Clean exposures\u003c/td>\u003ctd>No exposures\u003c/td>\u003ctd>Loose coating found before\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metal-loss pattern\u003c/td>\u003ctd>None\u003c/td>\u003ctd>Scattered external loss\u003c/td>\u003ctd>Loss that follows a coating detail\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A tape-coated group (2) in wet clay (2), at ambient temperature (0), with no exposures (1) and scattered loss (1) scores 6 out of 10. An epoxy-coated group in the same clay with clean exposures and no loss scores 2. These scores set the order of digs. They do not measure corrosion rate or safety.\u003c/p>\u003cp>Dig a few low-scoring joints as well. If one shows loose coating with near-neutral liquid behind it, the scoring is missing something. Direct assessment plans should take account of this too, as explained in \u003ca href=\"/case-studies/direct-assessment-eca-dca-ica-which-when\">ECDA, ICDA and SCCDA compared\u003c/a>.\u003c/p>"
    },
    {
      "heading": "After disbondment is confirmed",
      "html": "\u003cp>Turning up the rectifier is a tempting response and often the wrong one. Current that cannot pass through an insulating film will not pass because the voltage is higher. Extra current goes to the nearest opening and can drive further loss of adhesion around it, and it may add a hydrogen risk in some steels.\u003c/p>\u003cul>\u003cli>Recoat short exposed lengths with a system compatible with the old coating and the line temperature.\u003c/li>\u003cli>Prepare the surface to the coating maker’s written limits, and test for holidays before backfill.\u003c/li>\u003cli>Tie the new coating onto sound old coating, never onto a loose edge.\u003c/li>\u003cli>For long lengths, compare recoating in the trench with replacement.\u003c/li>\u003cli>Shorten the interval between metal-loss runs if a shielding coating remains in service.\u003c/li>\u003cli>Enter the coating condition in the asset record so that the next survey is read correctly.\u003c/li>\u003c/ul>\u003cp>That last entry prevents a repeat of the original mistake. A joint known to have shielding coating should carry a warning beside every future good potential reading.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can DCVG detect disbonded coating?",
      "a": "Only where the loose coating has an opening that lets current flow. It then reports the opening. Intact film that has lost adhesion gives no useful signal, and the survey cannot show how far the loose area extends."
    },
    {
      "q": "What does cathodic protection shielding mean?",
      "a": "It means that something stops protection current from reaching the steel. With coatings, the cause is an electrically insulating film that has come loose but not broken. The steel behind it is wet and unprotected while readings outside look normal."
    },
    {
      "q": "Is fusion-bonded epoxy free from this problem?",
      "a": "It can lose adhesion and blister. It is generally regarded as less likely to shield, since damaged film tends to let some current pass. Epoxy pipe may still have shrink sleeves or tape at field joints, and those need separate attention."
    },
    {
      "q": "Will a pressure test find it?",
      "a": "No. A pressure test shows that no flaw was large enough to fail at the test pressure. It says nothing about coating adhesion and leaves smaller corrosion or cracks in place."
    },
    {
      "q": "Can guided wave testing find loose coating?",
      "a": "Guided wave testing is used to find changes in pipe cross-section over a length of pipe. Coating affects how far the sound travels, so a change in range may be a clue. It should not be treated as a disbondment measurement."
    },
    {
      "q": "How large should the excavation be?",
      "a": "Large enough to reach sound, bonded coating on both sides. If the loose area runs under the trench wall, record it as open-ended and extend the dig if safe access allows."
    }
  ],
  "related": [
    "/case-studies/direct-assessment-eca-dca-ica-which-when",
    "/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat"
  ],
  "references": [
    {
      "label": "PHMSA research report: Dissecting coating disbondments, final report",
      "url": "https://primis.phmsa.dot.gov/rd/FileGet/6337/dissecting_coating_disbondment_final_report_rev1.pdf"
    },
    {
      "label": "Materials Performance: Coatings and linings, proof is integrity (2024)",
      "url": "https://materialsperformance.com/articles/coating-linings/2024/09/coatings-linings-proof-is-integrity"
    },
    {
      "label": "NACE TM0109-2009 preview: aboveground survey techniques for underground pipeline coating condition",
      "url": "https://webstore.ansi.org/preview-pages/NACE/preview_NACE+TM0109-2009.pdf"
    },
    {
      "label": "49 CFR 192.461, External corrosion control: protective coating (Cornell Legal Information Institute)",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.461"
    },
    {
      "label": "49 CFR 192.319, Installation of pipe in a ditch (Cornell Legal Information Institute)",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.319"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pipeline-integrity-guide.vercel.app/case-studies/pipeline-coating-disbondment-detection-tools" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pipeline-integrity-guide.vercel.app/case-studies/pipeline-coating-disbondment-detection-tools", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
