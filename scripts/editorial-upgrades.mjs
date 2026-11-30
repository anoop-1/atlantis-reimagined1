// One editorial upgrades map for both layers (2026-10-16). Read by editorialBlogRecord()
// (scripts/editorial-blog-data.mjs → BlogDetail's per-slug JSON) and applyEditorialQuality()
// (scripts/editorial-quality-pass.mjs → the published crawler HTML), so the two cannot drift.
//   src/data/editorial-page-upgrades.json   hand-written upgrades {path: {title, description, html, replace, canonical, h1, updatedAt, dropFields, faqSchema}}
//   scripts/practice-tests-2026-10.mjs      practice-test pages generated from src/data/practice-tests/*.json
//   src/data/asnt-certification-2026-10.*   /asnt-certification crawler page, rendered from the same JSON as the React page
//   scripts/us-conventional-ndt-2026-11.mjs US MT/PT/UT city pages and the reworded US RT pages (2026-11-14), from
//                                           src/data/us-conventional-ndt-2026-11/*.json — the same <main> the route renders
//   scripts/us-industry-ndt-2026-11.mjs     US MT/PT/UT industry and job pages (2026-11-17), from
//                                           src/data/us-industry-ndt-2026-11/*.json — the same <main> the route renders
// Data blocks: an upgrade's html may carry <!--data:NAME--> placeholders, filled here from the
// data file that owns the figures (one source per fact, CLAUDE.md §19.1/§46.3). An unknown name fails the build.
import { readFileSync } from 'node:fs';
import { practiceTestUpgrades } from './practice-tests-2026-10.mjs';
import { asntCertificationUpgrade } from '../src/data/asnt-certification-2026-10.mjs';
import { packageHours } from '../src/data/course-markup-2026-10.mjs';
import { usConventionalUpgrades } from './us-conventional-ndt-2026-11.mjs'; // 2026-11-14: US MT/PT/UT city pages + reworded US RT pages
import { usIndustryUpgrades } from './us-industry-ndt-2026-11.mjs'; // 2026-11-17: US MT/PT/UT industry and job pages
import { auditCwiUpgrades } from './audit-cwi-2026-11.mjs';
import { apiTrainingUpgrades } from './api-training-2026-11.mjs'; // 2026-11-28: API 510/570/580/653 exam-prep pages // 2026-11-18: audit-support consulting + AWS CWI exam-prep pages
import { pageUpgrades } from './page-upgrades-2026-12.mjs'; // 2026-11-30 §91: weak-page and US asset x city rewrites (reviewed records only)

