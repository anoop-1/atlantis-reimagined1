import type { MetadataRoute } from 'next';
const routes = [
  "/",
  "/career",
  "/certifications",
  "/certifications/api-exam-prep",
  "/certifications/asnt-study-guide",
  "/curriculum",
  "/curriculum/designing-a-level-ii-ut-course-syllabus",
  "/curriculum/eye-exam-jaeger-near-vision-ndt-acceptance",
  "/curriculum/mt-and-pt-practical-stations-for-classroom-courses",
  "/curriculum/online-vs-in-person-ndt-courses-where-each-wins",
  "/curriculum/scheduling-and-tracking-on-the-job-training-hours",
  "/guides/employer-cohort-application-learning-brief",
  "/guides/online-blended-ndt-training-comparison",
  "/regional",
  "/regional/india",
  "/regional/middle-east",
  "/regional/usa",
  "/resource-library",
  "/training",
  "/training/mt-pt-training",
  "/training/rt-training",
  "/training/ut-training"
];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: "https://ndt-training-academy.vercel.app" + route })); }
