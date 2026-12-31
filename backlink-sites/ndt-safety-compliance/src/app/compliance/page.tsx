// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/compliance",
  "h1": "Safety guides for NDT crews",
  "intro": "NDT crews meet hazards their method training may not cover: confined spaces, stored energy, fumes, sources and transport. The guides explain what to settle before work starts. Local law and the site permit system decide the rules.",
  "items": [
    {
      "href": "/compliance/incident-investigation-after-ndt-source-loss",
      "title": "After a lost or uncontrolled NDT source: secure, report, then investigate",
      "description": "What a radiation safety officer secures, reports and investigates when an industrial radiography source is lost, stuck or disconnected."
    },
    {
      "href": "/compliance/confined-space-entry-for-ndt-permits-and-rescue",
      "title": "Confined space entry for NDT: what to settle before the first technician goes in",
      "description": "How an NDT crew lead checks the permit, gas tests, attendant cover and rescue plan before UT, MT, PT or visual work inside a tank or vessel."
    },
    {
      "href": "/compliance/fume-control-during-magnetic-particle-and-penetrant",
      "title": "Controlling vapour and mist during penetrant and magnetic particle testing",
      "description": "How a shop supervisor or field lead controls solvent vapour, aerosol mist and oil carrier exposure during penetrant and magnetic particle testing."
    },
    {
      "href": "/compliance/lockout-tagout-for-ut-and-mt-on-rotating-equipment",
      "title": "Lockout and tagout before UT or MT on a shaft, rotor or fan",
      "description": "Isolation steps a technician confirms before ultrasonic or magnetic particle testing on shafts, rotors, fans and pumps, with test-and-position control."
    },
    {
      "href": "/compliance/transport-of-ndt-sources-iata-imdg",
      "title": "Shipping an NDT source: which rulebook, what label, which papers",
      "description": "A shipping coordinator's checks before an industrial radiography source moves: which dangerous goods rules apply, labels, transport index and papers."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "NDT Safety and Quality Planning" },
  description: "NDT crews meet hazards their method training may not cover: confined spaces, stored energy, fumes, sources and transport. The guides explain what to settle.",
  alternates: { canonical: "https://ndt-safety-compliance.vercel.app/compliance" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
