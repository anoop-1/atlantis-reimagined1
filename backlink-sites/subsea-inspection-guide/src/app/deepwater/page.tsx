// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/deepwater",
  "h1": "Subsea inspection guides",
  "intro": "Visibility, positioning and tool access set the limits under water. These guides cover vehicle choice, cathodic protection surveys, flooded member checks, bolting, jumpers and spools.",
  "items": [
    {
      "href": "/deepwater/cathodic-protection-survey-deepwater-cp-monitoring",
      "title": "Cathodic Protection Survey for Deepwater Assets: CP Monitoring Best Practice",
      "description": "Working notes for subsea engineers on cathodic protection subsea: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/deepwater/rov-inspection-class-iii-vs-class-iv-which-tooling",
      "title": "ROV Inspection Class III vs Class IV: Which Tooling Fits Which Scope",
      "description": "Practical guide for subsea engineers: how to apply ROV inspection class in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/deepwater/subsea-bolts-inspection-and-replacement-strategy",
      "title": "Subsea Bolts: Inspection and Replacement Strategy for Critical Connectors",
      "description": "A field-oriented walkthrough of subsea bolts for subsea engineers, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/deepwater/subsea-jumper-and-spool-inspection-2026-workflow",
      "title": "Subsea Jumper and Spool Inspection: A 2026 Workflow",
      "description": "A field-oriented walkthrough of subsea jumper for subsea engineers, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/deepwater/subsea-pipeline-fjellsiganger-inspection-flooded-member",
      "title": "Subsea Pipeline FMD: Detecting Flooded Members With Reliability",
      "description": "Subsea Pipeline FMD explained for subsea engineers — covering flooded member detection, common pitfalls, and the data your audit packet needs."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Subsea Inspection Planning" },
  description: "Visibility, positioning and tool access set the limits under water. These guides cover vehicle choice, cathodic protection surveys, flooded member checks.",
  alternates: { canonical: "https://subsea-inspection-guide.vercel.app/deepwater" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
