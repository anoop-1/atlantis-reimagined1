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
      "title": "Choosing ultrasonic calibration and reference blocks",
      "description": "Choose ultrasonic calibration blocks by job: distance, angle, sensitivity, thickness or phased array. Includes order wording and receipt checks."
    },
    {
      "href": "/reviews/digital-rt-detectors-flat-panel-vs-line-scan",
      "title": "Digital radiography detectors: flat panel or line scan",
      "description": "Compare flat panel and line scan X-ray detectors for industrial inspection: geometry, scatter, speed, image quality, standards and buying checks."
    },
    {
      "href": "/reviews/magnetic-particle-yoke-vs-prod-vs-coil-real-world",
      "title": "Magnetic particle yoke, prods or coil",
      "description": "Compare magnetic particle yokes, prods and coils by flaw direction, part shape and arc strike risk, with worked amperage and ampere-turn figures."
    },
    {
      "href": "/reviews/phased-array-probe-buying-guide-frequency-and-aperture",
      "title": "Phased array probe selection: frequency, aperture and elements",
      "description": "How to pick a phased array probe: frequency, element pitch, active aperture, near field and grating lobes, with worked figures and an order sheet."
    },
    {
      "href": "/reviews/ut-couplant-glycerin-vs-gel-vs-paste-when-each-fits",
      "title": "Ultrasonic couplant: glycerin, gel, paste or water",
      "description": "Pick ultrasonic couplant by surface, position, temperature and alloy chemistry. Compare glycerin, gel, paste and water with worked transmission figures."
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
