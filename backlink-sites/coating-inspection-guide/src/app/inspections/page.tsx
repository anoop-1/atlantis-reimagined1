// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/inspections",
  "h1": "Coating inspection guides",
  "intro": "Coating work is won or lost before and during application. These guides follow the job in order: surface profile, dew point, film thickness, holiday testing and the failures that show up later.",
  "items": [
    {
      "href": "/inspections/coating-failure-modes-osmotic-blistering-cathodic-disbondment",
      "title": "Coating Failure Modes: Osmotic Blistering, Disbondment, and What Each Tells You",
      "description": "Working notes for AMPP coatings inspectors on coating failure: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/inspections/dew-point-vs-substrate-temp-painting-decision-rule",
      "title": "Dew Point vs Substrate Temperature: The Painting Decision Rule Every Inspector Should Know",
      "description": "Dew Point vs Substrate Temperature explained for AMPP coatings inspectors — covering dew point coating, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/inspections/holiday-detection-low-voltage-vs-high-voltage",
      "title": "Holiday Detection: Low Voltage vs High Voltage Methods Compared",
      "description": "Practical guide for AMPP coatings inspectors: how to apply holiday detection in real inspection work, what auditors expect, and where most programs fall sh..."
    },
    {
      "href": "/inspections/ssp-sp10-vs-sp5-blast-profile-decisions",
      "title": "SSPC-SP10 vs SP5 Blast Profile Decisions on Carbon Steel",
      "description": "A field-oriented walkthrough of SSPC SP10 for AMPP coatings inspectors, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/inspections/tsa-thermal-spray-aluminum-inspection-cui",
      "title": "TSA (Thermal Spray Aluminum) Inspection for CUI-Critical Service",
      "description": "Working notes for AMPP coatings inspectors on TSA coating: how to choose the technique, document the decision, and survive the next audit."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Coating Inspection Planning" },
  description: "Coating work is won or lost before and during application. These guides follow the job in order: surface profile, dew point, film thickness, holiday testing.",
  alternates: { canonical: "https://coating-inspection-guide.vercel.app/inspections" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
