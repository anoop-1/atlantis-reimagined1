// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-software-solutions",
  "path": "/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo",
  "title": "Integrating NDT Data With SAP PM or IBM Maximo",
  "description": "What to send from NDT reporting to SAP Plant Maintenance or IBM Maximo, how to map assets and readings, handle failures and test an interface.",
  "h1": "Connecting NDT results to SAP Plant Maintenance or IBM Maximo",
  "summary": "Keep detailed inspection data in the system built for it and send the maintenance system only what it needs to act: the asset key, the result, the key values, the due date, any follow-up request and a link back. Agree a single owner for each field, map identifiers first, and design for failed and repeated messages.",
  "offer": "erp",
  "handoff": "Seek outside help when asset tags differ between the maintenance system and inspection files, or when no one can say which system owns a due date. Send sample exports from both sides, the tag convention and one worked inspection from request to close.",
  "sections": [
    {
      "heading": "Decide what crosses the interface",
      "html": "\u003cp>A computerised maintenance management system (CMMS) or enterprise asset system is good at planning work, scheduling people, recording notifications and work orders, and holding the equipment hierarchy. It is usually a poor home for hundreds of thickness readings per circuit, ultrasonic array files or weld maps. Pushing everything across produces a slow interface and a second, partial copy of the inspection record.\u003c/p>\u003cp>Start with the decisions the maintenance planner must make. Is there an inspection coming due? Did the last one find something that needs work? Where is the report? Which items are blocked from service? Send those facts. Leave measurement detail, images and analysis in the inspection system and give the planner a stable link to it.\u003c/p>\u003ctable>\u003ccaption>Suggested ownership of common data items\u003c/caption>\u003cthead>\u003ctr>\u003cth>Data item\u003c/th>\u003cth>System of record\u003c/th>\u003cth>Direction of flow\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Equipment and functional location hierarchy\u003c/td>\u003ctd>Maintenance system\u003c/td>\u003ctd>Maintenance to inspection\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Condition monitoring locations and readings\u003c/td>\u003ctd>Inspection system\u003c/td>\u003ctd>Summary only to maintenance\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inspection plan and next due date\u003c/td>\u003ctd>One system, chosen in writing\u003c/td>\u003ctd>The other receives a read-only copy\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Defect requiring work\u003c/td>\u003ctd>Created in inspection, then tracked as a maintenance request\u003c/td>\u003ctd>Inspection to maintenance, status returns\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Work order status and completion\u003c/td>\u003ctd>Maintenance system\u003c/td>\u003ctd>Maintenance to inspection\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Signed report and raw data\u003c/td>\u003ctd>Inspection system\u003c/td>\u003ctd>Link or reference only\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "How the two products model the work",
      "html": "\u003cp>In SAP Plant Maintenance and the asset management functions of S/4HANA, work hangs from technical objects such as equipment and functional locations. SAP training material describes measuring points on those objects, with a separate measurement document for each reading, and shows that a reading or finding can be set up to raise a malfunction notification. Orders then plan and record the work.\u003c/p>\u003cp>IBM Maximo exposes its data through object structures that can be called over a REST interface (a web-based programming interface). IBM support material shows a service request being created through the MXSR object structure and a work order then generated from that request by a web service method. Version, licensing and site configuration change what is available, so confirm the object names and methods on your own instance.\u003c/p>\u003cp>Neither description means your site is set up that way. Custom fields, approval steps and naming rules vary widely. Ask the system administrator to walk through one real notification before anyone writes a specification.\u003c/p>"
    },
    {
      "heading": "Map identifiers before writing any code",
      "html": "\u003cp>Most integration failures are identity failures. The inspection file says E101A, the maintenance system says 10-E-101-A, the drawing says E-101 A, and the shell and channel side each have their own circuit. Build a cross-reference table that holds every inspection key, the matching maintenance key, who approved the match and when.\u003c/p>\u003ctable>\u003ccaption>Example cross-reference rows (invented tags)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Inspection key\u003c/th>\u003cth>Maintenance object\u003c/th>\u003cth>Status\u003c/th>\u003cth>Note\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>E101A-SHELL\u003c/td>\u003ctd>10-E-101-A equipment\u003c/td>\u003ctd>Matched\u003c/td>\u003ctd>Circuit level held only in inspection\u003c/td>\u003c/tr>\u003ctr>\u003ctd>P-2207-C03\u003c/td>\u003ctd>Functional location 22-LINE-2207\u003c/td>\u003ctd>Matched\u003c/td>\u003ctd>Several circuits share one location\u003c/td>\u003c/tr>\u003ctr>\u003ctd>V330\u003c/td>\u003ctd>Two records: 33-V-330 and 33-V-330-OLD\u003c/td>\u003ctd>Conflict\u003c/td>\u003ctd>Retire the old record first\u003c/td>\u003c/tr>\u003ctr>\u003ctd>HDR-7\u003c/td>\u003ctd>None\u003c/td>\u003ctd>Missing\u003c/td>\u003ctd>Maintenance team to create or confirm not required\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Count the conflicts and missing rows, and clear them for one unit before connecting anything. A match rate is meaningful only when someone has checked a sample by eye.\u003c/p>"
    },
    {
      "heading": "Message design: requests, results and status",
      "html": "\u003cp>Keep the number of message types small. Each should carry its own unique identifier so that a retry cannot create a second work request.\u003c/p>\u003ctable>\u003ccaption>A small message set\u003c/caption>\u003cthead>\u003ctr>\u003cth>Message\u003c/th>\u003cth>Trigger\u003c/th>\u003cth>Minimum content\u003c/th>\u003cth>Reply expected\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Asset update\u003c/td>\u003ctd>Asset added, renamed or retired\u003c/td>\u003ctd>Maintenance key, description, parent, status\u003c/td>\u003ctd>Accepted or rejected with reason\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Inspection result\u003c/td>\u003ctd>Report approved\u003c/td>\u003ctd>Asset key, method, date, outcome category, next due date, report link, revision\u003c/td>\u003ctd>Acknowledgement with stored reference\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Follow-up request\u003c/td>\u003ctd>Finding needs work\u003c/td>\u003ctd>Finding ID, asset key, priority proposed by the examiner, short description\u003c/td>\u003ctd>Request or notification number\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Work status\u003c/td>\u003ctd>Order released, completed or cancelled\u003c/td>\u003ctd>Request number, status, date\u003c/td>\u003ctd>None\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Correction\u003c/td>\u003ctd>Approved report revised\u003c/td>\u003ctd>Original reference, new revision, changed values\u003c/td>\u003ctd>Acknowledgement\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Send results only after approval. A draft that reaches the planner can trigger work on a reading that is later corrected. The roles that control approval are discussed in \u003ca href=\"/solutions/role-based-access-control-for-inspection-data\">access control for inspection data\u003c/a>.\u003c/p>\u003cp>Units and precision deserve their own rule. State the unit in the field name or a companion field, round once, and never let one side assume millimetres while the other sends inches. Dates need a stated time zone, especially where a site and its head office sit in different countries.\u003c/p>"
    },
    {
      "heading": "Worked example: one failed and repeated message",
      "html": "\u003cp>Example with invented data. An examiner approves report UT-0912 on 3 May with a pitted area needing a repair decision. The interface sends follow-up request F-0912-1. The maintenance system creates notification 40000871, but the network drops before the reply arrives. The interface waits and sends the same message again.\u003c/p>\u003cp>A naive design now holds two notifications, and two planners may order scaffolding. A safe design has the receiving side store F-0912-1 with the notification number and return the existing number when it sees that identifier again. The sender records the reference, marks the message complete and stops retrying.\u003c/p>\u003cp>Now add a rejection. The second request names an asset key that was retired last week. The reply is a rejection with a reason, and the message goes to a visible exception queue with an owner and a target response time. A queue nobody reads is the same as a lost message. Report the age of the oldest open exception at the weekly planning meeting.\u003c/p>"
    },
    {
      "heading": "Choose an integration method you can maintain",
      "html": "\u003cp>The common options are a direct call between the two programming interfaces, a middleware layer the organisation already runs, and a scheduled file exchange. None is right by default.\u003c/p>\u003ctable>\u003ccaption>Trade-offs by method\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Suits\u003c/th>\u003cth>Weak points\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Direct interface calls\u003c/td>\u003ctd>One inspection system and one maintenance instance, skilled support\u003c/td>\u003ctd>Every upgrade on either side needs retesting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Middleware or integration platform\u003c/td>\u003ctd>Several sites or applications\u003c/td>\u003ctd>Another component to own and monitor\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scheduled file transfer\u003c/td>\u003ctd>Low volume, restricted networks, early pilots\u003c/td>\u003ctd>Delay, manual recovery, weak feedback on rejects\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Use a service account with the least access that will do the job, rotate its credentials and log each call. Never connect with a named person's login. Keep inspection attachments out of the payload unless the maintenance system is the agreed archive, and check \u003ca href=\"/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset\">retention duties\u003c/a> before deciding that.\u003c/p>"
    },
    {
      "heading": "Worked mapping of one finding",
      "html": "\u003cp>A field by field mapping exposes gaps that a diagram hides. The example below uses an invented finding on a vessel nozzle. The target column describes the kind of field, because the technical names depend on your configuration.\u003c/p>\u003ctable>\u003ccaption>Example mapping for finding F02 on nozzle N3 of vessel V-330 (invented)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Inspection field\u003c/th>\u003cth>Example value\u003c/th>\u003cth>Maintenance target\u003c/th>\u003cth>Rule\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Asset key\u003c/td>\u003ctd>V330\u003c/td>\u003ctd>Technical object or asset number\u003c/td>\u003ctd>Looked up in the cross-reference table; reject if missing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Location\u003c/td>\u003ctd>Nozzle N3, neck\u003c/td>\u003ctd>Long text or component field\u003c/td>\u003ctd>Keep the inspection wording\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Finding ID\u003c/td>\u003ctd>F-0912-2\u003c/td>\u003ctd>External reference\u003c/td>\u003ctd>Used to detect repeats\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Measured value\u003c/td>\u003ctd>6.8 mm remaining\u003c/td>\u003ctd>Long text\u003c/td>\u003ctd>Include unit and method; do not use as a calculation input\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Proposed priority\u003c/td>\u003ctd>High\u003c/td>\u003ctd>Priority code\u003c/td>\u003ctd>Translate through an agreed table; planner may change it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Report link\u003c/td>\u003ctd>Revision B\u003c/td>\u003ctd>Document link\u003c/td>\u003ctd>Must open with the planner's own access rights\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Required-by date\u003c/td>\u003ctd>12 June 2026\u003c/td>\u003ctd>Requested finish date\u003c/td>\u003ctd>Set by the responsible engineer, not generated by the interface\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Two choices in that table cause argument and are worth settling early. The first is priority. Inspection categories rarely match maintenance priority codes one for one, so write the translation down and say who may override it. The second is closure. A completed work order shows that work was done, not that the finding is resolved. Require a re-examination or a recorded engineering acceptance before the finding closes on the inspection side.\u003c/p>"
    },
    {
      "heading": "Running the interface after go-live",
      "html": "\u003cp>Give the connection an owner on each side: one person who understands the maintenance configuration and one who understands the inspection data. Agree how an upgrade is announced, how long before it the other party is told and who can pause the interface.\u003c/p>\u003ctable>\u003ccaption>Routine checks\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Frequency (example)\u003c/th>\u003cth>What it catches\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Exception queue count and age\u003c/td>\u003ctd>Daily\u003c/td>\u003ctd>Rejected or stuck messages\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Count of approved reports against received results\u003c/td>\u003ctd>Weekly\u003c/td>\u003ctd>Silent losses\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Due dates compared for a sample of assets\u003c/td>\u003ctd>Monthly\u003c/td>\u003ctd>Drift between the two copies\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cross-reference additions and retirements\u003c/td>\u003ctd>Monthly\u003c/td>\u003ctd>New equipment without a match\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Service account permissions and credential age\u003c/td>\u003ctd>Quarterly\u003c/td>\u003ctd>Excess rights and expired secrets\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Log every message with its identifier, time, direction, outcome and error text. Keep the logs long enough to reconstruct how a disputed work order arose. When a correction is needed, send a new revision through the same route. Typing it directly into the other system leaves the two records disagreeing and no trace of why.\u003c/p>\u003cp>Plan for the day the interface is unavailable for longer than an hour. Write a manual procedure for raising an urgent request by hand, including how the finding identifier is entered so that the queued message does not create a duplicate when service returns. Rehearse it once with a planner and an examiner so that both know the steps.\u003c/p>"
    },
    {
      "heading": "Acceptance tests to run before go-live",
      "html": "\u003col>\u003cli>Create, update and retire an asset, then confirm the inspection side follows.\u003c/li>\u003cli>Approve a clean result and check that the due date lands in the right field with the right format.\u003c/li>\u003cli>Send the same follow-up twice and confirm that one request exists.\u003c/li>\u003cli>Send a request for an unknown asset and watch it reach the exception queue.\u003c/li>\u003cli>Revise an approved report and confirm the maintenance record shows the new revision.\u003c/li>\u003cli>Take the maintenance system offline for an hour and confirm nothing is lost.\u003c/li>\u003cli>Cancel a work order and confirm the finding stays open on the inspection side.\u003c/li>\u003cli>Use accented characters, long descriptions and a backdated inspection.\u003c/li>\u003c/ol>\u003cp>Repeat the set after every upgrade of either system. Keep the test data and expected results so the check takes hours rather than a fresh design exercise. Field crews who capture results away from the network add queueing to this path; see \u003ca href=\"/solutions/mobile-data-capture-offline-inspection-apps\">offline capture\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Start with a small pilot",
      "html": "\u003cp>Pick one unit with clean tagging and a cooperative planner. Send only approved results and follow-up requests at first, and leave status return for a second stage if it adds complexity. Run the old manual route beside the interface for a few weeks and compare what arrived. Note each case where a person had to correct something, and decide whether the cause was data, mapping, code or working practice before extending to the next unit.\u003c/p>"
    },
    {
      "heading": "What integration will not fix",
      "html": "\u003cp>An interface moves data and does not improve it. Weak location numbering, unapproved reports and duplicate equipment records cross the connection faster and look more official on the other side. It also does not set inspection intervals. Any corrosion rate or remaining life shown by either system depends on the inputs users entered, and the responsible engineer and authorised inspector still decide what to do with it.\u003c/p>\u003cp>Before choosing tools, write down the three outcomes the planners want, measure how long each takes today, and check after three months whether they improved. Wider selection questions are listed in the \u003ca href=\"/buyer-guide\">software buyer guide\u003c/a>.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Should thickness readings be written into maintenance measuring points?",
      "a": "Only if planners act on them there. Many sites send a minimum reading or a status per circuit and keep the full grid in the inspection system, which avoids two diverging copies."
    },
    {
      "q": "Can SAP or Maximo hold the inspection report itself?",
      "a": "Both can hold attachments or document links in typical set-ups. Decide which copy is controlled, and make sure revisions replace or supersede earlier ones visibly."
    },
    {
      "q": "Who should own the next inspection date?",
      "a": "Pick one system in writing. The other displays a copy and must not allow edits, otherwise the two dates drift apart and nobody knows which is correct."
    },
    {
      "q": "How long does an integration project take?",
      "a": "It depends mainly on the state of asset tagging and the number of message types. Estimate after the cross-reference exercise on one unit, not before."
    },
    {
      "q": "Is a vendor connector enough on its own?",
      "a": "A ready connector can save build work, but field mapping, exception handling and testing with your configuration are still needed. Ask to see it handle a rejected message."
    }
  ],
  "related": [
    "/solutions/mobile-data-capture-offline-inspection-apps",
    "/solutions/role-based-access-control-for-inspection-data",
    "/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset",
    "/buyer-guide"
  ],
  "references": [
    {
      "label": "SAP Learning: measuring points and counters",
      "url": "https://learning.sap.com/courses/managing-technical-objects-in-sap-s-4hana-asset-management/working-with-measuring-points-and-counters"
    },
    {
      "label": "IBM Support: service requests and work orders by REST API",
      "url": "https://www.ibm.com/support/pages/how-create-service-request-and-follow-work-order-using-rest-api"
    },
    {
      "label": "IBM Documentation: Maximo REST and JSON API",
      "url": "https://www.ibm.com/docs/SSZQTT_7.6.1/com.ibm.mif.doc/gp_intfrmwk/rest_api/c_new_rest_api.html"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-software-solutions.vercel.app/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-software-solutions.vercel.app/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
