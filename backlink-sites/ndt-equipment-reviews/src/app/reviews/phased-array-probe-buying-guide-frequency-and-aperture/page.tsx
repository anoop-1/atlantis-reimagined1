// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-equipment-reviews",
  "path": "/reviews/phased-array-probe-buying-guide-frequency-and-aperture",
  "title": "Phased Array Probe Selection: Frequency and Aperture",
  "description": "How to pick a phased array probe: frequency, element pitch, active aperture, near field and grating lobes, with worked figures and an order sheet.",
  "h1": "Phased array probe selection: frequency, aperture and elements",
  "summary": "Choose the probe from the part: thickness, material grain, access and the flaw to be found. Frequency sets wavelength, aperture sets how far you can focus, and element pitch limits how far you can steer cleanly. Then confirm the instrument can drive the elements you are paying for.",
  "offer": "training",
  "handoff": "A trained phased array practitioner or Level III should review a probe choice when the material is coarse grained, the geometry is complex or the scan plan must satisfy a code.",
  "sections": [
    {
      "heading": "The short answer",
      "html": "\u003cp>For a welding inspection engineer or an equipment buyer, four numbers describe a linear array probe: centre frequency, element count, element pitch and elevation (the element length across the array). Wedge and cable finish the set. Fix them in this order: wavelength needed, coverage depth, steering range, then physical access.\u003c/p>\u003ctable>\u003ccaption>What each choice changes\u003c/caption>\u003cthead>\u003ctr>\u003cth>Choice\u003c/th>\u003cth>Raising it gives\u003c/th>\u003cth>Raising it costs\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Frequency\u003c/td>\u003ctd>Shorter wavelength, finer resolution\u003c/td>\u003ctd>More attenuation and grain noise, tighter pitch needed\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Active aperture\u003c/td>\u003ctd>Longer near field and sharper focus\u003c/td>\u003ctd>Larger footprint, more elements to drive\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Element pitch\u003c/td>\u003ctd>Wider aperture from the same channel count\u003c/td>\u003ctd>Grating lobes when steering\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Elevation\u003c/td>\u003ctd>More energy and a narrower beam across the array\u003c/td>\u003ctd>Poorer contact on curved surfaces\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>These are trades, so no probe is right for every weld. Evident's selection notes describe probe design as a compromise among pitch, element width and aperture.\u003c/p>\u003cp>Write down the part before opening a catalogue: material and grain condition, thickness range, weld preparation angle, outside diameter, the width available beside the cap, surface temperature and the flaws of concern. A supplier can act on that list. A request for a good weld probe only invites whatever is in stock.\u003c/p>"
    },
    {
      "heading": "Wavelength comes first",
      "html": "\u003cp>Wavelength equals sound velocity divided by frequency. In steel, take about 5920 m/s for longitudinal (compression) waves and about 3230 m/s for shear waves.\u003c/p>\u003ctable>\u003ccaption>Wavelength in steel, calculated from those velocities\u003c/caption>\u003cthead>\u003ctr>\u003cth>Frequency\u003c/th>\u003cth>Longitudinal\u003c/th>\u003cth>Shear\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>2.25 MHz\u003c/td>\u003ctd>2.63 mm\u003c/td>\u003ctd>1.44 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5 MHz\u003c/td>\u003ctd>1.18 mm\u003c/td>\u003ctd>0.65 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10 MHz\u003c/td>\u003ctd>0.59 mm\u003c/td>\u003ctd>0.32 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A reflector much smaller than the wavelength gives a weak, poorly defined echo, so thin walls and fine cracking push toward higher frequency. Cast material, austenitic weld metal and thick sections scatter short wavelengths and push the other way. An ASNT article on phased array weld inspection notes that 5 MHz works well for most carbon steel components, but the scan plan and the demonstration on a reference block have the final word.\u003c/p>"
    },
    {
      "heading": "Aperture and the near field, worked out",
      "html": "\u003cp>Active aperture is the number of elements fired together multiplied by pitch. Electronic focusing only works inside the near field of that aperture. A rough estimate treats the aperture D as a circular source: near field N = D squared divided by four wavelengths. Rectangular apertures behave differently in the two planes, so read these as guides.\u003c/p>\u003ctable>\u003ccaption>Example: 0.6 mm pitch at 5 MHz in steel, shear waves (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Elements fired\u003c/th>\u003cth>Aperture\u003c/th>\u003cth>Estimated near field\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>8\u003c/td>\u003ctd>4.8 mm\u003c/td>\u003ctd>about 9 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>16\u003c/td>\u003ctd>9.6 mm\u003c/td>\u003ctd>about 36 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>32\u003c/td>\u003ctd>19.2 mm\u003c/td>\u003ctd>about 143 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Check one line: 9.6 squared is 92.16, and four times 0.646 is 2.58, giving 35.7 mm. Doubling the aperture multiplies the near field by four. Suppose a weld needs focus at 60 mm of sound path. Sixteen elements cannot provide it at that setting, while 32 can. Through a wedge, the effective aperture seen in the steel differs from the physical one, so let the scan planning software report the projected value.\u003c/p>"
    },
    {
      "heading": "Pitch and grating lobes",
      "html": "\u003cp>A grating lobe is a second, unwanted beam that produces false or confusing echoes. Evident states that lobes always occur when element size is equal to or greater than the wavelength, may occur between half and one wavelength depending on steering angle, and do not occur below half a wavelength.\u003c/p>\u003cp>Their direction can be estimated from the array equation: sine of the lobe angle equals sine of the steering angle minus wavelength divided by pitch. If the result lies outside minus one to plus one, that lobe does not exist.\u003c/p>\u003ctable>\u003ccaption>Example: longitudinal waves at 5 MHz in steel, steered to 45 degrees\u003c/caption>\u003cthead>\u003ctr>\u003cth>Pitch\u003c/th>\u003cth>Wavelength over pitch\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>0.6 mm\u003c/td>\u003ctd>1.97\u003c/td>\u003ctd>0.707 minus 1.973 is below minus one, so no lobe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>1.0 mm\u003c/td>\u003ctd>1.18\u003c/td>\u003ctd>0.707 minus 1.184 is minus 0.477, a lobe near minus 28 degrees\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>With an angled wedge the elements radiate into the wedge plastic, not straight into steel, so run the check with wedge velocity and the steering applied inside the wedge. A good wedge angle keeps electronic steering small and is the cheapest lobe control available.\u003c/p>"
    },
    {
      "heading": "Match elements to the instrument",
      "html": "\u003cp>Instrument labels such as 16:64 or 32:128 give the elements fired at once and the total elements addressable. A 64 element probe on a 16:64 unit can run sectorial scans with 16 elements or step a 16 element group along the probe in a linear scan. It cannot fire a 32 element aperture. Paying for elements the electronics cannot use adds cable and footprint for nothing, unless the roadmap includes a larger unit.\u003c/p>\u003cul>\u003cli>Count the channels needed for the widest focal law in the plan.\u003c/li>\u003cli>Confirm connector type and whether the unit reads the probe identification chip.\u003c/li>\u003cli>Check that dual or matrix probes, if planned, are supported by the software licence.\u003c/li>\u003cli>Ask how the unit reports dead elements during the daily check.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Wedge, access and contact",
      "html": "\u003cp>The wedge sets the natural refracted angle, protects the elements and fixes how close the exit point gets to the weld toe. A wide weld cap or a short nozzle flange may stop a large wedge before the beam reaches the root. Draw the weld section to scale, place the wedge at the nearest position it can reach, then check that the lowest useful angle still covers root and fusion faces on both sides.\u003c/p>\u003cp>On pipe, order a contoured wedge or confirm that a flat one meets the gap limit in your procedure. Small diameters often call for a low profile probe with narrow elevation. Wear matters: a worn wedge changes delay and angle, so recheck it against the reference block and log the result. Block choices are covered in \u003ca href=\"/reviews/calibration-blocks-buying-guide-2026\">the calibration block guide\u003c/a>.\u003c/p>\u003cp>Budget for wedges as consumables. A crew working on rough or hot surfaces should carry a spare with the same drawing number, entered into the instrument and checked before the first scan.\u003c/p>"
    },
    {
      "heading": "Two worked selections",
      "html": "\u003cp>Example A, figures illustrative: a 12 mm ferritic plate butt weld with both sides accessible. A 5 to 7.5 MHz array with 16 active elements near 0.6 mm pitch gives a short wavelength and a near field that covers the path through a full skip. A small wedge helps the exit point approach the cap.\u003c/p>\u003cp>Example B: an 80 mm ferritic weld. Sound path at steep angles runs well past 100 mm. A lower frequency such as 2.25 MHz reduces attenuation, and a 32 element aperture at about 1 mm pitch gives 32 mm of aperture. At shear wavelength 1.44 mm the estimate is 32 squared over 5.76, about 178 mm of near field. The price is a large footprint and a limited steering range, so the plan may use several focal depths or a second probe position.\u003c/p>\u003cp>Neither example is a procedure. Both need proof on reflectors at the depths that matter.\u003c/p>"
    },
    {
      "heading": "Index points, sweep limits and what the scan plan must show",
      "html": "\u003cp>A probe is only proven on paper once the scan plan puts beam paths on the weld. The plan should show the probe position measured from the weld centreline, called the index offset, the first and last steering angles, the focal setting and the parts of the weld volume each pass covers.\u003c/p>\u003cp>Example, illustrative: for a 20 mm plate, a ray at 60 degrees travels sideways 20 times the tangent of 60, about 34.6 mm, before reaching the back face, and 69.3 mm after one reflection back to the top. A 70 degree ray travels about 55 mm to the back face. A 45 degree ray travels only 20 mm. If the cap keeps the exit point 25 mm from the centreline, the low angles may never strike the root on the first leg. That single sum often decides the wedge.\u003c/p>\u003ctable>\u003ccaption>Problems a scan plan exposes early\u003c/caption>\u003cthead>\u003ctr>\u003cth>Symptom on the drawing\u003c/th>\u003cth>Probable cause\u003c/th>\u003cth>Change to consider\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Root not covered on first leg\u003c/td>\u003ctd>Wedge too long or angles too steep\u003c/td>\u003ctd>Smaller wedge, lower angles or a second offset\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fusion face hit at a poor angle\u003c/td>\u003ctd>Single probe position\u003c/td>\u003ctd>Scan from both sides or add an offset\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Focus requested beyond near field\u003c/td>\u003ctd>Aperture too small\u003c/td>\u003ctd>More active elements\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Long sound path with weak signal\u003c/td>\u003ctd>Frequency too high for the section\u003c/td>\u003ctd>Lower frequency probe\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Used probes and shared kit",
      "html": "\u003cp>Second-hand and pooled probes need the same proof as new ones, plus a history. Ask for the element activity map, photographs of the face and cable, and the serial number. Look for lifted matching layer, cracked housings and kinked cables. Test with your own instrument, since a probe that reads well on one unit may not be recognised by another.\u003c/p>\u003cp>Set a written limit for failed elements before testing, with the Level III deciding it for the application. Two dead elements at the end of a linear scan cost a little coverage; the same two in the middle of a small sectorial aperture distort the beam. Record the map at every daily check so a slow loss is noticed.\u003c/p>\u003cul>\u003cli>Keep one probe and wedge pairing recorded per procedure.\u003c/li>\u003cli>Mark wedges with probe serial and angle.\u003c/li>\u003cli>Replace caps and shoes before the wear changes index offset.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Data rate, scan speed and resolution along the weld",
      "html": "\u003cp>The probe choice also affects how fast the scan can run. Every focal law takes a pulse, a wait for the echo and processing time. More laws mean more time for each encoder position.\u003c/p>\u003cp>Example, illustrative: an instrument sustaining 5000 focal law firings per second runs a 41 law sector, such as 40 to 80 degrees in 1 degree steps. That allows about 122 complete sectors per second. With one data line every 1 mm, the probe could travel about 122 mm per second in theory. Add a second probe on the other side of the weld, sharing the same electronics, and the figure halves. Averaging four acquisitions divides it by four again.\u003c/p>\u003cp>Real units add limits from repetition rate, sound path and data transfer, so read the speed the software reports and watch for missed lines. A larger aperture does not itself slow the scan much; extra angles, extra groups and averaging do.\u003c/p>\u003cul>\u003cli>Set angle step from the detection need, not from habit.\u003c/li>\u003cli>Agree the encoder step in the procedure.\u003c/li>\u003cli>Reject and rescan when missed data exceed the stated limit.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Order sheet and acceptance on arrival",
      "html": "\u003cp>Write these items on the request and test them on delivery:\u003c/p>\u003ctable>\u003ccaption>Delivery checks\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Frequency and bandwidth\u003c/td>\u003ctd>Compare with the certificate supplied for that serial number\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Element response\u003c/td>\u003ctd>Run an element activity test and save the map\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wedge\u003c/td>\u003ctd>Confirm angle, velocity, contour and dimensions entered in the software\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cable and connector\u003c/td>\u003ctd>Length suits the access; flex it while watching the signal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sensitivity\u003c/td>\u003ctd>Record gain to a set reference hole as the baseline\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Trial a probe on your own specimen before committing where the supplier allows it. The \u003ca href=\"/guides/ndt-equipment-demo-checklist\">demonstration checklist\u003c/a> helps record a fair trial.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a higher frequency probe always better?",
      "a": "No. It resolves finer detail in thin, fine-grained steel, but loses energy and adds noise in thick or coarse material."
    },
    {
      "q": "How many elements does weld scanning need?",
      "a": "Enough active elements to give a near field past your working sound path. Sixteen covers much thin and medium work, while thick sections often need more."
    },
    {
      "q": "What is the difference between 16:64 and 32:128?",
      "a": "The first figure is how many elements fire together; the second is how many the unit can address across the probe."
    },
    {
      "q": "Can one probe serve both sectorial and linear scans?",
      "a": "Often yes, if it has enough total elements for the linear travel and a pitch that tolerates the steering angles used in sectorial scanning."
    },
    {
      "q": "Does pitch matter when a wedge is used?",
      "a": "Yes. Lobes form where the elements radiate, which is the wedge material, so evaluate pitch against the wavelength there."
    },
    {
      "q": "Do matrix or dual arrays replace linear arrays?",
      "a": "They solve particular problems such as attenuative welds or three dimensional steering, and need compatible electronics and software."
    }
  ],
  "related": [
    "/reviews/calibration-blocks-buying-guide-2026",
    "/reviews/ut-couplant-glycerin-vs-gel-vs-paste-when-each-fits",
    "/ultrasonic",
    "/guides/ndt-equipment-demo-checklist"
  ],
  "references": [
    {
      "label": "Evident: phased array probe selection summary",
      "url": "https://ims.evidentscientific.com/en/learn/ndt-tutorials/transducers/summary"
    },
    {
      "label": "Evident: grating lobes and side lobes",
      "url": "https://ims.evidentscientific.com/en/learn/ndt-tutorials/transducers/lobes"
    },
    {
      "label": "Evident: focusing with phased array probes",
      "url": "https://ims.evidentscientific.com/en/learn/ndt-tutorials/transducers/focusing"
    },
    {
      "label": "ASNT: phased array UT weld inspection, from scan plan to evaluation",
      "url": "https://www.asnt.org/me/26/6/phased-array-ut-weld-inspection-from-scan-plan-to-reliable-evaluation"
    }
  ],
  "modified": "2027-01-01"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-equipment-reviews.vercel.app/reviews/phased-array-probe-buying-guide-frequency-and-aperture" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-equipment-reviews.vercel.app/reviews/phased-array-probe-buying-guide-frequency-and-aperture", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
