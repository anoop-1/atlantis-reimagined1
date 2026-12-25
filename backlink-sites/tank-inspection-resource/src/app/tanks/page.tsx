// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/tanks",
  "h1": "Storage tank inspection guides",
  "intro": "Floors, roof seals, containment and relocated tanks, for owners planning an inspection or an outage. The guides separate what is visible in service from what needs the tank emptied.",
  "items": [
    {
      "href": "/tanks/floating-roof-seal-inspection-and-leak-detection",
      "title": "Floating Roof Seal Inspection and Leak Detection",
      "description": "Floating Roof Seal Inspection and Leak Detection explained for API 653 inspectors — covering floating roof seal, common pitfalls, and the data your audit p..."
    },
    {
      "href": "/tanks/soil-side-corrosion-on-tank-floors-and-detection",
      "title": "Soil-Side Corrosion on Tank Floors and How to Detect It",
      "description": "Practical guide for API 653 inspectors: how to apply soil side corrosion in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/tanks/tank-floor-mfl-vs-paut-which-fits-the-job",
      "title": "Tank Floor MFL vs PAUT: Which Method Fits the Job?",
      "description": "A field-oriented walkthrough of tank floor MFL for API 653 inspectors, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/tanks/tank-relocation-and-reerection-ndt-rules",
      "title": "Tank Relocation and Re-Erection NDT Rules",
      "description": "Tank Relocation and Re-Erection NDT Rules explained for API 653 inspectors — covering tank relocation, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/tanks/tank-secondary-containment-inspection-and-integrity",
      "title": "Tank Secondary Containment Inspection and Integrity",
      "description": "Tank Secondary Containment Inspection and Integrity explained for API 653 inspectors — covering secondary containment, common pitfalls, and the data your a..."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Storage Tank Inspection" },
  description: "Floors, roof seals, containment and relocated tanks, for owners planning an inspection or an outage. The guides separate what is visible in service from what.",
  alternates: { canonical: "https://tank-inspection-resource.vercel.app/tanks" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
