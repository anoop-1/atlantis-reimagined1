import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/geothermal",
  "/guides/tower-blade-balance-plant-record-boundaries",
  "/guides/wind-asset-inspection-component-map",
  "/renewables",
  "/renewables/hydrogen-storage-vessel-inspection-considerations",
  "/renewables/pv-module-electroluminescence-and-infrared-inspection",
  "/renewables/wind-blade-leading-edge-erosion-detection-and-repair",
  "/renewables/wind-turbine-foundation-grout-inspection-offshore",
  "/renewables/wind-turbine-gearbox-and-bearing-condition-monitoring",
  "/resource-library",
  "/solar",
  "/wind"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://renewable-energy-ndt.vercel.app" + route })); }
