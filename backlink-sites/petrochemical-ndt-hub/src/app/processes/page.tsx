// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/processes",
  "h1": "Process unit inspection guides",
  "intro": "Each process unit has its own damage. These guides start with temperature, chemistry and material, then set out where to look in coke drums, reactors, amine systems and high-temperature piping.",
  "items": [
    {
      "href": "/processes/amine-unit-corrosion-monitoring-and-ut-strategies",
      "title": "Amine unit corrosion monitoring: where to put CMLs and when thickness UT is not enough",
      "description": "Where amine units thin and where they crack, how to place CMLs so UT finds local attack, and how to examine welds without heat treatment to API RP 945."
    },
    {
      "href": "/processes/coker-drum-inspection-program-bulge-and-crack",
      "title": "Coke drum inspection: tracking bulges and mapping the cracks they cause",
      "description": "How to run a coke drum inspection program: laser bulge surveys on one datum, crack mapping at girth and skirt welds, survey timing and what to record."
    },
    {
      "href": "/processes/high-temperature-hydrogen-attack-htha-inspection-strategy",
      "title": "HTHA inspection strategy: screen the conditions first, then scan the welds",
      "description": "An HTHA inspection strategy for refinery engineers: check real hydrogen conditions, rank non-PWHT welds, choose TOFD or phased array and know what UT misses."
    },
    {
      "href": "/processes/hydroprocessing-reactor-internals-inspection-2026",
      "title": "Hydroprocessing reactor internals inspection: a walkthrough for the catalyst change-out",
      "description": "A step-by-step hydroprocessing reactor internals inspection: safe entry, trays, quench zones, support beams, overlay cracks and disbonding, with record tables."
    },
    {
      "href": "/processes/sulfidation-corrosion-crude-units-monitoring-program",
      "title": "Sulfidation corrosion in crude units: a monitoring program for hot piping",
      "description": "Build a sulfidation corrosion program for crude unit piping: map hot circuits, find low-silicon carbon steel, measure every component and set the next check."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Petrochemical NDT Planning" },
  description: "Each process unit has its own damage. These guides start with temperature, chemistry and material, then set out where to look in coke drums, reactors, amine.",
  alternates: { canonical: "https://petrochemical-ndt-hub.vercel.app/processes" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
