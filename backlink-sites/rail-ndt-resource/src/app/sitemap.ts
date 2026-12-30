import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/guides/component-serial-identity-maintenance-handoffs",
  "/guides/rail-component-ndt-approval-brief",
  "/methods",
  "/rail",
  "/rail/rail-axle-ultrasonic-inspection-procedure",
  "/rail/rail-corrosion-fatigue-detection-rcf-cracking",
  "/rail/rail-flaw-detection-vehicle-types-and-tradeoffs",
  "/rail/rolling-stock-wheel-set-ndt-paut-and-mt",
  "/rail/thermite-weld-inspection-on-continuous-welded-rail",
  "/resource-library",
  "/track-assessment",
  "/wheel-inspection"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://rail-ndt-resource.vercel.app" + route })); }
