import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/api-codes",
  "/downstream",
  "/guides/contractor-evidence-handover-turnaround-closeout",
  "/guides/oil-gas-inspection-work-package",
  "/resource-library",
  "/sectors",
  "/sectors/gas-processing-plant-inspection-priority-units",
  "/sectors/lact-skid-and-meter-prover-inspection",
  "/sectors/lease-tank-battery-inspection-program",
  "/sectors/separator-and-knockout-drum-inspection",
  "/sectors/wellhead-inspection-and-pressure-testing",
  "/technology",
  "/upstream"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://oil-gas-inspection-guide.vercel.app" + route })); }
