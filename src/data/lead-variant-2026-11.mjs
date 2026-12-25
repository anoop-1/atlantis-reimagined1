// Which enquiry form an editorial (published) page carries — 2026-11-07.
//
// Owner, 2026-11-07: "focus on getting more traffic, and more leads … primarily for training and
// consulting, & ERP; do not increase effort into inspection, do not reduce it either".
//
// GA4 (10 Oct – 6 Nov 2026): 609 contact_cta_click → 206 form_start → 108 generate_lead; training
// enquiries 23, consulting 9, ERP demo 5. The editorial pages that carry most of the search traffic
// (/asnt-certification, the salary guide, the SNT-TC-1A requirements post, the API exam schedule,
// every /compliance page, the codes guides) showed NO enquiry form: PublicationBoundary picked the
// form by matching "training" / "consulting" / "erp" in the URL, and those URLs contain none of
// them. This module replaces that guess with an intent map, and the form now sits after the
// second section of the article instead of after the footer-side contact block.
//
// 2026-11-14 (owner: "check if we can add more lead traffic for NDT training & inspection services"):
// inspection pages now get the inspection quote form. GA4 (US, 28 days to 2026-11-13): inspection landings
// 32 sessions → 2 key events with only /contact links on the page. Method-city pages (MT/PT/UT/RT/VT/ET by
// city), state and city inspection hubs and the editorial /inspection/* pages; training, consulting and
// simulator wording in the URL still wins (those rules run first).

