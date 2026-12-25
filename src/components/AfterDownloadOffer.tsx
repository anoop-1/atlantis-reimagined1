// After-download software offer — 2026-12-25 (owner: ERP and reporting software enquiries on par with training).
// Report and calibration templates are downloaded about 490 times in 28 days by people who fill in inspection
// records by hand, while ERP had 3 demo requests. This card appears only after a report, calibration or register
// template has been downloaded: it never blocks the file, shows once a session and can be closed.
// Crawlers never see it (it needs a click), so it has no crawler mirror. No prices, no invented claims: the wording
// follows src/data/erp-apps/ndt-reports.json and asset-management.json.
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { trackEngagement } from "@/lib/enquiry-analytics";

type Offer = { key: "reporting" | "erp"; title: string; text: string; href: string; more: string };

const REPORTING: Offer = {
  key: "reporting",
  title: "Filling this in by hand for every job?",
  text: "Atlantis NDT Reports keeps your own report layouts, takes the readings and photos on site, and sends the report to your Level III for approval.",
  href: "/contact?service=reporting&subject=NDT%20reporting%20software%20demo%20(after%20template%20download)",
  more: "/erp/apps/ndt-reports",
};
const CALIBRATION: Offer = {
  key: "erp",
  title: "Tracking calibration dates in a spreadsheet?",
  text: "The Atlantis ERP keeps each instrument with its certificate and due date, and warns when you assign equipment that is out of calibration.",
  href: "/contact?service=erp&subject=Calibration%20and%20equipment%20tracking%20demo%20(after%20template%20download)",
  more: "/erp/apps/asset-management",
};

/** Which offer fits the file; null for practice questions, study guides and brochures. */
function offerFor(href: string, page: string): Offer | null {
  const s = `${href} ${page}`.toLowerCase();
  if (/practice|question|study-guide|brochure|mock|exam/.test(s)) return null;
  if (/calibrat|equipment|register/.test(s)) return CALIBRATION;
  if (/report|template|inspection|itp|wpqr|thickness|weld/.test(s)) return REPORTING;
  return null;
}
const SEEN = "atlantis-download-offer";

export default function AfterDownloadOffer() {
  const { pathname } = useLocation();
  const [offer, setOffer] = useState<Offer | null>(null);

  useEffect(() => {
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      if (!a || !(a.hasAttribute("download") || /\.(xlsx|docx|csv)(\?|$)/i.test(href))) return;
      const next = offerFor(href, window.location.pathname);
      if (!next) return;
      try { if (sessionStorage.getItem(SEEN)) return; sessionStorage.setItem(SEEN, "1"); } catch { /* storage may be disabled */ }
      timer = window.setTimeout(() => { setOffer(next); trackEngagement("download_offer_view", { offer: next.key }); }, 1200);
    };
    document.addEventListener("click", onClick, true);
    return () => { document.removeEventListener("click", onClick, true); window.clearTimeout(timer); };
  }, []);
  // The offer belongs to the page the file came from.
  useEffect(() => { setOffer(null); }, [pathname]);

  if (!offer) return null;
  return (
    <aside role="complementary" aria-label="Software for this report" data-download-offer={offer.key}
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:w-96 z-50 rounded-xl border border-slate-200 bg-white p-5 shadow-2xl">
      <button type="button" aria-label="Close" onClick={() => { setOffer(null); trackEngagement("download_offer_close", { offer: offer.key }); }}
        className="absolute right-2 top-2 inline-flex h-10 w-10 items-center justify-center rounded text-slate-500 hover:text-slate-900">
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
      <p className="pr-8 text-lg font-bold text-slate-900">{offer.title}</p>
      <p className="mt-2 text-sm text-slate-600">{offer.text}</p>
      <p className="mt-4 flex flex-wrap items-center gap-4">
        <Link to={offer.href} data-cta-variant={`after-download-${offer.key}`} className="inline-flex items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">Request a demo</Link>
        <Link to={offer.more} className="text-sm font-medium text-primary underline">See how it works</Link>
      </p>
    </aside>
  );
}
