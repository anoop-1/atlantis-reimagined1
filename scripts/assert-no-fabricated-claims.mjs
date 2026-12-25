#!/usr/bin/env node
/**
 * assert-no-fabricated-claims — standing gate for claims Atlantis NDT never made true.
 *
 * WHY THIS EXISTS
 * A "95% first-time pass rate", "50+ ASNT Level III consultants" and a
 * "Houston-based team" / "Training in Houston, Dubai, Hyderabad" layer kept
 * resurfacing in Google snippets (Honolulu training page, /ndt-consulting-{state})
 * long after the 2026-09-10 cleanup, because each copy lived in a different
 * layer: a React component, a prerender template, a route module, blogs.json.
 * This asserts on all layers at once. Run it before every commit.
 *
 * WHAT IS TRUE (and may be said instead)
 *   - Atlantis NDT is led by Anoop Rayavarapu, ASNT NDT Level III (founder)
 *   - training is ASNT SNT-TC-1A-based, Level III-led, delivered online,
 *     live-virtual, or onsite at the client's facility
 *
 * WHAT IS A VIOLATION (exit 1)
 *   PASS-RATE      an 85-99% pass-rate figure, or any "our/proven ... NN% ... pass"
 *                  claim (third-party exam statistics in the 20-80% band —
 *                  API ICP, CWI, ASNT Basic — are NOT flagged)
 *   LEVEL-III-TEAM "50+ / over 50 / fifty-plus ... Level III", "team of 50+ ..."
 *   RESPONSE-PROMISE "24-48 hours" response/deployment promises (only when an
 *                  Atlantis/we/our/deploy/response word is within 150 chars)
 *   LOCATION       "Houston-based team", "Training in Houston, Dubai, Hyderabad",
 *                  "our Hyderabad centre/lab", i.e. implied training centres
 *   FOUNDER-CREDENTIAL "API 5xx/653", "ISO 9001 Lead Auditor", "CWI" or
 *                  "Authorized Inspector" within ~150 chars after "Rayavarapu" /
 *                  "our founder" (he is ASNT NDT Level III only — 2026-10-07);
 *                  2026-10-11: also ET in his Level III method list ("(UT, RT,
 *                  MT, PT, VT, ET)", "UT/RT/MT/PT/VT/ET", "... VT and ET"),
 *                  "six methods", and "12+ ... years" (he holds five methods —
 *                  UT, RT, MT, PT, VT — and has 11+ years of field experience).
 *                  These rules self-test on known-bad/known-good strings first.
 *
 * SCOPE
 *   src/** and scripts/** sources (.ts .tsx .mjs .js .json), excluding
 *   node_modules, dist, .claude, .tsdata, *.backup*, and raw analytics dumps
 *   (GSC/GA4 query exports, indexing queues, audit logs) that never ship.
 *   --dist   also scan dist/**\/*.html (the crawler-facing layer) if present
 *   --verbose  print every hit
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, dirname, relative, sep } from 'path';
import { fileURLToPath } from 'url';
import { PRACTICAL_CLAIM_RULES, practicalClaimSelfTest, releasePracticalHandoff } from './practical-ndt-claims.mjs'; // 2026-10-12 PRACTICAL-FIRST-CLAIM

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const VERBOSE = process.argv.includes('--verbose');
const WITH_DIST = process.argv.includes('--dist');

// 2026-10-04: ASNT Level III family — sources whose copy is only Level III
// pages, plus their crawler output (scanned with --dist). Used to scope rules
// whose legacy copies elsewhere on the site have not been swept yet.
const LEVEL3_FAMILY = /^(?:src\/pages\/asnt-level-iii-training\.tsx|src\/pages\/resources\/asnt-level-iii-study-guide\.tsx|src\/components\/CertTrainingLocationPage\.tsx|src\/data\/training-gap-pages\.json|dist\/(?:asnt-level-iii-[^/]+|training\/asnt-level-iii-training-[^/]+|resources\/asnt-level-iii-study-guide)\/index\.html)$/;

// 2026-10-11: window after the founder's name for the method-list rules below. It
// skips inline tags and may cross a sentence boundary, but never the end of a
// paragraph, list item, table cell, heading or byline <div>, nor a JSON "\n".
const FOUNDER_LIST_WINDOW = String.raw`(?:Rayavarapu|\b[Oo]ur founder)(?:(?!<\/(?:p|li|div|td|th|section|h[1-6])>|\\n)(?:<[^>]*>|[^\n<])){0,260}?`;

// 2026-10-18 copy sweep (owner decisions, CLAUDE.md §59.2): files the sweep rules below apply to.
// Out of scope: one-shot generators the build does not run, fixer/matcher scripts whose patterns
// are search terms, gate scripts that hold the forbidden phrases, and notes.
const SWEEP_SCOPE = /^(?:src\/|scripts\/(?!(?:day\d|year-20|generate-round5|content-quality|blog-quality-pass|fix-|satellite-upgrade\/|training-release-2026-10|editorial-quality-pass|editorial-legacy-claims|home-first-screen|houston-training|level3-training|online-training|canada-certification|training-geo-honesty|depth-faq|practical-ndt-claims|consulting-release)))/;

export const RULES = [
  // ── pass-rate claims ───────────────────────────────────────────────────
  ['PASS-RATE', /(?<![-–\d.])(?:8[5-9]|9\d|100)(?:\.\d)?(?:\s?[-–]\s?(?:8[5-9]|9\d|100))?\s?%\+?\s+(?:first[- ](?:time|attempt)\s+|exam\s+|training\s+|certification\s+|overall\s+|student\s+|cohort\s+)?pass(?:es|ing)?\b(?!\s*(?:mark|score|grade|threshold|point))/i],
  ['PASS-RATE', /\bpass(?:ing)?[- ]rates?\s+(?:of|above|over|exceeding)\s+(?:8[5-9]|9\d)\s?%/i],
  ['PASS-RATE', /\b(?:our|proven|atlantis(?: ndt)?['’]?s?)\b[^.<"`]{0,50}\b\d{2}(?:[-–]\d{2})?\s?%[^.<"`]{0,25}\bpass(?:es|ing)?\s+rates?/i],
  ['PASS-RATE', /(?<!\bif\s)(?<![-–\d.])(?:8[5-9]|9\d)\s?%\s+of\s+(?:our\s+)?(?:students|candidates|trainees|graduates|delegates)\s+pass/i],
  // ── team-size claims of many Level IIIs ────────────────────────────────
  ['LEVEL-III-TEAM', /\b(?:[2-9]\d|1\d\d)\+\s*(?:certified\s+|qualified\s+)?(?:ASNT\s+)?(?:NDT\s+)?Level[- ]?(?:III|3)\b/i],
  ['LEVEL-III-TEAM', /\b(?:over|more than)\s+(?:[2-9]\d|fifty|forty|thirty)\s+(?:certified\s+)?(?:ASNT\s+)?(?:NDT\s+)?Level[- ]?(?:III|3)\b/i],
  ['LEVEL-III-TEAM', /\bfifty[- ]plus\s+(?:certified\s+)?(?:ASNT\s+|NDT\s+)?(?:Level|specialists|consultants|instructors|experts|professionals)/i],
  ['LEVEL-III-TEAM', /\bteam of\s+\d{2,}\+?\s*(?:certified\s+|qualified\s+)?(?:ASNT|NDT|Level|consultants|instructors|specialists|experts|professionals|inspectors)/i],
  ['LEVEL-III-TEAM', /\b(?:[2-9]\d|1\d\d)\+\s*(?:certified\s+)?(?:ASNT\s+)?(?:NDT\s+)?(?:consultants|instructors|Level III experts)\b/i],
  // ── physical-location implications for training / consulting ───────────
  ['LOCATION', /\bHouston[- ](?:based|headquartered)\s+team\b/i],
  ['LOCATION', /\b(?:training|courses?|classes|available|delivered|delivery|offered)\s+(?:in|at|across)\s+(?:Houston|Dubai|Hyderabad|India)\s*,\s*(?:Houston|Dubai|Hyderabad|Riyadh|Saudi)/i],
  ['LOCATION', /\b(?:in|across)\s+Houston,\s+Dubai,\s+(?:Hyderabad|India)(?:,\s+(?:and\s+)?Riyadh)?,?\s+(?:and|&)\s+online\b/i],
  ['LOCATION', /\bHouston,\s+Dubai,\s+(?:Hyderabad|India)\s*(?:&|and)\s+online\b/i],
  ['LOCATION', /\bour\s+(?:Houston|Dubai|Hyderabad|Riyadh)\s+(?:training\s+|technical\s+)?(?:centre|center|campus|facility|lab|hub)\b/i],
  ['LOCATION', /\bHyderabad\s+(?:technical|training)\s+(?:centre|center)\b/i],
  ['LOCATION', /\b(?:including|in|across)\s+(?:Dubai|Houston|Hyderabad)(?:\s*\((?:USA|UAE|India)\))?,\s+(?:Dubai|Houston|Hyderabad)\b/i],
  ['LOCATION', /\b(?:Dubai|Hyderabad|Houston|India|Riyadh|Mumbai)\s+(?:NDT\s+)?training\s+(?:centre|center|campus|facility|lab)s?\b/i],
  ['LOCATION', /\bAtlantis\b[^.<"\x60]{0,30}\bTraining\s+Cent(?:re|er)s?\b/i],
  ['LOCATION', /\bour\s+(?:Houston|Dubai|Hyderabad|Riyadh|Mumbai|Singapore)\s+(?:NDT\s+)?(?:lab|laboratory|classroom|campus)s?\b/i],
  // ── headcount of certified staff ───────────────────────────────────────
  ['LEVEL-III-TEAM', /\b\d{2,}\+\s*(?:certified|qualified)\s+(?:NDT\s+)?(?:consultants|instructors|specialists|experts|professionals)\b/i],
  // ── unverified response / mobilisation promises (Atlantis-promise context only) ──
  ['RESPONSE-PROMISE', /\b24\s?[-–]\s?48\s?(?:-?\s?h\b|hrs?\b|hours?\b)/i,
    /\b(?:Atlantis|we|our|us|deploy\w*|mobili[sz]\w*|respon\w*|turnaround|dispatch\w*|on[- ]site|consultants?|quote|proposal)\b/i],
  // ── 2026-10-02 round 2 ────────────────────────────────────────────────
  // NON-ASNT-SCHEME-OFFER: Atlantis training is ASNT SNT-TC-1A, plus the 6-day AWS CWI
  // exam prep (2026-11-18) and API 510/570/580/653 exam prep (2026-11-28, owner; see
  // API-COURSE-CLAIM below). It does not offer CSWIP, PCN, ISO 9712 or ISNT training or
  // exam prep. Third-party descriptions of those schemes are fine; an Atlantis offer
  // is not. Rules flagged NEG are skipped when a denial precedes the match
  // ("Atlantis NDT does not offer API 653 exam preparation").
  ['NON-ASNT-SCHEME-OFFER', /\bCWI Plus\b/i],
  ['NON-ASNT-SCHEME-OFFER', /\bAtlantis(?: NDT)?(?:['’]s?)?\s+(?:AWS\s+)?(?:CWI|CSWIP|PCN|ISO 9712|ISNT)\s+(?:exam\s+)?(?:prep|preparation|coaching|course|training|program|programme|route|cohort)s?\b/i],
  ['NON-ASNT-SCHEME-OFFER', /\b(?:CWI|CSWIP) (?:study support|study program|prep plan|prep block|prep cohort)s?\b/i, null, 'NEG'],
  ['NON-ASNT-SCHEME-OFFER', /\b(?:AWS )?(?:CWI|CSWIP(?: 3\.\d[A-Z]?)?)(?: \/ CSWIP(?: 3\.\d[A-Z]?)?)? (?:exam )?prep(?:aration)? (?:included|available as add-on|is delivered|block)\b/i],
  ['NON-ASNT-SCHEME-OFFER', /\b(?:offers?|provides?|runs?|delivers?|includes?|help)\s+(?:both\s+)?(?:Level I, II,? and III\s+)?(?:[A-Z]{2,4}\s+)?(?:training\s+and\s+)?(?:ASNT\s*(?:SNT-TC-1A\s*)?(?:and|\/|&)\s*)?(?:AWS CWI|CWI|CSWIP|PCN|(?:EN )?ISO 9712|ISNT)(?:\s*(?:\/|,|and)\s*(?:CWI|CSWIP|PCN|ISO 9712|ISNT))*\s+(?:exam\s+)?(?:training|prep|preparation|courses?|coaching|certification programs?)\b/i, null, 'NEG'],
  ['NON-ASNT-SCHEME-OFFER', /\bASNT(?: SNT-TC-1A)?\s*(?:and|\/|&)\s*ISO 9712\s+(?:exam\s+)?(?:training|prep|preparation|courses?)\b/i, null, 'NEG'],
  ['NON-ASNT-SCHEME-OFFER', /\b(?:CSWIP|PCN|ISO 9712) Preparation"/],
  ['NON-ASNT-SCHEME-OFFER', /\bprepare candidates for all of these\b/i],
  // 2026-10-04: /training/cwi-training-{city} rendered "CWI Certification Training
  // in Tampa", "Atlantis NDT delivers CWI Certification Training", Course schema,
  // "AWS Certified Welding Inspector preparation in Tampa" + "Ask about the next
  // cohort" — none of which the rules above caught, because the offer was built
  // from template variables. These catch the rendered copy (run with --dist) and
  // the product-name literals / data keys the templates were built from.
  ['NON-ASNT-SCHEME-OFFER', /\b(?:AWS )?CWI (?:Certification )?(?:Training|Course|Seminar|Exam Prep|Prep(?:aration)?)(?= in [A-Z]|["'`])/, null, 'NEG'],
  ['NON-ASNT-SCHEME-OFFER', /\b(?:Atlantis(?: NDT)?|[Ww]e)(?:<\/strong>)?\s+(?:delivers?|offers?|provides?|runs?|teach(?:es)?)\s+(?:the\s+)?(?:AWS\s+)?CWI\s+(?:Certification\s+)?(?:training|prep|preparation|courses?|seminars?|programmes?|programs?|cohorts?)\b/i, null, 'NEG'],
  ['NON-ASNT-SCHEME-OFFER', /\bCertified Welding Inspector\b(?: \(CWI\))?(?: exam(?:ination)?)? (?:preparation|prep|training|course|seminar|cohort)s? in [A-Z]/, null, 'NEG'],
  ['NON-ASNT-SCHEME-OFFER', /["']cwi-training["']\s*:\s*\{/],
  ['NON-ASNT-SCHEME-OFFER', /\bcwi\s*:\s*\{\s*name:\s*['"](?:AWS )?Certified Welding Inspector['"]/],
  ['NON-ASNT-SCHEME-OFFER', /"@type"\s*:\s*"Course"\s*,\s*"name"\s*:\s*"[^"]*\bCWI\b/],
  // API-COURSE-CLAIM (2026-11-28, owner): Atlantis offers self-paced online API 510/570/580/653 exam prep
  // with instructor Q&A. API administers the examinations and issues the certification; Atlantis is not an
  // API-approved, -accredited or -endorsed training provider, and no course length is stated.
  ['API-COURSE-CLAIM', /\b(?:Atlantis(?: NDT)?|[Ww]e|[Oo]ur (?:API )?(?:course|training|exam prep))\b[^.<"]{0,60}\b(?:is|are|has been|as)\s+(?:an?\s+)?(?:API[- ](?:approved|accredited|authori[sz]ed|endorsed|licensed)\b|official API\b|approved by (?:API|the American Petroleum Institute)\b|an? API (?:TPCP|training provider)\b)/i, null, 'NEG'],
  ['API-COURSE-CLAIM', /\b(?:Atlantis(?: NDT)?|[Ww]e)\b[^.<"]{0,40}\b(?:issues?|grants?|awards?|administers?|proctors?)\b[^.<"]{0,20}\bAPI (?:510|570|580|653|ICP)\b[^.<"]{0,20}\b(?:certifications?|certificates?|exams?|examinations?)\b/i, null, 'NEG'],
  ['API-COURSE-CLAIM', /\bAPI (?:510|570|580|653) (?:training|course|exam prep(?:aration)?)\b[^.<"]{0,30}\b(?:\d+|five|six|ten)[- ](?:day|week|hour)s?\b[^.<"]{0,20}\bAtlantis\b|\bAtlantis(?: NDT)?(?:['’]s)? (?:\d+|five|six|ten)[- ](?:day|week|hour) API (?:510|570|580|653)\b/i],
  // CLAIMED-APPROVAL: approvals/listings Atlantis does not hold.
  ['CLAIMED-APPROVAL', /\b(?:ADNOC|Aramco|SABIC|PDO|KOC|QatarEnergy)(?:\s*(?:and|&|\/)\s*(?:Saudi\s+)?(?:ADNOC|Aramco|SABIC|PDO|KOC))?[- ]approved\s+(?:training\s+)?(?:programs?|programmes?|courses?|training)\b/i],
  ['CLAIMED-APPROVAL', /["'](?:Saudi Aramco Approved|SABIC Recogni[sz]ed|ADNOC Approved)["']/],
  ['CLAIMED-APPROVAL', /\bour [A-Z][a-z]+ entity is [A-Z]{2,}-listed\b/],
  // PRICE-HINT: copy implying Atlantis publishes rates.
  ['PRICE-HINT', /\blists?\b[^.<"]{0,80}\btypical rates\b/i],
  // INVENTED-CASE-STUDY: engagement outcomes Atlantis cannot evidence.
  ['INVENTED-CASE-STUDY', /\bAnonymi[sz]ed Case Study\b/i],
  ['INVENTED-CASE-STUDY', /\b\d{1,2}% below (?:the )?(?:previous|prior|open[- ]enrol\w*)\b/i],
  ['INVENTED-CASE-STUDY', /\bcost[- ]per[- ]head\b[^.]{0,40}\b\d{1,2}% below\b/i],
  // 2026-10-11 (owner: remove every claim the business cannot evidence). The only real
  // case studies are the two in src/data/case-stories-2026-10.json. These shapes carried
  // invented clients and outcomes across ~45 retired blog posts (301'd in vercel.json), 75
  // blog sections, six consulting pages and the /digital-twins pricing card.
  ['INVENTED-CASE-STUDY', /\bSample client outcomes\b/i],
  ['INVENTED-CASE-STUDY', /\bAnonymi[sz]ed customer quote\b|\bCustomer Profile \(Anonymi[sz]ed\)|\bcustomer — a large operator in this sector\b/i],
  ['INVENTED-CASE-STUDY', /\b(?:Level III|Level 3) of record on (?:Saudi )?Aramco\b/i],
  ['INVENTED-CASE-STUDY', /\bReal customer outcomes\b/i],
  ['CLAIMED-APPROVAL', /\bSource-code escrow with Iron Mountain\b|\bhours of (?:ASNT )?Level III consulting included annually\b/i],
  ['CLAIMED-APPROVAL', /\b(?:Atlantis|Our)\b[^.<"`]{0,40}\bAchieves ISO 9001\b|\bNew ASNT Level III Training Facility\b/i],
  ['PASS-RATE', /\b(?:our|we have run|Atlantis)\b[^.<"]{0,80}\b\d{2}% (?:\w+ ){0,2}pass rates?\b/i, null, 'NEG'],
  // ERP-TIMELINE: owner rule — ERP implementation is "typically 2 to 4 weeks from
  // kickoff; depends on how clean your existing records are". Any other week
  // range on an ERP surface is a violation. Scoped to ERP files (5th element).
  ['ERP-TIMELINE', /\b(?:implementation|go-live|goes live|go live|migration|onboarding|rollout|deployment)\b[^.<"`]{0,50}\b(?!2\s?(?:–|-|to)\s?4\s?weeks)\d{1,2}\s?(?:–|-|to)\s?\d{1,2}\s?weeks?\b/i,
    /\b(?:Atlantis|our|we)\b|ERP/i, null,
    /^(?:src\/pages\/erp\/|src\/components\/(?:ErpLocationPage|ERPSoftwareCityPage)\.tsx|src\/pages\/NdtErpVsGenericErp\.tsx)/],
  ['ERP-TIMELINE', /Typical timeline:? \d{1,2}\s?(?:–|-|to)\s?\d{1,2} weeks/i],
  // ERP-CORROSION-RATE: the ERP does not calculate or trend corrosion rates.
  ['ERP-CORROSION-RATE', /procedure libraries; corrosion-rate trending/i],
  // ── 2026-10-04 Level III family ───────────────────────────────────────
  // NAS 410 / EN 4179 personnel are certified by their employer under its
  // written practice with a Responsible Level 3. Atlantis neither delivers nor
  // examines that qualification; its offer is ASNT Level III exam preparation
  // and SNT-TC-1A Level III services. Denials ("Atlantis does not ... NAS 410")
  // and questions ("Does Atlantis offer NAS 410 training?") are not flagged.
  // 2026-10-10 owner (CLAUDE.md §51): Atlantis DOES offer NAS 410 Level 3 *services*
  // (written practices, procedure approval, Nadcap audit support) through an associate who
  // holds NAS 410 Level 3. The founder is not NAS 410 Level 3 (FOUNDER-CREDENTIAL below).
  // NAS 410 training, qualification and examinations delivered by Atlantis stay blocked.
  ['NON-ASNT-SCHEME-OFFER', /\bdelivered and examined by Atlantis\b/i],
  ['NON-ASNT-SCHEME-OFFER', /\b(?:plus|and to|including)\s+NAS[- ]?410\s*(?:\/|and|&)\s*EN 4179 aerospace qualification\b/i],
  ['NON-ASNT-SCHEME-OFFER', /\bAtlantis(?: NDT)?\b(?:(?!\b(?:not|no|never|nor|only)\b|n['’]t\b)[^.;<"`]){0,60}\b(?:delivers?|offers?|provides?|trains?|examines?|runs?)\b(?:(?!\b(?:not|no|never|nor)\b|n['’]t\b)[^.;(<"`]){0,40}\bNAS[- ]?410\b[^.;<"`]{0,30}\b(?:training|qualification|examinations?|courses?)\b/i, null, 'NEG'],
  ['NON-ASNT-SCHEME-OFFER', /\bNAS[- ]?410\b[^.;<"`]{0,60}\b(?:training|qualification|examination)\b[^.;<"`]{0,40}\b(?:delivered|examined|provided|run) by Atlantis\b/i, null, 'NEG'],
  // NAS410-RL3-HOLDER (2026-10-18 consulting teardown): the Responsible Level 3 designation is
  // held by the associate who holds NAS 410 Level 3, never by Atlantis or the founder. Fails on
  // "we hold it under contract" / "Atlantis holds Responsible Level 3" / "we hold the Responsible
  // Level 3" unless "associate" follows in the same sentence.
  ['NAS410-RL3-HOLDER', /\b(?:we hold it under contract|Atlantis(?: NDT)? holds (?:the )?Responsible Level 3|we hold the Responsible Level 3)\b(?![^.;<"`]*\bassociate\b)/i],
  // SECURITY-CLAIM (2026-10-10, CLAUDE.md §48): certifications, cipher suites and
  // uptime SLAs Atlantis has never evidenced. ~50 ERP/DT FAQ answers claimed
  // "ISO 27001-certified infrastructure", "AES-256 / TLS 1.3" and "99.95% uptime".
  // What is true (src/data/erp-decision.json → security): cloud service or own
  // infrastructure, hosting agreed before go-live, access/backups/retention in the
  // rollout plan, records exportable. Third-party mentions (Oracle's SLA, a buyer
  // question "ask for their ISO 27001 certificate") are not matched: the patterns
  // only catch the claim shapes, and uptime needs an Atlantis word nearby.
  ['SECURITY-CLAIM', /\bISO 27001[- ](?:certified|hosted|hosting|infrastructure)\b|\bISO 27001 (?:hosted|infrastructure|controls are mapped)\b|\bTLS 1\.3 in transit\b|\bAES-256 (?:at rest|at-rest)\b/i],
  ['SECURITY-CLAIM', /\b(?:Atlantis|our platform|our cloud)\b[^"`<]{0,150}?\b99\.9\d?% uptime\b/i],
  // QUOTE-24H: REMOVED 2026-10-04 — owner confirmed "quote within 24 hours" is a
  // real promise. SUPERSEDED 2026-10-18: the owner's only time promise is now
  // "we reply within one business day" — see TIME-PROMISE below.
  // ── 2026-10-04 owner-approved headline figures ────────────────────────
  // TRAINEE-COUNT: the only approved trainee figure is "1,000+ technicians
  // trained" (site-wide, worldwide). Country/region counts are not approved
  // (they would exceed the total). Cohort ranges ("cohorts of 4-25 technicians
  // trained") are not counts and are skipped by the lookbehind.
  ['TRAINEE-COUNT', /(?<![-–\d.,])(?!1,000\+\s)\d[\d,]*\+?\s+(?:technicians|students|candidates|professionals)\s+(?:trained|certified)\b/i],
  // INSPECTION-COUNT: the only approved form is "1,500+ inspection activities";
  // any "N inspections completed/performed/delivered" count fails.
  ['INSPECTION-COUNT', /(?<![-–\d.,])\d[\d,]*\+?\s+inspections\s+(?:successfully\s+)?(?:completed|performed|delivered)\b/i],
  // LEVEL3-EXAM-FACT: figures ASNT does not publish (checked on asnt.org
  // 2026-10-04): Prometric delivery, 60-80-question method exams, a fixed
  // 70%/80% pass mark, the 4,200 / 12,600-hour Level III experience figures.
  ['LEVEL3-EXAM-FACT', /\bPrometric\b|\b60\s?[-–]\s?80 questions\b|\b(?:4,200|12,600) (?:documented )?hours\b|\b(?:You need|need) 70% to pass\b|\b70% (?:overall|for the Basic)\b|\b80% (?:overall|for the Method)\b/i, null, null, LEVEL3_FAMILY],
  // ── 2026-10-07 founder credentials ────────────────────────────────────
  // FOUNDER-CREDENTIAL: owner decision 2026-10-07 — Anoop Rayavarapu is ASNT
  // NDT Level III ONLY. He is not an API 510/570/653 inspector, not an ISO 9001
  // Lead Auditor, not a CWI. Fails when one of those credentials appears within
  // ~150 chars after "Rayavarapu" / "our founder" in the same sentence (the
  // window stops at ". ", ";", a quote, or a JSON "\n"; HTML tags are skipped).
  // Code references used as subject matter ("damage-mechanism review per API
  // 571", "the API 653 inspector of record on the owner's side", "your
  // Authorized Inspector") are not credentials and are excluded by lookbehind.
  ['FOUNDER-CREDENTIAL', new RegExp(
    String.raw`(?:Rayavarapu|\b[Oo]ur founder)(?:(?!</(?:p|li|div|td|th|section|h[1-6])>)(?:<[^>]*>|(?!\.\s|\.<|\\n)[^;"\n<])){0,150}?` +
    String.raw`(?:(?<!\b(?:per|to|under|of|the|with|for|by|your|owner's|owner’s|in|on|from|against|vs\.?)\s)API\s?(?:5\d\d|653)\b` +
    String.raw`|ISO 9001(?::2015)?(?:<\/a>)?\s+[Ll]ead[- ][Aa]uditor` +
    String.raw`|(?<!\b(?:your|the|owner's|owner’s|nominated|AWS)\s)\bCWI\b` +
    String.raw`|(?<!\b(?:your|the|owner's|owner’s|nominated)\s)Authori[sz]ed Inspector` +
    String.raw`|NAS[- ]?410 Level (?:III|3)\b)`)],
  // 2026-10-11 (owner): the founder is ASNT NDT Level III in FIVE methods — UT, RT,
  // MT, PT, VT — with 11+ years of international NDT field experience. 586 built
  // pages had said "(UT, RT, MT, PT, VT, ET)", "six methods" or "15+ years".
  // FOUNDER_LIST_WINDOW may cross a sentence boundary ("... founder & CEO of
  // Atlantis NDT. ASNT NDT Level III certified across six methods") but stops at
  // the end of the paragraph / list item / cell / byline element. The method list
  // must follow "Level III" closely, so ET in a course or service list elsewhere
  // in the paragraph ("Atlantis trains UT, RT, MT, PT, VT and ET") is not matched.
  ['FOUNDER-CREDENTIAL', new RegExp(FOUNDER_LIST_WINDOW +
    String.raw`Level (?:III|3)\b(?:(?!\.\s)[^;\n<(]){0,40}?` +
    String.raw`(?:\((?=[^)]{0,80}\bET\b)(?:UT|RT|MT|PT|VT|ET)\b[^)]{0,80}\)` +                       // (UT, RT, MT, PT, VT, ET)
    String.raw`|\b(?=(?:[A-Z]{2,4}\/){1,8}ET\b|ET\/)(?:UT|RT|MT|PT|VT|ET|PAUT|TOFD)(?:\/(?:UT|RT|MT|PT|VT|ET|PAUT|TOFD)){2,}\b` + // UT/RT/MT/PT/VT/ET
    String.raw`|\b(?:UT|RT|MT|PT|VT),\s(?:(?:UT|RT|MT|PT|VT),\s)*(?:and\s)?ET\b` +                     // UT, RT, ..., ET
    String.raw`|\b(?:UT|RT|MT|PT|VT),?\sand\sET\b)`)],                                                   // ... VT and ET
  ['FOUNDER-CREDENTIAL', new RegExp(FOUNDER_LIST_WINDOW +
    String.raw`Level (?:III|3)\b(?:(?!\.\s)[^;\n<]){0,60}?\b(?:six|6) (?:NDT |ASNT )?methods\b`)],
  // Years of experience: same-sentence window as the rule above it.
  ['FOUNDER-CREDENTIAL', new RegExp(
    String.raw`(?:Rayavarapu|\b[Oo]ur founder)(?:(?!</(?:p|li|div|td|th|section|h[1-6])>)(?:<[^>]*>|(?!\.\s|\.<|\\n)[^;"\n<])){0,200}?` +
    String.raw`\b(?:1[2-9]|[2-9]\d)\+?\s+(?:years|yrs)\b`)],
  // 2026-10-12 (§56 review): Level III consulting answers listed ET beside the five methods
  // the founder holds, and promised a fixed turnaround nobody had evidenced.
  ['LEVEL3-METHODS', /methods can (?:you|be|we) cover(?:ed)?\??(?:<[^>]*>|["\s:,]|"a"|text){0,40}[^<"]{0,80}\bVT,? and ET\b/i],
  ['TURNAROUND-PROMISE', /returned signed and stamped within (?:two|three|\d+)\s*(?:to|-|–)\s*(?:three|four|five|\d+) business days/i],
  // 2026-12-25 (owner): only the clients he named may be shown (src/data/client-logos.json).
  ['CLIENT-LOGO', /\/logos\/clients\/(?!(?:qatarenergy|qatarenergy-lng|tuv-rheinland|ast-spacemobile|metro-steel-usa)\.png)|Trusted by (?:<[^>]*>)?Industry Leaders|NDT Consulting Client"/i],
  // 2026-10-18 (inspection release): removed from the inspection owners and their templates;
  // invented sizing figures, unverified equipment, invented shares and outcomes, cohorts, plural
  // Level III teams, qualified-team claims and the old 24-hour quote lines must not return.
  ['INSPECTION-CLAIM', /Sizing accuracy: ±1-2 mm|inspectors run Olympus OmniScan X3|approximately 15% of all industrial NDT|inspection-planning effort reduced \d|Atlantis MT Pack|Level II MT cohort|practical week runs full calibration drill|Our ASNT Level III engineers|Replaces RT in most onshore applications|PAUT replacing RT for most weld applications|ASME qualified outage support teams|ASME\/NRC qualified|NRC qualified, ASME|AISC certified inspectors|NAS-410 certified, NADCAP compliant/i],
  ['INSPECTION-CLAIM', /Tailored \$\{(?:cityName|city\.name|v\.name)\}[^`]{0,40}quote within 24 hours|sectors with certified \$\{(?:m\.short|method\.shortName)\} inspection teams/],
  ['INSPECTION-CLAIM', /within 24 hours|24-hour turnaround/i, null, null, /^src\/data\/(?:deep-content\/inspection__(?:pressure-vessel-inspection-services|piping-circuit-inspection-cml)\.json|inspection-release-2026-10-18\.json)$/],
  // 2026-10-18 (software workstream): one version of each Atlantis software fact. The ERP does not do FFS
  // (no "API 579 input bundle"), the field app is an installable web app (not iOS/Android apps), certificate
  // currency is warned about (not "enforced at signature" / "stops that technician"), and USA/Canada ERP plans
  // are published (never "Atlantis does not publish a price").
  ['SOFTWARE-CLAIM', /\bAPI 579 (?:input|FFS input)? ?bundle\b|\bfeeds API 579 fitness-for-service\b|\benforced at (?:the moment of )?signature\b|\bexpired certificate stops that technician\b|\bAtlantis does not publish a price\b|\biOS and Android offline capture\b/i],
  // 2026-10-18 (owner, copy sweep): the only time promise is "we reply within one business day"; online
  // theory is self-paced with ASNT Level III support (no live classes); the founder's methods are named
  // (UT, RT, MT, PT, VT), not "multi-method"; Atlantis holds no ISO 9001 certification. Third-party facts
  // (Prometric score reports within 24 hours, ITP witness-point notice of 24-72 hours, MT bath checks)
  // do not match. Scoped to SWEEP_SCOPE.
  ['TIME-PROMISE', /\b(?:Free Quote|Quote) 24h\b|\(24-?Hr Response\)|\(24hr Response\)|\| Same-Day Quote\b|\+ same-day quote\b|Free Consultation \+ Tailored Quote within 24 Hours/, null, null, SWEEP_SCOPE],
  ['TIME-PROMISE', /\b(?:quotes?|quoted|reply|replies|respond|responds|consultation|proposal|calls? back)\b[^.<"`]{0,30}\bwithin 24 (?:hours|hrs|h)\b/i, null, null, SWEEP_SCOPE],
  ['TIME-PROMISE', /sign-off,? (?:\(|on a |with )?24[- ]?h(?:our)? turnaround|\(24-hour turnaround\)|24-hour quote turnaround|(?:^|[.>]\s*)24-hour response\.|— 24-hour response,/i, null, null, SWEEP_SCOPE],
  ['TIME-PROMISE', /\bmobili[sz]\w*\s+(?:on site\s+|statewide\s+|to (?:the )?(?:site|plant)\s+)?(?:with)?in\s+24\s*(?:–|-|to)\s*72\s*hours\b|\b24\s*(?:–|-|to)\s*72[- ]hour mobili[sz]ation\b|on-site mobilisation 24-72/i, null, null, SWEEP_SCOPE],
  ['LIVE-CLASS', /(?<!\bno )(?<!\bnot )\blive[- ]online (?:or|and) on-?site\b|\b[Oo]nline, live-virtual\b|\blive-virtual (?:classroom|classes|cohorts?|delivery)\b|(?<!\bno )(?<!\bare no )\blive online (?:theory|classroom|classes|cohorts?|sessions)\b|\blive, instructor-led\b|\blive instructor support\b/i, null, null, SWEEP_SCOPE],
  ['FOUNDER-METHODS', /\bASNT NDT Level III,? (?:certified,? )?multi-method\b|\(ASNT NDT Level III certified, multi-method\)|\(founder, multi-method Level III\)/, null, null, SWEEP_SCOPE],
  // 2026-10-18 (owner): Atlantis is certified to ISO 9001 and ISO 14001; it holds no ISO/IEC 17020 or 17025
  // accreditation and is not a 17024 certification body. Block bundles that present 17020/17025/17024 as Atlantis's own.
  ['ISO-CLAIM', /ISO 9001 \+ (?:ISO )?17020 \+ (?:ISO )?17025 \+ (?:ISO )?17024 framework|ISO 17020 \+ ISO 17025 \+ ISO 9001 framework|>ISO 9001 \+ 17020 \+ 17025 (?:quality system|alignment)<|Atlantis NDT ISO 9001 \+ ISO 17020 \+ ISO 17025|publishes audit-ready records per[^.<]{0,60}(?:<a [^>]*>)?ISO 9001(?:<\/a>)?:?(?:2015)? \+ ISO 17020|records per ISO 9001:2015 \+ ISO 17020 \(inspection body\)|>ISO 9001 \+ 17020 \+ 17025<\/a>|How is this auditable for ISO 9001 \+ ISO 17020|\bZero typical findings\b|\bAtlantis(?: NDT)? is (?:ISO\/IEC |ISO )?170(?:20|25) accredited/, null, null, SWEEP_SCOPE],
];

// Self-test for the 2026-10-18 sweep rules: known-bad strings must match, third-party facts and
// the approved wording must not.
{
  const kinds = new Set(['TIME-PROMISE', 'LIVE-CLASS', 'FOUNDER-METHODS', 'ISO-CLAIM']);
  const sweep = RULES.filter(([k]) => kinds.has(k));
  const hit = (t) => sweep.some(([, re]) => new RegExp(re.source, re.flags).test(t));
  const bad = [
    'Free 30-min consultation + tailored quote within 24 hours.', 'We reply within 24 hours.', 'Ultrasonic testing Chicago 2026 | Free Quote 24h',
    'Remote procedure authoring + Level III sign-off (24-hour turnaround)', 'Crews mobilise within 24-72 hours from Houston', '3D Scanning UK 2026 | Same-Day Quote',
    'Training is delivered online, live-virtual, or onsite at your facility.', 'Live online theory, practicals at your facility.', 'delivered live online or onsite',
    'Anoop Rayavarapu (ASNT NDT Level III, multi-method)', 'audit-ready records, ISO 9001 + 17020 + 17025 + 17024 framework, quote on request', '<a href="/atlantis-iso-9001">ISO 9001 + 17020 + 17025 quality system</a>',
    'Atlantis NDT publishes audit-ready records per <a href="/atlantis-iso-9001">ISO 9001</a>:2015 + ISO 17020 (inspection body) + ISO 17025 (calibration laboratory)', 'The Atlantis NDT <a href="/atlantis-iso-9001">ISO 9001 + 17020 + 17025</a> alignment page details the audit roadmap.', 'Audit-trail retained per regulatory rule. Zero typical findings vs spreadsheet-based stacks.',
  ];
  const good = [
    'We reply within one business day.', 'Prometric emails a score report, typically within 24 hours.', 'ITPs commonly specify 24 to 72 hours\' notice for witness points.',
    'Theory is self-paced online with ASNT Level III support.', 'There are no live online classes: you work through the material online.',
    'ASNT NDT Level III in UT, RT, MT, PT and VT', 'Atlantis NDT is certified to ISO 9001 and ISO 14001', 'the company is certified to ISO 9001 and ISO 14001 and is not accredited to ISO/IEC 17020 or ISO/IEC 17025', 'That is the evidence an ISO 9001, ISO/IEC 17020 or ISO/IEC 17025 auditor asks to see.', 'a major client calls asking for a same-day quote on a six-week turnaround',
  ];
  const broken = [...bad.filter((t) => !hit(t)).map((t) => `missed: ${t}`), ...good.filter(hit).map((t) => `false positive: ${t}`)];
  if (broken.length) {
    console.error('\n=== assert-no-fabricated-claims: 2026-10-18 sweep self-test FAILED ===');
    broken.forEach((b) => console.error('  ' + b));
    process.exit(2);
  }
}

// Self-test for the 2026-10-11 founder rules: known-bad strings must match and
// known-good strings must not, or the gate itself is broken.
{
  const founderRules = RULES.filter(([k]) => k === 'FOUNDER-CREDENTIAL');
  const hit = (t) => founderRules.some(([, re]) => new RegExp(re.source, re.flags).test(t));
  const BAD = [
    'Technically reviewed by <a href="/authors/anoop-rayavarapu">Anoop Rayavarapu</a> — ASNT NDT Level III (UT, RT, MT, PT, VT, ET)</div>',
    '<strong>Anoop Rayavarapu</strong> — ASNT NDT Level III (UT, RT, MT, PT, ET, VT), Founder',
    'Founded in 2018 by Anoop Rayavarapu (ASNT NDT Level III, multi-method UT/RT/MT/PT/VT/ET).',
    'Anoop Rayavarapu is the founder &amp; CEO of Atlantis NDT. ASNT NDT Level III certified across six methods (UT, RT, MT, PT, VT, ET) per SNT-TC-1A',
    'Anoop Rayavarapu holds ASNT NDT Level III certification across six methods — UT, RT, MT, PT, VT and ET.',
    'Primary author: Anoop Rayavarapu, founder + CEO. ASNT NDT Level III certified across six methods (UT/RT/MT/PT/VT/ET) per SNT-TC-1A',
    'Atlantis NDT founder Anoop Rayavarapu — ASNT NDT Level III multi-method — has tracked NDT industry indicators across 15+ years of inspection engineering',
  ];
  const GOOD = [
    'Technically reviewed by <a href="/authors/anoop-rayavarapu">Anoop Rayavarapu</a> — ASNT NDT Level III (UT, RT, MT, PT, VT)</div><figure><table><caption>API 510 eligibility requirements</caption></table></figure>',
    'Anoop Rayavarapu — ASNT NDT Level III</div><p>API 653 is the subject of this guide.</p>',
    'Technically reviewed by <a href="/authors/anoop-rayavarapu">Anoop Rayavarapu</a> — ASNT NDT Level III (UT, RT, MT, PT, VT)</div>',
    'Anoop Rayavarapu holds ASNT NDT Level III certification in five methods — UT, RT, MT, PT and VT — and has 11+ years of international NDT field experience.',
    'Led by Anoop Rayavarapu, ASNT NDT Level III.</p><p>Atlantis teaches UT, PAUT, TOFD, RT, MT, PT, VT and ET at Level I and Level II.',
    'Anoop Rayavarapu (ASNT NDT Level III) reviews this page. Courses cover UT, RT, MT, PT, VT and ET.',
  ];
  const broken = [...BAD.filter((t) => !hit(t)).map((t) => `missed: ${t}`), ...GOOD.filter(hit).map((t) => `false positive: ${t}`)];
  if (broken.length) {
    console.error('\n=== assert-no-fabricated-claims: FOUNDER-CREDENTIAL self-test FAILED ===');
    broken.forEach((b) => console.error('  ' + b));
    process.exit(2);
  }
}

// A denial or a question ("Does Atlantis have a training centre in X?" -> "No.")
// is the honest statement, not a claim.
const NEGATION = /\b(?:no|not|never|without|nor|neither|does|do you|is there|are there)\b|n['’]t\b/i;
// For NEG-flagged offer rules: a denial shortly before the match.
const OFFER_DENIAL = /\b(?:not|never|nor|no longer|does|do you|is there)\b|n['’]t\b|\bno\b/i;

/**
 * Reviewed exceptions — read in full and confirmed to be third-party, learner-
 * or customer-side text, not an Atlantis claim. Keyed by file + a substring of
 * the reported snippet so new content in the same file is still caught.
 * Adding here is a deliberate act: never add anything Atlantis says about itself.
 */
