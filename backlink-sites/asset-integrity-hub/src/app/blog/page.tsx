// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/blog",
  "h1": "Asset integrity articles",
  "intro": "Practical articles for integrity engineers: reviewing damage mechanisms, setting operating windows, choosing measures that show real progress and checking inspection data before anyone relies on it.",
  "items": [
    {
      "href": "/blog/damage-mechanism-review-dmr-step-by-step",
      "title": "Damage Mechanism Review (DMR): Step-by-Step for Refining Units",
      "description": "Practical guide for reliability engineers: how to apply damage mechanism review in real inspection work, what auditors expect, and where most programs fall..."
    },
    {
      "href": "/blog/digital-twin-roi-calculator",
      "title": "Digital Twin ROI Calculator: How to Calculate Investment Return",
      "description": "Step-by-step guide to calculating the financial return on digital twin investments. Real-world examples and ROI calculator for asset-intensive industries."
    },
    {
      "href": "/blog/erp-vs-spreadsheets-ndt",
      "title": "ERP vs Spreadsheets for NDT Companies: Hidden Costs and Real ROI",
      "description": "Analysis of the real costs of spreadsheet-based operations for inspection companies. Why specialized ERP delivers better ROI than spreadsheets."
    },
    {
      "href": "/blog/inspection-data-quality-when-it-quietly-fails-rbi",
      "title": "Inspection Data Quality: When It Quietly Fails Your RBI Model",
      "description": "A field-oriented walkthrough of inspection data quality for reliability engineers, with decision matrices, code references, and the documentation auditors ..."
    },
    {
      "href": "/blog/integrity-operating-windows-ow-best-practices-refineries",
      "title": "Integrity Operating Windows (IOWs): Best Practices for Refineries",
      "description": "Practical guide for reliability engineers: how to apply integrity operating window in real inspection work, what auditors expect, and where most programs f..."
    },
    {
      "href": "/blog/level-iii-authority-as-a-contracted-function",
      "title": "Level III Authority as a Contracted Function: When It Makes Sense",
      "description": "Three situations put companies in the market for outside Level III authority — and the decision is different from hiring, because what is being bought is signature authority with a deadline attached."
    },
    {
      "href": "/blog/measuring-asset-integrity-kpis-that-actually-matter",
      "title": "Measuring Asset Integrity: KPIs That Actually Matter",
      "description": "Working notes for reliability engineers on integrity KPI: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/blog/ndt-erp-for-asset-integrity-programs-2026",
      "title": "NDT ERP Software for Asset Integrity Programs (2026)",
      "description": "What asset integrity teams need from ERP software in 2026: certification tracking, calibration management, corrosion tracking, and ISO 9001 document control."
    },
    {
      "href": "/blog/asset-integrity-digital-twin-rbi-in-3d-model",
      "title": "Running RBI in a 3D Digital Twin: A Practical API 580 Guide",
      "description": "How asset integrity teams run API 580/581 RBI and API 579 FFS inside a 3D digital twin, from CML mapping to turnaround scoping."
    },
    {
      "href": "/blog/turnaround-readiness-review-30-day-window",
      "title": "Turnaround Readiness Review: What Matters in the Final 30-Day Window",
      "description": "Working notes for reliability engineers on turnaround readiness: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/blog/what-owners-should-demand-from-inspection-contractor-data",
      "title": "What Asset Owners Should Demand From Their Inspection Contractor’s Data",
      "description": "A PDF report is a photograph of data that lives somewhere else. What owners should require of contractor examination records — structure, attribution, exportability — and why the contractor’s own systems determine whether you can have it."
    },
    {
      "href": "/blog/why-rbi-programmes-drift-and-how-to-tell-early",
      "title": "Why RBI Programmes Drift, and How to Tell Early",
      "description": "Risk-based inspection programmes rarely fail loudly. They drift — default corrosion rates replace measured ones, CML identity blurs, and the ranking stops reflecting condition. Six early indicators, and what each one costs."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Asset Integrity Hub" },
  description: "Practical articles for integrity engineers: reviewing damage mechanisms, setting operating windows, choosing measures that show real progress and checking.",
  alternates: { canonical: "https://asset-integrity-hub.vercel.app/blog" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
