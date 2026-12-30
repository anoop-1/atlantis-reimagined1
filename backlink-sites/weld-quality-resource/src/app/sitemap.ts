import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/defects",
  "/guides/repair-reexamination-evidence-chronology",
  "/guides/weld-acceptance-document-map",
  "/methods",
  "/methods/duplex-stainless-weld-inspection-watchouts",
  "/methods/orbital-welding-inspection-semiconductor-pharma-piping",
  "/methods/phased-array-vs-radiography-girth-welds-which-finds-more",
  "/methods/weld-distortion-vs-residual-stress-different-problems",
  "/methods/weld-mapping-as-a-quality-discipline",
  "/resource-library"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://weld-quality-resource.vercel.app" + route })); }
