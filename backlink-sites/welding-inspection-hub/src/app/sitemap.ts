import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/career",
  "/defects",
  "/guides/weld-quantity-report-commercial-closeout-reconciliation",
  "/guides/welding-inspection-itp-handover",
  "/inspect",
  "/inspect/gtaw-vs-gmaw-process-influence-on-weld-quality",
  "/inspect/macro-etch-test-on-welds-what-it-actually-shows",
  "/inspect/underwater-welding-inspection-class-and-standard",
  "/inspect/weld-acceptance-on-coated-and-cladded-components",
  "/inspect/weld-procedure-qualification-record-pqr-from-zero",
  "/ndt-methods",
  "/resource-library",
  "/standards"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://welding-inspection-hub.vercel.app" + route })); }
