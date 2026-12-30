// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "petrochemical-ndt-hub",
  "path": "/processes/amine-unit-corrosion-monitoring-and-ut-strategies",
  "title": "Amine Unit Corrosion Monitoring: CML and UT Strategy",
  "description": "Where amine units thin and where they crack, how to place CMLs so UT finds local attack, and how to examine welds without heat treatment to API RP 945.",
  "h1": "Amine unit corrosion monitoring: where to put CMLs and when thickness UT is not enough",
  "summary": "An amine unit needs two inspection plans. Thickness locations follow heat, acid gas and flow: the reboiler, the regenerator bottom, the hot rich line and the let-down valve. Crack examinations follow weld stress: carbon steel welds with no post-weld heat treatment, above all in lean amine. A good thickness trend says nothing about cracking.",
  "offer": "inspection",
  "handoff": "Consider outside support when a whole circuit needs grid scanning at elbows and valve outlets, or when welds in lean service have never had a crack examination. Send the amine type, temperatures and heat-treatment records with the request.",
  "sections": [
    {
      "heading": "Two damage questions, two separate plans",
      "html": "\u003cp>The inspector choosing points for an amine unit is often handed a line list and asked for a number of thickness readings. That answers half the question. Amine units lose wall in some places and crack in others, and the two places are often not the same.\u003c/p>\n\u003cp>Clean amine is not very corrosive to carbon steel. Trouble comes from what it carries: hydrogen sulphide, carbon dioxide, heat-stable salts, solids and degradation products. Hot metal and fast flow then decide where it bites. Cracking follows a separate logic. It needs a susceptible weld under tensile stress, and may occur where the wall has hardly thinned at all.\u003c/p>\n\u003cp>Write the two plans on separate sheets. Give each a reason for every location. Then check that no weld or pipe run has fallen between them.\u003c/p>"
    },
    {
      "heading": "Following the solvent round the loop",
      "html": "\u003cp>Lean amine enters the top of the absorber and picks up acid gas on the way down. Rich amine leaves the bottom, drops in pressure through a control valve, is heated by lean amine in an exchanger, and enters the regenerator. Steam in the reboiler drives the acid gas off. Hot lean amine returns through the exchanger and a cooler. Overhead vapour from the regenerator is wet, acidic and rich in hydrogen sulphide.\u003c/p>\n\u003cp>The rich side corrodes when acid gas comes out of solution. That happens where pressure falls, temperature rises, or both. The liquid begins to flash, and vapour and droplets hit the wall. The hot lean side can corrode if stripping is poor or if salts build up. Dead-legs collect solids and stay out of balance with the rest of the loop.\u003c/p>\n\u003cp>Iron sulphide film protects the steel until flow strips it away. The bare metal reacts, the film forms again and is stripped again. The loose sulphide then fouls exchangers and filters. A filter that plugs faster than usual can therefore be an early corrosion signal, and it reaches the control room sooner than an inspection report.\u003c/p>"
    },
    {
      "heading": "Where to place thickness locations",
      "html": "\u003ctable>\u003ccaption>Amine unit locations, what drives loss, and how to measure\u003c/caption>\u003cthead>\u003ctr>\u003cth>Location\u003c/th>\u003cth>Driver\u003c/th>\u003cth>Measuring approach\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Outlet of the rich let-down valve, and the first elbow after it\u003c/td>\u003ctd>Flashing and velocity\u003c/td>\u003ctd>Close grid on the outlet spool and on the outer curve of the elbow\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rich amine from the lean/rich exchanger to the regenerator\u003c/td>\u003ctd>Heat and acid gas release\u003c/td>\u003ctd>Grid at each elbow, reducer and tee; scan between them on the first visit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Regenerator feed nozzle and the shell opposite\u003c/td>\u003ctd>Impingement\u003c/td>\u003ctd>Scan a patch, not a spot, on the shell facing the inlet\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reboiler shell, tubes and vapour return\u003c/td>\u003ctd>Hottest metal, boiling at surfaces\u003c/td>\u003ctd>Tube testing suited to the alloy; grid at the liquid level and return line\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lean/rich exchanger, hot rich end\u003c/td>\u003ctd>Rising temperature, channel turns\u003c/td>\u003ctd>Channel and nozzle grids; tube inspection at bundle pull\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lean pump discharge and small bypasses\u003c/td>\u003ctd>Velocity in small bore\u003c/td>\u003ctd>Bands at fittings; check orifice outlets\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Regenerator overhead and condenser\u003c/td>\u003ctd>Wet acid gas, ammonia salts\u003c/td>\u003ctd>Low points and condensate lines; also a hydrogen damage question\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Drains, bridles, level taps\u003c/td>\u003ctd>Stagnant solvent and solids\u003c/td>\u003ctd>Bottom of the pipe, plus the tee to the live line\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Austenitic stainless steel is common at the reboiler and hot rich line. A stainless spool welded into a carbon steel line moves the question to the first carbon steel fitting downstream. Put a location there.\u003c/p>\n\u003cp>Published speed and loading limits differ with the solvent and the steel, so this page gives none. Take them from the solvent licensor and from the site's integrity operating windows. Record which source was used.\u003c/p>"
    },
    {
      "heading": "Example: why four readings round the pipe can miss it",
      "html": "\u003cp>Local attack is the reason amine piping surprises people. Suppose a thinned patch on the outer curve of an NPS 6 elbow is 60 mm wide, measured round the pipe. Outside diameter is 168.3 mm, so the circumference is 529 mm. The patch size is invented; the geometry is real.\u003c/p>\u003ctable>\u003ccaption>Example: gap between readings compared with a 60 mm patch\u003c/caption>\u003cthead>\u003ctr>\u003cth>Readings round the band\u003c/th>\u003cth>Working\u003c/th>\u003cth>Gap\u003c/th>\u003cth>Can the patch hide between readings?\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>529 ÷ 4\u003c/td>\u003ctd>132 mm\u003c/td>\u003ctd>Yes, easily\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8\u003c/td>\u003ctd>529 ÷ 8\u003c/td>\u003ctd>66 mm\u003c/td>\u003ctd>Yes, just\u003c/td>\u003c/tr>\u003ctr>\u003ctd>12\u003c/td>\u003ctd>529 ÷ 12\u003c/td>\u003ctd>44 mm\u003c/td>\u003ctd>No, at least one reading lands on it\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Landing on the patch is not the same as landing on its deepest point. Twelve readings would detect it. Finding the minimum takes a scan. A sound habit is to scan the whole outer curve on the first visit, record the lowest value and its position, then set the grid spacing smaller than the narrowest attack found.\u003c/p>\n\u003cp>Spacing along the pipe matters too. A band at the centre of an elbow will miss attack at the outlet weld, where the disturbed flow often strikes. Run the grid at least past that weld and on to the straight pipe.\u003c/p>"
    },
    {
      "heading": "Example: reading a rate that is speeding up",
      "html": "\u003cp>One grid point on a rich amine elbow gives three readings. The required minimum is taken as 5.2 mm. The numbers are for illustration.\u003c/p>\u003ctable>\u003ccaption>Example: long-term and short-term rate\u003c/caption>\u003cthead>\u003ctr>\u003cth>Interval\u003c/th>\u003cth>Loss\u003c/th>\u003cth>Years\u003c/th>\u003cth>Rate\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>2018 (9.4 mm) to 2025 (7.9 mm)\u003c/td>\u003ctd>1.5 mm\u003c/td>\u003ctd>7\u003c/td>\u003ctd>0.21 mm per year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2018 (9.4 mm) to 2022 (8.8 mm)\u003c/td>\u003ctd>0.6 mm\u003c/td>\u003ctd>4\u003c/td>\u003ctd>0.15 mm per year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2022 (8.8 mm) to 2025 (7.9 mm)\u003c/td>\u003ctd>0.9 mm\u003c/td>\u003ctd>3\u003c/td>\u003ctd>0.30 mm per year\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The recent rate is twice the earlier one. From 7.9 mm, the 2.7 mm left lasts nine years at 0.30 mm a year, or 12.6 years at the long-term figure. Use the faster, then ask why it changed. More acid gas, a reboiler run harder, a new valve trim or rising salts are all likely.\u003c/p>\n\u003cp>Suppose a scan then finds 7.1 mm close to the grid point. Only 1.9 mm is left, about 6.3 years at the same rate. Even that is optimistic, because the thinner spot must have lost metal faster than the grid point did. Move the location to the new minimum, keep the old one for continuity, and shorten the interval.\u003c/p>"
    },
    {
      "heading": "Cracking: the plan that thickness readings cannot replace",
      "html": "\u003cp>Amine stress corrosion cracking is a form of alkaline cracking in carbon steel. It is most associated with lean amine, with welds that had no post-weld heat treatment, and with other stressed areas such as cold bends and attachment welds. Welds touched by a repair or a steam-out deserve attention, since heat and residual stress both count.\u003c/p>\n\u003cp>API RP 945 deals with this subject. Its fourth edition, dated September 2022, addresses environmental cracking of carbon steel in amine units. It also covers cracking tied to hydrogen from wet hydrogen sulphide: sulphide stress cracking, blistering, and the stepwise and stress-oriented forms. Those lean toward the rich and overhead sections. It includes historical heat-treatment practice by amine type, so a unit that has changed solvent should check whether its original decision still stands.\u003c/p>\n\u003cp>The history is sobering. In July 1984 an amine absorber ruptured at a refinery in Romeoville, Illinois. The United States National Bureau of Standards, now NIST, examined the vessel. It found large cracks, already there before the rupture, beside the weld that joined a replacement section to the original shell. They had started in hard metal formed by the repair welding and had grown through hydrogen damage, not through amine cracking. The deepest had passed through more than 90 percent of the wall. A later repair weld therefore needs its own hardness and heat-treatment record, and its own crack examination.\u003c/p>"
    },
    {
      "heading": "Choosing a method for amine welds",
      "html": "\u003cp>Wet fluorescent magnetic particle testing on the inside surface is the workhorse for carbon steel vessels. The surface must be cleaned to bare metal, and iron sulphide has to be removed with care because dry deposits can ignite. Alternating current field measurement can screen with less surface preparation.\u003c/p>\n\u003cp>From the outside, angle-beam or phased array ultrasonics can find cracks growing from the inside of piping welds. These cracks are branched, tight and often filled with scale. They return weak, scattered echoes that look unlike a clean fatigue crack. Tell the examiner what is expected, and use reference pieces that suit it. Straight-beam scanning beside welds in the rich and overhead areas looks for blisters and stepwise cracking.\u003c/p>\n\u003cp>Penetrant testing is a fallback on carbon steel and the normal surface method on stainless parts. No external method covers small fillet welds and socket welds well. Where those cannot be examined, material and heat-treatment records carry the argument.\u003c/p>"
    },
    {
      "heading": "Process data that should move the inspection date",
      "html": "\u003cp>Thickness readings arrive years apart. Laboratory results arrive weekly. Agree which results reach the inspector and what each one triggers.\u003c/p>\n\u003cul>\u003cli>Heat-stable salts, chlorides or solids above the site limit: bring forward the hot lean and reboiler checks.\u003c/li>\u003cli>Rich loading above the site limit: check the let-down valve outlet and the regenerator feed line.\u003c/li>\u003cli>Rising iron in the solvent, or shorter filter life: something is corroding now, so review the whole loop.\u003c/li>\u003cli>Reboiler steam temperature or skin temperature raised: check the shell and tubes at the next opportunity.\u003c/li>\u003cli>Change of solvent: reopen the heat-treatment and cracking review.\u003c/li>\u003c/ul>\n\u003cp>Corrosion probes and fixed ultrasonic sensors fill the gap between surveys. They speak only for the spot where they sit. Place them at the worst grid point, and check them against a manual reading.\u003c/p>\n\u003cp>Ask for the solvent sample point as well as the result. A lean sample drawn after the filter can look clean while the hot rich line is losing metal. Compare iron in the rich and lean streams on the same day, and keep the dates beside the thickness trend so that the two histories can be read together.\u003c/p>"
    },
    {
      "heading": "Recording and acting on a finding",
      "html": "\u003cp>Each location needs a sketch with dimensions from a weld, the grid origin and direction, instrument details, surface temperature, and the lowest value with its coordinates. Each weld examined for cracks needs its heat-treatment status, method, coverage, surface condition and result. Write \"not examined\" where that is the truth.\u003c/p>\n\u003cp>For thinning, confirm, scan the edges, calculate from the faster rate, and pass anything near the limit to the piping or vessel engineer. For cracks, extend the search to every similar weld in the same service, because one crack is rarely alone. Repairs need a procedure with the right heat treatment, plus a check of the hydrogen condition of the steel. Fitness-for-service decisions stay with the owner's engineer.\u003c/p>\n\u003cp>Small leaks are serious here because the solvent may release hydrogen sulphide. Follow the unit's gas testing and escape rules before removing lagging from a wet patch. The \u003ca href=\"/equipment\">equipment page\u003c/a> and the \u003ca href=\"/tools/damage-question-to-examination-scope\">scope worksheet\u003c/a> help to turn both plans into work packs.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Which part of an amine unit corrodes fastest?",
      "a": "It varies, but the hot rich line, let-down valve outlet, regenerator bottom and reboiler are the usual suspects. They combine heat, acid gas release and high flow. Check these first with grids or scans."
    },
    {
      "q": "How many CMLs does an amine circuit need?",
      "a": "Enough to cover each different driver in the circuit. Judge the number by the size of local attack expected and by the spread of past readings, and not by pipe length alone."
    },
    {
      "q": "Can thickness UT find amine cracking?",
      "a": "No. A straight-beam thickness probe is not made to see cracks standing up from the inside surface. Use wet fluorescent magnetic particle inside, or a proven angle-beam or phased array procedure from outside."
    },
    {
      "q": "Does post-weld heat treatment stop amine cracking?",
      "a": "It lowers the residual stress that drives cracking and is the main preventive step in carbon steel. A later repair without it can bring the risk back, so keep records for every weld."
    },
    {
      "q": "Is stainless steel immune in amine service?",
      "a": "It resists the general attack that thins carbon steel, but chlorides can crack or pit it when hot. The first carbon steel fitting downstream also needs a monitoring location."
    },
    {
      "q": "What does API RP 945 cover?",
      "a": "It addresses avoiding environmental cracking of carbon steel equipment in amine units, including inspection, repair and heat treatment. The fourth edition is dated September 2022. It is not a general thinning guide."
    }
  ],
  "related": [
    "/tools/damage-question-to-examination-scope",
    "/equipment",
    "/processes/sulfidation-corrosion-crude-units-monitoring-program"
  ],
  "references": [
    {
      "label": "API RP 945, fourth edition (2022) preview: Avoiding Environmental Cracking in Amine Units",
      "url": "https://store.accuristech.com/api/products/preview/2502421"
    },
    {
      "label": "NIST (NBSIR 86-3049): examination of a pressure vessel that ruptured at a Chicago-area refinery, 1984",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir86-3049.pdf"
    },
    {
      "label": "IChemE Safety Centre: Romeoville incident summary, 23 July 1984",
      "url": "https://www.icheme.org/media/15362/romeoville-incident-summary-23-jul-84.pdf"
    },
    {
      "label": "Digital Refining: the corrosion-fouling cycle in amine systems",
      "url": "https://www.digitalrefining.com/article/1001550/the-corrosion-fouling-cycle-in-amine-systems"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://petrochemical-ndt-hub.vercel.app/processes/amine-unit-corrosion-monitoring-and-ut-strategies" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://petrochemical-ndt-hub.vercel.app/processes/amine-unit-corrosion-monitoring-and-ut-strategies", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
