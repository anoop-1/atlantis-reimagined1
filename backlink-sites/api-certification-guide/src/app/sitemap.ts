import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/api-510",
  "/blog",
  "/blog/certification-currency-is-an-operations-problem-not-an-hr-one",
  "/blog/certification-records-national-contracts",
  "/blog/certification-tracking-software-api-510-570-653",
  "/blog/digital-twin-for-api-510-pressure-vessel-inspection",
  "/blog/what-employers-underestimate-about-certifying-technicians",
  "/guides/api-510-570-653-service-scope",
  "/guides/owner-inspector-examiner-engineering-handoff-records",
  "/resource-library",
  "/study",
  "/study/api-510-vs-api-570-which-cert-first",
  "/study/api-936-refractory-personnel-prep-real-syllabus",
  "/study/api-icp-recertification-2-cycle-cycle",
  "/study/api-source-inspection-personnel-program-explained",
  "/study/open-book-questions-api-510-test-strategy"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://api-certification-guide.vercel.app" + route })); }
