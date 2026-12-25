// Generated from scripts/satellite-upgrade/hubs.json.
import type { Metadata } from 'next';
import GuideHub from '../_guide-hub';

const hub = {
  "path": "/region",
  "h1": "Inspection work in the Gulf region",
  "intro": "Gulf projects combine international codes with owner specifications. These guides cover sour service, tanks, buried and insulated pipelines and welder qualification. The owner's current specification always takes priority.",
  "items": [
    {
      "href": "/region/desert-pipeline-cui-aramco-saes-l",
      "title": "Desert Pipeline CUI: Aramco SAES-L Practical Inspection Guide",
      "description": "Practical guide for GCC inspection contractors: how to apply desert pipeline CUI in real inspection work, what auditors expect, and where most programs fal..."
    },
    {
      "href": "/region/gcc-tank-inspection-saes-d-vs-api-653",
      "title": "GCC Tank Inspection: SAES-D vs API 653 — Where the Standards Diverge",
      "description": "Working notes for GCC inspection contractors on SAES-D: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/region/gcc-welder-qualification-recognition-across-borders",
      "title": "GCC Welder Qualification Recognition Across Borders",
      "description": "Working notes for GCC inspection contractors on GCC welder qualification: how to choose the technique, document the decision, and survive the next audit."
    },
    {
      "href": "/region/saes-l-inspection-of-buried-pipeline-coatings-update",
      "title": "SAES-L Inspection of Buried Pipeline Coatings: 2026 Update",
      "description": "Practical guide for GCC inspection contractors: how to apply SAES-L 2026 in real inspection work, what auditors expect, and where most programs fall short."
    },
    {
      "href": "/region/sour-service-h2s-inspection-program-gcc",
      "title": "Sour Service H2S Inspection Program: A GCC Operator Perspective",
      "description": "Working notes for GCC inspection contractors on sour service: how to choose the technique, document the decision, and survive the next audit."
    }
  ]
};

export const metadata: Metadata = {
  title: { absolute: hub.h1 + ' | ' + "Middle East NDT Resources" },
  description: "Gulf projects combine international codes with owner specifications. These guides cover sour service, tanks, buried and insulated pipelines and welder.",
  alternates: { canonical: "https://middle-east-ndt-resource.vercel.app/region" },
};

export default function Page() {
  return <GuideHub hub={hub} />;
}
