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
      "title": "API 510 or API 570: which certificate should you take first?",
      "description": "Decide between API 510 and API 570 by the work you can document. Compares eligibility, exam content and calculations, two worked examples and a study plan."
    },
    {
      "href": "/study/api-936-refractory-personnel-prep-real-syllabus",
      "title": "API 936 refractory personnel exam: what is really on the syllabus",
      "description": "What the API 936 refractory personnel exam covers, taken from the published body of knowledge: format, documents, lab tests, worked calculations and a plan."
    },
    {
      "href": "/study/api-icp-recertification-2-cycle-cycle",
      "title": "API recertification: the three-year renewal and the six-year web quiz",
      "description": "What API asks for every three and six years: active inspection time, 24 CPD hours, the renewal window and the web quiz. With a sample ledger and a calendar."
    },
    {
      "href": "/study/api-source-inspection-personnel-program-explained",
      "title": "API source inspector programs: SIFE, SIEE and SIRE explained",
      "description": "How the three API source inspector certificates differ: fixed equipment, electrical and rotating. Format, eligibility, inspection plans and report examples."
    },
    {
      "href": "/study/open-book-questions-api-510-test-strategy",
      "title": "How to work the open-book half of the API 510 exam",
      "description": "A working method for the 60 open-book questions in the API 510 exam: time budget, code navigation, three worked problems and a drill plan that builds speed."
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
