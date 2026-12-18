/**
 * No radiography offer on US pages — 2026-11-17 (CLAUDE.md §78).
 *
 * WHY. Owner, 2026-11-14: Atlantis cannot perform radiographic testing in the United States
 * (industrial radiography is licensed under NRC rules, 10 CFR Part 34, or Agreement State rules).
 * §76 removed the offer from the MT/PT/UT city pages, the 36 US RT city pages and the 21 US
 * inspection hubs. The 2026-11-17 re-audit (scripts/us-rt-offer-scan) found 220 more US pages
 * still listing RT among the methods Atlantis performs:
 *   /api-510|570|653-…-{state} (33)  "Atlantis performs … PAUT, TOFD, WFMT, ET, RT, PT and VT"
 *   /inspection/{tank|corrosion|pipeline|weld}-inspection-services-{city} (71)  "Methods: UT (including PAUT and TOFD), RT, MT, PT and VT"
 *   /industry/{sector}-ndt-{city} (27)  same "Methods:" line
 *   /services/{paut|mfl}-inspection-{city} (3)
 *   /inspection/third-party-inspection-{city} (36)  supplied/executed RT technicians
 *
 * WHAT. One text rule, used by the crawler pass (scripts/seo-release-2026-09-12.mjs) and by the
 * depth-page records for the third-party pages, so both layers say the same thing:
 *   - in a sentence that offers work (Atlantis / we / Methods: / performs / supplies / crews …),
 *     RT is removed from the method list ("PAUT, TOFD, RT, MT" → "PAUT, TOFD, MT");
 *   - the founder's credential ("ASNT NDT Level III in UT, RT, MT, PT and VT") is never touched;
 *   - code references, training, Level III review of radiographs and records are not offers and
 *     are left alone;
 *   - each changed page gets one note: Atlantis does not perform RT in the US, UT is the
 *     volumetric alternative where the code and owner allow, and an ASNT Level III can review the
 *     radiographs and RT procedures of the owner's licensed radiography contractor.
 * Canada and every other country are out of scope (the US licensing rule only).
 */

const STATES = 'alabama alaska arizona arkansas california colorado connecticut delaware florida georgia hawaii idaho illinois indiana iowa kansas kentucky louisiana maine maryland massachusetts michigan minnesota mississippi missouri montana nebraska nevada new-hampshire new-jersey new-mexico new-york north-carolina north-dakota ohio oklahoma oregon pennsylvania rhode-island south-carolina south-dakota tennessee texas utah vermont virginia washington west-virginia wisconsin wyoming'.split(' ');

/** Families whose pages sell inspection work in a named US place. */
const FAMILY = /^\/(?:api-(?:510|570|653)-[a-z-]+|inspection\/[a-z0-9-]+|industry\/[a-z0-9-]+|services\/[a-z0-9-]+)$/;

let placeSet = null;
/** @param {Iterable<string>} usPlaces US city slugs (training + conventional NDT city lists) */
export function setUsPlaces(usPlaces) { placeSet = new Set([...STATES, ...usPlaces]); }

export function isUsInspectionPath(path) {
  if (!FAMILY.test(path || '')) return false;
  const slug = path.split('/').pop();
  if (!placeSet) placeSet = new Set(STATES);
  for (const p of placeSet) if (slug === p || slug.endsWith('-' + p)) return true;
  return false;
}

/**
 * 2026-12-14 (CLAUDE.md §98, owner): Atlantis does not offer radiographic testing anywhere — not in the
 * US, the Middle East, Europe or India, and not through subcontractors. The same sentence rule now runs
 * on every page that sells inspection work, whatever the place. Training in RT, the Level III credential,
 * the simulator, software that records RT results, guides and review of radiographs are not RT offers.
 */
