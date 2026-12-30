# Writer brief: satellite article rewrites (December 2026)

The satellite sites carry 350 articles that are one template with the topic swapped, plus near-empty stubs. You replace the ones assigned to you with real articles. Write only your own record files. No git, no builds, no edits elsewhere.

## Record
`scripts/satellite-upgrade/rewrites/<site>/<route with / replaced by __>.json`

```json
{
  "site": "lng-inspection-hub",
  "path": "/guides/lng-loading-arm-inspection-program",
  "title": "45 to 62 characters, says what the reader gets",
  "description": "120 to 158 characters",
  "h1": "Heading for the page",
  "summary": "40 to 70 words that answer the main question directly",
  "offer": "inspection|consulting|twin|erp|reporting|simulation|training",
  "handoff": "One or two sentences saying when a reader would need outside help and with what. No link; the page adds one.",
  "sections": [{"heading": "...", "html": "<p>...</p><table>...</table>"}],
  "faq": [{"q": "...", "a": "plain text"}],
  "related": ["/other/page/on/this/site"],
  "references": [{"label": "...", "url": "https://..."}],
  "queries": ["2 to 4 searches this page answers"]
}
```
Allowed tags inside `html`: p, ul, ol, li, strong, em, h3, table, caption, thead, tbody, tr, th, td, sub, sup. Links only to pages of the same site (`<a href="/...">`). Never link to atlantisndt.com yourself.

Check: `node scripts/satellite-upgrade/rewrites.mjs --check <site>` must print a tick for every record.

## What a good article is
- 2,000 to 2,900 words in summary, sections and FAQ together. 7 or more sections. 5 to 7 FAQs.
- Written for one named kind of reader doing one job. The first section gives the answer; no scene-setting.
- Specific to this component or subject: how it is built, how it fails, where on it the damage sits, which technique sees that damage and which misses it, the scan or access set-up, what the record must contain, what to do with a finding.
- At least two tables or worked examples that only make sense for this topic. Work any arithmetic and check it. Label invented examples "Example" and say the figures are illustrative.
- Honest limits: what the method will not find, when the job belongs to a specialist.
- Headings, tables and sentence patterns must differ between your articles. No sentence of 10 or more words may appear in two records.
- Plain language, short sentences, define each abbreviation once. No filler such as "in today's industry", "comprehensive", "crucial", "game-changer", "working knowledge over a coffee".

## Facts
- Use WebSearch (mode "standard") for anything that can change or that you are not sure of: code editions, limits, regulator rules, component facts. WebFetch only URLs that a search returned; if it is refused, carry on.
- State a clause number, limit, interval or edition only if a source you saw supports it. Otherwise describe the requirement and name the document to check. A wrong number is worse than none.
- 2 to 6 references, only pages you saw in search results, from regulators, standards bodies, manufacturers, universities or public technical reports. No competitor sales pages.
- No invented statistics, incidents, companies, people, case studies or quotes. No named author.

## Hard rules
- No prices, fees, rates or cost figures for any service, software, course or equipment. Salary figures only with a public source.
- Do not mention Atlantis in the article. Do not claim any approval, accreditation, office or client.
- No radiography offered as a service. Explaining radiography is fine.
- Fitness-for-service (API 579-1) is work for the owner's engineer. Never suggest the publisher does it.
- NAS 410 may be explained as an industry standard; never say the publisher trains, examines or certifies to it.
- Class societies: gauging that counts toward a class survey needs a firm approved by that society.
- Software never "decides" acceptance. A corrosion rate or remaining life shown by software depends on the inputs the user enters.
- Nothing about businesses in Russia, Iran or Venezuela. No "best", "leading", "#1", "guarantee".
- If the title of the old page contains an error or a claim you cannot support, write the correct article for that subject at the same path and say so in your report.

The old article for each path is at `/tmp/w/old/<site>/<route with / as __>.txt`. It is template text: take the subject from it, not the content.

Finish with a report under 120 words: each path, word count, and anything you left general because you could not confirm it.

## Working economically
Assignments per site are in `rewrite-assignments.json`. Aim for about 3 searches an article, spent on the numbers and rules that matter most. Write all your records in one script, run the check once, and fix only what it reports. Do not re-read finished text at length.

## Links to other pages
`merge-map.json` lists the old pages of each site that no longer exist. Link only to pages that exist under `backlink-sites/<site>/src/app` (a folder with a `page.tsx`). Good choices: your other assigned articles, the guides hub, `/guides/...` pages and the section pages.
