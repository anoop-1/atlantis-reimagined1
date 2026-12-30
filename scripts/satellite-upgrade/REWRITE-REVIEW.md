# Reviewer brief: satellite rewrites
You did not write these records. Read REWRITE-BRIEF.md, then review each assigned record as a sceptical senior engineer in that field.
1. List every number, clause, limit, edition, named rule and strong technical claim. Verify the ones that could mislead with WebSearch (mode "standard", about 4 an article); WebFetch only URLs a search returned, and carry on if it is refused. Recalculate worked arithmetic.
2. Correct errors in the JSON. If something cannot be confirmed, generalise it or take it out. Do not leave a doubt in place.
3. Check techniques against physics: which flaw orientation the beam or field can see, material limits, access limits.
4. Check each reference is a real page about what its label says. Remove any you cannot find in a search.
5. Fix unclear or padded sentences. Keep 2,000 words or more.
6. Run `node scripts/satellite-upgrade/rewrites.mjs --check <site>` until every record ticks, then set `"reviewed": "2026-12-25"` in each.
Edit only the assigned records (small Python scripts, json.dump with ensure_ascii=False and indent=1). No git, no builds. Report under 120 words: corrections made, by page, and anything left general.
