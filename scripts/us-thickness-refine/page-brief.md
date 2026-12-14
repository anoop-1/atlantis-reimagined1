# Writer brief: ultrasonic thickness testing and corrosion mapping city pages (US)

You write one JSON record per city for atlantisndt.com. Work ONLY in `/home/claude/atlantis-reimagined1`.
Your cities are given in your task; each has a row in `scripts/us-thickness-refine/plan.json`
(slug, city, st, industries, cityPages, hub, training).

Owner request (2026-12-14): new US city pages on ultrasonic thickness gauging, thickness monitoring, corrosion
mapping and corrosion scanning, 2,000+ words each, written for the industries that give each city its opportunity
(maritime, oil and gas, petrochemical, power, terminals, pulp and paper, mining, steel).

## What the page is

One page per city: `/ultrasonic-thickness-testing-{slug}`. It is the page a plant inspector, terminal manager,
maintenance planner, marine superintendent or shop owner in that city finds when they search for someone to
measure wall thickness or map corrosion. It must be useful to that reader even if they never call.

The city's existing `/ultrasonic-testing-{slug}` page (when `cityPages` is not empty) covers UT in general,
including shear-wave weld testing. Your page must NOT repeat it. Stay on thickness: gauging, repeat monitoring,
corrosion mapping and scanning, and what is done with the readings. Read that city's existing record first
(`src/data/us-conventional-ndt-2026-11/{slug}.json`) for local facts, and do not reuse its sentences
(the validator rejects any 10-word run shared with another record).

## File

`src/data/page-upgrades-2026-12/ultrasonic-thickness-testing-{slug}.json`

```json
{
  "path": "/ultrasonic-thickness-testing-{slug}",
  "kind": "asset-city",
  "topic": "ut-thickness-city",
  "create": true,
  "title": "30-60 characters, e.g. Ultrasonic Thickness Testing in Baytown, TX | Corrosion Mapping",
  "description": "140-158 characters; names thickness gauging, corrosion mapping, the city, on site",
  "h1": "Ultrasonic Thickness Testing and Corrosion Mapping in {City}, {ST}",
  "service": { "area": "{City}", "state": "{ST}" },
  "industries": ["refining", "bulk liquid terminals"],
  "html": "<p>…</p><h2>…</h2>…",
  "faq": [{ "q": "…?", "a": "…" }],
  "sources": ["https://…"],
  "queries": ["ultrasonic thickness testing baytown", "corrosion mapping baytown tx", "…"]
}
```

Do NOT add `"reviewed"`. The independent reviewer adds it.
Vary the title and H1 wording between your cities a little (thickness testing / thickness gauging / UT thickness
measurement), always with the city and state.

## Check your work

```
cd /home/claude/atlantis-reimagined1
node scripts/page-upgrades-2026-12.mjs --check /ultrasonic-thickness-testing-{slug} --dist /home/claude/wt/cities-build/dist
```

Fix every problem it prints, for every one of your cities, before you report. It checks: 2,050-3,400 words
(html + faq), 6+ `<h2>`, 6+ FAQ (answers 25+ words, only `<a>`, `<strong>`, `<em>` inside), 3+ codes cited,
6+ internal links that exist in the reference build (`/home/claude/wt/cities-build/dist`; use that folder wherever this brief says `dist`, because `dist` in the repo may be mid-rebuild), required phrases, banned claims, and no sentence shared with any other
record. Aim for 2,300-2,900 words.

## Required content (the validator checks the phrases in bold)

Use these terms naturally, each at least once: **ultrasonic thickness testing** (or measurement),
**thickness gauging**, **thickness monitoring** (condition monitoring locations, CMLs), **corrosion mapping**,
**corrosion scanning** or **C-scan**, **wall thickness** or remaining wall, **ASTM E797**, the city name.
Other search names to work in where they fit: UT thickness survey, UTT, thickness measurement locations (TMLs),
corrosion survey, B-scan, pipe wall thickness testing, tank shell thickness, hull thickness gauging,
erosion-corrosion, corrosion under insulation, pitting.

Sections (your own headings and order; 7-10 `<h2>`):

