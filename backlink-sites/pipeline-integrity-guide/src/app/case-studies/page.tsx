// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/case-studies",
  "h1": "Pipeline integrity guides",
  "intro": "Tool selection, data validation, direct assessment, coating faults and repair choice for pipeline integrity staff. Worked examples are illustrative and are labelled that way.",
  "items": [
    {
      "href": "/case-studies/pipeline-rehabilitation-options-composite-vs-steel-sleeve",
      "title": "Composite wrap, steel sleeve or cut-out: choosing a pipeline repair",
      "description": "Compare composite wraps, Type A and Type B steel sleeves and pipe replacement by defect type, with load-sharing and carbon equivalent examples and hold points."
    },
    {
      "href": "/case-studies/direct-assessment-eca-dca-ica-which-when",
      "title": "Direct assessment for pipelines: ECDA, ICDA and SCCDA, and when each applies",
      "description": "Choose external corrosion, internal corrosion or stress corrosion cracking direct assessment, see where each breaks down, and learn how to pick the digs."
    },
    {
      "href": "/case-studies/pipeline-coating-disbondment-detection-tools",
      "title": "How to detect disbonded pipeline coating, and why surveys can miss it",
      "description": "Learn why DCVG and close-interval surveys can miss disbonded pipeline coating, what EMAT adds, and how to record a dig so that shielding is proved, not guessed."
    },
    {
      "href": "/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat",
      "title": "MFL, UT or EMAT: choosing an in-line inspection tool by threat",
      "description": "Match magnetic flux leakage, ultrasonic and EMAT in-line inspection tools to the threat, the fluid and the line, with a worked speed check."
    },
    {
      "href": "/case-studies/ili-data-validation-workflow-anomaly-truth-table",
      "title": "Validating in-line inspection data with a truth table and dig results",
      "description": "Validate an in-line inspection run with a truth table, a depth comparison against field measurements and a clear rule for accepting, regrading or rejecting it."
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
