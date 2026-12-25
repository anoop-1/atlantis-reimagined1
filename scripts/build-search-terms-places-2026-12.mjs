// Builds src/data/search-terms-places-2026-12.json: US city/state pages that get the "how people search for
// this" section (CLAUDE.md §98, 2026-12-12). One compact path → [place, kind] map so the React block does not
// have to load the geo hierarchy. Re-run after adding US city pages: node scripts/build-search-terms-places-2026-12.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { US_TRAINING_PAGES } from '../src/data/us-training-2026-11.mjs';
import { usPlace } from '../src/data/rank-wave14-2026-10.mjs';
const R = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const GEO = R('../src/data/geo-hierarchy.json');
const out = {};
const STATES = 'Alabama Alaska Arizona Arkansas California Colorado Connecticut Delaware Florida Georgia Hawaii Idaho Illinois Indiana Iowa Kansas Kentucky Louisiana Maine Maryland Massachusetts Michigan Minnesota Mississippi Missouri Montana Nebraska Nevada New-Hampshire New-Jersey New-Mexico New-York North-Carolina North-Dakota Ohio Oklahoma Oregon Pennsylvania Rhode-Island South-Carolina South-Dakota Tennessee Texas Utah Vermont Virginia Washington West-Virginia Wisconsin Wyoming'.split(' ');
const stateName = Object.fromEntries(STATES.map((s) => [s.toLowerCase(), s.replace(/-/g, ' ')]));
// training (city, state; region pages are left out: "near the Gulf Coast" is not how people search)
for (const [path, name] of Object.entries(US_TRAINING_PAGES)) {
  const slug = path.replace('/ndt-training-', '');
  if (/, [A-Z]{2}$/.test(name)) out[path] = [name.replace(/, [A-Z]{2}$/, ''), 'training-city'];
  else if (stateName[slug]) out[path] = [name, 'training-state'];
}
// UT / MT / PT city pages
for (const c of R('../src/data/us-conventional-ndt-2026-11/_cities.json').cities)
  for (const [m, k] of [['ultrasonic', 'ut'], ['magnetic-particle', 'mt'], ['penetrant', 'pt']]) out[`/${m}-testing-${c.slug}`] = [c.city, k];
// consulting city (US) and state
for (const slug of Object.keys(GEO.cities)) { const p = usPlace(GEO, slug); if (p) out[`/consulting/ndt-consulting-${slug}`] = [p.name, 'consulting-city']; }
for (const [slug, name] of Object.entries(stateName)) out[`/ndt-consulting-${slug}`] = [name, 'consulting-state'];
// inspection hubs (US)
const hubs = R('../src/data/geo-hubs.json'); for (const h of (Array.isArray(hubs) ? hubs : hubs.hubs)) if (h.family === 'inspection' && h.country === 'US') out[h.path] = [h.name, 'hub'];
// keep only built pages when dist exists
const dist = new URL('../dist/', import.meta.url);
let kept = out;
// UT/MT/PT city pages come straight from _cities.json (new cities are not in dist until the next build).
if (existsSync(dist)) kept = Object.fromEntries(Object.entries(out).filter(([p, e]) => ['ut', 'mt', 'pt'].includes(e[1]) || existsSync(new URL(`.${p}/index.html`, dist))));
writeFileSync(new URL('../src/data/search-terms-places-2026-12.json', import.meta.url), JSON.stringify(kept, null, 0).replace(/\],"/g, '],\n"') + '\n');
const n = {}; for (const [, k] of Object.values(kept)) n[k] = (n[k] || 0) + 1; console.log(Object.keys(kept).length, n, 'dropped (not built)', Object.keys(out).length - Object.keys(kept).length);
