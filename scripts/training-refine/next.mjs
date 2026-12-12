// Today's work for the daily US training refinement run (RUNBOOK.md).
//   node scripts/training-refine/next.mjs [--sections 3] [--cities 1] [--guides 9]
// 2026-12-12 (§96): --guides lists the next training guide topics from guides-queue.json whose record is missing or
// not yet reviewed (an unreviewed draft from a stopped run is listed first, so the next run finishes it).
// Prints the next pending sections (pages with no geo-depth record yet, highest US impressions first) and the next
// candidate cities (not yet in src/data/na-training-2026-11/_manifest.json), plus how much of the queue is left.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib.mjs';
const { geoDepthKey } = await import(join(ROOT, 'scripts/geo-depth-2026-10.mjs'));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? Number(process.argv[i + 1]) : d; };
const q = JSON.parse(readFileSync(join(ROOT, 'scripts/training-refine/queue.json'), 'utf8'));
const manifest = JSON.parse(readFileSync(join(ROOT, 'src/data/na-training-2026-11/_manifest.json'), 'utf8')).cities;
const sections = q.sections.filter((s) => !existsSync(join(ROOT, 'src/data/geo-depth-2026-10', geoDepthKey(s.path) + '.json')));
const cities = q.cities.filter((c) => !manifest[c.slug] && !existsSync(join(ROOT, 'dist', `ndt-training-${c.slug}`)));
const gq = existsSync(join(ROOT, 'scripts/training-refine/guides-queue.json')) ? JSON.parse(readFileSync(join(ROOT, 'scripts/training-refine/guides-queue.json'), 'utf8')).guides : [];
const recFile = (slug) => join(ROOT, 'src/data/page-upgrades-2026-12', `training-guides__${slug}.json`);
const guideState = (g) => { const f = recFile(g.slug); if (!existsSync(f)) return 'new'; try { return JSON.parse(readFileSync(f, 'utf8')).reviewed ? 'done' : 'draft'; } catch { return 'draft'; } };
const pendingGuides = gq.map((g) => ({ ...g, state: guideState(g), path: `/training-guides/${g.slug}` })).filter((g) => g.state !== 'done')
  .sort((a, b) => (a.state === 'draft' ? 0 : 1) - (b.state === 'draft' ? 0 : 1));
const out = { sections: sections.slice(0, arg('--sections', 3)), cities: cities.slice(0, arg('--cities', 1)), guides: pendingGuides.slice(0, arg('--guides', 0)),
  remaining: { sections: sections.length, cities: cities.length, guides: pendingGuides.length } };
console.log(JSON.stringify(out, null, 1));
