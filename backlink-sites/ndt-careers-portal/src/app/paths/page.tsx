// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/paths",
  "h1": "NDT career guides",
  "intro": "Moving from welding into inspection, preparing a resume, interviewing for supervisor roles, choosing offshore or onshore work and planning a move abroad. The guides stick to what a candidate can check and prepare.",
  "items": [
    {
      "href": "/paths/interviewing-for-an-ndt-supervisor-role",
      "title": "Interviewing for an NDT Supervisor Role: What the Hiring Manager Looks For",
      "description": "A field-oriented walkthrough of NDT supervisor interview for NDT job seekers, with decision matrices, code references, and the documentation auditors actua..."
    },
    {
      "href": "/paths/ndt-resume-templates-that-actually-pass-screening",
      "title": "NDT Resume Templates That Actually Pass Recruiter Screening",
      "description": "NDT Resume Templates That Actually Pass Recruiter Screening explained for NDT job seekers — covering NDT resume, common pitfalls, and the data your audit p..."
    },
    {
      "href": "/paths/offshore-vs-onshore-ndt-careers-financial-and-lifestyle",
      "title": "Offshore vs Onshore NDT Careers: Financial and Lifestyle Trade-Offs",
      "description": "Offshore vs Onshore NDT Careers explained for NDT job seekers — covering offshore NDT job, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/paths/transitioning-from-welder-to-ndt-inspector",
      "title": "Transitioning From Welder to NDT Inspector: A Practical Roadmap",
      "description": "Transitioning From Welder to NDT Inspector explained for NDT job seekers — covering welder to inspector, common pitfalls, and the data your audit packet ne..."
    },
    {
      "href": "/paths/visa-and-relocation-for-international-ndt-work",
      "title": "Visa and Relocation Pathways for International NDT Work",
      "description": "A field-oriented walkthrough of NDT visa for NDT job seekers, with decision matrices, code references, and the documentation auditors actually want."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "NDT Career Development" },
  description: "Moving from welding into inspection, preparing a resume, interviewing for supervisor roles, choosing offshore or onshore work and planning a move abroad. The.",
  alternates: { canonical: "https://ndt-careers-portal.vercel.app/paths" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
