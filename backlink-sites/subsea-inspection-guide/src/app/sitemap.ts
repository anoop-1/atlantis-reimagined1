import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/certification",
  "/deepwater",
  "/deepwater/cathodic-protection-survey-deepwater-cp-monitoring",
  "/deepwater/rov-inspection-class-iii-vs-class-iv-which-tooling",
  "/deepwater/subsea-bolts-inspection-and-replacement-strategy",
  "/deepwater/subsea-jumper-and-spool-inspection-2026-workflow",
  "/deepwater/subsea-pipeline-fjellsiganger-inspection-flooded-member",
  "/guides/subsea-data-deliverable-specification",
  "/guides/video-annotation-location-confidence-handover",
  "/materials",
  "/resource-library"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://subsea-inspection-guide.vercel.app" + route })); }
