// Builds queue.json for the daily page-upgrade run (CLAUDE.md §91). Owner, 2026-11-30: "upgrading all the weak low
// quality content with high quality content 2000+ words" and "increase US position for all products & services".
//
// Order: (1) radiation safety state pages still unwritten (rad-safety-plan.json), (2) the US asset × city pages with
// distinct city demand (asset-city list below, from scripts/asset-city-demand-2026-11-30.json), (3) weak long-form pages
// from reports/weak-pages-2026-11-30.json ranked by US impressions, positions 1-30 first. Pages owned by another module,
// retired (301) paths and pages already upgraded are skipped.
//   node scripts/page-upgrade-refine/build-queue.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ownedElsewhere, loadUpgradeRecords } from '../page-upgrades-2026-12.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const owned = await ownedElsewhere();
const done = new Set([...loadUpgradeRecords({ includeDrafts: true }).keys()]);
const retired = new Set(JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8')).redirects.map((r) => r.source.replace(/\/$/, '')));
const skip = (p) => owned.has(p) || done.has(p) || retired.has(p);

const plan = JSON.parse(readFileSync(join(ROOT, 'scripts/page-upgrade-refine/rad-safety-plan.json'), 'utf8'));
const rad = plan.pages.filter((r) => !done.has(r.path)).map((r) => ({ path: r.path, kind: 'course', create: true, brief: 'rad-safety-brief.md', note: r.hint || r.angle }));

const ASSET_CITY = ['/inspection/corrosion-inspection-services-san-francisco', '/inspection/pipeline-inspection-services-los-angeles',
  '/inspection/weld-inspection-services-chicago', '/inspection/pressure-vessel-inspection-services-phoenix', '/inspection/piping-inspection-services-corpus-christi',
  '/inspection/pressure-vessel-inspection-services-indianapolis', '/inspection/corrosion-inspection-services-new-york', '/inspection/piping-inspection-services-phoenix',
  '/inspection/pressure-vessel-inspection-services-baton-rouge', '/inspection/tank-inspection-services-houston', '/inspection/pressure-vessel-inspection-services-corpus-christi',
  '/inspection/tank-inspection-services-philadelphia', '/inspection/pipeline-inspection-services-dallas', '/inspection/tank-inspection-services-atlanta',
  '/inspection/piping-inspection-services-indianapolis', '/inspection/piping-inspection-services-houston'];
const demand = JSON.parse(readFileSync(join(ROOT, 'scripts/asset-city-demand-2026-11-30.json'), 'utf8')).pages;
const asset = ASSET_CITY.filter((p) => !skip(p)).map((p) => ({ path: p, kind: 'asset-city', brief: 'page-brief.md',
  note: owned.has(p) ? `owned by ${owned.get(p)}` : '', impr90: demand[p]?.i ?? null, usImpr90: demand[p]?.usI ?? null }));
// editorial-page-upgrades.json replace entries own many asset × city pages; the run removes that entry when it ships
// the new record (as done for Houston pressure vessels on 2026-11-30), so list them with a note instead of skipping.
const base = JSON.parse(readFileSync(join(ROOT, 'src/data/editorial-page-upgrades.json'), 'utf8'));
for (const p of ASSET_CITY) if (!done.has(p) && base[p]?.replace && !asset.find((a) => a.path === p))
  asset.push({ path: p, kind: 'asset-city', brief: 'page-brief.md', note: 'remove its editorial-page-upgrades.json entry when the record ships', impr90: demand[p]?.i ?? null, usImpr90: demand[p]?.usI ?? null });

const weak = JSON.parse(readFileSync(join(ROOT, 'reports/weak-pages-2026-11-30.json'), 'utf8')).pages
  .filter((r) => r.shape === 'longform' && !skip(r.path) && !ASSET_CITY.includes(r.path) && !/^\/(radiation-safety|maritime)/.test(r.path));
const rank = (r) => ((r.pos90 ?? 99) <= 30 ? 0 : 1) * 1e9 - r.usImpr90 * 1000 - r.impr90;
weak.sort((a, b) => rank(a) - rank(b));
const guide = weak.map((r) => ({ path: r.path, kind: /^\/(blog|standards|resources|compliance|api-inspection|glossary)\//.test(r.path) ? 'guide' : 'service',
  brief: 'page-brief.md', own: r.own, impr90: r.impr90, usImpr90: r.usImpr90, pos90: r.pos90 }));

const out = { generated: new Date().toISOString().slice(0, 10), rule: 'take items in order; 5 pages a day; a page is done when its record exists and is reviewed',
  radiationSafety: rad, assetCity: asset, weak: guide };
writeFileSync(join(ROOT, 'scripts/page-upgrade-refine/queue.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`queue: ${rad.length} radiation safety, ${asset.length} asset × city, ${guide.length} weak pages`);
