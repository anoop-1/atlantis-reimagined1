// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/deepdives",
  "h1": "Advanced NDT technique guides",
  "intro": "Each guide takes one technique and asks what it sees, what it misses and what a site needs in place before it earns its keep. They are written for engineers choosing between scanners, arrays, guided waves and electromagnetic methods, and for Level II and III staff who have to defend that choice in a procedure.",
  "items": [
    {
      "href": "/deepdives/automated-ut-scanner-deployment-2026",
      "title": "Automated UT Scanner Deployment: A 2026 Playbook",
      "description": "A field-oriented walkthrough of automated UT for NDT Level III engineers, with decision matrices, code references, and the documentation auditors actually ..."
    },
    {
      "href": "/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses",
      "title": "EMAT Transducers: Realistic Uses Beyond the Sales Pitch",
      "description": "Practical guide for NDT Level III engineers: how to apply EMAT in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/deepdives/full-matrix-capture-fmc-tfm-when-it-justifies-its-cost",
      "title": "Full Matrix Capture (FMC) / TFM: When It Justifies Its Cost",
      "description": "Working notes for NDT Level III engineers on FMC TFM: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/deepdives/guided-wave-screening-program-design",
      "title": "Guided Wave Screening Program Design for Long Pipelines",
      "description": "A field-oriented walkthrough of guided wave screening for NDT Level III engineers, with decision matrices, code references, and the documentation auditors ..."
    },
    {
      "href": "/deepdives/low-frequency-eddy-current-thick-aluminum-and-clad",
      "title": "Low-Frequency Eddy Current for Thick Aluminum and Clad Components",
      "description": "Practical guide for NDT Level III engineers: how to apply low frequency eddy current in real inspection work, what auditors expect, and where most programs..."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Advanced NDT Techniques" },
  description: "Each guide takes one technique and asks what it sees, what it misses and what a site needs in place before it earns its keep. They are written for engineers.",
  alternates: { canonical: "https://advanced-ndt-techniques.vercel.app/deepdives" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
