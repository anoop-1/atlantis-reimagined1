// First-screen offer line — 2026-12-11 (CLAUDE.md §95).
//
// Owner, 2026-12-11: "go ahead and build as per recommendation" (audit of 2026-12-10, actions 7, 8, 9, 12 and 13).
// Evidence (GSC + GA4, four weeks to 2026-12-07): reading pages earn the clicks (practice tests 22 clicks a page, tools
// 18, templates 15, standards 12) but 989 US blog visits led to one enquiry action; the mid-article enquiry form was
// seen 11,763 times and started 241 times. National buying searches go to the wrong Atlantis page ("ndt written
// practice development" to the aerospace written-practice page, "api 570 training" to the certification explainer,
// "ultrasonic testing level 1 training" to the old UT Level I city pages, "magnetic particle inspection" to guides).
//
// One short line, placed straight after the intro paragraph under the H1, naming the Atlantis product the reader is
// most likely to need next, with an exact-anchor link to the page that should own that search. One source for both
// layers: scripts/first-screen-2026-12.mjs (crawler, applied last in seo-release after every main rewrite) and
// src/components/FirstScreenLine.tsx (React, for pages that do not render their published copy).
//
// Rules: no prices, no time promise except "we reply within one business day", US inspection is on site with UT, MT,
// PT and VT only (no US radiography), Atlantis does not train for PCN or ISO 9712, API courses are exam preparation.

const q = (s) => encodeURIComponent(s);
const quote = (subject) => `/contact?service=inspection&amp;subject=${q(subject)}`;

// Offer templates (each returns inner HTML for one <p>).
const T = {
  code: (code, svc, svcAnchor) => `<strong>Need this examination done in the US?</strong> Atlantis technicians perform on-site UT, MT and PT to ${code}, and our ASNT Level III writes and reviews the procedures. See <a href="${svc}">${svcAnchor}</a> or <a href="${quote(`Inspection quote - ${code}`)}">request an inspection quote</a>.`,
  rt: (code) => `<strong>Working to ${code}?</strong> Atlantis does not perform radiography in the US, but our ASNT Level III reviews radiographs, digital images and RT procedures through <a href="/report-validation">independent NDT report validation</a>, and the <a href="/rt-level-2-training">RT Level 2 training course</a> covers the method end to end.`,
  practice: (method, course, courseAnchor, sim, simAnchor) => `<strong>Preparing for a ${method} Level 2 examination?</strong> The <a href="${course}">${courseAnchor}</a> takes you through the theory with Level III answers to your questions, and the <a href="${sim}">${simAnchor}</a> lets you practise real jobs before the practical.`,
  template: (what) => `<strong>Filling in ${what} by hand?</strong> The Atlantis ERP produces <a href="/erp/apps/ndt-reports">NDT reports</a> and <a href="/erp/apps/certificates">certificates</a> from the field data, and we build <a href="/contact?service=templates&amp;subject=Custom%20report%20templates">custom report templates</a> on request.`,
};

