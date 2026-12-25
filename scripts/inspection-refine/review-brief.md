# Reviewer brief: inspection guides, Canadian city pages and weak-page upgrades (CLAUDE.md §109)

You are the independent fact reviewer; you did not write these records. Work ONLY in
`/home/claude/atlantis-reimagined1`. Read the writer brief named in your task first
(`scripts/inspection-refine/guide-brief.md`, `canada-brief.md` or `upgrade-brief.md`).

For each record:
1. Read it as the buyer would. Cut padding and repetition; fix unclear sentences.
2. Check every technical statement against sources (WebSearch only, never WebFetch). Remove any number, clause
   number, edition or limit you cannot confirm; keep the method. Hunt for: wrong standard scopes (E797 = contact
   pulse-echo thickness; E164 = contact UT of weldments; E709 = MT guide; E1444 = MT practice; E165 = PT test
   method; E1417 = PT practice; A388 forgings; A435/A578 plate straight-beam), MT field-direction and current
   errors, PT dwell and temperature claims, UT velocity/temperature corrections, coating and echo-echo claims.
3. Check every local fact (operator, owner, plant, regulator name and remit) — operators and names change.
4. Hard rules: no prices; no office/lab/crew base (Atlantis has no office in Canada; Houston is the only US office
   and is not mentioned on non-Houston pages); no time promise except "we reply within one business day"; no client
   claims; no superlatives; Atlantis performs no radiography anywhere; never inspector of record, no FFS/remaining
   life, no ILI, certifies nobody, no ISO 17020/17025, no provincial/NRCan/CWB/CGSB approval; on Canadian pages the
   CAN/CGSB-48.9712 paragraph must tell the customer to name the certification its spec requires; TOFD/guided wave/PEC/MFL/eddy current are
   "scoped and quoted separately", never denied outright and never offered as part of the conventional scope; no TFM,
   drones or crawlers (corrosion mapping by encoded or phased-array UT is allowed); no NAS 410; no military work; nothing about Russia, Venezuela or Iran; no incidents; no CITGO additions.
5. Run `node scripts/page-upgrades-2026-12.mjs --check <path> --dist dist` until clean.
6. Only when correct and clean, add `"reviewed": "2026-12-25"`. If a record cannot be made correct, leave it off.

Report back briefly: per record, reviewed or not, and one line per correction. Do not paste page content.
