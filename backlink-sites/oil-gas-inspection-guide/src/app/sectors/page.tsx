// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/sectors",
  "h1": "Upstream and midstream equipment guides",
  "intro": "Wellheads, separators, tank batteries, metering skids and gas plants, each with the damage to expect, the points to measure and the record that supports the next decision.",
  "items": [
    {
      "href": "/sectors/lease-tank-battery-inspection-program",
      "title": "Building an inspection program for a lease tank battery",
      "description": "How to build a lease tank battery inspection program: route checks, thickness surveys, floors, berm capacity math, SPCC duties and what each record must show."
    },
    {
      "href": "/sectors/gas-processing-plant-inspection-priority-units",
      "title": "Gas processing plant inspection: choosing the first units",
      "description": "Rank gas plant units for inspection: inlet, amine, dehydration, cryogenic and flare systems, with damage types, a worked priority score and first-year plan."
    },
    {
      "href": "/sectors/separator-and-knockout-drum-inspection",
      "title": "Inspecting separators and knockout drums: an outage plan",
      "description": "Plan a separator or knockout drum inspection: damage zones by phase, on-stream thickness points, internal checks, a worked wall calculation and report contents."
    },
    {
      "href": "/sectors/lact-skid-and-meter-prover-inspection",
      "title": "LACT skid and meter prover inspection for measurement teams",
      "description": "Inspect a LACT skid and meter prover for leaks, wall loss and measurement faults: component checks, a worked meter factor, proving limits and record contents."
    },
    {
      "href": "/sectors/wellhead-inspection-and-pressure-testing",
      "title": "Wellhead inspection and pressure testing on producing wells",
      "description": "What to check on a surface wellhead and tree, how valve leak tests and annulus checks work, how to calculate a leak rate, and what the test record needs."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Oil and Gas Inspection Guide" },
  description: "Wellheads, separators, tank batteries, metering skids and gas plants, each with the damage to expect, the points to measure and the record that supports the.",
  alternates: { canonical: "https://oil-gas-inspection-guide.vercel.app/sectors" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
