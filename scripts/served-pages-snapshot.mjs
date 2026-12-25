// Served-pages snapshot for the saturated-family pass (2026-12-12, CLAUDE.md §97).
//
// GSC evidence: on 2026-12-12, 1,012 built pages that Google showed in the previous 90 days pointed
// their canonical at another page (10,582 impressions and 70 clicks in 28 days). The saturated-family
// pass (scripts/consolidate-saturated-families.mjs) treats a page as "served" only if it appears in
// scripts/gsc-report.json, which was generated on 2026-09-07. Pages Google started showing after that
// were canonicalised away, e.g. /blog/ndt-training-hours-requirements-by-method (671 impressions,
// position 4.3) pointed at /blog and was left out of the sitemap.
//
// This script writes scripts/served-pages-90d.json from the newest API pull
// (scripts/seo-trends-raw/<date>/gsc-page-90.json, made by scripts/seo-trends-pull.py). prerender.mjs
// adds these paths to the served set. Threshold: 10+ impressions in 90 days (on 2026-12-12 that frees
// 393 pages holding 92% of the canonicalised impressions; lower thresholds re-add hundreds of pages
// with almost no demand). Trailing-slash variants are summed (§21.8). Refresh after each monthly pull:
//   python3 scripts/seo-trends-pull.py && node scripts/served-pages-snapshot.mjs
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAW = join(ROOT, 'scripts/seo-trends-raw');
const MIN = Number(process.argv.includes('--min') ? process.argv[process.argv.indexOf('--min') + 1] : 10);

const dirs = existsSync(RAW) ? readdirSync(RAW).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort() : [];
const latest = dirs.reverse().find((d) => existsSync(join(RAW, d, 'gsc-page-90.json')));
if (!latest) { console.error('No scripts/seo-trends-raw/<date>/gsc-page-90.json — run python3 scripts/seo-trends-pull.py first'); process.exit(1); }

const norm = (u) => (u.replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0].replace(/\/+$/, '') || '/');
const sum = new Map();
for (const r of JSON.parse(readFileSync(join(RAW, latest, 'gsc-page-90.json'), 'utf8'))) {
  const p = norm(r.page);
  sum.set(p, (sum.get(p) || 0) + r.impressions);
}
const meta = existsSync(join(RAW, latest, '_meta.json')) ? JSON.parse(readFileSync(join(RAW, latest, '_meta.json'), 'utf8')) : {};
const pages = [...sum.entries()].filter(([, i]) => i >= MIN).sort((a, b) => b[1] - a[1]).map(([page, impressions]) => ({ page, impressions }));
const out = { generated: latest, source: `scripts/seo-trends-raw/${latest}/gsc-page-90.json`, window: '90 days to ' + (meta.windows?.long?.[1] || latest), minImpressions: MIN, pages };
writeFileSync(join(ROOT, 'scripts/served-pages-90d.json'), JSON.stringify(out, null, 0).replace(/\},\{/g, '},\n{') + '\n');
console.log(`served-pages-90d.json: ${pages.length} paths with ${MIN}+ impressions (pull ${latest})`);
