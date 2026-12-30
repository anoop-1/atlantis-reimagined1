// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "advanced-ndt-techniques",
  "path": "/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses",
  "title": "EMAT Testing: Where It Works, Where It Fails and Why",
  "description": "What EMAT probes do well: hot or dirty steel, shear horizontal waves, dry scanning and crack tools. Includes lift-off arithmetic, limits and a buyer trial plan.",
  "h1": "EMAT inspection: realistic uses, and the jobs to leave to piezoelectric probes",
  "summary": "Choose an electromagnetic acoustic transducer (EMAT) when liquid couplant is the obstacle or when you need shear horizontal waves that ordinary probes struggle to make. Expect a weaker signal, a larger probe and a small working gap. For routine thickness or weld inspection on clean, cool steel, a piezoelectric probe normally gives finer results with less effort.",
  "offer": "consulting",
  "handoff": "A short independent trial is worth arranging when a supplier proposes this method for a new threat or alloy. Provide a removed sample or a machined reference piece, the coating details and the smallest wall loss or crack that must be seen.",
  "sections": [
    {
      "heading": "The short answer: four jobs that suit it",
      "html": "\u003cp>An EMAT makes sound inside the metal itself. A coil carries a burst of high-frequency current next to the part, a magnet supplies a steady field, and the interaction shakes the surface layer. No liquid is needed because no vibration has to cross a gap. This guide is for the engineer who has been offered the method and must decide if the claims hold for one particular job.\u003c/p>\u003cul>\u003cli>\u003cstrong>Steel too hot or moving too fast for gel.\u003c/strong> Mill products and hot lines are the classic case, with the coil shielded and cooled.\u003c/li>\u003cli>\u003cstrong>Rough, oxidised or thinly painted surfaces\u003c/strong> where preparing each spot costs more time than the reading.\u003c/li>\u003cli>\u003cstrong>Long shear horizontal scans\u003c/strong> around a pipe or across a plate, such as looking for corrosion under a support.\u003c/li>\u003cli>\u003cstrong>Crack detection in gas pipelines\u003c/strong> by internal tools, where there is no liquid in the line to carry sound.\u003c/li>\u003c/ul>\u003cp>Outside that list, ask what problem the method solves. If the honest answer is only that it is new, stay with the technique your people already control.\u003c/p>"
    },
    {
      "heading": "Two mechanisms, and why the material decides the result",
      "html": "\u003cp>In any conductor, eddy currents crossing a magnetic field feel a sideways push called the Lorentz force. In ferromagnetic steel there is a second effect, magnetostriction, in which the metal changes shape slightly as its magnetisation changes. The two can add together or partly cancel, depending on field strength, coil layout and the state of the surface.\u003c/p>\u003ctable>\u003ccaption>How the metal changes the prospects\u003c/caption>\u003cthead>\u003ctr>\u003cth>Material\u003c/th>\u003cth>Main driving effect\u003c/th>\u003cth>What to expect on site\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Aluminium\u003c/td>\u003ctd>Lorentz force\u003c/td>\u003ctd>Strong, repeatable signal: low density and high conductivity both help\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Copper alloys\u003c/td>\u003ctd>Lorentz force\u003c/td>\u003ctd>Workable, though attenuation in coarse grain can spoil it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Carbon steel, bare\u003c/td>\u003ctd>Lorentz force plus magnetostriction\u003c/td>\u003ctd>Usable; signal strength can change between plates\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Carbon steel with tight magnetite scale\u003c/td>\u003ctd>Magnetostriction in the scale adds a contribution\u003c/td>\u003ctd>Often stronger than on clean metal, so do not calibrate on a bright block and test scaled pipe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Austenitic stainless steel\u003c/td>\u003ctd>Lorentz force only\u003c/td>\u003ctd>Weak: poor conductivity and no useful magnetostriction\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Plastic or fibre composite\u003c/td>\u003ctd>None\u003c/td>\u003ctd>Does not work without a bonded metal layer\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The scale row catches people out. A boiler tube with an even, bonded oxide can give a cleaner echo than the calibration piece. Remove the oxide at one spot to take a comparison reading, and the EMAT signal there may drop. A reference sample has to match the surface condition as well as the alloy.\u003c/p>"
    },
    {
      "heading": "Lift-off arithmetic a buyer can do",
      "html": "\u003cp>Lift-off is the distance from coil to metal. Couplant-free does not mean distance-free. For a coil with a repeating pattern, the field falls away roughly as exp(−2πg/λ), where g is the gap and λ is the wavelength set by the coil or magnet pattern. The loss is paid on transmitting and again on receiving.\u003c/p>\u003ctable>\u003ccaption>Example: first-order signal loss from a 1 mm gap\u003c/caption>\u003cthead>\u003ctr>\u003cth>Pattern wavelength\u003c/th>\u003cth>One-way factor\u003c/th>\u003cth>Two-way factor\u003c/th>\u003cth>Two-way loss\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>12.7 mm\u003c/td>\u003ctd>0.61\u003c/td>\u003ctd>0.37\u003c/td>\u003ctd>8.6 dB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6 mm\u003c/td>\u003ctd>0.35\u003c/td>\u003ctd>0.12\u003c/td>\u003ctd>18.2 dB\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3 mm\u003c/td>\u003ctd>0.12\u003c/td>\u003ctd>0.015\u003c/td>\u003ctd>36.4 dB\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>These are calculated values from the simple expression, not measurements on a product. They ignore any change in the magnet field and in the coil's electrical tuning, both of which add more loss. The lesson is sound all the same: long waves tolerate a gap, and short waves, which find small flaws, do not.\u003c/p>\u003cp>So when a data sheet quotes a maximum gap, ask for the wavelength, the frequency, the material and the reflector used. A gap figure for a long guided wave on plate says nothing about pit detection with a fine-pitch coil.\u003c/p>"
    },
    {
      "heading": "Wave type is the real selling point",
      "html": "\u003cp>A piezoelectric crystal glued to a wedge makes compression waves and vertically polarised shear waves easily. Shear horizontal (SH) waves vibrate parallel to the surface. Gel cannot carry that motion, so a contact probe needs very stiff couplant or a bond. An EMAT with a periodic permanent magnet array makes SH waves directly while it slides.\u003c/p>\u003cp>In plate, the lowest mode, called SH0, travels at one speed at every frequency, so its pulse does not spread. Higher modes appear above a cut-off frequency equal to shear velocity divided by twice the thickness.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> Take a magnet pattern that gives a 12.7 mm wavelength. With a shear velocity of 3,240 m/s in steel, SH0 needs a drive frequency of 3,240 ÷ 0.0127 = about 255 kHz. In 6 mm plate the first higher mode starts at 3,240 ÷ 0.012 = 270 kHz, so only SH0 can travel. In 10 mm plate it starts at 162 kHz. More than one mode is then possible, and the trace becomes harder to read.\u003c/p>\u003cp>A higher mode has a use, too. If corrosion thins the plate enough, that mode can no longer pass. Losing or delaying the signal then reveals a minimum thickness between two probes. This is good screening for metal hidden beneath a support, but it returns a thickness band and not a pit depth.\u003c/p>"
    },
    {
      "heading": "Thickness gauging: useful, with four traps",
      "html": "\u003cp>A bulk-wave EMAT sends shear waves straight down. Because shear waves travel at roughly 55 percent of compression-wave speed in steel, the same wall takes longer to cross, which helps timing. A 10 mm wall needs 2 × 10 ÷ 3.24 = 6.2 microseconds for the round trip.\u003c/p>\u003cul>\u003cli>\u003cstrong>Texture.\u003c/strong> Rolled plate can carry sound at slightly different speeds along and across the rolling direction. The echo may split in two. Rotate the probe and use a velocity measured on the same product.\u003c/li>\u003cli>\u003cstrong>Heat.\u003c/strong> Velocity drops as steel warms, and permanent magnets weaken. A cold calibration on hot pipe gives readings that are too thick.\u003c/li>\u003cli>\u003cstrong>Pits.\u003c/strong> The coil averages over its own footprint. A pit much smaller than the coil only weakens the echo.\u003c/li>\u003cli>\u003cstrong>Magnetic pull.\u003c/strong> The probe slams onto carbon steel, picks up filings and wears its face. Filings under the coil alter the signal.\u003c/li>\u003c/ul>\u003cp>ASTM E1816 covers EMAT thickness testing and E1774 is the general guide to the transducers. Check the current editions for the procedure requirements, and write your own limits for temperature, gap and minimum wall from trials on matching samples.\u003c/p>"
    },
    {
      "heading": "Crack detection inside gas lines",
      "html": "\u003cp>Stress corrosion cracking grows from the outside of the pipe in colonies of shallow cracks. Most run along the pipe, square to the hoop stress; some run across it. A gas-filled line cannot use the liquid-coupled ultrasonic tools that run in oil lines. EMAT tools solve that problem by launching guided shear waves around the pipe wall. Sound travelling around the wall meets axial cracks face on and passes along the edge of cracks that run across the pipe, so a tool set up this way should not be relied on for circumferential cracking. The same waves can also react to coating that has come away from the steel.\u003c/p>\u003cp>That second reaction helps and hinders. Disbonded coating is where such cracking tends to start, so the tool can show susceptible areas. It also means the analyst must separate a coating edge from a crack edge. Inclusions, seam welds and old grinding marks compete for attention as well.\u003c/p>\u003cp>Treat a run as the beginning of a programme. The operator chooses digs from the calls, confirms with magnetic particle testing and an ultrasonic sizing method, and feeds each result back to the vendor. Performance figures belong to one tool generation, wall range and coating. Ask for the written performance specification and compare it with your own dig results rather than with a general claim.\u003c/p>"
    },
    {
      "heading": "A one-day trial that tells you the truth",
      "html": "\u003cp>A demonstration on the supplier's clean plate proves only that the probe is working. Bring your own metal.\u003c/p>\u003col>\u003cli>Collect a sample with the real coating, scale, curvature and heat treatment. Add one flaw at the size you must find and one below it.\u003c/li>\u003cli>Record signal-to-noise ratio on the sound metal first, at four headings, to expose texture.\u003c/li>\u003cli>Increase the gap with plastic shims until the wanted flaw is lost. Note the gap at which confidence goes, not the gap at which an echo last flickers.\u003c/li>\u003cli>Repeat beside a weld, an edge and a bolted clamp.\u003c/li>\u003cli>Run the best conventional alternative on the same sample on the same day.\u003c/li>\u003cli>Have an operator who does not know the flaw positions repeat the scan.\u003c/li>\u003c/ol>\u003ctable>\u003ccaption>Example trial record (invented values)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Test\u003c/th>\u003cth>Result\u003c/th>\u003cth>Decision\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Noise on sound plate, 0 mm gap\u003c/td>\u003ctd>Flaw echo 22 dB above noise\u003c/td>\u003ctd>Continue\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Same flaw, 0.5 mm shim\u003c/td>\u003ctd>14 dB above noise\u003c/td>\u003ctd>Working limit accepted\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Same flaw, 1.0 mm shim\u003c/td>\u003ctd>5 dB above noise\u003c/td>\u003ctd>Outside procedure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Small flaw, 0 mm gap\u003c/td>\u003ctd>4 dB above noise\u003c/td>\u003ctd>Not claimed as detectable\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Contact probe, prepared spot\u003c/td>\u003ctd>Both flaws clear\u003c/td>\u003ctd>Keep for sizing\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ask for the raw waveforms from the trial as well as the summary. A supplier may quote signal-to-noise after heavy averaging, with the probe held still. Site work happens on the move, so repeat the wanted-flaw shot at the intended travel speed and with the intended averaging. If the two results differ widely, the moving figure is the one that belongs in the scope.\u003c/p>\u003cp>Include the operator in the judgement. Note how hard the magnet is to slide, how often filings had to be wiped away, and how long each set-up took.\u003c/p>\u003cp>The useful result is the last column. It gives the procedure a maximum gap, a minimum flaw size and a second method for sizing.\u003c/p>"
    },
    {
      "heading": "What to write in the record, and when to walk away",
      "html": "\u003cp>An EMAT report needs items that a contact ultrasonic report does not. State the coil and magnet type, the wave mode, wavelength and frequency, the measured or assumed gap, coating thickness, surface condition and metal temperature. Give the number of averages used, because heavy averaging slows the scan and can smear a small moving signal.\u003c/p>\u003cp>Look at electrical noise early. The receiver works with very small voltages, so welding sets, variable-speed drives and a poor earth can bury an echo. If averaging is the only way to see the backwall on good metal, expect to miss modest flaws.\u003c/p>\u003cp>Leave this method on the shelf for fine-grain sizing of weld defects, for small-bore fittings with no room for a magnet, for non-conductive parts and for austenitic welds unless a mock-up shows otherwise. If distance under a coating is the aim, compare it with \u003ca href=\"/deepdives/guided-wave-screening-program-design\">guided wave screening from a fixed collar\u003c/a>. If the target is a buried crack in aluminium sheet, \u003ca href=\"/deepdives/low-frequency-eddy-current-thick-aluminum-and-clad\">low-frequency eddy current\u003c/a> may be simpler.\u003c/p>\u003cp>Safety matters as well. Strong magnets trap fingers and affect implanted medical devices, and the pulser delivers high voltage. Fit a keeper plate for transport and keep the probe clear of tools.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does an EMAT need any couplant?",
      "a": "No. The sound is created in the metal. The coil must still stay close to the surface, usually within a few millimetres at most, and the limit depends on the wavelength being used."
    },
    {
      "q": "Can it measure through paint?",
      "a": "Often, if the paint is thin and non-conductive. The coating acts as lift-off, so the signal falls. The echo is timed inside the metal, which means the paint thickness is not added to the reading once zero is set correctly."
    },
    {
      "q": "Is it as accurate as a normal thickness gauge?",
      "a": "It can agree closely on smooth, uniform plate. On pitted walls a small focused contact probe normally does better, because the EMAT averages over a larger footprint."
    },
    {
      "q": "Why does the signal vary on the same steel pipe?",
      "a": "Patchy scale, changing gap, residual magnetism and rolling texture all alter how efficiently the probe couples. Use an internal reference such as the backwall echo and record when it drops."
    },
    {
      "q": "Will it work on stainless steel?",
      "a": "Sometimes for thickness on wrought product, with a weak signal. Coarse weld metal scatters the sound on top of that. Prove it on a sample before including it in a work scope."
    },
    {
      "q": "Can one probe do every job?",
      "a": "No. The coil and magnet pattern fix the wave mode and wavelength. A probe built for guided SH waves will not serve as a spot thickness probe."
    }
  ],
  "related": [
    "/deepdives/guided-wave-screening-program-design",
    "/deepdives/low-frequency-eddy-current-thick-aluminum-and-clad",
    "/deepdives"
  ],
  "references": [
    {
      "label": "ASTM E1774: Standard Guide for Electromagnetic Acoustic Transducers",
      "url": "https://store.astm.org/e1774-17r22.html"
    },
    {
      "label": "ASTM E1816: Standard Practice for Measuring Thickness by Pulse-Echo EMAT Methods",
      "url": "https://store.astm.org/e1816-18r22.html"
    },
    {
      "label": "Influence of magnetostriction in a periodic permanent magnet EMAT on steel (PMC)",
      "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8619184/"
    },
    {
      "label": "Oil & Gas Journal: In-line EMAT expands IM capabilities",
      "url": "https://www.ogj.com/pipelines-transportation/pipelines/article/17208850/inline-emat-expands-im-capabilities"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://advanced-ndt-techniques.vercel.app/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://advanced-ndt-techniques.vercel.app/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
