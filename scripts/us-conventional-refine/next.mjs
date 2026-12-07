// Monday US UT/MT/PT city run helper (CLAUDE.md §93).
//
//   node scripts/us-conventional-refine/next.mjs [n]          list the next n queued cities (default 25)
//   node scripts/us-conventional-refine/next.mjs [n] --add    add them to _cities.json (isNew, no RT page) so writers can validate
//   node scripts/us-conventional-refine/next.mjs --prune      remove every city whose record is missing or not reviewed
//                                                             (run before the build; those cities stay queued)
//   node scripts/us-conventional-refine/next.mjs --done       drop queue entries whose city is live (in _cities.json with a reviewed record)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const CITIES_FILE = join(ROOT, 'src/data/us-conventional-ndt-2026-11/_cities.json');
const QUEUE_FILE = join(ROOT, 'scripts/us-conventional-refine/queue.json');
const recFile = (slug) => join(ROOT, 'src/data/us-conventional-ndt-2026-11', `${slug}.json`);
const reviewed = (slug) => existsSync(recFile(slug)) && !!JSON.parse(readFileSync(recFile(slug), 'utf8')).reviewed;

const args = process.argv.slice(2);
const n = Number(args.find((a) => /^\d+$/.test(a)) || 25);
const cities = JSON.parse(readFileSync(CITIES_FILE, 'utf8'));
const queue = JSON.parse(readFileSync(QUEUE_FILE, 'utf8'));
const have = new Set(cities.cities.map((c) => c.slug));
// Cities live before this system existed (2026-11-14 build) have no "reviewed" field and are never pruned.
const LEGACY = new Set(cities.cities.filter((c) => !c.weekly).map((c) => c.slug));

if (args.includes('--prune')) {
  const before = cities.cities.length;
  const dropped = cities.cities.filter((c) => c.weekly && !reviewed(c.slug)).map((c) => c.slug);
  cities.cities = cities.cities.filter((c) => !dropped.includes(c.slug));
  writeFileSync(CITIES_FILE, JSON.stringify(cities, null, 1));
  console.log(`pruned ${dropped.length} (${dropped.join(', ') || 'none'}); ${before} → ${cities.cities.length} cities`);
  process.exit(0);
}
if (args.includes('--done')) {
  const live = new Set(cities.cities.filter((c) => LEGACY.has(c.slug) || reviewed(c.slug)).map((c) => c.slug));
  const before = queue.cities.length;
  queue.cities = queue.cities.filter((q) => !live.has(q.slug));
  writeFileSync(QUEUE_FILE, JSON.stringify(queue, null, 1) + '\n');
  console.log(`queue ${before} → ${queue.cities.length}`);
  process.exit(0);
}

const next = queue.cities.filter((q) => !have.has(q.slug)).slice(0, n);
for (const q of next) console.log(`${q.slug.padEnd(28)} ${q.city}, ${q.st}  hub=${q.hub || '-'}  training=${q.training || '-'}  | ${q.hint}`);
console.log(`${next.length} of ${queue.cities.filter((q) => !have.has(q.slug)).length} queued cities`);
if (args.includes('--add')) {
  for (const q of next) cities.cities.push({ slug: q.slug, city: q.city, st: q.st, state: q.state, isNew: true, training: q.training, hub: q.hub, rt: false, weekly: true });
  writeFileSync(CITIES_FILE, JSON.stringify(cities, null, 1));
  console.log(`added ${next.length} to _cities.json (weekly: true; pruned before the build unless reviewed)`);
}
