import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/guides/reconciling-mismatched-corrosion-campaign-baselines",
  "/guides/thickness-campaign-comparability",
  "/industry",
  "/management",
  "/management/corrosion-rate-vs-thickness-trends-what-the-data-says",
  "/management/cui-inspection-strategy-when-to-strip-insulation",
  "/management/erosion-corrosion-vs-flow-accelerated-corrosion",
  "/management/microbiologically-influenced-corrosion-mic-detection",
  "/management/msl-stress-corrosion-cracking-austenitic-stainless",
  "/ndt-methods",
  "/resource-library",
  "/standards",
  "/types"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://corrosion-management-ndt.vercel.app" + route })); }
