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
      "title": "Corrosion Rate vs Thickness Trends: What the Data Can and Cannot Tell You",
      "description": "How to tell real metal loss from scatter in UT thickness data, with worked short-term, long-term and best-fit corrosion rates and a review routine."
    },
    {
      "href": "/management/cui-inspection-strategy-when-to-strip-insulation",
      "title": "CUI Inspection Strategy: When to Strip the Insulation and When to Leave It On",
      "description": "A strip, window or screen decision guide for corrosion under insulation: what each method misses, worked sampling sums, and what to record at the end."
    },
    {
      "href": "/management/erosion-corrosion-vs-flow-accelerated-corrosion",
      "title": "Erosion-Corrosion vs Flow-Accelerated Corrosion: Telling Them Apart on a Thinned Pipe",
      "description": "How to tell erosion-corrosion from flow-accelerated corrosion by water chemistry, surface pattern and location, and how to grid and trend the wall."
    },
    {
      "href": "/management/microbiologically-influenced-corrosion-mic-detection",
      "title": "Microbiologically Influenced Corrosion: Finding the Pits and Proving the Cause",
      "description": "How to detect microbiologically influenced corrosion: where pits form, why spot UT misses them, how to sample before air spoils it, and how to weigh evidence."
    },
    {
      "href": "/management/msl-stress-corrosion-cracking-austenitic-stainless",
      "title": "Stress Corrosion Cracking of Austenitic Stainless Steel: Chloride or Polythionic Acid?",
      "description": "Chloride versus polythionic acid stress corrosion cracking in austenitic stainless steel: when each occurs, where to look, which NDT finds it and what to do."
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
