// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/practice",
  "h1": "Concrete and structural testing guides",
  "intro": "Find reinforcement, map a deteriorating deck, look for voids around post-tensioning, judge a structure after fire or check a bolted connection. Each guide says what the method measures directly and what still needs a core or an engineer.",
  "items": [
    {
      "href": "/practice/gpr-vs-rebar-locator-when-which",
      "title": "GPR or rebar locator: which one for which concrete scanning job",
      "description": "When a cover meter is enough, when ground penetrating radar is needed, and when to use both before coring, drilling or checking cover on concrete."
    },
    {
      "href": "/practice/post-fire-concrete-inspection-strategy",
      "title": "Inspecting concrete after a fire: from first entry to repair depth",
      "description": "How to inspect concrete after a fire: making it safe, zoning the damage, reading colour, using hammer and velocity tests, and coring for depth."
    },
    {
      "href": "/practice/high-strength-bolt-inspection-on-structural-connections",
      "title": "Inspecting high-strength bolts in structural steel connections",
      "description": "What to check before, during and after tightening high-strength structural bolts, by joint type and tightening method, and what a torque check cannot prove."
    },
    {
      "href": "/practice/post-tensioned-cable-inspection-impact-echo-and-ut",
      "title": "Inspecting post-tensioned tendons with impact-echo and ultrasonics",
      "description": "What impact-echo and ultrasonic testing can show about grout voids and strand in post-tensioned concrete, what they miss, and when to open the duct."
    },
    {
      "href": "/practice/bridge-deck-deterioration-mapping-methods",
      "title": "Mapping bridge deck deterioration: methods, grids and repair areas",
      "description": "How to map delamination, corrosion activity and poor concrete on a bridge deck, set the grid, overlay the maps and turn them into repair areas."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Construction NDT Planning" },
  description: "Find reinforcement, map a deteriorating deck, look for voids around post-tensioning, judge a structure after fire or check a bolted connection. Each guide.",
  alternates: { canonical: "https://construction-ndt-guide.vercel.app/practice" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
