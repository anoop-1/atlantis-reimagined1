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
      "title": "Air cooler header boxes: finding cracks in the welds, plug sheet and ligaments",
      "description": "Where air cooler header boxes crack, which welds to scan from outside, ultrasonic skip distances, plug sheet checks and what to do when a crack is found."
    },
    {
      "href": "/tubes/fouling-vs-corrosion-tube-signal-interpretation",
      "title": "Fouling or metal loss: how to tell tube signals apart",
      "description": "Separate deposit signals from real wall loss in eddy current, remote field and IRIS data using frequency checks, mixes, skin depth and a confirmation ladder."
    },
    {
      "href": "/tubes/tube-to-tubesheet-weld-inspection-techniques",
      "title": "Inspecting tube-to-tubesheet welds: matching the test to the joint",
      "description": "How to inspect tube-to-tubesheet welds: joint types, crack and leak paths, dye penetrant, helium, bore probes, sampling arithmetic and what records must show."
    },
    {
      "href": "/tubes/iris-vs-ecit-vs-rfet-tube-inspection-decision",
      "title": "IRIS, eddy current or remote field: which method for which tube bundle",
      "description": "Choose between IRIS, eddy current and remote field testing by tube material, wall, damage type and cleaning time, with worked speed and wall-limit figures."
    },
    {
      "href": "/tubes/cleaning-tubes-before-ndt-why-it-decides-everything",
      "title": "Tube cleaning before inspection: set the standard, then prove it",
      "description": "How clean tubes must be for IRIS, eddy current and remote field testing, how to prove it with trial tubes, and how leftover scale hides real wall loss."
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