const REVIEWED = [
  // Literal text being removed by the editorial cleanup, not a published claim.
  ['scripts/editorial-quality-pass.mjs', "replaceAll('office sits in Houston, Hyderabad"],
  ['scripts/editorial-quality-pass.mjs', "replaceAll('big Houston training labs"],
  ['scripts/practical-ndt-routes.mjs', 'distance from the big Houston training labs'],   // third-party labs
  ['src/data/practical-ndt-cities.json', 'distance from the big Houston training labs'], // same text, data copy
  ['scripts/gen-erp-data.json', 'Multi-site NDT contractor managing 800+ probes'],       // customer example
  ['src/pages/erp-modules/inventory-management.tsx', 'Multi-site NDT contractor managing 800+ probes'], // customer example
  ['scripts/prerender.mjs', 'API ICP exam schedule'],                                     // third-party exam sittings
  ['scripts/prerender.mjs', '"96% pass rate since 2019", a free-retake guarantee'],                                // code comment recording the 2026-09-10 removal
  ['src/pages/ndt-training-online.tsx', 'Whether you are in Houston, Hyderabad, Dubai'],  // learner location
  ['scripts/depth-pages-routes.mjs', "purchaser's project office"],                      // customer office
  ['src/data/depth-pages.json', "purchaser's project office"],
  ['scripts/drafted-pages.json', "purchaser's project office"],
  // market-wide provider pass rates in a buyer's guide (not Atlantis figures)
  ['src/data/blogs.json', 'Top-Tier ASNT Provider (85%+ pass)'],
  ['src/data/blogs.json', 'providers (a significant capital item) typically have 85%+ pass rates'],
  ['src/data/blogs.json', '→ 85% pass rate →'],
  ['src/data/blogs.json', 'yields 90%+ pass rates'],
  ['src/data/blogs.json', 'Providers with 85%+ first-time pass rates are ideal'],
  ['src/data/blogs.json', 'top provider 300 miles away has 88% pass rate'],
  // 2026-10-02 round 2: third-party providers / guard comments, not Atlantis offers
  ['src/pages/blog/api-653-certification-complete-guide.tsx', 'Some universities offer API 653 preparation'],
  ['scripts/training-family-layers.mjs', 'here is how we deliver API 510 training in Baltimore'],
  // 2026-10-04: code comment that DENIES a CWI offer ("offers no CWI prep")
  ['scripts/prerender.mjs', 'Atlantis offers no CWI prep, so no "enrol" there'],
  // 2026-11-18: the audit/CWI build guard's own rule text (it fails on founder misattribution).
  ['scripts/audit-cwi-2026-11.mjs', "['founder misattribution', /Rayavarapu"],
  ['scripts/api-training-2026-11.mjs', "['founder misattribution', /Rayavarapu"], // 2026-11-28: the API training guard's own rule text
  // 2026-10-07: code comment whose denial ("Atlantis does not") sits on the previous line
  ['scripts/ctr-wave12-overrides.mjs', '*     offer CWI training.'],
];
const isReviewed = (file, snippet) => REVIEWED.some(([f, s]) => f === file && snippet.includes(s));

