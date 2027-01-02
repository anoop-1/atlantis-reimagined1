// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-software-solutions",
  "path": "/solutions/role-based-access-control-for-inspection-data",
  "title": "Role-Based Access Control for Inspection Data",
  "description": "Set up roles for inspection data: who may capture, review, approve, edit and delete, how to separate duties, handle client access and audit it.",
  "h1": "Setting up role-based access for NDT and inspection data",
  "summary": "Give each person the smallest set of actions their job needs, on only the assets and clients they work for. Separate capture from approval, lock signed reports so that changes create revisions, tie signing rights to current certification, remove access the day a person leaves, and review the whole list on a fixed cycle.",
  "offer": "reporting",
  "handoff": "Outside help is useful when client separation, certification-based signing and an existing company sign-on have to work together, or after an audit finding on shared accounts. Provide the user list, role definitions and an export of recent permission changes.",
  "sections": [
    {
      "heading": "What goes wrong without roles",
      "html": "\u003cp>Inspection systems often start with everyone able to do everything, because the first users are a small trusted team. Then a second client arrives, a subcontractor needs to upload results and a temporary reviewer is added for a shutdown. Months later nobody can say who could have changed a reading, which is the question an auditor or an investigator asks first.\u003c/p>\u003cp>Role-based access control means permissions are attached to roles, and people are given roles, rather than being granted rights one at a time. NIST describes the related attribute-based approach in SP 800-162, where decisions also use facts about the user, the object and the conditions, such as the site or client a record belongs to. Inspection work usually needs both: a role says what a person may do, and attributes say on which records.\u003c/p>"
    },
    {
      "heading": "Define roles from actions, not job titles",
      "html": "\u003cp>List the actions first: create a job, capture data, edit own draft, submit, review, approve, revise after issue, delete, export in bulk, manage users and change templates or limits. Then group them.\u003c/p>\u003ctable>\u003ccaption>Example role and action matrix (adapt to your own process)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Action\u003c/th>\u003cth>Technician\u003c/th>\u003cth>Reviewer\u003c/th>\u003cth>Approver\u003c/th>\u003cth>Planner\u003c/th>\u003cth>Client viewer\u003c/th>\u003cth>Administrator\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Capture and edit own draft\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Return a report with comments\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Approve and issue\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Create and assign jobs\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Yes\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>View issued reports\u003c/td>\u003ctd>Own jobs\u003c/td>\u003ctd>Assigned area\u003c/td>\u003ctd>Assigned area\u003c/td>\u003ctd>Status only\u003c/td>\u003ctd>Own assets\u003c/td>\u003ctd>No content by default\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Change acceptance limits or templates\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Propose\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Apply approved change\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Manage accounts and roles\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Yes\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Note the last column. The person who manages accounts does not need to read or approve reports. Keeping administration apart from technical authority limits what one compromised account can do.\u003c/p>"
    },
    {
      "heading": "Separate duties where the record depends on it",
      "html": "\u003cp>The core separation is that the person who captured a result does not approve it. Whether a second person is required for a given method is set by your written practice, procedure and contract, so configure the system to enforce whatever they say.\u003c/p>\u003cp>Small crews make this awkward. If one qualified person is alone on a remote job, write the exception rule in advance: who may approve remotely, within what time, and what the report shows until then. An exception used through a shared password is not an exception rule.\u003c/p>\u003cp>Also separate changes to limits from use of limits. A technician who can edit the minimum thickness stored against a location can turn a reject into an accept without touching a reading. Limit changes should need a named proposer, a named approver, a reason and a dated history.\u003c/p>"
    },
    {
      "heading": "Scope by client, site and asset",
      "html": "\u003cp>A role without a boundary lets a reviewer for one client open another client's reports. Attach a scope to every assignment, for example client, site, unit or project, with a start and end date.\u003c/p>\u003ctable>\u003ccaption>Example assignments with invented names\u003c/caption>\u003cthead>\u003ctr>\u003cth>User\u003c/th>\u003cth>Role\u003c/th>\u003cth>Scope\u003c/th>\u003cth>Ends\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>T. Adeyemi\u003c/td>\u003ctd>Technician\u003c/td>\u003ctd>Client A, crude unit shutdown\u003c/td>\u003ctd>30 June\u003c/td>\u003c/tr>\u003ctr>\u003ctd>M. Larsen\u003c/td>\u003ctd>Reviewer and approver\u003c/td>\u003ctd>Client A, all sites\u003c/td>\u003ctd>Annual review\u003c/td>\u003c/tr>\u003ctr>\u003ctd>R. Gupta\u003c/td>\u003ctd>Technician\u003c/td>\u003ctd>Client B, tank farm\u003c/td>\u003ctd>Contract end\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Client A engineer\u003c/td>\u003ctd>Client viewer\u003c/td>\u003ctd>Client A issued reports only\u003c/td>\u003ctd>Contract end\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Integration account\u003c/td>\u003ctd>Service: send results, read asset list\u003c/td>\u003ctd>Client A sites\u003c/td>\u003ctd>Annual credential rotation\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Worked check: could T. Adeyemi see Client B tank results? The assignment names Client A only, so the answer must be no, including through search, reports, exports, notification emails and attached photographs. Test those side routes, because screens are often restricted while exports are not.\u003c/p>"
    },
    {
      "heading": "Link signing rights to certification",
      "html": "\u003cp>Approval rights should depend on more than a role name. Under employer-based schemes such as ASNT SNT-TC-1A, the employer certifies personnel under its written practice, with certification specific to method and level. Store method, level, expiry date and vision test date with the user record, and stop a person signing a method for which the record is not current.\u003c/p>\u003cp>Decide whether an expired certificate blocks or only warns. A block is safer for signatures. A warning may be right for capture by a trainee under supervision, provided the supervising certified person is named on the record. Check how the system behaves on the expiry day and for reports drafted before it.\u003c/p>\u003cp>Electronic signatures should belong to one person, require fresh authentication and freeze the content signed. Sites regulated under 21 CFR Part 11 have formal duties here, including access limited to authorised individuals, authority checks and time-stamped audit trails that do not hide earlier values. Other sites can borrow the same three ideas.\u003c/p>"
    },
    {
      "heading": "Accounts through their whole life",
      "html": "\u003col>\u003cli>Request: a manager states the role, scope and end date in writing.\u003c/li>\u003cli>Grant: an administrator applies it and records who asked.\u003c/li>\u003cli>Change: a move between projects removes old scope before adding new.\u003c/li>\u003cli>Leave: access is disabled the same day, but the name stays on past records.\u003c/li>\u003cli>Review: each scope owner confirms the list of users on a fixed cycle, for example quarterly.\u003c/li>\u003c/ol>\u003cp>Use single sign-on with multi-factor authentication where the organisation has it, so that leaving the company also closes the inspection account. Subcontractors and client users often sit outside that directory. Give them individual accounts with an expiry date, and make renewal a deliberate act. No generic logins such as \"inspector1\" shared by a crew, including on \u003ca href=\"/solutions/mobile-data-capture-offline-inspection-apps\">offline field devices\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Worked example: a finding disputed three months later",
      "html": "\u003cp>Example with invented people and values. A report issued in March shows a minimum thickness of 8.4 mm on a piping elbow. In June a client engineer says the site remembers a figure below 7 mm being mentioned during the job. With good access control the question can be answered in minutes.\u003c/p>\u003cp>The history shows that a technician entered 6.8 mm at 10:12, changed it to 8.4 mm at 10:15 with the reason \"re-measured after removing scale\", and submitted at 14:40. The reviewer queried the change, asked for a photograph of the cleaned spot and then approved. No one else edited the record, and no change was made to the limit stored for the location.\u003c/p>\u003cp>Now replay it with a shared crew login and editable issued reports. The same two numbers may exist, but nobody can say who made the change, when, or whether it happened before or after approval. The technician may well have done everything properly and still be unable to show it. Individual accounts protect honest people as much as they deter careless ones.\u003c/p>"
    },
    {
      "heading": "Subcontractors and temporary staff",
      "html": "\u003cp>Shutdowns bring people who need access for a few weeks. Prepare for them before the first day, because a rushed account request usually ends with someone borrowing a colleague's password.\u003c/p>\u003ctable>\u003ccaption>Temporary access checklist\u003c/caption>\u003cthead>\u003ctr>\u003cth>Before arrival\u003c/th>\u003cth>During the job\u003c/th>\u003cth>At demobilisation\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Individual account with an end date\u003c/td>\u003ctd>Scope limited to assigned units\u003c/td>\u003ctd>Disable on the last shift\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Certificates and vision test uploaded and checked\u003c/td>\u003ctd>Expiry warnings visible to the coordinator\u003c/td>\u003ctd>Confirm no unsubmitted records remain\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Data handling terms signed\u003c/td>\u003ctd>Exports restricted\u003c/td>\u003ctd>Collect or wipe issued devices\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Approver named for their reports\u003c/td>\u003ctd>Sample of audit events reviewed\u003c/td>\u003ctd>Keep name and certification on past records\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Decide whether a subcontracting firm may administer its own users. If it may, limit that right to creating accounts inside its own scope, never to assigning approval authority or widening the scope itself. Your quality function should still see the list and approve signing rights.\u003c/p>"
    },
    {
      "heading": "Emergency access and system administrators",
      "html": "\u003cp>Sooner or later an approver is ill on the day a report is needed, or a client record is locked in the wrong state. Plan a controlled way through instead of leaving a master password in a drawer. A break-glass account is a rarely used account with wide rights, whose credentials are stored securely and whose every use raises a notice to a second person. After use, change the credentials and write down what was done and why.\u003c/p>\u003cp>Remember the people behind the screens. Database administrators and hosting staff may be able to alter data without passing through application roles. Ask the supplier, or your own IT team, how such access is requested, logged and reviewed, and whether a change made underneath the application would be detected. Hash values stored separately for issued reports give one independent check. Backups need the same protection, since a copy of the database contains everything the roles were meant to separate.\u003c/p>"
    },
    {
      "heading": "Deletion, revision and the audit trail",
      "html": "\u003cp>Issued reports should not be editable. A correction creates a new revision that states what changed and why, with the earlier one still readable and clearly marked as superseded. Deletion of issued records should be unavailable to ordinary roles, and disposal at the end of the retention period should follow the \u003ca href=\"/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset\">retention schedule\u003c/a> with its own approval.\u003c/p>\u003ctable>\u003ccaption>Events worth logging and who reads them\u003c/caption>\u003cthead>\u003ctr>\u003cth>Event\u003c/th>\u003cth>Reviewed by\u003c/th>\u003cth>Warning sign\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Value changed after submission\u003c/td>\u003ctd>Approver\u003c/td>\u003ctd>Readings moving toward the acceptable side\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Acceptance limit or template changed\u003c/td>\u003ctd>Technical authority\u003c/td>\u003ctd>Change during a live job without a request\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Role or scope granted\u003c/td>\u003ctd>Quality manager\u003c/td>\u003ctd>Self-granted rights\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bulk export or download\u003c/td>\u003ctd>Data owner\u003c/td>\u003ctd>Large export near a person leaving\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Failed sign-ins\u003c/td>\u003ctd>Security team\u003c/td>\u003ctd>Repeated attempts on one account\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A log nobody reads proves little until after the damage. Pick the few events above, assign a reader and a frequency, and record that the check happened.\u003c/p>"
    },
    {
      "heading": "Introducing roles into a system already in use",
      "html": "\u003cp>Tightening access on a live system can stop work if it is done in one step. Export the current users and their rights first. Mark accounts that are shared, unused or belong to people who have left, and disable those before designing anything else.\u003c/p>\u003cp>Then assign each remaining person a proposed role and scope, and ask their manager to confirm it. Switch one project or client to the new set-up, keep a named person available to fix missing rights quickly, and record each exception with an end date. If many exceptions appear for the same action, the role definition is wrong and should be changed instead of patched person by person.\u003c/p>"
    },
    {
      "heading": "Test the set-up before trusting it",
      "html": "\u003cp>Create one test user for each role and try the forbidden actions: approve your own report, open another client's record by pasting its link, export everything, edit an issued report, sign with an expired certificate and sign in after the account is disabled. Record each result and repeat after upgrades and new integrations. A \u003ca href=\"/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo\">maintenance system connection\u003c/a> uses a service account that needs the same scrutiny as a person.\u003c/p>\u003cp>When comparing products, ask for this test to be run in front of you. Confirm whether scope applies to attachments and interfaces, whether permission changes are themselves logged, and whether a full user and role list can be exported for an audit. The \u003ca href=\"/buyer-guide\">buyer guide\u003c/a> lists other points to raise.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How many roles should a small inspection company have?",
      "a": "Usually a handful: technician, reviewer and approver, planner, client viewer and administrator. Add a role only when a real difference in allowed actions cannot be handled by scope."
    },
    {
      "q": "Can the administrator also be an approver?",
      "a": "In a very small firm one person may hold both. Use two separate accounts where the product allows it, and have someone else review that person's permission changes."
    },
    {
      "q": "What access should a client have?",
      "a": "Typically read access to issued reports and agreed status views for their own assets, with no drafts, internal comments, other clients or personnel records unless the contract says so."
    },
    {
      "q": "Should technicians see previous readings?",
      "a": "There are arguments both ways. History helps spot errors and plan coverage, but can bias a reading. Decide in the procedure, and apply it consistently in the system."
    },
    {
      "q": "What proves access control to an auditor?",
      "a": "A written role definition, the current user and scope list, records of periodic review, leaver removals with dates and the audit log for sampled reports."
    }
  ],
  "related": [
    "/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset",
    "/solutions/mobile-data-capture-offline-inspection-apps",
    "/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo",
    "/buyer-guide"
  ],
  "references": [
    {
      "label": "NIST SP 800-162, attribute based access control",
      "url": "https://csrc.nist.gov/pubs/sp/800/162/upd2/final"
    },
    {
      "label": "21 CFR 11.10, controls for closed systems (Cornell LII)",
      "url": "https://www.law.cornell.edu/cfr/text/21/11.10"
    },
    {
      "label": "OWASP Mobile Application Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Mobile_Application_Security_Cheat_Sheet.html"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-software-solutions.vercel.app/solutions/role-based-access-control-for-inspection-data" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-software-solutions.vercel.app/solutions/role-based-access-control-for-inspection-data", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
