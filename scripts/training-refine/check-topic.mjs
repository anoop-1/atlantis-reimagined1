// Dedupe check before adding a training guide topic (CLAUDE.md §96).
//   node scripts/training-refine/check-topic.mjs "ndt practical exam" ["another query" …]
// Lists built pages whose <title> or <h1> contains every significant word of the query. If a page already targets the
// query, either drop the topic or give the guide a clearly different angle and list that page in the topic's "owners".
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib.mjs';
const STOP = new Set(['ndt', 'the', 'a', 'an', 'of', 'for', 'and', 'to', 'in', 'how', 'what', 'is', 'on', 'vs', 'with', 'your', 'do', 'does']);
const dist = join(ROOT, 'dist');
if (!existsSync(dist)) { console.error('build first (dist/ missing)'); process.exit(2); }
const pages = [];
const walk = (d, rel) => { for (const n of readdirSync(d)) { const p = join(d, n); if (n === 'assets') continue; if (statSync(p).isDirectory()) walk(p, `${rel}/${n}`); else if (n === 'index.html') {
  const h = readFileSync(p, 'utf8'); const t = (h.match(/<title>([^<]*)/) || [])[1] || ''; const h1 = ((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<[^>]+>/g, '');
  if (!/noindex/.test(h.slice(0, 5000))) pages.push({ path: rel || '/', text: `${t} ${h1}`.toLowerCase() }); } } };
walk(dist, '');
for (const q of process.argv.slice(2)) {
  const words = q.toLowerCase().split(/[^a-z0-9-]+/).filter((w) => w && !STOP.has(w));
  const hits = pages.filter((p) => words.every((w) => p.text.includes(w.replace(/s$/, ''))));
  console.log(`"${q}" → ${hits.length} indexable page(s) already carry these words in title/H1${hits.length ? ':' : ''}`);
  for (const h of hits.slice(0, 12)) console.log(`   ${h.path}`);
}