const SECTION_SKIP = /^\/api-inspection\/profile-radiography-piping$|^\/inspection\/(?:risk-based-inspection|ndt-inspection-services|asset-integrity-services|technical-staffing-services|commissioning|turnarounds-shutdowns)$/;
const SELLING = /^\/(?:api-(?:510|570|653)-[a-z-]*inspection-[a-z-]+|inspection\/[a-z0-9-]+|industry\/[a-z0-9-]+|services\/[a-z0-9-]+|inspection-services-[a-z-]+|api-inspection\/[a-z0-9-]+|verticals\/[a-z-]+)$/;
/** Depth pages (React reads the record) where the whole page sells the work: every RT method list goes. */
export const FORCE_RT_PATHS = new Set(['/inspection/pressure-vessel-inspection-services', '/inspection/piping-circuit-inspection-cml']);
const SELLING_EXTRA = new Set(['/aerospace-ndt-services', '/construction-ndt-services', '/nuclear-ndt-services', '/oil-gas-ndt-services',
  '/petrochemical-ndt-services', '/power-generation-ndt-services', '/marine-offshore-ndt-services', '/ndt-for-aerospace', '/ndt-for-power-generation',
  '/ndt-for-oil-gas', '/phased-array-ut', '/ultrasonic-testing', '/pipeline-inspection-services', '/weld-inspection', '/corrosion-mapping',
  '/consulting/api-510-pressure-vessel-inspector-services', '/consulting/api-570-piping-inspector-services', '/consulting/api-653-tank-inspector-services',
  '/inspection-services']);
/** Guides and owner pages: only first-person sentences are offers there ("follow-up with UT or RT" is a code fact). */
/** 2026-12-18 (§101): API 510/570/653 state pages sell the work on every line, so every RT method list goes there
 *  too (passive lists such as "PAUT, TOFD, WFMT, RT, MT … are added" slipped past the first-person rule). */
export function isForceRtPath(path) {
  return FORCE_RT_PATHS.has(path) || /^\/inspection\/third-party-inspection-/.test(path || '') || /^\/api-(?:510|570|653)-[a-z-]*inspection-[a-z-]+$/.test(path || '');
}
export function isStrictRtPath(path) {
  return /^\/(?:api-inspection\/|inspection-services)/.test(path || '') || SELLING_EXTRA.has(path);
}
export function isInspectionSellingPath(path) {
  if (!path || SECTION_SKIP.test(path)) return false;
  return SELLING.test(path) || SELLING_EXTRA.has(path) || isUsInspectionPath(path);
}

const METHOD = '(?:UT|PAUT|TOFD|MT|WFMT|PT|VT|ET|ECT|MFL|ACFM|PMI|AUT|phased array UT|UT and PAUT|UT \\(including PAUT and TOFD\\))';
const CRED = /(?:Level III[^.]{0,60}?|qualif[a-z]+ (?:in|covers)|holds? [^.]{0,40}?)\(?UT, RT, MT, PT(?:,| and) VT\)?/g;
const OFFER = /\b(?:Atlantis|we|our|us)\b|Methods?:|\bperform(?:s|ed|ing)?\b|\bexecut(?:e|es|ing)\b|\bsuppl(?:y|ies)\b|\bmobili[sz](?:e|es|ed)\b|\bdeliver(?:s)?\b|\bcrews?\b|\btechnicians?\b|\boperators?\b|\bprovid(?:e|es)\b|\brun\b/i;
const FIRST_PERSON = /\b(?:Atlantis|[Ww]e|[Oo]ur)\b|Methods?:/;
const NOT_OFFER = /\blicens\w*\b|Agreement State|Radiation Control|Nuclear Regulatory|\bCNSC\b|Department of (?:Public )?Health|does not perform radiograph|not perform (?:RT|radiograph)|licensed radiography contractor|Article 2|Section V|review(?:s|ed)? (?:of )?(?:the )?radiograph|training|course|Level III review|other companies|by others/i;

