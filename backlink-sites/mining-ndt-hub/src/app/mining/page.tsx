// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/mining",
  "h1": "Mining equipment inspection guides",
  "intro": "Mining equipment cracks where load, wear and weld repairs meet. The guides cover haul trucks, mills, draglines, hoist ropes and liner bolts, with the areas to scan and the records to keep.",
  "items": [
    {
      "href": "/mining/crusher-and-mill-liner-bolt-inspection-strategies",
      "title": "Crusher and Mill Liner Bolt Inspection: Retighten, Test or Replace",
      "description": "A shutdown guide to crusher and mill liner bolt inspection: loose or cracked, ultrasonic length checks, torque scatter, retightening and replacement rules."
    },
    {
      "href": "/mining/dragline-boom-and-bucket-inspection-program",
      "title": "Dragline Boom and Bucket Inspection Program",
      "description": "Plan a dragline boom and bucket inspection program: tubular cluster welds, chord air pressure, boom point, suspension, bucket lip and rigging checks."
    },
    {
      "href": "/mining/haul-truck-frame-crack-inspection-program",
      "title": "Haul Truck Frame Crack Inspection: How to Build the Program",
      "description": "How to set up a haul truck frame crack program: which welds to look at, which test to use, how to log crack growth, and when to stop the truck."
    },
    {
      "href": "/mining/mill-shell-girth-weld-inspection-sag-ball",
      "title": "Mill Shell Girth Weld Inspection on SAG and Ball Mills",
      "description": "How to inspect SAG and ball mill shell girth welds: where fatigue cracks start, outside and inside access, UT probe angles, wash checks and what to record."
    },
    {
      "href": "/mining/underground-mining-shaft-rope-inspection",
      "title": "Mine Shaft Rope Inspection: Visual, Magnetic and Diameter Checks",
      "description": "Mine shaft hoist rope inspection explained: visual checks, magnetic rope testing, diameter baseline, 30 CFR 57.19024 discard limits and worked examples."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Mining Equipment NDT" },
  description: "Mining equipment cracks where load, wear and weld repairs meet. The guides cover haul trucks, mills, draglines, hoist ropes and liner bolts, with the areas.",
  alternates: { canonical: "https://mining-ndt-hub.vercel.app/mining" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
