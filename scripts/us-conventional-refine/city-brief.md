# Writer brief — US UT / MT / PT city pages (Monday run, CLAUDE.md §76 and §93)

You write ONE city record that becomes three pages on atlantisndt.com:
`/ultrasonic-testing-<slug>`, `/magnetic-particle-testing-<slug>` and `/penetrant-testing-<slug>`.
Each page must be the best answer on the web for "<method> services in <city>": 2,050+ words of its own, written
for a plant manager, QA lead or maintenance planner in that city who needs on-site inspection.

## Output
`src/data/us-conventional-ndt-2026-11/<slug>.json`

```json
{
  "slug": "<slug>",
  "sources": ["https://… 4+ sources you actually read (local industry, state boiler/pressure-vessel program, port, utility)"],
  "pages": {
    "ut": { "title": "30-60 chars", "description": "140-158 chars", "h1": "names the city", "html": "…", "faq": [{ "q": "…?", "a": "25+ words" }] },
    "mt": { … },
    "pt": { … }
  },
  "reviewed": ""
}
```
Look at a finished record first, e.g. `src/data/us-conventional-ndt-2026-11/grand-rapids.json` and `toledo.json`
(structure and depth only: never copy a sentence; the checker rejects any 10+ word sentence that appears elsewhere).

Check as you go, and before you finish:
`node scripts/us-conventional-validate.mjs <slug>` must print `✓`.

## Rules the checker enforces (per page)
- html + faq: 2,050+ words; 7+ `<h2>`; 8+ FAQ; allowed tags only (p h2 h3 ul ol li strong em a table thead tbody tr th
  td caption br; no class/id/style/h1).
- Name the city 5+ times; cite at least one governing code (ASME Section V Articles 4/5/6/7, ASTM E164/E165/E709/E797/
  E1444/E1417, AWS D1.x, API 510/570/653/1104, B31.x).
- Say the delivery model: technicians are **mobilized / travel to your site**. Inspection is on site only; there is no
  Atlantis office, lab or crew in the city (Houston is the only US office: never mention it on other cities' pages).
- UT page covers thickness AND weld examination; MT page says ferromagnetic; PT page says surface-breaking.
- Never mention, even negated: PAUT, phased array, TOFD, guided wave, LRUT, AUT, MFL, eddy current, ACFM, acoustic
  emission, PEC, IRIS, digital/computed radiography, CT, drones, crawlers, thermography. (Advanced methods are not part
  of these pages.)
- Never: prices or rates, "based in", "local office/crew/team", same-day/next-day/within N hours, "CWI" or "certified
  welding inspector", any accreditation word (accredited, ISO 17020/17025, Nadcap), NAS 410, client names, "trusted by",
  superlatives (best, leading, #1, premier, world-class), guarantees, "we certify".
- Radiography: Atlantis does not perform RT in the US. Mention RT only as done by the owner's licensed radiography
  contractor (never "we arrange" it).
- External links only to .gov, asme.org, aws.org, asnt.org, api.org, astm.org, nationalboard.org. Internal links must be
  built pages (see `dist/`) or this city's other two method pages.

## What makes the page good (the reviewer checks this)
- First 80 words answer: who needs this method in <city>, what we do on site, how to get a quote.
- Local substance, all from sources you read: the plants, refineries, mills, shipyards, fabricators, utilities and ports
  that use the method; the state boiler and pressure-vessel program and any state or city rules that matter; climate
  (cold weather for PT dwell and couplant, heat, humidity); typical assets (tanks, piping, vessels, structural steel,
  castings, cranes and lifting gear). Never claim Atlantis has worked at a named site.
- Method substance: technique choices, surface preparation, calibration, coverage, acceptance criteria by code (cite
  clause numbers only when you read them in a primary source; otherwise describe), what the method misses, what the
  report contains, what to send for a quote, how the three methods compare for that city's work.
- Links, per page: the national method page (/ultrasonic-testing, /magnetic-particle-testing, /penetrant-testing),
  the other two method pages for the city, the state or city inspection hub if one exists (`hub` in the task),
  the city's NDT training page if one exists (`training` in the task), the method training pages
  (/ut-level-1-training, /ut-level-2-training, /mt-level-1-training, /mt-level-2-training, /pt-level-1-training,
  /pt-level-2-training), and one quote link `/contact?service=inspection&subject=<Method>%20inspection%20-%20<City>%2C%20<ST>`.
- Personnel: technicians certified by their employer under a written practice to ASNT SNT-TC-1A; Atlantis's Level III
  holds ASNT NDT Level III in UT, RT, MT, PT and VT. Never name a person.
- Plain English, US spelling, short sentences, no filler. Each of the three pages must read differently (different
  headings, different examples), not one page with the method swapped.
- Nothing about Russia, Venezuela or Iran; no incident or accident stories; do not add CITGO.
- Fetch only URLs that a WebSearch returned.
