// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/plant",
  "h1": "Power plant inspection guides",
  "intro": "Boiler tubes, heat recovery steam generators, steam lines, turbine blade roots and generators. Each guide ties the inspection to the way the component ages and to the outage time available.",
  "items": [
    {
      "href": "/plant/turbine-blade-root-inspection-eddy-current-and-paut",
      "title": "Blade root inspection with eddy current and phased array: choosing by root type and access",
      "description": "Choose between eddy current and phased array for turbine blade roots and disk steeples: what each one reaches, mock-ups, sizing error and the record."
    },
    {
      "href": "/plant/steam-piping-creep-damage-monitoring-program",
      "title": "Creep monitoring for main steam and hot reheat piping",
      "description": "Set up a creep monitoring program for main steam and hot reheat piping: rank the welds, know what replicas and ultrasonics miss, and set the next check."
    },
    {
      "href": "/plant/generator-stator-and-rotor-ndt-techniques",
      "title": "Generator stator and rotor NDT: choosing the scope for a minor or major outage",
      "description": "Plan generator stator and rotor testing: core flux tests, wedges, retaining rings and rotor teeth, with rotor-in and rotor-out scopes compared."
    },
    {
      "href": "/plant/boiler-tube-inspection-program-for-fossil-plants",
      "title": "How to build a boiler tube inspection program around the way tubes fail",
      "description": "Plan boiler tube inspection zone by zone: which damage to expect, where to take thickness readings, what they miss, and how to use the results."
    },
    {
      "href": "/plant/hrsg-tube-inspection-for-combined-cycle-plants",
      "title": "HRSG tube inspection when most of the tubes are out of reach",
      "description": "How to inspect HRSG tubes you mostly cannot touch: where damage sits, what borescopes and ultrasonics can reach, tube sampling and deposit limits."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Power Generation NDT" },
  description: "Boiler tubes, heat recovery steam generators, steam lines, turbine blade roots and generators. Each guide ties the inspection to the way the component ages.",
  alternates: { canonical: "https://power-generation-ndt.vercel.app/plant" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