/**
 * Files that legitimately contain the patterns: other gates/fixers that hold
 * them as regex literals, and one-shot historical generators/sweeps whose
 * output already lives in src/data (which IS scanned). Each entry is a
 * deliberate act — never add a file that ships Atlantis claims to crawlers.
 */
const SKIP_FILES = new Set([
  'scripts/assert-no-fabricated-claims.mjs', // this file
  'scripts/build-geo-hubs.mjs',              // holds the pass-rate pattern as a guard regex
  'scripts/home-first-screen.mjs',           // holds the "team of 50+" pattern as a strip regex
  'scripts/fix-unverified-stat-tiles-2026-09-30.mjs', // fixer: patterns are search terms
  'scripts/pricing-sweep-2026-08-09.mjs',    // historical sweep: before/after string pairs
  'scripts/pricing-sweep-round5-2026-08-09.mjs',
  // One-shot historical generators — NOT imported by the build (checked
  // 2026-10-02: nothing in prerender.mjs / package.json build references them).
  // Their output was persisted to src/data/blogs.json and route modules, which
  // ARE scanned and are clean. They still contain the old "96% pass" copy, so
  // DO NOT re-run any of them without stripping those claims first.
  'scripts/day9-generate-blogs.mjs',
  'scripts/day10-generate-blogs.mjs',
  'scripts/day11-generate-blogs.mjs',
  'scripts/day15-mega-blog-generator.mjs',
  'scripts/day18-final-mega-blog-generator.mjs',
  'scripts/year-2027-mega-blog-generator.mjs',
  'scripts/year-2028-h1-mega-blog-generator.mjs',
  'scripts/generate-round5-ctr-overrides.mjs',
  'scripts/blog-quality-pass3.mjs',
  'scripts/content-quality-upgrader.mjs',
  'scripts/inject-inline-anchors.mjs',
  'scripts/pseo-generator-v3.mjs',
  'scripts/auto-rewrite-bleeders.mjs',       // suggestion-only output; "facts" are third-party exam stats
]);

