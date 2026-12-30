// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/practices",
  "h1": "NDT in manufacturing",
  "intro": "Production inspection has to find the defects the process makes, at the speed the line runs. The guides cover castings, forgings, tube mills, additive parts and first articles.",
  "items": [
    {
      "href": "/practices/first-article-inspection-fai-with-ndt-integration",
      "title": "First Article Inspection With NDT Built In",
      "description": "How to put NDT into an AS9102 first article inspection: where it goes on the forms, technique approval, sequence, supplier checks and partial FAI triggers."
    },
    {
      "href": "/practices/inline-ut-on-tube-mills-defect-detection",
      "title": "Inline Ultrasonic Testing on Tube Mills: What It Catches, What It Misses",
      "description": "What inline ultrasonic testing detects on welded and seamless tube, what gets past it, and how to set notches, speed, seam tracking and reject marking."
    },
    {
      "href": "/practices/magnetic-particle-on-castings-fluorescent-vs-dry",
      "title": "Magnetic Particle Testing of Castings: Choosing Wet Fluorescent or Dry Powder",
      "description": "How a foundry chooses between dry powder and wet fluorescent magnetic particle testing on steel and iron castings, by surface, defect type and stage."
    },
    {
      "href": "/practices/additive-manufactured-parts-ndt-cap-cct-vs-ut",
      "title": "NDT of Additive Manufactured Metal Parts: When CT, UT or Phased Array Fits",
      "description": "Choose computed tomography, ultrasonic or phased array testing for metal additive parts by flaw type, wall thickness, surface and build stage."
    },
    {
      "href": "/practices/phased-array-ut-on-thick-wall-monobloc-forgings",
      "title": "Phased Array Ultrasonic Testing of Thick-Wall Monobloc Forgings",
      "description": "Plan phased array ultrasonic testing of thick monobloc forgings: stage, aperture, focus limits, sensitivity, scan coverage, sizing and what to record."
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
