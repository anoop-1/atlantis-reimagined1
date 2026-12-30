// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "corrosion-management-ndt",
  "path": "/management/microbiologically-influenced-corrosion-mic-detection",
  "title": "MIC Detection: Proving Microbes Caused the Corrosion",
  "description": "How to detect microbiologically influenced corrosion: where pits form, why spot UT misses them, how to sample before air spoils it, and how to weigh evidence.",
  "h1": "Microbiologically Influenced Corrosion: Finding the Pits and Proving the Cause",
  "summary": "No inspection tool detects microbes. Ultrasonic scanning and in-line tools find pits. Showing that microbes drove them takes metallurgical, chemical and microbiological evidence that agree, taken from samples kept fresh. A positive bacteria count alone proves little, because microbes live almost everywhere there is water. Plan the sampling kit before the pipe is opened.",
  "offer": "consulting",
  "handoff": "Specialist help is worth arranging before a suspect section is cut, because samples cannot be recovered once the surface has dried. Ask for a written sampling plan, named laboratories and a report that states what the evidence does not show.",
  "sections": [
    {
      "heading": "Two jobs that need different people",
      "html": "\u003cp>Microbiologically influenced corrosion (MIC) is corrosion that microbes start, speed up or keep going. The microbes sit in a film or deposit on the metal and change the chemistry underneath. The metal is still lost by ordinary electrochemical corrosion. That is why MIC leaves no unique mark that a probe can recognise.\u003c/p>\u003cp>This guide is for the integrity engineer whose produced-water line has just shown isolated deep pits. Two jobs follow. The inspection job is to find every pit of that kind and measure it. The diagnosis job is to show why the pits grew. They have different tools, different timing and different ways to go wrong.\u003c/p>\u003cp>Do not let the second hold up the first. Thickness decides whether the line is safe this week. Cause decides what stops the next pit.\u003c/p>"
    },
    {
      "heading": "Where to look for it",
      "html": "\u003cp>Microbes need water, food and a place to settle. Flow that never lets solids drop out gives them little chance. Look where water is present and still.\u003c/p>\u003ctable>\u003ccaption>Likely sites and the reason\u003c/caption>\u003cthead>\u003ctr>\u003cth>Site\u003c/th>\u003cth>Why it suits microbes\u003c/th>\u003cth>What to scan\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Low points and dead legs in produced-water or crude lines\u003c/td>\u003ctd>Water and solids settle out\u003c/td>\u003ctd>Bottom quarter, full length of the low section\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fire water and hydrotest-filled piping\u003c/td>\u003ctd>Long stagnant periods, untreated water left behind\u003c/td>\u003ctd>Bottom of pipe, plus weld lines\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tank bottoms under a water layer\u003c/td>\u003ctd>Still water, sludge, fuel as food\u003c/td>\u003ctd>Floor plates near the sump and low areas\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cooling water exchangers\u003c/td>\u003ctd>Warmth, nutrients, deposits\u003c/td>\u003ctd>Under deposits and at low-flow tubes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Buried pipe under disbonded coating\u003c/td>\u003ctd>Moist soil held against steel\u003c/td>\u003ctd>Outside surface at coating damage, clay and wet ground\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stainless steel left wet after testing\u003c/td>\u003ctd>Films form at weld heat tint\u003c/td>\u003ctd>Weld and the band beside it\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Temperature limits it. Very hot systems rule out most species, though some survive in surprisingly warm water. A line that runs hot can still be a host during a long shutdown. Ask how it was laid up, not only how it runs.\u003c/p>"
    },
    {
      "heading": "Why spot thickness readings miss it",
      "html": "\u003cp>MIC tends to give scattered pits with sound wall between them. A thickness survey with one reading every so often is built for general thinning. The sum below shows the mismatch. It assumes a round pit 10 mm across, a probe that senses a 10 mm circle, and a hit whenever the two overlap.\u003c/p>\u003ctable>\u003ccaption>Example: chance that a spot grid touches one 10 mm pit\u003c/caption>\u003cthead>\u003ctr>\u003cth>Grid spacing\u003c/th>\u003cth>Catch area ÷ grid square\u003c/th>\u003cth>Chance of touching the pit\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>50 mm\u003c/td>\u003ctd>314 ÷ 2,500 square mm\u003c/td>\u003ctd>About 13%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>25 mm\u003c/td>\u003ctd>314 ÷ 625 square mm\u003c/td>\u003ctd>About 50%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10 mm\u003c/td>\u003ctd>Circles overlap fully\u003c/td>\u003ctd>Close to certain\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The catch area is a circle of 10 mm radius, or 314 square millimetres. A touch at the edge may still give a poor reading, so these chances are generous. The figures are illustrative.\u003c/p>\u003cp>The practical answer is full-coverage scanning where pits are expected. Automated or encoded ultrasonic corrosion mapping gives a picture and a depth. Magnetic flux leakage finds pits fast over pipe or tank floor, then ultrasonics sizes them. Guided waves flag larger loss but pass over isolated pits. In-line inspection covers long pipelines, with limits on the smallest pit it reports.\u003c/p>"
    },
    {
      "heading": "Pit shape is a hint, never proof",
      "html": "\u003cp>Many guides show cups inside cups, tunnels, or striped pits and label them MIC. Such shapes have been linked with it. They have also been produced without any microbes, by carbon dioxide attack, by under-deposit corrosion and by banding in the steel itself.\u003c/p>\u003cp>Record the shape, because it belongs to the evidence. Note the pit width and depth, whether pits overlap, whether the mouth is narrower than the body, and what fills them. Take the photograph with a scale and before cleaning. Then set the shape beside the chemistry and the biology.\u003c/p>"
    },
    {
      "heading": "Three lines of evidence",
      "html": "\u003cp>A failure analysis article by Eckert and Skovhus in Materials Performance (February 2019) sets the aim clearly: consistent, independent results from metallurgical, chemical and microbiological work, read together with the design and operating history. It also notes that no industry consensus procedure exists for investigating MIC failures.\u003c/p>\u003ctable>\u003ccaption>What each line can and cannot show\u003c/caption>\u003cthead>\u003ctr>\u003cth>Evidence\u003c/th>\u003cth>Typical work\u003c/th>\u003cth>Supports MIC when\u003c/th>\u003cth>Weak on its own because\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Metallurgical\u003c/td>\u003ctd>Pit map, depth, sections, microscope work\u003c/td>\u003ctd>Pits sit under deposits and film, with no better explanation\u003c/td>\u003ctd>Other mechanisms make the same shapes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Chemical\u003c/td>\u003ctd>Water, gas and deposit analysis\u003c/td>\u003ctd>Products fit the reactions that the microbes present can carry out\u003c/td>\u003ctd>The same products form without microbes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Microbiological\u003c/td>\u003ctd>Culture bottles, genetic counts, sequencing, activity tests\u003c/td>\u003ctd>The right groups are active and far more numerous at pits than beside them\u003c/td>\u003ctd>Presence is not activity; many cells may be dormant\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Operating history\u003c/td>\u003ctd>Water cuts, flow, biocide and pigging logs, lay-up\u003c/td>\u003ctd>Pits started after a change that favoured microbes\u003c/td>\u003ctd>Records have gaps\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The comparison with clean metal is the step most often skipped. Without a sample from an uncorroded area nearby, there is nothing to say that the numbers at the pit are high.\u003c/p>"
    },
    {
      "heading": "Sampling: the first hour decides the result",
      "html": "\u003cp>Air is the enemy. Some corrosion products change their mineral form when exposed. Films dry out and cells die. The article gives an example of pipe from a system with hydrogen sulphide in the gas that showed no sulphide after the pipe had lain outdoors. A laboratory can only report what arrives.\u003c/p>\u003ctable>\u003ccaption>Order of work when a suspect section is opened\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Do\u003c/th>\u003cth>Avoid\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Before opening\u003c/td>\u003ctd>Book the laboratory; pack sterile tools, cold packs, containers and labels\u003c/td>\u003ctd>Asking what the laboratory needs after the cut\u003c/td>\u003c/tr>\u003ctr>\u003ctd>On opening\u003c/td>\u003ctd>Photograph wet; sample liquid, then deposit and film, then the pit surface\u003c/td>\u003ctd>Hosing down, wire brushing or solvent wipes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Same visit\u003c/td>\u003ctd>Take a matching set from an uncorroded area\u003c/td>\u003ctd>One sample from the worst pit only\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Before shipping\u003c/td>\u003ctd>Seal, label with position and time, keep cold\u003c/td>\u003ctd>Leaving the bag in a hot vehicle\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shipping\u003c/td>\u003ctd>Aim for next-day delivery for biology\u003c/td>\u003ctd>Mixed boxes with no chain of custody\u003c/td>\u003c/tr>\u003ctr>\u003ctd>The metal\u003c/td>\u003ctd>Cap or wrap the cut section, keep it dry after sampling\u003c/td>\u003ctd>Flame cutting close to the pits\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Remote sites need another plan. Preserved samples for genetic work, field culture bottles filled on the spot or nitrogen-flushed containers may be options. Agree it with the laboratory. ASTM E1492 covers how evidence is received, documented and stored.\u003c/p>"
    },
    {
      "heading": "Reading the laboratory report",
      "html": "\u003cp>Different tests answer different questions. Results from two laboratories may not match, because methods differ.\u003c/p>\u003cul>\u003cli>\u003cstrong>Culture bottles\u003c/strong> show what can grow in that bottle. Many microbes will not, so a low count is not an all-clear.\u003c/li>\u003cli>\u003cstrong>Genetic counts\u003c/strong> show how many cells of a target group are there, alive or dead, depending on the method.\u003c/li>\u003cli>\u003cstrong>Sequencing\u003c/strong> lists who is present. It says nothing about whether they are active.\u003c/li>\u003cli>\u003cstrong>Activity tests\u003c/strong> show living material at the time of sampling and spoil quickly.\u003c/li>\u003c/ul>\u003cp>Water samples and wall samples also differ. Cells floating in the water are the ones that left. The film on the wall does the damage. A clean water count with heavy wall growth is common after a biocide dose. Ask which one the report describes.\u003c/p>"
    },
    {
      "heading": "Worked example: weighing three cases",
      "html": "\u003cp>These cases are invented to show the reasoning. Each has the same deepest pit: 4 mm in a 9 mm wall.\u003c/p>\u003ctable>\u003ccaption>Example: same pit, three conclusions\u003c/caption>\u003cthead>\u003ctr>\u003cth>Case\u003c/th>\u003cth>Metallurgical\u003c/th>\u003cth>Chemical\u003c/th>\u003cth>Microbiological\u003c/th>\u003cth>Fair conclusion\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A\u003c/td>\u003ctd>Pits under sludge at low point only\u003c/td>\u003ctd>Iron sulphide in deposit; no hydrogen sulphide in the gas supply\u003c/td>\u003ctd>Sulphate reducers 1,000 times higher at the pit than on clean wall\u003c/td>\u003ctd>MIC likely; all three agree\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B\u003c/td>\u003ctd>Pits along the whole line, top and bottom\u003c/td>\u003ctd>Iron carbonate; high carbon dioxide\u003c/td>\u003ctd>Low counts, same at pit and clean wall\u003c/td>\u003ctd>Carbon dioxide corrosion more likely\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C\u003c/td>\u003ctd>Pits at low point\u003c/td>\u003ctd>Deposit dried for three weeks\u003c/td>\u003ctd>No wall sample; water count positive\u003c/td>\u003ctd>Not settled; do not write MIC\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Case C is the usual one. The honest report says \"MIC possible, evidence incomplete\" and lists what to collect next time. Calling it MIC would send the site to a biocide programme that may do nothing. Ruling it out would be just as weak.\u003c/p>"
    },
    {
      "heading": "Acting on it, and checking that the action worked",
      "html": "\u003cp>Wall loss first. Compare the lowest reading with the required thickness and pass anything close to it to the owner's engineer. Then deal with the cause.\u003c/p>\u003col>\u003cli>Remove the water and solids: drain points, pigging, dead-leg removal, better lay-up.\u003c/li>\u003cli>Clean before dosing. Biocide does not reach far under a thick deposit.\u003c/li>\u003cli>Dose with a product and contact time shown to work on wall films, not only on floating cells.\u003c/li>\u003cli>Watch the wall. Use coupons or removable spools at the low point, where the pits were.\u003c/li>\u003cli>Re-scan the same area on the same grid. Growth of the known pits is the only result that counts for integrity.\u003c/li>\u003c/ol>\u003cp>For a check on numbers: if the 4 mm pit was found after eight years, its average growth is 0.5 mm a year. A re-scan after one year would show 0.5 mm if nothing had changed. That is close to the scatter of many field readings on rough pits. Two years gives 1.0 mm and a clearer answer, provided the remaining wall allows the wait. If it does not, repair and monitor beside the repair.\u003c/p>\u003cp>Keep the plan narrow at first. Pick one low point, treat it, measure it and learn from it before rolling the same dose out across the field. If the pits keep growing after the wall has been cleaned and dosed, go back to the evidence table. The mechanism may have been misread, or the treatment may never have reached the metal.\u003c/p>\u003cp>Write the test of success before the treatment begins: which pits, which grid, which date, and how much change would count as growth. A target set afterwards tends to match whatever was measured.\u003c/p>\u003cp>Pits often grow fast and then pause, so an average can mislead both ways. The guide to \u003ca href=\"/management/corrosion-rate-vs-thickness-trends-what-the-data-says\">coupons and pH monitoring\u003c/a> covers what each tool can show between scans.\u003c/p>"
    },
    {
      "heading": "What the final file should contain",
      "html": "\u003cul>\u003cli>Location, clock position, elevation and flow state of every pit group.\u003c/li>\u003cli>Scan coverage, set-up and the area that was not reachable.\u003c/li>\u003cli>Pit depths with method, plus images before and after cleaning.\u003c/li>\u003cli>Sample list with position, time taken, storage and arrival time.\u003c/li>\u003cli>Results from pit and clean areas side by side.\u003c/li>\u003cli>Other mechanisms considered, and why each was kept or dropped.\u003c/li>\u003cli>A confidence statement in plain words, and the next step.\u003c/li>\u003c/ul>\u003cp>Such a file can be reopened when the next leak appears. A one-line entry reading \"MIC\" cannot. See also MIC as a damage type, \u003ca href=\"/types\">pitting\u003c/a> and the \u003ca href=\"/industry\">pipeline corrosion page\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can ultrasonic testing detect MIC?",
      "a": "It can detect and size the pits. It cannot tell what caused them. The cause needs metallurgical, chemical and microbiological evidence together with the operating history."
    },
    {
      "q": "Does a positive bacteria test mean MIC?",
      "a": "No. Microbes are found in most water systems, corroded or not. The result carries weight when the relevant groups are active and clearly more numerous at the pits than on nearby sound metal."
    },
    {
      "q": "Are sulphate-reducing bacteria the only cause?",
      "a": "No. They are the best known. Acid producers, methane producers, iron oxidisers and others are linked with corrosion too, and mixed films are normal. A test for one group can miss the rest."
    },
    {
      "q": "How soon must samples reach the laboratory?",
      "a": "As soon as possible. Microbiology samples are typically kept cold and delivered within about a day. Where that cannot be done, agree a preservation method with the laboratory before the work starts."
    },
    {
      "q": "Can MIC attack stainless steel?",
      "a": "Yes. Pits near welds in stainless piping left wet after a pressure test are a well-known pattern. Good water quality, prompt draining and drying reduce the risk."
    },
    {
      "q": "Is biocide enough to stop it?",
      "a": "Seldom by itself. Deposits shield the film. Cleaning, water removal and flow come first, and the wall must be measured again to show that growth has slowed."
    }
  ],
  "related": [
    "/types",
    "/industry",
    "/management/corrosion-rate-vs-thickness-trends-what-the-data-says"
  ],
  "references": [
    {
      "label": "Eckert and Skovhus: MIC failure analysis, Materials Performance, February 2019 (hosted by Western University)",
      "url": "https://www.uwo.ca/sci/correct/csi_cat/csi_2026calgary/e_2019_final_mp-feb-2019-mic-fa-eckert-and-skovhus.pdf"
    },
    {
      "label": "PHMSA: Internal corrosion fact sheet",
      "url": "https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/FSInternalCorrosion/"
    },
    {
      "label": "PHMSA meeting archive: Little, MIC and internal corrosion",
      "url": "https://primis-meetings.phmsa.dot.gov/archive/Little_-_MIC_and_Internal_Corrosion.pdf"
    },
    {
      "label": "NACE TM0212: detection, testing and evaluation of MIC on internal pipeline surfaces (preview)",
      "url": "https://webstore.ansi.org/preview-pages/NACE/preview_NACE+TM0212-2018.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://corrosion-management-ndt.vercel.app/management/microbiologically-influenced-corrosion-mic-detection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://corrosion-management-ndt.vercel.app/management/microbiologically-influenced-corrosion-mic-detection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
