// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/study",
  "h1": "API inspector exam study guides",
  "intro": "Choose the right API exam, plan the open-book part and keep the certificate valid. The guides explain how the programmes differ and what kind of work each one suits. API sets the rules and runs the exams, so check its current pages before you apply.",
  "items": [
    {
      "href": "/study/api-510-vs-api-570-which-cert-first",
      "title": "API 510 vs API 570: Which Certification Should You Take First?",
      "description": "API 510 vs API 570 explained for API 510/570/653 candidates — covering API 510 vs API 570, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/study/api-936-refractory-personnel-prep-real-syllabus",
      "title": "API 936 Refractory Personnel Prep: The Real Syllabus",
      "description": "Practical guide for API 510/570/653 candidates: how to apply API 936 in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/study/api-icp-recertification-2-cycle-cycle",
      "title": "API ICP Recertification: Surviving the 3-Year Cycle",
      "description": "API ICP Recertification explained for API 510/570/653 candidates — covering API ICP recertification, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/study/api-source-inspection-personnel-program-explained",
      "title": "API Source Inspection Personnel Program (SIPC) Explained",
      "description": "Working notes for API 510/570/653 candidates on SIPC: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/study/open-book-questions-api-510-test-strategy",
      "title": "Open-Book Questions in API 510: A Test-Day Strategy",
      "description": "A field-oriented walkthrough of API 510 open book for API 510/570/653 candidates, with decision matrices, code references, and the documentation auditors a..."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "API Inspection and Certification Context" },
  description: "Choose the right API exam, plan the open-book part and keep the certificate valid. The guides explain how the programmes differ and what kind of work each.",
  alternates: { canonical: "https://api-certification-guide.vercel.app/study" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
