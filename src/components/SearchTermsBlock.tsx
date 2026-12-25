// "Also searched as" section on US city/state training, consulting, UT/MT/PT and inspection hub pages
// (CLAUDE.md §98, 2026-12-12). Same copy and markup as scripts/search-terms-2026-12.mjs puts in the crawler
// <main>: src/data/search-terms-2026-12.mjs. Mounted once in App.tsx; stands down on published pages.
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { searchTermsFor, SEARCH_TERMS_CLASS as C } from "@/data/search-terms-2026-12.mjs";
import { usesPublishedContent } from "@/lib/published-pages";
import { useMainSlot } from "@/lib/use-main-slot";

export default function SearchTermsBlock() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const b = usesPublishedContent(path) && !import.meta.env.DEV ? null : searchTermsFor(path);
  const slot = useMainSlot(`terms:${path}`, Boolean(b));
  if (!b) return null;
  const block = (
    <section data-search-terms="2026-12" className={C.section} aria-label={b.h}>
      <div className={C.box}>
        <h2 className={C.h2}>{b.h}</h2>
        <p className={C.p}>{b.p}</p>
        <ul className={C.ul}>
          {b.links.map(([href, label]) => (
            <li key={href}>
              <Link to={href} data-search-terms-link={b.kind} className={C.a}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
  return slot ? createPortal(block, slot) : block;
}
