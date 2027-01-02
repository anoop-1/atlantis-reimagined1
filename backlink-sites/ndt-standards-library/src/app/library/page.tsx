// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/library",
  "h1": "Choosing and reading inspection codes",
  "intro": "Several codes can look relevant to the same pipe or vessel. These guides explain scope, how the NDT rules differ and where to confirm the edition that your contract names.",
  "items": [
    {
      "href": "/library/asme-section-viii-div-2-vs-div-1-ndt-comparison",
      "title": "ASME Section VIII Division 2 versus Division 1 for NDT planning",
      "description": "How ASME Section VIII Divisions 1 and 2 set examination extent, joint efficiency, ultrasonic options and records, with a worked shell thickness example."
    },
    {
      "href": "/library/aws-d1-1-vs-aws-d1-5-vs-aws-d1-6-pick-the-correct-code",
      "title": "AWS D1.1, D1.5 or D1.6: choosing the structural welding code",
      "description": "Choose between AWS D1.1, D1.5 and D1.6 by base metal, thickness and structure type, and see what the choice changes for NDT planning and records."
    },
    {
      "href": "/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8",
      "title": "Choosing between ASME B31.1, B31.3 and B31.8",
      "description": "Pick ASME B31.1, B31.3 or B31.8 by service and facility, then see how weld examination extent, sampling and US pipeline rules differ between them."
    },
    {
      "href": "/library/iso-17640-vs-en-iso-17640-piping-paut",
      "title": "ISO 17640, EN ISO 17640 and phased array testing of pipe welds",
      "description": "EN ISO 17640 adopts ISO 17640. See what can differ, why piping PAUT usually needs ISO 13588 and ISO 19285, and how to write the clause and scan plan."
    },
    {
      "href": "/library/european-pressure-equipment-directive-ped-ndt-rules",
      "title": "NDT under the European Pressure Equipment Directive, in plain words",
      "description": "What the Pressure Equipment Directive 2014/68/EU asks of NDT: categories, third-party approval of testers, joint coefficients, proof test and file records."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "NDT Standards Guide" },
  description: "Several codes can look relevant to the same pipe or vessel. These guides explain scope, how the NDT rules differ and where to confirm the edition that your.",
  alternates: { canonical: "https://ndt-standards-library.vercel.app/library" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
