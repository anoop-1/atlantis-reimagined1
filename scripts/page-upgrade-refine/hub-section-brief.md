# Writer brief — state hub sections (2026-11-30, CLAUDE.md §91)

You are adding ONE researched section to an existing US inspection hub page (/inspection-services-<state or city>).
The section answers the place-named searches that already reach the hub but rank between position 9 and 45.

## Output
`src/data/geo-depth-2026-10/inspection-services-<x>.json`:
```json
{ "path": "/inspection-services-indiana", "h2": "…", "html": "<h2>…</h2><p>…</p>…", "queries": ["…"] }
```
- 650-1,050 words, exactly one <h2> (it starts the html and words the main search the way people type it, e.g.
  "Magnetic particle inspection in Indiana: …"), then <h3> subsections. Allowed tags: p h2 h3 ul ol li strong em a
  table tr th td. No section/img/script tags.
- Answer the main search in the first 60 words, then: what the work is in that state (industries, assets, the state
  boiler/pressure vessel program and other rules that drive the inspection), how buyers compare providers (on-site
  crews vs parts labs vs specialists — name national firms only as categories or from sources you read), what to send
  for a quote, and where Atlantis fits.
- 3+ links to Atlantis product/service pages, all built: the city UT/MT/PT pages in that state
  (/magnetic-particle-testing-<city>, /ultrasonic-testing-<city>, /penetrant-testing-<city>), job and industry pages
  (/magnetic-particle-weld-inspection, /magnetic-particle-inspection-castings-forgings, /ultrasonic-pipe-thickness-testing,
  /weld-inspection, …), the API state pages, and training where it fits (/mt-level-2-training …).
- Check: `node scripts/geo-depth-2026-10.mjs --check <path> --dist /home/claude/wt/api-build/dist` must print ✓.
- Do not repeat sentences that are already on the hub page (`/home/claude/wt/api-build/dist/<path>/index.html` — read it).

## Facts you must respect
Same as `scripts/page-upgrade-refine/page-brief.md` ("What Atlantis is and does"). In particular:
- **Inspection is on site only — customers cannot send parts in and Atlantis has no lab.** Many state-named magnetic
  particle searches come from people with parts to send to a shop: say plainly that Atlantis inspects at the
  customer's plant, yard or site and that parts-shop MPI is a different service.
- **Atlantis does not supply CWIs**; CWI is an exam-prep course (/aws-cwi-training). Weld inspection = NDT technicians.
- No US radiography by Atlantis; no prices; no clients; no superlatives; only info@atlantisndt.com; no office outside
  Houston and Hyderabad (technicians are mobilized to the site).
- Fetch only URLs a WebSearch returned.
