// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "heat-exchanger-ndt",
  "path": "/tubes/fouling-vs-corrosion-tube-signal-interpretation",
  "title": "Fouling or Corrosion? Reading Heat Exchanger Tube Signals",
  "description": "Separate deposit signals from real wall loss in eddy current, remote field and IRIS data using frequency checks, mixes, skin depth and a confirmation ladder.",
  "h1": "Fouling or metal loss: how to tell tube signals apart",
  "summary": "A deposit adds material beside the tube; corrosion takes metal out of the wall. The two behave differently when frequency, probe type or cleaning changes. Compare the signal across frequencies, check its length and position, then re-clean and rescan the tube. If the signal remains, treat it as metal loss until a second method or a pulled tube shows otherwise.",
  "offer": "consulting",
  "handoff": "A second reader is worth having when a plugging list depends on borderline calls, when deposits contain copper or iron, or when this campaign disagrees sharply with the last one.",
  "sections": [
    {
      "heading": "Five checks for the analyst with a doubtful call",
      "html": "\u003col>\u003cli>\u003cstrong>Location.\u003c/strong> Is it at a support, on top of the tubesheet, at the inlet or in a random place?\u003c/li>\u003cli>\u003cstrong>Length.\u003c/strong> Is it a sharp, short event or a slow drift over many centimetres?\u003c/li>\u003cli>\u003cstrong>Frequency.\u003c/strong> Does it keep a consistent flaw pattern across the channels, or appear strongly on just one?\u003c/li>\u003cli>\u003cstrong>History.\u003c/strong> Was it there last time, at the same size?\u003c/li>\u003cli>\u003cstrong>Cleaning.\u003c/strong> Does it change after the bore is cleaned again?\u003c/li>\u003c/ol>\u003cp>Work through them in that order, because the first four need no extra site work. The fifth settles most inside deposits. Outside deposits need more thought, since cleaning the bore does nothing to them.\u003c/p>\u003cp>One warning before going on. Fouling and corrosion are not rivals. Under-deposit attack means the deposit and the pit sit in the same place. Finding a deposit explains part of a signal. It never clears the tube by itself.\u003c/p>"
    },
    {
      "heading": "What a deposit does to an eddy current coil",
      "html": "\u003cp>Eddy currents respond to conductivity, permeability and distance. Each kind of deposit pulls on a different one of these.\u003c/p>\u003ctable>\u003ccaption>Deposit type and usual effect on a bobbin probe\u003c/caption>\u003cthead>\u003ctr>\u003cth>Deposit\u003c/th>\u003cth>Property\u003c/th>\u003cth>Effect on the signal\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Mud, silt, biofilm, calcium scale\u003c/td>\u003ctd>Neither conductive nor magnetic\u003c/td>\u003ctd>Little direct signal; causes probe wobble and forces a smaller probe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetite or rust scale\u003c/td>\u003ctd>Magnetic\u003c/td>\u003ctd>Shift of the low-frequency absolute channel; can look like a long baseline change\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Loose iron fines or weld spatter\u003c/td>\u003ctd>Magnetic, in small pieces\u003c/td>\u003ctd>Sharp local signal that may move between runs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Copper film or copper-rich sludge\u003c/td>\u003ctd>Highly conductive\u003c/td>\u003ctd>Strong response that can imitate or hide loss\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Carbon or coke\u003c/td>\u003ctd>Weakly conductive\u003c/td>\u003ctd>Usually small, though it blocks the probe\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A 2007 Argonne National Laboratory report for the US Nuclear Regulatory Commission deals with this in steam generators. It says magnetite sludge above the tubesheet is followed with a low-frequency absolute bobbin channel, roughly 20 to 50 kHz, and shows as a long, even change in baseline. The report also says conducting deposits inside a flaw can shrink the flaw’s signal. It adds that heavy copper could make an inspection unreliable. Those tubes are thin nickel alloy, so borrow the logic and not the frequencies.\u003c/p>"
    },
    {
      "heading": "Use skin depth to choose the telling channels",
      "html": "\u003cp>Current density falls with depth into the wall. Skin depth is the depth where it has dropped to about 37 percent. In a nonmagnetic tube it is roughly 503 × √(resistivity ÷ frequency), with resistivity in ohm-metres, frequency in hertz and the answer in metres when 503 is used directly.\u003c/p>\u003ctable>\u003ccaption>Example: approximate skin depth, using typical handbook resistivities\u003c/caption>\u003cthead>\u003ctr>\u003cth>Tube metal (resistivity)\u003c/th>\u003cth>10 kHz\u003c/th>\u003cth>100 kHz\u003c/th>\u003cth>400 kHz\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Admiralty brass (6.9 × 10\u003csup>−8\u003c/sup>)\u003c/td>\u003ctd>1.32 mm\u003c/td>\u003ctd>0.42 mm\u003c/td>\u003ctd>0.21 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>90/10 copper-nickel (19 × 10\u003csup>−8\u003c/sup>)\u003c/td>\u003ctd>2.19 mm\u003c/td>\u003ctd>0.69 mm\u003c/td>\u003ctd>0.35 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>304 stainless (72 × 10\u003csup>−8\u003c/sup>)\u003c/td>\u003ctd>4.27 mm\u003c/td>\u003ctd>1.35 mm\u003c/td>\u003ctd>0.67 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Consider a brass tube with a 1.65 mm wall. At 400 kHz the current barely leaves the inside skin. A signal strong there is at or near the bore: an inside pit, a dent or an inside deposit. At 10 kHz a useful part of the field reaches through the wall and beyond, so outside deposits, baffles and outside loss all appear. An outside deposit should therefore fade as frequency rises. An inside pit should not.\u003c/p>\u003cp>The numbers are guides for choosing channels, not calibration. The probe, the wall and the actual alloy all move the result, and the reference tube has the last word.\u003c/p>"
    },
    {
      "heading": "Phase, amplitude and the mixing trap",
      "html": "\u003cp>On a properly set-up differential channel, inside and outside flaws rotate differently as frequency changes. Study that rotation on the reference tube before opening the site data, because its direction depends on how the display has been set. Analysts in the Argonne work judged amplitude, phase, signal shape and agreement between frequencies together, with the tube’s history alongside. No single one of them was enough.\u003c/p>\u003cp>Amplitude is a poor guide to depth. A wide, shallow area may give more volts than a narrow, deep pit. Deposits can add to or subtract from the flaw signal and bend its phase, which makes the depth curve read wrong in either direction.\u003c/p>\u003cp>Mixing two frequencies removes an unwanted signal, usually the support plate. The mix is tuned on a clean plate. A plate packed with magnetite, corroded thin or cracked no longer matches, so the mix leaves a residue. That leftover may be deposit, plate damage or real wear. Do not size a mix residue as wall loss without checking the raw channels. Likewise, never dismiss it just because it sits at a plate. Baffle wear lives in exactly that spot.\u003c/p>"
    },
    {
      "heading": "Pattern table for common lookalikes",
      "html": "\u003ctable>\u003ccaption>Lookalike pairs and the test that splits them\u003c/caption>\u003cthead>\u003ctr>\u003cth>What you see\u003c/th>\u003cth>Harmless reading\u003c/th>\u003cth>Damage reading\u003c/th>\u003cth>Deciding test\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Slow drift on the absolute channel\u003c/td>\u003ctd>Outside magnetite or temperature drift\u003c/td>\u003ctd>Even thinning over a long length\u003c/td>\u003ctd>Compare with reference; one IRIS pass\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Short spike at mid-span\u003c/td>\u003ctd>Iron fragment in the bore\u003c/td>\u003ctd>Pit\u003c/td>\u003ctd>Flush, rescan, compare position\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Residue at a baffle after mixing\u003c/td>\u003ctd>Packed or worn baffle\u003c/td>\u003ctd>Fretting wear of the tube\u003c/td>\u003ctd>Raw channels, then array probe or IRIS\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Large signal just above the lower tubesheet\u003c/td>\u003ctd>Sludge pile\u003c/td>\u003ctd>Pitting or cracking beneath the sludge\u003c/td>\u003ctd>Rotating or array probe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Noisy band along the tube\u003c/td>\u003ctd>Rough inside scale, wobble\u003c/td>\u003ctd>General pitting\u003c/td>\u003ctd>Re-clean, correct probe size, borescope\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Signal in the same clock position in many tubes\u003c/td>\u003ctd>Manufacturing mark or seam\u003c/td>\u003ctd>Grooving from settled water\u003c/td>\u003ctd>Baseline data; array or borescope\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Read the table both ways. For every entry in the harmless column, there is a damage twin at the same location. That is why a note saying “deposit signal, no action” is weak unless it names the test used to decide.\u003c/p>"
    },
    {
      "heading": "Remote field and IRIS have their own false friends",
      "html": "\u003cp>Remote field testing works on carbon steel, where magnetic material is the tube itself. Magnetic scale, iron fines and stray magnetism shift both phase and log amplitude. A local gain in magnetic material can look like thicker wall and cancel real loss next to it. Changes in the steel’s permeability from tube to tube do something similar. ASTM E2096 tells users to take care that the nominal reference is a length free of damage. Add to that: free of deposit as well.\u003c/p>\u003cp>IRIS shows a cross-section, which makes it feel certain. Yet lumps of scale give an extra echo, bonded scale may be counted as wall, and lost echoes leave blank patches. Eddyfi lists deposits and fins among the causes of false signals and says a through-wall defect looks like missing data. So a blank patch may be dirt, a steep pit side or a hole. Repeat the pass at lower speed after flushing. If the blank stays at the same axial and clock position, treat it as damage until viewed another way.\u003c/p>"
    },
    {
      "heading": "Worked example: one call taken through the steps",
      "html": "\u003cp>Example: the figures are illustrative and invented to show the reasoning. The tube is 19.05 mm outside diameter, 1.65 mm wall, admiralty brass, with cooling water inside.\u003c/p>\u003col>\u003cli>First pass: a 40 mm long signal, 1.9 m from the inlet, 60 mm away from the nearest baffle. The depth curve gives 45 percent, outside origin.\u003c/li>\u003cli>Channel check: clear at low frequency, very weak at the highest one. This fits something outside, either loss or a conductive deposit.\u003c/li>\u003cli>History: nothing at this place four years ago.\u003c/li>\u003cli>Neighbours: seven tubes in the same corner show similar signals. A shared deposit is possible, as is shared steam-side attack.\u003c/li>\u003cli>Bore re-cleaned and rescanned: no change, which rules out inside dirt.\u003c/li>\u003cli>IRIS on three of the eight: wall 1.63 mm, 1.60 mm and 1.10 mm.\u003c/li>\u003c/ol>\u003cp>Now do the sums. The first two lost (1.65 − 1.63) ÷ 1.65 = 1 percent and 3 percent, within normal tolerance. The third lost (1.65 − 1.10) ÷ 1.65 = 33 percent. So the deposit is real and there is attack under it on at least one tube. The eddy current depth is wrong for all three, and the group cannot be sorted by signal alone. The sound response is to measure the other five with IRIS and scan the next ring of tubes. Clearing all eight as “deposit” would have left a damaged tube in service.\u003c/p>"
    },
    {
      "heading": "When to pull a tube",
      "html": "\u003cp>Pull a tube when the same doubtful signal affects many tubes, when cracking is possible or when the cause decides the repair. One good specimen can calibrate hundreds of calls. Choose a tube with a clear example, mark its orientation before cutting and protect the deposit from being knocked off. Ask the laboratory for deposit analysis, measured depth at the signal position and the shape of the attack.\u003c/p>\u003cp>Published work shows why physical checks matter. In the US Steam Generator Group Project, reported as NUREG/CR-5185, tubes from a retired unit were compared with their eddy current calls. Detection of pitting and wastage at the top of the tubesheet approached about 0.9 for defects deeper than 40 percent of the wall, and depth tended to be undersized. That is a study of one retired generator with the equipment of its day. The lesson carries over: call depth and true depth are two separate numbers.\u003c/p>"
    },
    {
      "heading": "How to word the report",
      "html": "\u003ctable>\u003ccaption>Reporting codes that keep the doubt visible\u003c/caption>\u003cthead>\u003ctr>\u003cth>Code\u003c/th>\u003cth>Meaning\u003c/th>\u003cth>Next action\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Wall loss, confirmed\u003c/td>\u003ctd>Two methods agree, or specimen measured\u003c/td>\u003ctd>Owner applies plugging limit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wall loss, single method\u003c/td>\u003ctd>Flaw behaviour on all relevant channels\u003c/td>\u003ctd>Size with stated uncertainty\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Deposit, confirmed\u003c/td>\u003ctd>Signal gone after cleaning, or wall measured sound\u003c/td>\u003ctd>Track fouling; no plug for this call\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Undetermined\u003c/td>\u003ctd>Tests do not separate the two\u003c/td>\u003ctd>Second method, or owner decides on risk\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Not inspected\u003c/td>\u003ctd>Blocked, unreadable or out of reach\u003c/td>\u003ctd>Show on the map\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Allow “undetermined” to exist. Analysts under time pressure tend to push doubtful calls into one of the tidy boxes, and the reader never learns that there was a question. ASTM E690 takes the cautious line for nonmagnetic tubes: an unexplained indication above the reject level is unacceptable until shown to be nonrelevant.\u003c/p>\u003cp>Store the raw data, channel list, mix settings and reference scans with the report. At the next opening, an analyst can then replay both campaigns with the same settings. Tie the calls to tube identity using the \u003ca href=\"/guides/tube-identity-plugging-history-campaign-reconciliation\">campaign reconciliation guide\u003c/a>, since comparing the wrong tube is another way to invent growth.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can software separate fouling from corrosion automatically?",
      "a": "It can sort signals by rules and flag patterns. The result depends on the set-up, the reference tubes and the training data. A qualified analyst still has to make the call and be able to explain it."
    },
    {
      "q": "Will a deposit always make loss look worse?",
      "a": "No. It can enlarge, shrink or hide the flaw signal. Conductive material sitting inside a pit is a known way to reduce its response. That is why a deposit is a reason for more checking."
    },
    {
      "q": "Does a signal that disappears after cleaning mean the tube is sound?",
      "a": "It means that signal came from what was removed. Check the clean scan at the same position for a smaller signal that the deposit was covering, then report the cleaned result."
    },
    {
      "q": "Why do low-frequency channels show deposits so clearly?",
      "a": "The field at low frequency reaches through the wall and into the space outside it. Magnetic sludge and support plates there change the coil response, while small inside pits have less influence."
    },
    {
      "q": "Can a borescope settle the question?",
      "a": "For inside deposits and inside pits, often. It cannot see the outside of the tube or show how much wall is left. Pair it with IRIS where depth matters."
    },
    {
      "q": "How should growth between campaigns be judged?",
      "a": "Replay the old data with the same channels and sizing curve, confirm the tube number, and allow for probe size and cleaning. A change smaller than the combined sizing uncertainty is not proof of growth."
    }
  ],
  "related": [
    "/tubes/cleaning-tubes-before-ndt-why-it-decides-everything",
    "/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision",
    "/guides/tube-identity-plugging-history-campaign-reconciliation"
  ],
  "references": [
    {
      "label": "Argonne National Laboratory for the US NRC: eddy current characterization of steam generator tube degradation (2007)",
      "url": "https://www.nrc.gov/docs/ML0900/ML090050406.pdf"
    },
    {
      "label": "NUREG/CR-5185, Steam Generator Group Project, NDE validation",
      "url": "https://www.osti.gov/servlets/purl/6815145"
    },
    {
      "label": "ASTM E690-25, in situ eddy current examination of nonmagnetic heat exchanger tubes",
      "url": "https://store.astm.org/e0690-25.html"
    },
    {
      "label": "ASTM E2096/E2096M-22, remote field testing of ferromagnetic heat exchanger tubes",
      "url": "https://store.astm.org/e2096_e2096m-22.html"
    },
    {
      "label": "Eddyfi application note: IRIS testing of heat exchanger tubes",
      "url": "https://eddyfi.com/en/appnote/high-performance-iris-testing-of-heat-exchanger-tubes"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://heat-exchanger-ndt.vercel.app/tubes/fouling-vs-corrosion-tube-signal-interpretation" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://heat-exchanger-ndt.vercel.app/tubes/fouling-vs-corrosion-tube-signal-interpretation", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
