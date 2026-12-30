import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/career",
  "/certification",
  "/countries",
  "/guides/cross-border-ndt-training-project-brief",
  "/guides/multilingual-technical-document-site-review-handoffs",
  "/industry",
  "/region",
  "/region/desert-pipeline-cui-aramco-saes-l",
  "/region/gcc-tank-inspection-saes-d-vs-api-653",
  "/region/gcc-welder-qualification-recognition-across-borders",
  "/region/saes-l-inspection-of-buried-pipeline-coatings-update",
  "/region/sour-service-h2s-inspection-program-gcc",
  "/resource-library"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://middle-east-ndt-resource.vercel.app" + route })); }
