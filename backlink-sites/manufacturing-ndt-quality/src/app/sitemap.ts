import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/automation",
  "/guides/nonconformance-disposition-production-examination-evidence",
  "/guides/production-ndt-first-article-to-batch",
  "/industries",
  "/practices",
  "/practices/additive-manufactured-parts-ndt-cap-cct-vs-ut",
  "/practices/first-article-inspection-fai-with-ndt-integration",
  "/practices/inline-ut-on-tube-mills-defect-detection",
  "/practices/magnetic-particle-on-castings-fluorescent-vs-dry",
  "/practices/phased-array-ut-on-thick-wall-monobloc-forgings",
  "/processes",
  "/resource-library",
  "/standards"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://manufacturing-ndt-quality.vercel.app" + route })); }
