// Next cities for the UT thickness / corrosion mapping pages (CLAUDE.md §98).
//   node scripts/us-thickness-refine/next.mjs [n]            next n cities with no record yet (plan order)
//   node scripts/us-thickness-refine/next.mjs --review [n]   records written but not yet reviewed
//   node scripts/us-thickness-refine/next.mjs --status       counts
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const plan = JSON.parse(readFileSync(join(HERE, 'plan.json'), 'utf8')).cities;
const file = (c) => join(HERE, '../../src/data/page-upgrades-2026-12', `ultrasonic-thickness-testing-${c.slug}.json`);
const state = (c) => { if (!existsSync(file(c))) return 'todo'; try { return JSON.parse(readFileSync(file(c), 'utf8')).reviewed ? 'done' : 'written'; } catch { return 'broken'; } };
const args = process.argv.slice(2);
const n = +(args.find((a) => /^\d+$/.test(a)) || 8);
const by = {}; for (const c of plan) (by[state(c)] ||= []).push(c);
if (args.includes('--status')) console.log(Object.fromEntries(Object.entries(by).map(([k, v]) => [k, v.length])), 'of', plan.length);
else if (args.includes('--review')) console.log((by.written || []).slice(0, n).map((c) => c.slug).join(' '));
else console.log((by.todo || []).slice(0, n).map((c) => `${c.slug} (${c.city}, ${c.st}: ${c.industries.join(', ')})`).join('\n'));
if (by.broken) console.error('broken JSON:', by.broken.map((c) => c.slug).join(' '));
