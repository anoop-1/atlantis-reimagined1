import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/api",
  "/asme",
  "/guides/procedure-revision-impact-matrix-open-job-packs",
  "/guides/written-practice-procedure-acceptance",
  "/international",
  "/library",
  "/library/asme-section-viii-div-2-vs-div-1-ndt-comparison",
  "/library/aws-d1-1-vs-aws-d1-5-vs-aws-d1-6-pick-the-correct-code",
  "/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8",
  "/library/european-pressure-equipment-directive-ped-ndt-rules",
  "/library/iso-17640-vs-en-iso-17640-piping-paut",
  "/resource-library"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://ndt-standards-library.vercel.app" + route })); }
