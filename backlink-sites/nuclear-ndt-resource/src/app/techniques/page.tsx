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
      "title": "ASME Section XI ISI program essentials: from code of record to a closed Class 1 outage scope",
      "description": "How an ISI coordinator builds a Section XI outage scope: code of record, weld selection, coverage arithmetic, scope expansion and the record each exam needs."
    },
    {
      "href": "/techniques/asme-section-xi-iwe-iwl-containment-inspection",
      "title": "ASME Section XI IWE and IWL containment inspection: a walkdown guide for the responsible engineer",
      "description": "How to plan and record an ASME Section XI IWE and IWL containment inspection: liner corrosion, moisture barriers, wall loss sums, tendons and concrete signs."
    },
    {
      "href": "/techniques/phased-array-qualification-for-nuclear-applications",
      "title": "Phased array qualification for nuclear welds: performance demonstration, practice blocks and sizing error",
      "description": "What Section XI Appendix VIII qualification asks of a phased array procedure, how it differs from a practice block, and how to work out RMS sizing error."
    },
    {
      "href": "/techniques/reactor-vessel-head-penetration-inspection-pdi-qualification",
      "title": "Reactor vessel head penetration inspection: exams, coverage and what qualification really means",
      "description": "How reactor vessel head penetration nozzles are inspected: where they crack, visual and ultrasonic exams, Code Case N-729, qualification and coverage records."
    },
    {
      "href": "/techniques/steam-generator-tube-inspection-eddy-current-strategies",
      "title": "Steam generator tube inspection: building an eddy current strategy for a PWR outage",
      "description": "How to choose bobbin, rotating and array eddy current probes for PWR steam generator tubes, with interval sums, wear projection and plugging decisions."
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
