import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/future",
  "/future/ai-defect-detection-on-rt-films-state-of-art",
  "/future/autonomous-drone-inspection-of-tanks-and-flares",
  "/future/cloud-vs-on-prem-ndt-data-the-2026-decision",
  "/future/crawler-localization-without-gps-underground",
  "/future/human-in-the-loop-validation-of-automated-ndt-results",
  "/guides/dispatch-exceptions-human-approval-handoffs",
  "/guides/ndt-automation-pilot-selection",
  "/implementation",
  "/resource-library",
  "/technologies",
  "/trends"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://ndt-automation-future.vercel.app" + route })); }
