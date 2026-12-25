import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/case-studies",
  "/guides/inspection-quotation-comparison",
  "/guides/inspection-rfq-clarification-log-bid-assumptions",
  "/industries",
  "/industries/aerospace-inspection",
  "/industries/oil-gas-inspection",
  "/industries/power-generation-inspection",
  "/resource-library",
  "/standards",
  "/standards/api-inspection-codes",
  "/standards/asme-codes-ndt",
  "/technology",
  "/technology/digital-twins-asset-management",
  "/technology/erp-for-inspection-companies",
  "/technology/ndt-reporting-software",
  "/topics",
  "/topics/building-an-in-house-vs-outsourced-ndt-program",
  "/topics/inspection-contract-clauses-that-protect-the-owner",
  "/topics/iso-9712-vs-asnt-snt-tc-1a-multi-region-teams",
  "/topics/multi-method-ndt-team-staffing-model",
  "/topics/standard-operating-procedures-for-cross-discipline-teams"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://industrial-inspection-resources.vercel.app" + route })); }
