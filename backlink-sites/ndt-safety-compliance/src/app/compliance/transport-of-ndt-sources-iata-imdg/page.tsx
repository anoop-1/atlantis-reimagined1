// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-safety-compliance",
  "path": "/compliance/transport-of-ndt-sources-iata-imdg",
  "title": "Transporting NDT Sources by Road, Air and Sea",
  "description": "A shipping coordinator's checks before an industrial radiography source moves: which dangerous goods rules apply, labels, transport index and papers.",
  "h1": "Shipping an NDT source: which rulebook, what label, which papers",
  "summary": "A coordinator should fix the radionuclide, the activity on the shipping date and the package certificate first, then pick the rules by mode: national road rules, ICAO Technical Instructions and IATA regulations for air, and the IMDG Code for sea. A trained and authorised shipper signs; carriers may refuse what is incomplete.",
  "offer": "consulting",
  "handoff": "Use a dangerous goods safety adviser or radiation protection adviser for first shipments to a new country, expired or unfamiliar package certificates, exclusive use loads, or a consignment a carrier has rejected.",
  "sections": [
    {
      "heading": "Decide the rules before booking",
      "html": "\u003cp>An industrial radiography source is Class 7 radioactive material. Its movement is governed by transport law and by the radiation licence of both sender and receiver; a booking is not permission. The IAEA Regulations for the Safe Transport of Radioactive Material (SSR-6) are the model that the modal rules draw on, but the text you must comply with is the one in force for your mode and country.\u003c/p>\u003ctable>\u003ccaption>Which text governs, by leg\u003c/caption>\u003cthead>\u003ctr>\u003cth>Leg\u003c/th>\u003cth>Governing text\u003c/th>\u003cth>First thing to confirm\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Road in the US\u003c/td>\u003ctd>49 CFR hazardous materials rules\u003c/td>\u003ctd>Shipper registration, training and licence\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Road elsewhere\u003c/td>\u003ctd>National dangerous goods law, often ADR based\u003c/td>\u003ctd>Driver and vehicle requirements\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Air\u003c/td>\u003ctd>ICAO Technical Instructions, applied through IATA Dangerous Goods Regulations\u003c/td>\u003ctd>Operator acceptance and any state variations\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sea\u003c/td>\u003ctd>IMDG Code\u003c/td>\u003ctd>Current amendment and carrier booking rules\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Border crossing\u003c/td>\u003ctd>Import and export licences\u003c/td>\u003ctd>Receiver is authorised to hold the source\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>According to the IMO, amendment 42-24 of the IMDG Code became mandatory on 1 January 2026. Editions change, and a supplement to the 2024 edition has been issued, so check what you are holding before quoting it. For air, use the current IATA Dangerous Goods Regulations edition and check operator variations.\u003c/p>\u003cp>Start with a written movement plan that names the origin, destination, modes, carriers, licences and dates, and have the radiation safety officer approve it. The plan exposes gaps early, such as a receiver whose licence does not list the nuclide or a site with no locked store for the night of arrival.\u003c/p>\u003cp>Do not treat a previous successful shipment as proof. Regulations are amended, operator acceptance changes and package certificates expire. Check each of these again for every movement and note the date of the check in the movement file.\u003c/p>"
    },
    {
      "heading": "Facts to fix on the source",
      "html": "\u003cul>\u003cli>Radionuclide and special form status, with the certificate where claimed.\u003c/li>\u003cli>Activity corrected to the shipping date by decay, with the reference activity and date shown.\u003c/li>\u003cli>Serial numbers of source and exposure device or container.\u003c/li>\u003cli>Package type and design approval certificate, within its validity date.\u003c/li>\u003cli>Measured dose rates at the surface and at 1 metre, with the instrument and its calibration date.\u003c/li>\u003cli>Consignee licence, address and a contact who will actually receive it.\u003c/li>\u003c/ul>\u003cp>Decay changes the paperwork. A certificate printed months ago gives an older, higher activity than today's. Record the calculation so the receiver can follow it.\u003c/p>"
    },
    {
      "heading": "Transport index and label category",
      "html": "\u003cp>The transport index (TI) is the highest dose rate at 1 metre from the package surface in millisieverts per hour multiplied by 100, rounded up to the next tenth. In the US, 49 CFR 172.403 sets the category from both TI and surface dose rate, and the higher of the two decides.\u003c/p>\u003ctable>\u003ccaption>US label category criteria in 49 CFR 172.403\u003c/caption>\u003cthead>\u003ctr>\u003cth>Label\u003c/th>\u003cth>Transport index\u003c/th>\u003cth>Maximum surface dose rate\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>WHITE-I\u003c/td>\u003ctd>0\u003c/td>\u003ctd>0.005 mSv/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>YELLOW-II\u003c/td>\u003ctd>above 0 up to 1\u003c/td>\u003ctd>above 0.005 up to 0.5 mSv/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>YELLOW-III\u003c/td>\u003ctd>above 1 up to 10\u003c/td>\u003ctd>above 0.5 up to 2 mSv/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>YELLOW-III, exclusive use\u003c/td>\u003ctd>above 10\u003c/td>\u003ctd>above 2 up to 10 mSv/h\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Example with illustrative readings: the surface maximum is 0.6 mSv/h and the reading at 1 metre is 0.006 mSv/h. The TI is 0.006 multiplied by 100, which is 0.6, and TI alone would suggest YELLOW-II. The surface value of 0.6 is above 0.5, so the package is YELLOW-III. Labels go on two opposite sides and show the radionuclide, the activity in SI units and the TI.\u003c/p>"
    },
    {
      "heading": "Limits on the road, US figures",
      "html": "\u003cp>Under 49 CFR 173.441, a package offered for non-exclusive use must not exceed 2 mSv/h at any surface point or a TI of 10. Higher levels, up to 10 mSv/h, are allowed only for exclusive use with conditions such as a closed vehicle, secured contents and no loading or unloading in transit, and then the vehicle has its own limits: 2 mSv/h at its outer surfaces, 0.1 mSv/h at 2 metres and 0.02 mSv/h in an occupied space, with an exception for carriers running a radiation protection programme with dosimetry. Packages over the basic limits may not go by aircraft.\u003c/p>\u003cp>Part 177.842 limits the total TI in one vehicle or storage group to 50 outside exclusive use, requires blocking and bracing, and sets separation distances from people and occupied space that grow with TI: 0.3 metre for a total of 0.1 to 1.0, and 2.1 metres for 40.1 to 50. Read the table itself for the steps between.\u003c/p>"
    },
    {
      "heading": "Documents, training and the emergency number",
      "html": "\u003cp>US guidance from PHMSA sets out that hazmat employees are trained within 90 days of starting, working under supervision until then, and retrained at least every three years. The shipping paper lists the UN number, proper shipping name, hazard class and packing group in that order, with quantity and packages, plus the shipper's certification. The shipper keeps a copy for two years. The emergency response telephone number must be answered whenever the material is in transport; an answering machine does not count.\u003c/p>\u003cp>Take the UN number and proper shipping name from the Dangerous Goods List for the mode, matched to the actual package and material, not from the last shipment's paperwork. Air and sea add their own declarations, marking rules and training requirements. The person who certifies the declaration must hold current training for that mode.\u003c/p>"
    },
    {
      "heading": "A multimodal example and where it fails",
      "html": "\u003cp>Example: a device goes by road to an airport, by air to a second country, then by road to site. Plan the whole chain before the first leg.\u003c/p>\u003ctable>\u003ccaption>Handover checks on a multimodal move\u003c/caption>\u003cthead>\u003ctr>\u003cth>Handover\u003c/th>\u003cth>Ask\u003c/th>\u003cth>Typical hold-up\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Yard to road carrier\u003c/td>\u003ctd>Surveyed, locked, braced, papers in cab?\u003c/td>\u003ctd>Old activity on the paper\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Road to air\u003c/td>\u003ctd>Operator has accepted in advance?\u003c/td>\u003ctd>Operator or state variation not met\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Air to customs\u003c/td>\u003ctd>Import permit issued and matching serials?\u003c/td>\u003ctd>Permit names a different device\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Customs to site\u003c/td>\u003ctd>Receiver's licence and secure store ready?\u003c/td>\u003ctd>Arrival outside staffed hours\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Arrange what happens if the flight is offloaded: who is told, where the package waits and who is allowed to hold it. An unaccounted package is a possible loss of control; the \u003ca href=\"/compliance/incident-investigation-after-ndt-source-loss\">source loss response article\u003c/a> covers what follows.\u003c/p>"
    },
    {
      "heading": "Surveying and packing before dispatch",
      "html": "\u003cp>Do the survey where background is low and the package is as it will travel. Use a calibrated instrument suited to the radiation emitted, measure all faces and record the highest surface value and the highest value at 1 metre. Compare them with what this container usually gives. A reading that is much higher than normal may mean the source is not fully shielded or locked, and the package goes nowhere until a competent person has found out why.\u003c/p>\u003ctable>\u003ccaption>Pre-dispatch checks and the failure they catch\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Failure it catches\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lock engaged, key removed, caps fitted\u003c/td>\u003ctd>Source able to move in transit\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Source identity matched to the container tag\u003c/td>\u003ctd>Wrong device loaded\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Old labels removed or covered\u003c/td>\u003ctd>Carrier reads last month's TI\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Package certificate conditions met\u003c/td>\u003ctd>Container used outside its approval\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tie down and position in vehicle\u003c/td>\u003ctd>Package shifting, or sitting next to the driver\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Security arrangements for stops\u003c/td>\u003ctd>Unattended vehicle, theft\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Security rules for higher activity sources are separate from dangerous goods rules and can require tracking, constant attendance or advance notification. Ask the radiation safety officer which apply before planning an overnight stop.\u003c/p>"
    },
    {
      "heading": "Carrier acceptance and the reasons for refusal",
      "html": "\u003cp>Many operators restrict or decline radioactive cargo, and some airports and ports handle it only at set times. Send the draft declaration, certificate and licence copies ahead of the booking and ask for written acceptance. Rejections are usually clerical: a name that does not match the certificate, activity in the wrong units or without a date, a missing emergency number, or labels that disagree with the paperwork.\u003c/p>\u003cp>Treat a rejection as information. Correct the cause, then check whether the same error sits in the company's template, because the return leg is often prepared by copying the outbound papers.\u003c/p>"
    },
    {
      "heading": "Who does what on the day",
      "html": "\u003cp>Write the roles down for each movement. The shipper's trained person classifies, packs, marks, labels and certifies. The driver checks papers, placards where required, load securing and the emergency instructions before leaving. The radiation safety officer confirms licences and survey results. The receiver confirms the store is ready and names who signs. A project manager may chase the date but should not alter a declaration.\u003c/p>\u003cp>Keep a single movement file holding the certificate, survey record, declaration, permits, acceptance message and receipt confirmation. An auditor, and an investigator if something goes wrong, can then follow the package from door to door without reconstructing it from emails.\u003c/p>"
    },
    {
      "heading": "A worked decay and timing check",
      "html": "\u003cp>Coordinators do not need to be physicists to catch a stale activity figure. Activity halves over each half-life, so the remaining fraction is one half raised to the number of half-lives elapsed. Example with a made-up nuclide of 80 day half-life and a certificate activity of 2.0 TBq: after 40 days, half a half-life has passed, the fraction is about 0.71 and the activity about 1.41 TBq; after 80 days it is 1.0 TBq; after 160 days it is 0.5 TBq. For a real shipment use the published half-life of the actual radionuclide and have the radiation safety officer confirm the figure.\u003c/p>\u003ctable>\u003ccaption>Lead time plan for an international move (durations are placeholders to replace with confirmed ones)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Task\u003c/th>\u003cth>Start\u003c/th>\u003cth>Risk if late\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Receiver licence and import permit\u003c/td>\u003ctd>First\u003c/td>\u003ctd>Package held or returned\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Package certificate validity check\u003c/td>\u003ctd>With the quotation\u003c/td>\u003ctd>Container cannot be used\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Carrier written acceptance\u003c/td>\u003ctd>Before fixing site dates\u003c/td>\u003ctd>No space or refusal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Survey, labels and declaration\u003c/td>\u003ctd>Close to dispatch\u003c/td>\u003ctd>Figures out of date\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Return booking and papers\u003c/td>\u003ctd>Before the outbound leg\u003c/td>\u003ctd>Source stranded at site\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Public holidays, weekend closures at cargo terminals and customs hours catch more shipments than physics does. Tell the site the earliest realistic arrival, not the hoped for one, and agree who waits if the truck is late.\u003c/p>"
    },
    {
      "heading": "Receipt and the return leg",
      "html": "\u003cp>On arrival, survey the package, compare the serial numbers with the documents, look for damage and record the time and person. Report damage or a surprising reading before opening anything. The return is a new shipment: recalculate activity, survey again, prepare new papers and confirm the sender at that end is permitted to ship. An empty or depleted shielding container can still be regulated, so classify it by measurement and by the rules, not by assumption. See \u003ca href=\"/regions-and-project-planning\">regional project planning\u003c/a> for lead times to build into the schedule.\u003c/p>\u003cp>Finally, after the move is complete, note what delayed it and which document was queried. Feed that back into the next quotation and the company template, so that the same question is answered before a carrier or customs officer has to ask it again.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can a technician carry a source in checked baggage?",
      "a": "No. It travels as declared dangerous goods cargo under the operator's acceptance, prepared by a trained shipper. Ask the carrier and the radiation protection adviser before any booking."
    },
    {
      "q": "Is road approval enough for the whole journey?",
      "a": "No. Each mode and country has its own rules, training and permits. A package compliant for a truck can still be rejected by an airline or a shipping line."
    },
    {
      "q": "Does the transport index measure contamination?",
      "a": "No. It describes the external radiation level at 1 metre. Surface contamination has separate limits and checks."
    },
    {
      "q": "Which IMDG edition applies now?",
      "a": "IMO reports amendment 42-24 mandatory from 1 January 2026. Confirm the current position on the IMO page and with your carrier, because amendments are issued on a two year cycle."
    },
    {
      "q": "Who signs the dangerous goods declaration?",
      "a": "A person employed or contracted by the shipper who holds current training for that mode and can verify the contents and package. The carrier does not take over that responsibility."
    },
    {
      "q": "How long are US shipping papers kept by the shipper?",
      "a": "PHMSA guidance states two years. Licence conditions or company rules may require longer."
    }
  ],
  "related": [
    "/compliance/incident-investigation-after-ndt-source-loss",
    "/regions-and-project-planning",
    "/regulations",
    "/compliance"
  ],
  "references": [
    {
      "label": "IMO: International Maritime Dangerous Goods Code",
      "url": "https://www.imo.org/en/publications/pages/imdg%20code.aspx"
    },
    {
      "label": "IATA: Dangerous Goods Regulations (DGR)",
      "url": "https://www.iata.org/en/publications/dgr/"
    },
    {
      "label": "49 CFR 173.441 radiation level limitations",
      "url": "https://www.law.cornell.edu/cfr/text/49/173.441"
    },
    {
      "label": "49 CFR 172.403 radioactive labels",
      "url": "https://www.law.cornell.edu/cfr/text/49/172.403"
    },
    {
      "label": "eCFR 49 CFR 177.842 Class 7 carriage by highway",
      "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-C/part-177/subpart-B/section-177.842"
    },
    {
      "label": "PHMSA hazardous materials transportation requirements",
      "url": "https://www.phmsa.dot.gov/sites/phmsa.dot.gov/files/2023-11/Hazmat-Transport-Requirements-0184-0220E.pdf"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-safety-compliance.vercel.app/compliance/transport-of-ndt-sources-iata-imdg" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-safety-compliance.vercel.app/compliance/transport-of-ndt-sources-iata-imdg", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
