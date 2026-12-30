// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/practices",
  "h1": "NDT in manufacturing",
  "intro": "Production inspection has to find the defects the process makes, at the speed the line runs. The guides cover castings, forgings, tube mills, additive parts and first articles.",
  "items": [
    {
      "href": "/practices/additive-manufactured-parts-ndt-cap-cct-vs-ut",
      "title": "Additive Manufactured Parts NDT: CT vs UT vs PAUT for AM Inspection",
      "description": "Practical guide for manufacturing QA: how to apply AM NDT in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/practices/first-article-inspection-fai-with-ndt-integration",
      "title": "First Article Inspection (FAI) With NDT Integration",
      "description": "Working notes for manufacturing QA on FAI inspection: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/practices/inline-ut-on-tube-mills-defect-detection",
      "title": "Inline UT on Tube Mills: What Production Defect Detection Actually Catches",
      "description": "Practical guide for manufacturing QA: how to apply inline UT in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/practices/magnetic-particle-on-castings-fluorescent-vs-dry",
      "title": "Magnetic Particle on Castings: Fluorescent Wet vs Dry Method Decision",
      "description": "Magnetic Particle on Castings explained for manufacturing QA — covering MT castings, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/practices/phased-array-ut-on-thick-wall-monobloc-forgings",
      "title": "Phased Array UT on Thick-Wall Monobloc Forgings",
      "description": "Practical guide for manufacturing QA: how to apply thick wall PAUT in real inspection work, what auditors expect, and where most programs fall short."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Manufacturing NDT Quality" },
  description: "Production inspection has to find the defects the process makes, at the speed the line runs. The guides cover castings, forgings, tube mills, additive parts.",
  alternates: { canonical: "https://manufacturing-ndt-quality.vercel.app/practices" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
