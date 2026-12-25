import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/certifications",
  "/compliance",
  "/compliance/confined-space-entry-for-ndt-permits-and-rescue",
  "/compliance/fume-control-during-magnetic-particle-and-penetrant",
  "/compliance/incident-investigation-after-ndt-source-loss",
  "/compliance/lockout-tagout-for-ut-and-mt-on-rotating-equipment",
  "/compliance/transport-of-ndt-sources-iata-imdg",
  "/guides/inspection-mobilization-record-review",
  "/guides/shift-change-inspection-readiness-handoff-record",
  "/regulations",
  "/resource-library"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://ndt-safety-compliance.vercel.app" + route })); }
