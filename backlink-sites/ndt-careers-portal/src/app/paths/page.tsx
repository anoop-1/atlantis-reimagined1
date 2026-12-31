// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/paths",
  "h1": "NDT career guides",
  "intro": "Moving from welding into inspection, preparing a resume, interviewing for supervisor roles, choosing offshore or onshore work and planning a move abroad. The guides stick to what a candidate can check and prepare.",
  "items": [
    {
      "href": "/paths/ndt-resume-templates-that-actually-pass-screening",
      "title": "An NDT resume layout that a screener can check quickly",
      "description": "An NDT resume layout with a certification table, method hours, equipment and codes, plus before and after bullet points that a recruiter can check."
    },
    {
      "href": "/paths/transitioning-from-welder-to-ndt-inspector",
      "title": "Moving from welding into NDT inspection",
      "description": "How a working welder moves into NDT inspection: which skills carry over, which methods to start with, how hours and certification work, and where CWI fits."
    },
    {
      "href": "/paths/offshore-vs-onshore-ndt-careers-financial-and-lifestyle",
      "title": "Offshore or onshore NDT work: how to compare them",
      "description": "Compare offshore and onshore NDT work on real terms: how to work out annual pay from rates and rotations, entry requirements, time at home and career effects."
    },
    {
      "href": "/paths/interviewing-for-an-ndt-supervisor-role",
      "title": "Preparing for an NDT supervisor interview",
      "description": "Prepare for an NDT supervisor interview: scenario questions on rejected calls, expired certifications, schedule pressure and records, with how to answer each."
    },
    {
      "href": "/paths/visa-and-relocation-for-international-ndt-work",
      "title": "Visas and relocation for NDT work in another country",
      "description": "How NDT technicians check work visas and certification acceptance for the UK, Canada, the US, UAE and Australia, plus document preparation and scam warnings."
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
