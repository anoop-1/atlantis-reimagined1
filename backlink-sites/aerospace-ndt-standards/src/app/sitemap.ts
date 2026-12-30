import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/applications",
  "/blog",
  "/blog/aerospace-digital-twin-for-fleet-integrity",
  "/blog/crossing-from-industrial-ndt-into-aerospace",
  "/blog/nadcap-compliance-with-ndt-inspection-erp",
  "/blog/what-nadcap-auditors-look-at-before-they-look-at-your-technique",
  "/career",
  "/guides/aerospace-ndt-supplier-review",
  "/guides/customer-supplement-flowdown-job-pack-traceability",
  "/methods",
  "/resource-library",
  "/standards",
  "/standards/engine-disk-bore-inspection-eddy-current-array",
  "/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control",
  "/standards/magnetic-particle-on-landing-gear-components",
  "/standards/nadcap-audit-readiness-aerospace-ndt-shop",
  "/standards/nas-410-vs-en-4179-aerospace-certification-paths"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://aerospace-ndt-standards.vercel.app" + route })); }
