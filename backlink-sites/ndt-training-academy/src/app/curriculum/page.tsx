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
      "title": "Designing a Level II UT Course Syllabus That Actually Prepares Students",
      "description": "Designing a Level II UT Course Syllabus That Actually Prepares Students explained for NDT students — covering Level II UT course, common pitfalls, and the ..."
    },
    {
      "href": "/curriculum/eye-exam-jaeger-near-vision-ndt-acceptance",
      "title": "Eye Exam and Jaeger Near Vision: What the NDT Standards Require",
      "description": "Working notes for NDT students on NDT eye exam: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/curriculum/mt-and-pt-practical-stations-for-classroom-courses",
      "title": "MT and PT Practical Stations for Classroom Courses",
      "description": "Practical guide for NDT students: how to apply MT practical in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/curriculum/online-vs-in-person-ndt-courses-where-each-wins",
      "title": "Online vs In-Person NDT Courses: Where Each Format Wins",
      "description": "Practical guide for NDT students: how to apply online NDT course in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/curriculum/scheduling-and-tracking-on-the-job-training-hours",
      "title": "Scheduling and Tracking On-the-Job Training Hours for NDT Candidates",
      "description": "A field-oriented walkthrough of OJT NDT for NDT students, with decision matrices, code references, and the documentation auditors actually want."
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