1. Opening: who in this city needs thickness data and why (name the local asset types and the real industrial
   setting: units, terminals, docks, mills, plants, vessels). Two short paragraphs. Say early that technicians
   travel to the site and write this exact clause once: **"Atlantis has no office in {City}"** (the validator
   needs "has no office in"; the wording "Atlantis office in" without "has no" trips the presence check).
2. What gets measured here: the assets and the damage that thins them in THIS city's industries (for example
   sulfidation and naphthenic acid in crude units, CUI on insulated lines in humid coastal air, erosion at
   elbows downstream of control valves, tank floor and lower shell courses, wastage on dock piles and hull
   plating, flow-accelerated corrosion in feedwater piping, digester and recovery boiler walls in pulp mills).
   Use API RP 571 names for damage mechanisms where you know them.
3. Thickness gauging: how a reading is taken properly. Pulse-echo contact method to ASTM E797 (also adopted in
   ASME Section V as SE-797, Article 23); dual-element versus single-element probes; calibration on a step block
   of the same material; zero and velocity; couplant; echo-to-echo measurement through coatings; hot surfaces
   need high-temperature probes, couplant and a correction; doubling and back-wall problems on pitted or thin
   wall; scanning around a reading instead of trusting one point. Do NOT state accuracy figures, temperature
   limits, velocities or calibration intervals as numbers unless a source you read for the current edition gives
   them; describe the method instead.
4. Thickness monitoring: CMLs / TMLs under API 510 (vessels), API 570 (piping; RP 574 for practice) and API 653
   (tanks); same point, same procedure, same probe each time; why repeatability matters more than a single
   precise number; what makes a reading wrong (paint, temperature, wrong velocity, rough back wall).
   **Corrosion rates, remaining life, retirement thickness and inspection intervals are calculated and decided
   by the owner's authorized inspector or engineer, not by Atlantis.** Say this plainly once. Atlantis delivers
   the readings, the locations and the records.
5. Corrosion mapping and corrosion scanning: when a grid or an encoded scan is the right tool instead of spot
   readings (localised loss, CUI follow-up, tank shell and floor plate prove-up, deadlegs, injection points, hull
   plating); manual grids versus encoded scanning that produces a C-scan (plan view) and B-scan (cross-section);
   what the map shows and what it cannot (it does not size cracks; it needs a clean, accessible surface).
   Encoded and phased-array corrosion mapping may be named as part of this service. Do not name or offer any
   other advanced method (TOFD, guided wave, MFL, eddy current, pulsed eddy current, acoustic emission, IRIS,
   drones, crawlers, robots) unless the sentence says Atlantis does not offer it here or it is quoted separately.
6. Local rules and codes that drive the work in this state and city: OSHA PSM mechanical integrity
   (29 CFR 1910.119) for covered process units; the state boiler and pressure vessel program (name the agency
   only if you verify it); API 653 and, for shop-built tanks, STI SP001 with the EPA SPCC rule (40 CFR Part 112);
   PHMSA breakout tanks (49 CFR 195.432) where pipeline terminals exist; for marine work the vessel's own class
   and flag rules. Only cite what applies to this city's industries, and only what you verified.
7. Maritime (only where the plan row lists ship, port, shipyard, marine or harbor): hull, deck, tank and dock
   steel gauging for owners' own maintenance and purchase decisions. If you mention class surveys, use this
   exact clause once, inside a longer sentence of your own (the bare sentence already exists on another page and
   the shared-sentence check rejects it): "Atlantis is in the process of obtaining UR Z17 approval from DNV,
   Lloyd's Register and ABS, so until then …" and say the readings are for the owner's own decisions, not for
   credit to a class survey. No Navy or
   military personnel qualifications, no work described on Navy vessels.
8. What you receive: the report (drawing or isometric markup with reading locations, instrument and probe
   serial numbers, calibration record, procedure and code, technician name and certification level, readings
   table, C-scan images where mapped, areas that could not be read and why).
9. What to send for a quote, and how a job runs (scope call, procedure, access and permits arranged by the
   site, readings, report). One in-text link: `/contact?service=inspection&subject=UT%20thickness%20-%20{City}`.
