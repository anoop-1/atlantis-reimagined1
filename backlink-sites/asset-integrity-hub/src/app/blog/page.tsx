// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/blog",
  "h1": "Asset integrity articles",
  "intro": "Practical articles for integrity engineers: reviewing damage mechanisms, setting operating windows, choosing measures that show real progress and checking inspection data before anyone relies on it.",
  "items": [
    {
      "href": "/blog/measuring-asset-integrity-kpis-that-actually-matter",
      "title": "Asset integrity KPIs: what to count, how to count it and what to drop",
      "description": "Ten asset integrity indicators with formulas, honest counting rules, worked examples for overdue and deferred work, and the measures to drop."
    },
    {
      "href": "/blog/damage-mechanism-review-dmr-step-by-step",
      "title": "Damage mechanism review: how to run one on a refining unit",
      "description": "How to run a damage mechanism review on a refining unit: data to gather, corrosion circuits, the workshop, a worked hydrotreater table and the report."
    },
    {
      "href": "/blog/inspection-data-quality-when-it-quietly-fails-rbi",
      "title": "Inspection data quality: how bad readings quietly mislead an RBI model",
      "description": "Six data errors that make risk-based inspection results look safe, with worked corrosion-rate examples, screening tests and a rule for grading confidence."
    },
    {
      "href": "/blog/integrity-operating-windows-ow-best-practices-refineries",
      "title": "Integrity operating windows: choosing, setting and acting on the limits",
      "description": "How to choose integrity operating windows for a refining unit, set critical, standard and informational levels, work out response times and act on exceedances."
    },
    {
      "href": "/blog/turnaround-readiness-review-30-day-window",
      "title": "Turnaround readiness for inspection: what to settle in the final 30 days",
      "description": "A 30-day turnaround readiness check for inspection leads: gates by day, crew-hour math, access and cleaning, discovery repairs and a clear go or no-go list."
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
      "href": "/blog/level-iii-authority-as-a-contracted-function",
      "title": "Level III Authority as a Contracted Function: When It Makes Sense",
      "description": "Three situations put companies in the market for outside Level III authority — and the decision is different from hiring, because what is being bought is signature authority with a deadline attached."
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
