import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/equipment",
  "/guides/component-replacement-relocation-inspection-history",
  "/guides/mining-component-inspection-priorities",
  "/mining",
  "/mining/crusher-and-mill-liner-bolt-inspection-strategies",
  "/mining/dragline-boom-and-bucket-inspection-program",
  "/mining/haul-truck-frame-crack-inspection-program",
  "/mining/mill-shell-girth-weld-inspection-sag-ball",
  "/mining/underground-mining-shaft-rope-inspection",
  "/resource-library",
  "/safety"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://mining-ndt-hub.vercel.app" + route })); }
