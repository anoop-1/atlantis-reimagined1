import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/applications",
  "/blog",
  "/blog/construction-qa-qc-erp-for-weld-inspection",
  "/blog/digital-twin-for-structural-integrity-monitoring",
  "/blog/fab-shop-inspection-reporting-speed",
  "/blog/the-quality-record-is-what-gets-audited-not-the-programme",
  "/guides/construction-weld-inspection-rfq",
  "/guides/weld-map-revision-conflicts-before-report-issue",
  "/methods",
  "/practice",
  "/practice/bridge-deck-deterioration-mapping-methods",
  "/practice/gpr-vs-rebar-locator-when-which",
  "/practice/high-strength-bolt-inspection-on-structural-connections",
  "/practice/post-fire-concrete-inspection-strategy",
  "/practice/post-tensioned-cable-inspection-impact-echo-and-ut",
  "/resource-library",
  "/standards",
  "/structural"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://construction-ndt-guide.vercel.app" + route })); }
