// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/sectors",
  "h1": "Upstream and midstream equipment guides",
  "intro": "Wellheads, separators, tank batteries, metering skids and gas plants, each with the damage to expect, the points to measure and the record that supports the next decision.",
  "items": [
    {
      "href": "/sectors/gas-processing-plant-inspection-priority-units",
      "title": "Gas Processing Plant Inspection: Priority Units and Risk-Ranked NDT",
      "description": "A field-oriented walkthrough of gas processing inspection for upstream/midstream/downstream inspection leads, with decision matrices, code references, and ..."
    },
    {
      "href": "/sectors/lact-skid-and-meter-prover-inspection",
      "title": "LACT Skid and Meter Prover Inspection: What QA Should Look For",
      "description": "LACT Skid and Meter Prover Inspection explained for upstream/midstream/downstream inspection leads — covering LACT skid, common pitfalls, and the data your..."
    },
    {
      "href": "/sectors/lease-tank-battery-inspection-program",
      "title": "Lease Tank Battery Inspection Program for Upstream Operators",
      "description": "Practical guide for upstream/midstream/downstream inspection leads: how to apply lease tank battery in real inspection work, what auditors expect, and wher..."
    },
    {
      "href": "/sectors/separator-and-knockout-drum-inspection",
      "title": "Separator and Knock-Out Drum Inspection: Damage Mechanisms to Hunt For",
      "description": "Separator and Knock-Out Drum Inspection explained for upstream/midstream/downstream inspection leads — covering separator inspection, common pitfalls, and ..."
    },
    {
      "href": "/sectors/wellhead-inspection-and-pressure-testing",
      "title": "Wellhead Inspection and Pressure Testing: Field Practice",
      "description": "Wellhead Inspection and Pressure Testing explained for upstream/midstream/downstream inspection leads — covering wellhead inspection, common pitfalls, and ..."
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
