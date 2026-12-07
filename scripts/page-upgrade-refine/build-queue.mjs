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
const all = loadUpgradeRecords({ includeDrafts: true });
const done = new Set([...all.keys()].filter((p) => all.get(p).reviewed));
// A record without "reviewed" is a draft: it is not built. The run reviews it before writing anything new.
const drafts = [...all.keys()].filter((p) => !all.get(p).reviewed).map((p) => ({ path: p, kind: all.get(p).kind, note: 'draft exists: fact-review it (review-brief.md), then set reviewed' }));
const retired = new Set(JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8')).redirects.map((r) => r.source.replace(/\/$/, '')));
const skip = (p) => owned.has(p) || done.has(p) || retired.has(p);

const plan = JSON.parse(readFileSync(join(ROOT, 'scripts/page-upgrade-refine/rad-safety-plan.json'), 'utf8'));
const rad = plan.pages.filter((r) => !all.has(r.path)).map((r) => ({ path: r.path, kind: 'course', create: true, brief: 'rad-safety-brief.md', note: r.hint || r.angle }));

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

// Owner, 2026-11-30: "keep older pages just upgrade them with high quality content" (answer on the older pages that
// name CITGO facilities). These go before the general weak list: under 2,000 own words and 30+ impressions in 90 days.
const older = JSON.parse(readFileSync(join(ROOT, 'scripts/page-upgrade-refine/older-citgo-pages-2026-11-30.json'), 'utf8')).pages
  .filter((r) => r.own < 2000 && r.impr90 >= 30 && !skip(r.path) && !ASSET_CITY.includes(r.path))
  .map((r) => ({ path: r.path, kind: 'service', brief: 'page-brief.md', note: 'older page: keep its existing CITGO facility references (owner 2026-11-30), upgrade the content',
    own: r.own, impr90: r.impr90, usImpr90: r.usImpr90 }));
// 3D-scanning city pages draw mostly AEC searches (§20.6), so they come after the inspection, training and consulting pages.
older.sort((a, b) => (a.path.startsWith('/3d-scanning') - b.path.startsWith('/3d-scanning')) || b.usImpr90 - a.usImpr90);
const olderSet = new Set(older.map((r) => r.path));
const weak = JSON.parse(readFileSync(join(ROOT, 'reports/weak-pages-2026-11-30.json'), 'utf8')).pages
  .filter((r) => r.shape === 'longform' && !skip(r.path) && !ASSET_CITY.includes(r.path) && !olderSet.has(r.path) && !/^\/(radiation-safety|maritime)/.test(r.path));
const rank = (r) => ((r.pos90 ?? 99) <= 30 ? 0 : 1) * 1e9 - r.usImpr90 * 1000 - r.impr90;
weak.sort((a, b) => rank(a) - rank(b));
const guide = weak.map((r) => ({ path: r.path, kind: /^\/(blog|standards|resources|compliance|api-inspection|glossary)\//.test(r.path) ? 'guide' : 'service',
  brief: 'page-brief.md', own: r.own, impr90: r.impr90, usImpr90: r.usImpr90, pos90: r.pos90 }));

// Owner, 2026-12-07 (§93): "so many products and services that we already offer lag with position and ranking, & CTR,
// lets focus on the weak ones and improve those". Product and service pages (US first) with under 2,000 own words and
// 40+ impressions in 90 days, ranked by US impressions: API certification explainers, US consulting city pages, method
// and training pages. Non-US city pages and interactive tools are left out (North America first; tools are not prose).
const MONEY = /^\/(ultrasonic-testing|magnetic-particle-testing|penetrant-testing|visual-testing|eddy-current-testing|radiographic-testing|tofd-testing|corrosion-mapping|weld-inspection|pipeline-inspection-services|guided-wave-testing|acoustic-emission-testing|magnetic-flux-leakage-testing|eddy-current-tube-inspection|3d-scanning-services|ndt-written-practice-development|ndt-school|report-validation|inspection\/(phased-array|[a-z-]+-services$)|consulting\/|ndt-level-[123]|asnt-level|[a-z]{2}-level-[123]-training|[a-z-]+-training$|api-(510|570|580|653)-(training|certification)|aws-cwi|erp\/apps|erp\/solutions|digital-twin|practical-ndt\/|ultrasonic-(pipe|weld|boiler)|magnetic-particle-(weld|inspection)|penetrant-testing-(welds|stainless|castings))/;
const NOT_US = /-(jubail|nigeria|bahrain|germany|singapore|chennai|accra|mexico-city|perth|toronto|dubai|abu-dhabi|india|uk|london|saudi|qatar|kuwait|oman|malaysia|indonesia|australia|canada|calgary|edmonton|vancouver|montreal)(-|$)/;
const moneySet = new Set();
const money = JSON.parse(readFileSync(join(ROOT, 'reports/weak-pages-2026-11-30.json'), 'utf8')).pages
  .filter((r) => MONEY.test(r.path) && !NOT_US.test(r.path) && r.shape === 'longform' && r.own < 2000 && r.impr90 >= 40 && !skip(r.path) && !ASSET_CITY.includes(r.path))
  .sort((a, b) => (b.usImpr90 || 0) - (a.usImpr90 || 0) || b.impr90 - a.impr90)
  .map((r) => { moneySet.add(r.path); return { path: r.path, kind: /^\/(blog|standards|glossary)\//.test(r.path) ? 'guide' : 'service', brief: 'page-brief.md',
    note: /^\/api-(510|570|653)-certification$/.test(r.path) ? 'certification explainer: keep the live title unless clearly worse; link the matching API exam-prep course' : '',
    own: r.own, impr90: r.impr90, usImpr90: r.usImpr90, pos90: r.pos90 }; });
const weakRest = guide.filter((g) => !moneySet.has(g.path));

const out = { generated: new Date().toISOString().slice(0, 10), rule: 'take items in order; 5 pages a day (drafts first, then at most 1 radiation safety row, then moneyPages); a page is done when its record exists and is reviewed',
  drafts, moneyPages: money, radiationSafety: rad, assetCity: asset, olderPages: older, weak: weakRest };
writeFileSync(join(ROOT, 'scripts/page-upgrade-refine/queue.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`queue: ${drafts.length} drafts to review, ${money.length} money pages, ${rad.length} radiation safety, ${asset.length} asset × city, ${older.length} older pages, ${weakRest.length} weak pages`);
