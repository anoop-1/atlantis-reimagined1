// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/future",
  "h1": "Automation and data in NDT",
  "intro": "Automated systems collect more data than a person can, but someone still has to answer for the result. These guides cover crawlers, drones, assisted interpretation, data hosting and how to check that a system works.",
  "items": [
    {
      "href": "/future/ai-defect-detection-on-rt-films-state-of-art",
      "title": "AI Defect Detection on RT Films: State of the Art in 2026",
      "description": "Working notes for NDT software architects on AI defect detection: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/future/autonomous-drone-inspection-of-tanks-and-flares",
      "title": "Autonomous Drone Inspection of Tanks and Flares: State of Play",
      "description": "A field-oriented walkthrough of drone inspection for NDT software architects, with decision matrices, code references, and the documentation auditors actua..."
    },
    {
      "href": "/future/cloud-vs-on-prem-ndt-data-the-2026-decision",
      "title": "Cloud vs On-Prem NDT Data: The 2026 Decision Most Operators Are Making",
      "description": "Cloud vs On-Prem NDT Data explained for NDT software architects — covering cloud NDT data, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/future/crawler-localization-without-gps-underground",
      "title": "Crawler Localization Without GPS: Underground and Confined-Space NDT",
      "description": "Practical guide for NDT software architects: how to apply NDT crawler localization in real inspection work, what auditors expect, and where most programs f..."
    },
    {
      "href": "/future/human-in-the-loop-validation-of-automated-ndt-results",
      "title": "Human-in-the-Loop Validation of Automated NDT Results",
      "description": "Practical guide for NDT software architects: how to apply human in the loop in real inspection work, what auditors expect, and where most programs fall short."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "NDT Workflow Automation" },
  description: "Automated systems collect more data than a person can, but someone still has to answer for the result. These guides cover crawlers, drones, assisted.",
  alternates: { canonical: "https://ndt-automation-future.vercel.app/future" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
