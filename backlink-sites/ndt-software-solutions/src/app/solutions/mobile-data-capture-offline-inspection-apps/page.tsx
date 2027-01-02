// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-software-solutions",
  "path": "/solutions/mobile-data-capture-offline-inspection-apps",
  "title": "Offline Inspection Apps: Mobile Capture That Holds Up",
  "description": "How to judge offline mobile inspection apps: what must work without signal, sync conflicts, device security, hazardous areas and a field test plan.",
  "h1": "Offline mobile data capture for field inspection",
  "summary": "An offline inspection app is only useful if a crew can do a whole job with no signal: open the work, capture readings and photographs, check limits, sign, and later synchronise without losing or duplicating anything. Test that full cycle on site with your own forms before buying.",
  "offer": "reporting",
  "handoff": "Ask for help when a trial shows lost or duplicated records, when classified area device rules are unclear, or when forms must match several client formats. Share the form list, a site connectivity map and the failed test records.",
  "sections": [
    {
      "heading": "Start with the places that have no signal",
      "html": "\u003cp>Inspectors work inside vessels, in pipe trenches, on offshore decks, in basements and behind steel structures. Coverage maps drawn outside say little about these places. Walk one representative job and note where the connection drops, how long the gaps last and whether the crew passes a connection point during the shift.\u003c/p>\u003cp>The answer sets the design target. A crew that reconnects at every tea break needs modest buffering. A crew that is cut off for a week on a remote pipeline needs every reference document, asset list and form on the device, plus enough storage and battery to run without help.\u003c/p>\u003ctable>\u003ccaption>What must be on the device before the crew leaves\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Why\u003c/th>\u003cth>Check before departure\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Work list and asset identifiers\u003c/td>\u003ctd>Records must attach to real items\u003c/td>\u003ctd>Open each job once with the network off\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Approved procedure revision and drawings\u003c/td>\u003ctd>The crew cannot download them later\u003c/td>\u003ctd>Revision number matches the controlled list\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Form templates and acceptance values\u003c/td>\u003ctd>Validation must work locally\u003c/td>\u003ctd>Enter an out-of-limit value and see the warning\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Previous readings\u003c/td>\u003ctd>Lets the inspector question a surprising value\u003c/td>\u003ctd>History visible for a sample location\u003c/td>\u003c/tr>\u003ctr>\u003ctd>User credentials cached under policy\u003c/td>\u003ctd>Sign-in cannot depend on a server\u003c/td>\u003ctd>Lock and reopen the app in airplane mode\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Capture design that prevents rework",
      "html": "\u003cp>Forms should ask for what the report needs and no more. Use pick lists for method, equipment and location, numeric fields with units for readings, and free text only for observations. Link the instrument and probe serial numbers once per session, so that they are not retyped on every line.\u003c/p>\u003cp>Local checks should warn without blocking. An inspector who reads 3.1 mm where 9.5 mm was expected should be prompted to recheck and comment, not forced to change the number. A blocked field teaches people to type a passing value.\u003c/p>\u003cp>Keep the record of what was typed. If a value is corrected before submission, the app should hold the original, the new value, the time and the reason. Acceptance remains the certified examiner's decision; the app only compares numbers against limits somebody entered. Photographs need identifiers at capture, as described in \u003ca href=\"/solutions/inspection-photo-management-best-practices\">photo management\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Synchronisation is where apps differ",
      "html": "\u003cp>When two copies of data meet, something has to decide. Ask the supplier to state the rule for each case rather than saying that sync is automatic.\u003c/p>\u003ctable>\u003ccaption>Conflict cases to demonstrate\u003c/caption>\u003cthead>\u003ctr>\u003cth>Case\u003c/th>\u003cth>Acceptable behaviour\u003c/th>\u003cth>Unacceptable behaviour\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Two inspectors edit the same record offline\u003c/td>\u003ctd>Both versions kept and a person asked to choose\u003c/td>\u003ctd>Last upload silently wins\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Upload stops halfway\u003c/td>\u003ctd>Resumes, and the record is not marked complete until all parts arrive\u003c/td>\u003ctd>Report shows without its photographs\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Same record sent twice\u003c/td>\u003ctd>One record on the server\u003c/td>\u003ctd>Duplicate readings in the trend\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Office changes the job while the device is offline\u003c/td>\u003ctd>Crew is told on reconnection, original captured data kept\u003c/td>\u003ctd>Data attached to a job that no longer exists and lost\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Device clock is wrong\u003c/td>\u003ctd>Server receipt time stored alongside device time\u003c/td>\u003ctd>Only the wrong time is kept\u003c/td>\u003c/tr>\u003ctr>\u003ctd>App update arrives with unsent data\u003c/td>\u003ctd>Queue survives the update\u003c/td>\u003ctd>Local records cleared\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The crew must be able to see what is still unsent, in plain counts. A green tick that means \"saved on this tablet\" and a green tick that means \"received by the server\" should not look the same.\u003c/p>"
    },
    {
      "heading": "Estimate storage and transfer for a long offline spell",
      "html": "\u003cp>Example with invented figures. A two-person crew is offline for five days. Each day they record 80 inspection points with two photographs each at 3 MB, plus 40 MB of instrument files. Photographs come to 80 × 2 × 3 = 480 MB a day, and with instrument files the day totals 520 MB. Five days gives 2,600 MB, or about 2.6 GB.\u003c/p>\u003cp>On return, a connection sustaining 5 megabits per second moves about 0.625 MB per second, so the backlog needs 4,160 seconds, roughly 70 minutes. If the device is handed to another crew after 20 minutes, most of the week is still on it. Plan where and when the upload happens, and make \"queue empty\" part of job closure. Keep a second copy of instrument files on the card or a field laptop until the server confirms receipt.\u003c/p>"
    },
    {
      "heading": "Device security when data leaves the office",
      "html": "\u003cp>A tablet holding client drawings and results can be lost or stolen. The OWASP mobile application guidance calls for sensitive data to be encrypted when stored and when sent, for the platform's own key storage to be used, and for passwords not to be kept on the device. NIST publishes SP 800-124 on managing the security of mobile devices in an organisation.\u003c/p>\u003cul>\u003cli>Require a device passcode and automatic screen lock.\u003c/li>\u003cli>Enrol devices in management software so that a lost one can be locked or wiped.\u003c/li>\u003cli>Give each person an individual account, never one shared crew login.\u003c/li>\u003cli>Limit the cached data to the jobs assigned, and clear it after confirmed upload.\u003c/li>\u003cli>Write down what happens when someone leaves the company while their device is still offline.\u003c/li>\u003c/ul>\u003cp>Wiping has a cost: unsent records go with it. The response plan for a lost device should state how much data could be at risk and how the work would be repeated. Role design is covered in \u003ca href=\"/solutions/role-based-access-control-for-inspection-data\">access control for inspection data\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Hazardous areas, gloves and weather",
      "html": "\u003cp>In areas classified as hazardous because flammable gas or dust may be present, an ordinary phone or tablet is not suitable without the site's permission and controls. Devices built for such areas carry certification under schemes such as ATEX in Europe or IECEx internationally, with a marking that states where they may be used. Match the marking to the zone or division on the site area drawing, and check that any case, battery or accessory is covered by the certificate. The site authority makes the call, not the software supplier.\u003c/p>\u003cp>Then consider handling. Test touch screens with the gloves actually worn, read the display in direct sun, check camera focus in poor light and measure battery life with camera and screen in constant use. Cold shortens battery life and rain affects touch response. Paper should remain an agreed fallback with a named route for entering it later.\u003c/p>"
    },
    {
      "heading": "Instrument connections and imported files",
      "html": "\u003cp>Many inspection values come from instruments, not from typing. A thickness gauge, a phased array unit or a coating meter may pass data by cable, wireless link or removable card. Each route needs testing with the exact models you own, because support differs between instruments and between firmware versions.\u003c/p>\u003ctable>\u003ccaption>Questions for each data route\u003c/caption>\u003cthead>\u003ctr>\u003cth>Route\u003c/th>\u003cth>Question to test\u003c/th>\u003cth>Risk if unanswered\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Wireless pairing\u003c/td>\u003ctd>Does it work with no network, and reconnect after the gauge sleeps?\u003c/td>\u003ctd>Readings silently stop arriving\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cable or card import\u003c/td>\u003ctd>Are location identifiers carried across or matched by order?\u003c/td>\u003ctd>Values land against the wrong points\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Manual keying\u003c/td>\u003ctd>Is a second look prompted for values far from the last reading?\u003c/td>\u003ctd>Transposed digits enter the trend\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Native scan files\u003c/td>\u003ctd>Can the app attach large files and verify they are complete?\u003c/td>\u003ctd>Truncated files discovered months later\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Matching by order deserves special care. If a gauge stores a sequence of forty readings and the inspector skips one location on the grid, every value after the gap can shift by one place. Require either location identifiers set in the instrument or an on-screen confirmation of the mapping before the data is accepted.\u003c/p>"
    },
    {
      "heading": "Write the requirement before watching a demonstration",
      "html": "\u003cp>Suppliers demonstrate what works well. A written requirement turns the session into a check of your own job. State the longest offline period, number of users per crew, reports per day, photographs per report, file types from instruments, devices already owned, languages, client formats and any hazardous area limits. Mark each item as essential or preferred.\u003c/p>\u003cp>Ask for written answers to points that cannot be shown in an hour: where data is hosted, how it can be exported in full, how updates are released, what happens to unsent records during an upgrade and how long support takes to respond during a night shift. Hold the supplier to the answers in the contract. A product that meets every preferred item but fails one essential item has not passed.\u003c/p>\u003cp>Involve the people who will use it. A technician will notice that a required field cannot be filled with one hand on a scaffold, and a reviewer will notice that a report hides the comment explaining an unusual value. Record both kinds of remark during the trial and show which ones were fixed, which need a workaround and which are reasons to reject.\u003c/p>"
    },
    {
      "heading": "Training the crew and handling failure on the day",
      "html": "\u003cp>Train on the crew's own forms with realistic data, not on a supplier sample. Each person should practise starting a job offline, correcting a value, attaching a photograph, checking the unsent count and handing a device over at shift change. Give a one page card with the failure steps.\u003c/p>\u003cul>\u003cli>If the app will not open, do not reinstall it; record on the paper fallback and call the named support person.\u003c/li>\u003cli>If the battery is failing, save, note the last entry and move to the spare device without deleting anything.\u003c/li>\u003cli>If a record appears twice after sync, leave both in place and report it for a controlled merge.\u003c/li>\u003cli>If the device is lost, report it at once with the time of the last successful upload.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "A field trial that gives a clear answer",
      "html": "\u003cp>Run the trial on a live but low-risk job, beside the normal paper process. Decide the pass conditions in advance and write them down.\u003c/p>\u003ctable>\u003ccaption>Example trial scorecard (illustrative thresholds, set your own)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Measure\u003c/th>\u003cth>How to get it\u003c/th>\u003cth>Example pass condition\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Records lost or duplicated\u003c/td>\u003ctd>Reconcile server against paper line by line\u003c/td>\u003ctd>None\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time from survey finish to draft report\u003c/td>\u003ctd>Timestamps\u003c/td>\u003ctd>Shorter than the paper baseline\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Corrections needed by the reviewer\u003c/td>\u003ctd>Count per report\u003c/td>\u003ctd>No higher than paper\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Full offline day completed\u003c/td>\u003ctd>Device kept in airplane mode for a shift\u003c/td>\u003ctd>Every planned step possible\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Crew verdict\u003c/td>\u003ctd>Short structured questions\u003c/td>\u003ctd>Specific blockers listed and resolved\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Force the failures on purpose: switch the network off mid-upload, run the battery flat, sign in a second user and change the job from the office. An app that has never been seen to fail in a demonstration has not been tested.\u003c/p>"
    },
    {
      "heading": "Rollout and support",
      "html": "\u003cp>Move one method and one client format at a time. Name a person who can be phoned when sync stalls during a shift, and give them access to device logs. Freeze app and operating system updates during shutdowns unless a fix is needed. Keep a register of devices, who holds each, its last successful upload and its software version.\u003c/p>\u003cp>Check the route from the device to the planning system early, since an offline queue adds delay to any \u003ca href=\"/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo\">maintenance system interface\u003c/a>. Confirm too that synchronised originals enter the archive under your \u003ca href=\"/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset\">retention schedule\u003c/a> and that a full export is possible if the product is replaced.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does a web application count as offline capable?",
      "a": "Only if it can load, sign in, capture and hold data with no connection for the whole job. Test it in airplane mode, including after the browser has been closed and reopened."
    },
    {
      "q": "How long should a device be able to work without a connection?",
      "a": "Longer than the longest gap found in the site walk, with margin. State the number of days, jobs and photographs in your requirement so that a supplier can be tested against it."
    },
    {
      "q": "Can inspectors use their own phones?",
      "a": "It is possible under a written policy covering security, client confidentiality, loss, deletion and hazardous area rules. Company-managed devices are simpler to control."
    },
    {
      "q": "Should signatures be captured offline?",
      "a": "Yes if the signer is individually authenticated and the signed content is locked. Confirm that the client and any regulator accept that form of signature."
    },
    {
      "q": "What happens to offline data if the application is uninstalled?",
      "a": "Local records are usually removed with the application. Train crews never to reinstall while anything is unsent, and ask the supplier whether a recovery route exists."
    }
  ],
  "related": [
    "/solutions/inspection-photo-management-best-practices",
    "/solutions/role-based-access-control-for-inspection-data",
    "/solutions/integrating-ndt-data-with-cmms-sap-pm-maximo",
    "/buyer-guide"
  ],
  "references": [
    {
      "label": "OWASP Mobile Application Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Mobile_Application_Security_Cheat_Sheet.html"
    },
    {
      "label": "NIST SP 800-124 Rev. 2, mobile device security",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-124r2.pdf"
    },
    {
      "label": "UK HSE: hazardous area classification and zones",
      "url": "https://www.hse.gov.uk/electricity/atex/classification.htm"
    },
    {
      "label": "IECEx: standards used for certified Ex equipment",
      "url": "https://www.iecex.com/certified-equipment-scheme/standards/"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-software-solutions.vercel.app/solutions/mobile-data-capture-offline-inspection-apps" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-software-solutions.vercel.app/solutions/mobile-data-capture-offline-inspection-apps", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
