# Writer brief: NDT inspection technique guides (/inspection-guides/{slug}, CLAUDE.md §109)

Owner, 2026-12-24: grow inspection traffic across North America for UT, thickness, MT and PT by showing deep
technical expertise. These guides do that by being the most useful, accurate explanation of how the work is
really done in the field. Expertise is shown by substance, never claimed ("best", "leading", "finest" are banned).

Work ONLY in `/home/claude/atlantis-reimagined1`. One JSON record per guide:
`src/data/page-upgrades-2026-12/inspection-guides__{slug}.json`

```json
{ "path": "/inspection-guides/{slug}", "kind": "guide", "topic": "inspection-guide", "create": true,
  "cluster": "thickness|ut|mt|pt|planning",
  "title": "30-60 chars, query first", "description": "140-158 chars", "h1": "20-110 chars",
  "html": "<p>…</p><h2>…</h2>…", "faq": [{ "q": "…?", "a": "25+ words" }],
  "queries": ["3+ search phrases people type"], "sources": ["3+ URLs you found by WebSearch"] }
```
Do NOT set "reviewed" (an independent reviewer does that).

## Content
- 2,050-4,200 words (html + faq), 6+ `<h2>`, 6+ FAQ, tables where they help (a comparison or settings table).
- First 60 words answer the query directly. Then: how the technique works, the settings and checks a Level II
  actually uses, the code/standard requirements (ASTM E797, E164, E709, E1444, E165, E1417, A388, A435, A578,
  ASME Section V Articles 4/5/6/7/23, API 510/570/653/574, AWS D1.1), where it fails or misleads, what a good
  report records, and a worked example or field checklist.
- Numbers (temperatures, dwell times, lift weights, accuracy, frequencies, clause numbers, editions) ONLY if a
  primary or reputable source you found states them; otherwise describe the method without the number and say
  the procedure / code edition sets it. Label edition-dependent values.
- Corrosion rates, remaining life, retirement thickness and intervals belong to the owner's authorized inspector
  or engineer. Say so whenever they come up.
- Atlantis role, one or two short paragraphs near the end: technicians perform UT, thickness gauging, corrosion
  mapping, MT, PT and VT on site across the United States and Canada, procedures approved by an ASNT NDT Level III
  in UT, RT, MT, PT and VT, technicians certified by the employer to ASNT SNT-TC-1A. Never name a person.
- Links (internal, built pages only — check `ls dist/<path>/index.html`): 4+ Atlantis inspection pages
  (/ultrasonic-testing, /corrosion-mapping, /ultrasonic-pipe-thickness-testing, /magnetic-particle-testing,
  /penetrant-testing, /visual-testing, /weld-inspection, /ultrasonic-weld-inspection,
  /magnetic-particle-weld-inspection, /penetrant-testing-welds, /pressure-vessel-inspection-services,
  /storage-tank-inspection-services, /report-validation), the matching standards page or blog guide, a training
  page (/ut-level-2-training etc.), and one quote link `/contact?service=inspection&subject=…`. Do not link the
  other new guides (a related-guides block is added automatically).
- External links only to .gov, asme.org, aws.org, asnt.org, api.org, astm.org, nationalboard.org.

## Hard rules
No prices; no office/lab/crew base claims; no time promise except "we reply within one business day"; no client
names or "trusted by"; no superlatives or guarantees; Atlantis performs NO radiography anywhere (RT may be named as
a method others use; Atlantis only reviews radiographs and trains); Atlantis is never inspector of record, does no
FFS or remaining-life work, runs no ILI, certifies nobody, holds no ISO 17020/17025 accreditation; advanced methods
(PAUT, TOFD, AUT, EMAT, PEC, guided wave) may be explained as techniques, but Atlantis offers only encoded /
phased-array corrosion mapping among them — never present TOFD, TFM, guided wave, PEC, MFL or eddy current as part of these
conventional scopes; where they come up, say they are scoped and quoted separately (Atlantis sells MFL tank floor
scanning, eddy current and TOFD as separate scopes, so never deny them outright); no crawlers/drones; no NAS 410; no North Carolina; nothing about Russia, Venezuela or Iran; no incident stories;
plain English, US spelling, no filler. Do not copy sentences from other site pages (10-word sentence check).
WebSearch only; never WebFetch.

Self-check until clean (drafts are checked):
`node scripts/page-upgrades-2026-12.mjs --check /inspection-guides/{slug} --dist dist`
