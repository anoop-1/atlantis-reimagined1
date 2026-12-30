import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/design",
  "/fabrication",
  "/guides/repair-zone-sketches-drawing-revision-traceability",
  "/guides/vessel-thickness-weld-repair-scope",
  "/operation",
  "/operation/api-510-internal-vs-external-inspection-decision",
  "/operation/corrosion-monitoring-locations-cml-selection-guide",
  "/operation/low-temperature-vessel-impact-test-requirements",
  "/operation/on-stream-inspection-with-pulsed-eddy-current",
  "/operation/pressure-vessel-nozzle-weld-inspection-deep-dive",
  "/resource-library"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://pressure-vessel-ndt.vercel.app" + route })); }