function stripRtFromList(s) {
  let t = s;
  const M = METHOD;
  // "RT on Ohio sites is performed by crews licensed in Ohio" read as an Atlantis licence (§62 owner item)
  t = t.replace(/\bRT on ([A-Z][A-Za-z .]+?) sites is (?:performed|carried out) (?:only )?by crews (?:licensed|holding)[^;,.]*/g,
    "Radiography on $1 sites is performed by the owner's licensed radiography contractor, not by Atlantis");
  t = t.replace(/\bRT is (?:always )?(?:performed|carried out) (?:only )?by crews (?:properly )?(?:licensed|holding)[^;,.]*/g,
    "RT is performed by the owner's licensed radiography contractor, not by Atlantis");
  t = t.replace(/\bRT is (?:performed|carried out) only by (?:properly )?licensed crews/g,
    "RT is performed by the owner's licensed radiography contractor, not by Atlantis");
  t = t.replace(/\b([Rr]adiography in [A-Z][A-Za-z .]+?) is (?:performed|done) by crews licensed/g,
    "$1 is performed by the owner's radiography contractor, licensed");
  t = t.replace(/, and dense urban sites usually push us toward/g, ', and dense urban sites usually push the contractor toward');
  t = t.replace(/, and Atlantis coordinates RT scope with that in mind rather than relying on a single licence/g,
    "; that is the owner's licensed radiography contractor, not Atlantis");
  // deliverables: "C-scans, RT images, guided-wave results" -> "C-scans, guided-wave results"
  t = t.replace(/,\s*RT images(?=,)/g, '');
  // "PAUT, TOFD, profile RT and external VT" -> "PAUT, TOFD and external VT"
  t = t.replace(/,\s*profile RT and /g, ' and ');
  // CUI screening wording: "profile RT, UT at inspection windows" -> "UT at inspection windows"
  t = t.replace(/\bprofile RT,\s*/g, '');
  // a described list item: ", RT for thick-wall piping welds," / "RT of nozzle welds, " -> dropped
  t = t.replace(/,\s*RT (?:for|on|of|where) [^,;.()]+(?=[,;)])/g, '');
  t = t.replace(/(^|[;:]\s*)RT (?:for|on|of) (?![^,;.]* (?:is|are|was) )[^,;.]{1,60}[,;]\s*/g, '$1');
  // middle of a list: "A, RT, B" -> "A, B"
  t = t.replace(new RegExp(`(${M}),\\s*RT,\\s*`, 'g'), '$1, ');
  // "A, RT and B" / "A, RT or B" -> "A and B"
  t = t.replace(new RegExp(`(${M}),\\s*RT,?\\s+(and|or)\\s+`, 'g'), '$1 $2 ');
  // head of a list: "RT, A, B" -> "A, B"
  t = t.replace(new RegExp(`\\bRT,\\s*(?=${M}\\b)`, 'g'), '');
  // tail: "A, B and RT" -> "A and B"; "A and RT" -> "A"
  t = t.replace(new RegExp(`,\\s*(${M}),?\\s+(?:and|or)\\s+RT\\b`, 'g'), ' and $1');
  t = t.replace(new RegExp(`(${M})\\s+(?:and|or)\\s+RT\\b`, 'g'), '$1');
  // slash lists: "UT/RT/MT" -> "UT/MT"; "RT/PAUT" -> "PAUT"; "PAUT/RT" -> "PAUT"
  t = t.replace(/\/RT\b/g, '').replace(/\bRT\//g, '');
  // "RT or UT" / "RT or PAUT" (a choice of volumetric method) -> the UT method
  t = t.replace(/\bRT (?:or|and) (UT|PAUT|AUT|automated UT \(AUT\)|shear-wave UT)\b/g, '$1');
  t = t.replace(/\b(UT|PAUT|AUT) (?:or|and) RT\b/g, '$1');
  return tidy(t);
}

/** 2026-12-14 §98: radiography "through licensed crews / arrangements / a named partner" is an offer too.
 *  Removes the list item and, when the item carried the list's "and", gives it to the item before. */
