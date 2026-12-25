// Writes src/data/wave-links-2026-12.json: the reviewed new pages per product, read by WaveLinksBlock.tsx
// so the React owner pages show the same list the crawler HTML gets from applyWaveLinksRoute().
// Run after pages are reviewed: node scripts/weak-product-refine/build-links.mjs
import { writeFileSync } from 'node:fs';
import { WAVE_HEAD, WAVE_HUBS, waveRecords } from '../page-upgrades-2026-12.mjs';
const products = {};
for (const r of waveRecords()) (products[r.product] ??= []).push([r.path, r.rec.h1, r.kind === 'place' ? 1 : 0]);
writeFileSync(new URL('../../src/data/wave-links-2026-12.json', import.meta.url), JSON.stringify({ heads: WAVE_HEAD, hubs: WAVE_HUBS, products }) + '\n');
console.log(Object.entries(products).map(([k, v]) => `${k} ${v.length}`).join(' · '));
