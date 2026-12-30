// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/rail",
  "h1": "Rail and rolling stock inspection guides",
  "intro": "Axles, wheelsets, rail heads and field welds fail in different ways. These guides explain the scan set-ups, their blind areas and the records needed when a defect is found.",
  "items": [
    {
      "href": "/rail/rail-corrosion-fatigue-detection-rcf-cracking",
      "title": "Detecting rolling contact fatigue (RCF) cracks in rail",
      "description": "Find and size rolling contact fatigue in rail: head checks, squats and shells, eddy current depth limits, ultrasonic masking and grinding calculations."
    },
    {
      "href": "/rail/rail-axle-ultrasonic-inspection-procedure",
      "title": "How to write an ultrasonic inspection procedure for railway axles",
      "description": "How to write a railway axle ultrasonic procedure: crack sites, near-end, far-end, high-angle and bore scans, probe geometry, reference axles and records."
    },
    {
      "href": "/rail/rail-flaw-detection-vehicle-types-and-tradeoffs",
      "title": "Rail flaw detection vehicles: types and trade-offs",
      "description": "Compare rail flaw detection vehicles by verification model, sensor reach, speed and invalid test length, with crew-capacity and test-interval examples."
    },
    {
      "href": "/rail/rolling-stock-wheel-set-ndt-paut-and-mt",
      "title": "Rolling stock wheelset NDT with phased array and MT",
      "description": "Plan wheelset NDT zone by zone: phased array for shattered and vertical split rims, magnetic particle for plate and axle, scan sums and shop records."
    },
    {
      "href": "/rail/thermite-weld-inspection-on-continuous-welded-rail",
      "title": "Thermite weld inspection on continuous welded rail",
      "description": "Inspect thermite rail welds before and after traffic: defect positions, 70, 45 and 0 degree probe set-ups, foot coverage limits, decisions and records."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Rail NDT Resources" },
  description: "Axles, wheelsets, rail heads and field welds fail in different ways. These guides explain the scan set-ups, their blind areas and the records needed when a.",
  alternates: { canonical: "https://rail-ndt-resource.vercel.app/rail" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