// PRACTICAL-FIRST-CLAIM (2026-10-12, owner approved removal; §54 open item): "Atlantis built the
// first-ever online practical NDT simulation portal" / "the first online practical NDT simulator"
// on ~260 Practical NDT pages, meta descriptions and Service JSON-LD. Rules, their self-test and
// the list of other workstreams' files still pending the same fix live in
// scripts/practical-ndt-claims.mjs (it holds the patterns, so it is not scanned).
RULES.push(...PRACTICAL_CLAIM_RULES);
SKIP_FILES.add('scripts/practical-ndt-claims.mjs');
{
  const broken = practicalClaimSelfTest();
  if (broken.length) {
    console.error('\n=== assert-no-fabricated-claims: PRACTICAL-FIRST-CLAIM self-test FAILED ===');
    broken.forEach((b) => console.error('  ' + b));
    process.exit(2);
  }
}

// 2026-12-25: a client review is published only with the client's words, its source and a permission.
{
  const { items } = JSON.parse(readFileSync(new URL('../src/data/client-reviews.json', import.meta.url), 'utf8'));
  const bad = items.filter((r) => ['quote', 'person', 'company', 'source', 'permission'].some((k) => !String(r[k] || '').trim()));
  if (bad.length) {
    console.error(`FAIL — client-reviews.json: ${bad.length} review(s) without quote, person, company, source or permission.`);
    process.exit(1);
  }
}

