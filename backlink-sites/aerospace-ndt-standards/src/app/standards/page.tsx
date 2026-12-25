// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/standards",
  "h1": "Aerospace NDT standards and process control",
  "intro": "Aerospace inspection is governed by the customer's specification as much as by the method. These guides cover qualification schemes, audit preparation and the process checks behind eddy current, penetrant and magnetic particle work on airframe, landing gear and engine parts.",
  "items": [
    {
      "href": "/standards/engine-disk-bore-inspection-eddy-current-array",
      "title": "Engine Disk Bore Inspection: Eddy Current Array in Aero Engines",
      "description": "Practical guide for aerospace NDT inspectors: how to apply engine disk inspection in real inspection work, what auditors expect, and where most programs fa..."
    },
    {
      "href": "/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control",
      "title": "Fluorescent Penetrant Inspection (FPI) in Aerospace: Process Control That Works",
      "description": "Fluorescent Penetrant Inspection (FPI) in Aerospace explained for aerospace NDT inspectors — covering FPI process control, common pitfalls, and the data yo..."
    },
    {
      "href": "/standards/magnetic-particle-on-landing-gear-components",
      "title": "Magnetic Particle Inspection on Landing Gear Components",
      "description": "Practical guide for aerospace NDT inspectors: how to apply MPI landing gear in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/standards/nadcap-audit-readiness-aerospace-ndt-shop",
      "title": "NADCAP Audit Readiness: A Checklist for the Aerospace NDT Shop",
      "description": "A field-oriented walkthrough of NADCAP audit for aerospace NDT inspectors, with decision matrices, code references, and the documentation auditors actually..."
    },
    {
      "href": "/standards/nas-410-vs-en-4179-aerospace-certification-paths",
      "title": "NAS 410 vs EN 4179: Two Aerospace NDT Certification Paths Compared",
      "description": "Working notes for aerospace NDT inspectors on NAS 410: how to choose the technique, document the decision, and survive the next audit."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Aerospace NDT Planning" },
  description: "Aerospace inspection is governed by the customer's specification as much as by the method. These guides cover qualification schemes, audit preparation and.",
  alternates: { canonical: "https://aerospace-ndt-standards.vercel.app/standards" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
