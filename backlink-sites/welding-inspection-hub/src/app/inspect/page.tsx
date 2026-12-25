// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/inspect",
  "h1": "Welding inspection guides",
  "intro": "From procedure qualification to macro etch, clad components and underwater welds. Each guide explains what the inspector checks and what the result does and does not prove.",
  "items": [
    {
      "href": "/inspect/gtaw-vs-gmaw-process-influence-on-weld-quality",
      "title": "GTAW vs GMAW Process Influence on Weld Quality and Inspection Findings",
      "description": "Practical guide for CWIs: how to apply GTAW GMAW in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/inspect/macro-etch-test-on-welds-what-it-actually-shows",
      "title": "Macro-Etch Test on Welds: What It Actually Shows You",
      "description": "Practical guide for CWIs: how to apply macro etch in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/inspect/underwater-welding-inspection-class-and-standard",
      "title": "Underwater Welding Inspection: Class and Standard Considerations",
      "description": "A field-oriented walkthrough of underwater welding for CWIs, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/inspect/weld-acceptance-on-coated-and-cladded-components",
      "title": "Weld Acceptance on Coated and Cladded Components",
      "description": "Working notes for CWIs on cladded weld: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/inspect/weld-procedure-qualification-record-pqr-from-zero",
      "title": "Weld Procedure Qualification Record (PQR) From Zero",
      "description": "Weld Procedure Qualification Record (PQR) From Zero explained for CWIs — covering PQR welding, common pitfalls, and the data your audit packet needs."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Welding Inspection Hub" },
  description: "From procedure qualification to macro etch, clad components and underwater welds. Each guide explains what the inspector checks and what the result does and.",
  alternates: { canonical: "https://welding-inspection-hub.vercel.app/inspect" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