10. People: technicians are certified under the Atlantis written practice, which follows ASNT SNT-TC-1A; the
    work is overseen by an ASNT NDT Level III (in UT, RT, MT, PT and VT - write it exactly as
    "ASNT NDT Level III in UT, RT, MT, PT and VT" if you list the methods; never name the person).
11. FAQ: 7-9 questions a local buyer asks (cost drivers without prices, on-stream gauging, coatings, how many
    points, gauging versus mapping, who calculates remaining life, lead information needed, insulated lines).

Use at least one plain `<table>` (for example asset → damage → gauging or mapping approach → governing document)
and at least one list. No inline styles, no classes, no images.

## Links (must exist in `dist`; the validator checks)

Required: `/corrosion-mapping`, `/ultrasonic-testing`, a `/contact?service=inspection…` link, the state or city
inspection hub (`hub` in the plan row; if null, look for `dist/inspection-services-{state}`; if there is none use
`/inspection-services`), and 2+ pages matching `/(ultrasonic|magnetic-particle|penetrant)-testing-{something}`:
use the city's own `cityPages` when present, otherwise the nearest live city's pages or the industry pages
(`ls dist | grep -E "^ultrasonic-testing-"`).
Good optional targets (check each exists): `/ultrasonic-pipe-thickness-testing`,
`/inspection/piping-circuit-inspection-cml`, `/consulting/api-653-tank-inspector-services`,
`/consulting/api-570-piping-inspector-services`, `/consulting/api-510-pressure-vessel-inspector-services`,
`/inspection/risk-based-inspection`, `/ut-level-1-training`, the city's `training` page,
`/tools/` calculators (list `dist/tools`), `/report-validation`.
External links: only to .gov sites and the standards bodies on the validator's allow list; at most three.

## Hard rules (the build fails on these)

- No prices, rates, discounts or "affordable". Quotes are "on request".
- On-site work only. No Atlantis office, shop, lab, yard, crew base or "local team" in the city. Offices are in
  Houston, Texas and Hyderabad, India only (for Houston-area cities still write that technicians travel to the
  site; do not claim a Houston lab). Never "near you" claims.
- No time promises (no "same day", "24/7", "within N hours"). The only promise allowed: "we reply within one
  business day".
- Do not mention radiography, RT or X-ray at all (Atlantis does not offer it anywhere). The one exception is
  the Level III credential phrase above.
- No client names as customers, no "trusted by", no named-plant work claims. You may name local plants,
  terminals, yards and operators as context for what exists in the city, with a source. Do not say what
  inspection programme any named company runs. Do not add CITGO anywhere. Do not name anything in Russia,
  Venezuela or Iran, or companies owned by their state firms. No incident or accident stories.
- Atlantis is never the authorized inspector or inspector of record, does not do fitness-for-service
  (API 579), does not calculate remaining life, does not run in-line inspection tools, does not certify anyone.
- No accreditation claims (no ISO 17020/17025, no Nadcap). No nuclear safety-related (10 CFR 50 Appendix B /
  NQA-1) claims; at DOE or nuclear sites write for the contractors and balance-of-plant work only.
- No North Carolina mentions.
- Facts: every local fact (a plant, its owner, a capacity, an agency, a rule) must come from a page you opened
  in this session, and its URL goes in `sources` (6+ URLs is normal). Use WebSearch only. Do NOT use WebFetch: it stalls on a permission prompt nobody will answer. Take facts
  from search results and cite the result URLs.
  If you cannot verify something, leave it out or generalise. Owners change: check current operator names.
- Code facts: name codes and what they govern; give clause numbers or numeric values only when you read them
  in a current primary source. Never invent an edition year.
- Plain English, short sentences, no marketing adjectives, no superlatives, no "guarantee". Write "does not"
  when denying; the validator recognises not / never / without / instead of / separately.
- Each page must be written for its city. Do not reuse paragraphs between your cities; explain the same
  technical point in different words and around that city's assets.

## Report back (short)

For each city: path, word count from the validator, validator result (must be clean), and any fact you could
not verify and left out. Do not paste page content.
