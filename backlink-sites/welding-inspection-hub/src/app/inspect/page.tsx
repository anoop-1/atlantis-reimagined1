// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/inspect",
  "h1": "Welding inspection guides",
  "intro": "From procedure qualification to macro etch, clad components and underwater welds. Each guide explains what the inspector checks and what the result does and does not prove.",
  "items": [
    {
      "href": "/inspect/gtaw-vs-gmaw-process-influence-on-weld-quality",
      "title": "GTAW vs GMAW: how the process shapes the flaws you should look for",
      "description": "How GTAW and GMAW shape weld quality: arc energy, transfer mode, lack of fusion, porosity, tungsten inclusions, spatter, test choice and in-process checks."
    },
    {
      "href": "/inspect/macro-etch-test-on-welds-what-it-actually-shows",
      "title": "The macro-etch test on welds: what one polished slice can tell you",
      "description": "What a weld macro-etch shows: penetration, fusion, leg and throat size, bead sequence and dilution. How to cut, polish, etch, measure and report one well."
    },
    {
      "href": "/inspect/weld-procedure-qualification-record-pqr-from-zero",
      "title": "The weld procedure qualification record (PQR), built step by step",
      "description": "What a weld PQR is, how it supports a WPS, how to plan the test coupon, record actual values, read tensile and bend results, and spot a weak PQR in review."
    },
    {
      "href": "/inspect/underwater-welding-inspection-class-and-standard",
      "title": "Underwater weld inspection: choosing the class and checking the work",
      "description": "Inspect underwater welds to the right class: Class A, B and O under AWS D3.6M, wet versus dry welding, trial welds, diver inspection and record keeping."
    },
    {
      "href": "/inspect/weld-acceptance-on-coated-and-cladded-components",
      "title": "Weld acceptance on coated, clad and overlaid components",
      "description": "Inspect welds under paint, metallic coating, cladding or overlay: what to remove, which test works, thickness and chemistry checks, and acceptance pitfalls."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Welding Inspection Hub" },
  description: "From procedure qualification to macro etch, clad components and underwater welds. Each guide explains what the inspector checks and what the result does and.",
  alternates: { canonical: "https://welding-inspection-hub.vercel.app/inspect" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
