// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/curriculum",
  "h1": "Designing NDT training",
  "intro": "For employers and instructors building courses: syllabus design, practical stations, vision checks, on-the-job records and the balance between online and hands-on learning.",
  "items": [
    {
      "href": "/curriculum/designing-a-level-ii-ut-course-syllabus",
      "title": "Designing a Level II UT course syllabus",
      "description": "Build a Level II ultrasonic course from exit actions: a 40-hour block plan, plotting arithmetic, report requirements and a practical score sheet."
    },
    {
      "href": "/curriculum/mt-and-pt-practical-stations-for-classroom-courses",
      "title": "MT and PT practical stations for classroom courses",
      "description": "Set up magnetic particle and penetrant benches: specimen choice, yoke lift check, E165 dwell values, an 80-minute rotation, safety and records."
    },
    {
      "href": "/curriculum/eye-exam-jaeger-near-vision-ndt-acceptance",
      "title": "NDT eye exam: Jaeger near vision and colour acceptance",
      "description": "What an NDT vision test checks, the Jaeger No. 2 near-vision line described by ASNT, colour testing, record fields and how to avoid lapsed dates."
    },
    {
      "href": "/curriculum/online-vs-in-person-ndt-courses-where-each-wins",
      "title": "Online vs in-person NDT courses: where each format works",
      "description": "Which NDT topics suit online study, which need a bench, what SNT-TC-1A allows, a worked blended hour record and questions for any provider."
    },
    {
      "href": "/curriculum/scheduling-and-tracking-on-the-job-training-hours",
      "title": "Scheduling and tracking on-the-job training hours",
      "description": "How to log, confirm and forecast NDT experience hours: method and total-hour columns, a worked VT forecast, planning matrix and audit fixes."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "NDT Training Pathways" },
  description: "For employers and instructors building courses: syllabus design, practical stations, vision checks, on-the-job records and the balance between online and.",
  alternates: { canonical: "https://ndt-training-academy.vercel.app/curriculum" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
