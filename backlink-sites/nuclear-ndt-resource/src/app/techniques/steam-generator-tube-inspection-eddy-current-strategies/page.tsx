// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "nuclear-ndt-resource",
  "path": "/techniques/steam-generator-tube-inspection-eddy-current-strategies",
  "title": "Steam Generator Tube Inspection: Eddy Current Strategy",
  "description": "How to choose bobbin, rotating and array eddy current probes for PWR steam generator tubes, with interval sums, wear projection and plugging decisions.",
  "h1": "Steam generator tube inspection: building an eddy current strategy for a PWR outage",
  "summary": "Choose the probe by the damage you expect at each location. A bobbin probe covers the full tube length quickly and suits wear and other volumetric loss. Expansion transitions, tight U-bends, dents and suspected cracks need a rotating or array probe. The plant's technical specifications set the longest gap between inspections and the plugging limit; a degradation assessment decides everything in between.",
  "offer": "training",
  "handoff": "Tube acquisition and analysis need site-qualified analysts, and tube integrity decisions stay with the licensee. Outside help fits better in general eddy current theory training for engineers who read the results, or in checking the clarity of a report before it goes for plant approval.",
  "sections": [
    {
      "heading": "Match the probe to the damage, tube zone by tube zone",
      "html": "\u003cp>Picture the tube engineer six months before a refuelling outage at a pressurised water reactor (PWR). The vendor wants a probe list and a tube count. Neither can be settled until someone has written down which damage mechanisms could exist, and where along the tube each would sit. That document is the degradation assessment, and it drives the plan.\u003c/p>\u003ctable>\u003ccaption>Probe choice by zone\u003c/caption>\u003cthead>\u003ctr>\u003cth>Tube zone\u003c/th>\u003cth>Damage expected\u003c/th>\u003cth>First probe\u003c/th>\u003cth>Follow-up\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Straight length in free span\u003c/td>\u003ctd>Wear from loose parts, pitting, manufacturing marks\u003c/td>\u003ctd>Bobbin\u003c/td>\u003ctd>Rotating or array probe at any new signal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tube support plates\u003c/td>\u003ctd>Wear at the support, cracking under deposits, denting\u003c/td>\u003ctd>Bobbin\u003c/td>\u003ctd>Array or rotating probe where a dent masks the signal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>U-bend at anti-vibration bars\u003c/td>\u003ctd>Wear scars, often on both flanks\u003c/td>\u003ctd>Bobbin, sized with a wear standard\u003c/td>\u003ctd>Rotating probe if the shape is unusual\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tight-radius U-bends in low rows\u003c/td>\u003ctd>Cracking from high residual stress\u003c/td>\u003ctd>Rotating or array probe built for the bend\u003c/td>\u003ctd>Repeat with another coil if the ride is noisy\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Top of tubesheet, expansion transition\u003c/td>\u003ctd>Axial and circumferential cracking, loose-part wear, sludge effects\u003c/td>\u003ctd>Array or rotating probe\u003c/td>\u003ctd>Ultrasonic exam for difficult sizing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Within the tubesheet\u003c/td>\u003ctd>Cracking at bulges or over-expansions\u003c/td>\u003ctd>Rotating or array probe to the depth required\u003c/td>\u003ctd>Assess against the plant's approved inspection depth\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The phrase \"one hundred per cent bobbin\" therefore answers only part of the question. It says every tube was travelled. It does not say that a circumferential crack at the top of the tubesheet would have been seen.\u003c/p>"
    },
    {
      "heading": "Why one coil cannot do the whole job",
      "html": "\u003cp>An eddy current coil sees a flaw when the flaw interrupts the current it induces. A bobbin coil is wound around the probe axis, so its currents flow around the tube. An axial crack cuts across that path. A circumferential crack runs along it and hardly disturbs it. This is geometry, and no gain setting repairs it.\u003c/p>\u003cul>\u003cli>\u003cstrong>Bobbin.\u003c/strong> Fast, stable and well suited to volumetric loss. Differential mode responds to abrupt changes, absolute mode to gradual ones. It gives no position around the tube.\u003c/li>\u003cli>\u003cstrong>Rotating pancake and crossed-coil probes.\u003c/strong> A small surface-riding coil follows a helix and draws a map. They separate axial from circumferential signals but travel slowly, and the motor unit struggles in tight bends.\u003c/li>\u003cli>\u003cstrong>Array.\u003c/strong> Many small coils around the circumference give a map in one pull. Coverage improves greatly against rotating probes for the time spent. Each coil has to work, so a dead channel is a coverage gap.\u003c/li>\u003c/ul>\u003cp>Frequency is the other half of the setting. High frequency concentrates near the inside surface. Low frequency reaches the outside and the support structures. Using several at once allows mixing, where the support plate signal is subtracted so that a flaw under the plate becomes visible. Mixing leaves a residue. A small crack at the plate edge can sit inside that residue, which is one reason supports with dents get a second probe.\u003c/p>"
    },
    {
      "heading": "How long can you wait? Reading the technical specification",
      "html": "\u003cp>The interval between inspections is counted in effective full power months (EFPM), not calendar months. The values below come from NRC documents for TSTF-577, a standard change that plants may adopt. Your own technical specification is the legal limit, and it may still carry earlier numbers.\u003c/p>\u003ctable>\u003ccaption>Longest interval between inspections described for TSTF-577\u003c/caption>\u003cthead>\u003ctr>\u003cth>Tube alloy\u003c/th>\u003cth>Maximum interval\u003c/th>\u003cth>Condition worth noting\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Alloy 600, mill annealed (600MA)\u003c/td>\u003ctd>24 EFPM\u003c/td>\u003ctd>The most crack-prone of the three\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alloy 600, thermally treated (600TT)\u003c/td>\u003ctd>54 EFPM\u003c/td>\u003ctd>72 EFPM only with no cracking history and full enhanced-probe inspection\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alloy 690, thermally treated (690TT)\u003c/td>\u003ctd>96 EFPM\u003c/td>\u003ctd>All tubes also inspected at the first refuelling outage after installation\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>In each case every tube in each generator is to be inspected within the interval. If cracks are found, the next inspection for that mechanism comes at the next refuelling outage for the affected and potentially affected generators.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> A plant with 690TT tubes adds about 17 EFPM in each cycle. Five cycles make 85 EFPM and six make 102. The limit is 96, so the last lawful outage is the fifth. A calendar-minded planner who counts \"eight years\" may miss that a series of high-capacity cycles has used the allowance sooner.\u003c/p>\u003cp>One more clock runs in parallel. NRC ageing guidance describes a visual exam of the divider plate, tubesheet cladding and channel head at least every 72 EFPM. At 17 EFPM per cycle that is four cycles, 68 EFPM. The head visual therefore falls due one outage before the tube exam in this example. Plan them separately, or bring the tube exam forward.\u003c/p>"
    },
    {
      "heading": "Know what each mechanism looks like",
      "html": "\u003cp>Newer plants with 690TT tubing mostly deal with mechanical wear. Older 600MA units dealt with cracking of several kinds. The strategy should follow your own alloy and history, with sister-plant experience as a prompt.\u003c/p>\u003cul>\u003cli>\u003cstrong>Support and bar wear.\u003c/strong> Flow makes the tube rub against a plate land or an anti-vibration bar. Scars are flat or tapered and grow at a rate that usually slows. Bobbin finds them well. Sizing depends on using a standard with the matching shape.\u003c/li>\u003cli>\u003cstrong>Loose-part wear.\u003c/strong> A piece of wire, gasket or weld slag lodges near the top of the tubesheet, often at the outer rows where flow enters. Depth can grow fast, and the part may move. Low-frequency channels may show the object itself.\u003c/li>\u003cli>\u003cstrong>Outside-surface stress corrosion.\u003c/strong> Deposits in crevices concentrate chemicals. Cracks form under supports and at sludge piles.\u003c/li>\u003cli>\u003cstrong>Inside-surface stress corrosion.\u003c/strong> Primary water cracks highly stressed metal at expansions and tight bends.\u003c/li>\u003cli>\u003cstrong>Denting.\u003c/strong> Corrosion of a carbon steel support squeezes the tube. The dent is not wall loss, but it raises stress and hides other signals.\u003c/li>\u003cli>\u003cstrong>Pitting and thinning.\u003c/strong> Small volumetric loss, now less common, usually near deposits.\u003c/li>\u003c/ul>\u003cp>Secondary-side work belongs in the same plan. Sludge lancing, a camera search at the top of the tubesheet and foreign object retrieval explain many tube signals. Removing the part turns a growing scar into a fixed one, provided the part really was removed and the retrieval is recorded.\u003c/p>"
    },
    {
      "heading": "From signal to decision: condition monitoring and the forward look",
      "html": "\u003cp>Two judgements follow the data. Condition monitoring looks back. Did the tubes, as found, still meet the performance criteria? The operational assessment looks ahead. Will they still meet them at the end of the next operating period? The structural criteria in the document reviewed include a safety factor of 3.0 against burst at normal full-power pressure difference and 1.4 at accident pressure difference. Operating leakage is limited to 150 gallons per day through any one generator.\u003c/p>\u003ctable>\u003ccaption>Example: projecting one wear scar over three cycles against a 40% through-wall plugging limit\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Value\u003c/th>\u003cth>Running total\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Depth measured this outage\u003c/td>\u003ctd>22%\u003c/td>\u003ctd>22%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Allowance for sizing error\u003c/td>\u003ctd>6%\u003c/td>\u003ctd>28%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Growth, 4% per cycle for three cycles\u003c/td>\u003ctd>12%\u003c/td>\u003ctd>40%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The measured scar is well under the limit, yet the projection reaches it exactly. There is no margin left for a part that behaves worse than expected. The options are to plug now, to inspect again after two cycles, or to justify a smaller growth rate with data from this plant. The 40 per cent figure appears in brackets in the standard text, which means the plant supplies its own value.\u003c/p>\u003cp>The 6 per cent allowance is not decoration. Every sizing technique has an error, established by comparing its calls with known depths. An assessment that uses the measured depth alone treats the instrument as perfect. Real assessments treat growth and error as distributions, often by simulation, and that is work for a tube integrity engineer.\u003c/p>"
    },
    {
      "heading": "Data quality before data analysis",
      "html": "\u003cp>A clean result from a poor pull is worth nothing. Set the acceptance rules for the data itself before the first tube, and give the acquisition crew the power to repeat a pull on the spot.\u003c/p>\u003col>\u003cli>Confirm the tube identity by an independent check, for example a known plug pattern or a video of the fixture. A row error can shift hundreds of results.\u003c/li>\u003cli>Pull the calibration standard at the intervals the technique sheet states, and compare phase and amplitude each time.\u003c/li>\u003cli>Watch the noise level at the location that matters. The top of the tubesheet can be noisy while free span is quiet.\u003c/li>\u003cli>Check probe speed and sampling. Too fast a pull leaves gaps between samples.\u003c/li>\u003cli>Look for missing length at both ends of the tube and through the U-bend.\u003c/li>\u003cli>Change a worn probe when the ride becomes unsteady, not when it fails.\u003c/li>\u003c/ol>\u003cp>Analysis is normally done twice by separate parties, with a resolution step for differences. Automated analysis can be one of the two. It is fast and consistent, and it finds only what its rules describe. Keep a human reviewer on new signal types, and record who changed a call and why.\u003c/p>\u003cp>Analysts should pass a site-specific test using data from similar tubes before they see live results. A capable analyst from a wear-dominated plant may never have met a circumferential signal at an expansion transition.\u003c/p>"
    },
    {
      "heading": "Comparing with history",
      "html": "\u003cp>The strongest evidence that a signal is harmless is an unchanged signal in the baseline. A manufacturing burnish mark that has looked the same for four inspections needs no follow-up. The same amplitude with no history is new and deserves a second probe today.\u003c/p>\u003cp>Make history usable. Compare like with like: the same probe type, frequency, normalisation and reporting position. When the probe changes from bobbin to array, expect more reported indications on the first pass. That step is caused by the tool. Before reporting growth, go back to the old raw data and ask whether the signal was there but below the reporting level.\u003c/p>\u003ctable>\u003ccaption>Four ways a signal can look new\u003c/caption>\u003cthead>\u003ctr>\u003cth>Explanation\u003c/th>\u003cth>How to test it\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Real new damage\u003c/td>\u003ctd>Different probe confirms it; absent in old raw data\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Better probe\u003c/td>\u003ctd>Visible in old raw data once you know where to look\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Different calibration\u003c/td>\u003ctd>Re-normalise the old set and compare again\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wrong tube\u003c/td>\u003ctd>Neighbouring tube has the old signal; check the encoder and plug map\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "What the inspection report has to carry",
      "html": "\u003cp>The standard text calls for a report within 180 days of the plant entering its hot shutdown mode after the outage. For each indication it asks for location, orientation if linear, measured size if available, and voltage response. Collect those fields during the outage. Rebuilding them from raw data in month five is slow and error-prone.\u003c/p>\u003cul>\u003cli>Generator, row, column, leg and elevation from a named reference.\u003c/li>\u003cli>Probe, technique sheet and analyst identity.\u003c/li>\u003cli>Mechanism assigned, with the reason.\u003c/li>\u003cli>Tubes plugged or stabilised, with the cause for each, and the running total by generator.\u003c/li>\u003cli>Condition monitoring result and the assumptions in the forward assessment.\u003c/li>\u003cli>Secondary-side findings, including objects left in place and why.\u003c/li>\u003cli>Inspection scope by zone and probe, not a single percentage.\u003c/li>\u003c/ul>\u003cp>Verify every plug location from video or an equivalent independent record. A plug in the wrong tube leaves the damaged one in service.\u003c/p>"
    },
    {
      "heading": "Limits, and when to bring in a specialist",
      "html": "\u003cp>Eddy current sizing of cracks is uncertain, especially for depth. Magnetic deposits, copper, dents and tube geometry all distort the signal. An absence of indications means none above the detection level of that probe at that place, with that noise.\u003c/p>\u003cp>Bring in a tube integrity specialist when a mechanism appears for the first time, when leakage has been seen in service, when a loose part cannot be retrieved, or when a projection leaves almost no margin. In-situ pressure tests and tube pulls exist for the cases where the signal cannot settle the argument. For other primary-circuit exams in the same outage, see the \u003ca href=\"/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification\">vessel head penetration article\u003c/a> and the \u003ca href=\"/techniques/asme-section-xi-isi-program-essentials\">Section XI planning article\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a bobbin probe enough for steam generator tubes?",
      "a": "It is a good full-length screening probe for wear and volumetric loss. It is weak for circumferential cracks and for expansions, dents and tight bends, which need a rotating or array probe."
    },
    {
      "q": "What does EFPM mean?",
      "a": "Effective full power months. It counts operating time as if the reactor ran at full power, so a plant that ran at half power for two months adds one EFPM."
    },
    {
      "q": "How often must steam generator tubes be inspected?",
      "a": "The plant technical specification sets it. NRC documents on TSTF-577 describe maximum intervals of 24 EFPM for 600MA, 54 for 600TT and 96 for 690TT, with conditions. A plant that has not adopted that change has different limits."
    },
    {
      "q": "At what depth is a tube plugged?",
      "a": "At the limit in the plant technical specification. The standard text shows 40 per cent of nominal wall in brackets as a value for each plant to confirm. A tube may also be plugged earlier if projected growth uses up the margin."
    },
    {
      "q": "What is the difference between condition monitoring and operational assessment?",
      "a": "Condition monitoring checks whether the tubes met the performance criteria over the period just finished. The operational assessment predicts whether they will meet them until the next inspection."
    },
    {
      "q": "Can automated analysis replace human analysts?",
      "a": "It can serve as one of the independent reviews where the site has qualified it. People are still needed to resolve differences, judge unfamiliar signals and check data quality."
    }
  ],
  "related": [
    "/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification",
    "/techniques/asme-section-xi-isi-program-essentials",
    "/reactor-systems"
  ],
  "references": [
    {
      "label": "NRC document on TSTF-577 steam generator inspection intervals (ML22059A082)",
      "url": "https://www.nrc.gov/docs/ML2205/ML22059A082.pdf"
    },
    {
      "label": "TSTF-577 proposed technical specification text (ML20160A359)",
      "url": "https://www.nrc.gov/docs/ML2016/ML20160A359.pdf"
    },
    {
      "label": "NRC document on steam generator reporting and head visual exams (ML23052A123)",
      "url": "https://www.nrc.gov/docs/ML2305/ML23052A123.pdf"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://nuclear-ndt-resource.vercel.app/techniques/steam-generator-tube-inspection-eddy-current-strategies" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://nuclear-ndt-resource.vercel.app/techniques/steam-generator-tube-inspection-eddy-current-strategies", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
