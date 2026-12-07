// Inspection-section depth (2026-12-07, CLAUDE.md §93).
//
// Owner, 2026-12-07: "so many products and services that we already offer lag with position and ranking, & CTR,
// lets focus on the weak ones and improve those", and every page must carry 2,000+ words of high-quality content.
// Evidence (GSC 28d to 2026-12-04): /inspection/ndt-inspection-services/conventional-ndt 1,018 words, position 13;
// /inspection/ndt-inspection-services 1,286 words, US position 73; /inspection/asset-integrity-services 753 words,
// position 62 (and it offered fitness-for-service, which Atlantis does not do); /inspection/turnarounds-shutdowns
// 1,166 words, position 29; /inspection/commissioning 724 words, position 19.
//
// These pages are rendered by the inspection-section model (React page + crawler, one source), so their depth lives
// here, one module per page: `export default { path, kind, title?, description?, h1?, intro?, highlights?, sections,
// codes?, deliverables?, industries?, faqs, related?, sources, queries, reviewed }`. Fields given replace the
// page's own fields (sections and faqs are replaced whole, so carry over what is still accurate). A module goes live
// only once an independent fact reviewer has set `reviewed`.
//
// Imported by the React page (src/pages/InspectionSection.tsx, a lazy route chunk) and the crawler
// (scripts/inspection-section-2026-10.mjs), never by the navigation, so the text stays out of the main bundle.
//   node scripts/inspection-depth-2026-12.mjs --check <path…> [--dist dist]   writer self-check
import conventionalNdt from './conventional-ndt.mjs';
import ndtInspectionServices from './ndt-inspection-services.mjs';
import assetIntegrityServices from './asset-integrity-services.mjs';
import turnaroundsShutdowns from './turnarounds-shutdowns.mjs';
import commissioning from './commissioning.mjs';

const ALL = [conventionalNdt, ndtInspectionServices, assetIntegrityServices, turnaroundsShutdowns, commissioning].filter(Boolean);

export const INSPECTION_DEPTH_DRAFTS = new Map(ALL.map((d) => [d.path, d]));
export const INSPECTION_DEPTH = new Map(ALL.filter((d) => d.reviewed).map((d) => [d.path, d]));

const FIELDS = ['title', 'description', 'h1', 'intro', 'highlights', 'sections', 'codes', 'deliverables', 'industries', 'faqs', 'related'];

/** The page with its depth module applied (reviewed modules only, unless another map is passed). */
export function withDepth(page, map = INSPECTION_DEPTH) {
  const d = page && map.get(page.path);
  if (!d) return page;
  const out = { ...page };
  for (const f of FIELDS) if (d[f] !== undefined) out[f] = d[f];
  return out;
}

/** A section model whose page() lookups return pages with depth applied. */
export function withDepthSection(section, map = INSPECTION_DEPTH) {
  return { ...section, page: (p) => withDepth(section.page(p), map) };
}
