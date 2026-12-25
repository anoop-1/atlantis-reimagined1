import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/guides/tube-identity-plugging-history-campaign-reconciliation",
  "/guides/tube-inspection-scope-comparison",
  "/resource-library",
  "/tube-inspection",
  "/tubes",
  "/tubes/air-cooler-header-box-inspection-for-cracks",
  "/tubes/cleaning-tubes-before-ndt-why-it-decides-everything",
  "/tubes/fouling-vs-corrosion-tube-signal-interpretation",
  "/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision",
  "/tubes/tube-to-tubesheet-weld-inspection-techniques"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://heat-exchanger-ndt.vercel.app" + route })); }
