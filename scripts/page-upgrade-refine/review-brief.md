# Fact-review brief — page upgrade records (2026-11-30, CLAUDE.md §91)

You did not write this record. Review it as a sceptical NDT Level III and a careful editor, then fix it.

1. Read the record (`src/data/page-upgrades-2026-12/<key>.json`) and `scripts/page-upgrade-refine/page-brief.md`.
2. Check every factual claim you can against a primary source (code text, regulator page, operator or owner page,
   EIA/agency data). Use WebSearch, then fetch only URLs it returned. Pay most attention to:
   - code clause numbers, editions and values (thicknesses, temperatures, intervals, examination extents);
   - state rules (boiler and pressure vessel programs, tank rules) and agency names;
   - facility names, owners and status (closed, sold, renamed);
   - worked examples — recompute every number.
   If a claim cannot be confirmed, make it general or remove it. Never add a number you have not read.
3. Check the rules in the writer brief: on-site only (no parts sent in, no lab); no CWI supply; no US radiography by
   Atlantis; owner's inspector is inspector of record; no FFS by Atlantis; no prices, clients, superlatives,
   guarantees, time promises other than "within one business day"; conventional methods only on asset-city and service
   pages; no NAS 410, Russia/Venezuela/Iran, incidents; CITGO only where the older page already named it (owner 2026-11-30).
4. Check that the page answers its queries in the first 80 words and that it reads well — cut filler.
5. Edit the record in place. Run `node scripts/page-upgrades-2026-12.mjs --check <path> --dist /home/claude/wt/api-build/dist`
   until it prints ✓. Then set `"reviewed": "YYYY-MM-DD"` (today, UTC) and add the URLs you checked to `sources`.
6. Report: what you changed and why (one line each), and anything you could not verify.
