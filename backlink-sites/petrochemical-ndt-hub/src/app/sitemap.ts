import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/equipment",
  "/guides/damage-question-to-examination-scope",
  "/guides/turnaround-emergent-scope-decision-log",
  "/processes",
  "/processes/amine-unit-corrosion-monitoring-and-ut-strategies",
  "/processes/coker-drum-inspection-program-bulge-and-crack",
  "/processes/high-temperature-hydrogen-attack-htha-inspection-strategy",
  "/processes/hydroprocessing-reactor-internals-inspection-2026",
  "/processes/sulfidation-corrosion-crude-units-monitoring-program",
  "/resource-library",
  "/safety"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://petrochemical-ndt-hub.vercel.app" + route })); }
