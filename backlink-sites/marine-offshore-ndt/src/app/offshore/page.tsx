// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/offshore",
  "h1": "Offshore structure and mooring inspection",
  "intro": "Guides for engineers planning work on jackets, risers, turrets, chains and hulls. Survey credit depends on the class society and an approved supplier, so confirm both before planning a campaign.",
  "items": [
    {
      "href": "/offshore/flexible-riser-inspection-techniques-emerging",
      "title": "Flexible Riser Inspection Techniques: Where the Industry Is Heading",
      "description": "A field-oriented walkthrough of flexible riser for marine surveyors, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/offshore/fpso-turret-inspection-and-swivel-stack",
      "title": "FPSO Turret Inspection and the Swivel Stack Reality",
      "description": "Working notes for marine surveyors on FPSO turret: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/offshore/in-water-survey-vs-drydock-survey-ndt-coverage",
      "title": "In-Water Survey vs Drydock Survey: NDT Coverage Differences",
      "description": "A field-oriented walkthrough of in water survey for marine surveyors, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/offshore/jacket-platform-girth-weld-inspection-from-rope-access",
      "title": "Jacket Platform Girth Weld Inspection from Rope Access",
      "description": "Working notes for marine surveyors on jacket platform NDT: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/offshore/mooring-chain-inspection-onshore-vs-in-situ",
      "title": "Mooring Chain Inspection: Onshore vs In-Situ Approaches",
      "description": "Practical guide for marine surveyors: how to apply mooring chain in real inspection work, what auditors expect, and where most programs fall short."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Marine and Offshore NDT" },
  description: "Guides for engineers planning work on jackets, risers, turrets, chains and hulls. Survey credit depends on the class society and an approved supplier, so.",
  alternates: { canonical: "https://marine-offshore-ndt.vercel.app/offshore" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
