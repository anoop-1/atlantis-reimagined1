// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/solutions",
  "h1": "Inspection data and software guides",
  "intro": "Decide how long to keep files, who may change them, how photographs stay linked to findings and how results reach the maintenance system. The guides help buyers ask precise questions of any vendor.",
  "items": [
    {
      "href": "/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo",
      "title": "Connecting NDT results to SAP Plant Maintenance or IBM Maximo",
      "description": "What to send from NDT reporting to SAP Plant Maintenance or IBM Maximo, how to map assets and readings, handle failures and test an interface."
    },
    {
      "href": "/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset",
      "title": "How long to keep NDT files: seven years or the life of the asset",
      "description": "Seven years is not a universal NDT rule. See which rules set retention periods, how to build a schedule by record type, and how to keep files readable."
    },
    {
      "href": "/solutions/inspection-photo-management-best-practices",
      "title": "Managing inspection photographs on large projects",
      "description": "How to capture, name, link and protect inspection photographs on large projects, with a shot list, a file naming pattern, checks and hash-based proof."
    },
    {
      "href": "/solutions/mobile-data-capture-offline-inspection-apps",
      "title": "Offline mobile data capture for field inspection",
      "description": "How to judge offline mobile inspection apps: what must work without signal, sync conflicts, device security, hazardous areas and a field test plan."
    },
    {
      "href": "/solutions/role-based-access-control-for-inspection-data",
      "title": "Setting up role-based access for NDT and inspection data",
      "description": "Set up roles for inspection data: who may capture, review, approve, edit and delete, how to separate duties, handle client access and audit it."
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
