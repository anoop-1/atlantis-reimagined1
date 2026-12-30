// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/compliance",
  "h1": "Safety guides for NDT crews",
  "intro": "NDT crews meet hazards their method training may not cover: confined spaces, stored energy, fumes, sources and transport. The guides explain what to settle before work starts. Local law and the site permit system decide the rules.",
  "items": [
    {
      "href": "/compliance/confined-space-entry-for-ndt-permits-and-rescue",
      "title": "Confined Space Entry for NDT: Permits, Rescue, and Reality",
      "description": "Confined Space Entry for NDT explained for NDT safety officers — covering confined space NDT, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/compliance/fume-control-during-magnetic-particle-and-penetrant",
      "title": "Fume Control During Magnetic Particle and Penetrant Operations",
      "description": "Practical guide for NDT safety officers: how to apply MT fume control in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/compliance/incident-investigation-after-ndt-source-loss",
      "title": "Incident Investigation After an NDT Source Loss: A Field Manager Guide",
      "description": "Working notes for NDT safety officers on source loss: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/compliance/lockout-tagout-for-ut-and-mt-on-rotating-equipment",
      "title": "Lockout-Tagout for UT and MT on Rotating Equipment",
      "description": "Lockout-Tagout for UT and MT on Rotating Equipment explained for NDT safety officers — covering lockout tagout, common pitfalls, and the data your audit pa..."
    },
    {
      "href": "/compliance/transport-of-ndt-sources-iata-imdg",
      "title": "Transport of NDT Radioactive Sources: IATA and IMDG Practical Notes",
      "description": "Transport of NDT Radioactive Sources explained for NDT safety officers — covering source transport, common pitfalls, and the data your audit packet needs."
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
