// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/reviews",
  "h1": "NDT equipment selection guides",
  "intro": "Selection guides for probes, blocks, couplants, magnetising equipment and digital detectors. They start from the job and the procedure. They do not rank brands, and no manufacturer pays to appear.",
  "items": [
    {
      "href": "/reviews/calibration-blocks-buying-guide-2026",
      "title": "Calibration Blocks Buying Guide (2026): Don't Buy the Cheapest",
      "description": "Practical guide for inspection contractors: how to apply calibration block in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/reviews/digital-rt-detectors-flat-panel-vs-line-scan",
      "title": "Digital RT Detectors: Flat Panel vs Line Scan in 2026",
      "description": "Working notes for inspection contractors on digital RT detector: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/reviews/magnetic-particle-yoke-vs-prod-vs-coil-real-world",
      "title": "Magnetic Particle Yoke vs Prod vs Coil: Real-World Comparison",
      "description": "Working notes for inspection contractors on MPI yoke: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/reviews/phased-array-probe-buying-guide-frequency-and-aperture",
      "title": "Phased Array Probe Buying Guide: Frequency, Aperture, and Elements",
      "description": "Practical guide for inspection contractors: how to apply PAUT probe in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/reviews/ut-couplant-glycerin-vs-gel-vs-paste-when-each-fits",
      "title": "UT Couplant: Glycerin vs Gel vs Paste — When Each One Fits",
      "description": "UT Couplant explained for inspection contractors — covering UT couplant, common pitfalls, and the data your audit packet needs."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "NDT Equipment Selection" },
  description: "Selection guides for probes, blocks, couplants, magnetising equipment and digital detectors. They start from the job and the procedure. They do not rank.",
  alternates: { canonical: "https://ndt-equipment-reviews.vercel.app/reviews" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