const P = (re) => (p) => re.test(p);
const W = (alts) => new RegExp(`(^|[/-])(${alts})([/-]|$)`); // whole slug words only ("decoded" is not "code")
const RULES = [
  // 2026-12-25 (owner: ERP, digital twin and reporting software must catch up): digital twin pages, reporting
  // place pages and the report-writing articles had no form at all, and Level III service articles showed the
  // training form because their URL contains "level-iii".
  ['consulting', P(/ndt-report-validation|level-iii-(support|provider|cover|monthly)|technique-sheet-vs|procedure-demonstration|audit-findings|written-practice-(gap|for)|exam-administration-service|specification-review|supplier-audit|equipment-control-program|ndt-program-setup/)],
  ['rbi', P(/^\/blog\/(?!.*digital-twin)(.*-)?rbi(-|$)|^\/blog\/risk-based-inspection/)],
  ['inspection', P(/^\/inspection-guides(\/|$)|^\/blog\/(how-to-write-an-ndt-scope-of-work|how-to-compare-ndt-inspection-bids|thickness-survey-planning|pre-shutdown-ndt-planning|inspection-access-and-surface)/)],
  // ERP family first: software pages must never get the training form.
  ['reporting', P(/reporting-software|^\/ndt-software|inspection-software|inspection-management-software|^\/ndt-reporting(-|$)|^\/blog\/(?!erp-).*(ndt-report|reporting|report-fields|report-contents|field-reports|turnover-package)/)],
  ['erp', (p) => /^\/(erp|ndt-erp)(\/|-|$)/.test(p) || W('erp|cmms|calibration').test(p) || /asset-integrity-management-software|^\/resources\/(business-software|spreadsheet-to-system|qualification-and-calibration|contract-margin|client-audit)/.test(p)],
  ['dt', P(/digital-twin/)],
  // 2026-12-25 (second pass): software comparison pages, software buyer articles, technician-career articles, API
  // inspection guides and the inspection service pages and articles below still had no form.
  ['reporting', P(/^\/(zertify|drive-ndt|agilendt|floodlight)[a-z-]*-alternatives$|inspection-data-(lake|management)|mobile-ndt-applications|cloud-based-ndt-data|ndt-software-(for|pricing)/)],
  ['erp', P(/^\/mechanical-integrity-software$|(^|[/-])crm([/-]|$)|software-for-|^\/compare\/vs-/)],
  ['training', P(/day-in-the-life|ndt-technician|highest-paying-ndt|beginners-guide|ndt-ojt|^\/api-inspector-guide$|^\/compare\/api-\d+-vs/)],
  // Consulting: the consulting tree, compliance pages, anything about consulting, written practice, audits.
  ['consulting', (p) => /^\/(consulting|compliance)(\/|-|$)/.test(p) || /consult|written-practice|procedure-(development|qualification)|audit-(preparation|documentation)|outsourced-(ndt-)?level/.test(p)],
  // Simulator pages keep their own demo form.
  ['practical-ndt', P(/simulator|practical-ndt/)],
  // Training: certification, exams, practice tests, careers and salaries, courses.
  ['training', P(/training|certif|asnt|snt-tc-1a|cp-189|exam|practice-(test|question)|salary|level-(i|ii|iii|1|2|3)(\b|-)|course|career|study-guide|pass-rate|how-to-become|iso-9712|(^|[/-])cwi([/-]|$)/)],
  // Inspection: method service pages and city pages, inspection hubs, editorial /inspection/* pages (2026-11-14).
  ['inspection', (p) => /^\/(ultrasonic|magnetic-particle|penetrant|radiographic|visual|eddy-current)-testing(-[a-z-]+)?$/.test(p) || /^\/inspection-services-[a-z-]+$/.test(p) || /^\/inspection\/[a-z0-9-]+$/.test(p)
    // 2026-11-17: US MT/PT/UT job pages (src/data/us-industry-ndt-2026-11)
    || /^\/(ultrasonic-(pipe-thickness-testing|weld-inspection|boiler-tube-inspection)|magnetic-particle-(weld-inspection|inspection-[a-z-]+))$/.test(p)
    // 2026-12-07 (§93): upgraded service pages that had no quote form.
    || /^\/(tofd-testing|weld-inspection)$/.test(p)
    // 2026-12-07 (§94): upgraded inspection service pages quoted on request.
    || /^\/(pipeline-inspection-services|magnetic-flux-leakage-testing|acoustic-emission-testing)$/.test(p)
    // 2026-12-14 §98: UT thickness / corrosion mapping city pages
    || /^\/ultrasonic-thickness-testing-[a-z0-9-]+$/.test(p)],
  ['inspection', P(/^\/ndt-inspection-(?!software|management)[a-z-]+$|^\/[a-z-]+-inspection-services$|^\/services\/|^\/industry\/|^\/api-\d+-[a-z]+-inspection-|^\/visual-inspection-|^\/blog\/(?!.*(asme|astm|aws|iso|iacs)-).*(ndt-inspection-cost|corrosion-mapping|pipe-wall-thickness|storage-tank|tank-external|tank-floor|heat-exchanger-tube|heater-tube|pipeline-integrity-inspection|weld-inspection|crack-detection|nozzle-inspection|forging-defect|offshore-platform-inspection|chemical-plant|lng-plant|phased-array|mt-vs-pt|rt-vs-ut|magnetic-particle|penetrant|ultrasonic|eddy-current|tofd|mfl-pipeline)/)],
  ['consulting', P(/^\/api-inspection\//)],
  // Codes and standards guides: readers who need a procedure written or qualified to the code.
  ['consulting', (p) => /^\/(standards|blog)\//.test(p) && W('asme|aws|b31|astm|nbic|code|codes|standard|standards|section-v|api-(5|6|1)\\d\\d|api-1104').test(p)],
];

/** @returns {'dt'|'rbi'|'reporting'|'erp'|'consulting'|'practical-ndt'|'training'|'inspection'|null} */
export function leadVariantFor(rawPath) {
  const p = (String(rawPath || '').toLowerCase().replace(/\/+$/, '') || '/').replace(/^\/(ar|es)(?=\/)/, '');
  if (p === '/' || p === '/contact' || p === '/privacy-policy' || p === '/careers' || p.startsWith('/careers/')) return null; // careers: 2026-11-20
  for (const [variant, test] of RULES) if (test(p)) return variant;
  return null;
}
