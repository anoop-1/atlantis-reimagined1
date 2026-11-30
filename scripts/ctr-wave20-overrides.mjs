/**
 * CTR wave 20 — 2026-11-30 (CLAUDE.md §91). Owner, 2026-11-30: "need to increase US position for all products &
 * services … further refine to get better CTR". Built from the 90-day US query x page pull
 * (scripts/seo-trends-raw/2026-11-30): pages ranking p3-12 in the US on short (≤6-word) queries with CTR under 2%,
 * long titles (75-98 characters), a broken description, claims the site no longer makes ("Free Checklist",
 * "anonymised customer outcomes"), FFS wording, and the national UT/MT and API 510/570/653 service owners retitled to
 * the searches that reach them ("ultrasonic testing services", "pressure vessel inspection services").
 * Newest layer: wave 20 → 19 → 18 … (AUTHORED_GEOMETRY_WAVES).
 * Rules: title <= 60, description 140-155, no Atlantis price, no numerals in ERP/software copy except standards,
 * no claim words, no radiography offer, every path a built page.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'ctr-wave20');
const SOURCES = {};
export const CTR_WAVE20_OVERRIDES = {};
for (const f of readdirSync(DIR).filter((n) => n.endsWith('.json')).sort()) {
  const raw = JSON.parse(readFileSync(join(DIR, f), 'utf-8'));
  for (const [p, o] of Object.entries(raw)) {
    if (!p.startsWith('/')) continue;
    if (CTR_WAVE20_OVERRIDES[p]) throw new Error(`CTR wave 20: ${p} is in both ${SOURCES[p]} and ${f}`);
    CTR_WAVE20_OVERRIDES[p] = { title: o.title, description: o.description };
    SOURCES[p] = f;
  }
}

const STANDARD = /\b(?:API|ASME|ASTM|AWS|ISO|EN|NAS|SNT-TC-|CP-|B31\.|NACE|SP|IACS|MIL|BS|CSA|CAN\/CGSB-|ANSI|NBIC|TP|UR|O\*NET|IEC)\s?[-A-Z0-9./]*\d[-A-Z0-9./:]*/gi;
// Paths whose React copy is checked against an older wave's file must be edited there, not overridden here.
const ONE_SOURCE = {};
for (const f of ['ctr-wave15-software-meta.json', join('ctr-wave16', 'software.json')]) {
  const j = JSON.parse(readFileSync(join(DIR, '..', f), 'utf-8'));
  for (const p of Object.keys(j)) if (p.startsWith('/')) ONE_SOURCE[p] = f;
}
const softwarePath = (p) => /^\/(?:erp|ndt-erp|ndt-inspection-software|best-ndt-reporting-software|ndt-reporting|inspection-management-software|digital-twin)/.test(p);

/** @param {Set<string>} [knownPaths] built paths */
export function assertWave20(knownPaths) {
  const bad = [];
  for (const [p, o] of Object.entries(CTR_WAVE20_OVERRIDES)) {
    if (!o.title || o.title.length > 60) bad.push(`${p}: title ${o.title?.length}`);
    if (!o.description || o.description.length < 140 || o.description.length > 155) bad.push(`${p}: description ${o.description?.length}`);
    const all = `${o.title} ${o.description}`;
    if (/[$€£₹]\s?\d|\b(?:USD|INR|AED|SAR|CAD|GBP|EUR)\s?\d/i.test(all)) bad.push(`${p}: price figure`);
    if (/\b(?:#1|best-in-class|world-class|guaranteed|leading provider|within 24 hours|24-hour)\b/i.test(all)) bad.push(`${p}: claim or time-promise wording`);
    if (softwarePath(p) && /\d/.test(all.replace(STANDARD, ''))) bad.push(`${p}: numeral in software copy`);
    if (knownPaths && !knownPaths.has(p)) bad.push(`${p}: not a built page`);
    if (/\bRT\b|radiograph/i.test(`${o.title}`) && /inspection-services-/.test(p)) bad.push(`${p}: radiography in a US inspection hub title (§76)`);
    if (/\b(free (checklist|demo|quote)|customer outcomes|FFS (services|consulting))\b/i.test(all)) bad.push(`${p}: offer or claim the site does not make`);
    if (ONE_SOURCE[p]) bad.push(`${p}: its copy has one source in ${ONE_SOURCE[p]}; edit it there`);
  }
  if (bad.length) throw new Error(`CTR wave 20 overrides invalid:\n  ${bad.join('\n  ')}`);
  return Object.keys(CTR_WAVE20_OVERRIDES).length;
}
