// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/guides",
  "h1": "LNG inspection guides",
  "intro": "Cryogenic service changes materials, access and timing. These guides cover storage tanks, piping welds, loading arms, vaporizers and transport equipment, with the records a facility needs for each.",
  "items": [
    {
      "href": "/guides/cryogenic-tank-inspection-9-percent-nickel-steel",
      "title": "Cryogenic tank inspection for 9% nickel steel",
      "description": "How to inspect 9% nickel steel LNG tanks: weld defects, why ultrasonic beams bend in nickel filler, a worked signal-loss sum, and in-service checks."
    },
    {
      "href": "/guides/lng-loading-arm-inspection-program",
      "title": "LNG loading arm inspection program: from pivot pin to swivel",
      "description": "LNG loading arm checks by component: swivel seals, structural bearings, pivot pins, balance system and emergency release, with a worked wear trend."
    },
    {
      "href": "/guides/lng-piping-weld-acceptance-criteria",
      "title": "LNG piping weld acceptance criteria: ASME B31.3 in cold service",
      "description": "Which weld limits apply to LNG piping: fluid service, extent of examination, a dated reinforcement table, progressive sampling sums and cold-service checks."
    },
    {
      "href": "/guides/lng-trailer-and-isotainer-inspection-checklist",
      "title": "LNG trailer and ISO tank container inspection checklist",
      "description": "LNG trailer and ISO tank checklist: which US test dates apply to MC 338 and UN portable tanks, a gate check, vacuum loss signs and worked holding time sums."
    },
    {
      "href": "/guides/lng-vaporizer-and-srv-inspection-program",
      "title": "LNG vaporizer and safety relief valve inspection program",
      "description": "Inspection plan for open rack, submerged combustion, fluid and ambient LNG vaporizers, with relief valve test dates worked out and a heat balance check."
    },
    {
      "href": "/guides/lng-inspection-package-boundaries",
      "title": "LNG inspection packages: separate construction evidence from operating questions",
      "description": "Define the equipment, lifecycle stage and review responsibilities before assembling an LNG-related NDT scope."
    },
    {
      "href": "/guides/fabrication-in-service-evidence-lng-handover",
      "title": "Separating Fabrication and In-Service Evidence in an LNG Asset Handover",
      "description": "A record-planning approach for linking LNG fabrication dossiers, commissioning events and in-service evidence without confusing their purposes or approval status."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "LNG Inspection Planning" },
  description: "Cryogenic service changes materials, access and timing. These guides cover storage tanks, piping welds, loading arms, vaporizers and transport equipment.",
  alternates: { canonical: "https://lng-inspection-hub.vercel.app/guides" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
