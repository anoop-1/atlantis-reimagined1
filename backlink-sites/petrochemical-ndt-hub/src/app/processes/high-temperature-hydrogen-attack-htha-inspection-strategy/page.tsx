// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "petrochemical-ndt-hub",
  "path": "/processes/high-temperature-hydrogen-attack-htha-inspection-strategy",
  "title": "HTHA Inspection Strategy: Screening, UT and Its Limits",
  "description": "An HTHA inspection strategy for refinery engineers: check real hydrogen conditions, rank non-PWHT welds, choose TOFD or phased array and know what UT misses.",
  "h1": "HTHA inspection strategy: screen the conditions first, then scan the welds",
  "summary": "Start with operating conditions, not with a probe. Work out the hydrogen partial pressure and metal temperature each component has really seen, compare them with the current API RP 941 curves, and put carbon steel welds without post-weld heat treatment at the top. Ultrasonic testing can find developed damage. It cannot prove that early damage is absent.",
  "offer": "consulting",
  "handoff": "Outside support makes sense when screening leaves carbon steel or carbon-half-moly welds close to a curve and the site has no operator proven on real damaged samples. Ask for the demonstration evidence before the scan plan.",
  "sections": [
    {
      "heading": "The order of work that holds up",
      "html": "\u003cp>High temperature hydrogen attack, or HTHA, is the damage hydrogen does to steel when it enters hot metal and reacts with the carbon inside. This page is written for the fixed equipment engineer who has been asked whether the unit is covered for HTHA and who needs a defensible answer.\u003c/p>\n\u003cp>The order matters. Find every component in hot hydrogen. Establish what conditions it has really seen. Compare those with the curves and with the fabrication record. Replace or upgrade what should not be there. Only then inspect what is left. The United States Chemical Safety Board (CSB) put inspection low in the order of protection, because the damage is microscopic, can be very local, and is missed by many examiners.\u003c/p>"
    },
    {
      "heading": "What happens inside the steel",
      "html": "\u003cp>Hydrogen gas splits into atoms at the hot surface and the atoms move into the wall. Where they meet carbides they form methane. Methane molecules are too large to leave. Pressure builds in tiny voids along the grain boundaries, and the steel loses carbon and strength at the same time.\u003c/p>\n\u003cp>The process has stages. At first there is an incubation period, with cavities around a ten-thousandth of a millimetre across. Nothing in the field sees those. Next the voids link into fissures that can be seen under an optical microscope, and that careful advanced ultrasonics may detect. Finally the fissures join into cracks. By then little time may be left, and the wall may show no thinning or bulging as a warning.\u003c/p>\n\u003cp>This is a different problem from hydrogen embrittlement at low temperature and from wet hydrogen sulphide cracking. Those happen when the steel is cool. A technique or acceptance rule borrowed from either one does not carry over.\u003c/p>"
    },
    {
      "heading": "Building the screening list from real conditions",
      "html": "\u003cp>Design data sheets are a starting point only. Metal temperature drifts as exchangers foul, bypasses open and catalyst ages. Pull operating history, not one good day. In the Tesoro Anacortes investigation, the CSB found HTHA in a region the curve had treated as safe, and it stressed checking actual process conditions.\u003c/p>\n\u003cp>Hydrogen partial pressure is the hydrogen share of the vapour multiplied by the absolute pressure. Two slips are common: using gauge pressure, and using a composition that counts liquid. The example below uses invented values.\u003c/p>\u003ctable>\u003ccaption>Example: hydrogen partial pressure for three exchanger positions\u003c/caption>\u003cthead>\u003ctr>\u003cth>Position\u003c/th>\u003cth>Total pressure\u003c/th>\u003cth>Hydrogen in vapour\u003c/th>\u003cth>Working\u003c/th>\u003cth>Partial pressure\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Feed/effluent exchanger, hot end\u003c/td>\u003ctd>485 psig\u003c/td>\u003ctd>62 mol %\u003c/td>\u003ctd>(485 + 14.7) × 0.62\u003c/td>\u003ctd>310 psia\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Same exchanger, after recycle change\u003c/td>\u003ctd>485 psig\u003c/td>\u003ctd>75 mol %\u003c/td>\u003ctd>(485 + 14.7) × 0.75\u003c/td>\u003ctd>375 psia\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Low-pressure off-gas cooler\u003c/td>\u003ctd>35 psig\u003c/td>\u003ctd>80 mol %\u003c/td>\u003ctd>(35 + 14.7) × 0.80\u003c/td>\u003ctd>40 psia\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The recycle change adds about 65 psi of hydrogen partial pressure with no movement on the pressure gauge. A management-of-change review that looked only at total pressure would have passed it.\u003c/p>\n\u003cp>The CSB advised prohibiting carbon steel in hydrogen above 400 °F when the partial pressure is over 50 psia. The third position falls below that pressure, but only by 10 psi, so its margin deserves a note. Component screening in API RP 581 is reported to start in the same area, at 350 °F and 50 psia. These are screens for attention, not proof that lower conditions are harmless.\u003c/p>"
    },
    {
      "heading": "Reading the Nelson curves with care",
      "html": "\u003cp>API RP 941 holds the curves that plot metal temperature against hydrogen partial pressure for each steel. The eighth edition, issued in 2016, separated carbon steel into curves with and without post-weld heat treatment. An addendum followed in 2020, and a ninth edition was in preparation during 2026. The CSB has warned that the newer line for steel without heat treatment still does not account for every condition at Anacortes. Check which edition is current and which one your site program names, because a study done against an older edition may have used one carbon steel line for both cases.\u003c/p>\n\u003cp>Treat the curves as a record of experience. They are drawn from reported service, and points can be added when a failure turns up in a place nobody expected. Ask four questions of each point plotted.\u003c/p>\n\u003cul>\u003cli>Is the temperature metal temperature at the hottest location, or bulk fluid temperature at the nozzle?\u003c/li>\u003cli>Was the highest sustained operation used, including end-of-run?\u003c/li>\u003cli>Is the steel confirmed? Carbon-half-moly steel has a poor record and should not be granted its historic credit.\u003c/li>\u003cli>Is the heat treatment proven by a chart, or assumed from a drawing note?\u003c/li>\u003c/ul>\n\u003cp>Under normal refinery conditions, API RP 571 lists 300-series stainless steel and steels with 5, 9 and 12 percent chromium as not susceptible. A stainless overlay on carbon steel is another matter. It can reduce the hydrogen reaching the base metal, but credit for that needs an engineer's calculation.\u003c/p>"
    },
    {
      "heading": "Which components move to the front of the queue",
      "html": "\u003ctable>\u003ccaption>Ranking factors and the evidence to collect\u003c/caption>\u003cthead>\u003ctr>\u003cth>Factor\u003c/th>\u003cth>Moves up the list\u003c/th>\u003cth>Evidence\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Steel\u003c/td>\u003ctd>Carbon steel, carbon-half-moly\u003c/td>\u003ctd>Mill certificate, or analysis of the component\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld heat treatment\u003c/td>\u003ctd>None, unknown, or lost through a later field repair\u003c/td>\u003ctd>Furnace chart, repair file, hardness as support\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stress\u003c/td>\u003ctd>Nozzles, restrained welds, hot-bent elbows, supports\u003c/td>\u003ctd>Drawings, piping stress model, site walk\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Temperature margin\u003c/td>\u003ctd>Close to the curve at any time in life\u003c/td>\u003ctd>Historian data, tube bundle fouling record, infrared survey\u003c/td>\u003c/tr>\u003ctr>\u003ctd>History\u003c/td>\u003ctd>Past cracking or leaks near welds in the same loop\u003c/td>\u003ctd>Work orders, old inspection reports\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Consequence\u003c/td>\u003ctd>Large hydrogen inventory, people nearby\u003c/td>\u003ctd>Process hazard analysis\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Damage usually starts at or near the inside surface, in the heat-affected zone of welds and just beyond it. It favours stress raisers. Two welds on the same vessel can differ, and so can two points on one weld. Rank welds, not equipment tags.\u003c/p>\n\u003cp>Look also for the odd pieces: a carbon steel spool added during a repair, a drain, a dead-leg, a bypass, a thermowell boss. Material mix-ups live there. Positive material identification belongs in the first year of the program.\u003c/p>"
    },
    {
      "heading": "Choosing the ultrasonic set-up",
      "html": "\u003cp>Ordinary pulse-echo inspection for thickness or weld flaws is not an HTHA examination. A reviewed body of research agrees that conventional ultrasonics does not detect early fissuring. A published comparison found time-of-flight diffraction (TOFD) and phased array, with or without the total focusing method, to be the most useful. It judged velocity ratio, amplitude and spatial averaging unreliable. Other researchers still rate backscatter well. The specialists do not all agree, and a scope should say so.\u003c/p>\n\u003cp>A workable set-up combines at least two views of the same volume.\u003c/p>\n\u003col>\u003cli>\u003cstrong>TOFD across the weld\u003c/strong> to cover the full thickness quickly and show clouds of small diffraction signals near the inside wall.\u003c/li>\u003cli>\u003cstrong>Phased array or full-matrix data\u003c/strong> with a high-frequency, tightly focused beam on the inner third of the wall and on both heat-affected zones.\u003c/li>\u003cli>\u003cstrong>A straight-beam view\u003c/strong> of the base metal beside the weld, since attack is not confined to the weld itself.\u003c/li>\u003c/ol>\n\u003cp>Grind weld caps where the scan needs it and the owner allows it. Map scanner access before the outage. Small nozzles, fillet welds and reinforcing pads may have no useful scan at all. List them as not examined, and return them to the material-upgrade discussion.\u003c/p>\n\u003cp>Demand proof on damaged steel. Machined holes and notches show that a beam reaches a place. They do not show that an examiner can tell methane fissures from inclusions. Ask for blind trials on samples with service damage, or on accepted laboratory substitutes, for the same person who will review the data.\u003c/p>"
    },
    {
      "heading": "Telling fissures from harmless reflectors",
      "html": "\u003cp>Steel carries inclusions, laminations and grain noise. A cluster of faint echoes near the inside surface may be any of these. Use comparison. Scan the same plate well away from heat and hydrogen, such as a cooler course from the same heat of steel. Scan at two frequencies. Look at whether the signals start at the inside wall and fade toward the outside, whether they follow the heat-affected zone, and whether they were present in earlier raw data.\u003c/p>\n\u003cp>Field replication can confirm a finding where the inside surface is reachable. The surface is polished, etched and copied, then read at roughly 50 to 200 times magnification. A replica shows only the surface it touched. Damage a few millimetres deeper, or beneath an overlay, will not appear. A boat sample or a removed section gives the firmest answer, and leaves a repair to plan.\u003c/p>\n\u003cp>Agree the wording of results before the scan starts. Three outcomes are enough: signals consistent with attack, signals explained by another cause, and signals not resolved. The third should lead to a named next step with a date, not to a quiet pass.\u003c/p>\n\u003cp>Sizing is weak in the early stages. Published work suggests ultrasonics can estimate damage depth only once some 10 to 20 percent of the wall is fissured. A report that offers a depth to the tenth of a millimetre on faint scatter is claiming more than the physics gives.\u003c/p>"
    },
    {
      "heading": "What to write down for every weld",
      "html": "\u003ctable>\u003ccaption>Example record for one weld (values invented)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Field\u003c/th>\u003cth>Entry\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Weld and position\u003c/td>\u003ctd>E-14B shell, girth weld C2, 0–360° from top centre\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Steel and heat treatment\u003c/td>\u003ctd>Carbon steel; no furnace chart found; treated as not heat-treated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Highest sustained condition\u003c/td>\u003ctd>505 °F metal, 310 psia hydrogen, end of run\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Curve used\u003c/td>\u003ctd>Edition, figure and line named, with the margin stated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coverage\u003c/td>\u003ctd>330 of 360 degrees; 30 degrees blocked by a support saddle\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Data kept\u003c/td>\u003ctd>Raw TOFD and array files, set-up file, probe serial numbers\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Result\u003c/td>\u003ctd>No scatter above the comparison area, for damage of the size shown in the demonstration\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Next action\u003c/td>\u003ctd>Replacement study opened; repeat scan on the same set-up\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Coverage of 330 out of 360 degrees is 91.7 percent. State the missing 8.3 percent by position. If a hot spot sits behind the saddle, the blocked arc may be the part that matters.\u003c/p>"
    },
    {
      "heading": "If damage is found, or cannot be excluded",
      "html": "\u003cp>Suspected HTHA is a reason to call the owner's engineer the same day. The material around the finding has lost toughness and strength by an unknown amount, so usual crack-growth thinking may not hold. Whether equipment may run is a fitness-for-service matter under API 579-1/ASME FFS-1 and stays with that engineer. Do not weld on suspect steel before a metallurgist has agreed the approach. Methane and hydrogen left in the metal can open new cracks.\u003c/p>\n\u003cp>The lasting answer is usually a better steel. A clean scan may support continued operation for a defined period while the replacement is bought. It should not become a reason to repeat scans for decades. Log each choice, including deferrals, in the \u003ca href=\"/guides/turnaround-emergent-scope-decision-log\">turnaround decision log\u003c/a>, and restart screening whenever feed, recycle purity or temperature changes. The same high-pressure loops carry other mechanisms too. The page on \u003ca href=\"/processes/hydroprocessing-reactor-internals-inspection-2026\">hydroprocessing reactor entry\u003c/a> deals with overlay and support cracking.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can ultrasonic testing detect early HTHA?",
      "a": "Not reliably. Cavities in the incubation stage are far too small. Advanced methods such as TOFD and focused phased array may detect linked fissures, given a proven procedure and an examiner tested on damaged steel."
    },
    {
      "q": "Is carbon steel below the Nelson curve safe?",
      "a": "Not automatically. The CSB reported damage at Tesoro Anacortes in a region the curve then treated as safe. Use the current edition, the right heat-treatment line and real metal temperatures, and keep a margin."
    },
    {
      "q": "Does post-weld heat treatment prevent HTHA?",
      "a": "It lowers residual stress and improves resistance, which is why API RP 941 now separates the two carbon steel cases. It does not make carbon steel immune when temperature or hydrogen pressure is too high."
    },
    {
      "q": "Which steels resist hydrogen attack?",
      "a": "Resistance rises with chromium and molybdenum, which hold carbon in stable carbides. API RP 571 lists 5, 9 and 12 percent chromium steels and 300-series stainless as not susceptible under normal refinery conditions."
    },
    {
      "q": "How is HTHA confirmed?",
      "a": "By metallography. Replication shows surface damage where the metal can be reached and polished. A boat sample or removed section shows damage through the depth. Ultrasonic signals alone are an indication, not a confirmation."
    },
    {
      "q": "How often should susceptible welds be rescanned?",
      "a": "No interval turns inspection into a control for unsuitable steel. If a weld must stay for a time, the owner's engineer sets the date from the margin, the demonstrated detection size and the consequence."
    }
  ],
  "related": [
    "/processes/hydroprocessing-reactor-internals-inspection-2026",
    "/guides/turnaround-emergent-scope-decision-log",
    "/guides/damage-question-to-examination-scope"
  ],
  "references": [
    {
      "label": "US Chemical Safety Board: safety alert on preventing high temperature hydrogen attack",
      "url": "https://www.csb.gov/assets/1/20/Safety_Alert_HTHA_Final.pdf"
    },
    {
      "label": "US Chemical Safety Board: Tesoro Anacortes heat exchanger rupture, investigation report",
      "url": "https://www.csb.gov/assets/1/6/tesoro_anacortes_2014-may-01.pdf?15244"
    },
    {
      "label": "Journal of Materials Engineering and Performance: review of high temperature hydrogen attack",
      "url": "https://link.springer.com/article/10.1007/s11665-021-06045-z"
    },
    {
      "label": "API RP 941 (2016) with Addendum 1 (2020): catalogue record",
      "url": "https://infostore.saiglobal.com/en-au/standards/api-rp-941-2016-add-1-2020-97217_saig_api_api_2871901/"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://petrochemical-ndt-hub.vercel.app/processes/high-temperature-hydrogen-attack-htha-inspection-strategy" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://petrochemical-ndt-hub.vercel.app/processes/high-temperature-hydrogen-attack-htha-inspection-strategy", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
