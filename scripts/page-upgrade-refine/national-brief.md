# Brief: national US inspection owner pages + two gap pages (2026-12-18, CLAUDE.md §101)

Read `scripts/page-upgrade-refine/page-brief.md` first: every rule there applies (record format, what Atlantis is and
does, banned claims, link rules, external allow list, "fetch only URLs a WebSearch returned"). This file adds what is
different for these pages. Use WebSearch only; do NOT use WebFetch. Do not commit.

## Why these pages exist (GSC, 28 days to 2026-12-15, worldwide)
- "pressure vessel inspection services" 152 impr and "pressure vessel inspection companies" 133 — no national page;
  Google serves API 510 STATE pages (California, Illinois, Texas at p1–5).
- "tank floor inspection" 214 impr p20 + "mfl tank floor inspection equipment" 215 — no owner page.
- "tank inspection services" 76, "storage tank inspection" 29 — city pages and a blog answer it.
- "external nde inspections" 337 impr — lands on /api-510-pressure-vessel-inspection-louisiana at p1.
- "asme authorized inspection agency" 132 impr p23 — lands on a third-party inspection city page.
- "tank inspection software" 159 impr p19 — lands on an ERP city page.
Competitors on these terms (TÜV, Mistras, ATS, Element, Intertek) win with short service pages and brand authority.
Ours must be the most useful answer: what the inspection covers, which code and regulator decides, how the work runs,
what the report contains, what to send for a quote, and when it is the wrong service.

## Pages and owners (do NOT take another page's head term)
| File / path | Head terms it owns | Must NOT target (owned elsewhere) |
|---|---|---|
| /pressure-vessel-inspection-services | pressure vessel inspection services / companies, vessel inspection, ASME VIII in-service inspection, NBIC, jurisdictional vs owner inspection | "api 510 inspection" (→ /consulting/api-510-pressure-vessel-inspector-services) |
| /storage-tank-inspection-services | tank inspection services, aboveground storage tank inspection, shop-built (STI SP001) vs field-erected (API 653), SPCC integrity testing | "api 653 tank inspection services" (→ /consulting/api-653-tank-inspector-services) |
| /tank-floor-inspection-services | tank floor inspection, MFL tank floor scanning, bottom plate UT, product-side vs soil-side corrosion, vacuum box, API 653 floor minimums | tank shell work (→ storage tank page) |
| /external-nde-inspection-services | external inspection, on-stream inspection, external NDE for vessels/piping/tanks, CUI checks at insulation breaks, CML UT on stream | interval rules in depth (→ /api-inspection/* guides) |
| /asme-authorized-inspection-agency-vs-ndt-contractor (kind guide) | asme authorized inspection agency, AIA, authorized inspector agency, NB-360 / QAI-1 roles, jurisdictional inspection | "asme authorized inspector vs api inspector" (→ /api-inspection/asme-authorized-inspector-vs-api-inspector) |
| /erp/guides/tank-inspection-software (topic erp-guide) | tank inspection software, storage tank inspection data management for inspection companies | "ndt software" head terms |

## Record fields
The four service pages: `"kind": "asset-city", "topic": "us-inspection-national", "create": true,
"service": {"name": "...", "area": "United States"}, "breadcrumb": [["Inspection", "/inspection"]]`, sources 4+,
queries 4+. Validator rules: link 6+ state pages of the family (/api-510-pressure-vessel-inspection-<state>,
/api-653-tank-inspection-<state>; the external NDE page may mix 510/570/653 state pages), the state hubs
(/inspection-services-<state>), 2+ UT/MT/PT city pages (/ultrasonic-testing-houston, /magnetic-particle-testing-tulsa…),
name "the owner's authorized inspector" and say they stay "inspector of record", state the delivery model (technicians
mobilized to your site, on site), name the United States, one in-text link to `/contact?service=inspection&subject=...`.
Radiography appears only as something Atlantis does not perform (any country, any form, including through
subcontractors or partners). No North Carolina. Canada state pages (alberta, ontario…) may be linked as Canada.
Tank floor page: MFL floor scanning is an advanced method — say it is quoted separately and run by a technician
qualified in MFL; do not claim Atlantis owns a specific scanner model. UT, MT, PT, VT and vacuum-box testing are the
conventional core. API 653 floor minimum thickness: state values only if read in a primary source for a named edition;
otherwise describe without numbers.
AIA guide: `"kind": "guide", "create": true, "breadcrumb": [["Inspection", "/inspection"]]`. Say plainly "Atlantis is not
an Authorized Inspection Agency" and that an AIA (accredited by ASME / commissioned via the National Board) provides the
Authorized Inspector for code construction and jurisdictions; an NDT contractor performs examinations the AI reviews.
ERP guide: `"kind": "guide", "topic": "erp-guide", "create": true`; NO digits anywhere except inside standards
designations (API 653, STI SP001); describe only features the Atlantis ERP app pages state (read /erp/apps/ndt-reports,
/erp/apps/asset-management, /erp/apps/certificates, /erp/apps/procedures, /erp/apps/team-assignments in dist): the ERP
does not calculate corrosion rates, remaining life, RBI or FFS. No Odoo naming. Link /erp, /ndt-inspection-software and
2+ /erp/apps pages and the storage tank page.

## Check until ✓
`node scripts/page-upgrades-2026-12.mjs --check <path> --dist dist`
(The new pages do not exist in dist yet; links between the six new pages are allowed.)