const CREWS_IN = '(?:by|through|via|with) (?:licensed |radiography )*(?:crews|arrangements)[^,;:.()]*';
const CREWS = `(?: through insulation)?\\s*(?:\\(${CREWS_IN}\\)|${CREWS_IN})`;
const SUBCONTRACT = /crews (?:properly )?(?:licensed|holding)|licensed (?:radiography )?(?:crews|arrangements)|named partner|radiography arrangements/;
const RT_ITEM = '(?:profile )?(?:radiography|RT)(?: of [^,;:.()]+?)?';
function dropItems(t, re) {
  let m; let guard = 0;
  re.lastIndex = 0;
  while ((m = re.exec(t)) && guard++ < 20) {
    let head = t.slice(0, m.index);
    const tail = t.slice(m.index + m[0].length);
    if (/^,?\s*and\b/.test(m[0]) && !/^\s*,?\s*and\b/.test(tail)) {
      const i = head.lastIndexOf(', ');
      if (i > Math.max(head.lastIndexOf(': '), head.lastIndexOf('; '), head.lastIndexOf('(')) && !/ and /.test(head.slice(i))) head = head.slice(0, i) + ' and ' + head.slice(i + 2);
    }
    t = head + tail; re.lastIndex = 0;
  }
  return t;
}
function stripRtSubcontract(s) {
  let t = s;
  t = t.replace(/Atlantis does not claim to hold a CNSC licence; the licensed radiography arrangements for each [A-Za-z ]+ job are confirmed at quotation[^.]*\./g,
    'Atlantis does not perform radiography, with its own crews or through subcontractors.');
  t = t.replace(/[;,] (?:and )?Atlantis uses only crews holding the required lic[^.]*\./g, '; Atlantis does not perform radiography.');
  t = t.replace(/We perform RT through licensed radiography crews, UT or PAUT where the code allows,/g, 'We perform UT or PAUT where the code allows,');
  t = t.replace(/Radiography on Atlantis jobs is carried out by radiography crews licensed[^.]*\./g, 'Atlantis does not perform radiography, with its own crews or through subcontractors.');
  t = t.replace(/: our own technicians or a named partner, for example for radiography\./g, '.');
  t = t.replace(/; radiography, where the code requires it, is scoped with the job\./g, '.');
  t = t.replace(/\b(?:Repair-weld r|R)adiography(?: on [A-Z][A-Za-z ]+? tanks| in [A-Z][A-Za-z ]+?)? is (?:performed|carried out|done) (?:only )?by (?:crews|licensed radiography crews)[^.;]*/g,
    "Radiography is performed by the owner's licensed radiography contractor, not by Atlantis");
  t = t.replace(/\bRT(?: in [A-Z][A-Za-z ]+?)? is (?:performed|carried out|done) (?:only )?by crews[^.;]*/g, "RT is performed by the owner's licensed radiography contractor, not by Atlantis");
  t = t.replace(/, and radiography is done by crews licensed where the work is/g, '; radiography is not part of Atlantis\u2019s scope');
  t = t.replace(/The radiography arrangements for each job are confirmed at quotation\./g, 'Atlantis does not perform radiography.');
  t = t.replace(new RegExp(`(:\\s*)${RT_ITEM}${CREWS},\\s*`, 'g'), '$1');
  t = dropItems(t, new RegExp(`,?\\s*(?:(?:and|with|plus)\\s+)?${RT_ITEM}${CREWS}`, 'g'));
  t = t.replace(/(:\s*)profile radiography through insulation,\s*/g, '$1');
  t = dropItems(t, /,?\s*and profile radiography (?:through insulation|where insulation stays on|at insulation openings)/g);
  t = t.replace(/ and profile radiography at insulation openings/g, ' at insulation openings');
  t = t.replace(/\bthe ultrasonic, radiographic and other NDE\b/g, 'the ultrasonic and other NDE');
  t = t.replace(/\bwith profile RT through insulation,\s*/g, 'with ');
  t = t.replace(/\bsee radiographic testing and\s+/g, 'see ');
  t = t.replace(/,\s*RT exposures(?=,)/g, '');
  t = t.replace(/\b(UT thickness technicians) and RT crews\b/g, '$1');
  t = t.replace(/,\s*profile radiography through insulation(?=,)/g, '');
  t = t.replace(/,\s*profile RT on small[- ][^,;.<]*/g, '');
  t = t.replace(/\bour pages for UT, PAUT, RT, MT and VT\b/g, 'our pages for UT, PAUT, MT and VT');
  t = t.replace(/,\s*radiography and (?=(?:<a [^>]*>)?\s*(?:ultrasonic|UT\b|phased))/g, ' and ');
  t = t.replace(/\bradiography,\s*(?=(?:<a [^>]*>)?\s*(?:ultrasonic|UT\b|phased))/g, '');
  t = t.replace(/(:\s*)profile radiography\s+through insulation,\s*/g, '$1');
  t = t.replace(/,\s*radiography and (ultrasonic testing|UT\b)/g, ' and $1');
  t = t.replace(/\bradiography and (UT\b|ultrasonic testing)/g, '$1');
  t = t.replace(/\bradiography, (?=ultrasonic testing|UT\b|phased array)/g, '');
  t = t.replace(/,\s*(?:profile )?radiography(?=,)/g, '');
  t = t.replace(/,\s*radiographs(?=,)/g, '');
  t = t.replace(/\bthe radiography or ultrasonic option\b/g, 'the ultrasonic option');
  t = t.replace(/\bwhether radiography or an ultrasonic alternative suits the job\b/g, 'which ultrasonic technique suits the job');
  t = t.replace(/\bWe can supply profile radiography, /g, 'We can supply ');
  return t;
}

