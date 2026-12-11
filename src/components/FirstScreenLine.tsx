// First-screen offer line (CLAUDE.md §95, 2026-12-11). Same copy and markup as the crawler
// (src/data/first-screen-2026-12.mjs → scripts/first-screen-2026-12.mjs), placed straight after the
// first paragraph under the page's H1. Published pages render the crawler HTML, which already carries
// the line, so the component stands down there.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import { firstScreenLine, FIRST_SCREEN_CLASS } from "@/data/first-screen-2026-12.mjs";
import { usesPublishedContent } from "@/lib/published-pages";

function useAfterIntroSlot(key: string, active: boolean): HTMLElement | null {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => {
    if (!active) { setSlot(null); return; }
    let el: HTMLElement | null = null;
    let tries = 0;
    let timer: number | undefined;
    const attach = () => {
      const scope = document.getElementById("root") ?? document;
      if (scope.querySelector("[data-first-screen]")) return; // already in the page
      const h1 = (scope.querySelector("main h1") || scope.querySelector("h1")) as HTMLElement | null;
      if (!h1) {
        if (tries++ < 20) timer = window.setTimeout(attach, 150); // lazy route chunk still loading
        return;
      }
      const main = h1.closest("main") ?? scope;
      const paras = Array.from(main.querySelectorAll("p")).filter(
        (p) => (h1.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0 && (p.textContent || "").trim().length > 40,
      );
      const after: Element = paras[0] ?? h1;
      el = document.createElement("div");
      el.setAttribute("data-slot", key);
      after.parentNode!.insertBefore(el, after.nextSibling);
      setSlot(el);
    };
    attach();
    return () => {
      if (timer) window.clearTimeout(timer);
      if (el && el.parentNode) el.parentNode.removeChild(el);
      setSlot(null);
    };
  }, [key, active]);
  return slot;
}

export default function FirstScreenLine() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const line = firstScreenLine(path) as string | null;
  const active = !!line && (import.meta.env.DEV || !usesPublishedContent(path));
  const slot = useAfterIntroSlot(`firstscreen:${path}`, active);
  if (!active || !slot || !line) return null;
  return createPortal(
    <aside data-first-screen="2026-12" className={FIRST_SCREEN_CLASS}>
      <p dangerouslySetInnerHTML={{ __html: line }} />
    </aside>,
    slot,
  );
}
