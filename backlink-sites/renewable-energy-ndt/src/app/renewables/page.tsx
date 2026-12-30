// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/renewables",
  "h1": "Wind, solar and hydrogen inspection guides",
  "intro": "Blades, gearboxes, grouted foundations, solar modules and hydrogen vessels each need a different approach. The guides show what inspection can confirm and what needs monitoring or laboratory work.",
  "items": [
    {
      "href": "/renewables/hydrogen-storage-vessel-inspection-considerations",
      "title": "Hydrogen Storage Vessel Inspection Considerations Across Pressure Classes",
      "description": "Practical guide for wind: how to apply hydrogen storage in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/renewables/pv-module-electroluminescence-and-infrared-inspection",
      "title": "PV Module Electroluminescence and Infrared Inspection in the Field",
      "description": "Practical guide for wind: how to apply EL inspection in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/renewables/wind-blade-leading-edge-erosion-detection-and-repair",
      "title": "Wind Blade Leading Edge Erosion: Detection and Repair",
      "description": "Working notes for wind on leading edge erosion: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/renewables/wind-turbine-foundation-grout-inspection-offshore",
      "title": "Wind Turbine Foundation Grout Inspection (Offshore Monopiles)",
      "description": "A field-oriented walkthrough of monopile grout for wind, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/renewables/wind-turbine-gearbox-and-bearing-condition-monitoring",
      "title": "Wind Turbine Gearbox and Bearing Condition Monitoring With NDT Overlap",
      "description": "A field-oriented walkthrough of wind gearbox for wind, with decision matrices, code references, and the documentation auditors actually want."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Renewable Energy NDT" },
  description: "Blades, gearboxes, grouted foundations, solar modules and hydrogen vessels each need a different approach. The guides show what inspection can confirm and.",
  alternates: { canonical: "https://renewable-energy-ndt.vercel.app/renewables" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
