// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/guides",
  "h1": "NDT fundamentals and how-to guides",
  "intro": "Learn to read a procedure, an A-scan or a radiograph, choose a method and carry out a sound visual inspection. The guides suit trainees and engineers who work beside NDT teams.",
  "items": [
    {
      "href": "/guides/ndt-method-selection-decision-framework-2026",
      "title": "NDT Method Selection Decision Framework for Inspection Engineers",
      "description": "Choose an NDT method from the damage, not the brochure. Five gates, a method comparison table, three worked choices and a record of your decision."
    },
    {
      "href": "/guides/practical-rt-film-interpretation-from-density-to-defect",
      "title": "Practical RT Film Interpretation: From Density to Defect",
      "description": "Interpret weld radiographs in order: prove the film first, check density and the IQI, separate artifacts from images, then name, measure and record each flaw."
    },
    {
      "href": "/guides/practical-vt-checklist-for-new-level-i-inspectors",
      "title": "Practical VT Checklist for New Level I Inspectors",
      "description": "A visual testing checklist for a new Level I: what to confirm before the weld, how to set light and viewing angle, how to use gauges and what to record."
    },
    {
      "href": "/guides/reading-ndt-procedures-asme-section-v-walkthrough",
      "title": "Reading an NDT Procedure: An ASME Section V Walkthrough",
      "description": "Read an ASME Section V procedure in the right order, sort essential from nonessential variables, then draft, prove and approve your own from a blank page."
    },
    {
      "href": "/guides/reading-ut-a-scans-without-getting-fooled",
      "title": "Reading UT A-Scans Without Getting Fooled by Geometry",
      "description": "Work through a weld A-scan step by step: plot the echo, test it against root, cap and mode-converted signals, and record why you called it geometry or a flaw."
    },
    {
      "href": "/guides/ndt-career-path",
      "title": "Complete NDT Career Path: Entry Level to Level III",
      "description": "Comprehensive NDT career roadmap from entry-level technician to Level III certification. Learn certification requirements, skill development, salary progression, and advancement strategies."
    },
    {
      "href": "/guides/method-limitations-stakeholder-question-record",
      "title": "Documenting Method Limitations So Stakeholders Ask Better Inspection Questions",
      "description": "Turn inspection limitations into clear, traceable questions for non-specialist stakeholders without overstating coverage or making acceptance decisions."
    },
    {
      "href": "/guides/ndt-salary-guide",
      "title": "NDT Technician Salary Guide by Level, Method & Region",
      "description": "Comprehensive salary data for NDT technicians by certification level, inspection method, geographic region, and industry. Understand earning potential and compensation trends."
    },
    {
      "href": "/guides/surface-or-volumetric-ndt-question-map",
      "title": "Surface or volumetric NDT? Build the question before selecting a method",
      "description": "A beginner-friendly decision brief for material, discontinuity, geometry and access, with clear limits on method selection."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "NDT Knowledge Hub" },
  description: "Learn to read a procedure, an A-scan or a radiograph, choose a method and carry out a sound visual inspection. The guides suit trainees and engineers who.",
  alternates: { canonical: "https://ndt-knowledge-hub.vercel.app/guides" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
