// "Also searched as" section on US city and state pages (CLAUDE.md §98, 2026-12-12).
// Evidence (GSC, USA, 90 days to 2026-12-09, and the built pages): people type the spelled-out and numeral
// forms, and the pages only carried the abbreviations. "non destructive testing training near me" 1,350
// impressions while "non-destructive testing" was in the body of 7% of training city pages, 1% of consulting
// city pages and 1% of UT/MT/PT city pages; "ndt level 3 consultant" 1,032 and "ndt level 3 consulting
// services" 851 while "Level 3" was in 19% of consulting city titles; "ndt companies near me" with "companies"
// on 8-14% of UT/MT/PT city pages. Competitor pages (ATS, NDTCS, MISTRAS, Applus) use every synonym.
// One source for both layers: crawler scripts/search-terms-2026-12.mjs, React src/components/SearchTermsBlock.tsx.
// Rules: no classroom, office or lab claim; on-site inspection only; no US radiography by Atlantis; the
// employer certifies; Level III in UT, RT, MT, PT and VT only; no prices; no advanced methods on UT/MT/PT pages.
import PLACES from './search-terms-places-2026-12.json' with { type: 'json' };
import { CWI_BLOCK_CLASS } from './cwi-us-block-2026-11.mjs';

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const pick = (path, arr) => arr[hash(path) % arr.length];
const L = {
  training: ['/training', 'NDT training courses'], l1: ['/ndt-level-1-training', 'NDT Level 1 training'], l2: ['/ndt-level-2-training', 'NDT Level 2 training'],
  l3: ['/asnt-level-iii-training', 'ASNT Level 3 exam preparation'], online: ['/ndt-training-online', 'online NDT courses'], sim: ['/practical-ndt', 'Practical NDT simulator'],
  usa: ['/ndt-training-usa', 'NDT training in the USA'], school: ['/ndt-school', 'choosing an NDT school'],
  l3c: ['/consulting/ndt-consulting-level-iii', 'ASNT NDT Level III consulting'], consulting: ['/consulting', 'NDT consulting services'],
  wp: ['/ndt-written-practice-development', 'written practice development'], proc: ['/consulting/ndt-technical-procedure-development', 'NDT procedure development'],
  audit: ['/consulting/ndt-audit-consulting', 'NDT audit consulting'], rv: ['/report-validation', 'independent NDT report review'],
  ut: ['/ultrasonic-testing', 'ultrasonic testing services'], mt: ['/magnetic-particle-testing', 'magnetic particle inspection services'], pt: ['/penetrant-testing', 'liquid penetrant testing services'],
  utt: ['/ultrasonic-pipe-thickness-testing', 'ultrasonic thickness testing'], utw: ['/ultrasonic-weld-inspection', 'ultrasonic weld inspection'],
  mtw: ['/magnetic-particle-weld-inspection', 'magnetic particle weld inspection'], ptw: ['/penetrant-testing-welds', 'dye penetrant weld inspection'],
  conv: ['/inspection/ndt-inspection-services/conventional-ndt', 'conventional NDT inspection'], insp: ['/inspection/ndt-inspection-services', 'NDT inspection services'], weld: ['/weld-inspection', 'weld inspection services'],
};

