// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-equipment-reviews",
  "path": "/reviews/magnetic-particle-yoke-vs-prod-vs-coil-real-world",
  "title": "MT Yoke, Prod or Coil: Which Method Fits the Part",
  "description": "Compare magnetic particle yokes, prods and coils by flaw direction, part shape and arc strike risk, with worked amperage and ampere-turn figures.",
  "h1": "Magnetic particle yoke, prods or coil",
  "summary": "Use a yoke for most field welds because it puts no current into the part. Use prods where a strong local current field is needed and small arc marks are acceptable. Use a coil for shafts, bolts and similar long parts to find flaws running around them. Every choice needs two field directions.",
  "offer": "training",
  "handoff": "A magnetic particle Level II or III should set up and verify any technique on critical parts, and a Level III should approve a procedure that substitutes one method for another.",
  "sections": [
    {
      "heading": "Direction of the flaw decides first",
      "html": "\u003cp>Magnetic particle testing (MT) shows a crack when magnetic flux has to jump around it. Lines of flux running along a crack are barely disturbed. The clearest indications come when the field crosses the flaw at a wide angle, so each area is magnetised in two directions roughly at right angles.\u003c/p>\u003ctable>\u003ccaption>What each source produces\u003c/caption>\u003cthead>\u003ctr>\u003cth>Source\u003c/th>\u003cth>Field between or within\u003c/th>\u003cth>Best at finding\u003c/th>\u003cth>Weak against\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Yoke\u003c/td>\u003ctd>Lines run from pole to pole\u003c/td>\u003ctd>Flaws lying across the line joining the poles\u003c/td>\u003ctd>Flaws parallel to that line until the yoke is turned\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Prods\u003c/td>\u003ctd>Circular field around the current path\u003c/td>\u003ctd>Flaws roughly in line with the two contacts\u003c/td>\u003ctd>Flaws square to the prod axis until repositioned\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Coil\u003c/td>\u003ctd>Lines run along the coil axis\u003c/td>\u003ctd>Circumferential flaws in a shaft\u003c/td>\u003ctd>Lengthwise seams, which need current through the part\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>This guide is for a supervisor deciding what to put in the van or on the bench. MT only works on ferromagnetic material; austenitic stainless and aluminium call for another method such as penetrant.\u003c/p>\u003cp>Write the expected flaw on the job card before picking equipment. Toe cracks run along a weld, so the field has to cross the weld. Transverse cracks need the second placement. Quench cracks in a shaft may run any way, which means both coil and through-current shots.\u003c/p>"
    },
    {
      "heading": "Yoke: the field default",
      "html": "\u003cp>A yoke is a horseshoe electromagnet or permanent magnet. No current passes through the part, so there are no arc burns. Alternating current (AC) gives good surface sensitivity and helps particles move. Direct or rectified current reaches a little deeper but is less lively on the surface.\u003c/p>\u003cp>Its force is proven with a lift test at the widest pole spacing to be used. A public procedure in the US Nuclear Regulatory Commission document library gives at least 10 pounds (about 4.5 kg) for AC yokes and 40 pounds (about 18 kg) for DC or permanent magnet yokes, with a check at least yearly or after damage. Your governing code may add its own frequency. A Los Alamos National Laboratory procedure also keeps pole spacing at 3 inches or more and overlaps adjacent passes by at least a quarter.\u003c/p>\u003cul>\u003cli>Seat both poles flat; a gap at one leg weakens the field.\u003c/li>\u003cli>Apply particles while the current is on, then inspect.\u003c/li>\u003cli>Turn the yoke about a quarter turn for the second direction.\u003c/li>\u003cli>Confirm direction and adequacy with an indicator such as a pie gauge or shim.\u003c/li>\u003c/ul>\u003cp>Battery yokes help where no mains supply exists, but force can fall as charge drops. Carry a spare pack and repeat the lift check if the unit seems weak or the battery has been changed.\u003c/p>"
    },
    {
      "heading": "Prods: more current, more care",
      "html": "\u003cp>Prods are two copper contacts pressed on the part with heavy current passed between them. The field is strong and local, which suits large rough castings and thick welds. The cost is arcing. A lifted or poorly seated prod leaves a burn that can harden and crack steel, so many owners and codes restrict prods on finished surfaces, hardenable alloys and pressure parts.\u003c/p>\u003cp>The same public reference gives current by prod spacing and thickness.\u003c/p>\u003ctable>\u003ccaption>Prod current guidance from the cited reference\u003c/caption>\u003cthead>\u003ctr>\u003cth>Part thickness\u003c/th>\u003cth>Amperes per inch of spacing\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>0.75 inch or less\u003c/td>\u003ctd>90 to 110\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Over 0.75 inch\u003c/td>\u003ctd>100 to 125\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>It also gives a typical spacing of 6 to 8 inches, down to about 2 inches where shape demands, and says spacing under 3 inches is usually impractical on welds. Example, illustrative: a 0.5 inch plate weld with 6 inch spacing needs 6 multiplied by 90 to 110, so 540 to 660 amperes. A 1.5 inch section with 8 inch spacing needs 800 to 1000 amperes. Place the prods, close the contact, then switch on, and switch off before lifting.\u003c/p>\u003cp>Keep prod tips clean and shaped for full contact. A pitted or oxidised tip concentrates current at a few points and makes burning far more likely, so dress or replace tips before the shift and check them again after heavy use.\u003c/p>"
    },
    {
      "heading": "Coil: shafts, studs and rods",
      "html": "\u003cp>A coil, fixed or made by wrapping cable, magnetises a part along its length. Strength is expressed in ampere-turns (NI): current multiplied by the number of turns. The reference above gives these relations for a part of length L and diameter D, for the low fill case where the part is small compared with the coil.\u003c/p>\u003ctable>\u003ccaption>Coil relations quoted in the reference\u003c/caption>\u003cthead>\u003ctr>\u003cth>Length to diameter ratio\u003c/th>\u003cth>Ampere-turns\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>4 or more\u003c/td>\u003ctd>35,000 divided by (L/D plus 2)\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2 up to 4\u003c/td>\u003ctd>45,000 divided by (L/D)\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>It allows current within ten percent of the calculated value, limits L to 18 inches per shot and states that the effective field reaches about 6 to 9 inches either side of the coil. Check your code before adopting any of these.\u003c/p>\u003cp>Example A: a 2 inch pin, 12 inches long, has a ratio of 6. NI is 35,000 divided by 8, or 4375. With a 5 turn coil that is 875 amperes, with an allowed band of about 790 to 960. Example B: a 4 inch stub, 10 inches long, has a ratio of 2.5. NI is 45,000 divided by 2.5, or 18,000, so 3600 amperes on 5 turns. Short fat parts need far more current, and pole pieces placed end to end can raise the effective ratio.\u003c/p>"
    },
    {
      "heading": "Long parts and shot planning",
      "html": "\u003cp>Example, illustrative: a 48 inch shaft of 3 inch diameter cannot be done in one shot. Treat it in sections of 18 inches, giving a ratio of 6 and 4375 ampere-turns, or 875 amperes on 5 turns. Three coil positions cover 54 inches, which allows overlap across the 48 inch length. Move the coil, magnetise, apply particles and inspect each zone.\u003c/p>\u003cp>Coil shots find only cracks running around the shaft. For lengthwise cracks, pass current end to end or through a central conductor. Skipping that second step is the usual hole in an otherwise neat report.\u003c/p>"
    },
    {
      "heading": "Choosing by part and site",
      "html": "\u003ctable>\u003ccaption>Selection by common job\u003c/caption>\u003cthead>\u003ctr>\u003cth>Job\u003c/th>\u003cth>Likely first choice\u003c/th>\u003cth>Reason\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Butt and fillet welds on steelwork\u003c/td>\u003ctd>AC yoke\u003c/td>\u003ctd>Portable, no arc marks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Large heavy casting, rough surface\u003c/td>\u003ctd>Prods, or high output cable methods, if arcs are allowed\u003c/td>\u003ctd>Strong local field\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Axle, pin or bolt on a bench\u003c/td>\u003ctd>Coil plus current through the part\u003c/td>\u003ctd>Covers both directions\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Confined vessel interior\u003c/td>\u003ctd>Yoke with low voltage supply\u003c/td>\u003ctd>Site electrical safety rules apply\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Finished or hardened surface\u003c/td>\u003ctd>Yoke or central conductor\u003c/td>\u003ctd>Avoids contact burns\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Also weigh power supply. A yoke runs from a small source, while prods and large coil currents need a heavy power unit and cables, plus someone to move them. Wet fluorescent particles add a darkened area and ultraviolet lamp to any of the three.\u003c/p>"
    },
    {
      "heading": "Particles, carrier and light",
      "html": "\u003cp>The magnetising source is half the system. Particles must reach the leakage field and be seen. Dry powder tolerates rough and warm surfaces and pairs naturally with field yoke or prod work. Wet suspension moves more freely and shows finer cracks, which suits machined parts on a bench. Fluorescent particles give high contrast but need darkness and an ultraviolet source.\u003c/p>\u003ctable>\u003ccaption>Matching particles to the set-up\u003c/caption>\u003cthead>\u003ctr>\u003cth>Situation\u003c/th>\u003cth>Particle choice\u003c/th>\u003cth>Check first\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Rough weld, outdoors\u003c/td>\u003ctd>Dry visible, contrasting colour\u003c/td>\u003ctd>Wind and damp surface\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Dark steel, daylight\u003c/td>\u003ctd>White contrast paint plus black wet ink\u003c/td>\u003ctd>Paint thickness allowed by procedure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Machined shaft on bench\u003c/td>\u003ctd>Wet fluorescent\u003c/td>\u003ctd>Bath concentration and lamp output\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Warm surface\u003c/td>\u003ctd>Dry powder rated for the temperature\u003c/td>\u003ctd>Product data sheet limit\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The Los Alamos procedure cited here sets its own values: black light of at least 1000 microwatts per square centimetre at 15 inches, no more than 2 foot-candles of white light during fluorescent viewing, and a 120 °F part limit for suspensions. Those are one site's rules. Read yours for the numbers that bind you.\u003c/p>"
    },
    {
      "heading": "Overlap and coverage planning",
      "html": "\u003cp>Coverage gaps hide more cracks than weak current does. A yoke inspects an area between and near its poles, not under the poles themselves, so each placement must overlap the next.\u003c/p>\u003cp>Example, illustrative: a 2000 mm weld is examined with 150 mm pole spacing, counting 100 mm of weld as usefully covered per placement and stepping 75 mm to keep a quarter overlap. That is about 27 placements for one direction and a similar number for the crossed direction, so roughly 54 magnetisations. At 30 seconds each, allow near half an hour of actual testing, plus cleaning and access. Quotations built on a single pass per weld are usually wrong.\u003c/p>\u003cul>\u003cli>Chalk the placement steps on long seams.\u003c/li>\u003cli>Keep the two field directions as separate passes so neither is skipped.\u003c/li>\u003cli>Note inaccessible corners and agree another method for them.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Reading and sorting indications",
      "html": "\u003cp>Particles gather wherever flux leaks, which is not always at a crack. Changes of section, weld toes, sharp thread roots, dissimilar metal joints and hardness changes can all hold powder. These are called non-relevant indications.\u003c/p>\u003cp>Before writing a rejection, clean the spot, demagnetise if needed and repeat. Lower the field if heavy background is masking the shape. A crack returns in the same place with a sharp line; a loose smear does not. A Level II or III then sizes it against the acceptance standard named in the contract. Photograph relevant indications with a scale and location mark, so that repair can be confirmed on re-examination.\u003c/p>"
    },
    {
      "heading": "Safety and site permits",
      "html": "\u003cp>Each source carries its own hazards, and they can rule a method out before technique is considered. Yokes and power units need protected supplies and inspected leads, especially in wet or conductive surroundings. Prods can arc and throw sparks, so hot work permission may be needed and flammable vapour excludes them. Suspensions and contrast paints may be solvent based; read the safety data sheet and ventilate enclosed spaces. Ultraviolet lamps need the filter intact and skin and eyes protected.\u003c/p>\u003ctable>\u003ccaption>Questions for the permit meeting\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Affects\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Is the area classed for flammable atmosphere?\u003c/td>\u003ctd>All powered equipment, and prods in particular\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is there a safe supply at the work point?\u003c/td>\u003ctd>Yoke type, battery units\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Will the inspector work inside a vessel?\u003c/td>\u003ctd>Voltage limits, attendant, ventilation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Can the part be moved to a bench?\u003c/td>\u003ctd>Whether a coil becomes practical\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Who must be kept away?\u003c/td>\u003ctd>Strong fields near medical implants and instruments\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Settle these before mobilising. A crew that arrives with prods for a live hydrocarbon area goes home without results.\u003c/p>"
    },
    {
      "heading": "Verification, demagnetising and records",
      "html": "\u003cp>Before inspection, prove the system finds something known: a test piece with a real or artificial flaw, or a field indicator placed where the part geometry is awkward. Afterwards, demagnetise if residual magnetism would disturb machining, welding arcs, instruments or wear debris, and measure it with a pocket field meter.\u003c/p>\u003cul>\u003cli>Equipment identity and last verification date.\u003c/li>\u003cli>Current type, value, prod or pole spacing, and turns.\u003c/li>\u003cli>Particle type, carrier and lighting readings.\u003c/li>\u003cli>Directions applied and areas that could not be reached.\u003c/li>\u003cli>Any arc burn, its location and what was done about it.\u003c/li>\u003c/ul>\u003cp>Before buying, try the unit on your own awkward geometry using \u003ca href=\"/guides/ndt-equipment-demo-checklist\">the demonstration checklist\u003c/a>. Hired units should come back with verification records reconciled, as in \u003ca href=\"/guides/rented-ndt-kit-handover-record-reconciliation\">the handover guide\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does a DC yoke find deeper flaws than an AC yoke?",
      "a": "Somewhat, but MT remains a surface and near-surface method. Where depth matters, choose ultrasonic or another volumetric technique."
    },
    {
      "q": "Why do some clients ban prods?",
      "a": "Contact arcing can leave hard spots that crack. The ban protects pressure parts, fatigue loaded items and hardenable steels."
    },
    {
      "q": "How many directions must each area be magnetised?",
      "a": "At least two, about at right angles, unless the procedure justifies otherwise for a defined flaw direction."
    },
    {
      "q": "Can a cable wrap replace a fixed coil?",
      "a": "Yes. The same ampere-turn logic applies, with turns held close together; verify the field on the actual part."
    },
    {
      "q": "Is the lift test enough to accept a yoke for the day?",
      "a": "It shows magnetic force only. Also check the cable, legs and switch, and confirm field direction on the work."
    }
  ],
  "related": [
    "/reviews/ut-couplant-glycerin-vs-gel-vs-paste-when-each-fits",
    "/reviews/digital-rt-detectors-flat-panel-vs-line-scan",
    "/guides/ndt-equipment-demo-checklist",
    "/guides/rented-ndt-kit-handover-record-reconciliation"
  ],
  "references": [
    {
      "label": "US NRC document library ML12146A182: magnetic particle examination",
      "url": "https://www.nrc.gov/docs/ml1214/ml12146a182.pdf"
    },
    {
      "label": "Los Alamos National Laboratory ITM-1306, magnetic particle examination",
      "url": "https://engstandards.lanl.gov/esm/welding/vol6/ITM-1306-NDE-MT-101.pdf"
    },
    {
      "label": "US military manual TM 1-1500-335-23: coil magnetisation",
      "url": "https://chemical-biological.tpub.com/TM-1-1500-335-23/css/TM-1-1500-335-23_235.htm"
    }
  ],
  "modified": "2027-01-01"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-equipment-reviews.vercel.app/reviews/magnetic-particle-yoke-vs-prod-vs-coil-real-world" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-equipment-reviews.vercel.app/reviews/magnetic-particle-yoke-vs-prod-vs-coil-real-world", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
