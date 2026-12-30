import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/components",
  "/guides/marine-survey-ndt-scope",
  "/guides/repair-window-evidence-ownership-shore-ship-handover",
  "/offshore",
  "/offshore/flexible-riser-inspection-techniques-emerging",
  "/offshore/fpso-turret-inspection-and-swivel-stack",
  "/offshore/in-water-survey-vs-drydock-survey-ndt-coverage",
  "/offshore/jacket-platform-girth-weld-inspection-from-rope-access",
  "/offshore/mooring-chain-inspection-onshore-vs-in-situ",
  "/resource-library",
  "/standards",
  "/techniques",
  "/vessels"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://marine-offshore-ndt.vercel.app" + route })); }
