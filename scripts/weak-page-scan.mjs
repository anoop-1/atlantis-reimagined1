// Weak-page scan (2026-11-30). Owner, 2026-11-30: "how can we further improve by upgrading all the weak low quality
// content with high quality content 2000+ words".
//
// For every URL in the built sitemaps it measures the page's OWN words in <main>: the text is split into sentences,
// capitalised words (place and company names) and numbers are masked so name-swapped templates match, and a sentence
// that appears on 3+ pages counts as template. Own words = words in sentences found on at most 2 pages. The numbers are
// joined with 90-day GSC page data (all countries + the USA shape pull) so the upgrade list is ranked by demand.
//
// Inputs: dist/ (a fresh build) and scripts/seo-trends-raw/<date>/gsc-page-90.json + gsc-page-usa-90.json
// (written by scripts/seo-trends-pull.py). USA rows are SHAPE only (§31.2).
//
//   node scripts/weak-page-scan.mjs                         summary, latest raw pull, ./dist
//   node scripts/weak-page-scan.mjs --dist <dir> --raw <dir> --out reports/weak-pages-<date>.json --min 100
//
// The output lists pages under 2,000 own words with at least --min impressions in 90 days. 2,000 own words is the
// bar for guides, service, certification and city pages; it is the wrong bar for glossary definitions, calculators,
// report templates and contact/legal pages, which are flagged `shape: "not-a-2000-word-page"`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const DIST = arg('--dist', path.join(ROOT, 'dist'));
const RAWBASE = path.join(ROOT, 'scripts/seo-trends-raw');
const RAW = arg('--raw', fs.existsSync(RAWBASE) ? path.join(RAWBASE, fs.readdirSync(RAWBASE).filter((d) => fs.existsSync(path.join(RAWBASE, d, 'gsc-page-90.json'))).sort().pop() || '') : '');
const OUT = arg('--out', null);
const MIN = Number(arg('--min', 100));
const BAR = 2000;

const sm = fs.readdirSync(DIST).filter((f) => /^sitemap.*\.xml$/.test(f) && f !== 'sitemap-index.xml')
  .map((f) => fs.readFileSync(path.join(DIST, f), 'utf8')).join('\n');
const urls = [...new Set([...sm.matchAll(/<loc>https:\/\/atlantisndt\.com([^<]*)<\/loc>/g)].map((m) => m[1].replace(/\/$/, '') || '/'))];

const pages = {};
for (const p of urls) {
  const f = path.join(DIST, p.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8');
  const m = h.match(/<main[\s\S]*?<\/main>/);
  const html = (m ? m[0] : '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
  const t = html.replace(/<(p|li|h[1-6]|td|th|div|section|dt|dd|summary|figcaption|tr|br)\b[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/gi, ' ');
  const ss = t.split(/\n|(?<=[.!?])\s+(?=[A-Z])/).map((s) => s.replace(/\s+/g, ' ').trim()).filter((s) => s.split(' ').length >= 6)
    .map((s) => {
      const toks = s.split(' ');
      return { m: toks.map((w, i) => (i > 0 && /^[A-Z][a-z]/.test(w) ? 'X' : /\d/.test(w) ? '9' : w.toLowerCase())).join(' '),
        w: toks.filter((x) => /[A-Za-z0-9]/.test(x)).length };
    });
  pages[p] = { ss, title: (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '' };
}
const freq = new Map();
for (const { ss } of Object.values(pages)) for (const m of new Set(ss.map((x) => x.m))) freq.set(m, (freq.get(m) || 0) + 1);

const sumPages = (file) => {
  const o = {};
  if (!RAW || !fs.existsSync(path.join(RAW, file))) return o;
  for (const r of JSON.parse(fs.readFileSync(path.join(RAW, file), 'utf8'))) {
    const k = new URL(r.page).pathname.replace(/\/$/, '') || '/'; // trailing-slash variants are SUMMED (§21.8)
    const a = (o[k] ||= { c: 0, i: 0, pw: 0 }); a.c += r.clicks; a.i += r.impressions; a.pw += r.position * r.impressions;
  }
  for (const a of Object.values(o)) a.pos = a.i ? +(a.pw / a.i).toFixed(1) : null;
  return o;
};
const g = sumPages('gsc-page-90.json');
const u = sumPages('gsc-page-usa-90.json');

const NOT_LONGFORM = /^\/(glossary|tools|ndt-report-templates|contact|about|privacy-policy|careers|brochure|faq)(\/|$)|^\/resources\/.*template|^\/$/;
const rows = Object.entries(pages).map(([p, { ss, title }]) => {
  let total = 0, own = 0;
  for (const x of ss) { total += x.w; if (freq.get(x.m) <= 2) own += x.w; }
  return { path: p, title, own, total, impr90: g[p]?.i || 0, clicks90: g[p]?.c || 0, pos90: g[p]?.pos ?? null,
    usImpr90: u[p]?.i || 0, usPos90: u[p]?.pos ?? null, shape: NOT_LONGFORM.test(p) ? 'not-a-2000-word-page' : 'longform' };
});

const weak = rows.filter((r) => r.own < BAR);
const imp = (a) => a.reduce((s, r) => s + r.impr90, 0);
console.log(`sitemap pages measured: ${rows.length} · under ${BAR} own words: ${weak.length} · GSC raw: ${RAW || 'none'}`);
for (const [lo, hi] of [[1000, Infinity], [300, 999], [100, 299], [1, 99]]) {
  const t = weak.filter((r) => r.impr90 >= lo && r.impr90 <= hi);
  console.log(`  ${lo}${hi === Infinity ? '+' : '-' + hi} impressions/90d: ${t.length} pages (${t.filter((r) => r.shape === 'longform').length} longform), ${imp(t)} impressions`);
}
console.log(`  zero impressions: ${weak.filter((r) => !r.impr90).length} pages`);
if (OUT) {
  const list = weak.filter((r) => r.impr90 >= MIN).sort((a, b) => b.impr90 - a.impr90);
  fs.writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString().slice(0, 10), bar: BAR, min: MIN, gscRaw: path.basename(RAW || ''), pages: list }, null, 1) + '\n');
  console.log(`wrote ${OUT} (${list.length} pages)`);
}
