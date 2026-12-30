import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/equipment",
  "/guides",
  "/guides/cryogenic-tank-inspection-9-percent-nickel-steel",
  "/guides/fabrication-in-service-evidence-lng-handover",
  "/guides/lng-inspection-package-boundaries",
  "/guides/lng-loading-arm-inspection-program",
  "/guides/lng-piping-weld-acceptance-criteria",
  "/guides/lng-trailer-and-isotainer-inspection-checklist",
  "/guides/lng-vaporizer-and-srv-inspection-program",
  "/resource-library",
  "/safety",
  "/terminals"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://lng-inspection-hub.vercel.app" + route })); }
