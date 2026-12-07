# Monday US UT / MT / PT city run (CLAUDE.md §93)

Owner, 2026-12-07: "lets add 75 pages on weekly run schedule to add it every monday" — 25 new US cities a week, each
with an ultrasonic, magnetic particle and penetrant testing page (`/ultrasonic-testing-<slug>`,
`/magnetic-particle-testing-<slug>`, `/penetrant-testing-<slug>`), 2,050+ words of their own per page, written by one
agent and fact-checked by another. US only (owner: Canada not now). Conventional methods only (no PAUT, TOFD, LRUT or
other advanced methods; no US radiography by Atlantis).

Never push a failing build. Never force-push. Publish only reviewed cities; unfinished ones stay queued for next week.

## Steps
1. `git pull --rebase origin main`. Read CLAUDE.md §76, §77 and §93, then this file.
   Run a baseline build NOW (before step 2) so `dist/` exists for the writers' link checks: once weekly cities are
   added, the build guard fails until they are reviewed. (Or build a clean worktree of origin/main and copy its dist/.)
2. `node scripts/us-conventional-refine/next.mjs 25 --add` — prints the 25 cities and adds them to `_cities.json`
   (marked `weekly: true`) so the validator knows them.
3. Writers (general-purpose agents, at most 4 running at once, 2 cities per agent): give each agent the brief
   `scripts/us-conventional-refine/city-brief.md`, its two cities with the hub, training page and hint printed by
   next.mjs, and tell it to run `node scripts/us-conventional-validate.mjs <slug>` until it prints ✓. Writers must not
   commit or edit other files. Fetch only URLs that a WebSearch returned.
4. Reviewers (separate agents that did not write the records, at most 4 at once, 4–5 cities each):
   `scripts/us-conventional-refine/review-brief.md`. They fix records in place and set `"reviewed"`.
5. `node scripts/us-conventional-refine/next.mjs --prune` (drops unreviewed weekly cities from `_cities.json`), then
   `node scripts/us-conventional-validate.mjs` (all records) must print ✓.
6. Build and gates (CLAUDE.md "Before every commit"):
   `export PATH=$HOME/.bun/bin:$PATH; NODE_OPTIONS=--max-old-space-size=5632 npm run build`, then
   `node scripts/preflight.mjs --strict`, `node scripts/assert-no-atlantis-pricing.mjs --dist`,
   `node scripts/assert-no-rbi-ffs-offering.mjs`, `node scripts/assert-no-fabricated-claims.mjs --dist`,
   `node scripts/page-upgrades-2026-12.mjs --dist dist`, `node scripts/inspection-depth-2026-12.mjs --dist dist`.
   Check in `dist/` that every new page exists, is indexable, self-canonical and in a sitemap.
7. `node scripts/us-conventional-refine/next.mjs --done`, append one line to `scripts/us-conventional-refine/log.md`
   (date, cities published, cities carried over, build and gate results), commit
   ("Monday US UT/MT/PT cities YYYY-MM-DD: N cities, 3N pages"), `git pull --rebase origin main`, push to main.
   If the rebase conflicts, push to branch `us-cities/YYYY-MM-DD` instead and say so.
8. Wait for the "Deploy to VPS" run to succeed; fetch two new pages live and check the title.
9. IndexNow: the new URLs plus the state hubs that list them (`node scripts/indexnow-ping.mjs <urls>`; the key file is
   `public/0e99d20f90e74bcf8fa8e8d4e1207cc0.txt` — recreate `scripts/indexnow-key.json` with that key if missing).
   If `scripts/gsc-service-account.json` is present, run `python3 scripts/gsc-sitemap-submit.py`; otherwise skip.
10. Report: cities published (with one example URL), cities carried over and why, gate results.

## When the queue runs low
When fewer than 30 cities remain in `queue.json`, research and append more US cities with real industrial NDT demand
(refining, chemicals, shipyards, steel, aerospace, power, pipelines, heavy fabrication), checking first that the slug is
not already in `_cities.json`. Use `/ndt-training-<slug>` as `training` only if that page exists, and a state hub
`/inspection-services-<state>` only if it exists.
