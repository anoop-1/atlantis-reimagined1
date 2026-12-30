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
      "title": "Deploying an automated ultrasonic scanner: a site plan that survives the first shift",
      "description": "Plan an automated UT scanner job: choosing the carrier, working out scan time, checking the encoder, spotting bad data and agreeing what the client gets."
    },
    {
      "href": "/deepdives/guided-wave-screening-program-design",
      "title": "Designing a guided wave screening program for long pipelines",
      "description": "Design a guided wave screening program for pipelines: pick suitable segments, space collars, set call levels, verify by direct examination and write the record."
    },
    {
      "href": "/deepdives/electromagnetic-acoustic-transducer-emat-realistic-uses",
      "title": "EMAT inspection: realistic uses, and the jobs to leave to piezoelectric probes",
      "description": "What EMAT probes do well: hot or dirty steel, shear horizontal waves, dry scanning and crack tools. Includes lift-off arithmetic, limits and a buyer trial plan."
    },
    {
      "href": "/deepdives/full-matrix-capture-fmc-tfm-when-it-justifies-its-cost",
      "title": "Full matrix capture and TFM: when the extra effort pays back",
      "description": "Decide when full matrix capture and the total focusing method beat phased array: near-field range, wave modes, file size, scan speed, checks and a trial plan."
    },
    {
      "href": "/deepdives/low-frequency-eddy-current-thick-aluminum-and-clad",
      "title": "Low-frequency eddy current on thick aluminium and clad metal",
      "description": "How to set up low-frequency eddy current for hidden cracks and corrosion in aluminium joints, alclad skin and stainless overlay, with depth tables and limits."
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
