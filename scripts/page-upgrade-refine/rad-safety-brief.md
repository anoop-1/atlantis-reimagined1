# Writer brief — radiation safety training pages (2026-11-30, CLAUDE.md §91)

Owner, 2026-11-30: "Add Radiation safety training pages across North America, primarily USA, fully online self paced
compliant with local regulations, don't claim that we're accredited or authorized by any regulatory body, we're not,
course is designed by a Level III with actual field experience. 40 hours of rad safety training, with videos, study
materials, and quiz, including practical RT simulator given access to." Audience: industrial radiographers and
radiographer's assistants (trainees). The course prepares for the ASNT IRRSP exam and state radiographer exams.

You are writing NEW pages (they do not exist yet). Each page must carry 2,050+ words of its own accurate content that
answers what a radiographer trainee, an assistant, or the RSO/training lead hiring them actually searches for.

## Output
One JSON file per page: `src/data/page-upgrades-2026-12/<path without the leading / , every / replaced by __>.json`

```json
{
  "path": "/radiation-safety-training-texas",
  "kind": "course",
  "create": true,
  "topic": "radiation-safety",
  "course": { "name": "40-Hour Industrial Radiography Radiation Safety Course (Online)", "hours": 40 },
  "breadcrumb": [["Training", "/training"], ["Radiation Safety Training", "/radiation-safety-training"]],
  "title": "30-60 characters, leads with the search term (e.g. Radiation Safety Training in Texas: 40-Hour Online Course)",
  "description": "140-158 characters",
  "h1": "20-110 characters",
  "html": "<h2>…</h2><p>…</p> … (allowed tags: p h2 h3 ul ol li strong em a table thead tbody tr th td caption br)",
  "faq": [{ "q": "…?", "a": "25+ words" }],
  "sources": ["2+ primary sources you actually read"],
  "queries": ["searches this page answers"],
  "reviewed": ""
}
```
The national page `/radiation-safety-training` uses `"breadcrumb": [["Training", "/training"]]`.

Check as you go and before you finish (the page does not exist yet, so "not built" errors for it are not reported):
`node scripts/page-upgrades-2026-12.mjs --check <path…> --dist /home/claude/wt/api-build/dist`
It must print ✓. Links to the other planned radiation safety pages are allowed once their record exists; until then
link only pages in the plan that are already written, or built pages.

## The course (state it the same way on every page; never add features)
- **40 hours, fully online and self-paced**: video lessons, study material, and a quiz after each module. No scheduled
  class times, no classroom, no cohorts, no dates.
- **Access to the Practical NDT radiography simulator** (`/practical-ndt/radiography-simulator`) is included. It uses no
  radiation. It lets the student rehearse technique choice, IQI and film placement, the exposure and the survey after a gamma source is retracted (confirmed on the simulator page); it does not model boundaries or dose rates, and it does **not**
  replace on-the-job training with real sources.
- **Designed by an ASNT NDT Level III in radiography (RT) with field radiography experience.** Never name the person;
  never say RSO; never tie anyone to a state license or card.
- Covers the classroom subjects that the rules list for radiographers and assistants (10 CFR 34.43(g) and the matching
  Agreement State rules; SSRCR Part E for X-ray): radiation fundamentals, dose units and limits, time-distance-
  shielding, survey instruments and personnel monitoring, exposure devices, collimators, source changers and storage,
  daily checks, boundaries and posting, transport, operating and emergency procedures, regulations, and the
  "case histories of accidents in radiography" subject the rule names (describe it as a subject — **never tell an
  incident story**).
- **Exam preparation**: it prepares candidates for the ASNT IRRSP computer-based exam and for state radiographer exams.
  The certifying entity or the state sets eligibility, runs and grades the exam. No pass rates, no guarantees.
- Fees: quoted on request (the CTA is added automatically — do not write prices or "free").
- **Certificate of completion (owner, 2026-11-30):** students who finish the course receive a certificate of completion
  showing the 40 hours. It is documented training the student gives the licensee (for its training records) and, with an
  application, the certifying entity or regulator; each of them decides what it counts toward. Never say it is accepted.
- **Accepted course lists:** some regulators publish lists of accepted radiation safety courses (Texas DSHS, form
  RC 255-C; the Atlantis course is not on it). For each state, look for such a list or an approval requirement and say
  plainly whether one exists and that the Atlantis course is not on it; tell trainees to confirm with the regulator and
  the employer's RSO before relying on an online course for a trainee card. Canada's CNSC page says "classroom
  instruction" and does not say whether online study qualifies; the CNSC decides.

