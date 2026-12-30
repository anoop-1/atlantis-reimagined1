// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/techniques",
  "h1": "Composite inspection techniques",
  "intro": "Laminates, honeycomb panels, bonded joints and overwrapped vessels hide damage in different places. Each guide starts from the structure and works towards the technique that can see its typical defects.",
  "items": [
    {
      "href": "/techniques/sandwich-panel-honeycomb-core-defects-and-detection",
      "title": "Honeycomb sandwich panels: the defects that matter and the method that finds each one",
      "description": "Which NDT method finds disbonds, crushed core, water and node failures in honeycomb sandwich panels, with scan set-up, limits and what to record."
    },
    {
      "href": "/techniques/composite-bolted-joint-inspection-aerospace",
      "title": "Inspecting bolted joints in aerospace composite structure",
      "description": "Inspecting bolted joints in aerospace composites: hole damage, what a washer hides, method choice, in-service checks, records and disposition."
    },
    {
      "href": "/techniques/composite-overwrapped-pressure-vessel-copv-inspection",
      "title": "Inspecting composite overwrapped pressure vessels: what to look for, with what, and when to stop",
      "description": "How to inspect a composite overwrapped pressure vessel: vessel types, overwrap and liner damage, methods for each, requalification rules and records."
    },
    {
      "href": "/techniques/shearography-on-composite-pressure-vessels",
      "title": "Shearography on wound pressure vessels: loading, reading the fringes and knowing the limits",
      "description": "How shearography finds impact damage and delamination in wound pressure vessels: loading, shear setting, fringe reading, coverage, limits and records."
    },
    {
      "href": "/techniques/wind-blade-trailing-edge-bond-line-inspection",
      "title": "Trailing edge bond line inspection on wind turbine blades",
      "description": "How to inspect a wind turbine blade trailing edge bond line: failure causes, ultrasonic set-up, rope or drone access, sizing, records and repair triage."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Composite Inspection Planning" },
  description: "Laminates, honeycomb panels, bonded joints and overwrapped vessels hide damage in different places. Each guide starts from the structure and works towards.",
  alternates: { canonical: "https://composite-testing-hub.vercel.app/techniques" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
