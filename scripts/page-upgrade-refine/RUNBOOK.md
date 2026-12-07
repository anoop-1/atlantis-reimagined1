# Daily page-upgrade run (CLAUDE.md §91)

Owner, 2026-11-30: "need to increase US position for all products & services … further refine to get better CTR",
"upgrading all the weak low quality content with high quality content 2000+ words", and the radiation safety course
pages ("National + USA + ~20 states + Canada, live"; the rest added daily). Five pages a day, each written by one agent
and fact-reviewed by another, built, checked, and deployed only when every check passes.

## 0. Setup
```bash
cd <repo>                      # git clone of anoop-1/atlantis-reimagined1, branch main
git pull --ff-only
export PATH=$HOME/.bun/bin:$PATH
npm ci || bun install          # if node_modules is missing
```
A baseline build is needed for link checks (`--dist`): `NODE_OPTIONS=--max-old-space-size=5632 npm run build` (~25 min).

## 1. Pick today's pages
`node scripts/page-upgrade-refine/build-queue.mjs` regenerates `queue.json` (it skips pages already upgraded, pages
another module owns and retired URLs). Take, in order: `drafts` first (records without `reviewed`: review them, do not rewrite), then at most one unwritten
`radiationSafety` row, then `moneyPages` (owner, 2026-12-07: weak product and service pages first — API certification
explainers, US consulting city pages, method and training pages), then `assetCity`, `olderPages` and `weak`. Five pages
total. Money pages show their position in the Monday money-keyword report (`reports/money-keywords/`), which is how the
owner judges this work: position 5 or better and 6%+ CTR on the money-keyword list (CLAUDE.md §93).

## 2. Write (one agent per 1-2 pages; at most 4 agents at once)
- Radiation safety pages: brief `scripts/page-upgrade-refine/rad-safety-brief.md`, plan row in `rad-safety-plan.json`.
- Asset × city, guide and service pages: brief `scripts/page-upgrade-refine/page-brief.md`.
- Asset × city rows noted "remove its editorial-page-upgrades.json entry": delete that entry (text edit, keep the file's
  formatting) in the same commit, or the validator reports the page as owned elsewhere. Also delete the page's
  superseded `src/data/geo-depth-2026-10/<key>.json` if the new record covers it.
- Each writer runs `node scripts/page-upgrades-2026-12.mjs --check <path> --dist dist` until ✓ and leaves
  `reviewed` empty. Writers fetch only URLs a WebSearch returned.

- When a radiation safety state page ships, change its row in the state directory of
  `src/data/page-upgrades-2026-12/radiation-safety-training-usa.json` from "State page planned" to a link
  (`<a href="/radiation-safety-training-<state>">Radiation safety training in <State></a>`) and fill the certification
  cell from the reviewed page. The USA page is at ~3,450 words; course pages may run to 3,800, so trim elsewhere if a new row would pass that. Link
  neighbouring state pages only when their records are reviewed (an unreviewed page is not built, and the link check
  fails the build).

## 3. Review (a different agent)
`scripts/page-upgrade-refine/review-brief.md`. The reviewer fixes, re-runs `--check`, sets `"reviewed": "<today UTC>"`
and adds the URLs it checked to `sources`. A record without `reviewed` is not built.

## 4. Build and check
```bash
NODE_OPTIONS=--max-old-space-size=5632 npm run build
node scripts/preflight.mjs --strict
node scripts/assert-no-atlantis-pricing.mjs --dist
node scripts/assert-no-rbi-ffs-offering.mjs
node scripts/assert-no-fabricated-claims.mjs --dist
node scripts/page-upgrades-2026-12.mjs --dist dist      # every reviewed record
git checkout -- public/ reports/ && rm -f public/sitemap-maritime.xml   # build side effects
```
For each new page, check the built HTML: one h1, self canonical, not noindex, in a sitemap, 2,000+ words in `<main>`.

## 5. Deploy (only if every check passed)
```bash
git add -A src/data/page-upgrades-2026-12 src/data/editorial-page-upgrades.json src/data/geo-depth-2026-10 scripts/page-upgrade-refine
git commit -m "Page upgrades <date>: <paths>"
git fetch -q origin && git rebase origin/main && git push origin HEAD:main
```
If the rebase conflicts or any check fails, push to `page-upgrade/<date>` instead and report what failed. Never
force-push. Watch the "Deploy to VPS" run (`gh run list -L 3`), then live-check the pages (200, new title) and submit:
`node scripts/indexnow-ping.mjs <urls>` and `python3 scripts/gsc-sitemap-submit.py` (keys are gitignored; skip if absent).

## 6. Log
Append one line per page to `scripts/page-upgrade-refine/log.md`: date, path, words, reviewer's main corrections.

## Rules that never change
On-site inspection only (no parts sent in, no lab) · no CWI supply (CWI is a course) · no US radiography by Atlantis ·
the owner's inspector is inspector of record · no FFS · conventional UT/MT/PT/VT on asset × city and service pages ·
no prices, clients, superlatives, guarantees · "we reply within one business day" is the only time promise ·
offices Houston and Hyderabad only · info@atlantisndt.com only · CITGO only where an older page already names it (owner
2026-11-30: keep older pages, upgrade them) · nothing on Russia, Venezuela, Iran, no incident stories,
NAS 410 · radiation safety pages: Atlantis is not accredited, approved or authorized by any regulator or ASNT; the
licensee and the certifying entity decide what counts · maritime pages are paused (do not touch).
