# Review brief: NDT training guides (independent fact review, CLAUDE.md §96)

You did not write this page. Check it as a Level III auditor would, correct it in place, and only then mark it reviewed.

1. Read the record (`src/data/page-upgrades-2026-12/training-guides__{slug}.json`) and `scripts/training-refine/guide-brief.md`.
2. Check every factual claim against primary or authoritative sources: ASNT SNT-TC-1A (state the edition), ANSI/ASNT
   CP-189 and CP-105, ASME Section V Article 1, AWS D1.1, the ASTM method standard cited, ISO 9712 / EN 4179 (comparison
   only), NAS 410 (aerospace guides only), regulator pages for radiography. WebSearch at most 8 times; fetch only URLs a
   search returned (use the web-fetch agent if you have no WebFetch tool).
3. A claim you cannot verify is generalised ("the written practice sets …"), never left specific. Remove numbers (hours,
   pass marks, checkpoint counts, intervals, sizes) that no source you read states for a named edition. Hours may come
   only from `src/data/snt-tc-1a-hours.json`.
4. Check the honesty rules in the brief: employer certifies; simulator time is training, not experience; no Atlantis
   classroom/office; no dates, prices, superlatives, guarantees, partnerships; founder methods UT, RT, MT, PT, VT only;
   NAS 410 only on allowlisted aerospace guides and only as explanation (with the plain no-NAS-410-services statement).
5. Check the page does not target an owner page's head term (compare the title/H1 with each `owners` page in dist/);
   retitle toward the guide's own angle if it does.
6. Add the sources you used, set `"reviewed": "YYYY-MM-DD"`, save (indent 1, keep non-ASCII), and run
   `node scripts/page-upgrades-2026-12.mjs --check /training-guides/{slug} --dist dist` until ✓.
7. Report in under 150 words: corrections, generalisations, anything unverifiable.
