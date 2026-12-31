/**
 * CTR wave 21 — 2026-12-31. Owner: CTR across the site is too low. Titles and descriptions for page-one pages with
 * 600+ impressions and under 1.5% CTR (28 days to 2026-12-28). Pages that have a page-upgrade record are retitled in
 * the record, not here. Newest layer: wave 21 → 20 → 19 … (AUTHORED_GEOMETRY_WAVES).
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'ctr-wave21');
export const CTR_WAVE21_OVERRIDES = {};
for (const f of readdirSync(DIR).filter((n) => n.endsWith('.json')).sort()) {
  for (const [p, o] of Object.entries(JSON.parse(readFileSync(join(DIR, f), 'utf-8')))) {
    CTR_WAVE21_OVERRIDES[p] = { title: o.title, description: o.description };
  }
}

/** @param {Set<string>} [knownPaths] built paths */
export function assertWave21(knownPaths) {
  const bad = [];
  for (const [p, o] of Object.entries(CTR_WAVE21_OVERRIDES)) {
    if (!o.title || o.title.length > 60) bad.push(`${p}: title ${o.title?.length}`);
    if (!o.description || o.description.length < 140 || o.description.length > 155) bad.push(`${p}: description ${o.description?.length}`);
    const all = `${o.title} ${o.description}`;
    if (/[$€£₹]\s?\d/.test(all)) bad.push(`${p}: price figure`);
    if (/\b(?:best-in-class|world-class|guaranteed|leading provider)\b|radiography services/i.test(all)) bad.push(`${p}: claim or unoffered service`);
    if (knownPaths && !knownPaths.has(p)) bad.push(`${p}: not a built page`);
  }
  if (bad.length) throw new Error(`CTR wave 21 overrides invalid:\n  ${bad.join('\n  ')}`);
  return Object.keys(CTR_WAVE21_OVERRIDES).length;
}
