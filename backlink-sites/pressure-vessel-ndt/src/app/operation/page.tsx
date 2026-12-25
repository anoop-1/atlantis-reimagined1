// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/operation",
  "h1": "In-service pressure vessel inspection",
  "intro": "Where to measure, when to open the vessel, how to examine nozzles and what can be done on stream. The guides are for owners and inspection engineers working under a pressure vessel code.",
  "items": [
    {
      "href": "/operation/api-510-internal-vs-external-inspection-decision",
      "title": "API 510 Internal vs External Inspection: Choosing the Right Approach",
      "description": "API 510 Internal vs External Inspection explained for API 510 inspectors — covering API 510 internal inspection, common pitfalls, and the data your audit p..."
    },
    {
      "href": "/operation/corrosion-monitoring-locations-cml-selection-guide",
      "title": "Corrosion Monitoring Locations (CMLs): A Selection Guide for Pressure Vessels",
      "description": "Working notes for API 510 inspectors on CML selection: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/operation/low-temperature-vessel-impact-test-requirements",
      "title": "Low-Temperature Vessel Impact Test Requirements: ASME UCS-66 Walkthrough",
      "description": "Low-Temperature Vessel Impact Test Requirements explained for API 510 inspectors — covering UCS-66, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/operation/on-stream-inspection-with-pulsed-eddy-current",
      "title": "On-Stream Vessel Inspection With Pulsed Eddy Current: Where It Actually Works",
      "description": "On-Stream Vessel Inspection With Pulsed Eddy Current explained for API 510 inspectors — covering pulsed eddy current, common pitfalls, and the data your au..."
    },
    {
      "href": "/operation/pressure-vessel-nozzle-weld-inspection-deep-dive",
      "title": "Pressure Vessel Nozzle Weld Inspection: A Practical Deep Dive",
      "description": "Working notes for API 510 inspectors on nozzle weld: how to choose the technique, document the decision, and survive the next audit."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Pressure Vessel NDT" },
  description: "Where to measure, when to open the vessel, how to examine nozzles and what can be done on stream. The guides are for owners and inspection engineers working.",
  alternates: { canonical: "https://pressure-vessel-ndt.vercel.app/operation" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