const B = {
  'training-city': (p, path) => ({
    h: pick(path, [`Non-destructive testing training near ${p}: classes, courses and certification`, `NDT classes and non-destructive testing courses near ${p}`, `Non-destructive testing (NDT) certification courses for ${p}`]),
    p: `People look for this as NDT classes, an NDT school, a non-destructive testing course, NDT technician training or NDT certification near ${p}. Here they all mean the same thing: non-destructive testing (NDT) training to ASNT SNT-TC-1A at Level 1, Level 2 and Level 3 (also written Level I, II and III) in ultrasonic, radiographic, magnetic particle, liquid penetrant and visual testing. Atlantis has no classroom or school building in ${p}. Theory is self-paced online, practice is in the Practical NDT simulator, and the hands-on practical is held at your employer's facility. Your employer certifies you under its written practice.`,
    links: [L.l1, L.l2, L.l3, L.online, L.sim],
  }),
  'training-state': (p, path) => ({
    h: pick(path, [`Non-destructive testing training in ${p}: classes, courses and certification`, `NDT classes and non-destructive testing courses in ${p}`]),
    p: `Searches for NDT classes, NDT schools, non-destructive testing courses, NDT technician training and NDT certification in ${p} all lead to the same thing: non-destructive testing (NDT) training to ASNT SNT-TC-1A at Level 1, Level 2 and Level 3 (also written Level I, II and III) in ultrasonic, radiographic, magnetic particle, liquid penetrant and visual testing. Atlantis has no classroom or school building in ${p}. Theory is self-paced online, practice is in the Practical NDT simulator, and the hands-on practical is held at the employer's facility. The employer certifies its own technicians under its written practice.`,
    links: [L.l1, L.l2, L.l3, L.online, L.usa],
  }),
  'consulting-city': (p, path) => ({
    h: pick(path, [`NDT Level 3 consultant for ${p} companies`, `ASNT Level 3 consulting services for ${p}`, `Non-destructive testing consultant serving ${p}`]),
    p: `This service is also searched as an NDT Level 3 consultant, NDT Level III services, an outside agency or third-party Level III, NDT consultants, or a non-destructive testing (NDT, NDE) consulting firm in ${p}. Atlantis provides it to ${p} employers remotely and at their sites, on a retainer or for one project: an ASNT NDT Level III in UT, RT, MT, PT and VT who writes or reviews the written practice, approves NDT procedures and technique sheets, sets and administers qualification examinations for your technicians, prepares you for customer and code audits, and reviews inspection reports. Your company stays the certifying employer.`,
    links: [L.l3c, L.wp, L.proc, L.audit, L.rv],
  }),
  'consulting-state': (p, path) => ({
    h: pick(path, [`NDT Level 3 consultants for ${p} companies`, `ASNT Level 3 consulting services in ${p}`]),
    p: `Companies in ${p} search for this as an NDT Level 3 consultant, NDT Level III services, an outside agency or third-party Level III, NDT consultants, or non-destructive testing (NDT, NDE) consulting. Atlantis delivers it remotely and at the client's site, on a retainer or for one project: an ASNT NDT Level III in UT, RT, MT, PT and VT who writes or reviews the written practice, approves NDT procedures and technique sheets, sets and administers qualification examinations, prepares the company for customer and code audits, and reviews inspection reports. The company stays the certifying employer.`,
    links: [L.l3c, L.wp, L.proc, L.audit, L.consulting],
  }),
  ut: (p, path) => ({
    h: pick(path, [`Ultrasonic testing companies serving ${p}: other names for this service`, `UT inspection and ultrasonic thickness testing near ${p}`, `Non-destructive testing (UT) services for ${p} sites`]),
    p: `Buyers in ${p} ask for this as UT inspection, ultrasonic inspection, ultrasonic thickness testing (UTT, UT gauging or thickness gauging), ultrasonic weld inspection, shear wave testing, or simply NDT services from a non-destructive testing company near ${p}. It is one service: a qualified UT technician comes to your site in ${p} with the instrument, probes and calibration blocks, examines the welds, pipe, vessels, tanks or steel in place, and leaves a report you can hand to your inspector or customer. Atlantis works on site only. It has no test lab in ${p} and parts are not sent in.`,
    links: [L.ut, L.utt, L.utw, L.conv, L.insp],
  }),
  mt: (p, path) => ({
    h: pick(path, [`Magnetic particle inspection companies serving ${p}: other names for this service`, `MPI and mag particle testing near ${p}`, `Non-destructive testing (MT) services for ${p} sites`]),
    p: `Buyers in ${p} ask for this as magnetic particle inspection (MPI), magnetic particle testing (MT), mag particle testing, wet fluorescent MT, yoke testing or "magnafluxing" (after the equipment brand), or simply NDT services from a non-destructive testing company near ${p}. It is one service: a qualified MT technician comes to your site in ${p} and examines ferromagnetic welds, shafts, lifting gear, castings or structural steel for surface and near-surface cracks, then leaves a report you can hand to your inspector or customer. Atlantis works on site only. It has no test lab in ${p} and parts are not sent in.`,
    links: [L.mt, L.mtw, L.weld, L.conv, L.insp],
  }),
  pt: (p, path) => ({
    h: pick(path, [`Liquid penetrant testing companies serving ${p}: other names for this service`, `Dye penetrant inspection and LPI near ${p}`, `Non-destructive testing (PT) services for ${p} sites`]),
    p: `Buyers in ${p} ask for this as dye penetrant inspection (DPI), dye pen testing, liquid penetrant inspection (LPI), liquid penetrant testing (LPT or PT), fluorescent penetrant inspection, or simply NDT services from a non-destructive testing company near ${p}. It is one service: a qualified PT technician comes to your site in ${p} and examines stainless steel, aluminium and other non-magnetic welds, castings and machined parts for surface-breaking cracks and porosity, then leaves a report you can hand to your inspector or customer. Atlantis works on site only. It has no test lab in ${p} and parts are not sent in.`,
    links: [L.pt, L.ptw, L.weld, L.conv, L.insp],
  }),
  hub: (p, path) => ({
    h: pick(path, [`NDT companies and non-destructive testing services in ${p}`, `Non-destructive testing (NDT, NDE) inspection services in ${p}`]),
    p: `Searches for NDT companies, NDT inspection services, non-destructive testing or non-destructive examination (NDE) services, third-party weld inspection and NDT contractors in ${p} describe the work on this page: technicians who come to the plant, shop, pipeline or job site and examine welds, piping, vessels, tanks and structural steel by ultrasonic testing (UT), magnetic particle inspection (MT, MPI), liquid penetrant testing (PT, dye penetrant) and visual testing (VT). Atlantis works on site only and does not perform radiography in the United States; where a code calls for RT, the owner's licensed radiography contractor performs it.`,
    links: [L.ut, L.mt, L.pt, L.weld, L.conv],
  }),
};

/** @returns {{kind:string,place:string,h:string,p:string,links:[string,string][]}|null} */
export function searchTermsFor(path) {
  const e = PLACES[path];
  if (!e) return null;
  const [place, kind] = e;
  const b = B[kind](place, path);
  return { kind, place, ...b, links: b.links.filter(([h]) => h !== path) };
}
export const SEARCH_TERMS_PATHS = Object.keys(PLACES);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const SEARCH_TERMS_CLASS = CWI_BLOCK_CLASS;
export function searchTermsHtml(b) {
  const C = SEARCH_TERMS_CLASS;
  return `<section data-search-terms="2026-12" data-keep-on-rewrite="search-terms" class="${C.section}" aria-label="${esc(b.h)}"><div class="${C.box}"><h2 class="${C.h2}">${esc(b.h)}</h2><p class="${C.p}">${esc(b.p)}</p><ul class="${C.ul}">${b.links.map(([h, l]) => `<li><a href="${h}" class="${C.a}" data-search-terms-link="${b.kind}">${esc(l)}</a></li>`).join('')}</ul></div></section>`;
}
