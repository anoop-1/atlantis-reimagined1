import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/buyer-guide",
  "/comparisons",
  "/features",
  "/guides/exception-led-report-approval-demo-script",
  "/guides/spreadsheet-reporting-or-ndt-erp",
  "/industry",
  "/resource-library",
  "/solutions",
  "/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset",
  "/solutions/inspection-photo-management-best-practices",
  "/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo",
  "/solutions/mobile-data-capture-offline-inspection-apps",
  "/solutions/role-based-access-control-for-inspection-data"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://ndt-software-solutions.vercel.app" + route })); }
