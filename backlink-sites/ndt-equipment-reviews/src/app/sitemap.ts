import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/guides/ndt-equipment-demo-checklist",
  "/guides/rented-ndt-kit-handover-record-reconciliation",
  "/resource-library",
  "/reviews",
  "/reviews/calibration-blocks-buying-guide-2026",
  "/reviews/digital-rt-detectors-flat-panel-vs-line-scan",
  "/reviews/magnetic-particle-yoke-vs-prod-vs-coil-real-world",
  "/reviews/phased-array-probe-buying-guide-frequency-and-aperture",
  "/reviews/ut-couplant-glycerin-vs-gel-vs-paste-when-each-fits",
  "/ultrasonic"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://ndt-equipment-reviews.vercel.app" + route })); }