/** Spelled-out forms, used where the page itself sells the work (force mode). */
/** Whole-sentence rewrites where removing a list item would not read cleanly (third-party pages). */
const SENTENCE_REWRITES = [
  ["Equipment logistics matter too: radiography sources require licensed transport and site-specific radiation work permits issued by the host facility's radiation safety officer, and that permitting step needs to be initiated well before the crew mobilizes, not on arrival.",
   "Equipment logistics matter too: where the scope also calls for radiography by the owner's licensed contractor, that contractor arranges the source transport and the site's radiation work permits with the facility's radiation safety officer, well before our crew mobilizes."],
  ["Equipment logistics matter too: radiographic sources require notification and licensing coordination with the site's radiation safety officer before RT work can start, and PAUT or conventional UT kit shipped ahead of the crew needs enough lead time to clear the facility's receiving process.",
   "Equipment logistics matter too: PAUT or conventional UT kit shipped ahead of the crew needs enough lead time to clear the facility's receiving process, and any radiography in the scope is coordinated by the owner's licensed radiography contractor with the site's radiation safety officer."],
  ['Nozzle weld radiography, final hydrotest', 'Nozzle weld UT, final hydrotest'],
  ['phased array units, MT yokes, and portable RT sources where radiography is called for', 'phased array units and MT yokes'],
  ['UT flaw detectors, PAUT and TOFD units, and radiography sources where the site permits', 'UT flaw detectors and PAUT and TOFD units'],
];

/** Spelled-out forms, used where the page itself sells the work (force mode). */
function stripSpelledRt(s) {
  let t = s;
  for (const [a, b] of SENTENCE_REWRITES) t = t.split(a).join(b);
  t = t.replace(/\b(Ultrasonic testing|Ultrasonic) and radiographic testing (cover|for)\b/g, (m, a, b) => (b === 'cover' ? 'Ultrasonic testing covers' : `${a === 'Ultrasonic' ? 'Ultrasonic testing' : a} for`));
  t = t.replace(/\bRT sources,\s*/g, '');
  t = t.replace(/,\s*radiographic(?: images)?(?=,| \u2014)/g, '');
  t = t.replace(/\bradiographic \(RT\),\s*/g, '');
  t = t.replace(/,\s*radiographic testing \(RT\)(?=,)/g, '');
  t = t.replace(/\bradiographic testing \(RT\),\s*/g, '');
  t = t.replace(/,\s*radiography sources(?: and film or digital detectors)?(?: as applicable)?(?=\s*[,—])/g, '');
  t = t.replace(/,\s*source containers for radiographic work(?=,)/g, '');
  t = t.replace(/, ([^,]+), and exposure planning for RT\b/g, ' and $1');
  t = t.replace(/,\s*(?:and )?exposure planning for RT\b/g, '');
  t = t.replace(/,\s*radiation-work permitting for RT(?=\))/g, '');
  t = t.replace(/, ([^,]+),? and radiography exposure planning(?= all)/g, ' and $1');
  t = t.replace(/,\s*(?:and )?radiographic testing where volumetric weld examination[^,.;]*/g, '');
  t = t.replace(/\bvisual, radiographic, ultrasonic\b/g, 'visual, ultrasonic');
  t = t.replace(/,\s*radiograph(?:ic testing|y)(?: (?:for|on|where|of) [^,;.]+)?(?=,|;|\s+and\b)/g, '');
  t = t.replace(/\b[Rr]adiograph(?:ic testing|y)(?: (?:for|on|of|where) [^,;.]+)?,\s*/g, '');
  return tidy(t);
}

