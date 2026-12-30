// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/operation",
  "h1": "In-service pressure vessel inspection",
  "intro": "Where to measure, when to open the vessel, how to examine nozzles and what can be done on stream. The guides are for owners and inspection engineers working under a pressure vessel code.",
  "items": [
    {
      "href": "/operation/corrosion-monitoring-locations-cml-selection-guide",
      "title": "Choosing condition monitoring locations on a pressure vessel",
      "description": "How to place condition monitoring locations on a pressure vessel: zones, point density, grids, repeatable readings, corrosion rates and when to drop points."
    },
    {
      "href": "/operation/low-temperature-vessel-impact-test-requirements",
      "title": "Impact test requirements for low-temperature pressure vessels",
      "description": "How to tell whether a carbon steel pressure vessel needs Charpy impact tests: MDMT, UCS-66 curves, exemptions, thickness, test plates and checks in service."
    },
    {
      "href": "/operation/api-510-internal-vs-external-inspection-decision",
      "title": "Internal, on-stream or external: the API 510 decision",
      "description": "When API 510 calls for an internal inspection, when an on-stream inspection can replace it, and how to record the decision, with two worked interval examples."
    },
    {
      "href": "/operation/pressure-vessel-nozzle-weld-inspection-deep-dive",
      "title": "Nozzle weld inspection on in-service pressure vessels",
      "description": "Nozzle weld inspection explained for in-service vessels: set-on and set-in joints, repads, crack sites, UT beam geometry, MT and PT, and coverage records."
    },
    {
      "href": "/operation/on-stream-inspection-with-pulsed-eddy-current",
      "title": "On-stream vessel inspection with pulsed eddy current",
      "description": "How pulsed eddy current screens insulated vessels in service: averaging area, lift-off, grid set-up, what it misses, what to report and when to use UT."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Pressure Vessel NDT" },
  description: "Where to measure, when to open the vessel, how to examine nozzles and what can be done on stream. The guides are for owners and inspection engineers working.",
  alternates: { canonical: "https://pressure-vessel-ndt.vercel.app/operation" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