/** Raw analytics/indexing dumps under scripts/ — query text, never shipped. */
const DUMP_RE = /(^|\/)(_|gsc-|ga4-|indexing-|seo-demand|us-deepdive|diag-traffic|striking-distance|round5-opportunities|ranking-baseline|drop-analysis|ctr-opportunity|phase-harvest|content-briefs|citation-spec-report|\.thin-audit|pricing-placeholder-backlog|pseo-improvement-targets|pseo-route-inventory)[^/]*\.json$/;

const EXCLUDE_DIRS = new Set(['node_modules', 'dist', '.claude', '.tsdata', '.git', 'round6-agent-outputs']);

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const e of readdirSync(dir)) {
    if (EXCLUDE_DIRS.has(e)) continue;
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, acc);
    else if (/\.(tsx?|mjs|cjs|js|json)$/.test(e) && !/\.backup|\.bak$|\.orig$/.test(e)) acc.push(p);
  }
  return acc;
}

const toRel = (abs) => relative(ROOT, abs).split(sep).join('/');

let files = [...walk(join(ROOT, 'src')), ...walk(join(ROOT, 'scripts'))]
  .filter((abs) => { const r = toRel(abs); return !SKIP_FILES.has(r) && !DUMP_RE.test(r); });

if (WITH_DIST) {
  const distFiles = [];
  const walkHtml = (d) => {
    if (!existsSync(d)) return;
    for (const e of readdirSync(d)) {
      const p = join(d, e);
      if (statSync(p).isDirectory()) walkHtml(p);
      else if (e.endsWith('.html')) distFiles.push(p);
    }
  };
  walkHtml(join(ROOT, 'dist'));
  files = files.concat(distFiles);
}

