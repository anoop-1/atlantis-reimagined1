# Writer brief — page upgrade records (2026-11-30, CLAUDE.md §91)

You are rewriting ONE existing atlantisndt.com page so that it carries 2,000+ words of its own, high-quality,
accurate content that answers what people actually search for on that page. The page already exists and already
gets search impressions; the goal is a better answer and a higher position, not a new page.

## Output
Write one JSON file: `src/data/page-upgrades-2026-12/<path with the leading / removed and every / replaced by __>.json`

```json
{
  "path": "/inspection/weld-inspection-services-tampa",
  "kind": "asset-city",                       // asset-city | guide | service
  "title": "30-60 characters, leads with the main search term",
  "description": "140-158 characters, says what the reader gets",
  "h1": "20-110 characters",
  "html": "<h2>…</h2><p>…</p> … (allowed tags: p h2 h3 ul ol li strong em a table thead tbody tr th td caption br — no classes, ids, styles or h1)",
  "faq": [{ "q": "Question ending with ?", "a": "Answer, 25+ words, may use <a> <strong> <em>" }],
  "sources": ["https://… (2+ primary sources you actually read)"],
  "queries": ["the search terms this page answers"],
  "reviewed": ""                              // leave empty — the reviewer fills it
}
```
Check it as you go and before you finish:
`node scripts/page-upgrades-2026-12.mjs --check <path> --dist /home/claude/wt/api-build/dist`
It must print `✓`. It checks length (2,050+ words in html + faq), 6+ h2, 6+ FAQ, 3+ codes/standards/regulators,
6+ internal links, links that exist, banned claims, and that no 10+ word sentence is shared with any other record or
with the US UT/MT/PT city and industry pages.

## Read first
- The page as it stands: `/home/claude/wt/api-build/dist/<path>/index.html` (keep anything accurate and specific;
  drop template filler). The queries it gets are in your task message.
- For asset-city pages, the UT/MT/PT city records for the same city: `src/data/us-conventional-ndt-2026-11/<city>.json`
  (local industry and regulators are already researched there — use the facts, never copy sentences).

## What Atlantis is and does (never contradict)
- Atlantis Engineering Consultants LLC (Atlantis NDT). Offices: Houston, Texas and Hyderabad, India. Nowhere else.
  On a city page other than Houston, say there is no Atlantis office there; technicians are **mobilized to your site**.
- **Inspection is on site only.** Customers do not send parts to Atlantis; there is no Atlantis lab. If a searcher needs
  a parts lab, say plainly that this is a different service and what to look for.
- US inspection methods: UT (thickness and weld shear wave), MT, PT, VT — conventional only on asset-city and service
  pages. PAUT, TOFD, MFL, eddy current, guided wave etc. may be mentioned only as "not covered here / quoted separately".
- **No radiography in the US.** RT is done by the owner's licensed radiography contractor, never by Atlantis. Atlantis
  can review radiographs as a Level III service (/report-validation).
- **No CWI supply.** Atlantis does not supply Certified Welding Inspectors; it runs a six-day AWS CWI exam-prep course
  (/aws-cwi-training). Weld inspection by Atlantis = NDT technicians (VT, MT, PT, UT) to the code the contract names.
- API 510 / 570 / 653: Atlantis performs the NDE and reviews the data; **the owner's API-certified inspector or
  Authorized Inspector is the inspector of record** and sets intervals. Atlantis is never inspector of record.
- Fitness-for-service (API 579) and remaining-life decisions belong to the owner's engineer — Atlantis does not do FFS.
  Risk-based inspection is offered as a remote study (/inspection/risk-based-inspection).
- Personnel: technicians qualified and certified by their employer under a written practice to ASNT SNT-TC-1A; Atlantis's
  Level III is ASNT NDT Level III in UT, RT, MT, PT and VT (never ET, PAUT or TOFD). Never name a person.
- Never name a client, never say "trusted by" or "we have worked for". No prices, day rates or "cheap". No pass rates.
  No superlatives ("best", "leading", "#1"), no guarantees. The only time promise allowed: "we reply within one business day".
- No accreditation Atlantis does not hold (no ISO 17020/17025, Nadcap, AS9100). It is certified to ISO 9001 and ISO 14001.
- No NAS 410. Nothing about Russia, Venezuela or Iran. No incident or accident stories. CITGO: do not add it to a page
  that does not already name it; on an older page that already names a CITGO facility, keep that factual reference
  (owner, 2026-11-30: "keep older pages just upgrade them with high quality content").
- The only email is info@atlantisndt.com.

## How to write
- Answer the searcher's question in the first 80 words. Then go deep: what the inspection covers, which code or
  regulator sets the extent and acceptance (cite clause numbers only when you have read them in a primary source;
  otherwise describe the requirement without the number), how the work is done step by step, what can go wrong, what
  the report contains, what to send for a quote, and when this is not the right service.
- Asset-city pages: make it about THAT city — its plants, refineries, terminals, shipyards, fabricators, utilities,
  state rules (boiler and pressure vessel program, tank rules), climate and access. Name real facilities only from
  sources you read; do not claim Atlantis has worked at any of them.
- Guides: be the best explanation on the web for the page's head query; use tables and worked examples where they help.
- Plain English, short sentences, no filler, no marketing adjectives. US spelling.
- Internal links: 6+ targets, all built pages. Asset-city pages must link the state or city hub
  (/inspection-services-…), 2+ UT/MT/PT city or industry pages (/ultrasonic-testing-<city>, /magnetic-particle-testing-<city>,
  /penetrant-testing-<city>, /ultrasonic-weld-inspection, …), the national owner for the asset
  (/consulting/api-510-pressure-vessel-inspector-services, /consulting/api-570-piping-inspector-services,
  /consulting/api-653-tank-inspector-services, /weld-inspection, /pipeline-inspection-services) and the matching API state
  page where one exists (/api-510-pressure-vessel-inspection-<state>, /api-570-piping-inspection-<state>,
  /api-653-tank-inspection-<state>), plus one in-text quote link `/contact?service=inspection&subject=...`.
- External links only to the allow list in the validator (gov, asme.org, aws.org, asnt.org, api.org, astm.org,
  nationalboard.org, iso.org, ampp.org, nfpa.org, steeltank.com, aisc.org, onetonline.org, bls.gov).
- Fetch only URLs that a WebSearch returned (typed URLs need an approval nobody is there to give).
