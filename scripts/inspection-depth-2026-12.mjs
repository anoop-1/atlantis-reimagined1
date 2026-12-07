// Inspection-section depth checks (2026-12-07, CLAUDE.md §93). The depth modules live in
// src/data/inspection-section/depth-2026-12/ (see index.mjs there). Each module is turned into the same shape as a
// page-upgrade record and checked with the page-upgrade rules (scripts/page-upgrades-2026-12.mjs): 2,050+ words of
// the page's own text, 6+ h2, 6+ FAQ, 3+ codes, 6+ internal links that exist, banned claims, no 10+ word sentence
// shared with another record or the US UT/MT/PT city and industry pages, and 8-word similarity ≤ 0.20.
//
//   node scripts/inspection-depth-2026-12.mjs --check <path…> [--dist dist]   writer self-check (drafts included)
//   assertInspectionDepthClean(builtPaths)                                     build guard (reviewed modules)
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordProblems, crossProblems, loadUpgradeRecords } from './page-upgrades-2026-12.mjs';
import { INSPECTION_DEPTH, INSPECTION_DEPTH_DRAFTS, withDepth } from '../src/data/inspection-section/depth-2026-12/index.mjs';
import { INSPECTION_SECTION } from '../src/data/inspection-section/index.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The depth module as a page-upgrade-shaped record, so the same rules apply. */
export function depthRecord(d) {
  const page = withDepth(INSPECTION_SECTION.page(d.path), new Map([[d.path, d]]));
  const parts = [];
  if (page.intro) parts.push(`<p>${esc(page.intro)}</p>`);
  for (const h of page.highlights || []) parts.push(`<h3>${esc(h.h)}</h3><p>${esc(h.p)}</p>`);
  for (const s of page.sections || []) {
    parts.push(`<h2>${esc(s.h)}</h2>`);
    for (const p of Array.isArray(s.p) ? s.p : s.p ? [s.p] : []) parts.push(`<p>${esc(p)}</p>`);
    if (s.list) parts.push(`<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`);
    if (s.table) parts.push(`<table><thead><tr>${s.table.head.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
    if (s.links) parts.push(`<ul>${s.links.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join('')}</ul>`);
  }
  for (const [h, items] of [['Governing codes and standards', page.codes], ['What you receive', page.deliverables], ['Industries served', page.industries]]) {
    if (items?.length) parts.push(`<h3>${h}</h3><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`);
  }
  if (page.related?.length) parts.push(`<h3>Related</h3><ul>${page.related.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join('')}</ul>`);
  return {
    path: d.path, kind: d.kind || 'service', title: page.title, description: page.description, h1: page.h1,
    html: parts.join(''), faq: (page.faqs || []).map((f) => ({ q: f.q, a: esc(f.a) })),
    sources: d.sources, queries: d.queries, reviewed: d.reviewed,
  };
}

function builtSet(dist) {
  const d = dist || join(ROOT, 'dist');
  return { has: (p) => p === '/' || existsSync(join(d, p.replace(/^\//, ''), 'index.html')), dist: d };
}

async function problemsFor(mods, built) {
  const errs = [];
  const recs = mods.map(depthRecord);
  for (const rec of recs) errs.push(...await recordProblems(rec, { built, owned: new Map(), createdPaths: new Set() }));
  const others = [...loadUpgradeRecords({ includeDrafts: true }).values()];
  const allDepth = [...INSPECTION_DEPTH_DRAFTS.values()].map(depthRecord);
  const { errs: cross, maxSim } = await crossProblems([...others, ...allDepth], recs.map((r) => r.path));
  errs.push(...cross);
  return { errs, recs, maxSim };
}

/** Build guard: reviewed depth modules only. */
export async function assertInspectionDepthClean(builtPaths) {
  const mods = [...INSPECTION_DEPTH.values()];
  if (!mods.length) return 0;
  const built = builtPaths ? { has: (p) => p === '/' || builtPaths.has(p) } : builtSet();
  const { errs } = await problemsFor(mods, built);
  if (errs.length) throw new Error(`inspection-depth-2026-12: ${errs.length} problem(s):\n  ${errs.slice(0, 40).join('\n  ')}`);
  return mods.length;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const di = args.indexOf('--dist');
  const built = builtSet(di >= 0 ? args[di + 1] : null);
  const ci = args.indexOf('--check');
  const want = ci >= 0 ? args.slice(ci + 1).filter((a) => !a.startsWith('--') && a !== (di >= 0 ? args[di + 1] : '')) : null;
  const all = [...INSPECTION_DEPTH_DRAFTS.values()];
  const focus = want ? all.filter((d) => want.some((x) => d.path === x || d.path.endsWith(`/${x}`))) : all;
  if (!focus.length) { console.error(want ? `no depth module matches ${want.join(', ')}` : 'no depth modules yet'); process.exit(1); }
  const { errs, recs, maxSim } = await problemsFor(focus, built);
  for (const r of recs) {
    const words = r.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length + r.faq.map((f) => `${f.q} ${f.a}`).join(' ').split(/\s+/).filter(Boolean).length;
    console.log(`${r.path}: ~${words} words, ${r.faq.length} FAQ, reviewed=${r.reviewed || 'no'}`);
  }
  if (errs.length) { console.error(errs.join('\n')); console.error(`\n✗ ${errs.length} problem(s)`); process.exit(1); }
  console.log(`✓ ${focus.length} module(s) pass · max 8-word similarity ${maxSim.toFixed(3)}`);
}