// 2026-11-18 (owner, CLAUDE.md §80): Atlantis now offers a 6-day AWS CWI exam-preparation course. CWI course
// wording is allowed on the CWI pages and their sources only (scripts/audit-cwi-2026-11.mjs CWI_OFFER_PATHS), and in
// the menu label. On those files the CWI tokens are masked before the NON-ASNT-SCHEME-OFFER rules run, so a CSWIP,
// PCN, ISO 9712 or API training offer on the same line still fails. Everywhere else the CWI rules stand unchanged.
// 2026-11-28: the API exam-prep course pages (records + built pages) may name the AWS CWI course too — both are Atlantis
// training offers; only the CWI token is masked, so any other non-ASNT scheme offer on those pages still fails.
const CWI_OFFER_FILE = /^(?:src\/data\/audit-cwi-2026-11\/(?:aws-cwi-training|cwi-training-[a-z-]+)\.json|src\/data\/api-training-2026-11\/api-[a-z0-9-]+\.json|scripts\/audit-cwi-2026-11\.mjs|src\/data\/site-menu\.ts|dist\/(?:aws-cwi-training|training\/cwi-training-[a-z-]+|api-(?:510|570|580|653)-training|api-inspector-training-[a-z-]+|training\/api-(?:510|570|580|653)-training-[a-z-]+)\/index\.html)$/;
const maskCwi = (line) => line.replace(/\b(?:AWS\s+)?(?:Certified Welding Inspector(?:\s*\(CWI\))?|CWI)\b/g, 'WELDQUAL');

