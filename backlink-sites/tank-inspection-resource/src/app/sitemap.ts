import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/above-ground",
  "/blog",
  "/blog/tank-programme-evidence-chain-what-auditors-read",
  "/guides/floor-plate-repair-map-version-control",
  "/guides/tank-floor-shell-roof-rfq",
  "/maintenance",
  "/resource-library",
  "/tanks",
  "/tanks/floating-roof-seal-inspection-and-leak-detection",
  "/tanks/soil-side-corrosion-on-tank-floors-and-detection",
  "/tanks/tank-floor-mfl-vs-paut-which-fits-the-job",
  "/tanks/tank-relocation-and-reerection-ndt-rules",
  "/tanks/tank-secondary-containment-inspection-and-integrity",
  "/underground"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://tank-inspection-resource.vercel.app" + route })); }
