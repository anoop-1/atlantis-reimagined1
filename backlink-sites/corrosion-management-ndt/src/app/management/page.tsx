// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/management",
  "h1": "Corrosion management guides",
  "intro": "Measuring metal loss is easier than explaining it. These guides link the corrosion mechanism, the places it attacks and the inspection data needed to follow it over time.",
  "items": [
    {
      "href": "/management/corrosion-rate-vs-thickness-trends-what-the-data-says",
      "title": "Corrosion Rate vs Thickness Trends: What the Long-Term Data Actually Tells You",
      "description": "Practical guide for corrosion engineers: how to apply corrosion rate in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/management/cui-inspection-strategy-when-to-strip-insulation",
      "title": "CUI Inspection Strategy: When to Strip Insulation vs Use Pulsed Eddy Current",
      "description": "Working notes for corrosion engineers on CUI inspection: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/management/erosion-corrosion-vs-flow-accelerated-corrosion",
      "title": "Erosion-Corrosion vs Flow-Accelerated Corrosion: How to Tell Them Apart",
      "description": "Practical guide for corrosion engineers: how to apply erosion corrosion in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/management/microbiologically-influenced-corrosion-mic-detection",
      "title": "Microbiologically Influenced Corrosion (MIC): Detection That Actually Works",
      "description": "A field-oriented walkthrough of MIC corrosion for corrosion engineers, with decision matrices, code references, and the documentation auditors actually want."
    },
    {
      "href": "/management/msl-stress-corrosion-cracking-austenitic-stainless",
      "title": "Stress Corrosion Cracking in Austenitic Stainless: Detection and Mitigation",
      "description": "Stress Corrosion Cracking in Austenitic Stainless explained for corrosion engineers — covering stress corrosion cracking, common pitfalls, and the data you..."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Corrosion Monitoring Resources" },
  description: "Measuring metal loss is easier than explaining it. These guides link the corrosion mechanism, the places it attacks and the inspection data needed to follow.",
  alternates: { canonical: "https://corrosion-management-ndt.vercel.app/management" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
