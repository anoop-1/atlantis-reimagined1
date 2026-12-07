# Writer brief — inspection-section depth modules (2026-12-07, CLAUDE.md §93)

Read `scripts/page-upgrade-refine/page-brief.md` first. Every rule there applies here (what Atlantis is and does,
on-site only, no US radiography, no CWI supply, owner's inspector is inspector of record, no FFS, no prices, no clients,
no superlatives, sources you actually read, fetch only URLs a WebSearch returned). This brief only changes the output
format, because these pages are rendered by the inspection-section model (React page + crawler from one source).

## Output
One ES module per page in `src/data/inspection-section/depth-2026-12/<file>.mjs` (the file already exists as a
placeholder; overwrite it):

```js
// <one line: page and why it was rewritten>
export default {
  path: '/inspection/…',
  kind: 'service',            // 'service' (strict: advanced methods only negated / "quoted separately") or 'guide'
  title: '30-60 characters, leads with the main search term',
  description: '140-158 characters, says what the reader gets',
  h1: '20-110 characters',
  intro: 'The lede under the H1: answer the searcher in the first 80 words.',
  sections: [
    { id: 'kebab-id', h: 'H2 heading', p: ['paragraph', 'paragraph'], list: ['optional bullet', '…'],
      table: { head: ['col', 'col'], rows: [['cell', 'cell']] },      // optional
      links: [['/built-path', 'Link label'], …] },                       // optional, rendered as link pills
    …                                                                     // 7-10 sections
  ],
  codes: ['API 510', …],          // optional card lists (keep accurate ones from the current page)
  deliverables: ['…'],
  industries: ['…'],
  faqs: [{ q: 'Question ending with ?', a: 'Answer, 25+ words, plain text (no HTML)' }, …],   // 6-10
  related: [['/built-path', 'Label'], …],   // 4-8 internal links
  sources: ['https://… (2+ primary sources you read)'],
  queries: ['search terms this page answers'],
  reviewed: '',                   // leave empty — the reviewer fills it
};
```

Plain text everywhere (the template escapes it; no HTML tags inside strings, no inline links in paragraphs: links go in
`links` or `related`). Sections and faqs you give REPLACE the page's current ones, so carry over whatever is still
accurate from the current record in `src/data/inspection-section/sections.mjs` (rewritten, not copied).

## Check
`node scripts/inspection-depth-2026-12.mjs --check <path> --dist dist`
must print `✓` (2,050+ words of the page's own text in intro + sections + card lists + faqs, 6+ h2, 6+ FAQ, 3+ codes,
6+ internal link targets that exist in `dist/` (built 2026-11-28: do not link pages created after that date),
3+ Atlantis product/service pages, banned claims, no 10+ word sentence shared with another record or with the US
UT/MT/PT city and industry pages, 8-word similarity ≤ 0.20 against every other record).

## Page facts
- The section's quote form (RFQ wizard) and the call-to-action band are added by the template; do not write your own CTA.
- In the US Atlantis technicians perform UT (thickness and shear-wave weld), MT, PT and VT on site. PAUT, TOFD,
  corrosion-mapping scanners, ECT, MFL, guided wave and other advanced methods: say they are scoped and quoted
  separately; never imply Atlantis crews run them as part of these services in the US.
- Asset integrity: Atlantis does NOT perform fitness-for-service (API 579-1/ASME FFS-1) or remaining-life
  determinations — those belong to the owner's engineer. What it does offer: remote risk-based inspection studies and
  damage-mechanism reviews (link /inspection/risk-based-inspection), inspection data review and cleanup, CML planning
  support, corrosion-rate calculation from the owner's thickness history (the owner's inspector sets intervals), Level III
  NDT programme work, and on-site UT/MT/PT/VT. The current page offers FFS: remove it.
