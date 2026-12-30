// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/topics",
  "h1": "Running an inspection programme",
  "intro": "Contracts, staffing, qualification schemes and procedures for owners and managers who buy or organise inspection. The guides concentrate on who is responsible for what and which records prove it.",
  "items": [
    {
      "href": "/topics/building-an-in-house-vs-outsourced-ndt-program",
      "title": "In-House vs Outsourced NDT Program: A Total-Cost View",
      "description": "A field-oriented walkthrough of in house NDT for multi-industry NDT managers, with decision matrices, code references, and the documentation auditors actua..."
    },
    {
      "href": "/topics/inspection-contract-clauses-that-protect-the-owner",
      "title": "Inspection Contract Clauses That Quietly Protect the Owner",
      "description": "Working notes for multi-industry NDT managers on inspection contract: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/topics/iso-9712-vs-asnt-snt-tc-1a-multi-region-teams",
      "title": "ISO 9712 vs ASNT SNT-TC-1A for Multi-Region Teams",
      "description": "Practical guide for multi-industry NDT managers: how to apply ISO 9712 in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/topics/multi-method-ndt-team-staffing-model",
      "title": "Multi-Method NDT Team Staffing Model: How to Cover UT, RT, PT, MT, ECT",
      "description": "Practical guide for multi-industry NDT managers: how to apply NDT staffing in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/topics/standard-operating-procedures-for-cross-discipline-teams",
      "title": "Standard Operating Procedures for Cross-Discipline Inspection Teams",
      "description": "Practical guide for multi-industry NDT managers: how to apply NDT SOP in real inspection work, what auditors expect, and where most programs fall short."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Industrial Inspection Resources" },
  description: "Contracts, staffing, qualification schemes and procedures for owners and managers who buy or organise inspection. The guides concentrate on who is.",
  alternates: { canonical: "https://industrial-inspection-resources.vercel.app/topics" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
