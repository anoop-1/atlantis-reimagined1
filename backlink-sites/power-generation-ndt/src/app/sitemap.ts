import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/components",
  "/guides/outage-inspection-priority-work-pack",
  "/guides/rolling-report-handover-outage-dossier",
  "/plant",
  "/plant-types",
  "/plant/boiler-tube-inspection-program-for-fossil-plants",
  "/plant/generator-stator-and-rotor-ndt-techniques",
  "/plant/hrsg-tube-inspection-for-combined-cycle-plants",
  "/plant/steam-piping-creep-damage-monitoring-program",
  "/plant/turbine-blade-root-inspection-eddy-current-and-paut",
  "/resource-library",
  "/standards",
  "/technology"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://power-generation-ndt.vercel.app" + route })); }
