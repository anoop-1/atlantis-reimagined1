# Writer brief — new US Level III consulting city pages (2026-12-11, CLAUDE.md §95)

Owner, 2026-12-11: "build more inspection (UT, MT, PT) NDT pages across various US cities, along with training &
consulting." Every new page carries 2,000+ words of its own (owner preference, 2026-11-23).

You write ONE new page per city at `/consulting/ndt-consulting-<slug>` as a page-upgrade record with `"create": true`.
The record IS the page: there is no template behind it. Read two finished consulting records first, for structure and
depth only (never copy a sentence; the checker rejects any 10+ word sentence that appears in another record):
`src/data/page-upgrades-2026-12/consulting__ndt-consulting-chicago.json` and
`src/data/page-upgrades-2026-12/consulting__ndt-consulting-corpus-christi.json`.

## Output
`src/data/page-upgrades-2026-12/consulting__ndt-consulting-<slug>.json`

```json
{
  "path": "/consulting/ndt-consulting-<slug>",
  "kind": "service",
  "create": true,
  "service": { "name": "NDT Level III consulting in <City>, <ST>", "area": "<City>, <ST>" },
  "breadcrumb": [["Consulting", "/consulting"]],
  "title": "30-60 chars, starts with 'NDT Level III Consulting in <City>' or similar, city-scoped",
  "description": "140-158 chars",
  "h1": "20-110 chars, names the city and the local industries",
  "html": "<h2>…</h2><p>…</p> … (6+ h2; tags: p h2 h3 ul ol li strong em a table thead tbody tr th td caption br)",
  "faq": [{ "q": "…?", "a": "25+ words; only <a>, <strong>, <em>" }],
  "sources": ["4+ URLs you actually read"],
  "queries": ["ndt consulting <city>", "ndt level 3 consultant <city>", "…"],
  "reviewed": ""
}
```
Check as you go and before you finish (drafts are checked, not built):
`node scripts/page-upgrades-2026-12.mjs --check /consulting/ndt-consulting-<slug> --dist dist` must print ✓
(2,050–3,400 words for html + FAQ, 6+ FAQ, 3+ codes or regulators, 6+ internal links to built pages, the remote-work
sentence, a link to /consulting/ndt-consulting-level-iii).

## What the page is for
A QA manager, NDT supervisor, plant inspection lead or fabricator owner in that city needs an outside ASNT NDT Level III:
a written practice, procedures, technician examinations, a program or subcontractor audit, a client or code audit
coming up, procedure qualification, or a review of NDT reports. The page must answer "NDT consulting in <city>" and
"NDT Level III consultant <city>" better than anything else on the web, in the first 80 words: who in this city needs
an outside Level III, what Atlantis does, and how to get a quote.

## Facts about Atlantis you may state (and nothing more)
- ASNT NDT Level III consulting: written practices to ASNT SNT-TC-1A (and CP-189 where a customer asks), NDT procedures
  and techniques, Level I/II examinations administered under the employer's written practice (the EMPLOYER certifies;
  Atlantis never certifies anyone), program and subcontractor audits, audit and client-visit preparation, procedure
  qualification and demonstration, Level III documentation (vision, training and experience records), NDT report
  review, and training programme set-up. The Level III holds ASNT NDT Level III in UT, RT, MT, PT and VT only. Never
  name a person. Never claim Level III coverage of ET, PAUT, TOFD or any other method.
- The work is remote (documents, video calls); a site visit happens only where it is needed (for example to witness a
  demonstration or examination). State this plainly. There is no Atlantis office, lab or team in the city. Houston is
  the only US office; mention it only on a Houston-area page.
- Related remote services you may link: risk-based inspection studies (/inspection/risk-based-inspection; the owner's
  inspector of record approves intervals), independent NDT report validation (/report-validation and the city page
  under it if it exists in dist/). Fitness-for-service and remaining-life work are NOT offered.
- On-site UT, MT and PT inspection in the US is a separate Atlantis service (link the city's method pages if they exist).
  Atlantis does not perform radiography in the US.
- Training: SNT-TC-1A-based courses (link /ndt-training-<slug> if it exists in dist/), API 510/570/580/653 exam
  preparation (Atlantis is not API-approved; API administers and certifies) and a six-day AWS CWI exam-prep course
  (AWS administers and certifies). Mention only where it fits.
- The only time promise: "we reply within one business day". Only email: info@atlantisndt.com.

## Local substance (from sources you read)
The industries in and around the city that run NDT programs (refineries, chemical plants, power plants and utilities,
steel mills, foundries, shipyards, aerospace and defense suppliers, rail shops, pipeline operators, heavy fabricators),
the state boiler and pressure-vessel program and its agency name, OSHA PSM for covered process plants, the state
radiation control program (Agreement State or NRC) where radiography matters, and the codes local work runs to
(ASME Section V/VIII/I, B31.1/B31.3, API 510/570/653, AWS D1.1/D1.5, customer specifications). Name employers only if a
source shows they operate there today; never claim Atlantis has worked for anyone. Explain what an outside Level III
fixes for each kind of local employer, what audits typically find, how an engagement runs, what to send for a quote,
and when an outside Level III is not what they need.

## Links (relative hrefs; only pages that exist in dist/)
/consulting/ndt-consulting-level-iii (required), /consulting, /ndt-written-practice-development,
/consulting/ndt-technical-procedure-development, /consulting/ndt-audit-consulting, /consulting/subcontractor-approval-audits,
/consulting/ndt-procedure-qualification-demonstration, /consulting/ndt-level-iii-documentation,
/consulting/snt-tc-1a-training-program-setup, /inspection/risk-based-inspection, /report-validation, the state consulting
hub (/ndt-consulting-<state>) and inspection hub (/inspection-services-<state>) if they exist, the city's
/ultrasonic-testing-<slug>, /magnetic-particle-testing-<slug>, /penetrant-testing-<slug> and /ndt-training-<slug> if
they exist, and one quote link `/contact?service=consulting&subject=Level%20III%20consulting%20<City>`.
External links only to .gov, asme.org, aws.org, asnt.org, api.org, astm.org, nationalboard.org.

## Never
Prices or rates; "based in", "local office/team"; same-day/next-day; superlatives (best, leading, #1, premier);
guarantees; pass rates; client names, "trusted by"; accreditation claims (ISO 17020/17025, Nadcap); NAS 410; CWI supply;
"we certify"; inspector of record; FFS or remaining-life; Russia, Venezuela, Iran; incident or accident stories; do not
add CITGO. Plain English, US spelling, short sentences, no filler. Fetch only URLs that a WebSearch returned.
Edit only your record file. Do not commit.
