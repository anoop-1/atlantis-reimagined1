// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/case-studies",
  "h1": "Pipeline integrity guides",
  "intro": "Tool selection, data validation, direct assessment, coating faults and repair choice for pipeline integrity staff. Worked examples are illustrative and are labelled that way.",
  "items": [
    {
      "href": "/case-studies/direct-assessment-eca-dca-ica-which-when",
      "title": "Direct Assessment for Buried Pipelines: ECA, DCA, and ICA Compared",
      "description": "Direct Assessment for Buried Pipelines explained for pipeline integrity engineers — covering direct assessment, common pitfalls, and the data your audit pa..."
    },
    {
      "href": "/case-studies/ili-data-validation-workflow-anomaly-truth-table",
      "title": "ILI Data Validation Workflow: Building an Anomaly Truth Table",
      "description": "ILI Data Validation Workflow explained for pipeline integrity engineers — covering ILI validation, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat",
      "title": "In-Line Inspection Tool Selection: MFL vs UT vs EMAT",
      "description": "Working notes for pipeline integrity engineers on in-line inspection: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/case-studies/pipeline-coating-disbondment-detection-tools",
      "title": "Pipeline Coating Disbondment: Detection Tools and Field Workflow",
      "description": "Practical guide for pipeline integrity engineers: how to apply coating disbondment in real inspection work, what auditors expect, and where most programs f..."
    },
    {
      "href": "/case-studies/pipeline-rehabilitation-options-composite-vs-steel-sleeve",
      "title": "Pipeline Rehabilitation Options: Composite Sleeves vs Steel Sleeves",
      "description": "A field-oriented walkthrough of pipeline repair for pipeline integrity engineers, with decision matrices, code references, and the documentation auditors a..."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Pipeline Integrity Resources" },
  description: "Tool selection, data validation, direct assessment, coating faults and repair choice for pipeline integrity staff. Worked examples are illustrative and are.",
  alternates: { canonical: "https://pipeline-integrity-guide.vercel.app/case-studies" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
