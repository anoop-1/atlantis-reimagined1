// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/solutions",
  "h1": "Inspection data and software guides",
  "intro": "Decide how long to keep files, who may change them, how photographs stay linked to findings and how results reach the maintenance system. The guides help buyers ask precise questions of any vendor.",
  "items": [
    {
      "href": "/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset",
      "title": "Data Retention Policy for NDT Files: 7 Years or Life of Asset?",
      "description": "Working notes for NDT software buyers on NDT data retention: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/solutions/inspection-photo-management-best-practices",
      "title": "Inspection Photo Management Best Practices for Large Projects",
      "description": "Working notes for NDT software buyers on inspection photo: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo",
      "title": "Integrating NDT Data With CMMS: SAP PM and Maximo Side-by-Side",
      "description": "Integrating NDT Data With CMMS explained for NDT software buyers — covering NDT CMMS integration, common pitfalls, and the data your audit packet needs."
    },
    {
      "href": "/solutions/mobile-data-capture-offline-inspection-apps",
      "title": "Mobile Data Capture: Offline-Capable Inspection Apps in 2026",
      "description": "Working notes for NDT software buyers on mobile NDT app: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/solutions/role-based-access-control-for-inspection-data",
      "title": "Role-Based Access Control for Inspection Data: A Practical Setup",
      "description": "Practical guide for NDT software buyers: how to apply NDT RBAC in real inspection work, what auditors expect, and where most programs fall short."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "NDT Software Solutions" },
  description: "Decide how long to keep files, who may change them, how photographs stay linked to findings and how results reach the maintenance system. The guides help.",
  alternates: { canonical: "https://ndt-software-solutions.vercel.app/solutions" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
