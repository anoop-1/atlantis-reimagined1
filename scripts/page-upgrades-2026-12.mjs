// Page upgrades — 2026-11-30 (CLAUDE.md §91).
//
// Owner, 2026-11-30: "need to increase US position for all products & services … further refine to get better CTR"
// and, the same day, "upgrading all the weak low quality content with high quality content 2000+ words". Answers the
// same day: inspection is on site only (customers do not send parts in); Atlantis does not supply CWIs (CWI is a
// training course only).
//
// Evidence: scripts/weak-page-scan.mjs → reports/weak-pages-2026-11-30.json. 4,601 of 6,839 sitemap pages carry under
// 2,000 words of their own; 286 of them earn 300+ impressions in 90 days (39% of the site's page impressions and
// clicks). The 202 /inspection/{asset}-inspection-services-{city} pages are name-swapped templates (median 539 words,
// ~0 own); 45 of them carry nearly all their US demand.
//
// One record per page: src/data/page-upgrades-2026-12/<path with / -> __>.json
//   { path, kind, title, description, h1, html, faq: [{q, a}], sources: [2+ URLs], queries: [..], reviewed: "YYYY-MM-DD" }
//   kind: "asset-city" (US asset × city inspection page) · "guide" (explainer / code / career article) ·
//         "service" (service, certification or course page) · "course" (a course page; with "create": true the page is new)
// New pages (create: true) also carry { breadcrumb: [[name, path], …], course: { name, hours } } and get a route,
// Course + BreadcrumbList JSON-LD and a sitemap entry from applyPageUpgradeRoutes.
// 2026-11-30 radiation safety training (owner): 40-hour self-paced online course for industrial radiographers and
// assistant radiographers, designed by an ASNT NDT Level III (RT) with field experience, videos, study material,
// quizzes and access to the Practical NDT radiography simulator; prepares for ASNT IRRSP and state radiographer
// exams. Atlantis is not accredited, approved or authorized by the NRC, any Agreement State, the CNSC or ASNT.
// A record goes live only when an independent fact reviewer has set "reviewed". Unreviewed drafts are validated but
// not built. The published <main> is the record (editorial upgrade, replace: true), so React and crawler HTML match,
// and FAQPage JSON-LD is rebuilt from the visible Q&A.
//
//   pageUpgrades()                     editorial upgrades for every reviewed record (merged in editorial-upgrades.mjs)
//   applyPageUpgradeRoutes(routes)     title/description/canonical; clears noindex/prune on upgraded pages
//   assertPageUpgradesClean(built)     build guard
//   node scripts/page-upgrades-2026-12.mjs [--check <file-or-path> …] [--dist dist]   writer self-check
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const UPGRADE_DIR = join(ROOT, 'src', 'data', 'page-upgrades-2026-12');
const SITE = 'https://atlantisndt.com';
export const upgradeKey = (p) => p.replace(/^\//, '').replace(/\//g, '__');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const textOf = (html) => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const wordCount = (html) => textOf(html).split(' ').filter((w) => /[A-Za-z0-9]/.test(w)).length;
const faqHtml = (faq) => (Array.isArray(faq) ? faq : []).map((f) => `<h3>${esc(f.q)}</h3><p>${f.a}</p>`).join('');

export function loadUpgradeRecords({ includeDrafts = false } = {}) {
  const out = new Map();
  if (!existsSync(UPGRADE_DIR)) return out;
  for (const f of readdirSync(UPGRADE_DIR).filter((n) => n.endsWith('.json') && !n.startsWith('_')).sort()) {
    const rec = JSON.parse(readFileSync(join(UPGRADE_DIR, f), 'utf8'));
    rec._file = f;
    if (!includeDrafts && !rec.reviewed) continue;
    out.set(rec.path, rec);
  }
  return out;
}

const KINDS = new Set(['asset-city', 'guide', 'service', 'course']);
const ALLOWED_TAGS = new Set(['p', 'h2', 'h3', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'caption', 'br']);
const EXTERNAL_OK = /^https:\/\/([a-z0-9-]+\.)*(gov|gc\.ca|canada\.ca|crcpd\.org|asme\.org|aws\.org|asnt\.org|api\.org|astm\.org|nationalboard\.org|iso\.org|ampp\.org|nfpa\.org|steeltank\.com|aisc\.org|onetonline\.org|bls\.gov|absa\.ca|tssa\.org|technicalsafetybc\.ca|gouv\.qc\.ca|tsask\.ca|csagroup\.org|gnb\.ca|novascotia\.ca|gov\.mb\.ca|gov\.sk\.ca|alberta\.ca|ontario\.ca|gov\.bc\.ca|cwbgroup\.org|aer\.ca|cer-rec\.gc\.ca)(\/|$)/i;
const NEG = /\b(not|n['’]t|never|no longer|without|instead of|rather than|nor|no|separate(ly)?|outside (this|the) scope)\b/i;
const sents = (t) => t.split(/(?<=[.!?])\s+(?=[A-Z0-9“"(])/);

// Claims banned outright (all kinds).
const FORBIDDEN = [
  ['Atlantis price', /\b(Atlantis|our|we)\b[^.]{0,60}(\$\s?\d|\bUSD\s?\d|\bday rate\b|\bhourly rate\b)/i],
  ['cheap/lowest cost', /\bcheap(est)?\b|\blowest cost\b/i],
  ['local presence', /\b(our|atlantis(?:['’]s)?)\s+(local\s+)?(office|lab|laboratory|facility|branch|warehouse|base|yard|depot|shop)\s+(in|at|near|outside)\b|\blocal (office|branch|crew|team)\b|\b(we are|atlantis is) based (in|out of)\b|\bheadquarter/i],
  ['time promise', /\b(same[- ]day|next[- ]day|24\/7|round[- ]the[- ]clock|rush service)\b|(report|results|turnaround|mobili[sz]\w*|arriv\w*|deliver\w*)[^.]{0,50}\bwithin\s+\d+/i],
  ['client claim', /\b(our clients|clients (include|such as)|trusted by|we have (worked|served) (for|with)|customers include|client list)\b/i],
  ['superlative', /\b(the best|#1|number one|top[- ]rated|premier|world[- ]class|industry[- ]leading|market[- ]leading|unmatched|unrivall?ed|leading provider)\b/i],
  ['guarantee', /\bguarantee/i],
  ['pass-rate claim', /\b\d{2,3}\s?% (first[- ]time )?pass/i],
  ['ET or advanced method in the founder list', /Level III in [^.]{0,60}\b(ET|eddy|PAUT|TOFD)\b/i],
  ['email other than info@', /[a-z0-9._-]+@(?!atlantisndt\.com)[a-z0-9-]+\.[a-z]{2,}/i],
];
// Claims allowed only negated (Atlantis does not …).
const NEGATED_ONLY = [
  ['offers radiography', /\b(we|atlantis|our (team|technicians|crews?))\b[^.]{0,60}\b(perform|offer|provide|carry out|conduct|shoot|expose|run)\w*\b[^.]{0,50}\b(radiograph\w*|RT|X-ray|gamma)\b/i],
  ['parts sent in / laboratory', /\b(send|ship|bring|drop off|mail)\w*\b[^.]{0,30}\b(parts|components|samples|castings|forgings)\b[^.]{0,30}\b(to (us|atlantis|our)|for testing)\b|\b(our|atlantis(?:['’]s)?) (lab|laboratory|test shop)\b|\bin[- ]house laboratory\b/i],
  ['supplies CWIs', /\b(we|atlantis|our)\b[^.]{0,50}\b(suppl\w*|provid\w*|staff\w*|furnish\w*|send\w*|deploy\w*|assign\w*)\b[^.]{0,40}\b(CWIs?|certified welding inspectors?)\b/i],
  ['inspector of record', /\b(we|atlantis)\b[^.]{0,40}\b(is|are|act as|serve as|become)\b[^.]{0,30}\b(authori[sz]ed inspector|inspector of record|authori[sz]ed inspection agency|AIA)\b/i],
  ['fitness-for-service / remaining life by Atlantis', /\b(we|atlantis|our)\b[^.]{0,50}\b(perform|calculat|determin|set|run|provid|offer)\w*\b[^.]{0,40}\b(fitness[- ]for[- ]service|FFS|API 579|remaining life)\b/i],
  ['in-line inspection', /\b(we|atlantis|our)\b[^.]{0,50}\b(run|operate|perform|provide|offer)\w*\b[^.]{0,40}\b(in-line inspection|ILI|smart pig\w*)\b/i],
  ['certifies people', /\b(we|atlantis)\b[^.]{0,30}\bcertif(y|ies)\b[^.]{0,40}\b(technicians|inspectors|personnel|you|candidates|welders)\b/i],
  ['accreditation held', /\b(we|atlantis|our)\b[^.]{0,40}\b(accredited|ISO\s?\/?\s?(IEC\s*)?170(20|25|24)|Nadcap|AS\s?9100)\b/i],
  ['airworthiness sign-off', /\b(we|atlantis|our)\b[^.]{0,50}\b(sign\w* off|approv\w*|return\w* to service|release\w*)\b[^.]{0,40}\b(airworth\w*|aircraft)\b/i],
];
// Advanced methods: asset-city and service pages are conventional (UT, MT, PT, VT); a mention must be negated or
// say the work is quoted separately. Guides may explain them.
const ADVANCED = /\b(PAUT|phased[- ]array|TOFD|time[- ]of[- ]flight|guided[- ]wave|LRUT|automated ultrasonic|AUT|MFL|magnetic flux leakage|eddy[- ]current|ACFM|acoustic emission|pulsed eddy|PEC|IRIS|digital radiography|computed radiography|thermograph\w*|TFM|full matrix)\b/i;
// UT thickness / corrosion mapping city pages (2026-12-14, CLAUDE.md §98): corrosion mapping by encoded or phased-array
// ultrasonic scanning is the page's own service, so those terms are allowed there; the other advanced methods are not.
const THK_ADVANCED = /\b(TOFD|time[- ]of[- ]flight|guided[- ]wave|LRUT|MFL|magnetic flux leakage|eddy[- ]current|ACFM|acoustic emission|pulsed eddy|PEC|IRIS|digital radiography|computed radiography|thermograph\w*|TFM|full matrix|drones?|crawlers?|robot\w*)\b/i;
const CODE_RE = /ISO 9712|EN 4179|NAS 410|ASNT 9712|ASME Section (I|III|V|VIII|IX)\b|ASME (B31\.\d+|BPVC)|Article \d+|ASTM [AE]\s?\d{2,4}|AWS D\d\.\d+|API (RP |Std |Spec )?\d{1,4}[A-Z]?|B31\.\d+|NBIC|NB-\d+|\d{1,2} CFR (Part )?\d+(\.\d+)?|STI SP\d+|SNT-TC-1A|CP-189|PHMSA|OSHA|EPA|NRC|CNSC|IRRSP|Agreement State|\d+ TAC|Adm\. Code|NUREG-\d+|SOR\/\d+-\d+|CSA [BZW]\d+(\.\d+)?|CAN\/CGSB-48\.9712|ABSA|TSSA|Technical Safety BC|RBQ|TSASK|AER|Canada Energy Regulator/g;

let _nas = null;
async function nasAllowed() { if (_nas) return _nas; const m = await import('../src/data/nas-410-clarification-2026-11.mjs'); _nas = m.isNas410Allowed; return _nas; }

/** Paths other modules own (a page has one source). */
export async function ownedElsewhere() {
  const out = new Map();
  const add = (paths, who) => { for (const p of paths) out.set(p, who); };
  const { editorialUpgrades } = await import('./seo-editorial-2026-09-12.mjs');
  add(Object.keys(editorialUpgrades).filter((p) => editorialUpgrades[p].replaceMain), 'seo-editorial-2026-09-12.mjs (replaceMain)');
  const { usConventionalUpgrades } = await import('./us-conventional-ndt-2026-11.mjs'); add(Object.keys(usConventionalUpgrades()), 'us-conventional-ndt-2026-11');
  const { usIndustryUpgrades } = await import('./us-industry-ndt-2026-11.mjs'); add(Object.keys(usIndustryUpgrades()), 'us-industry-ndt-2026-11');
  const { apiTrainingUpgrades } = await import('./api-training-2026-11.mjs'); add(Object.keys(apiTrainingUpgrades()), 'api-training-2026-11');
  const { auditCwiUpgrades } = await import('./audit-cwi-2026-11.mjs'); add(Object.keys(auditCwiUpgrades()), 'audit-cwi-2026-11');
  const base = JSON.parse(readFileSync(join(ROOT, 'src/data/editorial-page-upgrades.json'), 'utf8'));
  add(Object.keys(base).filter((p) => base[p] && base[p].replace), 'editorial-page-upgrades.json (replace)');
  const { INSPECTION_PATHS } = await import('../src/data/inspection-section/index.mjs'); add([...INSPECTION_PATHS], 'inspection section (React)');
  const { CONSULTING_PATHS } = await import('../src/data/consulting-section/index.mjs'); add([...CONSULTING_PATHS], 'consulting section (React)');
  add(['/', '/about', '/contact', '/training', '/training-usa', '/training-me', '/training-india', '/consulting', '/consulting-usa', '/erp', '/ndt-inspection-software',
    '/inspection-management-software', '/practical-ndt', '/digital-twins', '/digital-twin-reporting', '/inspection-services', '/ndt-training-online',
    '/consulting/ndt-consulting-level-iii', '/snt-tc-1a-eligibility', '/ndt-training-faq', '/asnt-certification'], 'interactive or one-source page');
  return out;
}

const norm = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const longSentences = (html) => sents(textOf(html)).map(norm).filter((s) => s.split(' ').length >= 10);
const shingles = (html, n = 8) => { const w = norm(textOf(html)).split(' '); const s = new Set(); for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' ')); return s; };
const jaccard = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i || 1); };

function builtSet(dist) {
  const d = dist || join(ROOT, 'dist');
  return { has: (p) => p === '/' || existsSync(join(d, p.replace(/^\//, ''), 'index.html')), dist: d };
}
function builtByUs(dist, p) {
  try { return readFileSync(join(dist, p.replace(/^\//, ''), 'index.html'), 'utf8').includes('data-page-upgrade="2026-12"'); } catch { return false; }
}

/** Problems for one record. */
export async function recordProblems(rec, { built, owned, createdPaths } = {}) {
  const errs = [];
  const w = rec.path || rec._file;
  const isNas = await nasAllowed();
  if (!rec.path || !rec.path.startsWith('/')) errs.push(`${w}: path missing`);
  if (rec._file && rec.path && rec._file !== `${upgradeKey(rec.path)}.json`) errs.push(`${w}: file must be named ${upgradeKey(rec.path)}.json`);
  if (!KINDS.has(rec.kind)) errs.push(`${w}: kind must be one of ${[...KINDS].join(', ')}`);
  if (owned && owned.has(rec.path)) errs.push(`${w}: this page's copy is owned by ${owned.get(rec.path)}; edit it there`);
  if (built && !rec.create && !built.has(rec.path)) errs.push(`${w}: page is not built`);
  // After a build the created page is in dist; it counts as "already exists" only if something else built it
  // (no page-upgrade marker), so the post-build --dist check passes on our own course pages (2026-11-30).
  if (rec.create && built && built.has(rec.path) && built.dist && !builtByUs(built.dist, rec.path)) errs.push(`${w}: create: true but the page already exists; drop create`);
  if (!Array.isArray(rec.sources) || rec.sources.filter((s) => /^https?:\/\//.test(s)).length < 2) errs.push(`${w}: list 2+ source URLs in "sources"`);
  if (!rec.title || rec.title.length < 30 || rec.title.length > 60) errs.push(`${w}: title length ${rec.title?.length} (30-60)`);
  if (!rec.description || rec.description.length < 140 || rec.description.length > 158) errs.push(`${w}: description length ${rec.description?.length} (140-158)`);
  if (!rec.h1 || rec.h1.length < 20 || rec.h1.length > 110) errs.push(`${w}: h1 length ${rec.h1?.length} (20-110)`);
  const html = String(rec.html || '');
  for (const m of html.matchAll(/<\/?([a-z0-9]+)\b[^>]*>/gi)) if (!ALLOWED_TAGS.has(m[1].toLowerCase())) errs.push(`${w}: tag <${m[1]}> not allowed`);
  if (/\sstyle=|\sclass=|\sid=|<script|<h1/i.test(html)) errs.push(`${w}: no style/class/id/script/h1 in html`);
  const faq = Array.isArray(rec.faq) ? rec.faq : [];
  const words = wordCount(html) + wordCount(faqHtml(faq));
  // Guides run long; course pages carry a state directory that grows as states ship (2026-11-30).
  const max = rec.kind === 'guide' ? 4200 : rec.kind === 'course' ? 3800 : 3400;
  if (words < 2050 || words > max) errs.push(`${w}: ${words} words (2,050-${max} for html + faq)`);
  const h2 = (html.match(/<h2[ >]/gi) || []).length;
  if (h2 < 6) errs.push(`${w}: ${h2} h2 (6+)`);
  if (faq.length < 6) errs.push(`${w}: ${faq.length} FAQ (6+)`);
  for (const f of faq) {
    if (!f.q || !/\?$/.test(String(f.q).trim())) errs.push(`${w}: FAQ question must end with "?": ${String(f.q).slice(0, 60)}`);
    if (wordCount(f.a) < 25) errs.push(`${w}: FAQ answer under 25 words: ${String(f.q).slice(0, 60)}`);
    if (/<(?!\/?(a|strong|em)\b)/i.test(String(f.a))) errs.push(`${w}: FAQ answer may only use <a>, <strong>, <em>`);
  }
  const all = textOf(`${rec.title} ${rec.description} ${rec.h1} ${html} ${faqHtml(faq)}`);
  for (const [label, re] of FORBIDDEN) { const m = all.match(re); if (m) errs.push(`${w}: ${label}: "${m[0]}"`); }
  for (const s of sents(all)) {
    for (const [label, re] of NEGATED_ONLY) {
      if (label === 'offers radiography' && /\b(train\w*|course|lesson|module|simulator|exam|study)\b/i.test(s)) continue;
      if (label === 'certifies people' && rec.topic === 'radiation-safety' && /\b(IRRSP|state|regulator|certifying entity|ASNT|CNSC)\b/.test(s)) continue;
      if (re.test(s) && !NEG.test(s)) errs.push(`${w}: ${label} (only allowed negated): "${s.slice(0, 130)}"`);
    }
    if (rec.topic === 'radiation-safety' && /\b(accredit\w*|approv\w*|authori[sz]\w*|recogni[sz]\w*|endors\w*|licensed|certified)\b[^.]{0,40}\b(by|from)\b[^.]{0,40}\b(NRC|Nuclear Regulatory|Agreement State|state|CNSC|Canadian Nuclear|ASNT|department|commission|regulator)\b/i.test(s) && /\b(Atlantis|we|our|this course|the course)\b/i.test(s) && !NEG.test(s)) errs.push(`${w}: regulator approval claim (Atlantis is not accredited, approved or authorized): "${s.slice(0, 130)}"`);
    if (rec.topic === 'radiation-safety' && /\b(NRC|state|CNSC|regulator)[- ](approved|accepted|recogni[sz]ed)\b/i.test(s) && !NEG.test(s)) errs.push(`${w}: "…-approved" wording: "${s.slice(0, 130)}"`);
    if (rec.topic === 'ut-thickness-city' || rec.topic === 'ca-inspection-city') { if (THK_ADVANCED.test(s) && !NEG.test(s)) errs.push(`${w}: advanced method other than corrosion mapping (negate it or say it is quoted separately): "${s.slice(0, 130)}"`); }
    else if (rec.kind !== 'guide' && rec.kind !== 'course' && ADVANCED.test(s) && !NEG.test(s)) errs.push(`${w}: advanced method on a conventional page (negate it or say it is quoted separately): "${s.slice(0, 130)}"`);
  }
  if (/NAS\s?410|NANDTB/i.test(all) && !isNas(rec.path)) errs.push(`${w}: NAS 410 named outside the clarification/documentation allowlist`);
  const codes = new Set((all.match(CODE_RE) || []).map((x) => x.replace(/\s+/g, ' ')));
  if (codes.size < 3) errs.push(`${w}: cite at least three distinct codes, standards or regulators (found ${[...codes].join(', ') || 'none'})`);
  // Links
  const internal = new Set();
  for (const m of (html + faqHtml(faq)).matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (/^https?:/i.test(href)) { if (!EXTERNAL_OK.test(href)) errs.push(`${w}: external link not on the allow list: ${href}`); continue; }
    if (href.startsWith('/contact')) { internal.add('/contact'); continue; }
    const p = href.split(/[?#]/)[0].replace(/\/$/, '') || '/';
    internal.add(p);
    if (p === rec.path) errs.push(`${w}: links to itself`);
    if (built && !built.has(p) && !(createdPaths && createdPaths.has(p))) errs.push(`${w}: link target not built: ${href}`);
  }
  if (internal.size < 6) errs.push(`${w}: ${internal.size} internal link targets (6+)`);
  // ERP guides (2026-12-12, CLAUDE.md §98): buyer guides around the ERP product pages at /erp/guides/{slug}.
  // US ERP demand is national and on software terms; no city pages. ERP copy carries no numerals except in
  // standards designations (§20.10), and states only features the product pages state.
  if (rec.topic === 'erp-guide') {
    if (!/^\/erp\/guides\/[a-z0-9-]+$/.test(rec.path || '')) errs.push(`${w}: ERP guides live at /erp/guides/{slug}`);
    if (rec.kind !== 'guide' || !rec.create) errs.push(`${w}: ERP guides are kind "guide" with "create": true`);
    if (!Array.isArray(rec.queries) || rec.queries.length < 3) errs.push(`${w}: list 3+ target search queries in "queries"`);
    const ERP_STD = /\b(?:API|ASNT|ASME|ASTM|AWS|ISO(?:\/IEC)?|IEC|EN|SNT-TC-|CP-|B31\.|NACE|AMPP|CFR|NBIC|QW-|Section|Article|Part|Clause|Form|AS)\s?[-A-Z0-9./]*\d[-A-Z0-9./:]*/g;
    const plain = `${rec.title} ${rec.description} ${rec.h1} ${all}`.replace(/&[a-z#0-9]+;/g, ' ').replace(ERP_STD, ' ');
    const dm = plain.match(/.{0,40}\d.{0,30}/);
    if (dm) errs.push(`${w}: numeral in ERP copy (only standards designations may carry digits): "${dm[0].trim()}"`);
    const erpLinks = [...internal].filter((p) => /^\/(erp(\/|$)|ndt-inspection-software|inspection-management-software|best-ndt-reporting-software-2026|asset-integrity-management-software|ndt-erp-solution|resources\/)/.test(p));
    if (erpLinks.length < 5) errs.push(`${w}: link 5+ ERP product, app, problem-guide or resource pages (found ${erpLinks.length})`);
    if (![...internal].some((p) => /^\/erp\/apps\//.test(p))) errs.push(`${w}: link at least one /erp/apps/ page`);
    if (/\b(SOC ?2|27001|AES-256|uptime|99\.\d|encrypt\w*|offline|Odoo|iOS|Android|native app|AI[- ]powered|blocks? (the )?(dispatch|assignment))\b/i.test(all)) errs.push(`${w}: unverified product claim (security, offline/mobile app, AI, dispatch blocking)`);
    for (const s of sents(all)) if (/\b(Atlantis|the platform|the software|the system|the ERP)\b/i.test(s) && /\b(calculat\w+|comput\w+)\b[^.]{0,60}\b(corrosion rate|remaining life|risk|RBI|interval|fitness)/i.test(s) && !NEG.test(s)) errs.push(`${w}: calculation claim: "${s.slice(0, 120)}"`);
  }
  // Training guides (2026-12-12, CLAUDE.md §96): new reference pages at /training-guides/{slug}.
  if (rec.topic === 'training-guide') {
    if (!/^\/training-guides\/[a-z0-9-]+$/.test(rec.path || '')) errs.push(`${w}: training guides live at /training-guides/{slug}`);
    if (rec.kind !== 'guide' || !rec.create) errs.push(`${w}: training guides are kind "guide" with "create": true`);
    if (!rec.cluster) errs.push(`${w}: training guides need a "cluster" (practical-exams, simulators, programs, certification, methods)`);
    if (!Array.isArray(rec.queries) || rec.queries.length < 3) errs.push(`${w}: list 3+ target search queries in "queries"`);
    if (!Array.isArray(rec.sources) || rec.sources.length < 3) errs.push(`${w}: training guides list 3+ sources`);
    const trainingLinks = [...internal].filter((p) => /^\/(training|ndt-level-[123]-training|asnt-level-iii-training|[a-z]+-testing-training|ultrasonic-testing-training|[a-z]{2}-level-[123]-training|ndt-training-online|ndt-training-usa|snt-tc-1a-eligibility|ndt-practice-tests|practical-ndt)(\/|$)/.test(p));
    if (trainingLinks.length < 3) errs.push(`${w}: link 3+ Atlantis training pages (found ${trainingLinks.length})`);
    const consultingLinks = [...internal].filter((p) => /^\/(consulting\/|ndt-written-practice-development)/.test(p));
    if (consultingLinks.length < 1) errs.push(`${w}: link at least one consulting page (written practice, Level III, programme set-up)`);
    if (/written practice/i.test(all) && !internal.has('/ndt-written-practice-development')) errs.push(`${w}: a guide that discusses the written practice links /ndt-written-practice-development`);
  }
  if (rec.topic === 'ut-thickness-city') {
    if (!/^\/ultrasonic-thickness-testing-[a-z0-9-]+$/.test(rec.path || '')) errs.push(`${w}: thickness city pages live at /ultrasonic-thickness-testing-{city}`);
    if (rec.kind !== 'asset-city' || !rec.create) errs.push(`${w}: thickness city pages are kind "asset-city" with "create": true`);
    if (!rec.service || !rec.service.area || !rec.service.state) errs.push(`${w}: needs service: { area: "City", state: "ST" }`);
    if (!Array.isArray(rec.industries) || rec.industries.length < 2) errs.push(`${w}: needs industries: [..] (2+ local industries the page is written for)`);
    if (!Array.isArray(rec.sources) || rec.sources.length < 4) errs.push(`${w}: needs sources: 4+ URLs read for the local and code facts`);
    if (!Array.isArray(rec.queries) || rec.queries.length < 4) errs.push(`${w}: needs queries: 4+ search phrases the page answers`);
    for (const [label, re] of [['ultrasonic thickness testing', /ultrasonic thickness (testing|measurement)/i], ['thickness gauging', /thickness gaug(ing|e)/i], ['thickness monitoring', /thickness monitoring|condition monitoring locations?|\bCMLs?\b/i],
      ['corrosion mapping', /corrosion mapping/i], ['corrosion scanning or C-scan', /corrosion scan(ning)?|C-scan/i], ['wall thickness', /wall thickness|remaining wall/i], ['ASTM E797', /ASTM E797/], ['the city name', new RegExp(String(rec.service?.area || 'x').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))]])
      if (!re.test(all)) errs.push(`${w}: must mention ${label}`);
    if (!/\bhas no (office|branch|shop|lab)[^.]{0,40}\bin\b/i.test(all)) errs.push(`${w}: say plainly "Atlantis has no office in {City}" (technicians travel to the site)`);
    if (/remaining[- ]life|retirement (date|thickness is)|next inspection (date|interval)/i.test(all) && !/(owner|inspector|engineer)[^.]{0,80}(calculat|decid|set|determin)|(calculat|decid|set|determin)[^.]{0,80}(owner|inspector|engineer)/i.test(all)) errs.push(`${w}: remaining life, retirement and intervals belong to the owner's inspector or engineer (say so)`);
    for (const need of ['/corrosion-mapping', '/ultrasonic-testing']) if (!internal.has(need)) errs.push(`${w}: link ${need}`);
    if (/radiograph|\bRT\b/i.test(all.replace(/Level III in UT, RT, MT, PT and VT/g, ''))) errs.push(`${w}: do not mention radiography on thickness pages (Atlantis does not offer it anywhere)`);
    if (/North Carolina/.test(all)) errs.push(`${w}: no North Carolina pages or mentions`);
  }
  // Florida inspection service pages (2026-12-14, CLAUDE.md §99): state-level pages for API 510/570/653 inspection support,
  // visual inspection, UT thickness / corrosion scanning and shipyard NDT. Navy, military and NASA sites are context only.
  if (rec.topic === 'fl-inspection') {
    const FL_PATHS = ['/ultrasonic-thickness-testing-florida', '/visual-inspection-florida', '/inspection/api-653-tank-inspection-florida', '/inspection/api-510-pressure-vessel-inspection-florida', '/inspection/api-570-piping-inspection-florida', '/inspection/shipyard-ndt-florida'];
    if (!FL_PATHS.includes(rec.path)) errs.push(`${w}: Florida inspection pages are ${FL_PATHS.join(', ')}`);
    if (rec.kind !== 'asset-city' || !rec.create) errs.push(`${w}: Florida inspection pages are kind "asset-city" with "create": true`);
    if (!rec.service || !rec.service.name || rec.service.area !== 'Florida') errs.push(`${w}: needs service: { name, area: "Florida", state: "FL" }`);
    if (!Array.isArray(rec.breadcrumb) || !rec.breadcrumb.length) errs.push(`${w}: needs a breadcrumb, e.g. [["Inspection", "/inspection"], ["Florida", "/inspection-services-florida"]]`);
    if (!Array.isArray(rec.sources) || rec.sources.length < 4) errs.push(`${w}: needs sources: 4+ URLs read for the local and code facts`);
    if (!Array.isArray(rec.queries) || rec.queries.length < 4) errs.push(`${w}: needs queries: 4+ search phrases the page answers`);
    if (!/Florida/.test(rec.title) || !/Florida/.test(rec.h1)) errs.push(`${w}: title and h1 name Florida`);
    const flCities = [...internal].filter((p) => /-(jacksonville|tampa|miami|orlando|pensacola|melbourne-florida|panama-city|fort-myers|fort-lauderdale|cape-canaveral|lakeland|daytona-beach|fort-walton-beach|west-palm-beach|fernandina-beach|bradenton|crystal-river)$/.test(p));
    if (flCities.length < 6) errs.push(`${w}: link 6+ Florida city pages (found ${flCities.length})`);
    if (/^\/inspection\/api-/.test(rec.path)) {
      if (!/authori[sz]ed inspector/i.test(all)) errs.push(`${w}: API pages name the owner's authorized inspector`);
      if (!/inspector of record/i.test(all)) errs.push(`${w}: API pages say the owner's authorized inspector stays inspector of record (Atlantis does the NDE)`);
    }
    if (rec.path === '/inspection/shipyard-ndt-florida' && !/\bdoes not\b[^.]{0,120}\bNavy\b/i.test(all)) errs.push(`${w}: say plainly that Atlantis does no Navy work and offers no Navy personnel qualifications or Navy-approved procedures`);
    for (const s of sents(all)) if (/radiograph|\bRT\b/.test(s) && !/Level III in UT, RT, MT, PT and VT/.test(s) && !NEG.test(s)) errs.push(`${w}: radiography only as something Atlantis does not perform: "${s.slice(0, 120)}"`);
    if (/North Carolina/.test(all)) errs.push(`${w}: no North Carolina mentions`);
  }
  // National US inspection owner pages (2026-12-18): one owner per national head term that had none
  // (GSC 28d to 2026-12-15: "pressure vessel inspection services/companies" 285 impr best on state pages,
  // "tank floor inspection" 214 + equipment 215, "external nde inspections" 337, no national page existed).
  if (rec.topic === 'us-inspection-national') {
    const NAT = { '/pressure-vessel-inspection-services': /^\/api-510-pressure-vessel-inspection-/, '/piping-inspection-services': /^\/api-570-piping-inspection-/,
      '/storage-tank-inspection-services': /^\/api-653-tank-inspection-/, '/tank-floor-inspection-services': /^\/api-653-tank-inspection-/, '/external-nde-inspection-services': /^\/api-(510-pressure-vessel|570-piping|653-tank)-inspection-/ };
    if (!NAT[rec.path]) errs.push(`${w}: national inspection pages are ${Object.keys(NAT).join(', ')}`);
    if (rec.kind !== 'asset-city' || !rec.create) errs.push(`${w}: national inspection pages are kind "asset-city" with "create": true`);
    if (!rec.service || !rec.service.name || rec.service.area !== 'United States') errs.push(`${w}: needs service: { name, area: "United States" }`);
    if (!Array.isArray(rec.breadcrumb) || !rec.breadcrumb.length) errs.push(`${w}: needs a breadcrumb, e.g. [["Inspection", "/inspection"]]`);
    if (!Array.isArray(rec.sources) || rec.sources.length < 4) errs.push(`${w}: needs sources: 4+ URLs read for the code and regulatory facts`);
    if (!Array.isArray(rec.queries) || rec.queries.length < 4) errs.push(`${w}: needs queries: 4+ search phrases the page answers`);
    if (NAT[rec.path]) { const st = [...internal].filter((x) => NAT[rec.path].test(x)); if (st.length < 6) errs.push(`${w}: link 6+ state pages of this family (found ${st.length})`); }
    if (!/authori[sz]ed inspector/i.test(all)) errs.push(`${w}: name the owner's authorized inspector`);
    if (!/inspector of record/i.test(all)) errs.push(`${w}: say the owner's authorized inspector stays inspector of record (Atlantis does the NDE)`);
    for (const s of sents(all)) if (/radiograph|\bRT\b/.test(s) && !/Level III in UT, RT, MT, PT and VT/.test(s) && !NEG.test(s)) errs.push(`${w}: radiography only as something Atlantis does not perform: "${s.slice(0, 120)}"`);
    if (/North Carolina/.test(all)) errs.push(`${w}: no North Carolina mentions`);
  }
  // Canadian UT / thickness / MT / PT city pages (2026-12-25, CLAUDE.md §109). Owner, 2026-12-24: Atlantis technicians
  // perform on-site UT, thickness, MT and PT inspection in Canada too. Atlantis has no office in Canada; technicians are
  // certified under the Atlantis written practice (ASNT SNT-TC-1A); where an owner, code or province asks for
  // CAN/CGSB-48.9712 certified personnel, the page says to confirm that at quote stage. No radiography (CNSC licensing).
  if (rec.topic === 'ca-inspection-city') {
    if (!/^\/(ndt-inspection-[a-z-]+|ultrasonic-testing-(calgary|edmonton|toronto|vancouver))$/.test(rec.path || '')) errs.push(`${w}: Canadian city pages live at /ndt-inspection-{city} (or upgrade /ultrasonic-testing-{calgary|edmonton|toronto|vancouver})`);
    if (rec.kind !== 'asset-city') errs.push(`${w}: Canadian city pages are kind "asset-city"`);
    if (/^\/ndt-inspection-/.test(rec.path || '') && !rec.create) errs.push(`${w}: new Canadian city pages need "create": true`);
    if (!rec.service || !rec.service.area || !rec.service.province) errs.push(`${w}: needs service: { area: "City", province: "AB" }`);
    if (!Array.isArray(rec.industries) || rec.industries.length < 2) errs.push(`${w}: needs industries: [..] (2+ local industries)`);
    if (!Array.isArray(rec.sources) || rec.sources.length < 4) errs.push(`${w}: needs sources: 4+ URLs read for the local and code facts`);
    if (!Array.isArray(rec.queries) || rec.queries.length < 4) errs.push(`${w}: needs queries: 4+ search phrases the page answers`);
    for (const [label, re] of [['Canada', /\bCanada\b/], ['ultrasonic testing', /ultrasonic (testing|inspection)/i], ['thickness gauging', /thickness (gaug(ing|e)|measurement|testing)/i], ['magnetic particle', /magnetic particle/i], ['penetrant', /penetrant/i], ['CAN/CGSB-48.9712', /CAN\/CGSB-48\.9712/], ['SNT-TC-1A', /SNT-TC-1A/], ['CSA B51', /CSA B51/], ['the city name', new RegExp(String(rec.service?.area || 'x').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))]])
      if (!re.test(all)) errs.push(`${w}: must mention ${label}`);
    if (!/\bhas no (office|branch|shop|lab)[^.]{0,40}\bin\b/i.test(all)) errs.push(`${w}: say plainly "Atlantis has no office in {City}" (technicians travel to the site)`);
    if (/remaining[- ]life|retirement (date|thickness is)|next inspection (date|interval)/i.test(all) && !/(owner|inspector|engineer)[^.]{0,80}(calculat|decid|set|determin)|(calculat|decid|set|determin)[^.]{0,80}(owner|inspector|engineer)/i.test(all)) errs.push(`${w}: remaining life, retirement and intervals belong to the owner's inspector or engineer (say so)`);
    for (const s2 of sents(all)) if (/radiograph|\bRT\b/.test(s2) && !/Level III in UT, RT, MT, PT and VT/.test(s2) && !NEG.test(s2)) errs.push(`${w}: radiography only as something Atlantis does not perform: "${s2.slice(0, 120)}"`);
    if (/\b(certified|approved|registered|accredited) (by|with) (ABSA|TSSA|Technical Safety BC|RBQ|TSASK|NRCan|CWB)\b/i.test(all.replace(/[^.]*\b(not|no|never)\b[^.]*\./gi, ''))) errs.push(`${w}: no provincial or NRCan/CWB approval claim for Atlantis`);
  }
  // Inspection technique guides (2026-12-25, CLAUDE.md §109): national how-it-is-done pages at /inspection-guides/{slug}.
  if (rec.topic === 'inspection-guide') {
    if (!/^\/inspection-guides\/[a-z0-9-]+$/.test(rec.path || '')) errs.push(`${w}: inspection guides live at /inspection-guides/{slug}`);
    if (rec.kind !== 'guide' || !rec.create) errs.push(`${w}: inspection guides are kind "guide" with "create": true`);
    if (!Array.isArray(rec.queries) || rec.queries.length < 3) errs.push(`${w}: list 3+ target search queries in "queries"`);
    if (!Array.isArray(rec.sources) || rec.sources.length < 3) errs.push(`${w}: inspection guides list 3+ sources`);
    const insp = [...internal].filter((p) => /^\/(ultrasonic-testing|magnetic-particle-testing|penetrant-testing|visual-testing|corrosion-mapping|ultrasonic-pipe-thickness-testing|ultrasonic-thickness-testing-|weld-inspection|inspection|pressure-vessel-inspection-services|storage-tank-inspection-services|tank-floor-inspection-services|external-nde-inspection-services|ultrasonic-weld-inspection|magnetic-particle-|penetrant-testing-|report-validation)/.test(p));
    if (insp.length < 4) errs.push(`${w}: link 4+ Atlantis inspection pages (found ${insp.length})`);
    if (!internal.has('/contact')) errs.push(`${w}: include one quote link to /contact?service=inspection&subject=…`);
    for (const s2 of sents(all)) if (/\b(we|atlantis|our)\b/i.test(s2) && /radiograph|\bRT\b/.test(s2) && !/Level III in UT, RT, MT, PT and VT/.test(s2) && !NEG.test(s2) && !/review|train|course|simulator/i.test(s2)) errs.push(`${w}: Atlantis does not perform radiography: "${s2.slice(0, 120)}"`);
    if (/North Carolina/.test(all)) errs.push(`${w}: no North Carolina mentions`);
  }
  // Guide on ASME Authorized Inspection Agencies (2026-12-18): "asme authorized inspection agency" 132 impr p23, no owner.
  if (rec.path === '/asme-authorized-inspection-agency-vs-ndt-contractor' && !/Atlantis (is not|isn['’]t) an? (ASME )?(Authorized Inspection Agency|AIA)/i.test(all)) errs.push(`${w}: say plainly that Atlantis is not an Authorized Inspection Agency`);
  if (rec.kind === 'asset-city') {
    if (!/mobili[sz]|travel(s|ling)? to (your|the) (site|plant|facility|yard|shop|mill|terminal|refinery|unit)/i.test(all)) errs.push(`${w}: state the delivery model (technicians mobilized / travel to your site)`);
    if (!/\bon[- ]site\b|\bat your (site|plant|facility)\b/i.test(all)) errs.push(`${w}: say the inspection is done on site`);
    if (rec.topic !== 'ca-inspection-city' && !/\b(United States|U\.S\.|US)\b/.test(all)) errs.push(`${w}: name the United States`);
    if (!internal.has('/contact')) errs.push(`${w}: include one in-text quote link to /contact?service=inspection&subject=…`);
    if (!/inspection-services-[a-z-]+/.test([...internal].join(' ')) && !((rec.topic === 'ut-thickness-city' || rec.topic === 'ca-inspection-city') && internal.has('/inspection-services'))) errs.push(`${w}: link the state or city inspection hub (/inspection-services-…)`);
    const method = [...internal].filter((p) => /^\/(ultrasonic|magnetic-particle|penetrant)-testing-[a-z-]+$/.test(p));
    if (method.length < 2) errs.push(`${w}: link 2+ US UT/MT/PT city or industry pages (found ${method.length})`);
  } else if (rec.kind === 'service' && rec.create) {
    if (!rec.service || !rec.service.area) errs.push(`${w}: new service pages need service: { name, area }`);
    if (!Array.isArray(rec.breadcrumb) || !rec.breadcrumb.length) errs.push(`${w}: new service pages need a breadcrumb, e.g. [["Consulting", "/consulting"]]`);
    if (!/\bremote(ly)?\b/i.test(all)) errs.push(`${w}: say the consulting work is remote, with a site visit only where needed`);
    if (!internal.has('/consulting/ndt-consulting-level-iii')) errs.push(`${w}: link the Level III consulting owner page /consulting/ndt-consulting-level-iii`);
    const product = [...internal].filter((p) => /^\/(consulting|ndt-written-practice-development|report-validation|inspection|ultrasonic-testing|magnetic-particle-testing|penetrant-testing|[a-z-]+-training|ndt-training-[a-z-]+)/.test(p));
    if (product.length < 6) errs.push(`${w}: link 6+ Atlantis consulting, inspection or training pages (found ${product.length})`);
  } else if (rec.kind === 'course') {
    if (!rec.course || !rec.course.name || !rec.course.hours) errs.push(`${w}: course pages need course: { name, hours }`);
    if (rec.topic === 'radiation-safety') {
      for (const [label, re] of [['40 hours', /\b40[- ]hours?\b/i], ['self-paced', /self-paced/i], ['online', /\bonline\b/i], ['simulator', /simulator/i], ['Level III', /Level III/], ['quizzes', /quiz/i], ['videos', /video/i]]) if (!re.test(all)) errs.push(`${w}: must mention ${label}`);
      if (!/\bnot (accredited|approved|authori[sz]ed)\b|\bis not (an? )?(accredited|approved|authori[sz]ed)\b/i.test(all)) errs.push(`${w}: state plainly that Atlantis is not accredited, approved or authorized by a regulator`);
      if (!/\bon-the-job\b|\bOJT\b/i.test(all)) errs.push(`${w}: explain that hands-on source work and on-the-job training happen under a licensee`);
    }
    if (!internal.has('/contact')) errs.push(`${w}: include an enquiry link to /contact?service=training&subject=…`);
    const product = [...internal].filter((p) => /^\/(training|radiation-safety-training|practical-ndt|radiographic-testing|rt-level-[123]-training|[a-z-]+-training|ndt-practice-tests|consulting|report-validation)/.test(p));
    if (product.length < 4) errs.push(`${w}: link 4+ Atlantis training pages (found ${product.length})`);
  } else {
    const product = [...internal].filter((p) => /^\/(training|ndt-level|asnt-level|[a-z]+-level-[123]-training|[a-z-]+-training|practical-ndt|consulting|inspection|erp|ndt-practice-tests|ultrasonic-testing|magnetic-particle-testing|penetrant-testing|visual-testing|report-validation|api-[0-9]+-training|aws-cwi-training|weld-inspection)/.test(p));
    if (product.length < 3) errs.push(`${w}: link 3+ Atlantis product or service pages (found ${product.length})`);
  }
  return errs;
}

/** Cross-record checks: shared long sentences and 8-word similarity, also against the US city and industry records. */
export async function crossProblems(records, focusPaths) {
  const errs = [];
  const pages = [];
  for (const rec of records) pages.push({ id: rec.path, own: true, s: longSentences(rec.html + faqHtml(rec.faq)), sh: shingles(rec.html + faqHtml(rec.faq)) });
  try {
    const { loadRecords: cityRecs } = await import('./us-conventional-validate.mjs');
    for (const [slug, rec] of Object.entries(cityRecs(null))) for (const [k, pg] of Object.entries(rec.pages || {})) pages.push({ id: `city:${slug}/${k}`, s: longSentences(String(pg.html || '') + faqHtml(pg.faq)) });
    const { loadRecords: indRecs } = await import('./us-industry-validate.mjs');
    for (const [slug, rec] of Object.entries(indRecs(null))) pages.push({ id: `industry:${slug}`, s: longSentences(String(rec.html || '') + faqHtml(rec.faq)) });
  } catch { /* the other modules validate themselves */ }
  const seen = new Map();
  for (const p of pages) for (const s of new Set(p.s)) { if (!seen.has(s)) seen.set(s, []); seen.get(s).push(p.id); }
  const focus = new Set(focusPaths);
  for (const [s, ids] of seen) if (ids.length > 1 && ids.some((id) => focus.has(id))) errs.push(`shared sentence on ${ids.slice(0, 3).join(', ')}: "${s.slice(0, 110)}"`);
  const own = pages.filter((p) => p.own);
  let maxSim = 0;
  for (let i = 0; i < own.length; i++) for (let j = i + 1; j < own.length; j++) {
    if (!focus.has(own[i].id) && !focus.has(own[j].id)) continue;
    const sim = jaccard(own[i].sh, own[j].sh); if (sim > maxSim) maxSim = sim;
    if (sim > 0.2) errs.push(`similar records ${own[i].id} ~ ${own[j].id}: 8-word Jaccard ${sim.toFixed(3)} (max 0.20)`);
  }
  return { errs, maxSim };
}

// ── Weak-product wave (2026-12-25): new ERP, digital twin, reporting, consulting, inspection and training pages ──
// Plan: scripts/weak-product-refine/new-pages.json. Each new page links others for the same product, and one or two
// owner pages per product carry the full list, so no new page ships without inbound links. Only reviewed records count.
const WAVE_PLAN = (() => { try { return JSON.parse(readFileSync(new URL('./weak-product-refine/new-pages.json', import.meta.url), 'utf8')).pages; } catch { return []; } })();
export const WAVE_HEAD = { erp: 'More on running an inspection company with ERP software', 'digital-twin': 'More on digital twins for inspection data', reporting: 'More on NDT reports and reporting software', consulting: 'More on NDT Level III consulting', inspection: 'More on planning and buying NDT inspection', training: 'More on NDT training for employers' };
export const WAVE_HUBS = { '/ndt-erp-usa': 'erp', '/erp/solutions': 'erp', '/digital-twin-reporting': 'digital-twin', '/digital-twins': 'digital-twin', '/ndt-inspection-software': 'reporting', '/best-ndt-reporting-software-2026': 'reporting', '/consulting/ndt-consulting-level-iii': 'consulting', '/consulting': 'consulting', '/inspection-services': 'inspection', '/training': 'training', '/ndt-training-usa': 'training' };
let waveCache = null;
export function waveRecords() {
  if (waveCache) return waveCache;
  const recs = loadUpgradeRecords();
  return (waveCache = WAVE_PLAN.map((r) => ({ ...r, rec: recs.get(r.path) })).filter((r) => r.rec && r.rec.create));
}
const waveList = (rows) => `<ul>${rows.map((r) => `<li><a href="${r.path}">${esc(r.rec.h1)}</a></li>`).join('')}</ul>`;
function waveRelatedHtml(rec) {
  const all = waveRecords();
  const me = all.find((r) => r.path === rec.path);
  if (!me) return '';
  const same = all.filter((r) => r.product === me.product);
  const i = same.findIndex((r) => r.path === rec.path);
  const rows = [];
  for (let k = 1; k < same.length && rows.length < 6; k++) rows.push(same[(i + k) % same.length]);
  return rows.length ? `<section data-wave-links="2026-12"><h2>${WAVE_HEAD[me.product]}</h2>${waveList(rows)}</section>` : '';
}
export const waveLinkStats = { hubs: 0, links: 0 };
export function applyWaveLinksRoute(route, built) {
  const product = route && WAVE_HUBS[route.path];
  if (!product || typeof route.bodyContent !== 'string' || !route.bodyContent.includes('</main>') || route.bodyContent.includes('data-wave-links=')) return route;
  const rows = waveRecords().filter((r) => r.product === product && (!built || built.has(r.path)));
  if (!rows.length) return route;
  const places = rows.filter((r) => r.kind === 'place');
  const rest = rows.filter((r) => r.kind !== 'place');
  const block = `<section data-wave-links="2026-12" data-keep-on-rewrite="wave-links"><h2>${WAVE_HEAD[product]}</h2>${rest.length ? waveList(rest) : ''}${places.length ? `<h3>By state, province and country</h3>${waveList(places)}` : ''}</section>`;
  route.bodyContent = route.bodyContent.replace('</main>', `${block}</main>`);
  waveLinkStats.hubs++; waveLinkStats.links += rows.length;
  return route;
}

export function upgradeMain(rec) {
  const faq = faqHtml(rec.faq);
  let cta = '';
  if (rec.kind === 'asset-city') {
    const subject = encodeURIComponent(`Inspection quote - ${rec.h1}`.slice(0, 120));
    cta = `<section data-page-upgrade-cta="2026-12"><h2>Request an inspection quote</h2><p>Send the asset list, drawings or the last inspection report, the code you inspect to, access and temperatures, and the site address. Inspection is done on site; we reply within one business day with the scope, the procedure and the next step.</p><p><a href="/contact?service=inspection&amp;subject=${subject}">Request an inspection quote</a> or email info@atlantisndt.com.</p></section>`;
  }
  if (rec.kind === 'course') {
    const subject = encodeURIComponent(`Course enquiry - ${rec.course?.name || rec.h1}`.slice(0, 120));
    cta = `<section data-page-upgrade-cta="2026-12"><h2>Enrol or ask about the course</h2><p>Tell us who the training is for (an individual or a crew), where they will work and which licence or state program applies. We reply within one business day with access details and fees for your region.</p><p><a href="/contact?service=training&amp;subject=${subject}">Ask about the course</a> or email info@atlantisndt.com.</p></section>`;
  }
  // New consulting city pages (create: true, kind service; 2026-12-11).
  if (rec.kind === 'service' && rec.create) {
    const subject = encodeURIComponent(`Level III consulting - ${rec.service?.area || rec.h1}`.slice(0, 120));
    cta = `<section data-page-upgrade-cta="2026-12"><h2>Talk to a Level III about your program</h2><p>Send your written practice, the procedures in use, the codes and customer specifications you work to, and what prompted the review (an audit, a new contract, a finding). The work is remote, with a site visit only where it is needed; we reply within one business day with a scope and the next step.</p><p><a href="/contact?service=consulting&amp;subject=${subject}">Ask for a Level III consulting quote</a> or email info@atlantisndt.com.</p></section>`;
  }
  if (rec.topic === 'erp-guide') {
    const subject = encodeURIComponent(`ERP demo - ${rec.h1}`.slice(0, 120));
    const others = [...loadUpgradeRecords().values()].filter((r) => r.topic === 'erp-guide' && r.path !== rec.path).sort((x, y) => x.path.localeCompare(y.path));
    const more = others.length ? `<section data-erp-guides="2026-12"><h2>More guides for inspection and testing companies</h2><ul>${others.map((r) => `<li><a href="${r.path}">${esc(r.h1)}</a></li>`).join('')}<li><a href="/erp/solutions">Problems the Atlantis ERP solves</a></li></ul></section>` : '';
    cta = `<section data-page-upgrade-cta="2026-12"><h2>See it with your own records</h2><p>Atlantis ERP is business software for inspection, testing and field service companies, configured to the way your company already works. Tell us how you track this today and what goes wrong; we reply within one business day and show the workflow on a demo. Demo and quote on request.</p><p><a href="/contact?service=erp&amp;subject=${subject}">Request an ERP demo</a> or email info@atlantisndt.com.</p></section>${more}`;
  }
  if (rec.topic === 'training-guide') {
    const subject = encodeURIComponent(`Training enquiry - ${rec.h1}`.slice(0, 120));
    cta = `<section data-page-upgrade-cta="2026-12"><h2>Train with an ASNT Level III</h2><p>Atlantis NDT theory is self-paced online with ASNT NDT Level III question-and-answer support, and practicals run in the Practical NDT simulator and in person at the employer's facility under a written practice built on ASNT SNT-TC-1A. Tell us who the training is for and which methods and levels you need; we reply within one business day.</p><p><a href="/contact?service=training&amp;subject=${subject}">Ask about NDT training</a> or email info@atlantisndt.com.</p></section>${relatedGuidesHtml(rec)}`;
  }
  if (rec.topic === 'inspection-guide') {
    const subject = encodeURIComponent(`Inspection quote - ${rec.h1}`.slice(0, 120));
    cta = `<section data-page-upgrade-cta="2026-12"><h2>Request an inspection quote</h2><p>Atlantis NDT technicians perform UT, thickness gauging, corrosion mapping, MT, PT and VT on site across the United States and Canada, under procedures approved by an ASNT NDT Level III in UT, RT, MT, PT and VT. Send the asset list, the code you inspect to and the last report; we reply within one business day with the scope, the procedure and the next step.</p><p><a href="/contact?service=inspection&amp;subject=${subject}">Request an inspection quote</a> or email info@atlantisndt.com.</p></section>${relatedInspectionGuidesHtml(rec)}`;
  }
  cta = waveRelatedHtml(rec) + cta;
  return `<h1>${esc(rec.h1)}</h1><div data-page-upgrade="2026-12">${rec.html}</div><h2>Frequently asked questions</h2>${faq}${cta}`;
}

// ── Training guides hub (2026-12-12, §96) ───────────────────────────────────
export const TRAINING_GUIDES_HUB = '/training-guides';
const CLUSTER_NAMES = { 'practical-exams': 'Practical and written examinations', simulators: 'Simulators, VR and practice', programs: 'Running a training program', certification: 'Certification rules and records', methods: 'Method training guides', aerospace: 'Aerospace schemes explained' };
const { isNas410Allowed: _isNasAllowedSync } = await import('../src/data/nas-410-clarification-2026-11.mjs');
function trainingGuideRecords() { return [...loadUpgradeRecords().values()].filter((r) => r.topic === 'training-guide').sort((a, b) => a.path.localeCompare(b.path)); }
function namesNas(r) { return /NAS\s?410/i.test(`${r.title} ${r.h1} ${r.description}`); }
function relatedGuidesHtml(rec) {
  const allowNas = _isNasAllowedSync ? _isNasAllowedSync(rec.path) : false;
  const others = trainingGuideRecords().filter((r) => r.path !== rec.path && (allowNas || !namesNas(r)));
  const same = others.filter((r) => r.cluster === rec.cluster);
  const pick = [...same, ...others.filter((r) => r.cluster !== rec.cluster)].slice(0, 6);
  const items = pick.map((r) => `<li><a href="${r.path}">${esc(r.h1)}</a></li>`).join('');
  return `<section data-training-guides="2026-12"><h2>More NDT training guides</h2>${items ? `<ul>${items}</ul>` : ''}<p><a href="${TRAINING_GUIDES_HUB}">All NDT training guides</a> · <a href="/training">NDT training courses</a></p></section>`;
}
export function trainingGuidesHubHtml() {
  const recs = trainingGuideRecords();
  const groups = {};
  for (const r of recs) (groups[r.cluster] ||= []).push(r);
  const sections = Object.keys(CLUSTER_NAMES).filter((k) => groups[k]).concat(Object.keys(groups).filter((k) => !CLUSTER_NAMES[k]))
    .map((k) => `<h2>${esc(CLUSTER_NAMES[k] || k)}</h2><ul>${groups[k].map((r) => `<li><a href="${r.path}"><strong>${esc(r.h1)}</strong></a>: ${esc(r.description)}</li>`).join('')}</ul>`).join('');
  return `<h1>NDT Training Guides: Practical Exams, Simulators and Training Programs</h1><div data-training-guides-hub="2026-12"><p>These guides explain how nondestructive testing training and certification work in practice: how practical examinations are run and graded under ASNT SNT-TC-1A, what simulator and virtual reality practice can and cannot count toward, how employers set up an internal training program and the written practice behind it, and how the aerospace schemes differ. Each guide is written for technicians, trainers, Level IIIs and quality managers, and each points to the code or standard it relies on.</p><p>Under ASNT SNT-TC-1A the employer certifies its own personnel through a written practice; a course or a guide certifies nobody. Where a guide touches your own program documents, the <a href="/ndt-written-practice-development">written practice development</a> and <a href="/consulting/ndt-consulting-level-iii">ASNT NDT Level III consulting</a> pages describe the help Atlantis offers. For courses, see <a href="/training">NDT training</a>, <a href="/ndt-level-1-training">Level 1</a>, <a href="/ndt-level-2-training">Level 2</a> and <a href="/asnt-level-iii-training">Level III preparation</a>.</p>${sections}</div>`;
}
const hubTitle = 'NDT Training Guides: Practical Exams and Programs';
const hubDescription = 'Guides to NDT training and certification: practical exams under SNT-TC-1A, simulator and VR practice, written practices and internal training programs.';

// ── Inspection technique guides hub (2026-12-25, §109) ──────────────────────
export const INSPECTION_GUIDES_HUB = '/inspection-guides';
const INSP_CLUSTERS = { thickness: 'UT thickness gauging and corrosion mapping', ut: 'Ultrasonic weld and plate testing', mt: 'Magnetic particle testing', pt: 'Liquid penetrant testing', planning: 'Planning and reporting inspections' };
function inspectionGuideRecords() { return [...loadUpgradeRecords().values()].filter((r) => r.topic === 'inspection-guide').sort((a, b) => a.path.localeCompare(b.path)); }
function relatedInspectionGuidesHtml(rec) {
  const others = inspectionGuideRecords().filter((r) => r.path !== rec.path);
  const pick = [...others.filter((r) => r.cluster === rec.cluster), ...others.filter((r) => r.cluster !== rec.cluster)].slice(0, 6);
  const items = pick.map((r) => `<li><a href="${r.path}">${esc(r.h1)}</a></li>`).join('');
  return `<section data-inspection-guides="2026-12"><h2>More NDT inspection guides</h2>${items ? `<ul>${items}</ul>` : ''}<p><a href="${INSPECTION_GUIDES_HUB}">All NDT inspection guides</a> · <a href="/ultrasonic-testing">Ultrasonic testing services</a> · <a href="/magnetic-particle-testing">Magnetic particle inspection</a> · <a href="/penetrant-testing">Penetrant testing</a></p></section>`;
}
export function inspectionGuidesHubHtml() {
  const recs = inspectionGuideRecords();
  const groups = {};
  for (const r of recs) (groups[r.cluster] ||= []).push(r);
  const sections = Object.keys(INSP_CLUSTERS).filter((k) => groups[k]).concat(Object.keys(groups).filter((k) => !INSP_CLUSTERS[k]))
    .map((k) => `<h2>${esc(INSP_CLUSTERS[k] || k)}</h2><ul>${groups[k].map((r) => `<li><a href="${r.path}"><strong>${esc(r.h1)}</strong></a>: ${esc(r.description)}</li>`).join('')}</ul>`).join('');
  return `<h1>NDT Inspection Guides: UT Thickness, Corrosion Mapping, MT and PT in Practice</h1><div data-inspection-guides-hub="2026-12"><p>These guides explain how conventional NDT inspection is actually done in the field: how a UT thickness reading is taken through paint or at temperature, how a corrosion mapping grid is chosen, how magnetic particle field direction and penetrant dwell are controlled, and what a report should record so the owner's inspector can use it. Each guide names the code or standard it relies on, says where a method stops working, and is written for inspectors, integrity engineers and quality managers.</p><p>Atlantis NDT technicians do this work on site across the United States and Canada. For a scope and a procedure, see <a href="/ultrasonic-testing">ultrasonic testing services</a>, <a href="/corrosion-mapping">corrosion mapping</a>, <a href="/ultrasonic-pipe-thickness-testing">pipe thickness surveys</a>, <a href="/magnetic-particle-testing">magnetic particle inspection</a> and <a href="/penetrant-testing">penetrant testing</a>, or <a href="/contact?service=inspection&amp;subject=Inspection%20quote">request a quote</a>.</p>${sections}</div>`;
}
const inspHubTitle = 'NDT Inspection Guides: UT Thickness, MT and PT';
const inspHubDescription = 'How UT thickness gauging, corrosion mapping, magnetic particle and penetrant inspection are done in the field, with the codes, limits and report contents.';

/** Editorial upgrades for every reviewed record. */
export function pageUpgrades() {
  const out = {};
  for (const [path, rec] of loadUpgradeRecords()) out[path] = { title: rec.title, description: rec.description, html: upgradeMain(rec), replace: true, faqSchema: true };
  if (trainingGuideRecords().length) out[TRAINING_GUIDES_HUB] = { title: hubTitle, description: hubDescription, html: trainingGuidesHubHtml(), replace: true };
  if (inspectionGuideRecords().length) out[INSPECTION_GUIDES_HUB] = { title: inspHubTitle, description: inspHubDescription, html: inspectionGuidesHubHtml(), replace: true };
  return out;
}

export const pageUpgradeStats = { applied: 0 };
/** Route-level: head fields and indexability (after every prune/noindex pass). */
const HEADER = '<header><nav aria-label="Main Navigation"><a href="/">Home</a><a href="/training">Training</a><a href="/inspection">Inspection</a><a href="/consulting">Consulting</a><a href="/contact">Contact</a></nav></header>';
function schemaFor(rec) {
  const url = SITE + rec.path;
  const out = [];
  if (rec.kind === 'course' && rec.course) out.push({ '@context': 'https://schema.org', '@type': 'Course', '@id': `${url}#course`, name: rec.course.name,
    description: rec.description, url, inLanguage: 'en', provider: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Atlantis NDT' },
    offers: { '@type': 'Offer', category: 'Paid', availability: 'https://schema.org/InStock' },
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${rec.course.hours}H` } });
  if (rec.topic === 'ut-thickness-city' && rec.service) out.push({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
    name: rec.h1, serviceType: 'Ultrasonic thickness testing and corrosion mapping', description: rec.description, url,
    provider: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Atlantis NDT' },
    areaServed: { '@type': 'City', name: `${rec.service.area}, ${rec.service.state}` } });
  if (rec.topic === 'fl-inspection' && rec.service) out.push({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
    name: rec.service.name, serviceType: rec.service.name, description: rec.description, url,
    provider: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Atlantis NDT' },
    areaServed: { '@type': 'State', name: 'Florida' } });
  if (rec.topic === 'us-inspection-national' && rec.service) out.push({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
    name: rec.service.name, serviceType: rec.service.name, description: rec.description, url,
    provider: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Atlantis NDT' },
    areaServed: { '@type': 'Country', name: 'United States' } });
  if (rec.kind === 'service' && rec.create && rec.service) out.push({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
    name: rec.service.name || rec.h1, serviceType: 'NDT Level III consulting', description: rec.description, url,
    provider: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Atlantis NDT' },
    ...(rec.service.area ? { areaServed: { '@type': 'City', name: rec.service.area } } : {}) });
  if (rec.topic === 'ca-inspection-city' && rec.service) out.push({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
    name: rec.h1, serviceType: 'Ultrasonic, thickness, magnetic particle and penetrant inspection', description: rec.description, url,
    provider: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Atlantis NDT' },
    areaServed: { '@type': 'City', name: `${rec.service.area}, ${rec.service.province}, Canada` } });
  if (rec.topic === 'training-guide' || rec.topic === 'erp-guide' || rec.topic === 'inspection-guide') out.push({ '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`, headline: rec.title,
    description: rec.description, url, inLanguage: 'en', datePublished: rec.reviewed, dateModified: rec.reviewed,
    author: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Atlantis NDT' },
    publisher: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Atlantis NDT' }, mainEntityOfPage: url });
  const crumbs = Array.isArray(rec.breadcrumb) && rec.breadcrumb.length ? rec.breadcrumb : rec.topic === 'ut-thickness-city' ? [['Inspection', '/inspection'], ['Corrosion mapping', '/corrosion-mapping']] : rec.topic === 'inspection-guide' ? [['Inspection', '/inspection'], ['NDT inspection guides', INSPECTION_GUIDES_HUB]] : rec.topic === 'ca-inspection-city' ? [['Inspection', '/inspection'], ['Canada', '/inspection-services-alberta']] : [['Training', '/training']];
  out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    ...crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 2, name, item: SITE + p })),
    { '@type': 'ListItem', position: crumbs.length + 2, name: rec.h1, item: url }] });
  return out;
}
export function applyPageUpgradeRoutes(routes) {
  const recs = loadUpgradeRecords();
  const have = new Set();
  for (const r of routes) {
    const rec = r && r.path && recs.get(r.path);
    if (!rec) continue;
    have.add(r.path);
    r.title = rec.title; r.description = rec.description; r.canonical = SITE + rec.path;
    r.noindex = false; r.noindexFollow = false; r.prunedByDemand = false;
    if (rec.create) { r.bodyContent = `  ${HEADER}\n  <main>${upgradeMain(rec)}</main>`; r.structuredData = schemaFor(rec); }
    pageUpgradeStats.applied++;
  }
  for (const rec of recs.values()) {
    if (!rec.create || have.has(rec.path)) continue;
    routes.push({ path: rec.path, title: rec.title, description: rec.description, canonical: SITE + rec.path,
      bodyContent: `  ${HEADER}\n  <main>${upgradeMain(rec)}</main>`, structuredData: schemaFor(rec), publishedAt: rec.reviewed || '2026-11-30' });
    pageUpgradeStats.applied++; pageUpgradeStats.created = (pageUpgradeStats.created || 0) + 1;
  }
  if (trainingGuideRecords().length && !routes.some((r) => r && r.path === TRAINING_GUIDES_HUB)) {
    routes.push({ path: TRAINING_GUIDES_HUB, title: hubTitle, description: hubDescription, canonical: SITE + TRAINING_GUIDES_HUB,
      bodyContent: `  ${HEADER}\n  <main>${trainingGuidesHubHtml()}</main>`, publishedAt: '2026-12-12',
      structuredData: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${SITE}${TRAINING_GUIDES_HUB}#page`, name: hubTitle, description: hubDescription, url: SITE + TRAINING_GUIDES_HUB },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Training', item: `${SITE}/training` }, { '@type': 'ListItem', position: 3, name: 'NDT training guides', item: SITE + TRAINING_GUIDES_HUB }] }] });
    pageUpgradeStats.hub = true;
  }
  if (inspectionGuideRecords().length && !routes.some((r) => r && r.path === INSPECTION_GUIDES_HUB)) {
    routes.push({ path: INSPECTION_GUIDES_HUB, title: inspHubTitle, description: inspHubDescription, canonical: SITE + INSPECTION_GUIDES_HUB,
      bodyContent: `  ${HEADER}\n  <main>${inspectionGuidesHubHtml()}</main>`, publishedAt: '2026-12-25',
      structuredData: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${SITE}${INSPECTION_GUIDES_HUB}#page`, name: inspHubTitle, description: inspHubDescription, url: SITE + INSPECTION_GUIDES_HUB },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Inspection', item: `${SITE}/inspection` }, { '@type': 'ListItem', position: 3, name: 'NDT inspection guides', item: SITE + INSPECTION_GUIDES_HUB }] }] });
    pageUpgradeStats.inspHub = true;
  }
  return pageUpgradeStats;
}

/**
 * UT thickness / corrosion mapping city pages (2026-12-14, CLAUDE.md §98): inbound links, applied in the write loop.
 *   - /corrosion-mapping and /ultrasonic-pipe-thickness-testing carry the by-city directory (grouped by state);
 *   - the city's UT, MT and PT pages and the state inspection hub link the city's thickness page.
 * Sections carry data-keep-on-rewrite so the editorial main rewrite keeps them (React shows the same main).
 */
const US_STATE = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', DC: 'District of Columbia' };
const THK_PREFIX = '/ultrasonic-thickness-testing-';
let thkCache = null;
function thicknessPages() {
  if (thkCache) return thkCache;
  const recs = [...loadUpgradeRecords().values()].filter((r) => r.topic === 'ut-thickness-city' && r.service);
  recs.sort((a, b) => (US_STATE[a.service.state] || '').localeCompare(US_STATE[b.service.state] || '') || a.service.area.localeCompare(b.service.area));
  const bySlug = new Map(recs.map((r) => [r.path.slice(THK_PREFIX.length), r]));
  const byState = new Map();
  for (const r of recs) { const k = US_STATE[r.service.state] || r.service.state; if (!byState.has(k)) byState.set(k, []); byState.get(k).push(r); }
  return (thkCache = { recs, bySlug, byState });
}
export const thicknessLinkStats = { directory: 0, city: 0, hub: 0 };
export function applyThicknessLinksRoute(route) {
  if (!route || !route.path || !route.bodyContent || !route.bodyContent.includes('</main>')) return route;
  const { recs, bySlug, byState } = thicknessPages();
  if (!recs.length || route.bodyContent.includes('data-thk-')) return route;
  let block = '';
  if (route.path === '/corrosion-mapping' || route.path === '/ultrasonic-pipe-thickness-testing') {
    const groups = [...byState].map(([st, list]) => `<h3>${esc(st)}</h3><ul>${list.map((r) => `<li><a href="${r.path}">${esc(r.service.area)}</a></li>`).join('')}</ul>`).join('');
    block = `<section data-keep-on-rewrite data-thk-directory="2026-12"><h2>Ultrasonic thickness testing and corrosion mapping by US city</h2><p>Thickness gauging, thickness monitoring surveys and corrosion mapping are done on site by technicians who travel to the plant, terminal, yard or vessel. Each city page covers the local assets, the codes that apply and what a quote needs.</p>${groups}</section>`;
    thicknessLinkStats.directory++;
  } else {
    const m = /^\/(?:ultrasonic|magnetic-particle|penetrant)-testing-([a-z0-9-]+)$/.exec(route.path);
    const hub = /^\/inspection-services-([a-z-]+)$/.exec(route.path);
    if (m && bySlug.has(m[1])) {
      const r = bySlug.get(m[1]);
      block = `<section data-keep-on-rewrite data-thk-link="2026-12"><h2>Thickness surveys and corrosion mapping in ${esc(r.service.area)}</h2><p>For condition monitoring location (CML) gauging, repeat thickness monitoring and corrosion scans on piping, vessels, tanks and hull or dock steel, see <a href="${r.path}">ultrasonic thickness testing and corrosion mapping in ${esc(r.service.area)}, ${esc(r.service.state)}</a>.</p></section>`;
      thicknessLinkStats.city++;
    } else if (hub) {
      const st = Object.values(US_STATE).find((n) => n.toLowerCase().replace(/ /g, '-') === hub[1]);
      const list = st && byState.get(st);
      if (list && list.length) {
        block = `<section data-keep-on-rewrite data-thk-link="2026-12"><h2>Ultrasonic thickness testing and corrosion mapping in ${esc(st)} by city</h2><ul>${list.map((r) => `<li><a href="${r.path}">Ultrasonic thickness testing in ${esc(r.service.area)}</a></li>`).join('')}</ul></section>`;
        thicknessLinkStats.hub++;
      }
    }
  }
  if (block) route.bodyContent = route.bodyContent.replace('</main>', `${block}</main>`);
  return route;
}

/** Build guard. */
export async function assertPageUpgradesClean(builtPaths) {
  const recs = [...loadUpgradeRecords().values()];
  const built = builtPaths && builtPaths.size ? builtPaths : null;
  const owned = await ownedElsewhere();
  const errs = [];
  const createdPaths = new Set(recs.filter((r) => r.create).map((r) => r.path));
  for (const rec of recs) errs.push(...await recordProblems(rec, { built, owned, createdPaths }));
  errs.push(...(await crossProblems(recs, recs.map((r) => r.path))).errs);
  if (errs.length) throw new Error(`page-upgrades-2026-12: ${errs.length} problem(s):\n  ${errs.slice(0, 40).join('\n  ')}`);
  return recs.length;
}

// CLI: writer self-check (drafts included).
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const di = args.indexOf('--dist');
  const built = builtSet(di >= 0 ? args[di + 1] : null);
  const ci = args.indexOf('--check');
  const all = [...loadUpgradeRecords({ includeDrafts: true }).values()];
  const want = ci >= 0 ? args.slice(ci + 1).filter((a) => !a.startsWith('--') && a !== (di >= 0 ? args[di + 1] : '')) : null;
  const focus = want ? all.filter((r) => want.some((x) => r.path === x || r._file === x || r._file === `${x}.json` || r._file === `${upgradeKey(x)}.json`)) : all;
  if (want && !focus.length) { console.error(`no record matches ${want.join(', ')}`); process.exit(1); }
  const owned = await ownedElsewhere();
  const errs = [];
  const createdPaths = new Set(all.filter((r) => r.create).map((r) => r.path));
  for (const rec of focus) errs.push(...await recordProblems(rec, { built, owned, createdPaths }));
  const { errs: cross, maxSim } = await crossProblems(all, focus.map((r) => r.path));
  errs.push(...cross);
  for (const rec of focus) console.log(`${rec.path}: ${wordCount(rec.html) + wordCount(faqHtml(rec.faq))} words, ${(rec.faq || []).length} FAQ, reviewed=${rec.reviewed || 'no'}`);
  if (errs.length) { console.error(errs.join('\n')); console.error(`\n✗ ${errs.length} problem(s)`); process.exit(1); }
  console.log(`✓ ${focus.length} record(s) pass · max 8-word similarity ${maxSim.toFixed(3)}`);
}

// ── Florida link block (2026-12-14, CLAUDE.md §99) ─────────────────────────
// Every Florida page and the Florida hubs list each other (src/data/florida-2026-12.mjs); unbuilt paths are skipped.
const { floridaPaths, floridaBlockHtml } = await import('../src/data/florida-2026-12.mjs');
export const floridaLinkStats = { pages: 0 };
let flCache = null;
export function applyFloridaLinksRoute(route, built) {
  if (!route || !route.path || typeof route.bodyContent !== 'string' || !route.bodyContent.includes('</main>') || route.bodyContent.includes('data-florida-links=')) return route;
  if (!flCache) { const thk = thicknessPages().byState.get('Florida') || []; flCache = { thk, paths: floridaPaths(thk) }; }
  if (!flCache.paths.has(route.path)) return route;
  const block = floridaBlockHtml(route.path, built, flCache.thk, esc);
  if (!block) return route;
  route.bodyContent = route.bodyContent.replace('</main>', `${block}</main>`);
  floridaLinkStats.pages++;
  return route;
}

// ── Canadian inspection pages: links between them and from the Canadian hubs (2026-12-25, §109) ──────────
export const canadaLinkStats = { pages: 0 };
const CA_HOSTS = /^\/(inspection-services-(alberta|ontario|manitoba|calgary)|api-(510-pressure-vessel|570-piping|653-tank)-inspection-(alberta|ontario)|(ultrasonic|magnetic-particle|penetrant)-testing-(calgary|edmonton|toronto|vancouver)|ndt-inspection-[a-z-]+)$/;
const CA_PROV = { AB: 'Alberta', BC: 'British Columbia', SK: 'Saskatchewan', MB: 'Manitoba', ON: 'Ontario', QC: 'Quebec', NB: 'New Brunswick', NS: 'Nova Scotia', NL: 'Newfoundland and Labrador', PE: 'Prince Edward Island' };
const CA_ORDER = ['BC', 'AB', 'SK', 'MB', 'ON', 'QC', 'NB', 'NS', 'NL', 'PE'];
export function applyCanadaLinksRoute(route, built) {
  if (!route || !route.path || typeof route.bodyContent !== 'string' || !route.bodyContent.includes('</main>') || route.bodyContent.includes('data-canada-inspection-links=')) return route;
  if (!CA_HOSTS.test(route.path)) return route;
  const recs = [...loadUpgradeRecords().values()].filter((r) => r.topic === 'ca-inspection-city' && r.service && r.path !== route.path && (!built || built.has(r.path)));
  if (!recs.length) return route;
  const groups = CA_ORDER.map((pv) => [pv, recs.filter((r) => r.service.province === pv).sort((a, b) => a.service.area.localeCompare(b.service.area))]).filter(([, l]) => l.length);
  const hubs = [['/inspection-services-alberta', 'NDT inspection in Alberta'], ['/inspection-services-ontario', 'NDT inspection in Ontario'], ['/inspection-services-manitoba', 'NDT inspection in Manitoba'], ['/inspection-guides', 'NDT inspection guides']].filter(([p]) => p !== route.path && (!built || built.has(p)));
  const block = `<section data-canada-inspection-links="2026-12" data-keep-on-rewrite="canada-inspection"><h2>UT, thickness, MT and PT inspection across Canada</h2><p>Atlantis NDT technicians travel to sites across Canada for ultrasonic testing, thickness gauging, corrosion mapping, magnetic particle and penetrant inspection. Pages by city:</p>${groups.map(([pv, l]) => `<h3>${esc(CA_PROV[pv] || pv)}</h3><ul>${l.map((r) => `<li><a href="${r.path}">${esc(r.service.area)}: UT, thickness, MT and PT inspection</a></li>`).join('')}</ul>`).join('')}${hubs.length ? `<p>${hubs.map(([p, t]) => `<a href="${p}">${t}</a>`).join(' · ')}</p>` : ''}</section>`;
  route.bodyContent = route.bodyContent.replace('</main>', `${block}</main>`);
  canadaLinkStats.pages++;
  return route;
}

// ── National US inspection owner pages: up-links from the state pages (2026-12-18) ─────────────────
// The 61 API 510/570/653 state pages had no national parent; Google was serving state pages for national
// head terms ("pressure vessel inspection companies" best p1 on /api-510-pressure-vessel-inspection-texas).
// Each state page now names its national owner with an exact anchor, so the national page can take the head term.
export const nationalInspectionLinkStats = { pages: 0 };
const NATIONAL_UPLINKS = [
  [/^\/api-510-pressure-vessel-inspection-/, [['/pressure-vessel-inspection-services', 'Pressure vessel inspection services across the United States'], ['/external-nde-inspection-services', 'External and on-stream NDE inspection']]],
  [/^\/api-570-piping-inspection-/, [['/piping-inspection-services', 'Piping inspection services across the United States'], ['/external-nde-inspection-services', 'External and on-stream NDE inspection']]],
  [/^\/api-653-tank-inspection-/, [['/storage-tank-inspection-services', 'Storage tank inspection services across the United States'], ['/tank-floor-inspection-services', 'Tank floor inspection services']]],
  [/^\/inspection-services-[a-z-]+$/, [['/pressure-vessel-inspection-services', 'Pressure vessel inspection services'], ['/piping-inspection-services', 'Piping inspection services'], ['/storage-tank-inspection-services', 'Storage tank inspection services'], ['/tank-floor-inspection-services', 'Tank floor inspection services']]],
];
export function applyNationalInspectionLinksRoute(route, built) {
  if (!route || !route.path || typeof route.bodyContent !== 'string' || !route.bodyContent.includes('</main>') || route.bodyContent.includes('data-national-inspection-links=')) return route;
  const hit = NATIONAL_UPLINKS.find(([re]) => re.test(route.path));
  if (!hit) return route;
  const links = hit[1].filter(([p]) => p !== route.path && (!built || built.has(p) || loadUpgradeRecords().has(p)));
  if (!links.length) return route;
  const block = `<section data-national-inspection-links="2026-12" data-keep-on-rewrite="national-inspection"><h2>National inspection services</h2><ul>${links.map(([p, t]) => `<li><a href="${p}">${esc(t)}</a></li>`).join('')}</ul></section>`;
  route.bodyContent = route.bodyContent.replace('</main>', `${block}</main>`);
  nationalInspectionLinkStats.pages++;
  return route;
}
