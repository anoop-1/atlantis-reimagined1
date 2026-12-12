# Brief: NDT training guides at /training-guides/{slug} (daily since 2026-12-12, CLAUDE.md §96)

Owner, 2026-12-12: "lets add atleast 10 new pages per day, with 2000+ words of high quality content, innovative
content, unique technical content related to training, you can include practical simulators, training in VR, how
practical exams should be conducted as per SNT_TC_1A, NAS410 etc., internal training program establishments, written
practice (hyperlinks to consulting pages), we need to keep CTR & Rank in mind, analyse competitor pages for competitor
keyword analysis, and potential search keywords that our potential customers use".

Today's topics come from `node scripts/training-refine/next.mjs --guides N`. Each topic gives a slug, cluster, working
title, target queries, the angle, and `owners`: existing pages that already own nearby search terms. **Link the owners;
never compete for their head terms** (a guide that targets the same query as an owner splits the ranking and both
lose). Read each owner page's title and H1 in `dist/` before writing.

Model record (structure, depth, honesty): `src/data/page-upgrades-2026-12/training-guides__snt-tc-1a-practical-examination.json`.
Do not copy its sentences; the checker rejects any 10-word sentence shared with another record.

## The record (one JSON file per guide)
`src/data/page-upgrades-2026-12/training-guides__{slug}.json`, indent 1:
```json
{
 "path": "/training-guides/{slug}",
 "kind": "guide", "topic": "training-guide", "cluster": "<cluster from the queue>", "create": true,
 "title": "30-60 chars, leads with the main query, no brand needed",
 "description": "140-158 chars: what the page answers and for whom, in plain words",
 "h1": "20-110 chars, the full query-shaped heading",
 "breadcrumb": [["Training", "/training"], ["NDT training guides", "/training-guides"]],
 "html": "<p><strong>Short answer:</strong> 50-80 words that answer the main query directly</p><h2>…</h2>…",
 "faq": [{"q": "…?", "a": "25+ words"}],
 "queries": ["3-6 searches this page answers"],
 "sources": ["3+ URLs you actually read"]
}
```
No "reviewed" field: an independent reviewer adds it. The build adds the H1, the FAQ heading, a training CTA and a
"More NDT training guides" block, so do not write those.

## Content standard (CTR and rank)
- **2,050–4,200 words** of html + FAQ, 6+ `<h2>`, 6+ FAQ (questions end in "?", answers 25+ words, phrased the way
  people search). Aim 2,300–3,000.
- Open with the short answer, then go deeper than any competitor page: the actual sequence of steps, decision tables,
  what auditors check, where people go wrong, worked examples. At least one `<table>` and one numbered list.
- **Technical substance is the point.** Name the governing documents (SNT-TC-1A, CP-189, CP-105, ASME Section V
  Article 1, AWS D1.1, ASTM method standards, ISO 9712 / EN 4179 only as comparison) — the checker wants 3+ distinct
  ones. Describe what a document requires only when you have read it or a reliable summary of that edition; otherwise
  write "the written practice sets …". **No pass marks, hour counts, checkpoint counts or intervals unless a source you
  read states them for a named edition** (hours come only from `src/data/snt-tc-1a-hours.json` / the hours planner).
- Title: put the query people type first ("SNT-TC-1A Practical Exam: …", "NDT Simulator Hours: …"). No year unless
  the page is about an edition. No "Complete", "Ultimate", "Best".
- Competitor check (WebSearch, part of your research budget): look at the 3–5 pages that rank for the main query
  (ASNT, TWI, schools, exam-prep sites, NDT blogs) and cover what they miss: the procedure, the records, the
  employer's view and the honest limits. Never copy their wording; never name them disparagingly.

## Links (relative hrefs, only pages that exist in dist/)
- 3+ training pages: `/training`, `/ndt-level-1-training`, `/ndt-level-2-training`, `/asnt-level-iii-training`, the
  method training pages (`/ultrasonic-testing-training`, `/magnetic-particle-testing-training`,
  `/penetrant-testing-training`, `/visual-testing-training`, `/ut-level-2-training` …), `/ndt-training-online`,
  `/practical-ndt`, `/ndt-practice-tests`, `/snt-tc-1a-eligibility`.
- 1+ consulting page, always when the written practice comes up: `/ndt-written-practice-development` (required
  whenever the page says "written practice"), `/consulting/ndt-consulting-level-iii`,
  `/consulting/snt-tc-1a-training-program-setup`, `/consulting/ndt-examination-question-bank-development`,
  `/consulting/ndt-experience-logs`, `/consulting/ndt-training-records-and-certificates`,
  `/consulting/ndt-vision-examination-records`.
- The topic's `owners`, plus 1–2 other `/training-guides/…` pages that already exist (`ls src/data/page-upgrades-2026-12/training-guides__*`).
- 6+ internal link targets in total. External links only to .gov, asnt.org, aws.org, asme.org, astm.org, api.org,
  iso.org (others go in "sources", not in the HTML).

## What you may say about Atlantis (and nothing more)
- Theory is self-paced online on the Atlantis portal with ASNT NDT Level III question-and-answer support; access opens
  on enrolment; courses run year-round (no dates, cohorts, intakes, live classes, "instructor-led").
- Practicals: in the Practical NDT simulator (browser, PC or VR headset; it follows a twelve-step SOP, credits recorded
  evidence, and interpretation is reviewed by the instructor, not scored by software) and in person at the employer's
  facility under a written practice built on SNT-TC-1A. Simulator time is **training, never experience**.
- Under SNT-TC-1A the employer certifies; Atlantis certifies nobody. ASNT central certification is the other route.
- The founder, if mentioned at all: ASNT NDT Level III in UT, RT, MT, PT and VT, 11+ years in the field. Never ET,
  PAUT, TOFD, CWI, API or NAS 410 credentials.
- Atlantis offers API 510/570/580/653 exam prep and a six-day AWS CWI exam-prep course (AWS/API administer and certify).
  It offers no ISO 9712, PCN, CSWIP or CGSB training, and no US radiography services.
- Consulting: written practice development, outside-agency Level III, training-program setup, exam question banks —
  remote, with a site visit only where needed. "We reply within one business day" is the only time promise.

## NAS 410 (aerospace cluster only)
Only the slugs listed in `NAS410_TRAINING_GUIDE_PAGES` (`src/data/nas-410-clarification-2026-11.mjs`) may name NAS 410.
**Explanation only**: say plainly that Atlantis provides no NAS 410 training, certification, examinations or
Responsible Level 3 and that the founder is not NAS 410 Level 3; the employer's Responsible Level 3 decides what outside
training counts. No NAS 410 hours, pass marks or intervals; no "NANDTB"; never say a named company uses NAS 410 unless
a public source states it. Link `/blog/nas-410-vs-snt-tc-1a` and `/aerospace-ndt-training`. Every other guide names no
NAS 410 at all (say "aerospace employer schemes" if needed).

## Never write
Prices or money figures; course dates; "first/only/best/#1/leading", guarantees, pass rates, job placement; any Atlantis
office, classroom, lab or centre; partnership or approval by ASNT, AWS, API or a college; client names; RBI/FFS
services; email addresses other than info@atlantisndt.com; Russia, Venezuela, Iran. American English.

## Check
`node scripts/page-upgrades-2026-12.mjs --check /training-guides/{slug} --dist dist` until ✓. Report: slug, word count,
facts you are not fully sure of.
