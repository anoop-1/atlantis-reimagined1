import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/careers",
  "/careers/level-iii-consultant",
  "/careers/ndt-inspector",
  "/consulting-guide",
  "/guides/ndt-career-training-route-map",
  "/guides/reconcile-incomplete-experience-logbook-before-review",
  "/job-markets",
  "/job-markets/asia-pacific",
  "/job-markets/houston",
  "/job-markets/middle-east",
  "/paths",
  "/paths/interviewing-for-an-ndt-supervisor-role",
  "/paths/ndt-resume-templates-that-actually-pass-screening",
  "/paths/offshore-vs-onshore-ndt-careers-financial-and-lifestyle",
  "/paths/transitioning-from-welder-to-ndt-inspector",
  "/paths/visa-and-relocation-for-international-ndt-work",
  "/resource-library",
  "/resources",
  "/salary",
  "/salary/by-location",
  "/salary/by-method"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://ndt-careers-portal.vercel.app" + route })); }
