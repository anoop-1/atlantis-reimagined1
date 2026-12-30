// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/tanks",
  "h1": "Storage tank inspection guides",
  "intro": "Floors, roof seals, containment and relocated tanks, for owners planning an inspection or an outage. The guides separate what is visible in service from what needs the tank emptied.",
  "items": [
    {
      "href": "/tanks/floating-roof-seal-inspection-and-leak-detection",
      "title": "Floating roof seal inspection: gap surveys, vapour readings and leak clues",
      "description": "How to inspect internal and external floating roof seals: gap measurement, the area-per-diameter sum, LEL readings, repair clocks and what to record."
    },
    {
      "href": "/tanks/soil-side-corrosion-on-tank-floors-and-detection",
      "title": "Soil-side corrosion on tank floors: where it starts and how to find it",
      "description": "Where underside corrosion starts on a storage tank floor, how to find it with MFL and UT, and how to turn a pit depth into a next-inspection date."
    },
    {
      "href": "/tanks/tank-floor-mfl-vs-paut-which-fits-the-job",
      "title": "Tank floor MFL or PAUT: choose by area, not by tank",
      "description": "Compare MFL and phased array UT for tank floors by plate thickness, lining, coverage time and edge access, with worked figures and a scope table."
    },
    {
      "href": "/tanks/tank-relocation-and-reerection-ndt-rules",
      "title": "Tank relocation and re-erection: inspection rules from survey to refill",
      "description": "Moving a used storage tank: what to measure before cutting, how to plan the cuts, a shell thickness example, weld examination and hydrotest hold points."
    },
    {
      "href": "/tanks/tank-secondary-containment-inspection-and-integrity",
      "title": "Tank secondary containment inspection: capacity, tightness and drains",
      "description": "Inspect dikes, bunds, liners, drains and penetrations around storage tanks: a net-capacity example, seepage test, defect table and drainage log."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Storage Tank Inspection" },
  description: "Floors, roof seals, containment and relocated tanks, for owners planning an inspection or an outage. The guides separate what is visible in service from what.",
  alternates: { canonical: "https://tank-inspection-resource.vercel.app/tanks" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
