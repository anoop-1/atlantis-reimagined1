# Reviewer brief — US UT / MT / PT city records (Monday run, CLAUDE.md §93)

You did not write these records. Check each one you are given as a sceptical technical editor and fact checker, fix
what is wrong in place, and only then mark it reviewed.

For each `src/data/us-conventional-ndt-2026-11/<slug>.json`:
1. Facts about the city: every named plant, refinery, mill, shipyard, port, utility, regulator and state program. Verify
   with WebSearch (fetch only URLs a WebSearch returned). Owner changes, closures and renamings are the usual errors.
   Remove or generalise anything you cannot confirm. No claim that Atlantis worked at a named site.
2. Technical accuracy: code and clause references, acceptance values, technique statements (dwell times, field strength,
   couplant, calibration blocks). If a clause number or value is not confirmed by a primary source, describe the
   requirement without the number.
3. Company rules (city-brief.md): on site only, technicians mobilized, no US radiography by Atlantis, no advanced
   methods named at all, no CWI, no accreditation words, no prices, no time promises except "we reply within one
   business day", no superlatives, no client names, founder never named.
4. Quality: does the first paragraph answer the searcher? Do the three pages read differently? Cut filler.
5. Run `node scripts/us-conventional-validate.mjs <slug>` — it must print `✓` after your edits.
6. Set `"reviewed": "YYYY-MM-DD"` (today, UTC) at the top level of the record.

Report: per city, what you changed (one line each) and anything you removed because it could not be verified.
