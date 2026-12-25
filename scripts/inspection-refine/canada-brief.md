# Writer brief: Canadian UT / thickness / MT / PT city pages (CLAUDE.md §109)

Owner, 2026-12-24: Atlantis technicians perform on-site UT, thickness gauging, MT and PT inspection in Canada.
One page per city covers all four (plus corrosion mapping), written for a maintenance planner, QA lead or
integrity engineer in that city. Work ONLY in `/home/claude/atlantis-reimagined1`.

Record: `src/data/page-upgrades-2026-12/{key}.json` where key = path without the leading slash.
- New city: path `/ndt-inspection-{slug}`, `"create": true`.
- Upgrade of an existing page: path `/ultrasonic-testing-{calgary|edmonton|toronto|vancouver}`, no "create"
  (UT and thickness lead; MT and PT covered with links to that city's /magnetic-particle-testing-{city} and
  /penetrant-testing-{city} pages).

```json
{ "path": "…", "kind": "asset-city", "topic": "ca-inspection-city", "create": true,
  "service": { "area": "Fort McMurray", "province": "AB" }, "industries": ["oil sands upgrading", "…"],
  "title": "30-60", "description": "140-158", "h1": "20-110 (names the city and province)",
  "html": "…", "faq": [{ "q": "…?", "a": "25+ words" }], "queries": ["4+"], "sources": ["4+ URLs from WebSearch"] }
```
Do NOT set "reviewed".

## Content (2,050-3,400 words html+faq, 6+ h2, 6+ FAQ)
- First 80 words: who in this city needs UT/thickness/MT/PT, that technicians travel to the site, how to get a quote.
- Local substance from sources: the upgraders, refineries, petrochemical plants, mills, mines, smelters,
  pipelines, terminals, shipyards, utilities and fabricators in and around the city (local context only — never
  claim Atlantis worked at a named site); typical assets; climate (cold-weather couplant, PT temperature limits,
  winter access, freeze-up); the province's pressure equipment regulator under CSA B51 (ABSA in Alberta, TSSA in
  Ontario, Technical Safety BC, RBQ in Quebec, TSASK in Saskatchewan, Manitoba's Inspection and Technical Services,
  New Brunswick and Nova Scotia boiler and pressure vessel programs) and other codes that apply (CSA Z662 pipelines,
  API 510/570/653, ASME Section V and VIII, CSA W59 structural welding where relevant).
- Personnel paragraph (required): Atlantis technicians are certified by their employer under the Atlantis written
  practice to ASNT SNT-TC-1A, procedures approved by an ASNT NDT Level III in UT, RT, MT, PT and VT. Many Canadian
  owners, codes and provinces call for personnel certified to CAN/CGSB-48.9712 (NRCan NDTCB or CWB Group): say
  plainly that the customer should name the certification its specification requires when asking for a quote, so
  it is confirmed before mobilization. Never claim CGSB certification, NRCan/CWB or provincial approval.
- Say plainly: "Atlantis has no office in {City}"; technicians travel to your site; inspection is on site only.
- Method sections: UT (thickness gauging to ASTM E797 practice, CMLs and thickness monitoring, corrosion mapping
  by encoded UT, shear-wave weld UT), MT (ferromagnetic, yoke technique, wet/dry, ASTM E709/E1444), PT (surface-
  breaking, ASTM E165/E1417, temperature limits from the procedure), what each misses, report contents, what to send.
- Remaining life, corrosion rates, intervals: the owner's inspector or engineer decides (provincial owner-user
  programs). No radiography by Atlantis (CNSC-licensed exposure devices are the licensee's business; never offered).
- Links (built pages only — check `ls dist/<path>/index.html`): /ultrasonic-testing, /corrosion-mapping,
  /magnetic-particle-testing, /penetrant-testing, the province hub where it exists (/inspection-services-alberta,
  /inspection-services-ontario, /inspection-services-manitoba, else /inspection-services), 2+ UT/MT/PT city or
  industry pages (e.g. /ultrasonic-testing-calgary, /magnetic-particle-testing-edmonton, /ultrasonic-testing-refining,
  /magnetic-particle-inspection-structural-steel), training (/ndt-training-canada or a Canadian city training page),
  and one quote link `/contact?service=inspection&subject=Inspection%20quote%20-%20{City}%2C%20{PR}`.
  Do not link the other new /ndt-inspection-* pages (a Canada block is added automatically).
- External links only to the allow list (gc.ca, canada.ca, absa.ca, tssa.org, technicalsafetybc.ca, gouv.qc.ca,
  tsask.ca, csagroup.org, gnb.ca, novascotia.ca, gov.mb.ca, gov.sk.ca, alberta.ca, ontario.ca, gov.bc.ca,
  cwbgroup.org, aer.ca, cer-rec.gc.ca, asme.org, astm.org, asnt.org, api.org).

## Hard rules
No prices; no office/lab/crew/base claims; no time promise except "we reply within one business day"; no client
claims; no superlatives; no guarantees; no inspector-of-record, FFS, ILI, accreditation or certification claims;
advanced methods (TOFD, guided wave, MFL, eddy current) only as "scoped and quoted separately" — never denied outright, never part of this scope — except encoded/phased-array corrosion mapping; no NAS 410; no Navy/military work
(Halifax: naval shipbuilding is context only, say Atlantis does no naval or defence work); nothing about Russia,
Venezuela or Iran; no incident stories; no CITGO; Canadian spelling is fine but keep it consistent. Do not copy
sentences from other pages (10-word sentence check). WebSearch only; never WebFetch.

Self-check until clean: `node scripts/page-upgrades-2026-12.mjs --check {path} --dist dist`
