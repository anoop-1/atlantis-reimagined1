// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/methods",
  "h1": "Weld inspection and quality guides",
  "intro": "Material and joint design decide how a weld can be inspected. These guides cover duplex, orbital and pipeline girth welds, distortion and the weld map that ties the records together.",
  "items": [
    {
      "href": "/methods/duplex-stainless-weld-inspection-watchouts",
      "title": "Duplex Stainless Steel Weld Inspection: Watchouts You Cannot Ignore",
      "description": "Working notes for CWIs on duplex stainless weld: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/methods/orbital-welding-inspection-semiconductor-pharma-piping",
      "title": "Orbital Welding Inspection for Semiconductor & Pharma Piping",
      "description": "Orbital Welding Inspection for Semiconductor & Pharma Piping explained for CWIs — covering orbital welding inspection, common pitfalls, and the data your a..."
    },
    {
      "href": "/methods/phased-array-vs-radiography-girth-welds-which-finds-more",
      "title": "Phased Array vs Radiography on Girth Welds: Which Finds More Defects?",
      "description": "A field-oriented walkthrough of PAUT vs RT for CWIs, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/methods/weld-distortion-vs-residual-stress-different-problems",
      "title": "Weld Distortion vs Residual Stress: Two Different Problems With Different Cures",
      "description": "A field-oriented walkthrough of weld distortion for CWIs, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/methods/weld-mapping-as-a-quality-discipline",
      "title": "Weld Mapping as a Quality Discipline, Not a Paperwork Burden",
      "description": "Practical guide for CWIs: how to apply weld mapping in real inspection work, what auditors expect, and where most programs fall short."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Weld Quality Resources" },
  description: "Material and joint design decide how a weld can be inspected. These guides cover duplex, orbital and pipeline girth welds, distortion and the weld map that.",
  alternates: { canonical: "https://weld-quality-resource.vercel.app/methods" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
