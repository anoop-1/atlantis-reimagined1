// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/techniques",
  "h1": "Nuclear in-service inspection guides",
  "intro": "Nuclear inspection rests on qualified procedures, defined examination categories and traceable records. The guides explain the framework for engineers new to the subject. The licensee's programme governs actual work.",
  "items": [
    {
      "href": "/techniques/asme-section-xi-isi-program-essentials",
      "title": "ASME Section XI ISI Program Essentials for Class 1 Components",
      "description": "A field-oriented walkthrough of ASME Section XI for nuclear ISI engineers, with decision matrices, code references, and the documentation auditors actually..."
    },
    {
      "href": "/techniques/asme-section-xi-iwe-iwl-containment-inspection",
      "title": "ASME Section XI IWE/IWL Containment Inspection: A Field Walkthrough",
      "description": "Practical guide for nuclear ISI engineers: how to apply IWE IWL in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/techniques/phased-array-qualification-for-nuclear-applications",
      "title": "Phased Array Qualification for Nuclear Applications: Building a Demonstration Block",
      "description": "Phased Array Qualification for Nuclear Applications explained for nuclear ISI engineers — covering PAUT nuclear, common pitfalls, and the data your audit p..."
    },
    {
      "href": "/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification",
      "title": "Reactor Vessel Head Penetration Inspection: PDI Qualification Explained",
      "description": "Working notes for nuclear ISI engineers on RPV head penetration: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/techniques/steam-generator-tube-inspection-eddy-current-strategies",
      "title": "Steam Generator Tube Inspection: Eddy Current Strategies for PWR Plants",
      "description": "A field-oriented walkthrough of steam generator tubes for nuclear ISI engineers, with decision matrices, code references, and the documentation auditors ac..."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Nuclear NDT Programme Resources" },
  description: "Nuclear inspection rests on qualified procedures, defined examination categories and traceable records. The guides explain the framework for engineers new to.",
  alternates: { canonical: "https://nuclear-ndt-resource.vercel.app/techniques" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
