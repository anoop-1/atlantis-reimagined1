// Applies the reviewed article rewrites, page merges and hub pages to the satellites.
//   node scripts/satellite-upgrade/rewrites.mjs --check [site ...]   validate records only
//   node scripts/satellite-upgrade/rewrites.mjs                      write pages, redirects, indexes and sitemaps
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sites, products } from './catalog.mjs';
import { shouldIndex } from './search-policy.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const base = path.join(root, 'backlink-sites');
const dir = path.join(here, 'rewrites');
const bySlug = new Map(sites.map(site => [site.slug, site]));
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const only = args.filter(arg => !arg.startsWith('--'));
const mergeFile = path.join(here, 'merge-map.json');
const merges = fs.existsSync(mergeFile) ? JSON.parse(fs.readFileSync(mergeFile, 'utf8')) : {};

const strip = html => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
const words = text => text.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) || [];
const walk = folder => fs.readdirSync(folder, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(folder, entry.name)) : [path.join(folder, entry.name)]);
const pageExists = (site, route) => fs.existsSync(path.join(base, site, 'src/app', route, 'page.tsx'));
const allowedTags = new Set(['p', 'ul', 'ol', 'li', 'strong', 'em', 'h3', 'table', 'caption', 'thead', 'tbody', 'tr', 'th', 'td', 'sub', 'sup', 'a']);
const banned = [
  [/\batlantis\b/i, 'names the publisher'],
  [/[$€£]\s?\d|\b(?:USD|EUR|GBP|AED|SAR|INR)\s?\d/, 'price or money figure'],
  [/\b(?:guarantee[ds]?|world-class|industry-leading|number one|game-changer|comprehensive|crucial|in today's)\b/i, 'filler or superlative'],
  [/over a coffee|goal is not theory|working knowledge/i, 'old template text'],
  [/\b(?:Russia|Iran|Venezuela)n?\b/i, 'excluded country'],
  [/\b(?:we|our (?:team|crew|technicians|engineers))\b/i, 'first person'],
  [/\b(?:trusted by|case study|testimonial)\b/i, 'client claim'],
];

function load() {
  if (!fs.existsSync(dir)) return [];
  return walk(dir).filter(file => file.endsWith('.json')).map(file => ({ file, ...JSON.parse(fs.readFileSync(file, 'utf8')) }));
}

export function validate(records) {
  const sentences = new Map();
  const titles = new Map();
  const problems = new Map();
  for (const record of records) {
    const issues = [];
    const add = text => issues.push(text);
    const site = bySlug.get(record.site);
    if (!site) add('unknown site');
    if (!/^\/[a-z0-9/-]+$/.test(record.path || '')) add('bad path');
    const expected = path.join(dir, record.site || '', (record.path || '').slice(1).replace(/\//g, '__') + '.json');
    if (record.file !== expected) add('file name should be ' + path.relative(dir, expected));
    const length = (value, low, high, name) => { if (!value || value.length < low || value.length > high) add(`${name} is ${value ? value.length : 0} characters, needs ${low} to ${high}`); };
    length(record.title, 35, 65, 'title');
    length(record.description, 110, 160, 'description');
    if (!record.h1) add('missing h1');
    if (!products[record.offer]) add('unknown offer');
    if (!record.handoff) add('missing handoff');
    const summary = words(record.summary || '').length;
    if (summary < 35 || summary > 80) add(`summary is ${summary} words`);
    if ((record.sections || []).length < 7) add('fewer than 7 sections');
    if ((record.faq || []).length < 5) add('fewer than 5 FAQs');
    if ((record.references || []).length < 2) add('fewer than 2 references');
    for (const ref of record.references || []) if (!/^https:\/\//.test(ref.url || '') || !ref.label) add('bad reference ' + ref.url);
    const html = (record.sections || []).map(section => section.html).join('\n');
    const tables = (html.match(/<table/g) || []).length;
    if (tables < 1) add('no table');
    for (const match of html.matchAll(/<\/?([a-z0-9]+)([^>]*)>/gi)) {
      if (!allowedTags.has(match[1].toLowerCase())) add('tag not allowed: ' + match[1]);
      const link = /^a$/i.test(match[1]) && match[2].match(/href="([^"]*)"/);
      if (link && !link[1].startsWith('/')) add('external link in body: ' + link[1]);
    }
    for (const tag of allowedTags) {
      const open = (html.match(new RegExp(`<${tag}(?:\\s[^>]*)?>`, 'g')) || []).length;
      const close = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
      if (open !== close) add(`unbalanced <${tag}>`);
    }
    const links = [...html.matchAll(/href="(\/[^"#]*)/g)].map(match => match[1]).concat(record.related || []);
    for (const link of links) if (site && !pageExists(record.site, link) && !(merges[record.site] || {})[link]) add('link target does not exist: ' + link);
    if ((record.related || []).length < 2) add('fewer than 2 related pages');
    const body = [record.summary, ...(record.sections || []).flatMap(section => [section.heading, strip(section.html)]), ...(record.faq || []).flatMap(item => [item.q, item.a])].join('. ');
    record.words = words(body).length;
    if (record.words < 2000 || record.words > 3200) add(`${record.words} words, needs 2,000 to 2,900`);
    const everything = [record.title, record.description, record.h1, record.handoff, body].join(' ');
    for (const [pattern, reason] of banned) { const hit = everything.match(pattern); if (hit) add(`${reason}: "${hit[0]}"`); }
    const key = (record.title || '').toLowerCase();
    if (titles.has(key)) add('title also used by ' + titles.get(key)); else titles.set(key, record.path);
    const blocks = [record.summary, ...(record.sections || []).flatMap(section => section.html.split(/<\/(?:p|li|td|th|h3|caption)>/).map(strip)), ...(record.faq || []).map(item => item.a)];
    for (const sentence of blocks.flatMap(text => (text || '').split(/(?<=[.!?])\s+/))) {
      const tokens = words(sentence.toLowerCase());
      if (tokens.length < 10) continue;
      const id = tokens.join(' ');
      const owner = record.site + record.path;
      if (sentences.has(id) && sentences.get(id) !== owner) add(`sentence shared with ${sentences.get(id)}: "${sentence.slice(0, 80)}"`);
      else sentences.set(id, owner);
    }
    problems.set(record, issues);
  }
  return problems;
}

const literal = value => JSON.stringify(value, null, 2).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };

const hubs = JSON.parse(fs.readFileSync(path.join(here, 'hubs.json'), 'utf8'));

// Legacy pages named people who do not exist as authors, and a few quoted old prices.
function cleanLegacy(app) {
  for (const file of walk(app).filter(name => name.endsWith('.tsx'))) {
    const before = fs.readFileSync(file, 'utf8');
    let text = before
      .replace(/^\s*authors: \[[^\]]*\],\n/gm, '')
      .replace(/"author": \{\s*"@type": "Person",\s*"name": "[^"]*"\s*\}/g, '"author": {\n    "@type": "Organization",\n    "name": "Atlantis NDT",\n    "url": "https://atlantisndt.com"\n  }')
      .replace(/>By (?!Atlantis)[^<>]*?( &middot; | · )/g, '>Published by Atlantis NDT$1')
      .replace(/ \((?:Odoo apps, )?\$18,000\/yr all-in\)/g, '');
    if (text !== before) write(file, text);
  }
  for (const file of walk(app).filter(name => path.basename(name) === '_enriched-articles.tsx')) fs.rmSync(file);
}

const pageMeta = file => {
  const text = fs.readFileSync(file, 'utf8');
  const value = name => { const hit = text.match(new RegExp(`["']?${name}["']?:\\s*(?:\\{ absolute: )?("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')`)); return hit ? (hit[1][0] === '"' ? JSON.parse(hit[1]) : hit[1].slice(1, -1).replace(/\\'/g, "'")) : ''; };
  return { title: value('title'), description: value('description') };
};

function writeHub(site, app, own) {
  const hub = hubs[site.slug];
  const byPath = new Map(own.map(record => [record.path, record]));
  const folder = path.join(app, hub.path);
  const items = walk(folder).filter(file => file.endsWith('/page.tsx') && path.dirname(file) !== folder).map(file => {
    const href = '/' + path.relative(app, path.dirname(file)).split(path.sep).join('/');
    const record = byPath.get(href);
    let meta = record ? { title: record.h1, description: record.description } : pageMeta(file);
    if (!meta.title) meta = generated(site.slug, href) || meta;
    return { href, ...meta };
  }).filter(item => item.title && shouldIndex(site.slug, item.href)).sort((a, b) => Number(byPath.has(b.href)) - Number(byPath.has(a.href)) || a.title.localeCompare(b.title));
  const description = hub.intro.length > 158 ? hub.intro.slice(0, 158).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '') + '.' : hub.intro;
  write(path.join(app, '_guide-hub.tsx'), fs.readFileSync(path.join(here, 'hub.tsx.template'), 'utf8'));
  write(path.join(folder, 'page.tsx'), `// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '${'../'.repeat(hub.path.split('/').filter(Boolean).length)}_guide-hub';

const hub = ${literal({ ...hub, items })};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + ${JSON.stringify(site.name)} },
  description: ${JSON.stringify(description)},
  alternates: { canonical: ${JSON.stringify(site.domain + hub.path)} },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
`);
}

// Titles of the two generated guides that take their text from site data files.
function generated(slug, href) {
  const growth = JSON.parse(fs.readFileSync(path.join(here, 'growth-content.json'), 'utf8')).find(item => item.site === slug);
  if (growth && href === '/guides/' + growth.slug) return { title: growth.title, description: growth.description };
  const file = path.join(here, 'articles', slug + '.json');
  const article = fs.existsSync(file) && JSON.parse(fs.readFileSync(file, 'utf8'));
  return article && href === '/guides/' + article.slug ? { title: article.title, description: article.description } : null;
}

function apply(records) {
  const today = '2026-12-25';
  const component = fs.readFileSync(path.join(here, 'deep-article.tsx.template'), 'utf8');
  const totals = { pages: 0, redirects: 0 };
  for (const site of sites) {
    const app = path.join(base, site.slug, 'src/app');
    const own = records.filter(record => record.site === site.slug);
    write(path.join(app, 'satellite.css'), fs.readFileSync(path.join(here, 'site.css'), 'utf8'));
    if (own.length) write(path.join(app, '_deep-article.tsx'), component);
    for (const record of own) {
      const depth = record.path.split('/').filter(Boolean).length;
      const { file, words: count, queries, reviewed, ...article } = record;
      // Links to a merged page go straight to its destination; a link to the page itself becomes plain text.
      const target = href => (merges[site.slug] || {})[href] || href;
      article.sections = article.sections.map(section => ({ ...section, html: section.html.replace(/<a href="([^"#]*)(#[^"]*)?">([\s\S]*?)<\/a>/g, (all, href, hash, label) => target(href) === record.path ? label : `<a href="${target(href)}">${label}</a>`) }));
      article.related = [...new Set(article.related.map(target))].filter(href => href !== record.path);
      write(path.join(app, record.path, 'page.tsx'), `// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '${'../'.repeat(depth)}_deep-article';

const article = ${literal({ ...article, modified: reviewed || today })};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: ${JSON.stringify(site.domain + record.path)} },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: ${JSON.stringify(site.domain + record.path)}, type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
`);
      totals.pages++;
    }
    cleanLegacy(app);
    // Merged pages: remove the route, redirect it, and repoint every internal link.
    const map = merges[site.slug] || {};
    const vercelFile = path.join(base, site.slug, 'vercel.json');
    const vercel = JSON.parse(fs.readFileSync(vercelFile, 'utf8'));
    for (const [from, to] of Object.entries(map)) {
      if (map[to]) throw Error(`${site.slug}: redirect chain ${from} -> ${to}`);
      if (!pageExists(site.slug, to)) throw Error(`${site.slug}: merge target missing ${to}`);
      const page = path.join(app, from, 'page.tsx');
      if (fs.existsSync(page)) fs.rmSync(page);
      totals.redirects++;
    }
    if (Object.keys(map).length) vercel.redirects = Object.entries(map).map(([source, destination]) => ({ source, destination, permanent: true }));
    // Branch pushes must not use up the daily deployment allowance; only main publishes.
    vercel.git = { deploymentEnabled: { '**': false, main: true } };
    write(vercelFile, JSON.stringify(vercel, null, 2) + '\n');
    const moved = Object.entries(map);
    for (const file of walk(app).filter(name => /\.tsx?$/.test(name))) {
      const before = fs.readFileSync(file, 'utf8');
      let text = before;
      for (const [from, to] of moved) text = text.replaceAll(`href="${from}"`, `href="${to}"`).replaceAll(`href: '${from}'`, `href: '${to}'`).replaceAll(`"href": "${from}"`, `"href": "${to}"`);
      if (text !== before) write(file, text);
    }
    writeHub(site, app, own);
    // Library and sitemap follow the pages that exist.
    const indexFile = path.join(app, '_resource-index.ts');
    const listed = JSON.parse(fs.readFileSync(indexFile, 'utf8').match(/export const resources = ([\s\S]*?);\s*$/)[1]);
    const titles = new Map(own.map(record => [record.path, record.h1]));
    titles.set(hubs[site.slug].path, hubs[site.slug].h1);
    const seen = new Set();
    const resources = listed.filter(item => pageExists(site.slug, item.href) && !seen.has(item.href) && seen.add(item.href)).map(item => titles.has(item.href) ? { ...item, title: titles.get(item.href) } : item);
    write(indexFile, '// Generated from the page routes that exist on this site.\nexport const resources = ' + JSON.stringify(resources, null, 2) + ';\n');
    const routes = ['/', '/resource-library', ...resources.map(item => item.href)].filter(route => shouldIndex(site.slug, route)).sort();
    write(path.join(app, 'sitemap.ts'), `import type { MetadataRoute } from 'next';\nconst routes = ${JSON.stringify([...new Set(routes)], null, 2)};\nexport default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: ${JSON.stringify(site.domain)} + route })); }\n`);
  }
  console.log(JSON.stringify(totals));
}

const records = load();
const problems = validate(records);
let failed = 0;
for (const record of records) {
  if (only.length && !only.includes(record.site)) continue;
  const issues = problems.get(record);
  if (issues.length) failed++;
  if (checkOnly || issues.length) console.log(`${issues.length ? '✗' : '✓'} ${record.site}${record.path} (${record.words} words)${issues.map(issue => '\n    - ' + issue).join('')}`);
}
if (failed) process.exitCode = 1;
else if (!checkOnly) {
  const unreviewed = records.filter(record => !record.reviewed);
  if (unreviewed.length) console.log(`Skipping ${unreviewed.length} records that have no review date.`);
  apply(records.filter(record => record.reviewed));
}
