// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/practice",
  "h1": "Concrete and structural testing guides",
  "intro": "Find reinforcement, map a deteriorating deck, look for voids around post-tensioning, judge a structure after fire or check a bolted connection. Each guide says what the method measures directly and what still needs a core or an engineer.",
  "items": [
    {
      "href": "/practice/bridge-deck-deterioration-mapping-methods",
      "title": "Bridge Deck Deterioration Mapping: Methods That Actually Work",
      "description": "A field-oriented walkthrough of bridge deck NDT for structural inspectors, with decision matrices, code references, and the documentation auditors actually..."
    },
    {
      "href": "/practice/gpr-vs-rebar-locator-when-which",
      "title": "GPR vs Rebar Locator: When Each One Earns the Hourly Rate",
      "description": "Working notes for structural inspectors on GPR rebar: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/practice/high-strength-bolt-inspection-on-structural-connections",
      "title": "High-Strength Bolt Inspection on Structural Connections",
      "description": "High-Strength Bolt Inspection on Structural Connections explained for structural inspectors — covering high strength bolt, common pitfalls, and the data yo..."
    },
    {
      "href": "/practice/post-fire-concrete-inspection-strategy",
      "title": "Post-Fire Concrete Inspection Strategy: From Visual Through to Coring",
      "description": "Working notes for structural inspectors on fire damage concrete: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/practice/post-tensioned-cable-inspection-impact-echo-and-ut",
      "title": "Post-Tensioned Cable Inspection: Impact-Echo and UT Strategies",
      "description": "Practical guide for structural inspectors: how to apply post tensioned cable in real inspection work, what auditors expect, and where most programs fall sh..."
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