## What Atlantis is NOT (never contradict; say it plainly once per page)
- Atlantis is **not accredited, approved, authorized, licensed, endorsed or recognized** by the NRC, any Agreement State
  program, the CNSC, NRCan, CSA Group or ASNT. Write it as a plain negative ("Atlantis is not accredited, approved or
  authorized by …"). Never write "NRC-approved", "state-approved", "meets/satisfies the requirement", "accepted by".
- Atlantis does **not** certify radiographers, issue radiographer cards or ID cards, hold a radioactive materials
  license, perform radiography in the US, or provide on-the-job training with sources. Atlantis is not an ASNT
  Authorized Exam Center.
- **Who decides**: the licensee (the employer holding the radioactive materials license or X-ray registration) and its
  RSO decide what training counts toward their program and keep the training records; the certifying entity (ASNT for
  IRRSP, or the state program) sets exam eligibility; the regulator enforces the rule. Say "the course is written to the
  subject list in …"; never say it satisfies the rule.
- No prices or ASNT/state fee figures (link to the fee page instead), no clients, no superlatives, no guarantees, the only
  time promise is "we reply within one business day", the only email is info@atlantisndt.com, offices are Houston and
  Hyderabad only (no office in any state page's state other than Texas, and say the course is online anyway).
- Do not name CITGO, nothing about Russia, Venezuela or Iran, no incident or accident stories, no NAS 410.

## Facts already verified (2026-11-30) — use them, cite them, do not change them
- **10 CFR 34.43** (eCFR, https://www.ecfr.gov/current/title-10/chapter-I/part-34/subpart-D/section-34.43):
  (a) a radiographer needs the training in paragraph (g), at least 2 months of on-the-job training, and certification
  through a radiographer certification program by a certifying entity meeting Appendix A to Part 34;
  (b) before acting as radiographer: instruction in NRC, DOT and licensee requirements and procedures, a written or oral
  exam on them, training on the licensee's equipment and survey instruments, and a practical exam on that equipment;
  (c) a radiographer's assistant needs instruction in those requirements and the licensee's procedures, demonstrated
  competence under the personal supervision of the radiographer, and a written test plus a practical exam;
  (d) annual refresher safety training at intervals not exceeding 12 months; (e) an inspection program — job performance
  observed at intervals not exceeding 6 months; (f) training records kept under 10 CFR 34.79;
  (g) subjects: fundamentals of radiation safety; radiation detection instruments; equipment; pertinent federal
  regulations; case histories of accidents in radiography.
- **ASNT IRRSP** (https://certification.asnt.org/certification/irrsp and /certification/examinations/irrsp): three exams —
  RAM (gamma), X-ray (XR) and Combo; 40 hours (6 days, a day being at least seven hours, hours may be accumulated) of
  radiation safety training for each; RAM/Combo training must cover the 10 CFR 34.43(g) topics, X-ray training SSRCR
  Part E (E.17(g)); experience RAM 200 hours/29 days, XR 120 hours/18 days, Combo both, verified by the RSO or company
  personnel officer; a computer-based exam of 100 items in 3 hours at Pearson VUE centers or ASNT authorized exam
  centers, plus an employer-conducted practical exam (form submitted within six months of the CBT date); the employer
  also handles the vision exam; renewal every five years; ASNT says many states recognize IRRSP and that acceptance
  varies by state.
- **NRC and Agreement States** (https://www.nrc.gov/regulations-legislation/fact-sheets-brochures/backgrounder-on-agreement-states):
  41 Agreement States as of October 2026 (Indiana became the 41st on 30 September 2026); the NRC keeps authority in the
  other states, the territories, DC and areas of exclusive federal jurisdiction; X-ray machines are regulated by the
  states, not the NRC.
- **Canada — CNSC exposure device operator (EDO) certification**
  (https://www.cnsc-ccsn.gc.ca/eng/nuclear-substances/exposure-device-operators/edo-candidates/): age 18+; at least 40
  hours of vocational training in radiation safety, regulatory requirements and the theory and practice of industrial
  gamma radiography; CSA Group, the CNSC and NRCan's NDTCB do not evaluate or endorse training organizations; at least
  320 hours of OJT with a licensee under the constant direct visual supervision of a certified EDO (results valid 2
  years); a practical exam by a qualifying certified EDO; a closed-book multiple-choice written exam through NRCan's
  NDTCB at approved EDO examination centres (30 days between attempts; after three failures, repeat vocational
  training); full details in CSA PCP-09. The CNSC — not NRCan — issues EDO certification; NRCan NDT certification to
  CAN/CGSB-48.9712 is a separate thing.

## State pages — what to research and write (read the state's own rule and program pages)
- The regulator (agency and program name) and the rule (title/chapter/section) for industrial radiography; whether the
  state is an Agreement State (and since when) or NRC jurisdiction; who regulates X-ray (always the state).
- What the state requires of radiographers, trainees and assistants: training hours if the rule states them, OJT, which
  certification it accepts (IRRSP, its own state certification or card, both), trainee status, ID card carrying, the
  annual refresher, reciprocity for out-of-state crews (10 CFR 150.20 for Agreement State licensees in NRC jurisdiction;
  the state's own reciprocity rule). Quote a number only if you read it in the rule or on the program page; otherwise
  describe the requirement without the number.
- Where radiography work is in that state (pipelines, refineries, petrochemical plants, power plants, shipyards,
  fabrication shops) — name real facilities only from sources you read, and never say Atlantis works there.
- How a trainee in that state uses the course: the order of steps (course → licensee's own instruction and exams →
  OJT → IRRSP or state exam → card), what to ask an employer, and how the simulator fits.
- 6+ h2, 6+ FAQ (answers 25+ words), 3+ codes/regulators (10 CFR 34, the state rule, IRRSP, SSRCR…).
- Links (6+ targets, all built or written): `/radiation-safety-training`, `/radiation-safety-training-usa`, the
  radiography simulator, `/radiographic-testing-training`, `/rt-level-1-training`, `/rt-level-2-training`,
  `/ndt-practice-tests`, the state's NDT training page (`/ndt-training-<state>` or a city in it, if built), the
  state's inspection hub where one exists, `/report-validation` (radiograph review), and one or two other written state
  pages for neighbours. Course pages need 4+ Atlantis training pages and a `/contact?service=training&subject=…` link.
- External links only to .gov, gc.ca, canada.ca, asnt.org, crcpd.org, nrc.gov (gov) and the other allow-listed sites.

## How to write
- Answer the main search in the first 80 words ("Radiation safety training in Texas: …").
- Plain English, short sentences, US spelling, no filler, no marketing adjectives. Tables help (requirements by role,
  steps, documents to keep).
- Do not repeat sentences between state pages: each state page must read as its own research. Read the other written
  records in `src/data/page-upgrades-2026-12/` first and vary structure, not just words.
- Fetch only URLs a WebSearch returned.
