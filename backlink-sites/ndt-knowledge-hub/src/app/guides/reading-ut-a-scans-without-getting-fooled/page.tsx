// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-knowledge-hub",
  "path": "/guides/reading-ut-a-scans-without-getting-fooled",
  "title": "Reading UT A-Scans: How to Tell Geometry From a Flaw",
  "description": "Work through a weld A-scan step by step: plot the echo, test it against root, cap and mode-converted signals, and record why you called it geometry or a flaw.",
  "h1": "Reading UT A-Scans Without Getting Fooled by Geometry",
  "summary": "Plot every echo before you name it. Use the sound path, the measured beam angle and the real wall thickness to find where the reflector would sit. Then test that position: scan from the other side, move and rotate the probe, and damp the suspected surface with a finger. Call it geometry only when the position and the behaviour both fit a feature you can show exists.",
  "offer": "training",
  "handoff": "Outside help is worth having when two examiners plot the same echo and disagree, or when a new examiner needs supervised practice on welds with known geometry and known flaws before working alone.",
  "related": [
    "/methods/ultrasonic-testing",
    "/guides/surface-or-volumetric-ndt-question-map",
    "/guides/practical-rt-film-interpretation-from-density-to-defect"
  ],
  "sections": [
    {
      "heading": "Plot first, name second",
      "html": "\u003cp>This guide is for the examiner holding a shear wave probe on a butt weld, with an echo on the screen and a decision to make. The A-scan (the plot of echo height against time) gives you two facts: how long the sound took and how much came back. It does not give you a name for the reflector.\u003c/p>\u003cp>The common mistake is to work backwards. The examiner sees a tall echo near the expected root position, thinks \"root\", and moves on. The training manual the US Nuclear Regulatory Commission uses for its own inspectors makes the point plainly: part geometry causes most of the nonrelevant indications met in ultrasonic work, and root and crown signals are often misread.\u003c/p>\u003cp>A safer habit has four steps, always in this order.\u003c/p>\u003col>\u003cli>Peak the echo. Move the probe until the signal is as high as it will go, then stop.\u003c/li>\u003cli>Read the sound path and measure the distance from the probe exit point to a fixed datum, normally the weld centreline marked on the plate.\u003c/li>\u003cli>Calculate depth and surface distance, and draw them on a full-size weld sketch.\u003c/li>\u003cli>Only now ask what lives at that spot.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "What you need on paper before the probe goes down",
      "html": "\u003cp>A plot is only as good as the numbers under it. Three of them are often assumed instead of measured, and each assumption can turn a flaw into a root bead on paper.\u003c/p>\u003cul>\u003cli>\u003cstrong>Thickness.\u003c/strong> Take straight-beam readings on both sides of the weld, in the scan area. Nominal wall is a purchasing figure. Note any counterbore, taper or mismatch.\u003c/li>\u003cli>\u003cstrong>Beam angle.\u003c/strong> Check the refracted angle on the reference block with the wedge you will use. Wedges wear, and wear changes the angle.\u003c/li>\u003cli>\u003cstrong>Exit point.\u003c/strong> Mark the true index point on the wedge, not the one engraved by the maker.\u003c/li>\u003cli>\u003cstrong>Weld shape.\u003c/strong> Get the bevel angle, root gap and land from the weld procedure sheet, and measure the cap width.\u003c/li>\u003cli>\u003cstrong>Centreline.\u003c/strong> If the cap has been ground flush, find out how the centreline was marked. A line guessed after grinding is not a datum.\u003c/li>\u003c/ul>\u003cp>While the straight beam is out, scan the whole strip of plate the angle beam will pass through. A lamination there can turn the shear beam back up early. The echo that results will plot in a place that makes no sense, and the weld beyond it will not have been examined.\u003c/p>"
    },
    {
      "heading": "Worked example: one echo, two addresses",
      "html": "\u003cp>The figures below are an illustrative example, not readings from a job. The plate is 1.00 in. thick. The probe has a measured angle of 60 degrees. Sine of 60 degrees is 0.866 and cosine is 0.500.\u003c/p>\u003cp>For a sound path S, the surface distance is S times the sine. The depth travelled is S times the cosine. If that depth is greater than the wall, the beam has bounced, and the true depth is twice the wall minus the figure you got.\u003c/p>\u003ctable>\u003ccaption>Example plot, 60 degree shear wave, 1.00 in. plate\u003c/caption>\u003cthead>\u003ctr>\u003cth>Reading\u003c/th>\u003cth>Sound path\u003c/th>\u003cth>Surface distance\u003c/th>\u003cth>Depth travelled\u003c/th>\u003cth>Plotted depth\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>End of first leg\u003c/td>\u003ctd>2.00 in.\u003c/td>\u003ctd>1.73 in.\u003c/td>\u003ctd>1.00 in.\u003c/td>\u003ctd>1.00 in. (far surface)\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Echo A\u003c/td>\u003ctd>2.15 in.\u003c/td>\u003ctd>1.86 in.\u003c/td>\u003ctd>1.075 in.\u003c/td>\u003ctd>0.925 in. on the second leg\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Echo B\u003c/td>\u003ctd>3.10 in.\u003c/td>\u003ctd>2.68 in.\u003c/td>\u003ctd>1.55 in.\u003c/td>\u003ctd>0.45 in. on the second leg\u003c/td>\u003c/tr>\u003ctr>\u003ctd>End of second leg\u003c/td>\u003ctd>4.00 in.\u003c/td>\u003ctd>3.46 in.\u003c/td>\u003ctd>2.00 in.\u003c/td>\u003ctd>0.00 in. (near surface)\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Echo A is the interesting one. The exit point is 1.80 in. from the centreline, so the reflector plots about 0.06 in. past centre. Folded back into the plate, it sits 0.075 in. above the far surface. Left unfolded, it sits 0.075 in. \u003cem>below\u003c/em> the far surface. That is exactly where the bottom of a root bead would be if the penetration were 0.075 in. proud.\u003c/p>\u003cp>Both addresses are honest answers to the same arithmetic. The screen cannot choose between them. Something else has to: a look at the root if the inside is open, a scan from the other side, or damping.\u003c/p>\u003cp>Echo B is different. It was peaked with the probe set further back, with the exit point 2.60 in. from the centreline, so it plots 0.08 in. past centre. No part of the weld outline is 0.45 in. below the cap surface near the middle of the joint. No simple geometry lives there, so it stays a suspected flaw until something proves otherwise.\u003c/p>"
    },
    {
      "heading": "How far a small input error moves the reflector",
      "html": "\u003cp>Take Echo B again and change one input at a time. The echo on the screen has not moved. Only the paperwork has.\u003c/p>\u003ctable>\u003ccaption>Echo B replotted with one wrong input (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>What was wrong\u003c/th>\u003cth>Surface distance\u003c/th>\u003cth>Plotted depth\u003c/th>\u003cth>Shift in depth\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Nothing: 60 degrees, 1.00 in.\u003c/td>\u003ctd>2.68 in.\u003c/td>\u003ctd>0.45 in.\u003c/td>\u003ctd>None\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Real angle is 62 degrees\u003c/td>\u003ctd>2.74 in.\u003c/td>\u003ctd>0.54 in.\u003c/td>\u003ctd>0.09 in. deeper\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Real wall is 0.95 in.\u003c/td>\u003ctd>2.68 in.\u003c/td>\u003ctd>0.35 in.\u003c/td>\u003ctd>0.10 in. shallower\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Exit point marked 0.10 in. off\u003c/td>\u003ctd>2.68 in. from a false start\u003c/td>\u003ctd>0.45 in.\u003c/td>\u003ctd>Depth holds; position across the weld moves 0.10 in.\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A tenth of an inch is enough to walk a lack of fusion off the bevel and into the middle of the weld. If the plot lands somewhere odd, check these inputs before you invent an unusual flaw.\u003c/p>\u003cp>The same table explains many disputes between two examiners. Before arguing about the echo, compare measured thickness, measured angle and datum. The disagreement is often there.\u003c/p>"
    },
    {
      "heading": "Root, cap and the echo that changed its speed",
      "html": "\u003cp>Three families of geometric signal account for most of the confusion on a single-sided butt weld.\u003c/p>\u003ch3>Root bead\u003c/h3>\u003cp>A root that stands proud returns sound from its far shoulder. The echo appears just beyond the end of the first leg. It tends to run along the whole weld and drift slightly as the bead varies. A root crack may sit very close in time to the bead echo. Evident's flaw detection tutorial notes that the order of the two changes with the side you scan from: the crack comes before the bead from one side and after it from the other.\u003c/p>\u003ch3>Weld cap\u003c/h3>\u003cp>Cap echoes arrive near the end of the second leg. A toe crack shows the same swap of order when you change sides. Couplant pooled at the toe can add a soft, wandering signal, so wipe the cap dry before you judge anything there.\u003c/p>\u003ch3>Mode conversion\u003c/h3>\u003cp>When a shear wave meets a steel surface at less than about 33 degrees from the perpendicular, as it can on the curved face of a root bead, part of it can turn into a longitudinal wave, which travels nearly twice as fast in steel. The instrument does not know. It still draws the echo as if all the travel were shear.\u003c/p>\u003cp>Here is an illustrative case on the same 1.00 in. plate, using typical steel velocities of 0.232 in. per microsecond (longitudinal) and 0.128 (shear). Shear travels 2.00 in. to a root bead. Some of it converts, goes straight up 1.00 in. to the cap, and returns by the same route. The longitudinal inch takes the time shear needs for about 0.55 in. The screen shows a sound path of about 2.55 in. That plots 0.72 in. deep, in sound weld metal, where nothing exists.\u003c/p>\u003cp>The clue is company. A converted echo appears together with the root echo, at a steady gap behind it. It also responds when you press on the \u003cem>cap\u003c/em>, although the plot says the reflector is buried.\u003c/p>"
    },
    {
      "heading": "Tests that separate the two, and what each one proves",
      "html": "\u003cp>No single test settles every case. Use two that do not share a weakness.\u003c/p>\u003ctable>\u003ccaption>Discrimination tests at the probe\u003c/caption>\u003cthead>\u003ctr>\u003cth>Test\u003c/th>\u003cth>What geometry tends to do\u003c/th>\u003cth>What a flaw tends to do\u003c/th>\u003cth>Where the test misleads\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Scan from the opposite side\u003c/td>\u003ctd>The mirrored feature appears at the mirrored distance\u003c/td>\u003ctd>The plot lands on the same physical spot\u003c/td>\u003ctd>A tilted planar flaw may answer strongly from one side and weakly from the other\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Finger damping with a little couplant\u003c/td>\u003ctd>The echo dips when the reflecting surface is touched\u003c/td>\u003ctd>A buried flaw does not respond\u003c/td>\u003ctd>A surface crack ends at the surface too, so a small change is not proof of geometry\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Travel along the weld\u003c/td>\u003ctd>A fairly constant echo that follows the bead\u003c/td>\u003ctd>A start, a stop and changes in height\u003c/td>\u003ctd>Long lack of root fusion can be steady as well\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rotate or orbit the probe\u003c/td>\u003ctd>The echo falls off quickly\u003c/td>\u003ctd>A volumetric flaw such as porosity holds a signal over more angles\u003c/td>\u003ctd>Planar flaws also fall off quickly\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Change the beam angle\u003c/td>\u003ctd>The plot stays on the drawn outline\u003c/td>\u003ctd>The plot stays on the same buried point\u003c/td>\u003ctd>A wrong wall thickness shifts both\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Damping deserves care. Watch the echo, not the finger, and have somebody else press if the inside surface is out of your reach. Record what you touched. \"Damped at root\" has meaning only if a hand was at the root.\u003c/p>\u003cp>Some signals never came from the metal. Electrical noise does not move in step with the probe. Lift the probe and look: an echo that stays is not in the weld. A loose cable or a neighbouring welding set is a more likely source.\u003c/p>"
    },
    {
      "heading": "Echo shape: a hint, not a verdict",
      "html": "\u003cp>Experienced examiners read shape, and there is something in it. A crack or lack of fusion hit square on usually gives a sharp, single peak. Porosity and slag clusters tend to give a broader, ragged group that changes as the probe turns, and are usually weaker for their size.\u003c/p>\u003cp>These are tendencies. Shape also depends on the probe bandwidth, the filter setting, the surface and the angle of attack. A rough crack can look ragged. A single flat slag line can look crisp.\u003c/p>\u003cp>Height misleads even more. A small reflector facing the beam can beat a large one tilted away. That is why amplitude alone cannot tell you size or type. If the job needs through-wall height, use a sizing technique that the procedure has demonstrated. The 6 dB and 20 dB drop methods mark the ends of a reflector by moving the probe until the echo falls by the stated amount. They suit reflectors longer than the beam is wide. For a smaller reflector they mostly measure the beam.\u003c/p>"
    },
    {
      "heading": "Writing down a geometry call so it can be checked",
      "html": "\u003cp>A geometry call removes an indication from the list of things to repair. It needs as much evidence as a rejection, and it often gets less. Whether a geometric signal must be recorded at all, and at what level, comes from the procedure and the referencing code. When it is recorded, these entries let another person follow the reasoning.\u003c/p>\u003ctable>\u003ccaption>Example of a geometry record (invented entries)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Entry\u003c/th>\u003cth>Example wording\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Position\u003c/td>\u003ctd>12.0 to 15.5 in. from datum 0, scanned from side A, exit point 1.80 in. from centreline\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Signal\u003c/td>\u003ctd>Path 2.15 in., peak 6 dB below reference level\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plot\u003c/td>\u003ctd>0.06 in. past centreline, 0.075 in. beyond far surface when unfolded\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Evidence 1\u003c/td>\u003ctd>Side B gives the mirrored position at the same station\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Evidence 2\u003c/td>\u003ctd>Echo fell when the root was touched from inside at 13 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Evidence 3\u003c/td>\u003ctd>Root bead measured 0.07 to 0.08 in. proud at the same station\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Conclusion\u003c/td>\u003ctd>Root geometry. No other echo seen between root and cap over this length\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last line matters. A strong root echo can hide a weaker one close behind it. Saying that you looked, and that nothing else was there, is part of the result.\u003c/p>"
    },
    {
      "heading": "When you still cannot tell",
      "html": "\u003cp>Sometimes the plot and the tests disagree. Do not average them into a guess. Work through these steps and keep the indication open meanwhile.\u003c/p>\u003col>\u003cli>Repeat the calibration check on the block, then repeat the thickness reading.\u003c/li>\u003cli>Try a second angle. A 45 degree and a 70 degree beam will meet the same root at different incidences.\u003c/li>\u003cli>Ask for the inside to be viewed, or for the cap to be dressed so the probe can travel across it.\u003c/li>\u003cli>Bring in a second examiner and let that person plot the echo before hearing your opinion.\u003c/li>\u003cli>Take it to the Level III named for the job, with the sketch and both plots.\u003c/li>\u003cli>Use another method if the procedure and the owner allow it. The \u003ca href=\"/guides/surface-or-volumetric-ndt-question-map\">surface or volumetric question map\u003c/a> helps pick one that asks a different question.\u003c/li>\u003c/ol>\u003cp>Report what is known: position, length, response and the reason it is unresolved. If the reflector is a real flaw, the referencing code or the owner's engineer decides whether it stays. The examiner's job ends with a location, a characterization and a statement of how sure the evidence allows anyone to be.\u003c/p>"
    },
    {
      "heading": "Practice that builds the habit",
      "html": "\u003cp>Plotting gets fast only with repetition. A useful exercise needs a sound weld with a known root profile and a second sample with a known flaw near the root.\u003c/p>\u003cul>\u003cli>Scan both samples from both sides and draw every echo above the noise, flaw or not.\u003c/li>\u003cli>Ask a colleague to change the wall figure in your notes by 5 percent without telling you. See how long it takes to notice.\u003c/li>\u003cli>Cover the screen's depth readout and work from path and trigonometry until the numbers agree with it.\u003c/li>\u003cli>Keep the sketches. After ten welds, look at which echo you misnamed most often.\u003c/li>\u003c/ul>\u003cp>For the basics behind all this, read the \u003ca href=\"/methods/ultrasonic-testing\">ultrasonic testing overview\u003c/a>. The limits of every method, UT included, are set out as questions in the \u003ca href=\"/guides/method-limitations-stakeholder-question-record\">method limitations record\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Why does the root echo appear slightly past the end of the first leg?",
      "a": "Because the bead hangs below the inside surface, so the sound travels a little further to reach it. The same distance can also describe a reflector just above the inside surface on the second leg. That is why a second test is needed."
    },
    {
      "q": "Does finger damping prove an echo is geometry?",
      "a": "It proves the sound is reaching the surface you touched. A root crack also breaks that surface, so damping supports a geometry call but should be paired with the plot and a scan from the other side."
    },
    {
      "q": "How can I recognise a mode-converted echo?",
      "a": "It normally travels with another geometric echo and keeps the same gap behind it. It plots in a place with no weld feature, and it often reacts when a different surface is damped, such as the cap."
    },
    {
      "q": "Can I use nominal thickness for the plot?",
      "a": "Only if a measurement shows the wall is nominal. On the second leg an error in thickness counts twice, so a wall 0.05 in. thinner than assumed moves the plotted depth by 0.10 in."
    },
    {
      "q": "Is a tall echo always a serious flaw?",
      "a": "No. Height depends on orientation, distance, surface and shape as well as size. A square-on corner of sound metal can give one of the tallest echoes on the screen."
    },
    {
      "q": "Do digital screens with a weld overlay solve this?",
      "a": "They draw the plot for you and save time. The overlay still uses the thickness, angle, exit point and weld shape you typed in, so a wrong entry gives a neat picture of the wrong place."
    }
  ],
  "references": [
    {
      "label": "US NRC: NDE Technology and Codes Student Manual, ultrasonic examination chapter",
      "url": "https://www.nrc.gov/docs/ML1214/ML12146A184.pdf"
    },
    {
      "label": "US NRC: NDE Technology and Codes Student Manual, classification and interpretation of indications",
      "url": "https://www.nrc.gov/docs/ML1214/ML12146A174.pdf"
    },
    {
      "label": "Evident: Flaw detection tutorial, basic waveform interpretation",
      "url": "https://ims.evidentscientific.com/en/learn/ndt-tutorials/flaw-detection/basic-waveform-interpretation"
    },
    {
      "label": "NASA: Ultrasonics training handbook, volume I, basic principles",
      "url": "https://ntrs.nasa.gov/api/citations/19680019309/downloads/19680019309.pdf"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-knowledge-hub.vercel.app/guides/reading-ut-a-scans-without-getting-fooled" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-knowledge-hub.vercel.app/guides/reading-ut-a-scans-without-getting-fooled", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
