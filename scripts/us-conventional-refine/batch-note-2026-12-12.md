# Batch note for writers — 2026-12-12 (owner: "include all technical aspects"; 200+ more UT/MT/PT city pages)

Read `scripts/us-conventional-refine/city-brief.md` first; this note adds to it.

- Go deep on the method itself as well as the city, on every page: technique selection (UT: straight beam vs angle
  beam / shear wave, probe frequency and angle choices described without inventing numbers, calibration blocks,
  couplant, scanning pattern, thickness grids at condition monitoring locations; MT: yoke AC vs DC, dry vs wet visible
  vs wet fluorescent, field direction and two-direction coverage, lift test, lighting, demagnetization; PT: Type and
  Method choices, surface preparation, dwell and temperature limits, removal, developer, evaluation time, lighting),
  surface condition, what the method detects and misses, acceptance criteria by the governing code for the city's
  typical assets, report contents, what to send for a quote. At least one table per page.
- Numbers and clause numbers only from a CURRENT primary source read in this session. Never quote values from a
  superseded edition or a garbled scan. The one PT value already confirmed for the site: ASME V Article 6 standard
  temperature range 40-125 °F (5-52 °C), with "check the edition your contract names". Otherwise describe the
  requirement and say the procedure and code edition set the value.
- Everyday search names, used naturally: UT page "UT inspection", "ultrasonic thickness testing (UTT)", "shear wave";
  MT page "magnetic particle inspection (MPI)", "mag particle"; PT page "dye penetrant inspection", "liquid penetrant
  inspection (LPI)"; on each page "non-destructive testing (NDT)" spelled out once and "NDT services near <city>".
- Local facts only from sources read this session; typical uses that are your inference are worded as typical, never
  as work at a named site. No incident or accident stories. Nothing about Russia, Venezuela or Iran. No company is
  ever described as an Atlantis client.
- Nuclear and DOE cities: no 10 CFR 50 Appendix B / NQA-1 claim for Atlantis; such work belongs to the licensee or
  site contractor and its qualified suppliers. Navy shipyard cities: Atlantis does not offer Navy personnel
  qualifications or Navy-approved procedures; ship wording uses exactly "in the process of obtaining UR Z17 approval
  from DNV, Lloyd's Register and ABS". Air Force depots and aviation: no airworthiness sign-off.
- Plain tables only (no rowspan or colspan).
- Other writers add records at the same time. If the validator reports a sentence shared with another record, reword
  yours. Keep your drafts in your own scratch sub-folder.
- Run `cd /home/claude/atlantis-reimagined1 && node scripts/us-conventional-validate.mjs <slug>` until ✓. Edit only your
  record files. Do not commit or build. Fetch only URLs a WebSearch returned. Leave "reviewed" empty.
- Final report: per city, words per page and the facts you were unsure about.
