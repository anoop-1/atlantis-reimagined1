// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "heat-exchanger-ndt",
  "path": "/tubes/tube-to-tubesheet-weld-inspection-techniques",
  "title": "Tube-to-Tubesheet Weld Inspection: What Finds What",
  "description": "How to inspect tube-to-tubesheet welds: joint types, crack and leak paths, dye penetrant, helium, bore probes, sampling arithmetic and what records must show.",
  "h1": "Inspecting tube-to-tubesheet welds: matching the test to the joint",
  "summary": "No single test proves a tube-to-tubesheet weld. Visual and penetrant testing find flaws open to the face. A leak test finds paths that already go through. Bore ultrasonics or fine-focus radiography can find buried flaws, but only on certain joint shapes. Decide first whether the weld carries load or only seals, then combine tests to cover both leakage and strength.",
  "offer": "inspection",
  "handoff": "Bring in a specialist when the weld carries load, the joint is an internal bore weld or cracks have been found behind the weld, since these need a proven technique and a mock-up made for that joint.",
  "sections": [
    {
      "heading": "Seal weld or strength weld: settle this before choosing a test",
      "html": "\u003cp>Look at the exchanger drawing. If the rolled or expanded length holds the tube and the weld only stops leakage, it is a seal weld. If the weld carries the tube load, it is a strength weld. Some joints share the load. The construction code and the data report decide which one you have; the look of the weld does not.\u003c/p>\u003cp>This changes the inspection. For a seal weld the main question is whether a leak path exists or will soon open. For a strength weld you also need to know whether there is enough sound throat to hold the tube under pressure and differential expansion. A leak test answers the first question and says nothing about the second. A weld with half its throat missing can still be leak-tight on the day.\u003c/p>"
    },
    {
      "heading": "Four joint shapes and what they let you see",
      "html": "\u003ctable>\u003ccaption>Access by joint geometry\u003c/caption>\u003cthead>\u003ctr>\u003cth>Joint\u003c/th>\u003cth>How it is made\u003c/th>\u003cth>Open to inspection\u003c/th>\u003cth>Hidden\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Projecting tube, fillet weld\u003c/td>\u003ctd>Tube stands proud of the face; fillet runs around it\u003c/td>\u003ctd>Weld face, both toes, tube end\u003c/td>\u003ctd>Root at the tube-hole corner\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flush or recessed groove weld\u003c/td>\u003ctd>Groove cut around the tube hole and filled\u003c/td>\u003ctd>Weld face\u003c/td>\u003ctd>Side wall fusion and root\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rolled joint with light face weld\u003c/td>\u003ctd>Tube expanded, then or earlier sealed at the face\u003c/td>\u003ctd>Face weld and expanded bore\u003c/td>\u003ctd>Crevice behind the weld, end of the roll\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Internal bore weld\u003c/td>\u003ctd>Tube butted to a machined spigot on the back of the tubesheet, welded from inside\u003c/td>\u003ctd>Bore surface, full weld thickness from the bore\u003c/td>\u003ctd>Shell-side surface unless the bundle is out\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The internal bore weld is a true butt weld with no crevice. It is the one shape here that suits a full volumetric examination. The two face welds have a small, curved, partly fused section with a natural slit at the root. That slit reflects sound and casts a shadow on film even when the weld is good. Any technique that claims to grade the root of a face weld must show it can tell the design slit from missing fusion.\u003c/p>"
    },
    {
      "heading": "How these welds fail in service",
      "html": "\u003cp>The damage usually starts in one of five places, and each needs a different look.\u003c/p>\u003cul>\u003cli>\u003cstrong>Weld root.\u003c/strong> Lack of fusion or a trapped gas pocket from fabrication, opened later by thermal cycling.\u003c/li>\u003cli>\u003cstrong>Tube-side toe.\u003c/strong> Fatigue cracks where the stiff weld meets the thin tube, often in fixed tubesheet units that see fast temperature swings.\u003c/li>\u003cli>\u003cstrong>Weld face.\u003c/strong> Inlet erosion, acid attack or preferential corrosion of the filler metal.\u003c/li>\u003cli>\u003cstrong>Crevice between weld and roll.\u003c/strong> Deposits and salts collect here and can drive pitting or stress corrosion cracking from the outside of the tube.\u003c/li>\u003cli>\u003cstrong>Roll transition.\u003c/strong> The point where the expanded tube returns to its normal size holds high residual stress.\u003c/li>\u003cli>\u003cstrong>Tubesheet ligament.\u003c/strong> A crack can run from one hole to the next. This is a tubesheet problem, and replacing one tube will not cure it.\u003c/li>\u003c/ul>\u003cp>The last three are not weld defects, yet they are often reported as “leaking weld”. Welding over them traps the crack and adds stress. Find the origin before anybody strikes an arc.\u003c/p>"
    },
    {
      "heading": "Surface tests on the tube end",
      "html": "\u003cp>Start with direct visual examination under strong, angled light. Clean to bright metal first. Look for undercut, craters at the stop, pinholes, uneven leg length, burn-through into the bore and rust bleed. A small mirror or borescope shows the bore edge.\u003c/p>\u003cp>Penetrant testing is the normal next step for fine cracks and porosity. The joint makes it awkward. Penetrant runs into the root slit or tube bore and bleeds back for a long time, giving a full ring that looks alarming. Use little penetrant, remove it with a damp cloth and never by spraying solvent, and watch the bleed-out from the first minute. A crack shows as a sharp line early. A trapped reservoir grows into a broad, soft band.\u003c/p>\u003cp>Magnetic particle testing can work on carbon steel. The usual yoke barely fits, so specialist coils are used. TWI, a welding research organisation, describes a waste heat boiler job that paired an encircling coil magnetic particle test with a phased array scanner on tube-to-header welds. That joint had outside access; a tight tubesheet face often has none.\u003c/p>"
    },
    {
      "heading": "Leak tests: rank them by what they can reveal",
      "html": "\u003ctable>\u003ccaption>Leak methods for tube ends\u003c/caption>\u003cthead>\u003ctr>\u003cth>Test\u003c/th>\u003cth>Set-up\u003c/th>\u003cth>Good at\u003c/th>\u003cth>Weak at\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Soap bubble\u003c/td>\u003ctd>Low-pressure air or nitrogen on the shell side, solution on tube ends\u003c/td>\u003ctd>Fast location of larger leaks\u003c/td>\u003ctd>Fine leaks; wind and drying film\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Shell-side hydrostatic test\u003c/td>\u003ctd>Shell filled and pressurised, tube ends dry and visible\u003c/td>\u003ctd>Shows leaks under real load\u003c/td>\u003ctd>Small weeps can be hidden by water already in the crevice\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tracer gas, sniffer\u003c/td>\u003ctd>Helium mixture on the shell side, probe moved over each end\u003c/td>\u003ctd>Finds and locates fine leaks\u003c/td>\u003ctd>Speed and distance of the probe; background helium\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tracer gas, vacuum hood\u003c/td>\u003ctd>Vacuum over the tube ends, helium on the other side\u003c/td>\u003ctd>Total leakage at high sensitivity\u003c/td>\u003ctd>Does not say which tube leaks\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Order matters. Gas leak tests should come before water touches the joint, because water left in a fine path can seal it. Penetrant can do the same, so run the gas test before penetrant, or clean and dry the joint fully in between. If the hydrostatic test has to come first, dry the crevices and record how that was done. Gas under pressure stores far more energy than water at the same pressure, so pneumatic testing needs its own written safety plan.\u003c/p>"
    },
    {
      "heading": "Seeing inside the weld",
      "html": "\u003cp>Volumetric examination is possible, though it is never a matter of ordering “UT of tubesheet welds”. On an internal bore weld, a rotating ultrasonic probe in the bore can scan the full thickness with angled and straight beams. Fine-focus radiography with a rod anode, or a small isotope source, placed in the bore can image the weld on film wrapped around the outside, provided there is space for it.\u003c/p>\u003cp>On face welds, small ultrasonic probes in the bore look outward towards the fusion line. They can show missing side wall fusion and some porosity. The rounded shape and changing leg limit sizing. In the published TWI work, a test block with six artificial lack-of-fusion flaws was made first, with through-wall sizes from 2 mm upward. The phased array technique was developed against that block. That is the pattern to ask for: known flaws in your joint, then site work.\u003c/p>\u003cp>Eddy current helps behind the weld. The American practice for installed nonmagnetic tubes, ASTM E690, warns that end effects can make results unreliable near tubesheet boundaries. A report by Argonne National Laboratory for the US nuclear regulator adds that bobbin probes cover the expansion transition poorly and are insensitive to circumferential cracks. Rotating or array probes are used there for that reason.\u003c/p>"
    },
    {
      "heading": "Worked example: what a small sample misses",
      "html": "\u003cp>Sampling is common for volumetric tests. It is worth doing the arithmetic before relying on it. Take an illustrative exchanger with 1,200 welds, of which 6 have a serious buried flaw scattered at random.\u003c/p>\u003ctable>\u003ccaption>Example: chance that a random sample contains none of the 6 flawed welds\u003c/caption>\u003cthead>\u003ctr>\u003cth>Sample\u003c/th>\u003cth>Welds tested\u003c/th>\u003cth>Approximate working\u003c/th>\u003cth>Chance of missing all six\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>5%\u003c/td>\u003ctd>60\u003c/td>\u003ctd>0.95 multiplied by itself 6 times\u003c/td>\u003ctd>73%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10%\u003c/td>\u003ctd>120\u003c/td>\u003ctd>0.90 multiplied by itself 6 times\u003c/td>\u003ctd>53%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>25%\u003c/td>\u003ctd>300\u003c/td>\u003ctd>0.75 multiplied by itself 6 times\u003c/td>\u003ctd>18%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>50%\u003c/td>\u003ctd>600\u003c/td>\u003ctd>0.50 multiplied by itself 6 times\u003c/td>\u003ctd>2%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>This assumes the test finds every flaw it passes over, which is generous. A 5 percent sample is therefore a check on welding quality, not proof that the bundle is free of bad joints. Its value rises when the sample is chosen: each welder, each machine set-up, first and last welds of a shift, repaired welds and hard-to-reach edge positions. Agree beforehand that one rejected weld expands the sample.\u003c/p>"
    },
    {
      "heading": "New construction and in-service work need different plans",
      "html": "\u003ctable>\u003ccaption>Plan by stage\u003c/caption>\u003cthead>\u003ctr>\u003cth>Stage\u003c/th>\u003cth>Main aim\u003c/th>\u003cth>Typical combination\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Mock-up before welding\u003c/td>\u003ctd>Prove the weld procedure and the tests\u003c/td>\u003ctd>Cut and etch sections, measure throat, run every planned test on seeded flaws\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After root or first pass\u003c/td>\u003ctd>Catch flaws while repair is easy\u003c/td>\u003ctd>Visual, low-pressure gas test, penetrant\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After final pass and expansion\u003c/td>\u003ctd>Accept the joints\u003c/td>\u003ctd>Visual, tracer gas, penetrant, sampled volumetric test, pressure test\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Turnaround, no known leak\u003c/td>\u003ctd>Look for damage at likely spots\u003c/td>\u003ctd>Clean, visual, penetrant on a chosen area, array eddy current at the roll\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Turnaround, known leak\u003c/td>\u003ctd>Find origin and spread\u003c/td>\u003ctd>Leak location first, then neighbours, then tube removal\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Sectioning the mock-up is the most informative step in the list and the first to be cut from a tight schedule. It shows the actual throat, the root gap and how far the roll stops from the weld. Use the mock-up to qualify people too: let the welder who will do the job make some of the joints, and let the test crew find seeded flaws without being told where they are. Compare their calls with the cut sections, including false calls. Keep the sections. They become the evidence when a signal is questioned years later.\u003c/p>"
    },
    {
      "heading": "Records and repair decisions",
      "html": "\u003cp>Number every joint from a marked origin on the tubesheet and state which face is being viewed. A mirrored tube map puts repairs in the wrong holes. For each joint record the weld type, cleaning, tests done, result, photograph where rejected, repair cycle and retest. Record welds that could not be tested too, and give the reason, such as a plug, a damaged tube end or no room for the probe.\u003c/p>\u003cp>For a finding, choose between four routes: accept as recorded, grind and reweld, plug the tube, or remove it for examination. Repeated weld repair on one joint is a warning sign, since each cycle heats the neighbours and may loosen their rolled length. Retest at least the ring of joints next to a repair. Before rewelding in service, remove oil, salts and water from the crevice, since gas from trapped contamination blows holes in the new bead. If porosity keeps returning after a proper clean, suspect a crack or an open path that is feeding fluid to the weld. Where the weld is a strength weld, reduced throat or a crack left in place is a matter for the owner’s pressure equipment engineer and, where required, the authorized inspector. Match the numbering to the \u003ca href=\"/guides/tube-identity-plugging-history-campaign-reconciliation\">plugging history\u003c/a> before closing the file.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does a passed hydrostatic test prove the welds are good?",
      "a": "It proves that no leak was visible at that pressure on that day. It does not show weld throat, buried lack of fusion or a crack that has not yet broken through."
    },
    {
      "q": "Can phased array be used on every tubesheet weld?",
      "a": "No. It depends on tube diameter, weld shape and probe access. Internal bore welds are the friendliest case. Small face welds need a trial on seeded samples before anyone relies on the results."
    },
    {
      "q": "Why does penetrant bleed out as a complete ring?",
      "a": "Often the liquid has collected in the root slit or at the tube bore edge. Clean, dry fully and repeat with less penetrant. A ring that returns at once as a sharp line deserves grinding and a closer look."
    },
    {
      "q": "Is helium testing better than a bubble test?",
      "a": "It can find much smaller leaks, and it takes more preparation. Many shops run a bubble test first to clear large leaks, because those would flood the area with helium and hide the fine ones."
    },
    {
      "q": "Who sets the acceptance limits?",
      "a": "The construction code, purchase specification and owner requirements for the exchanger. The test standard describes how to test. If the documents are silent on root flaws, settle the point in writing before welding starts."
    },
    {
      "q": "Should a tube be re-rolled when its weld leaks?",
      "a": "Only after the cause is known. Re-rolling can close a loose joint, but it work-hardens the tube, may crack the weld and can hide a leak that came from cracking in the crevice."
    }
  ],
  "related": [
    "/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision",
    "/guides/tube-identity-plugging-history-campaign-reconciliation"
  ],
  "references": [
    {
      "label": "TWI: NDT procedures for tube-to-header welds in a waste heat boiler",
      "url": "https://www.twi-global.com/media-and-events/insights/development-of-ndt-procedures-to-establish-the-integrity-of-tube-to-header-welds-in-a-waste-heat-boiler"
    },
    {
      "label": "Argonne National Laboratory for the US NRC: eddy current characterization of steam generator tube degradation (2007)",
      "url": "https://www.nrc.gov/docs/ML0900/ML090050406.pdf"
    },
    {
      "label": "ASTM E690-25, in situ eddy current examination of nonmagnetic heat exchanger tubes",
      "url": "https://store.astm.org/e0690-25.html"
    },
    {
      "label": "AIChE Global Congress on Process Safety 2023: PAUT of tube-tubesheet welds in transfer line exchangers",
      "url": "https://proceedings.aiche.org/conferences/aiche-spring-meeting-and-global-congress-on-process-safety/2023/proceeding/paper/26c-tube-tubesheet-weld-inspection-secondary-transfer-line-exchangers-stles-innovative-paut"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://heat-exchanger-ndt.vercel.app/tubes/tube-to-tubesheet-weld-inspection-techniques" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://heat-exchanger-ndt.vercel.app/tubes/tube-to-tubesheet-weld-inspection-techniques", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
