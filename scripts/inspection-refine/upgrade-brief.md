# Writer brief: weak inspection page rewrites (CLAUDE.md §109)

Rewrite thin, high-impression inspection explainers into the most useful page on their query. Work ONLY in
`/home/claude/atlantis-reimagined1`. Record: `src/data/page-upgrades-2026-12/{key}.json` (key = path without the
leading slash, "/" → "__"), kind "guide", NO "create" (the page exists), no "reviewed".
Fields: path, kind, title (30-60), description (140-158), h1 (20-110), html, faq (6+, 25+ word answers), queries
(3+), sources (2+ URLs from WebSearch). 2,050-4,200 words html+faq; 6+ h2; cite 3+ codes/standards.
Read the current page first (`dist/<path>/index.html`) and keep its topic and intent; take a different angle from
the sibling pages named in your task so they do not compete; link 3+ Atlantis product pages (/ultrasonic-testing,
/magnetic-particle-testing, /penetrant-testing, /corrosion-mapping, /weld-inspection, training pages…) and the
sibling pages. Content and hard rules: as in `scripts/inspection-refine/guide-brief.md` (same rules, same Atlantis
role paragraph). WebSearch only; never WebFetch.
Self-check: `node scripts/page-upgrades-2026-12.mjs --check {path} --dist dist`
