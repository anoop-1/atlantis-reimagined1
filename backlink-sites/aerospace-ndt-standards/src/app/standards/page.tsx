// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/standards",
  "h1": "Aerospace NDT standards and process control",
  "intro": "Aerospace inspection is governed by the customer's specification as much as by the method. These guides cover qualification schemes, audit preparation and the process checks behind eddy current, penetrant and magnetic particle work on airframe, landing gear and engine parts.",
  "items": [
    {
      "href": "/standards/engine-disk-bore-inspection-eddy-current-array",
      "title": "Engine disk bore inspection with eddy current array",
      "description": "How eddy current array is set up for an engine disk bore: skin depth, coverage, channel balance, edge blind zones, findings and what to record."
    },
    {
      "href": "/standards/fluorescent-penetrant-inspection-fpi-aerospace-process-control",
      "title": "Fluorescent penetrant inspection process control for aerospace parts",
      "description": "Aerospace fluorescent penetrant process control explained: cleaning, dwell, rinse, drying, developer time, daily checks and what to do when one fails."
    },
    {
      "href": "/standards/magnetic-particle-on-landing-gear-components",
      "title": "Magnetic particle testing on landing gear components",
      "description": "How to plan magnetic particle testing on landing gear: overhaul sequence, field direction, chrome and grinding burns, hydrogen baking and records."
    },
    {
      "href": "/standards/nadcap-audit-readiness-aerospace-ndt-shop",
      "title": "Nadcap audit readiness for an aerospace NDT shop",
      "description": "Prepare an aerospace NDT shop for a Nadcap audit: AC7114 scope, self-audit timeline, job audits, calibration flow-down, NCR replies and records."
    },
    {
      "href": "/standards/nas-410-vs-en-4179-aerospace-certification-paths",
      "title": "NAS 410 vs EN 4179: two routes to aerospace NDT approval",
      "description": "NAS 410 and EN 4179 compared: who approves NDT personnel, the NANDTB route, current revisions, examinations, gaps in work and one written practice."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Aerospace NDT Planning" },
  description: "Aerospace inspection is governed by the customer's specification as much as by the method. These guides cover qualification schemes, audit preparation and.",
  alternates: { canonical: "https://aerospace-ndt-standards.vercel.app/standards" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
