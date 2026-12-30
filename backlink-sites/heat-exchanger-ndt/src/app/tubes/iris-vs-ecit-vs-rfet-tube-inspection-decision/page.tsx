// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "heat-exchanger-ndt",
  "path": "/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision",
  "title": "IRIS vs ECT vs RFT: Choosing a Tube Inspection Method",
  "description": "Choose between IRIS, eddy current and remote field testing by tube material, wall, damage type and cleaning time, with worked speed and wall-limit figures.",
  "h1": "IRIS, eddy current or remote field: which method for which tube bundle",
  "summary": "Start with the tube metal. Use eddy current testing (ECT) on nonmagnetic tubes such as brass, copper-nickel, titanium and austenitic stainless steel. Use remote field testing (RFT) or another ferromagnetic technique to screen carbon steel. Use the internal rotary inspection system (IRIS) to measure wall on tubes that are clean and flooded. If cracking is suspected, IRIS is the wrong tool.",
  "offer": "inspection",
  "handoff": "Outside help makes sense when the bundle has mixed materials, suspected cracking or finned carbon steel tubes, because the probe, reference tubes and second method need to be settled before the shutdown starts.",
  "sections": [
    {
      "heading": "The short answer for a turnaround engineer",
      "html": "\u003cp>Three questions settle most cases. Is the tube magnetic? What damage do you expect? How clean will the bore be on the day? The first question rules methods out. The second decides whether a method can see the problem. The third decides whether the data will be any use.\u003c/p>\u003cp>The abbreviations cause trouble because suppliers use them loosely. ECT here means conventional eddy current with an internal bobbin or array probe. RFT, sometimes written RFET, means remote field testing with the detector placed well away from the exciter. IRIS is an ultrasonic method, not an electromagnetic one.\u003c/p>\u003ctable>\u003ccaption>First choice by tube material and question\u003c/caption>\u003cthead>\u003ctr>\u003cth>Tube\u003c/th>\u003cth>Question to answer\u003c/th>\u003cth>Start with\u003c/th>\u003cth>Confirm with\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Admiralty brass, copper-nickel, titanium\u003c/td>\u003ctd>Pitting, wear, general loss\u003c/td>\u003ctd>ECT bobbin\u003c/td>\u003ctd>IRIS or borescope on selected tubes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Austenitic stainless\u003c/td>\u003ctd>Pitting and stress corrosion cracking\u003c/td>\u003ctd>ECT array, or bobbin plus a rotating probe at the tubesheet\u003c/td>\u003ctd>Tube pull where the cause matters\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plain carbon steel\u003c/td>\u003ctd>General loss and baffle wear\u003c/td>\u003ctd>RFT screening, or IRIS if cleaned\u003c/td>\u003ctd>IRIS on the worst tubes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Carbon steel with aluminium fins\u003c/td>\u003ctd>Internal corrosion\u003c/td>\u003ctd>Near field testing or IRIS\u003c/td>\u003ctd>Borescope\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Duplex or ferritic stainless\u003c/td>\u003ctd>Any\u003c/td>\u003ctd>Ask for a trial on a reference tube first\u003c/td>\u003ctd>IRIS for wall\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "What each probe is really measuring",
      "html": "\u003cp>An ECT coil sets up currents in the tube wall and reads how the wall changes the coil. Loss of metal, a crack, a dent and a support plate all change it. The analyst separates them by signal shape, phase and frequency. In a magnetic tube the permeability of the steel swamps this response, so standard ECT is not a wall-loss method for carbon steel.\u003c/p>\u003cp>RFT gets round that. ASTM E2096 describes energy passing from the exciter out through the wall, along the outside of the tube and back in to a detector. The standard says the detector is typically two to three tube diameters from the exciter. Because the field crosses the wall twice, sensitivity to inside and outside loss is roughly equal. The price is that basic RFT cannot readily tell you which side the loss is on.\u003c/p>\u003cp>IRIS spins an ultrasonic beam around the bore with a small water turbine and mirror. It times the echo from the inside surface and the echo from the outside surface. The gap between the two is the wall. That gives a dimension with a position around the tube, which is what an engineer usually wants.\u003c/p>"
    },
    {
      "heading": "Where each method goes blind",
      "html": "\u003ctable>\u003ccaption>Damage against method\u003c/caption>\u003cthead>\u003ctr>\u003cth>Damage\u003c/th>\u003cth>ECT on nonmagnetic tube\u003c/th>\u003cth>RFT on carbon steel\u003c/th>\u003cth>IRIS\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Small isolated pit\u003c/td>\u003ctd>Good, but sizing depends on pit shape\u003c/td>\u003ctd>Weak\u003c/td>\u003ctd>Seen if the beam lands on it and enough echo returns\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Gradual thinning over a long length\u003c/td>\u003ctd>Easy to miss on a differential channel; use absolute\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>Good\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wear under a baffle or support\u003c/td>\u003ctd>Good after frequency mixing\u003c/td>\u003ctd>Difficult; the plate signal hides it\u003c/td>\u003ctd>Good\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Axial crack\u003c/td>\u003ctd>Good\u003c/td>\u003ctd>Not reliable\u003c/td>\u003ctd>Not detected\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Circumferential crack\u003c/td>\u003ctd>Bobbin is insensitive; use array or rotating probe\u003c/td>\u003ctd>Not reliable\u003c/td>\u003ctd>Not detected\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Loss right at the tubesheet edge\u003c/td>\u003ctd>Reduced by end effect\u003c/td>\u003ctd>Reduced by end effect\u003c/td>\u003ctd>Good, if the turbine runs there\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Through-wall hole\u003c/td>\u003ctd>Strong signal\u003c/td>\u003ctd>Can be masked at a support plate\u003c/td>\u003ctd>Looks like missing data\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Two entries deserve attention. An American Welding Society article shows a machined through-wall hole at a support plate producing no major deviation from the normal plate signal on conventional RFT charts. Eddyfi, which makes IRIS equipment, says plainly that IRIS cannot detect cracking. Neither point is a fault in the operator. Both are limits of the physics.\u003c/p>"
    },
    {
      "heading": "Worked example: the thinnest wall IRIS can report",
      "html": "\u003cp>IRIS needs two separate echoes. When the wall gets thin, the echoes merge. The Eddyfi note puts the conventional limit at about 1 mm of remaining wall. It gives about 0.8 mm for an improved instrument. That limit matters more on thin tubes than on thick ones.\u003c/p>\u003ctable>\u003ccaption>Example: deepest loss that can still be sized (illustrative, using the published 1.0 mm and 0.8 mm limits)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Nominal wall\u003c/th>\u003cth>Deepest sizable loss at 1.0 mm limit\u003c/th>\u003cth>Deepest sizable loss at 0.8 mm limit\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>3.00 mm\u003c/td>\u003ctd>2.00 / 3.00 = 67%\u003c/td>\u003ctd>2.20 / 3.00 = 73%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2.11 mm\u003c/td>\u003ctd>1.11 / 2.11 = 53%\u003c/td>\u003ctd>1.31 / 2.11 = 62%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1.65 mm\u003c/td>\u003ctd>0.65 / 1.65 = 39%\u003c/td>\u003ctd>0.85 / 1.65 = 52%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>If your plugging limit is 60 percent loss and the nominal wall is 1.65 mm, IRIS will lose the reading before the tube reaches the limit. The report must then say how unreadable areas are treated. Do not let them appear as sound wall or as blank cells with no comment. The figures assume the tube started at nominal; real mill tolerance shifts them.\u003c/p>"
    },
    {
      "heading": "Worked example: what pull speed does to the schedule",
      "html": "\u003cp>Published speeds vary by maker, tube size and probe. Evident gives up to 2 m/s for ECT and limits IRIS to 50 mm/s. The welding society article quotes up to 300 mm/s for RFT and about 100 mm/s for IRIS. Take the slower IRIS figure for planning.\u003c/p>\u003ctable>\u003ccaption>Example bundle: 600 straight tubes, 6.0 m long, pull time only\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Speed used\u003c/th>\u003cth>Time per tube\u003c/th>\u003cth>600 tubes\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>ECT\u003c/td>\u003ctd>1.0 m/s (half the quoted maximum)\u003c/td>\u003ctd>6 s\u003c/td>\u003ctd>1.0 hour\u003c/td>\u003c/tr>\u003ctr>\u003ctd>RFT\u003c/td>\u003ctd>300 mm/s\u003c/td>\u003ctd>20 s\u003c/td>\u003ctd>3.3 hours\u003c/td>\u003c/tr>\u003ctr>\u003ctd>IRIS\u003c/td>\u003ctd>50 mm/s\u003c/td>\u003ctd>120 s\u003c/td>\u003ctd>20.0 hours\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Pull time is only part of the shift. Add loading, moving between tubes, repeat scans, reference checks and flooding for IRIS. The ratio is the useful part: on this bundle IRIS takes six times the RFT pull time. That is why so many carbon steel jobs screen everything with one method and measure a chosen group with the other.\u003c/p>"
    },
    {
      "heading": "Near field, magnetic flux leakage and partial saturation",
      "html": "\u003cp>Carbon steel has other options, and a good scope names them so that nobody substitutes one on site without agreement.\u003c/p>\u003cul>\u003cli>\u003cstrong>Near field testing (NFT)\u003c/strong> uses an exciter close to the detector coils and mainly reads the inside surface. It suits finned air cooler tubes, where outside fins upset a remote field. It does not see outside loss.\u003c/li>\u003cli>\u003cstrong>Magnetic flux leakage (MFL)\u003c/strong> magnetises the wall and senses leakage at sharp loss. It finds pits well but under-reads smooth, gradual thinning. The probe must fit closely.\u003c/li>\u003cli>\u003cstrong>Partial saturation eddy current\u003c/strong> uses a magnet to reduce the permeability effect. It suits thinner or weakly magnetic tubes and needs proof on a matching reference tube.\u003c/li>\u003cli>\u003cstrong>Remote field array\u003c/strong> adds coils around the circumference, which improves small pits and areas near plates compared with a single bobbin channel.\u003c/li>\u003c/ul>\u003cp>Each of these needs its own reference tube and its own sizing curve. A quote that lists “electromagnetic testing” without naming the technique leaves the choice to whichever probe happens to be in the van. For finned coolers, plan the technique together with the \u003ca href=\"/tubes/air-cooler-header-box-inspection-for-cracks\">air cooler bundle program\u003c/a>, because header access and the plug layout control which tubes can be reached.\u003c/p>"
    },
    {
      "heading": "Reference tubes and limits to write into the scope",
      "html": "\u003cp>ASTM E690 covers installed nonmagnetic tubes examined from the bore. ASTM E2096 covers installed ferromagnetic tubes by remote field, for outside diameters from 0.500 to 2.000 in. and walls from 0.028 to 0.134 in. Neither sets acceptance limits. Each leaves that to the parties using it, so the plugging limit has to come from the owner.\u003c/p>\u003col>\u003cli>Give tube material, outside diameter, wall, length, support plate count and fin type.\u003c/li>\u003cli>Ask for reference tubes of the same material and size, with flaws that look like the damage you expect.\u003c/li>\u003cli>State what is to be found: pits, baffle wear, inlet erosion, cracks.\u003c/li>\u003cli>State the sample, the rule for expanding it and who approves the change.\u003c/li>\u003cli>State the reporting threshold and the treatment of tubes that block the probe or lose signal.\u003c/li>\u003cli>Name the confirmation method and the number of tubes it will cover.\u003c/li>\u003c/ol>\u003cp>E2096 also warns about the baseline. The nominal reference should be a length of tube free of damage. If the whole bundle has thinned evenly and the analyst sets nominal on it, uniform loss can vanish from the report. An IRIS reading on two or three tubes will expose this.\u003c/p>\u003cp>Name the people as well as the equipment. Ask who will analyse the data, what certification they hold in that method, and whether a second person will review calls near the plugging limit. Operators who collect good data are not always the ones who should size it. If analysis happens off site, agree how quickly doubtful tubes will come back for a repeat scan, because the tubes are only open and wet for a short time.\u003c/p>"
    },
    {
      "heading": "Pairing methods so the results can be trusted",
      "html": "\u003cp>A two-stage plan works on most carbon steel bundles. Screen all accessible tubes, rank them, then measure a group. Include tubes from three classes: worst calls, borderline calls and calls of no loss. Checking only the worst tubes proves the method finds big damage. It says nothing about what was missed.\u003c/p>\u003cp>Compare the two results tube by tube. If RFT says 30 percent and IRIS says 55 percent at the same baffle, the RFT sizing curve does not fit this damage. Apply the finding to the other baffle calls before the plugging list is issued. If the screen missed loss on clean-call tubes, widen the second method. Hold a short review with both data sets on screen before the contractor packs up; it takes an hour and prevents arguments after the bundle is closed. Use the \u003ca href=\"/guides/tube-inspection-scope-comparison\">scope comparison guide\u003c/a> to keep both parties working from the same sample.\u003c/p>"
    },
    {
      "heading": "What the report should hand back",
      "html": "\u003cul>\u003cli>A tube map with the numbering origin, viewing end and pass shown.\u003c/li>\u003cli>For each tested tube: method, length reached, worst loss, axial position and nearest support.\u003c/li>\u003cli>A list of tubes not tested, with the reason for each.\u003c/li>\u003cli>Calibration records before, during and after the work, with probe size.\u003c/li>\u003cli>Sizing uncertainty as shown on the reference tubes and on the confirmation sample.\u003c/li>\u003cli>Raw data in a format the owner can keep.\u003c/li>\u003c/ul>\u003cp>The plugging decision belongs to the owner. It should rest on the design basis, the damage rate and the time to the next opening. A loss percentage from one campaign is only an input. Where a tube stays in service beyond the normal limit, the owner’s engineer has to do that assessment.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can one method cover every tube in the plant?",
      "a": "No. Standard eddy current does not suit carbon steel wall loss, remote field is made for magnetic tubes, and IRIS does not find cracks. A plant with brass condensers, stainless coolers and carbon steel exchangers needs at least two."
    },
    {
      "q": "Is IRIS more accurate than remote field testing?",
      "a": "For wall thickness at a clean, readable point, usually yes, because it measures a dimension. It is slower and has gaps where echoes are lost. Accuracy at a point is a separate matter from finding every defect."
    },
    {
      "q": "Can these probes pass a U-bend?",
      "a": "Many eddy current probes can, on flexible shafts, if the bend radius allows. Rigid IRIS heads usually stop at the bend tangent. Ask for the smallest bend row that the proposed probe has actually passed."
    },
    {
      "q": "Does remote field testing need clean tubes?",
      "a": "It tolerates thin nonmagnetic residue better than IRIS, but the probe must pass freely and at steady speed. Magnetic scale and loose iron still disturb it."
    },
    {
      "q": "How many tubes should be inspected?",
      "a": "There is no single number that fits all services. Use damage history, consequence of a leak and variation across the bundle. Cover inlet rows, dead zones and tubes next to earlier plugs, then add a random group."
    },
    {
      "q": "Should reference tubes come from the old bundle?",
      "a": "An old tube of the correct alloy helps check permeability and real corrosion shapes. It cannot replace a machined reference with known flaw sizes. The two answer different questions."
    }
  ],
  "related": [
    "/tubes/cleaning-tubes-before-ndt-why-it-decides-everything",
    "/tubes/fouling-vs-corrosion-tube-signal-interpretation",
    "/guides/tube-inspection-scope-comparison"
  ],
  "references": [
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
    },
    {
      "label": "American Welding Society, Inspection Trends: ferrous heat exchanger inspection",
      "url": "https://www.aws.org/magazines-and-media/inspection-trends/it-aug-feat-01/"
    },
    {
      "label": "Evident: methods to inspect heat exchanger tubes",
      "url": "https://ims.evidentscientific.com/en/insights/a-faster-way-to-inspect-heat-exchanger-tubes"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://heat-exchanger-ndt.vercel.app/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://heat-exchanger-ndt.vercel.app/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
