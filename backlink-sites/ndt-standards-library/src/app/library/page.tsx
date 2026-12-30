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
      "title": "ASME Section VIII Div 2 vs Div 1: NDT Comparison",
      "description": "A field-oriented walkthrough of ASME VIII Div 2 for NDT procedure writers, with decision matrices, code references, and the documentation auditors actually..."
    },
    {
      "href": "/library/aws-d1-1-vs-aws-d1-5-vs-aws-d1-6-pick-the-correct-code",
      "title": "AWS D1.1 vs D1.5 vs D1.6: Pick the Correct Welding Code",
      "description": "AWS D1.1 vs D1.5 vs D1.6 explained for NDT procedure writers — covering AWS D1.1, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/library/choosing-the-right-pipe-code-asme-b31-1-vs-b31-3-vs-b31-8",
      "title": "Choosing the Right Pipe Code: ASME B31.1 vs B31.3 vs B31.8",
      "description": "Practical guide for NDT procedure writers: how to apply ASME B31 in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/library/european-pressure-equipment-directive-ped-ndt-rules",
      "title": "European Pressure Equipment Directive (PED) NDT Rules in Plain Words",
      "description": "Working notes for NDT procedure writers on PED: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/library/iso-17640-vs-en-iso-17640-piping-paut",
      "title": "ISO 17640 vs EN ISO 17640 for Piping PAUT: What Actually Differs",
      "description": "ISO 17640 vs EN ISO 17640 for Piping PAUT explained for NDT procedure writers — covering ISO 17640, common pitfalls, and the data your audit packet needs."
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
