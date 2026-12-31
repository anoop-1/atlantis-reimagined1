// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-safety-compliance",
  "path": "/compliance/fume-control-during-magnetic-particle-and-penetrant",
  "title": "Fume Control for Penetrant and Magnetic Particle Work",
  "description": "How a shop supervisor or field lead controls solvent vapour, aerosol mist and oil carrier exposure during penetrant and magnetic particle testing.",
  "h1": "Controlling vapour and mist during penetrant and magnetic particle testing",
  "summary": "Start with the safety data sheet, then reduce the quantity released, then move air so vapour goes away from the technician's face and any ignition source. Masks come after those steps, and only inside a respiratory programme. Measure exposure where judgement cannot show it is acceptably low.",
  "offer": "consulting",
  "handoff": "Call an industrial hygienist when spraying happens in enclosed areas, when people report headache or dizziness, or when nobody can show by measurement or sound reasoning that exposure stays within the limits.",
  "sections": [
    {
      "heading": "The answer in one order of steps",
      "html": "\u003cp>Penetrant testing (PT) and magnetic particle testing (MT) release small amounts of chemicals many times a day. The control order for a supervisor is the same on a bench or in a pipe rack.\u003c/p>\u003col>\u003cli>Read section 2, 3, 8 and 9 of each SDS: hazards, ingredients, exposure controls and physical properties.\u003c/li>\u003cli>Choose the less hazardous product the code and procedure allow.\u003c/li>\u003cli>Apply less: brush or dip instead of spraying where the procedure permits, and wipe with a dampened cloth, not a flood.\u003c/li>\u003cli>Capture or dilute the vapour with ventilation placed correctly.\u003c/li>\u003cli>Add gloves, eye protection and, where the assessment says so, respiratory protection.\u003c/li>\u003cli>Check that it worked, by monitoring and by asking the people doing it.\u003c/li>\u003c/ol>\u003cp>Write the chosen controls on the technique sheet or job card where the technician will see them. A control that lives only in the assessment file is rarely applied at seven in the morning on a cold platform. Name the person who checks that the fan, gloves and lidded waste bin are on the job before the first can is opened.\u003c/p>\u003cp>Health surveillance may also apply where skin or respiratory effects are a recognised risk; an occupational health provider advises on that. Encourage early reporting of dry or cracked skin, irritated eyes and headaches, since these often appear before anything is measured, and record what was changed in response.\u003c/p>"
    },
    {
      "heading": "Where the exposure comes from",
      "html": "\u003cp>In PT the technician meets vapour during precleaning, removal of excess penetrant and developer spraying, and mist from aerosol cans. In MT the bath or aerosol carrier, the white contrast paint and the cleaner afterwards are the sources. Removing the developer and residues at the end is often the forgotten stage.\u003c/p>\u003ctable>\u003ccaption>Stage by stage exposure map\u003c/caption>\u003cthead>\u003ctr>\u003cth>Stage\u003c/th>\u003cth>Release\u003c/th>\u003cth>Typical control\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Precleaning\u003c/td>\u003ctd>Solvent vapour from wiped or sprayed surfaces\u003c/td>\u003ctd>Smallest quantity, lidded containers, airflow away from face\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrant application\u003c/td>\u003ctd>Mist when sprayed\u003c/td>\u003ctd>Brush where allowed, avoid spraying overhead\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Excess removal\u003c/td>\u003ctd>Vapour from cloths\u003c/td>\u003ctd>Lidded waste bin, remove it from the space\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Developer\u003c/td>\u003ctd>Fine powder and carrier solvent\u003c/td>\u003ctd>Light single pass, local extraction on a bench\u003c/td>\u003c/tr>\u003ctr>\u003ctd>MT bath\u003c/td>\u003ctd>Mist and skin contact, oil or water carrier\u003c/td>\u003ctd>Splash control, gloves, drip tray\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Contrast paint\u003c/td>\u003ctd>Aerosol solvent\u003c/td>\u003ctd>Spray downwind, allow to dry before magnetising\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Exposure limits and what they mean",
      "html": "\u003cp>In the United States, OSHA permissible exposure limits (PELs) for air contaminants are in 29 CFR 1910.1000 and its Table Z-1, with separate entries for construction (1926.55) and maritime work (1915.1000). Hazard communication duties are in 1910.1200. Ventilation rules appear in 1910.94 and 1926.57. Check which ingredients your SDS actually lists; the rows below are examples of solvents that have Table Z-1 entries, not a claim about any product.\u003c/p>\u003ctable>\u003ccaption>Selected OSHA Table Z-1 limits, eight hour time weighted average\u003c/caption>\u003cthead>\u003ctr>\u003cth>Substance\u003c/th>\u003cth>ppm\u003c/th>\u003cth>mg/m3\u003c/th>\u003cth>Note\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Acetone\u003c/td>\u003ctd>1000\u003c/td>\u003ctd>2400\u003c/td>\u003ctd>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Isopropyl alcohol\u003c/td>\u003ctd>400\u003c/td>\u003ctd>980\u003c/td>\u003ctd>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>n-Heptane\u003c/td>\u003ctd>500\u003c/td>\u003ctd>2000\u003c/td>\u003ctd>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2-Butoxyethanol\u003c/td>\u003ctd>50\u003c/td>\u003ctd>240\u003c/td>\u003ctd>Skin notation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Oil mist, mineral\u003c/td>\u003ctd>not listed\u003c/td>\u003ctd>5\u003c/td>\u003ctd>Relevant to oil carriers\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Other bodies publish lower guideline values, and the employer may adopt them. A limit is a ceiling for compliance, not a comfort target.\u003c/p>\u003cp>A mixture needs more than reading each line separately. Example, invented figures: if an assessment measured isopropyl alcohol at 100 ppm (limit 400) and acetone at 250 ppm (limit 1000), the fractions are 0.25 and 0.25, giving 0.50 for solvents with additive effects. A result approaching 1 would call for action; the hygienist decides whether addition applies.\u003c/p>"
    },
    {
      "heading": "Making ventilation work",
      "html": "\u003cp>A fan blowing at the technician's back pushes vapour into the breathing zone in front. Local exhaust, placed close to the source and drawing away from the face, works better than general air movement. HSE guidance HSG258 explains how to design, check and maintain local exhaust ventilation (LEV). Portable units need a place for their exhaust that does not feed another worker or an air intake.\u003c/p>\u003cul>\u003cli>Check airflow before the first spray, with a smoke tube or the indicator fitted to the hood.\u003c/li>\u003cli>Keep the hood near the part; performance falls quickly with distance.\u003c/li>\u003cli>Inside a vessel, supply fresh air to where people are and confirm with a meter. See \u003ca href=\"/compliance/confined-space-entry-for-ndt-permits-and-rescue\">entry permits and rescue\u003c/a>.\u003c/li>\u003cli>Outdoors, stand so the breeze carries mist away, and remember that pits and bunds hold vapour.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Fire, electricity and ultraviolet lamps",
      "html": "\u003cp>Many cleaners and aerosols are flammable; the SDS flash point and aerosol warnings say which. MT equipment can spark at contacts, grinding throws sparks, and a hot surface can ignite a spray. Let solvent clear before magnetising, keep aerosols away from heat, and account for hot work permits. Fluorescent techniques add a UV-A lamp: use one with the correct filter, cover exposed skin, follow the lamp maker's and procedure's eye protection advice, and do not point it at faces.\u003c/p>"
    },
    {
      "heading": "Skin and eyes",
      "html": "\u003cp>Solvents strip natural oil from skin and some pass through it, which is why 2-butoxyethanol carries a skin notation. Choose glove material from the SDS and the glove maker's chemical data, not by colour or habit, and change gloves once soaked. Wear splash goggles for overhead work. Know where the eyewash is before opening a container; a site eyewash assessment under 1910.151(c) applies where corrosive materials are present.\u003c/p>"
    },
    {
      "heading": "Writing the task assessment",
      "html": "\u003cp>An assessment only helps if it describes the work as done. Watch one test from start to finish before writing, count the sprays, note where the technician's head is, and ask what changes on a busy day. A single page per recurring task is enough when it names products, quantities and controls.\u003c/p>\u003ctable>\u003ccaption>Example assessment lines for two jobs (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Bench PT of small fittings\u003c/th>\u003cth>MT on a weld inside a skirt\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Products\u003c/td>\u003ctd>Cleaner, visible penetrant, non aqueous developer\u003c/td>\u003ctd>Aerosol ink, white contrast paint, cleaner\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pattern\u003c/td>\u003ctd>Many short sprays all morning\u003c/td>\u003ctd>A few sprays in a restricted space\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Main concern\u003c/td>\u003ctd>Cumulative vapour and skin contact\u003c/td>\u003ctd>Peak concentration and ignition\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Control\u003c/td>\u003ctd>Extraction at bench, brush application, lidded waste\u003c/td>\u003ctd>Forced air, gas monitoring, permit, magnetise after solvent clears\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Check\u003c/td>\u003ctd>Personal sampling if odour or symptoms persist\u003c/td>\u003ctd>Meter at head height before and during\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The two columns look alike on a product list and behave differently. Peak exposure in a small volume can matter even when the eight hour average is low, and some solvents have short term limits published by other bodies, so read the whole of section 8.\u003c/p>"
    },
    {
      "heading": "Field work away from extraction",
      "html": "\u003cp>On a pipe rack or in a plant room there is rarely a hood. Position does most of the work: put the air movement across the job so that it carries spray away from the face, keep other trades out of the downwind side, and do not spray above your own head when the weld can be reached from the side or from a platform.\u003c/p>\u003cul>\u003cli>Carry only the cans needed for the shift, in a ventilated box, out of direct sun.\u003c/li>\u003cli>Keep used wipes in a closed metal or rated container and follow the site's waste route.\u003c/li>\u003cli>Label decanted bottles with product name and hazard information; unlabelled squeeze bottles cause mistakes.\u003c/li>\u003cli>Check that nearby air intakes, control rooms and break areas will not receive the vapour.\u003c/li>\u003cli>Agree with the area owner whether gas detectors may react to solvent, so an alarm is not a surprise.\u003c/li>\u003c/ul>\u003cp>Weather changes the answer during a single shift. A breeze that cleared a platform at eight o'clock may have dropped by noon, and a tarpaulin rigged against rain turns an open weld into an enclosure. Reassess when either happens.\u003c/p>"
    },
    {
      "heading": "Monitoring without fooling yourself",
      "html": "\u003cp>A photoionisation detector responds to many vapours together and does not identify which one is present, so it shows changes and hot spots rather than compliance with a particular limit. Personal sampling analysed by a laboratory answers the limit question. Choose the sampling day to represent real production, including the awkward jobs, and record ventilation and quantities used so the result can be applied later.\u003c/p>\u003ctable>\u003ccaption>Which measurement answers which question\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Tool\u003c/th>\u003cth>Caution\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Where does vapour collect?\u003c/td>\u003ctd>Direct reading instrument\u003c/td>\u003ctd>Response factor differs between solvents\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is the daily average within limits?\u003c/td>\u003ctd>Personal sampling with lab analysis\u003c/td>\u003ctd>One day may not represent the week\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is the space flammable?\u003c/td>\u003ctd>Combustible gas monitor\u003c/td>\u003ctd>Says nothing about toxic limits\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is extraction still working?\u003c/td>\u003ctd>Airflow indicator or smoke test\u003c/td>\u003ctd>A running fan can have a blocked duct\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A combustible gas reading of zero percent LFL does not mean the air is acceptable to breathe for a shift. Exposure limits in parts per million sit far below flammable concentrations.\u003c/p>"
    },
    {
      "heading": "Choosing and changing products safely",
      "html": "\u003cp>Substitution has to stay inside the inspection procedure. Penetrant families, developers and particle carriers are qualified together under the governing code or customer specification, so a lower hazard product needs the Level III or procedure owner to approve it and, where required, a comparison on a known specimen. Record why the change was made and reissue the SDS set to every kit. Remove old cans from the store so the previous product does not return by habit.\u003c/p>"
    },
    {
      "heading": "Training and the supervisor's walk round",
      "html": "\u003cp>Hazard communication training should cover the actual bottles in the kit: what the label pictograms mean, where the sheets are kept, what to do after a splash or a spill and whom to tell about symptoms. New starters learn habits from the person beside them, so correct over-spraying at the bench on the first day.\u003c/p>\u003cp>A short walk round finds most failures faster than paperwork. Look for these, and fix them on the spot where possible.\u003c/p>\u003ctable>\u003ccaption>Supervisor walk round\u003c/caption>\u003cthead>\u003ctr>\u003cth>What is seen\u003c/th>\u003cth>Likely meaning\u003c/th>\u003cth>Fix\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Strong odour at the doorway\u003c/td>\u003ctd>Extraction weak, off or badly placed\u003c/td>\u003ctd>Check airflow and hood position\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Open solvent pot and loose rags\u003c/td>\u003ctd>Continuous low level release\u003c/td>\u003ctd>Lidded containers, emptied bin\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fan aimed at the technician\u003c/td>\u003ctd>Vapour recirculated to the face\u003c/td>\u003ctd>Turn the flow so it removes rather than pushes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cracked or swollen gloves\u003c/td>\u003ctd>Wrong material or worn past use\u003c/td>\u003ctd>Select from SDS data and replace\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Aerosol cans beside a heater\u003c/td>\u003ctd>Ignition and bursting risk\u003c/td>\u003ctd>Move to a cool ventilated store\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ventilation switched off for noise\u003c/td>\u003ctd>Control defeated for comfort\u003c/td>\u003ctd>Find a quieter unit or relocate the fan\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Spills need their own plan: enough absorbent for the largest container, ignition sources isolated, the area ventilated and waste bagged under the site rule. Do not send one person alone into a pit or bund to clean up.\u003c/p>"
    },
    {
      "heading": "Respirators, records and review",
      "html": "\u003cp>A disposable dust mask does not stop solvent vapour. If controls cannot keep exposure down, respiratory protection is selected under a written programme; in the US that is 29 CFR 1910.134, which covers selection, medical evaluation and fit testing among other things. Cartridge choice and change schedules come from the assessment.\u003c/p>\u003cp>Keep a short record for each recurring job: products, location, ventilation used, any readings, and symptoms reported. Review it when a product changes, when work moves indoors, or when someone complains. A procedure sheet that says simply use in a well ventilated area gives the technician nothing to check.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Are water washable or water based systems free of fume risk?",
      "a": "Lower solvent content usually helps, but developers, cleaners and contrast paint may still contain solvents. Read each SDS and check that the procedure and code permit the substitute."
    },
    {
      "q": "Can I smell my way to safety?",
      "a": "No. Odour thresholds do not line up reliably with exposure limits, and the nose tires. Use the SDS, the assessment and measurement where needed."
    },
    {
      "q": "Is a half mask enough inside a tank?",
      "a": "Not if oxygen may be deficient, because an air purifying respirator adds no oxygen. Atmosphere testing and the entry permit come first."
    },
    {
      "q": "Does the SDS list exposure limits for the mixture?",
      "a": "It usually lists limits for hazardous ingredients in section 8, not a single value for the product. Compare the ingredients with the limits that apply where you work."
    },
    {
      "q": "Who can decide monitoring is unnecessary?",
      "a": "A competent person, such as an industrial hygienist, recording why: the quantity, ventilation, duration and any comparable measurements."
    },
    {
      "q": "What should a technician do on feeling dizzy?",
      "a": "Stop, move to fresh air, tell the supervisor and seek first aid. The job restarts only after the cause has been found and the control changed."
    }
  ],
  "related": [
    "/compliance/confined-space-entry-for-ndt-permits-and-rescue",
    "/compliance/lockout-tagout-for-ut-and-mt-on-rotating-equipment",
    "/resource-library",
    "/compliance"
  ],
  "references": [
    {
      "label": "OSHA: Solvents, applicable standards",
      "url": "https://osha.gov/solvents/standards"
    },
    {
      "label": "OSHA 1910.1000 Table Z-1",
      "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1000TableZ1"
    },
    {
      "label": "HSE HSG258: Controlling airborne contaminants at work (LEV)",
      "url": "https://www.hse.gov.uk/PUBNS/books/hsg258.htm"
    },
    {
      "label": "OSHA interpretation: quick drenching and flushing facilities",
      "url": "https://www.osha.gov/laws-regs/standardinterpretations/2007-02-27"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-safety-compliance.vercel.app/compliance/fume-control-during-magnetic-particle-and-penetrant" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-safety-compliance.vercel.app/compliance/fume-control-during-magnetic-particle-and-penetrant", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
