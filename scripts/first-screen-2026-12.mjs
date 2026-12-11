// First-screen offer line — crawler side (CLAUDE.md §95, 2026-12-11).
// Data and copy: src/data/first-screen-2026-12.mjs (one source for React and crawler).
// Applied in seo-release after every main rewrite (editorial pass, replaceMain), so the line stays in the first
// screen of the published page: straight after the first paragraph that follows the H1 (or after the H1).
//
//   applyFirstScreen($, path)            cheerio page → inserts the line (idempotent)
//   assertFirstScreenClean(pagesMap)     every listed path is built and every link target is built
import { FIRST_SCREEN_LINES, firstScreenHtml } from '../src/data/first-screen-2026-12.mjs';

export const firstScreenStats = { applied: 0, missing: [] };

export function applyFirstScreen($, path) {
  const html = firstScreenHtml(path);
  if (!html) return false;
  $('[data-first-screen]').remove();
  const main = $('main').first();
  if (!main.length) return false;
  const h1 = main.find('h1').first();
  if (!h1.length) { main.prepend(html); firstScreenStats.applied++; return true; }
  let seen = false, anchor = null;
  main.find('h1, p').each((_, el) => {
    if (anchor) return false;
    if (el === h1[0]) { seen = true; return undefined; }
    if (seen && el.name === 'p' && $(el).text().trim().length > 40) anchor = $(el);
    return undefined;
  });
  (anchor || h1).after(html);
  firstScreenStats.applied++;
  return true;
}

export function assertFirstScreenClean(pages) {
  const errs = [];
  for (const [path, line] of Object.entries(FIRST_SCREEN_LINES)) {
    if (!pages.has(path)) errs.push(`listed page not built: ${path}`);
    for (const m of line.matchAll(/href="([^"]+)"/g)) {
      const t = m[1].replace(/&amp;/g, '&').split(/[?#]/)[0];
      if (t === '/contact') continue;
      if (!pages.has(t)) errs.push(`${path}: link target not built: ${t}`);
    }
    if (/\$\s?\d|\bUSD\b|\bprice|\bfee\b|\bfees\b|discount|guarantee|same[- ]day|next[- ]day|\bbest\b|\bleading\b/i.test(line)) errs.push(`${path}: forbidden wording`);
  }
  if (errs.length) throw new Error(`first-screen-2026-12: ${errs.length} problem(s):\n  ${errs.slice(0, 30).join('\n  ')}`);
  return Object.keys(FIRST_SCREEN_LINES).length;
}

// 2026-12-11 (§95): link a city's Level III consulting page from its US UT/MT/PT pages. Consulting city pages had almost
// no inbound links (Toledo: one). Runs in seo-release, where the full built page set is known.
const US_METHOD_CITY = /^\/(ultrasonic|magnetic-particle|penetrant)-testing-([a-z0-9-]+)$/;
export const consultingLinkStats = { applied: 0 };
export function applyConsultingCityLink($, path, pages) {
  const m = path.match(US_METHOD_CITY);
  if (!m) return false;
  const target = `/consulting/ndt-consulting-${m[2]}`;
  if (!pages.has(target)) return false;
  const ul = $('section[data-usconv-related] ul').first();
  if (!ul.length || ul.find(`a[href="${target}"]`).length) return false;
  const city = $('section[data-usconv-related] h2').first().text().replace(/^Inspection and training around\s*/, '').trim();
  if (!city) return false;
  ul.append(`<li><a href="${target}">NDT Level III consulting in ${city}</a></li>`);
  consultingLinkStats.applied++;
  return true;
}