const readJson = (rel) => JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8'));
const base = readJson('../src/data/editorial-page-upgrades.json');
const HOURS = readJson('../src/data/snt-tc-1a-hours.json');
const ASNT_CERT = readJson('../src/data/asnt-certification-2026-10.json');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** SNT-TC-1A Level I/II classroom and method-experience hours, from snt-tc-1a-hours.json only. */
function sntHoursTable() {
  const rows = Object.keys(HOURS.classroom).map((m) => {
    const c = HOURS.classroom[m], o = HOURS.ojt[m];
    const cells = [c[0], o && o[0], c[1], o && o[1]];
    if (cells.some((v) => !/^\d+$/.test(String(v)))) throw new Error(`editorial-upgrades: snt-tc-1a-hours.json ${m} Level I/II hours must be numbers`);
    return `<tr><th scope="row">${esc(HOURS.methodNames[m] || m)}</th>${cells.map((v) => `<td>${v}</td>`).join('')}</tr>`;
  }).join('');
  return '<table><caption>SNT-TC-1A recommended minimum hours by method for Level I and Level II. Level II hours are in addition to Level I. The employer’s written practice sets the binding numbers.</caption>'
    + '<thead><tr><th scope="col">Method</th><th scope="col">Level I classroom training (hours)</th><th scope="col">Level I experience in the method (hours)</th><th scope="col">Level II classroom training (hours)</th><th scope="col">Level II experience in the method (hours)</th></tr></thead>'
    + `<tbody>${rows}</tbody></table>`;
}
// 2026-10-18 (training.md §5.13): figures for /blog/how-long-does-ndt-training-take, from the files that own them.
const num = (v, what) => { if (!/^\d+$/.test(String(v))) throw new Error(`editorial-upgrades: ${what} must be a number`); return Number(v).toLocaleString('en-US'); };
function packageHoursText() {
  const l1 = packageHours(HOURS, 0), l2 = packageHours(HOURS, 1);
  if (l1 == null || l2 == null) throw new Error('editorial-upgrades: five-method package hours missing');
  return `${num(l1, 'Level I package hours')} hours for Level I and ${num(l2, 'Level II package hours')} hours for Level II`;
}
const utExperienceText = () => `${num(HOURS.ojt.UT[0], 'UT Level I experience')} hours of experience in the method for Level I and a further ${num(HOURS.ojt.UT[1], 'UT Level II experience')} for Level II`;
function level3DaysText() {
  const e = ASNT_CERT.level3.eligibility;
  if (!Array.isArray(e) || !e.length) throw new Error('editorial-upgrades: asnt-certification level3.eligibility missing');
  return e.map((x, i) => `${i === 0 ? 'at least ' : i === e.length - 1 ? 'or ' : ''}${num(x.days, 'Level III days')} days ${x.short}`).join(', ');
}
const DATA_BLOCKS = { 'snt-tc-1a-hours-table': sntHoursTable, 'snt-tc-1a-package-hours': packageHoursText, 'snt-tc-1a-ut-experience': utExperienceText, 'asnt-level3-days': level3DaysText };
for (const [path, u] of Object.entries(base)) {
  if (!u.html || !u.html.includes('<!--data:')) continue;
  u.html = u.html.replace(/<!--data:([a-z0-9-]+)-->/g, (_, name) => {
    if (!DATA_BLOCKS[name]) throw new Error(`editorial-upgrades: ${path} uses unknown data block "${name}"`);
    return DATA_BLOCKS[name]();
  });
}

const practice = practiceTestUpgrades();
const USCONV = usConventionalUpgrades(), USIND = usIndustryUpgrades(), AUDITCWI = auditCwiUpgrades(), APITRAIN = apiTrainingUpgrades();
for (const p of Object.keys(USIND)) if (p in USCONV) throw new Error(`editorial-upgrades: ${p} is produced by both US city and US industry modules`);
for (const p of Object.keys(APITRAIN)) if (p in USCONV || p in USIND || p in AUDITCWI) throw new Error(`editorial-upgrades: ${p} is produced by the API training module and another module`);
for (const p of Object.keys(AUDITCWI)) if (p in USCONV || p in USIND) throw new Error(`editorial-upgrades: ${p} is produced by the audit/CWI module and a US NDT module`);
const PAGEUP = pageUpgrades();
for (const p of Object.keys(PAGEUP)) if (p in USCONV || p in USIND || p in AUDITCWI || p in APITRAIN || p in practice) throw new Error(`editorial-upgrades: ${p} is produced by page-upgrades-2026-12 and another module`);
const generated = { ...practice, ...asntCertificationUpgrade(ASNT_CERT, HOURS), ...USCONV, ...USIND, ...AUDITCWI, ...APITRAIN, ...PAGEUP };
for (const path of Object.keys(generated)) {
  if (base[path]) throw new Error(`editorial-upgrades: ${path} is in editorial-page-upgrades.json and is also generated; keep one source`);
}
if (Object.keys(practice).some((p) => p in asntCertificationUpgrade(ASNT_CERT, HOURS))) throw new Error('editorial-upgrades: a generated path is produced twice');

export const EDITORIAL_PAGE_UPGRADES = { ...base, ...generated };
