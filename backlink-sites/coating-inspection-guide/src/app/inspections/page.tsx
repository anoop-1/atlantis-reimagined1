// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/inspections",
  "h1": "Coating inspection guides",
  "intro": "Coating work is won or lost before and during application. These guides follow the job in order: surface profile, dew point, film thickness, holiday testing and the failures that show up later.",
  "items": [
    {
      "href": "/inspections/dew-point-vs-substrate-temp-painting-decision-rule",
      "title": "Dew point and steel temperature: the go or no-go rule for painting",
      "description": "How to decide if steel is dry enough to paint: the 5°F (3°C) margin, worked dew point tables, falling evening temperatures and what to log each time."
    },
    {
      "href": "/inspections/tsa-thermal-spray-aluminum-inspection-cui",
      "title": "Inspecting thermal spray aluminum on insulated pipe and vessels",
      "description": "Inspect thermal spray aluminum on pipe before it is insulated: blast profile, thickness, bend and adhesion tests, sealer timing, and later checks for CUI."
    },
    {
      "href": "/inspections/holiday-detection-low-voltage-vs-high-voltage",
      "title": "Low-voltage or high-voltage holiday detection: choosing the test and setting the voltage",
      "description": "Choose wet sponge or spark testing for a coating on steel, work out the test voltage from film thickness, and see why older formulas give lower numbers."
    },
    {
      "href": "/inspections/coating-failure-modes-osmotic-blistering-cathodic-disbondment",
      "title": "Osmotic blistering or cathodic disbondment: how to tell them apart",
      "description": "Tell osmotic blisters from cathodic disbondment on steel: where each starts, what the liquid shows, which samples to take and what the repair must change."
    },
    {
      "href": "/inspections/ssp-sp10-vs-sp5-blast-profile-decisions",
      "title": "SSPC-SP 10 or SP 5: deciding the blast grade and checking the profile",
      "description": "Near-white or white metal? See what the 5% stain allowance looks like on steel, when SP 5 is worth asking for, and how to accept surface profile separately."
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
