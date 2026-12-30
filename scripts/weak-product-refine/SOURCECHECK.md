# Source check (second review of pages edited without web access)
The records were already edited once by a reviewer with no web access, so nothing in them counts as confirmed yet.
1. Read /tmp/w/REVIEW.md, /tmp/w/BRIEF.md and your batch's line in the round's FLAGS.md.
2. List, for each page, the facts a customer could act on or be misled by: laws, dates, rates, limits, code values, ownership, plant status, competitor features.
3. Budget: 12 WebSearch and 4 WebFetch calls in total. Fetch the primary source for the riskiest facts. A search title confirms only what the title itself says.
4. For each such fact: confirmed by an opened source (add the URL to `sources`), confirmed by a title, or not confirmed. Rewrite or remove every NOT confirmed fact that is specific (number, date, name + claim). General engineering knowledge that any Level III would accept may stay.
5. Remove from `sources` any URL that neither you nor the search results have shown to exist.
6. Delete the `note` field. Pass --check. Set "reviewed" to "2026-12-30" ONLY on pages where step 4 is complete. If your budget is refused, leave `reviewed` empty, keep the note, and say so. Never mark a page reviewed to finish the batch.
7. Edit only your records. No git, no builds. Report: per page, reviewed or not, what was opened, what was removed. Under 200 words.
8. Digital twin copy may say it calculates corrosion rate and remaining life from the values the user enters. ERP copy says neither. Digital twin import formats: CSV only.
