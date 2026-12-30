# Writer brief: weak-product upgrade, December 2026
Repo: /home/user/atlantis-reimagined1 (work there; write ONLY your own record files; no git, no builds, no other edits).
Owner's goal: ERP / NDT reporting software, Level III consulting, digital twin, RBI and report validation get almost no enquiries next to training. Each page must win its search and lead its reader to the right enquiry. USA first, then Canada, UK/Europe, Australia/NZ.

READ FIRST (rules there are binding): `scripts/page-upgrade-refine/page-brief.md`. For anything about ERP or software also read
`scripts/page-upgrade-refine/erp-guide-brief.md` (product facts and limits), `src/data/erp-decision.json`, and the `src/data/erp-apps/*.json` you mention.
Digital twin facts: `src/data/dt-sample.json` and the built pages `/tmp/refdist/digital-twin-reporting/index.html`, `/tmp/refdist/digital-twins/index.html`. The digital twin DOES calculate corrosion rate and gives a remaining life assessment from the input parameters the user enters (owner, 2026-12-25). Always say the result depends on the inputs the user gives, and that the owner's inspector or engineer reviews it and sets the interval. Do not claim it runs RBI, fitness-for-service or sets inspection intervals, and do not transfer the claim to the ERP.
RBI: remote study to API RP 580/581; owner's inspector approves intervals; no software named as ours. FFS (API 579) is NOT offered.

Record: `src/data/page-upgrades-2026-12/<path, leading / removed, / -> __>.json`, kind "guide" (existing pages: NO "create" field; pages marked NEW ERP: topic "erp-guide" per the ERP brief, path /erp/guides/<slug>; pages marked NEW BLOG: kind "guide", no create field, and add "newBlog": true).
Existing page text: `/tmp/refdist/<path>/index.html`. Keep accurate specifics, drop filler and invented claims.
Check: `node scripts/page-upgrades-2026-12.mjs --check <path> --dist /tmp/refdist` must print ✓ (for NEW BLOG the only allowed remaining message is "page is not built").
2,100 to 3,000 words. First 80 words answer the head query. At least two useful tables or worked examples. 6-8 FAQs worded as people search.

What makes this better than competitors: real field detail, clause-level accuracy, honest limits, decision tables, a checklist the reader can use the same day. Never pad.
Funnel: include one natural in-text link to the right enquiry:
- ERP/software: `/contact?service=erp&subject=<url-encoded topic>` and `/erp/pricing` only on US/Canada pages (never state prices)
- reporting software: `/contact?service=reporting&subject=...`
- consulting: `/contact?service=consulting&subject=...` and /consulting/ndt-consulting-level-iii
- digital twin: /digital-twin-reporting and `/contact?service=digital-twins&subject=...`
- RBI: /inspection/risk-based-inspection ; report validation: /report-validation
Head terms owned elsewhere (link with that anchor, do not target): "ndt software"/"ndt reporting software" → /best-ndt-reporting-software-2026; "ndt inspection software" → /ndt-inspection-software; "asnt level iii consulting" → /consulting/ndt-consulting-level-iii; "ndt consulting" → /consulting; "asset integrity management software" → /asset-integrity-management-software; "risk based inspection services" → /inspection/risk-based-inspection; "api 581" → /standards/api-581.

Hard rules (failures seen before): no prices or fees of any kind; no "cohort", live class, date; no radiography offered anywhere, by anyone on our behalf; ISO 9001 + ISO 14001 only, never 17020/17025 held; no NAS 410; no named person; no clients; no "best/leading/#1/first"; no guarantee; only promise "we reply within one business day"; no Russia/Venezuela/Iran; no Odoo; no AI, offline, native-app, encryption, uptime claims. Do not say Atlantis lacks MFL, TOFD or eddy current: those are "scoped and quoted separately".
Research: WebSearch (mode "standard"), 2-6 searches per page. Writers do NOT use WebFetch (the shared budget is kept for the reviewers). State only what official or primary pages support, otherwise keep it general. No invented statistics, vendor features or clause numbers.
Use your own temp folder under /tmp/w/<your-name>. Finish with: path, word count, ✓ or not, and unverified points. Keep the report under 150 words.