const PIPING = (code) => T.code(code, '/ultrasonic-pipe-thickness-testing', 'ultrasonic pipe thickness testing');
const LINES = {
  // ── Tools ──
  '/tools/ultrasonic-a-scan-simulator': `<strong>Want to practise complete UT jobs, not just the A-scan?</strong> The <a href="/practical-ndt/ultrasonic-testing-simulator">Practical NDT ultrasonic testing simulator</a> runs calibration, scanning and recording of indications on simulated specimens, and the <a href="/ut-level-1-training">UT Level 1 training course</a> teaches the method from the start.`,
  '/tools/ut-angle-beam-calculator': `<strong>Need angle-beam UT on welds?</strong> Atlantis technicians perform <a href="/ultrasonic-weld-inspection">ultrasonic weld inspection</a> on site in the US, and the <a href="/ut-level-2-training">UT Level 2 training course</a> covers angle-beam calibration and sizing in depth.`,
  // ── Templates and resources ──
  '/resources/calibration-certificate-template': T.template('calibration certificates'),
  '/ndt-report-templates': T.template('NDT reports'),
  '/ndt-report-templates/vt-visual-inspection-report': T.template('visual inspection reports'),
  '/ndt-report-templates/paut-phased-array-report': T.template('phased array reports'),
  '/ndt-report-templates/rt-radiography-report': T.template('radiography reports'),
  '/ndt-report-templates/ut-weld-inspection-report': T.template('UT weld reports'),
  '/ndt-report-templates/pt-liquid-penetrant-report': T.template('penetrant reports'),
  // ── Practice tests and exam prep ──
  '/blog/ut-level-2-practice-questions': T.practice('UT', '/ut-level-2-training', 'UT Level 2 training course', '/practical-ndt/ultrasonic-testing-simulator', 'ultrasonic testing simulator'),
  '/blog/mt-level-2-practice-questions-2026-free-mock-exam': T.practice('MT', '/mt-level-2-training', 'MT Level 2 training course', '/practical-ndt/magnetic-particle-simulator', 'magnetic particle simulator'),
  '/blog/pt-level-2-practice-questions-2026-free-mock-exam': T.practice('PT', '/pt-level-2-training', 'PT Level 2 training course', '/practical-ndt/penetrant-testing-simulator', 'penetrant testing simulator'),
  '/blog/rt-level-2-practice-questions-2026-free-mock-exam': T.practice('RT', '/rt-level-2-training', 'RT Level 2 training course', '/practical-ndt/radiography-simulator', 'radiography simulator'),
  '/blog/vt-level-2-practice-questions-2026-free-mock-exam': T.practice('VT', '/vt-level-2-training', 'VT Level 2 training course', '/practical-ndt/visual-testing-simulator', 'visual testing simulator'),
  '/blog/et-level-2-practice-questions-2026-free-mock-exam': T.practice('ET', '/et-level-2-training', 'ET Level 2 training course', '/practical-ndt/eddy-current-simulator', 'eddy current simulator'),
  '/blog/paut-level-2-practice-questions-2026-free-mock-exam': T.practice('PAUT', '/paut-level-2-training-course', 'PAUT Level 2 training course', '/practical-ndt/phased-array-ut-simulator', 'phased array UT simulator'),
  '/ndt-practice-tests': `<strong>Practice questions are the start.</strong> The <a href="/ndt-level-2-training">NDT Level 2 training courses</a> cover each method with Level III answers to your questions, and the <a href="/practical-ndt">Practical NDT simulator</a> lets you rehearse the practical examination.`,
  '/resources/asnt-level-iii-study-guide': `<strong>Studying for the ASNT NDT Level III examinations?</strong> The <a href="/asnt-level-iii-training">ASNT Level III exam preparation course</a> covers the Basic and method examinations, self-paced, with a Level III answering your questions.`,
  '/blog/asnt-level-3-basic-exam-prep': `<strong>Want structured preparation?</strong> The <a href="/asnt-level-iii-training">ASNT Level III exam preparation course</a> covers the Basic examination and the method examinations, self-paced, with a Level III answering your questions.`,
  '/blog/pcn-level-2-exam-guide': `<strong>Is your employer certifying to ASNT SNT-TC-1A instead?</strong> Atlantis does not train for PCN, but the <a href="/ndt-level-2-training">NDT Level 2 training courses</a> follow SNT-TC-1A, and the <a href="/snt-tc-1a-eligibility">SNT-TC-1A eligibility checker</a> shows the hours you need.`,
  '/blog/paut-technician-salary-2026-region-cert-industry': `<strong>Moving into phased array work?</strong> The <a href="/paut-level-2-training-course">PAUT Level 2 training course</a> builds on conventional UT, and the <a href="/practical-ndt/phased-array-ut-simulator">phased array UT simulator</a> gives you scan time before the practical.`,
  '/blog/asnt-snt-tc-1a-certification-requirements': `<strong>Ready to start?</strong> Check your hours with the <a href="/snt-tc-1a-eligibility">SNT-TC-1A eligibility checker</a>, then pick a method in the <a href="/ndt-level-2-training">NDT Level 2 training courses</a>.`,
  '/blog/api-510-570-653-exam-schedule-2026': `<strong>Preparing for one of these windows?</strong> Atlantis offers self-paced exam preparation with instructor Q&amp;A: the <a href="/api-510-training">API 510 exam prep course</a>, <a href="/api-570-training">API 570 training course</a> and <a href="/api-653-training">API 653 training course</a>. API administers the exams and certifies.`,
  '/blog/api-510-exam-prep-study-guide-tips': `<strong>Want a structured course?</strong> The <a href="/api-510-training">API 510 exam prep course</a> is self-paced online with an instructor answering your questions; API administers the exam and certifies.`,
  '/blog/iso-9712-vs-asnt-snt-tc-1a-certification-comparison': `<strong>Going the SNT-TC-1A route?</strong> Atlantis does not train for ISO 9712, but the <a href="/ndt-level-2-training">NDT Level 2 training courses</a> follow ASNT SNT-TC-1A, and the <a href="/snt-tc-1a-eligibility">SNT-TC-1A eligibility checker</a> shows the hours each method needs.`,
  '/blog/iso-9712-certification-process-step-by-step-guide': `<strong>Is your employer on ASNT SNT-TC-1A instead?</strong> Atlantis does not train for ISO 9712, but the <a href="/ndt-level-2-training">NDT Level 2 training courses</a> follow SNT-TC-1A; check your hours with the <a href="/snt-tc-1a-eligibility">SNT-TC-1A eligibility checker</a>.`,
  '/blog/cwi-certification-requirements-cost-career-impact': `<strong>Looking for the course?</strong> The <a href="/aws-cwi-training">AWS CWI exam prep course</a> runs six days, at your facility, online or one-to-one; AWS administers the exam and certifies.`,
  // ── API certification explainers: hand the course searches to the course pages (action 8) ──
  '/api-510-certification': `<strong>Looking for the course rather than the certification rules?</strong> The <a href="/api-510-training">API 510 exam prep course</a> is self-paced online with instructor Q&amp;A; API administers the exam and certifies.`,
  '/api-570-certification': `<strong>Looking for the course rather than the certification rules?</strong> The <a href="/api-570-training">API 570 training course</a> is self-paced online exam preparation with instructor Q&amp;A; API administers the exam and certifies.`,
  '/api-653-certification': `<strong>Looking for the course rather than the certification rules?</strong> The <a href="/api-653-training">API 653 training course</a> is self-paced online exam preparation with instructor Q&amp;A; API administers the exam and certifies.`,
  // ── Written practice: the aerospace page hands the general search to the owner (action 7) ──
  '/consulting/written-practice-for-aerospace': `<strong>Not an aerospace supplier?</strong> For written practices in every other industry, see <a href="/ndt-written-practice-development">NDT written practice development</a>; this page covers aerospace manufacturers and repair stations only.`,
  // ── Method guides hand the service search to the service page (action 9) ──
  '/blog/magnetic-particle-testing-complete-guide': `<strong>Need MT done rather than explained?</strong> See <a href="/magnetic-particle-testing">magnetic particle inspection services</a>: Atlantis technicians perform MT on site across the US, with our ASNT Level III behind the procedures.`,
  '/blog/magnetic-particle-inspection-procedure-interpretation': `<strong>Need the examination done?</strong> See <a href="/magnetic-particle-testing">magnetic particle inspection services</a> for on-site MT in the US, or the <a href="/mt-level-2-training">MT Level 2 training course</a> to learn interpretation.`,
  '/blog/penetrant-testing-complete-guide': `<strong>Need PT done rather than explained?</strong> See <a href="/penetrant-testing">liquid penetrant testing services</a>: Atlantis technicians perform PT on site across the US.`,
  '/blog/ultrasonic-testing-ultimate-guide': `<strong>Need UT done rather than explained?</strong> See <a href="/ultrasonic-testing">ultrasonic testing services</a>: Atlantis technicians perform UT thickness and weld examination on site across the US.`,
  // ── Codes and standards (action 12) ──
  '/blog/asme-b31-3-process-piping-code-explained': PIPING('ASME B31.3'),
  '/blog/asme-b31-3-process-piping-requirements': PIPING('ASME B31.3'),
  '/standards/asme-b31-3-minimum-distance-between-welds': PIPING('ASME B31.3'),
  '/standards/asme-b31-3-acceptance-criteria': PIPING('ASME B31.3'),
  '/blog/asme-b31-1-power-piping-code-explained': PIPING('ASME B31.1'),
  '/blog/asme-b31-8-gas-pipeline-code-2026-decoded': T.code('ASME B31.8', '/pipeline-inspection-services', 'pipeline inspection services'),
  '/standards/asme-b31-8': T.code('ASME B31.8', '/pipeline-inspection-services', 'pipeline inspection services'),
  '/blog/asme-b31-9-building-services-piping-code-2026-decoded': PIPING('ASME B31.9'),
  '/blog/asme-b31-5-refrigeration-piping-code-2026-decoded': PIPING('ASME B31.5'),
  '/blog/aws-d1-1-weld-acceptance-criteria-comprehensive-guide': T.code('AWS D1.1', '/weld-inspection', 'weld inspection services'),
  '/blog/aws-d1-1-ut-acceptance-criteria-explained': T.code('AWS D1.1', '/ultrasonic-weld-inspection', 'ultrasonic weld inspection'),
  '/blog/api-1104-weld-acceptance-criteria-pipeline': T.code('API 1104', '/pipeline-inspection-services', 'pipeline inspection services'),
  '/blog/asme-section-v-article-4-ut-requirements-explained': T.code('ASME Section V Article 4', '/ultrasonic-testing', 'ultrasonic testing services'),
  '/blog/asme-section-v-article-5-ultrasonic-thickness-measurement-requirements': T.code('ASME Section V Article 5', '/ultrasonic-pipe-thickness-testing', 'ultrasonic thickness testing'),
  '/blog/reference-standards-and-block-calibration-in-ut': T.code('ASME Section V', '/ultrasonic-testing', 'ultrasonic testing services'),
  '/blog/asme-section-v-article-6-liquid-penetrant-pt-requirements-explained': T.code('ASME Section V Article 6', '/penetrant-testing', 'liquid penetrant testing services'),
  '/standards/asme-section-v-article-6': T.code('ASME Section V Article 6', '/penetrant-testing', 'liquid penetrant testing services'),
  '/blog/asme-section-v-article-7-magnetic-particle-mt-requirements-explained': T.code('ASME Section V Article 7', '/magnetic-particle-testing', 'magnetic particle inspection services'),
  '/standards/astm-e709': T.code('ASTM E709', '/magnetic-particle-testing', 'magnetic particle inspection services'),
  '/standards/asme-pt-mt-acceptance-criteria': T.code('the ASME acceptance criteria', '/magnetic-particle-testing', 'magnetic particle inspection services'),
  '/standards/asme-section-v-article-9': T.code('ASME Section V Article 9', '/visual-testing', 'visual inspection services'),
  '/standards/asme-section-v-article-10': `<strong>Writing a leak testing procedure?</strong> Our ASNT Level III writes and reviews NDT procedures to ASME Section V through <a href="/consulting/ndt-technical-procedure-development">NDT procedure development</a>; on site in the US, Atlantis technicians perform UT, MT and PT.`,
  '/blog/asme-section-viii-division-1-pressure-vessel-ndt': T.code('ASME Section VIII Division 1', '/consulting/api-510-pressure-vessel-inspector-services', 'pressure vessel NDE'),
  '/standards/asme-section-viii-div-1': T.code('ASME Section VIII Division 1', '/consulting/api-510-pressure-vessel-inspector-services', 'pressure vessel NDE'),
  '/blog/asme-pcc-2-repair-of-pressure-equipment-2026-decoded': T.code('ASME PCC-2 repairs', '/weld-inspection', 'weld inspection services'),
  '/blog/api-570-piping-inspection-code-requirements': `<strong>Need API 570 inspection support or the exam?</strong> Atlantis technicians perform the NDE for your API 570 inspector on site in the US (<a href="/consulting/api-570-piping-inspector-services">API 570 piping inspection support</a>), and the <a href="/api-570-training">API 570 training course</a> prepares candidates for the exam.`,
  '/standards/api-581': `<strong>Need an RBI study?</strong> Atlantis runs <a href="/inspection/risk-based-inspection">risk-based inspection studies</a> remotely to API 580 and API 581; your inspector of record approves the intervals.`,
  '/blog/asme-section-v-article-2-radiographic-testing-rt-requirements-explained': T.rt('ASME Section V Article 2'),
  '/blog/asme-section-v-article-2-radiography-requirements': T.rt('ASME Section V Article 2'),
  '/standards/rt-acceptance-criteria-by-code': T.rt('RT acceptance criteria'),
  // ── Product pages getting the wrong intent (2026-12-12, §97; GSC 28d to 2026-12-09) ──
  // "ndt level 3 requirements" (18 impressions, p14) lands on the Level III consulting page.
  '/consulting/ndt-consulting-level-iii': `<strong>Want to become a Level III yourself?</strong> The <a href="/asnt-level-iii-training">ASNT Level III exam prep course</a> covers the Basic and Method examinations, and the <a href="/asnt-certification">ASNT certification guide</a> sets out the eligibility rules.`,
  // "arizona ndt inspection company" (16, p21), "ndt inspection companies in az" (15, p11) land on the consulting page.
  '/ndt-consulting-arizona': `<strong>Looking for on-site NDT inspection in Arizona?</strong> Atlantis technicians perform UT, MT and PT at your site: see <a href="/inspection-services-arizona">NDT inspection services in Arizona</a> or <a href="${quote('Inspection quote - Arizona')}">request an inspection quote</a>.`,
  // "tofd pcs calculator" (25, p15) lands on the TOFD simulator.
  '/practical-ndt/tofd-simulator': `<strong>Working out probe centre separation?</strong> The free <a href="/tools/tofd-calculator">TOFD calculator</a> gives the PCS for a target depth, the lateral wave and backwall arrival times and flaw tip depth; the simulator below is for practising the scan itself.`,
};

