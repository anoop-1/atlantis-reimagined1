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
      "title": "Inspecting duplex stainless steel welds: what a sound-looking weld can hide",
      "description": "How to inspect duplex stainless steel welds: ferrite checks, heat input records, heat tint, intermetallic phases, penetrant and ultrasonic limits, and repairs."
    },
    {
      "href": "/methods/orbital-welding-inspection-semiconductor-pharma-piping",
      "title": "Orbital weld inspection for high-purity pharmaceutical and semiconductor tubing",
      "description": "Inspect orbital tube welds in pharmaceutical and semiconductor systems: coupons, purge, bead shift, colour, borescope checks, blind welds and weld logs."
    },
    {
      "href": "/methods/phased-array-vs-radiography-girth-welds-which-finds-more",
      "title": "Phased array or radiography on girth welds: which one finds the flaws you have?",
      "description": "Which finds more girth weld flaws, phased array or radiography? Compare by flaw type, bevel angle, wall and access, with worked beam and contrast examples."
    },
    {
      "href": "/methods/weld-distortion-vs-residual-stress-different-problems",
      "title": "Weld distortion and residual stress: why fixing one can worsen the other",
      "description": "Weld distortion is movement you can measure; residual stress is locked in and invisible. How to tell which one you have, control it and record the evidence."
    },
    {
      "href": "/methods/weld-mapping-as-a-quality-discipline",
      "title": "Weld mapping as a quality discipline, from joint number to handover",
      "description": "How to build a weld map that holds up: joint numbering, heat and welder links, repairs and cut-outs, lot sampling, a daily routine and a recall test."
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
