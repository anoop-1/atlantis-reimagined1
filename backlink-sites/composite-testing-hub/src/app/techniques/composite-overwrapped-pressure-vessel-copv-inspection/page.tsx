// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "composite-testing-hub",
  "path": "/techniques/composite-overwrapped-pressure-vessel-copv-inspection",
  "title": "COPV Inspection: Overwrap, Liner and Requalification",
  "description": "How to inspect a composite overwrapped pressure vessel: vessel types, overwrap and liner damage, methods for each, requalification rules and records.",
  "h1": "Inspecting composite overwrapped pressure vessels: what to look for, with what, and when to stop",
  "summary": "Start a composite overwrapped pressure vessel inspection with the label, because the design standard or permit on it sets the interval, the test and the end of life. Then examine the overwrap for cuts, impact and heat, and the liner for cracks and buckles, using methods suited to each. If impact damage cannot be ruled out, keep the vessel out of service until it can.",
  "offer": "consulting",
  "handoff": "Bring in a specialist when the label or permit is unclear, when an impact cannot be assessed from outside, or when a fleet needs one written inspection procedure and one set of record fields.",
  "sections": [
    {
      "heading": "Read the label before touching the wrap",
      "html": "\u003cp>A composite overwrapped pressure vessel, or COPV, is a thin liner that holds the gas, wrapped in resin-bonded fibre that holds the load. The site engineer who looks after a rack of them has one early job: find out which rules each one was built to. Two vessels of the same size and colour can have different test pressures, different intervals and different retirement dates.\u003c/p>\u003cp>Photograph the label and copy these items into the record: serial number, manufacturer, date of manufacture, service pressure, design standard or permit number, and end-of-life date. If the label cannot be read, the vessel should not be filled until its identity is proved from the manufacturer’s records.\u003c/p>\u003ctable>\u003ccaption>The four common construction types\u003c/caption>\u003cthead>\u003ctr>\u003cth>Type\u003c/th>\u003cth>Liner\u003c/th>\u003cth>Fibre\u003c/th>\u003cth>What that means for inspection\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Type 1\u003c/td>\u003ctd>Metal cylinder\u003c/td>\u003ctd>None\u003c/td>\u003ctd>Ordinary metal cylinder methods apply\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Type 2\u003c/td>\u003ctd>Metal\u003c/td>\u003ctd>Hoop wrap on the straight part only\u003c/td>\u003ctd>Domes are bare metal and open to direct examination\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Type 3\u003c/td>\u003ctd>Thin metal\u003c/td>\u003ctd>Full wrap\u003c/td>\u003ctd>Liner fatigue cracks matter, and the wrap hides the outside of the liner\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Type 4\u003c/td>\u003ctd>Plastic\u003c/td>\u003ctd>Full wrap\u003c/td>\u003ctd>No eddy current on the liner; watch for liner buckling and leakage at the bosses\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>US vehicle fuel rules use these same four types. Linerless vessels also exist and are covered in the industry guides for overwraps.\u003c/p>"
    },
    {
      "heading": "How these vessels get hurt",
      "html": "\u003cp>Fibre under constant tension is strong and unforgiving. A steel cylinder dents and tells you about it. A wound vessel can absorb a blow, break fibres beneath the surface and spring back with a scuff that wipes clean.\u003c/p>\u003cul>\u003cli>\u003cstrong>Impact.\u003c/strong> Dropped tools, falls during handling, road debris. The damage cone widens with depth, so the inner layers are often worse than the outer ones.\u003c/li>\u003cli>\u003cstrong>Cuts and abrasion.\u003c/strong> Straps, brackets and grit wear through the resin, then through load-carrying strands.\u003c/li>\u003cli>\u003cstrong>Heat and fire.\u003c/strong> Resin chars or softens. Discoloured wrap may have lost strength well beyond the brown patch.\u003c/li>\u003cli>\u003cstrong>Chemicals and sunlight.\u003c/strong> Acids are a particular concern for glass fibre, and ultraviolet light dulls and erodes the resin.\u003c/li>\u003cli>\u003cstrong>Sustained load.\u003c/strong> Fibre can break after long periods at pressure, a process called stress rupture. No field inspection measures how much of that life is used.\u003c/li>\u003cli>\u003cstrong>Liner faults.\u003c/strong> Fatigue cracks from pressure cycling, pits from wet gas, buckles after rapid emptying, and thinning.\u003c/li>\u003c/ul>\u003cp>ASTM E2981, the overwrap guide, sorts surface conditions into manufacturing features, scratches and abrasion, mechanical damage, and discolouration. Using those same four headings in your report makes one inspector’s notes comparable with the next.\u003c/p>"
    },
    {
      "heading": "Outside first: a visual inspection that finds things",
      "html": "\u003cp>Remove the vessel from its frame if the frame hides more than the straps should. Clean it with what the manufacturer permits, dry it, and use a low-angle light. Run a gloved hand over the surface; a raised strand or soft spot is often felt before it is seen. Straps and brackets must be moved, because the wear is under them.\u003c/p>\u003ctable>\u003ccaption>Example: laying out a grid so that nothing is skipped. Figures are illustrative.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Vessel outside diameter 400 mm\u003c/td>\u003ctd>3.1416 × 400 mm\u003c/td>\u003ctd>Circumference 1,257 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Columns 100 mm wide\u003c/td>\u003ctd>1,257 ÷ 100 = 12.6\u003c/td>\u003ctd>13 columns, the last one 57 mm wide\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cylinder length 1,000 mm, rows 100 mm high\u003c/td>\u003ctd>1,000 ÷ 100\u003c/td>\u003ctd>10 rows\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cells to sign off on the cylinder\u003c/td>\u003ctd>13 × 10\u003c/td>\u003ctd>130, plus the two domes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>One clock hour around the vessel\u003c/td>\u003ctd>1,257 ÷ 12\u003c/td>\u003ctd>105 mm\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Measure depth, length and direction of every cut. Direction matters: a cut across the hoop fibres severs more load than one of equal length running along them. Compare depth with the overwrap thickness given by the manufacturer, not with the total wall.\u003c/p>\u003cp>Damage levels and depth limits come from the document that governs that vessel, such as the Compressed Gas Association’s pamphlet C-6.2 for fibre-reinforced high-pressure cylinders, the manufacturer’s manual, or the permit itself. One expired US special permit for a linerless glass-fibre cylinder rejected cuts deeper than ten percent of the overwrap. That number belonged to that design and should not be borrowed for another.\u003c/p>"
    },
    {
      "heading": "When a scuff needs more than eyes",
      "html": "\u003cp>NASA’s work on flight vessels shows why a small mark deserves suspicion. In one of its reported examples, a dent about 0.25 inch across matched a damaged zone about 1.3 inches across when viewed by shearography. That is 5.2 times the width and, if both were circles, about 27 times the area.\u003c/p>\u003cp>The table compares the follow-up methods named in the ASTM guides, with the practical catch for each.\u003c/p>\u003ctable>\u003ccaption>Follow-up methods for the overwrap\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Shows\u003c/th>\u003cth>Practical catch\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Shearography\u003c/td>\u003ctd>Impact damage, tape delamination, strain concentration\u003c/td>\u003ctd>Needs a small pressure change or heat; gives no residual strength\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flash thermography\u003c/td>\u003ctd>Shallow delamination, porosity and voids\u003c/td>\u003ctd>Shallow reach; NASA reported about an hour per bottle\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Heat-soak thermography\u003c/td>\u003ctd>Deeper damage than flash\u003c/td>\u003ctd>Must keep the surface temperature within the maker’s limit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ultrasound\u003c/td>\u003ctd>Delamination depth\u003c/td>\u003ctd>Couplant on a rough wound surface, and strong scatter\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Acoustic emission\u003c/td>\u003ctd>Active damage while pressure rises\u003c/td>\u003ctd>Vessel must be pressurised under a controlled test plan\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Radiography\u003c/td>\u003ctd>Liner shape, thickness change, some cracks\u003c/td>\u003ctd>Orientation of cracks, and radiation controls\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>NASA also found single broken fibres very hard to image and could not tie the size of an indication to a set loss of strength. So use these tools to answer \"is there damage and how far does it extend\", and leave \"is it strong enough\" to the design authority. Loading and image reading for the first method are covered on the \u003ca href=\"/techniques/shearography-on-composite-pressure-vessels\">shearography page\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Looking inside: the liner",
      "html": "\u003cp>Get in with a borescope through the boss after the vessel is emptied, purged and proved safe. Look for pits at the lowest point, lines of fine cracks near the knuckle where the dome meets the cylinder, bright rubbed areas, buckles, and residue that suggests wet gas.\u003c/p>\u003cp>ASTM E2982 covers thin metallic liners. It includes acoustic emission, eddy current, laser profilometry, leak testing, penetrant and radiography. It leaves out ultrasound, and the reason is easy to see with walls generally under 2.3 mm. The guide is aimed at small flaws, about 1.3 mm long, and it sets no accept or reject limits.\u003c/p>\u003cul>\u003cli>\u003cstrong>Eddy current\u003c/strong> from inside finds surface-breaking cracks in aluminium and other conductive liners. Calibrate on a notch of the size that matters, in the same alloy.\u003c/li>\u003cli>\u003cstrong>Laser profilometry\u003c/strong> maps buckles, ovality and thinning.\u003c/li>\u003cli>\u003cstrong>Penetrant\u003c/strong> is mainly for the bare liner before winding, since cleaning residue out of a finished vessel is difficult.\u003c/li>\u003cli>\u003cstrong>Leak testing\u003c/strong> finds a through-crack but gives no warning before one.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Requalification: three rule sets that are often mixed up",
      "html": "\u003cp>The interval depends on where the vessel is used and what it was approved under. Three US examples show how far the answers can differ.\u003c/p>\u003ctable>\u003ccaption>Examples of US requirements. Always check the current text for your vessel.\u003c/caption>\u003cthead>\u003ctr>\u003cth>Situation\u003c/th>\u003cth>What the source says\u003c/th>\u003cth>Where to look\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Vehicle natural gas fuel container\u003c/td>\u003ctd>The label must call for visual inspection after an accident or fire, and at least every 36 months or 36,000 miles for vehicles up to 4,536 kg, or at least every 12 months for heavier ones. It must also carry a \"do not use after\" date.\u003c/td>\u003ctd>49 CFR 571.304\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Transport cylinder under a special permit\u003c/td>\u003ctd>The permit itself sets test type, interval, damage limits and life. One older permit used a five-year visual and proof test with a 15-year life.\u003c/td>\u003ctd>The permit number on the label\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Transport cylinder under a published specification\u003c/td>\u003ctd>Requalification must be done by an approved facility using the method listed for that specification.\u003c/td>\u003ctd>49 CFR 180.205\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A vessel at a fixed site may fall under none of these and be ruled by the pressure equipment law of the state or country. Ask the authority in writing. A guessed interval is worse than none, because it looks official.\u003c/p>\u003ch3>Example: checking the dates\u003c/h3>\u003cp>A cylinder was made in June 2012 with a 15-year life and a five-year test. Tests were due by June 2017 and June 2022. Life ends in June 2027. If it is now December 2026, about six months remain, and a new five-year test would not extend the life date. Order the replacement instead. The dates are illustrative.\u003c/p>"
    },
    {
      "heading": "What to do with each finding",
      "html": "\u003col>\u003cli>\u003cstrong>Unknown impact, fire exposure or missing label:\u003c/strong> depressurise by the site procedure, tag it out, and hold it.\u003c/li>\u003cli>\u003cstrong>Damage inside the governing limits:\u003c/strong> record it with a photograph and scale. Seal exposed fibre only if the manufacturer allows a surface repair and names the resin.\u003c/li>\u003cli>\u003cstrong>Damage beyond the limits:\u003c/strong> condemn it as the rules require, make it unable to hold pressure, and keep the serial number on file.\u003c/li>\u003cli>\u003cstrong>Damage that has changed since last time:\u003c/strong> treat it as active, whatever its size, and refer it.\u003c/li>\u003c/ol>\u003cp>Structural repair of wound fibre is not a field job. A patch of new cloth does not replace a severed continuous strand. Whether a damaged vessel can be used at reduced pressure is a design question for the manufacturer or the owner’s engineer.\u003c/p>"
    },
    {
      "heading": "Pressure is the hazard, even during the inspection",
      "html": "\u003cp>Compressed gas stores a great deal more energy than water at the same pressure, so gas tests need distance, barriers and a written plan. Never tap, scrape or grind a pressurised wrap. Keep people away during the first refill after any inspection that moved or reworked the vessel. Oxygen vessels need oxygen-clean tools and no oil-based couplant or penetrant. Before looking inside, prove by test that the space is free of toxic and flammable gas.\u003c/p>"
    },
    {
      "heading": "The record that makes the next inspection easier",
      "html": "\u003cp>Keep one file per serial number for the life of the vessel. It should hold the label photograph, fill and cycle counts where they are known, every damage entry by grid cell and clock position, images with the load used, liner findings, test pressures, and who accepted the result against which document. A \u003ca href=\"/blog/managing-composite-inspection-data-in-erp\">note on managing composite inspection data\u003c/a> covers how to keep those fields searchable across a fleet.\u003c/p>\u003cp>Finish with a plain statement of what was not examined: the area under a fixed strap, the boss threads, or the liner behind a baffle. Say as well that no method used measures stress rupture life.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can a COPV with a visible scratch stay in service?",
      "a": "It depends on depth, length, direction and the limits for that design. Measure the scratch, compare it with the manufacturer’s manual or permit, and hold the vessel if fibre is cut and no limit is available."
    },
    {
      "q": "Does passing a hydrostatic test prove the wrap is undamaged?",
      "a": "No. It shows the vessel held that pressure on that day. Impact damage can survive one test and still shorten life, so a pressure test does not replace examination of the surface."
    },
    {
      "q": "Why is ultrasound left out of the ASTM liner guide?",
      "a": "The guide deals with liners that are generally thinner than 2.3 mm and with very small cracks. Eddy current, penetrant and profile measurement suit that geometry better."
    },
    {
      "q": "Can the service life on the label be extended?",
      "a": "Only by the route the regulator or permit allows. Some US permits have allowed life extension with acoustic emission testing and strict conditions. An inspection company cannot extend a life on its own authority."
    },
    {
      "q": "What should happen after a vehicle accident?",
      "a": "Have the fuel container inspected before it is used again. US rules require the label to say so for natural gas containers. Tell the inspector about fire, impact direction and any change in tank position."
    },
    {
      "q": "Are Type 4 vessels easier to inspect because they do not rust?",
      "a": "They avoid metal fatigue and corrosion in the liner, but the plastic can buckle, separate from the wrap or leak around the metal bosses. The overwrap needs exactly the same care."
    }
  ],
  "related": [
    "/techniques/shearography-on-composite-pressure-vessels",
    "/methods",
    "/industries-and-applications",
    "/blog/managing-composite-inspection-data-in-erp"
  ],
  "references": [
    {
      "label": "ASTM E2981: examination of composite overwraps in filament-wound pressure vessels",
      "url": "https://store.astm.org/e2981-21.html"
    },
    {
      "label": "ASTM E2982: examination of thin-walled metallic liners in filament-wound pressure vessels",
      "url": "https://store.astm.org/e2982-21.html"
    },
    {
      "label": "NASA: nondestructive methods supporting COPV assessments (AIAA-2007-2324)",
      "url": "https://ntrs.nasa.gov/api/citations/20070010588/downloads/20070010588.pdf"
    },
    {
      "label": "49 CFR 571.304: compressed natural gas fuel container integrity",
      "url": "https://www.law.cornell.edu/cfr/text/49/571.304"
    },
    {
      "label": "49 CFR 180.205: requalification of specification cylinders",
      "url": "https://www.law.cornell.edu/cfr/text/49/180.205"
    },
    {
      "label": "PHMSA special permit SP 13957 (expired; example of permit-specific limits)",
      "url": "https://www.phmsa.dot.gov/hazmat/documents/offer/SP13957.pdf/offerserver/SP13957"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://composite-testing-hub.vercel.app/techniques/composite-overwrapped-pressure-vessel-copv-inspection" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://composite-testing-hub.vercel.app/techniques/composite-overwrapped-pressure-vessel-copv-inspection", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