const VIOLATIONS = [];
for (const abs of files) {
  const rel = toRel(abs);
  let text;
  try { text = readFileSync(abs, 'utf8'); } catch { continue; }
  const lines = text.split(/\r?\n/);
  const cwiFile = CWI_OFFER_FILE.test(rel);
  lines.forEach((line0, i) => {
    for (const [kind, re, ctx, neg, fileRe] of RULES) {
      if (fileRe && !fileRe.test(rel)) continue;
      const line = cwiFile && kind === 'NON-ASNT-SCHEME-OFFER' ? maskCwi(line0) : line0;
      const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
      let m;
      while ((m = g.exec(line)) !== null) {
        const s = Math.max(0, m.index - 60);
        // A denial ("Atlantis has no training centre in X") is the true statement, not a claim.
        if (ctx && !ctx.test(line.slice(Math.max(0, m.index - 150), m.index + m[0].length + 150))) continue;
        if (isReviewed(rel, line.slice(Math.max(0, m.index - 200), m.index + m[0].length + 200))) continue;
        if (kind === 'LOCATION' && NEGATION.test(line.slice(Math.max(0, m.index - 50), m.index + m[0].length))) continue;
        // denial within 50 chars before, or the match is part of a question ("... API 653 training?")
        if (neg === 'NEG' && (OFFER_DENIAL.test(line.slice(Math.max(0, m.index - 50), m.index)) || /^[^.<]{0,40}\?/.test(line.slice(m.index + m[0].length)))) continue;
        VIOLATIONS.push({ file: rel, line: i + 1, kind, text: line.slice(s, m.index + m[0].length + 60).replace(/\s+/g, ' ') });
        if (m[0].length === 0) g.lastIndex++;
      }
    }
  });
}

