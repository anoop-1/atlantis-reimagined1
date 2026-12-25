// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/techniques",
  "h1": "Composite inspection techniques",
  "intro": "Laminates, honeycomb panels, bonded joints and overwrapped vessels hide damage in different places. Each guide starts from the structure and works towards the technique that can see its typical defects.",
  "items": [
    {
      "href": "/techniques/composite-bolted-joint-inspection-aerospace",
      "title": "Composite Bolted Joint Inspection in Aerospace Structures",
      "description": "Practical guide for aerospace composite QA: how to apply composite bolted joint in real inspection work, what auditors expect, and where most programs fall..."
    },
    {
      "href": "/techniques/composite-overwrapped-pressure-vessel-copv-inspection",
      "title": "Composite Overwrapped Pressure Vessel (COPV) Inspection Approaches",
      "description": "Composite Overwrapped Pressure Vessel (COPV) Inspection Approaches explained for aerospace composite QA — covering COPV inspection, common pitfalls, and th..."
    },
    {
      "href": "/techniques/sandwich-panel-honeycomb-core-defects-and-detection",
      "title": "Sandwich Panel Honeycomb Core Defects and How to Detect Them",
      "description": "Working notes for aerospace composite QA on honeycomb core: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/techniques/shearography-on-composite-pressure-vessels",
      "title": "Shearography on Composite Pressure Vessels: When It Earns Its Keep",
      "description": "Practical guide for aerospace composite QA: how to apply shearography in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/techniques/wind-blade-trailing-edge-bond-line-inspection",
      "title": "Wind Blade Trailing Edge Bond Line Inspection",
      "description": "Practical guide for aerospace composite QA: how to apply trailing edge bond in real inspection work, what auditors expect, and where most programs fall short."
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
