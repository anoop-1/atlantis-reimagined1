// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-software-solutions",
  "path": "/solutions/inspection-photo-management-best-practices",
  "title": "Inspection Photo Management: Naming, Linking and Proof",
  "description": "How to capture, name, link and protect inspection photographs on large projects, with a shot list, a file naming pattern, checks and hash-based proof.",
  "h1": "Managing inspection photographs on large projects",
  "summary": "Every inspection photograph should answer three questions without its author: where it was taken, what it shows and which record it belongs to. Bind each image to an asset and location identifier at the moment of capture, keep the original untouched, mark up only copies, and check completeness before the crew leaves the area.",
  "offer": "reporting",
  "handoff": "Help from outside is worth asking for when thousands of unlabelled images have to be matched to weld or location numbers, or when photographs may be needed as evidence in a dispute. Provide the location register, a sample folder and the report format.",
  "sections": [
    {
      "heading": "What a good photograph record does",
      "html": "\u003cp>On a turnaround or a construction project, one crew can produce hundreds of images in a shift. The failure is rarely a lack of pictures. It is that weeks later nobody can say which flange a close-up shows, whether it was taken before or after grinding, or whether the version in the report is the one from the camera.\u003c/p>\u003cp>Work backwards from the reader. A quality engineer closing a non-conformance needs the location, the defect, a scale and the date. A client reviewing the final dossier needs to find every image for one line or drawing. A later inspector wants to stand in the same spot and compare. Design the capture rules for those three people and most of the filing problem disappears.\u003c/p>"
    },
    {
      "heading": "A shot list that fits the finding",
      "html": "\u003cp>Ask for a fixed set of views for each reportable condition. Fewer, planned images beat a burst of near duplicates.\u003c/p>\u003ctable>\u003ccaption>Example shot set for a reportable surface indication (illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Shot\u003c/th>\u003cth>What must be visible\u003c/th>\u003cth>Common mistake\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Context\u003c/td>\u003ctd>The component, a tag or stencilled number and an obvious landmark\u003c/td>\u003ctd>Starting at close range, so the location cannot be proved\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Location\u003c/td>\u003ctd>The datum (agreed zero point), flow or north arrow and distance marks\u003c/td>\u003ctd>No datum, so clock position means nothing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Close-up with scale\u003c/td>\u003ctd>A ruler in the same plane as the surface, camera square to it\u003c/td>\u003ctd>Angled view that distorts length\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lighting detail\u003c/td>\u003ctd>Raking light from one side to show pitting or profile\u003c/td>\u003ctd>Flash straight on, which flattens depth\u003c/td>\u003c/tr>\u003ctr>\u003ctd>After action\u003c/td>\u003ctd>Same viewpoint after repair or blend, with the same scale\u003c/td>\u003ctd>Different angle, so no comparison is possible\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>For penetrant and magnetic particle indications, photograph within the viewing time the procedure allows, because penetrant bleed-out spreads and particles can be disturbed. Fluorescent methods need an ultraviolet-capable set-up and a note that the picture is a record aid, not the examination itself. The accept or reject decision is made by the certified examiner looking at the part, not at a screen.\u003c/p>"
    },
    {
      "heading": "Identify the image at capture, not at the desk",
      "html": "\u003cp>Sorting at the end of the shift depends on memory. Better options, in rough order of reliability, are these: pick the work item in the capture app and take the photo from inside it; scan a printed code fixed near the item before shooting; or photograph a marker board showing the identifiers as the first frame of each set.\u003c/p>\u003cp>Where cameras are separate from the reporting tool, agree a file name pattern. A workable one reads project, unit, asset, location, finding number, sequence and date in year-month-day order, for example P214_CDU_E-101_N3-0430_F02_03_20260314. The example is invented. Keep the names short enough for the systems that will receive them, and never rely on the name alone: the same values should also be stored as data fields that can be searched.\u003c/p>\u003ctable>\u003ccaption>Fields to store with every image\u003c/caption>\u003cthead>\u003ctr>\u003cth>Field\u003c/th>\u003cth>Source\u003c/th>\u003cth>Why it matters\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Asset and location identifier\u003c/td>\u003ctd>Picked from the asset register\u003c/td>\u003ctd>Connects the picture to history\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Record or finding number\u003c/td>\u003ctd>Reporting tool\u003c/td>\u003ctd>Keeps pictures with their decision\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Date, time and time zone\u003c/td>\u003ctd>Device clock, checked daily\u003c/td>\u003ctd>Orders before and after views\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Person\u003c/td>\u003ctd>Signed-in user\u003c/td>\u003ctd>Lets questions be asked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Stage\u003c/td>\u003ctd>Chosen from a short list: as found, prepared, repaired, final\u003c/td>\u003ctd>Prevents an as-found view being read as the final state\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Caption\u003c/td>\u003ctd>One sentence typed or dictated on site\u003c/td>\u003ctd>Says what the reader should look at\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Metadata: useful, fragile and sometimes sensitive",
      "html": "\u003cp>Cameras write metadata into image files, including time, device model, exposure settings and sometimes location. Treat it as supporting information. A wrong device clock produces a wrong timestamp with full confidence, and many transfer routes, such as messaging applications, strip or rewrite the fields. Satellite positioning is weak indoors and inside pipe racks, so it will not tell two adjacent nozzles apart.\u003c/p>\u003cp>Location data can also expose details a client does not want outside the fence. Decide whether devices record it, and remove it from copies sent to third parties if needed. Check the site photography permit rules too: many process plants require hot-work style permits for non-certified electronic devices in classified areas, and phones or cameras may need to carry the proper hazardous area rating.\u003c/p>"
    },
    {
      "heading": "Originals, working copies and proof of no change",
      "html": "\u003cp>Keep the first file exactly as it left the camera. Arrows, circles, cropping and brightness changes go on a copy, and the report should say which images were annotated. The Scientific Working Group on Digital Evidence advises the same separation for forensic imagery, and describes calculating a hash value, a short digital fingerprint of the file, before and after copying. Its 2024 revision was published as a draft for comment, so treat it as guidance and not as a standard that binds inspection work.\u003c/p>\u003cp>In practice, let the system calculate the hash when the original is uploaded and store it in a log. If a dispute arises, recalculating and comparing shows whether the stored file has altered. It does not show that the scene was what the caption says, which is why the context shot and the signed report still matter.\u003c/p>\u003cul>\u003cli>Never overwrite an original with an edited version.\u003c/li>\u003cli>Do not move images through chat applications that compress them.\u003c/li>\u003cli>Clear a memory card only after the upload count matches the camera count.\u003c/li>\u003cli>Record the reason if an image is withdrawn from a report, and keep the file.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Volume arithmetic before the project starts",
      "html": "\u003cp>Storage and upload time should be estimated early. Example with invented figures: six crews take 150 images each per day at an average of 4 MB per image. That is 6 × 150 × 4 = 3,600 MB, or about 3.6 GB a day. Over a 45-day shutdown it reaches about 162 GB of originals, before annotated copies and backups. With one backup copy the total passes 324 GB.\u003c/p>\u003cp>Upload time matters as much as space. A connection sustaining 10 megabits per second moves about 1.25 MB per second, so 3,600 MB takes 2,880 seconds, or 48 minutes, if nothing else uses the link. Site networks often deliver less, so schedule transfers, show the crew what is still waiting, and do not let devices leave site with unsent evidence. Devices working without signal need the controls described in \u003ca href=\"/solutions/mobile-data-capture-offline-inspection-apps\">offline mobile capture\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Photograph sets for different jobs",
      "html": "\u003cp>A single shot list does not suit every activity. A corrosion survey, a weld repair and an equipment receipt check ask different questions of the same camera, so keep a short list for each and show it inside the capture form.\u003c/p>\u003ctable>\u003ccaption>What changes by activity\u003c/caption>\u003cthead>\u003ctr>\u003cth>Activity\u003c/th>\u003cth>Extra views to ask for\u003c/th>\u003cth>Identifier that must appear\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>External corrosion under removed insulation\u003c/td>\u003ctd>The clad condition before stripping, the exposed area, cleaned surface and pit depth gauge in place\u003c/td>\u003ctd>Line number and distance from a fixed support\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld examination\u003c/td>\u003ctd>Weld stencil, welder mark if required, both ends of the indication against a tape\u003c/td>\u003ctd>Weld number and drawing revision\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tank floor findings\u003c/td>\u003ctd>Wide view with plate layout reference, patch or pit with grid marks\u003c/td>\u003ctd>Plate number and distance from two references\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Instrument and calibration evidence\u003c/td>\u003ctd>Serial number plate and the reference block in use\u003c/td>\u003ctd>Instrument serial number\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Video has a place for remote visual inspection, where a borescope or camera passes through a tube or vessel. Treat the recording as an original in its own right. Extract still frames as copies, and note the timestamp in the video from which each frame came, together with the distance counter if the equipment has one.\u003c/p>"
    },
    {
      "heading": "Writing captions that survive without the author",
      "html": "\u003cp>A caption such as \"corrosion\" adds nothing that the picture does not show. Write the location, the condition, the size and the state of the surface. Compare two invented captions for the same image. The weak one reads \"pipe damage near valve\". The useful one reads \"Line 6-P-1042, 300 mm downstream of valve V-17, 6 o'clock, cluster of pits after wire brushing, deepest 2.4 mm by pit gauge\".\u003c/p>\u003cp>Use a fixed order so that a crew can dictate captions quickly: identifier, position, condition, measurement and surface state. Keep opinions about acceptability out of the caption. The disposition belongs in the report, signed by the person entitled to make it, and a caption that says \"acceptable\" can contradict a later decision. Where a measurement is quoted, it should match the value in the report exactly, including the unit.\u003c/p>\u003cp>Set a rule for who may edit captions after submission. Spelling corrections are harmless, but a changed location is a change to the record, so it should leave a history with the old text, the new text, the person and the date.\u003c/p>"
    },
    {
      "heading": "Daily completeness check and handover",
      "html": "\u003cp>Assign one person to close each day. The check is short and should run from the work list, not from the photo folder, because a folder cannot show what is missing.\u003c/p>\u003ctable>\u003ccaption>End of shift photo reconciliation\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Pass condition\u003c/th>\u003cth>If it fails\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Every reportable finding has context and scaled views\u003c/td>\u003ctd>Both present and legible\u003c/td>\u003ctd>Return to the location while access remains\u003c/td>\u003c/tr>\u003ctr>\u003ctd>No unassigned images\u003c/td>\u003ctd>Queue is empty\u003c/td>\u003ctd>Assign with the photographer present\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Focus and exposure\u003c/td>\u003ctd>Caption subject can be read at full size\u003c/td>\u003ctd>Retake\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Device and server counts agree\u003c/td>\u003ctd>Same number on both\u003c/td>\u003ctd>Hold the card and investigate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Restricted content\u003c/td>\u003ctd>Faces, badges, screens or third-party marks handled by site rules\u003c/td>\u003ctd>Redact a copy only\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>At handover, deliver images grouped by asset and finding, with an index listing file name, caption, stage and hash. State which format the client will load, and test one drawing or line early in the project instead of at the end. The retention period for originals belongs in the same agreement; the \u003ca href=\"/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset\">record retention guide\u003c/a> explains how to set it.\u003c/p>"
    },
    {
      "heading": "Training the people who hold the camera",
      "html": "\u003cp>Rules written for the office rarely reach the person on the scaffold unless they are shown with examples. Spend a short session with each crew looking at real images from earlier jobs, with names removed. Put a usable picture beside an unusable one of the same kind of feature and ask what the second one fails to show.\u003c/p>\u003cp>Four habits are worth drilling: wipe the lens, take the wide view first, place the scale in the same plane as the surface, and read the identifier back before closing the item. Review a sample of each person's images during the first week and give the feedback that day, while access to the item still exists and the habit has not yet formed.\u003c/p>"
    },
    {
      "heading": "Questions to put to a software supplier",
      "html": "\u003cp>Bring your own sample: twenty images, two of them blurred, one without an identifier and one duplicate. Ask the supplier to show, live, how the system handles each. Check that originals stay unaltered, that annotations are separate, that captions and location identifiers export with the files, that uploads resume after a dropped connection, and that a whole project can be extracted in bulk. Confirm who can delete an image and whether the deletion leaves a trace. Access design is covered under \u003ca href=\"/solutions/role-based-access-control-for-inspection-data\">inspection data roles\u003c/a>.\u003c/p>\u003cp>Automated tagging or defect suggestion, where offered, needs the same scrutiny. Software does not decide acceptance. Ask how suggestions are labelled, and make a named, qualified person confirm each one.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How many photographs should each finding have?",
      "a": "Enough to prove location, condition and size, usually a context view, a datum view and a scaled close-up, plus a matching view after any repair."
    },
    {
      "q": "Can phone cameras be used for inspection records?",
      "a": "Often yes, if the site permits the device in that area, the image quality shows what the caption claims and the files reach the controlled system without compression or loss."
    },
    {
      "q": "Is it acceptable to enhance a dark image?",
      "a": "Adjust a copy, state that it was adjusted and keep the untouched original beside it. Never add or remove features."
    },
    {
      "q": "Should images be embedded in the report or stored separately?",
      "a": "Both. Embed resized copies for reading and keep the full-resolution originals linked to the finding in the system of record."
    },
    {
      "q": "What if a photograph was filed against the wrong asset?",
      "a": "Reassign it with a recorded reason and user name, and check any report already issued that included it. Reissue the report under revision control if needed."
    }
  ],
  "related": [
    "/solutions/mobile-data-capture-offline-inspection-apps",
    "/solutions/data-retention-policy-for-ndt-files-7-years-or-life-of-asset",
    "/solutions/role-based-access-control-for-inspection-data"
  ],
  "references": [
    {
      "label": "SWGDE 17-I-001 on maintaining the integrity of imagery, 2024 draft",
      "url": "https://www.swgde.org/wp-content/uploads/2024/11/2024-11-20-Best-Practices-for-Maintaining-the-Integrity-of-Imagery-17-I-001-1.1.pdf"
    },
    {
      "label": "NIST guide for forensic digital image management (OSAC proposed)",
      "url": "https://www.nist.gov/document/osac-2024-n-0011-standard-guide-forensic-digital-image-management-version-10"
    },
    {
      "label": "ASTM E2339, DICONDE",
      "url": "https://store.astm.org/e2339-21.html"
    }
  ],
  "modified": "2027-01-02"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-software-solutions.vercel.app/solutions/inspection-photo-management-best-practices" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-software-solutions.vercel.app/solutions/inspection-photo-management-best-practices", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
