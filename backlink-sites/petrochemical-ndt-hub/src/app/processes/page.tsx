// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/processes",
  "h1": "Process unit inspection guides",
  "intro": "Each process unit has its own damage. These guides start with temperature, chemistry and material, then set out where to look in coke drums, reactors, amine systems and high-temperature piping.",
  "items": [
    {
      "href": "/processes/amine-unit-corrosion-monitoring-and-ut-strategies",
      "title": "Amine Unit Corrosion Monitoring: UT Strategies and CML Selection",
      "description": "A field-oriented walkthrough of amine corrosion for refinery / petrochemical inspection teams, with decision matrices, code references, and the documentati..."
    },
    {
      "href": "/processes/coker-drum-inspection-program-bulge-and-crack",
      "title": "Coker Drum Inspection Program: Bulge Tracking and Crack Mapping",
      "description": "Practical guide for refinery / petrochemical inspection teams: how to apply coker drum in real inspection work, what auditors expect, and where most progra..."
    },
    {
      "href": "/processes/high-temperature-hydrogen-attack-htha-inspection-strategy",
      "title": "High Temperature Hydrogen Attack (HTHA): Inspection Strategy for Refineries",
      "description": "A field-oriented walkthrough of HTHA inspection for refinery / petrochemical inspection teams, with decision matrices, code references, and the documentati..."
    },
    {
      "href": "/processes/hydroprocessing-reactor-internals-inspection-2026",
      "title": "Hydroprocessing Reactor Internals Inspection: A 2026 Walkthrough",
      "description": "Practical guide for refinery / petrochemical inspection teams: how to apply hydroprocessing reactor in real inspection work, what auditors expect, and wher..."
    },
    {
      "href": "/processes/sulfidation-corrosion-crude-units-monitoring-program",
      "title": "Sulfidation Corrosion in Crude Units: Building a Monitoring Program",
      "description": "Practical guide for refinery / petrochemical inspection teams: how to apply sulfidation corrosion in real inspection work, what auditors expect, and where ..."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Petrochemical NDT Planning" },
  description: "Each process unit has its own damage. These guides start with temperature, chemistry and material, then set out where to look in coke drums, reactors, amine.",
  alternates: { canonical: "https://petrochemical-ndt-hub.vercel.app/processes" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
