// "Also searched as" section in the crawler HTML of US city/state training, consulting, UT/MT/PT and inspection
// hub pages (CLAUDE.md §98, 2026-12-12). Copy, evidence and rules: src/data/search-terms-2026-12.mjs.
// React: src/components/SearchTermsBlock.tsx (slot "terms:"). Inserted before </main>; kept through rewrites.
import { searchTermsFor, searchTermsHtml, SEARCH_TERMS_PATHS } from '../src/data/search-terms-2026-12.mjs';
export const searchTermsStats = { pages: 0 };
const BLOCK_RE = /<section data-search-terms="2026-12"[\s\S]*?<\/section>/g;
export function applySearchTerms(route) {
  if (!route || typeof route.bodyContent !== 'string' || route.noindex) return route;
  const b = searchTermsFor(route.path);
  if (!b) return route;
  let body = route.bodyContent.replace(BLOCK_RE, '');
  const i = body.lastIndexOf('</main>');
  const html = searchTermsHtml(b);
  body = i >= 0 ? body.slice(0, i) + html + body.slice(i) : body + html;
  searchTermsStats.pages++;
  return { ...route, bodyContent: body };
}
/** Build guard: link targets built; no price, presence, radiography-offer or advanced-method wording. */
export function assertSearchTermsClean(builtPaths) {
  const problems = [];
  for (const p of SEARCH_TERMS_PATHS) {
    const b = searchTermsFor(p); const text = `${b.h} ${b.p}`;
    for (const [t] of b.links) if (builtPaths && !builtPaths.has(t)) problems.push(`${p}: link ${t} not built`);
    if (/[$£€₹]\s?\d|\bprice|\bfee\b|\bdiscount|affordable/i.test(text)) problems.push(`${p}: price wording`);
    if (/\b(our|an Atlantis) (office|classroom|lab|branch|training cent)/i.test(text)) problems.push(`${p}: presence wording`);
    if (/PAUT|phased array|TOFD|guided wave|eddy current|NAS 410|ISO 9712|best|leading|#1|guarantee/i.test(text)) problems.push(`${p}: banned term`);
    if (b.links.length < 3) problems.push(`${p}: fewer than 3 links`);
    if (text.split(/\s+/).length > 170) problems.push(`${p}: too long`);
  }
  if (problems.length) throw new Error(`search-terms: ${problems.length} problem(s):\n  ${problems.slice(0, 30).join('\n  ')}`);
  console.log(`🔎 Search-terms section 2026-12-12: ${SEARCH_TERMS_PATHS.length} pages planned, guard PASS`);
}
