// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "lng-inspection-hub",
  "path": "/guides/cryogenic-tank-inspection-9-percent-nickel-steel",
  "title": "9% Nickel LNG Tank Inspection: Welds, UT Limits and Service",
  "description": "How to inspect 9% nickel steel LNG tanks: weld defects, why ultrasonic beams bend in nickel filler, a worked signal-loss sum, and in-service checks.",
  "h1": "Cryogenic tank inspection for 9% nickel steel",
  "summary": "Most of the inspection value in a 9% nickel LNG tank is spent before first cooldown, when both sides of every inner-tank weld can still be reached. After that, the inner tank is watched indirectly through temperature, pressure, settlement and gas readings. Opening a sound tank for a routine look can do more harm than good, so an entry needs a specific reason.",
  "offer": "consulting",
  "handoff": "Independent review is useful when an ultrasonic procedure for nickel-alloy welds needs to be proved before production, or when service data suggest an inner-tank problem. Provide weld maps, the qualification blocks, scan plans and the temperature history.",
  "faq": [
    {
      "q": "Should a 9% nickel LNG tank be opened at fixed intervals?",
      "a": "A 2024 PHMSA-published report found no justification for routine scheduled internal inspection of typical tanks. Entry is better tied to an event, a confirmed abnormal reading or a fatigue study. Local law or a licence may still set its own requirement."
    },
    {
      "q": "Can magnetic particle testing be used on the welds?",
      "a": "It works on the ferritic plate but not on the nickel-alloy weld metal, and the change at the fusion line gives misleading lines. Dye penetrant is the usual surface method for the weld and its edges."
    },
    {
      "q": "Why are longitudinal waves used instead of shear waves?",
      "a": "The long, aligned grains in nickel weld metal scatter and bend shear waves strongly. Angled longitudinal waves pass through with less disturbance, although they still need a matching test block and a careful check of position error."
    },
    {
      "q": "Does the inner tank corrode in service?",
      "a": "Corrosion of the inner tank is regarded as negligible while it is cold and sealed. The more realistic corrosion risks are standing water during the hydrotest, wet conditions before commissioning, and the outer steelwork."
    },
    {
      "q": "What is the most valuable record to keep from construction?",
      "a": "The weld map linked to raw scan data, repair history, plate heat numbers and proof of the ultrasonic demonstration. With that file, a later engineer can tell an old, accepted indication from a new one."
    },
    {
      "q": "What does a cold spot on the outer wall prove?",
      "a": "It proves only that heat flow has changed. Settled insulation is a common cause, but leakage has to be ruled out by gas sampling, repeat imaging and comparison with the tank level."
    }
  ],
  "related": [
    "/guides/fabrication-in-service-evidence-lng-handover",
    "/guides/lng-piping-weld-acceptance-criteria"
  ],
  "references": [
    {
      "label": "PHMSA: LNG tank inspection research, public final report",
      "url": "https://primis.phmsa.dot.gov/rd/FileGet/19267/LNG_Inspection_Public_Final_Report_240207.pdf"
    },
    {
      "label": "Materials 2020: welding process and ultrasonic inspection of 9% nickel steel pipe welds",
      "url": "https://mdpi.com/1996-1944/13/4/961"
    },
    {
      "label": "49 CFR Part 193 Subpart G, maintenance of LNG facilities",
      "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-D/part-193/subpart-G"
    },
    {
      "label": "TWI: welding of ferritic cryogenic steels",
      "url": "https://www.twi-global.com/technical-knowledge/job-knowledge/welding-of-ferritic-cryogenic-steels-100"
    }
  ],
  "sections": [
    {
      "heading": "The decision: inspect hard once, then monitor",
      "html": "\u003cp>If you are the owner’s tank engineer, two questions sit on your desk. During construction, is the weld examination able to find the flaws that matter? In service, is there any reason to empty, warm and enter the tank? This guide answers both, and keeps them apart, because the methods have little in common.\u003c/p>\n\u003cp>A report prepared for the US pipeline regulator, PHMSA, and released in 2024, describes 9% nickel steel as the predominant inner shell material. It treats corrosion of the inner tank as negligible, since the space is sealed and very cold. The main remaining concern is fatigue from filling and emptying. The report finds no case for routine, scheduled internal inspection of typical tanks, and prefers entry only when an event or an engineering study calls for it.\u003c/p>\n\u003cp>That places a heavy load on the fabrication record. Whatever was missed then will be cold, insulated and out of reach for decades.\u003c/p>"
    },
    {
      "heading": "How the inner tank is put together",
      "html": "\u003cp>A full containment tank has an open-topped or suspended-deck inner tank of 9% nickel steel, an insulated gap, and an outer container that may be concrete or steel. The shell plates are thickest at the bottom and step down with height. Under them sits an annular plate ring, which carries the shell load onto load-bearing insulation. The centre of the floor uses thinner lapped plates.\u003c/p>\n\u003cp>The plate is a ferritic steel that keeps its toughness at LNG temperature through heat treatment. The welds are something else. Fabricators use nickel-based filler because it stays tough without heat treatment after welding. A 2020 study of 9% nickel pipe joints, in the journal Materials, used alloy 625 type filler, classed as ERNiCrMo-3 for bare wire and ENiCrMo-3 for coated electrodes.\u003c/p>\n\u003cp>So each seam joins two metals with different magnetic, acoustic and strength properties. Nearly every inspection difficulty on these tanks comes from that one fact.\u003c/p>\n\u003ctable>\u003ccaption>Where to put the attention, by joint\u003c/caption>\u003cthead>\u003ctr>\u003cth>Joint\u003c/th>\u003cth>What tends to go wrong\u003c/th>\u003cth>Useful examination\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Vertical shell seams\u003c/td>\u003ctd>Lack of side-wall fusion, hot cracks in the last or first pass, porosity\u003c/td>\u003ctd>Full volumetric examination plus dye penetrant at repairs\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Horizontal shell seams\u003c/td>\u003ctd>Lack of fusion on the upper bevel, slag at starts and stops\u003c/td>\u003ctd>Volumetric examination with beams aimed at each bevel\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Shell-to-annular fillet\u003c/td>\u003ctd>Toe cracks, undersize legs, undercut\u003c/td>\u003ctd>Visual, gauge, dye penetrant, vacuum box or other leak test\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Annular plate butt welds\u003c/td>\u003ctd>Root faults over the backing strip, distortion\u003c/td>\u003ctd>Volumetric examination, flatness check under the shell line\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Floor laps\u003c/td>\u003ctd>Pinholes, corner leaks where three plates meet\u003c/td>\u003ctd>Vacuum box, visual, dye penetrant on corners\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Temporary attachment areas\u003c/td>\u003ctd>Arc strikes, tears from removed cleats\u003c/td>\u003ctd>Grind flush, dye penetrant, thickness check after grinding\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Plate arriving on site: magnetism and handling",
      "html": "\u003cp>Nine percent nickel plate can hold magnetism picked up from lifting magnets, magnetic clamps or long cable runs. The welding arc then wanders, and side-wall fusion suffers. Measure residual field at the plate edges with a gaussmeter before fit-up, note the reading by plate number, and demagnetise above the project limit. That limit belongs in the welding procedure or plate order; do not borrow one from another job.\u003c/p>\n\u003cp>Ban magnetic lifting gear and magnetic back clamps in writing. Then check that the rule reaches the laydown yard, where the damage is normally done.\u003c/p>\n\u003cp>Plate identity needs the same care. The mill certificate, heat number and impact test results must stay tied to the shell position. Once the tank is insulated there is no easy way to confirm which plate sits at course three.\u003c/p>"
    },
    {
      "heading": "Why ordinary ultrasonic testing struggles in the weld",
      "html": "\u003cp>Sound travels through the plate much as it does in carbon steel. The nickel weld metal is different. Its grains grow long and lie in line with the cooling direction, so sound speed changes with direction, the beam bends and energy scatters. A shear wave that works well on carbon steel may never reach the far bevel in usable form.\u003c/p>\n\u003cp>For that reason, procedures for these welds rely on longitudinal waves sent in at an angle. In the 2020 study, a phased array probe at 2.25 MHz gave good results with 16 active elements and a 48-degree longitudinal beam. Three through-drilled holes of 2.5 mm, lined up on the fusion line, were found. The authors also needed at least three probe positions from the weld to cover the full volume. Those are results from one laboratory set-up on pipe welds, not settings to copy to tank plate.\u003c/p>\n\u003ch3>Example: loss of signal through different weld metal\u003c/h3>\n\u003cp>The same study, using a 4 MHz probe, measured attenuation of about 0.098 dB per mm in base plate, 0.146 in one weld type made by gas tungsten arc and coated electrode, and 0.225 in another made by gas tungsten arc and gas metal arc. Suppose, for illustration, a total path of 40 mm lies in each material.\u003c/p>\n\u003ctable>\u003ccaption>Signal loss over an illustrative 40 mm path\u003c/caption>\u003cthead>\u003ctr>\u003cth>Material\u003c/th>\u003cth>Rate\u003c/th>\u003cth>Loss over 40 mm\u003c/th>\u003cth>Extra compared with plate\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Base plate\u003c/td>\u003ctd>0.098 dB/mm\u003c/td>\u003ctd>3.9 dB\u003c/td>\u003ctd>0\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Weld with coated electrode fill\u003c/td>\u003ctd>0.146 dB/mm\u003c/td>\u003ctd>5.8 dB\u003c/td>\u003ctd>1.9 dB\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Weld with gas metal arc fill\u003c/td>\u003ctd>0.225 dB/mm\u003c/td>\u003ctd>9.0 dB\u003c/td>\u003ctd>5.1 dB\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>A 5.1 dB drop leaves about 56% of the signal height. An operator who set sensitivity on a plain plate block would see a reflector in that weld at little more than half its expected height, and may write it off. A block welded with the production filler and process, in the production position, removes that error.\u003c/p>"
    },
    {
      "heading": "Position errors caused by a bent beam",
      "html": "\u003cp>Amplitude is only half of the problem. The screen calculates position from an assumed angle. Take an illustrative sound path of 30 mm. At 48 degrees, depth is 30 × cos 48° = 20.1 mm and the sideways distance is 30 × sin 48° = 22.3 mm. If the grain structure turns the beam to 51 degrees, the true depth is 18.9 mm and the true distance 23.3 mm.\u003c/p>\n\u003cp>That is a shift of 1.2 mm in depth and 1.0 mm sideways from only three degrees. It can move an indication from the fusion line into the weld body, and change its name from lack of fusion to slag. Ask for the position error to be measured on the demonstration block, and have it stated in the procedure.\u003c/p>\n\u003ch3>What a proper demonstration contains\u003c/h3>\n\u003cul>\n\u003cli>A block for each welding process, position and thickness range used on the tank.\u003c/li>\n\u003cli>Planar flaws on both bevels, at the root, mid-wall and close to the cap, not just drilled holes.\u003c/li>\n\u003cli>Scans from both sides, and a separate result for each side if only one is available on site.\u003c/li>\n\u003cli>Sizing results compared with cut sections or another independent measurement.\u003c/li>\n\u003cli>A written list of missed flaws and areas not covered.\u003c/li>\n\u003c/ul>"
    },
    {
      "heading": "Comparing the other examination methods",
      "html": "\u003ctable>\u003ccaption>Method choice for 9% nickel plate and nickel-alloy welds\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Strong at\u003c/th>\u003cth>Weak at\u003c/th>\u003cth>Point to watch\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Radiography\u003c/td>\u003ctd>Porosity, slag, thickness changes\u003c/td>\u003ctd>Tight lack of fusion lying across the beam\u003c/td>\u003ctd>Weld metal and plate absorb differently; judge contrast in the weld area\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Phased array, angled longitudinal waves\u003c/td>\u003ctd>Planar flaws on the bevel\u003c/td>\u003ctd>Near-surface zone, coarse grain areas\u003c/td>\u003ctd>Skip off the back wall is unreliable for these waves\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Time-of-flight diffraction\u003c/td>\u003ctd>Through-wall sizing in mid-wall\u003c/td>\u003ctd>Zones near both surfaces\u003c/td>\u003ctd>Grain noise may hide faint tip signals\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Dye penetrant\u003c/td>\u003ctd>Surface cracks in weld and heat-affected zone\u003c/td>\u003ctd>Anything below the surface or smeared shut\u003c/td>\u003ctd>Clean after grinding; confirm the consumables suit nickel alloys\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Magnetic particle\u003c/td>\u003ctd>Surface cracks in bare 9% nickel plate\u003c/td>\u003ctd>Nickel weld metal, which is not magnetic\u003c/td>\u003ctd>Leaves false lines at the fusion boundary and residual field in the plate\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Vacuum box\u003c/td>\u003ctd>Through-wall leaks in floor and fillets\u003c/td>\u003ctd>Cracks that do not pass through\u003c/td>\u003ctd>Light level and bubble solution temperature\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>API 620 has a separate annex for refrigerated product tanks and rules for using ultrasonic examination in place of radiography. Read the edition named in the contract for extent and limits. Projects built to European or company rules may set different values.\u003c/p>"
    },
    {
      "heading": "Hydrotest, drying and first cooldown",
      "html": "\u003cp>The water test loads the shell and foundation. Survey settlement around the perimeter at several fill levels, and once more after emptying. Uneven settlement along the shell is of more concern than uniform movement, because it bends the annular plate. Check the water quality and drain promptly, since stagnant water can pit the plate and weld edges before the tank ever sees LNG.\u003c/p>\n\u003cp>After the test, look again. Dye penetrant on a sample of shell-to-annular fillet toes after the water load tells you more than the same test before it. Close out all repairs with their own examination record, and keep the “before” image next to the “after”.\u003c/p>\n\u003cp>During cooldown, temperature sensors on the floor and shell show whether the metal is cooling evenly. Save the full data set. It is the first cold baseline and cannot be repeated without emptying the tank.\u003c/p>"
    },
    {
      "heading": "In service: indirect signs and what they mean",
      "html": "\u003cp>US rules in 49 CFR 193.2623 call for LNG tanks to be checked for foundation and tank movement, inner tank leakage, insulation effectiveness and frost heave. None of those needs an entry.\u003c/p>\n\u003ctable>\u003ccaption>Reading the outside of a cold tank\u003c/caption>\u003cthead>\u003ctr>\u003cth>Sign\u003c/th>\u003cth>Possible cause\u003c/th>\u003cth>First check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Cold patch on the outer wall\u003c/td>\u003ctd>Settled perlite, wet insulation, or inner-tank leakage\u003c/td>\u003ctd>Repeat thermal image at night, compare fill level, sample gas in the annular space\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rising methane in the annular space\u003c/td>\u003ctd>Leak, or vapour from a roof penetration\u003c/td>\u003ctd>Trend with pressure and level; review nozzle seals\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Boil-off above the usual band\u003c/td>\u003ctd>Insulation loss, warmer cargo, recirculation change\u003c/td>\u003ctd>Correct for barometric pressure and cargo composition\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Uneven base temperature\u003c/td>\u003ctd>Failed heating circuit, water in base insulation\u003c/td>\u003ctd>Electrical check, compare with neighbouring sensors\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Tilt or settlement change\u003c/td>\u003ctd>Ground movement or frost heave\u003c/td>\u003ctd>Resurvey from an independent benchmark\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>One odd reading is a question. Two independent signs that agree in place and time are a reason for engineering review. The roof needs its own plan, covered in the LNG tank roof inspection guide.\u003c/p>"
    },
    {
      "heading": "Fatigue: a quick screen for hard-working tanks",
      "html": "\u003cp>The PHMSA report refers to a design basis of 1,000 cycles in API 620 and advises a desk study for tanks expected to go beyond it. It also reports that fatigue was generally not a concern up to around 20,000 cycles for the two tank cases it analysed, provided the welds met their quality criteria. Unusual designs, aluminium and stainless tanks were not covered by that result.\u003c/p>\n\u003cp>For illustration, a peak-shaving tank that sees two meaningful fill cycles a week will reach 2 × 52 × 30 = 3,120 cycles in 30 years. That passes 1,000 in the tenth year, so a study should be on file before then. An import tank with one deep cycle every five days reaches about 2,190 in the same 30 years, and crosses the line in the fourteenth.\u003c/p>\n\u003cp>The study is the work of the owner’s engineer. Inspection supplies weld records, known flaws with their sizes, actual plate thickness and the true cycle history, which can be pulled from level data.\u003c/p>"
    },
    {
      "heading": "If the tank must be opened",
      "html": "\u003cp>Good triggers are confirmed inner-tank leakage, an earthquake or fire, an overfill or underpressure event, or a fatigue study that needs a specific weld measured. Warm slowly, purge fully, and treat perlite, nitrogen and residual hydrocarbon as separate entry hazards.\u003c/p>\n\u003cp>Agree on a short list of places before the manway opens: shell-to-annular toe, annular butt welds near the shell, pump column supports, corners of floor laps, and any weld with a recorded fabrication repair. Bring the original scan data, so that old harmless indications are recognised. Then record locations by plate and seam number, not by scaffold bay.\u003c/p>\n\u003cp>A crack or leak goes to the tank designer and the owner’s engineer. Repair welding on 9% nickel needs a qualified procedure, field control and the same examination standard as new work. Do not cool the tank again until the repaired area has a new baseline record.\u003c/p>"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://lng-inspection-hub.vercel.app/guides/cryogenic-tank-inspection-9-percent-nickel-steel" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://lng-inspection-hub.vercel.app/guides/cryogenic-tank-inspection-9-percent-nickel-steel", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
