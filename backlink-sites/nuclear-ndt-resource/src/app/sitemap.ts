import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/guides/nuclear-inspection-package-manifest-approval-status",
  "/guides/nuclear-ndt-document-support-boundary",
  "/reactor-systems",
  "/regulatory",
  "/resource-library",
  "/techniques",
  "/techniques/asme-section-xi-isi-program-essentials",
  "/techniques/asme-section-xi-iwe-iwl-containment-inspection",
  "/techniques/phased-array-qualification-for-nuclear-applications",
  "/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification",
  "/techniques/steam-generator-tube-inspection-eddy-current-strategies"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://nuclear-ndt-resource.vercel.app" + route })); }
