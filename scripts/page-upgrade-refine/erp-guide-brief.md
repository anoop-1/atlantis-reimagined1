# Writer brief — ERP guides at /erp/guides/{slug} (2026-12-12, CLAUDE.md §98)

You are writing ONE new buyer guide for atlantisndt.com about business software for NDT, inspection and testing
companies. Audience: the owner, operations manager or quality manager of a US NDT service company, test lab,
fabrication shop or in-house NDT department who is searching for a way to fix a specific records or workflow
problem. The guide must be useful to someone who never buys from Atlantis, and it positions the Atlantis ERP as one
way to do it. US market, US spelling.

## Output
One JSON file: `src/data/page-upgrades-2026-12/erp__guides__<slug>.json`
```json
{
  "path": "/erp/guides/<slug>", "kind": "guide", "topic": "erp-guide", "create": true,
  "breadcrumb": [["ERP", "/erp"], ["Problems we solve", "/erp/solutions"]],
  "title": "30-60 characters, leads with the main search term, no digits",
  "description": "140-158 characters, no digits",
  "h1": "20-110 characters",
  "html": "<h2>…</h2><p>…</p> … (allowed tags: p h2 h3 ul ol li strong em a table thead tbody tr th td caption br; no classes, ids, styles, h1)",
  "faq": [{ "q": "Question ending with ?", "a": "25+ words; may use <a> <strong> <em>" }],
  "sources": ["https://… 3+ pages you actually read (standards bodies, regulators, ASNT, competitor or directory pages for vocabulary)"],
  "queries": ["5-10 search terms this page answers, taken from your task message"],
  "reviewed": ""
}
```
Check as you go and before you finish (must print ✓):
`cd /home/claude/atlantis-reimagined1 && node scripts/page-upgrades-2026-12.mjs --check /erp/guides/<slug> --dist dist`
It checks: 2,050-4,200 words in html + faq, 6+ h2, 6+ FAQ (aim for 8), 3+ distinct codes/standards, 6+ internal links
that exist, 5+ ERP links including an /erp/apps/ page, no sentence of 10+ words shared with another record, and the
rules below. Only write your own file. Do not edit any other file. Do not run a build.

## HARD RULE: no numerals
ERP copy carries NO digits anywhere (title, description, h1, body, FAQ) except inside standards designations such as
SNT-TC-1A, CP-189, ISO 9001, ISO/IEC 17025, ASTM E709, ASME Section V, 10 CFR Part 34. No years, counts, percentages,
hours, days, prices, "30-day reminders", "Step 1". Write quantities in words only where unavoidable ("ninety days
before expiry" is fine; prefer "well before expiry"). Use <ol> for steps instead of typed numbers.

## What the Atlantis ERP is (state only this; never invent features)
Read these before writing and treat them as the only source of product facts:
- `src/data/erp-decision.json` (value proposition, workflow, security answers)
- `src/data/erp-apps/<app>.json` for each app you mention (certificates, asset-management, maintenance, ndt-reports,
  procedures, team-assignments, timesheets, expenses, quotations, invoicing, project, crm, employees, elearning,
  dashboards, inventory, purchase, fleet) — each file says what the app does and what needs customization
- `src/data/erp-solutions-2026-11.json` (the ten problem guides at /erp/solutions/<slug>: link the relevant ones)
- the built pages in `dist/erp/…/index.html`, `dist/ndt-inspection-software/index.html`
Known limits you must keep (from those files): Team Assignments blocks double-booking of people and equipment but only
WARNS when equipment is out of calibration; an invalid certificate raises a timesheet WARNING (a hard block at dispatch
is customization); procedure read-and-acknowledge is customization; the software does NOT calculate corrosion rates,
remaining life, RBI or inspection intervals and does not replace the owner's inspection data management system.
It is customized per company. Do NOT mention Odoo anywhere: the current product pages do not name it. If a feature is not in those files, either leave it out or say
"this is configured during implementation" only where the files say customization is offered.
Never claim: security certifications, encryption specifics, uptime, native iOS/Android apps, "offline" mode by that
word (the files say the field app keeps drafts and photos on the device until it can sync — use that wording), AI
features, integrations not listed in the files, customer names, user counts, time savings, ROI figures.

## Other standing rules
- No prices, fees, "affordable", "free" (except "free template" pointing to an existing /resources/ or /ndt-report-templates page), discounts. CTA wording: "demo on request", "quote on request".
- Competitors may be named factually when explaining the market (what kind of tool each is) only from pages you read;
  no claims about their prices, no disparagement. Prefer describing tool categories.
- Standards and regulations: state requirements only from a primary source you read (ASNT, ASME, ASTM, ISO summaries,
  eCFR, state regulators). Cite clause numbers only if you read them; otherwise describe the requirement without it.
  SNT-TC-1A is a recommended practice: the employer's written practice sets intervals and records. Do not state
  recertification or vision-exam intervals as fixed numbers (and you cannot use digits anyway): say "the interval the
  written practice sets".
- Atlantis: offices in Houston and Hyderabad; certified to ISO 9001 and ISO 14001; NOT accredited to ISO/IEC 17020 or
  17025 (you may explain what those standards ask of a client's records). Never name a person. Only email
  info@atlantisndt.com (you normally need none; the page gets a demo CTA automatically).
- No NAS 410. No Russia, Venezuela, Iran. No incident stories. No superlatives ("best", "leading"), no guarantees.
- Fetch only URLs that a WebSearch returned.

## How to write
- Answer the head query in the first 80 words. Then: what the record or workflow must contain and who asks for it
  (auditors, customers, codes), how companies do it today (paper, spreadsheet, generic tools) and where each breaks,
  what to look for in software (a checklist table), how the Atlantis ERP handles it (specific apps, linked), how to
  move from the spreadsheet (steps), when you do NOT need software, and FAQs phrased the way buyers search.
- Use at least two tables (for example: record fields; spreadsheet vs software; who needs what).
- Link: the relevant /erp/apps/<app> pages, /erp/solutions/<slug> guides, /erp, /ndt-inspection-software,
  /best-ndt-reporting-software-2026 or /inspection-management-software where relevant, existing /resources/ pages
  (for example /resources/qualification-and-calibration-register, /resources/business-software-evaluation-checklist,
  /resources/spreadsheet-to-system-migration-plan) and at most two non-ERP pages (for example /ndt-written-practice-development).
  Every link must exist in dist.
- Plain English, short sentences, concrete examples from NDT work (a UT Level II whose vision exam lapses, a yoke
  past its lift-test date, per diem on a turnaround). No filler, no marketing adjectives.
- Do not target the head terms other pages own: "ndt software", "ndt inspection software", "ndt reporting software",
  "inspection management software". Your page owns the specific topic in your task message.
