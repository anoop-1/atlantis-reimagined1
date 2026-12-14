# Reviewer brief: ultrasonic thickness testing and corrosion mapping city pages

You are the independent fact reviewer. You did not write these pages. Work ONLY in
`/home/claude/atlantis-reimagined1`. Your records are named in your task:
`src/data/page-upgrades-2026-12/ultrasonic-thickness-testing-{slug}.json`. The writer's rules are in
`scripts/us-thickness-refine/page-brief.md`; read it first.

For each record:

1. Read the whole page as the local buyer would. Fix anything unclear, padded or repeated.
2. Check every local fact (plant, operator, owner, agency, capacity, location, what a site makes) against a
   source. Use the record's `sources` and your own WebSearch. Do NOT use WebFetch (it stalls on a permission prompt). Wrong or unverifiable → correct it or remove it. Operators and owners change: confirm current names.
   Remove any Wikipedia, sponsored or forum source; replace with a primary one or drop the fact.
3. Check every technical statement. Common errors to hunt:
   - numbers (accuracy, temperature limits, velocities, intervals, clause numbers, edition years) that are not
     in a current primary source you can open → remove the number, keep the method;
   - ASTM E797 is the manual pulse-echo contact thickness practice (SE-797 in ASME Section V, Article 23);
   - API 510 = pressure vessels, API 570 = piping (RP 574 practice), API 653 = aboveground storage tanks,
     STI SP001 = shop-built tanks, 49 CFR 195.432 = breakout tanks, 29 CFR 1910.119 = PSM;
   - corrosion rates, remaining life, retirement thickness, intervals: the owner's authorized inspector or
     engineer calculates and decides them. Any sentence that has Atlantis doing so must change;
   - a C-scan is a plan-view map, a B-scan a cross-section; corrosion mapping does not size cracks;
   - damage-mechanism names should match API RP 571 usage and fit the unit they are attached to.
4. Check the hard rules: no prices; no office, lab or crew base in the city; no time promise except "we reply
   within one business day"; no radiography, RT or X-ray mention (except the exact credential phrase
   "ASNT NDT Level III in UT, RT, MT, PT and VT"); no client claims; no named-company inspection programmes; no
   CITGO; nothing in Russia, Venezuela or Iran; no incident stories; no inspector-of-record, FFS, ILI,
   certification or accreditation claims; no Navy or military qualifications; UR Z17 sentence exact when class
   is mentioned; no advanced method other than encoded or phased-array corrosion mapping unless negated; no
   North Carolina.
5. Run the validator and fix until clean:
   `node scripts/page-upgrades-2026-12.mjs --check /ultrasonic-thickness-testing-{slug} --dist /home/claude/wt/cities-build/dist`
6. Only when the page is correct and the validator is clean, add `"reviewed": "YYYY-MM-DD"` (today's date) to
   the record. If a page cannot be made correct, leave `reviewed` off and say why.

Report back (short): for each record, reviewed or not, the corrections you made (one line each), and anything
the owner should decide. Do not paste page content.