console.log('\n=== assert-no-fabricated-claims ===');
console.log(`scanned ${files.length} files${WITH_DIST ? ' (incl. dist/)' : ''}\n`);
// Other workstreams' copies of the retired Practical NDT claim (count-capped; see practical-ndt-claims.mjs).
const practicalPending = releasePracticalHandoff(VIOLATIONS);
if (practicalPending.length) {
  const where = [...new Set(practicalPending.map((v) => `${v.file}:${v.line}`))];
  console.log(`PENDING (not failed): PRACTICAL-FIRST-CLAIM on ${where.length} line(s) in other workstreams' files.`);
  console.log('   Fix after the merge: node scripts/practical-ndt-claims.mjs --fix-handoff');
  where.forEach((w) => console.log(`   ${w}`));
  console.log('');
}
if (!VIOLATIONS.length) {
  console.log('PASS — no fabricated pass-rate, Level III team-size or training-centre claims.\n');
  process.exit(0);
}
const byKind = {};
for (const v of VIOLATIONS) (byKind[v.kind] = byKind[v.kind] || []).push(v);
for (const [kind, list] of Object.entries(byKind)) {
  console.log(`${kind}  (${list.length})`);
  (VERBOSE ? list : list.slice(0, 25)).forEach((v) => console.log(`   ${v.file}:${v.line}  ${v.text}`));
  if (!VERBOSE && list.length > 25) console.log(`   … ${list.length - 25} more (--verbose)`);
  console.log('');
}
console.log(`FAIL — ${VIOLATIONS.length} violation(s).\n`);
process.exit(1);
