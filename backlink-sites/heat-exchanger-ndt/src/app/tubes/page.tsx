// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/tubes",
  "h1": "Heat exchanger tube inspection guides",
  "intro": "Tube material, cleanliness and the likely damage decide which inspection works. These guides cover technique choice, cleaning, signal interpretation and the joints and headers that tube probes cannot reach.",
  "items": [
    {
      "href": "/tubes/air-cooler-header-box-inspection-for-cracks",
      "title": "Air Cooler Header Box Inspection for Cracks and Distortion",
      "description": "Practical guide for heat exchanger inspectors: how to apply header box inspection in real inspection work, what auditors expect, and where most programs fa..."
    },
    {
      "href": "/tubes/cleaning-tubes-before-ndt-why-it-decides-everything",
      "title": "Cleaning Tubes Before NDT: Why It Decides Everything",
      "description": "A field-oriented walkthrough of tube cleaning for heat exchanger inspectors, with decision matrices, code references, and the documentation auditors actual..."
    },
    {
      "href": "/tubes/fouling-vs-corrosion-tube-signal-interpretation",
      "title": "Fouling vs Corrosion in Tube Signals: How to Tell Them Apart",
      "description": "Working notes for heat exchanger inspectors on tube fouling: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision",
      "title": "IRIS vs ECT vs RFET: Tube Inspection Method Decision Matrix",
      "description": "Working notes for heat exchanger inspectors on IRIS tubes: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/tubes/tube-to-tubesheet-weld-inspection-techniques",
      "title": "Tube-to-Tubesheet Weld Inspection: Methods That Hold Up to Audit",
      "description": "Practical guide for heat exchanger inspectors: how to apply tube to tubesheet in real inspection work, what auditors expect, and where most programs fall s..."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Heat Exchanger Inspection Resources" },
  description: "Tube material, cleanliness and the likely damage decide which inspection works. These guides cover technique choice, cleaning, signal interpretation and the.",
  alternates: { canonical: "https://heat-exchanger-ndt.vercel.app/tubes" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