function tidy(t) {
  return t
    .replace(/\bUT dominate\b/g, 'UT dominates')
    .replace(/\bUT cover\b/g, 'UT covers')
    .replace(/\bconventional UT both have limits\b/g, 'conventional UT has limits')
    .replace(/\(primarily ([A-Z]{2,5}), and ([A-Z]{2,5})\)/g, '(primarily $1 and $2)')
    .replace(/\b(for|in|on|of|using) (PAUT|UT|MT|PT|VT), and (MT|PT|VT|UT)\b/g, '$1 $2 and $3')
    .replace(/\bUT records that include the actual scan data or radiographic film\/digital image\b/g, 'UT records that include the actual scan data')
    .replace(/([,;] (?:so|and|but|while) )Radiography on /g, '$1radiography on ')
    .replace(/,\s*,/g, ',')
    .replace(/,\s*(?=[.;)])/g, '')
    .replace(/  +/g, ' ');
}

/** Sentence-level rule. Returns the text with RT removed from offered method lists. */
export function stripUsRtOffer(text, opts = {}) {
  if (!text || !/\bRT\b|[Rr]adiograph/.test(text)) return { text, n: 0 };
  const masks = [];
  const masked = String(text).replace(CRED, (m) => { masks.push(m); return `\u0000${masks.length - 1}\u0000`; });
  let n = 0;
  // capture the separators so paragraph breaks survive
  const parts = masked.split(/((?<=[.!?])\s+(?=[A-Z<"“(]))/);
  const out = parts.map((seg, i) => {
    if (i % 2) return seg;
    const sub = SUBCONTRACT.test(seg);
    if (NOT_OFFER.test(seg) && !sub) return seg;
    if (!opts.force && !sub && !OFFER.test(seg)) return seg;
    if (opts.strict && !sub && (!FIRST_PERSON.test(seg) || /\?\s*(?:<\/[a-z0-9]+>\s*)*$/.test(seg))) return seg;
    let next = (opts.force || FIRST_PERSON.test(seg) || SUBCONTRACT.test(seg)) ? stripRtSubcontract(seg) : seg;
    next = /\bRT\b/.test(next) ? stripRtFromList(next) : next;
    if (opts.force && /[Rr]adiograph|\bRT\b/.test(next)) next = stripSpelledRt(next);
    if (next !== seg) n++;
    return next;
  }).join('');
  const restored = out.replace(/\u0000(\d+)\u0000/g, (_, i) => masks[+i]);
  return { text: n ? restored : text, n };
}

export const US_RT_NOTE_TEXT = 'Atlantis does not perform radiographic testing (RT), with its own crews or through subcontractors, in any country. Where the code and the owner allow, ultrasonic testing is the volumetric alternative we provide.';

export const US_RT_NOTE_HTML = `<p data-us-rt-note="2026-12">Atlantis does not perform radiographic testing (RT), with its own crews or through subcontractors, in any country. Where the code and the owner allow, <a href="/ultrasonic-testing">ultrasonic testing</a> is the volumetric alternative we provide.</p>`;

/** /inspection/third-party-inspection-{US city} records rewritten by scripts/us-no-radiography-depth-records-2026-11.mjs
 *  (React DepthPage and the crawler pass both show the US note on these). */
export const US_RT_DEPTH_PATHS = ["/inspection/third-party-inspection-anchorage","/inspection/third-party-inspection-aiken","/inspection/third-party-inspection-atlanta","/inspection/third-party-inspection-bakersfield","/inspection/third-party-inspection-baltimore","/inspection/third-party-inspection-austin","/inspection/third-party-inspection-billings","/inspection/third-party-inspection-idaho-falls","/inspection/third-party-inspection-groton","/inspection/third-party-inspection-lake-charles","/inspection/third-party-inspection-chicago","/inspection/third-party-inspection-deer-park","/inspection/third-party-inspection-jacksonville","/inspection/third-party-inspection-midland","/inspection/third-party-inspection-galveston","/inspection/third-party-inspection-baton-rouge","/inspection/third-party-inspection-indianapolis","/inspection/third-party-inspection-beaumont","/inspection/third-party-inspection-minneapolis","/inspection/third-party-inspection-kansas-city","/inspection/third-party-inspection-detroit","/inspection/third-party-inspection-boston","/inspection/third-party-inspection-charlotte","/inspection/third-party-inspection-miami","/inspection/third-party-inspection-bath-maine","/inspection/third-party-inspection-dallas","/inspection/third-party-inspection-newport-news","/inspection/third-party-inspection-corpus-christi","/inspection/third-party-inspection-fort-worth","/inspection/third-party-inspection-louisville","/inspection/third-party-inspection-huntsville","/inspection/third-party-inspection-baytown","/inspection/third-party-inspection-mobile","/inspection/third-party-inspection-cleveland","/inspection/third-party-inspection-east-hartford","/inspection/third-party-inspection-denver","/inspection/third-party-inspection-los-angeles","/inspection/third-party-inspection-new-york","/inspection/third-party-inspection-cincinnati","/inspection/third-party-inspection-coimbatore","/inspection/third-party-inspection-rotterdam","/inspection/third-party-inspection-monterrey","/inspection/third-party-inspection-dammam","/inspection/third-party-inspection-al-zour","/inspection/third-party-inspection-balikpapan","/inspection/third-party-inspection-antwerp","/inspection/third-party-inspection-aberdeen","/inspection/third-party-inspection-abqaiq","/inspection/third-party-inspection-auckland","/inspection/third-party-inspection-batam","/inspection/third-party-inspection-antofagasta","/inspection/third-party-inspection-basrah","/inspection/third-party-inspection-kochi","/inspection/third-party-inspection-marseille","/inspection/third-party-inspection-fort-mcmurray","/inspection/third-party-inspection-glasgow","/inspection/third-party-inspection-doha","/inspection/third-party-inspection-mesaieed","/inspection/third-party-inspection-calgary","/inspection/third-party-inspection-jurong-island","/inspection/third-party-inspection-gdansk","/inspection/third-party-inspection-halifax","/inspection/third-party-inspection-jubail","/inspection/third-party-inspection-genoa","/inspection/third-party-inspection-jebel-ali","/inspection/third-party-inspection-darwin","/inspection/third-party-inspection-london","/inspection/third-party-inspection-johannesburg","/inspection/third-party-inspection-edinburgh","/inspection/third-party-inspection-cilacap","/inspection/third-party-inspection-brisbane","/inspection/third-party-inspection-manila","/inspection/third-party-inspection-delhi","/inspection/third-party-inspection-bintulu","/inspection/third-party-inspection-mexico-city","/inspection/third-party-inspection-edmonton","/inspection/third-party-inspection-madrid","/inspection/third-party-inspection-melbourne","/inspection/third-party-inspection-bergen","/inspection/third-party-inspection-khobar","/inspection/third-party-inspection-hamburg","/inspection/third-party-inspection-kerteh","/inspection/third-party-inspection-lagos","/inspection/third-party-inspection-christchurch","/inspection/third-party-inspection-gladstone","/inspection/third-party-inspection-newcastle","/inspection/third-party-inspection-kuala-lumpur","/inspection/third-party-inspection-fujairah","/inspection/third-party-inspection-manama","/inspection/third-party-inspection-khurais","/inspection/third-party-inspection-kuwait","/inspection/third-party-inspection-karratha","/inspection/third-party-inspection-hyderabad","/inspection/piping-circuit-inspection-cml","/ndt-training-mid-atlantic","/ndt-training-appalachia","/inspection/third-party-inspection-istanbul","/inspection/third-party-inspection-bangalore"];