## Place pages (/ndt-erp-<place>, /digital-twin-<place>, /ndt-consulting-<state>)
kind "guide" (or "service" for consulting), no create field unless told. The page must be about running an inspection business (or managing assets) in THAT place, not a template with a name swapped. Use a structure of your own for each page; no two of your pages may share headings, tables or sentences.
Cover, with verified local substance: who buys inspection there (real industries, basins, ports, named public facts); the rules a contractor's records must satisfy there (pressure equipment regulator, technician certification scheme, tax and invoicing rules such as GST/HST/VAT in general terms, labour and travel rules, client pre-qualification); the project-management problems this causes (shift crews, multi-site jobs, per diem, change orders, late reports, unbilled work, subcontractors, retention); how the platform's apps handle each (link the app pages); what stays outside the software; a rollout plan; when a small company does not need it.
Write for the owner, operations manager and quality manager. Business view AND NDT technical detail (techniques, instruments, calibration checks, report fields).
Atlantis has no office there unless it is Houston or Hyderabad: demos and rollout are remote, on-site by arrangement. Certification scheme names are context only: the platform records credentials, Atlantis does not certify under ISO 9712, CGSB, PCN or CSWIP. In Canada: CAN/CGSB-48.9712 certification is now issued through NRCan NDTCB or CWB Group (CGSB itself stopped operations in 2026).
Link the neighbouring place pages (2-3), 4+ /erp/apps pages and the enquiry link. Digital twin place pages: talk to the asset owner about inspection data, not the contractor.
## Module / industry pages (/erp/..., /erp-modules/..., /erp-industries/...)
kind "guide". One module x one kind of business: the workflow step by step, the records, a worked example job from enquiry to invoice, a table of fields, what the standard module does and what is configured, mistakes to avoid, evaluation questions. Technical NDT detail plus project and business management.

## NEW pages (listed in scripts/weak-product-refine/new-pages.json)
Every row there is a page that does not exist yet: set `"create": true` and `"breadcrumb"`: ERP and reporting `[["ERP","/erp"]]`, digital twin `[["Digital Twins","/digital-twins"]]`, consulting `[["Consulting","/consulting"]]`, blog `[["Blog","/blog"]]`, app pages `[["ERP","/erp"],["<App>","/erp/apps/<app>"]]`. Kind "guide", except /erp/guides/* (topic "erp-guide", no numerals, per the ERP brief). Pattern to follow: `src/data/page-upgrades-2026-12/ndt-erp-canada.json`.
Look first for the closest existing page in /tmp/newmap.txt (all sitemap URLs): take a different angle and title from it and link to it.
Blog rows: a practical article for the job title in the slug, answering the searched question, with a worked example and a checklist, handing over to the product page.
Reporting place pages (/ndt-reporting-<place>): the client specifications, codes, regulators and record rules a report must satisfy in that place, by the local industries; report fields, review and approval, turnover packages. Link the ERP page of the same place when it exists.
Mexico, Chile, Peru, China: software and remote consulting only, no field inspection. Do not state or deny inspection crews on software pages.
Field inspection wording only for the US, Canada, Middle East, existing European locations, Singapore and India.
Write each JSON with a small Python or Node script (json.dump) so quoting is safe.

## Rebuild rounds (all weak pages, from 2026-12-25)
Your batch file lists existing pages: path, own words today, views, and the searches they already appear for (views, position). Keep the page's search intent: the title and first paragraph must answer the searches listed (when any), and must not take a head term owned elsewhere. The page's old text can contain template filler, wrong clauses and invented facts; treat it as a hint, never as a source.
- Existing page: no "create". If --check says the page is owned elsewhere, skip it and report it.
- /compliance/<regime>/<topic>: what an auditor asks for on this topic under this regime, the documents, how to prepare, common findings, a worked record, what Atlantis does (Level III consulting, remote) and does not do. Name the regime correctly and never imply Atlantis holds the approval.
- /ndt-training-<place>: follow scripts/training-refine/city-brief.md for facts and limits (no classroom there; theory online, simulator, practicals at the employer's facility; the employer certifies).
- /services/<method>-inspection-<place>, /inspection/*: field inspection wording only where Atlantis inspects (US, Canada, Middle East, existing European locations, Singapore, India). Elsewhere make it a specifier's guide with remote Level III support and say plainly that field crews are not offered there.
- Radiography pages: explain only; Atlantis does not perform radiography anywhere. FFS (API 579) pages: explain only. Nuclear, Navy, class society pages: context only, no approval claims.
- Never reuse a sentence of 10+ words across pages, including the ISO 9001 line, the FAQ on methods, and the closing call to action: word them freshly every time.
- Hub pages (a /compliance/<regime> page with sub-pages, a region page, a comparison index): keep links to every sub-page the old page listed.
- Keep a page's comparison fair: say when the other product or method is the better choice, and describe competitors only by what their own site states.
- If the page is an interactive tool, viewer, download page or quiz (check its React page in src/pages or the route table), skip it and report it: a rebuilt record would remove the tool.
- Quality test before you finish each page: swap the place or product name in your head. If the page still reads true, it is a template: add the substance only this page can have, or say in the report that the page has none.

Added 2026-12-30 (lessons of rounds 5 and 6):
- Digital twin data import: say CSV only. Do not mention Excel uploads, REST integrations or PDF output for the twin.
- Do not claim an offline app or offline drafts for any Atlantis software.
- You have no web access. State a local fact (plant, owner, capacity, regulator name, rule number, date, interval) only if you are sure of it; a reviewer deletes every fact that a source does not confirm, so prefer fewer, safer facts and more practical working content (worked examples labelled as invented examples, checklists, decision tables, what to ask a vendor).
- No incidents, no named clients, no language sections in other languages.