// Old UT Level I city pages: hand the national course search to the course page (action 8).
const UT1_CITIES = { 'baton-rouge': 'Baton Rouge', baytown: 'Baytown', beaumont: 'Beaumont', 'corpus-christi': 'Corpus Christi', houston: 'Houston', 'oklahoma-city': 'Oklahoma City', 'pasadena-texas': 'Pasadena', 'port-arthur': 'Port Arthur', 'texas-city': 'Texas City', tulsa: 'Tulsa', wichita: 'Wichita' };
for (const [slug, name] of Object.entries(UT1_CITIES)) {
  LINES[`/training/ultrasonic-testing-level-i-${slug}`] = `<strong>This page is about UT training for ${name}-area technicians.</strong> For the course itself (theory, practical and certification under SNT-TC-1A), see <a href="/ut-level-1-training">UT Level 1 training</a>.`;
}

// US inspection hubs: a direct answer and the quote link in the first screen (action 9).
const HUBS = { alabama: 'Alabama', alaska: 'Alaska', arizona: 'Arizona', california: 'California', florida: 'Florida', houston: 'Houston', huntsville: 'Huntsville', illinois: 'Illinois', indiana: 'Indiana', louisiana: 'Louisiana', massachusetts: 'Massachusetts', michigan: 'Michigan', mississippi: 'Mississippi', 'new-jersey': 'New Jersey', 'new-york': 'New York', ohio: 'Ohio', oklahoma: 'Oklahoma', pennsylvania: 'Pennsylvania', phoenix: 'Phoenix', texas: 'Texas', washington: 'Washington' };
for (const [slug, name] of Object.entries(HUBS)) {
  LINES[`/inspection-services-${slug}`] = `<strong>Need UT, MT or PT inspection in ${name}?</strong> Atlantis technicians are mobilized to your site; send the asset list, the code and the site address and we reply within one business day. <a href="${quote(`Inspection quote - ${name}`)}">Request an inspection quote</a>.`;
}

export const FIRST_SCREEN_LINES = LINES;
export const FIRST_SCREEN_CLASS = 'not-prose my-5 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm leading-relaxed text-foreground [&_a]:font-semibold [&_a]:text-primary [&_a]:underline';

export function firstScreenLine(path) {
  const p = String(path || '').replace(/\/$/, '') || '/';
  return LINES[p] || null;
}
export function firstScreenHtml(path) {
  const line = firstScreenLine(path);
  return line ? `<aside data-first-screen="2026-12" class="${FIRST_SCREEN_CLASS}"><p>${line}</p></aside>` : '';
}
