// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "ndt-safety-compliance",
  "path": "/compliance/confined-space-entry-for-ndt-permits-and-rescue",
  "title": "Confined Space Entry for NDT: Permits and Rescue Plans",
  "description": "How an NDT crew lead checks the permit, gas tests, attendant cover and rescue plan before UT, MT, PT or visual work inside a tank or vessel.",
  "h1": "Confined space entry for NDT: what to settle before the first technician goes in",
  "summary": "A crew lead should not let an inspector enter a permit space until the permit names the hazards, the gas results are current, an attendant is posted and a rescue method exists that does not depend on luck. Inspection materials such as penetrant cleaner change the atmosphere, so list them on the permit.",
  "offer": "training",
  "handoff": "Bring in the site's confined space competent person or a safety professional when the space has not been classified, when inspection chemicals will be used inside, or when nobody can show how an unconscious entrant would be got out.",
  "sections": [
    {
      "heading": "The short answer for a crew lead",
      "html": "\u003cp>The entry belongs to whoever controls the space, usually the plant owner or a principal contractor. The inspection company still has duties of its own: its people must understand the permit, hold the training the permit assumes, and refuse an entry that does not match it. In the United States general industry, OSHA standard 1910.146 sets the framework for permit-required confined spaces; construction work falls under a separate subpart of 29 CFR 1926. In Great Britain the Confined Spaces Regulations 1997 apply, and HSE puts avoiding entry first, then a safe system of work, then emergency arrangements.\u003c/p>\u003cp>So the first question is whether anyone has to go in at all. External ultrasonic thickness readings, a camera on a pole or a remote crawler run by a specialist may answer the inspection question. If entry is still needed, settle the four items below in order.\u003c/p>\u003col>\u003cli>Classification: is this a permit space, and who decided?\u003c/li>\u003cli>Atmosphere: what was tested, when, by whom, and what keeps it that way?\u003c/li>\u003cli>People: named entrants, attendant and entry supervisor.\u003c/li>\u003cli>Rescue: a named team or retrieval system that can act in time.\u003c/li>\u003c/ol>"
    },
    {
      "heading": "Why NDT work changes the hazard picture",
      "html": "\u003cp>A vessel that tested clean at dawn may not stay clean once inspection starts. Penetrant removers and developer carriers give off solvent vapour. Magnetic particle carriers may be oil or water based. Grinding to prepare a weld adds dust, sparks and heat, and it is normally hot work needing its own permit. Trailing cables from a yoke or instrument add shock and trip hazards in a wet, conductive shell.\u003c/p>\u003ctable>\u003ccaption>Inspection task inside a space and what it adds\u003c/caption>\u003cthead>\u003ctr>\u003cth>Task\u003c/th>\u003cth>What it introduces\u003c/th>\u003cth>What to write on the permit\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>UT thickness survey\u003c/td>\u003ctd>Couplant on footholds, long periods working still\u003c/td>\u003ctd>Slip control, check-in interval for the attendant\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Penetrant test\u003c/td>\u003ctd>Solvent vapour, aerosol mist\u003c/td>\u003ctd>Products by name, ventilation method, ignition control\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic particle test\u003c/td>\u003ctd>Mains or battery equipment, UV lamp, carrier fluid\u003c/td>\u003ctd>Electrical protection, lamp type, carrier in use\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld preparation\u003c/td>\u003ctd>Sparks, dust, noise\u003c/td>\u003ctd>Hot work permit reference, fire watch\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Visual inspection\u003c/td>\u003ctd>Climbing and leaning to reach surfaces\u003c/td>\u003ctd>Access equipment, fall protection, lighting\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Read the safety data sheet (SDS) for every consumable before the job, and send the sheets to the permit issuer early enough for them to matter. The \u003ca href=\"/compliance/fume-control-during-magnetic-particle-and-penetrant\">article on vapour control for penetrant and particle testing\u003c/a> goes through that assessment.\u003c/p>"
    },
    {
      "heading": "Testing the atmosphere",
      "html": "\u003cp>OSHA 1910.146 gives the order of testing: oxygen first, then combustible gases and vapours, then toxic substances. Oxygen comes first because many combustible gas sensors need oxygen to read correctly. The same standard treats an atmosphere as hazardous when oxygen is below 19.5 percent or above 23.5 percent, or when a flammable gas, vapour or mist is above 10 percent of its lower flammable limit (LFL).\u003c/p>\u003ctable>\u003ccaption>Example pre-entry log for a horizontal drum (figures are illustrative)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Time\u003c/th>\u003cth>Point sampled\u003c/th>\u003cth>Oxygen\u003c/th>\u003cth>Combustibles\u003c/th>\u003cth>Toxic reading\u003c/th>\u003cth>Decision\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>07:10\u003c/td>\u003ctd>Manway\u003c/td>\u003ctd>20.9 %\u003c/td>\u003ctd>0 % LFL\u003c/td>\u003ctd>Not detected\u003c/td>\u003ctd>Continue to lower points\u003c/td>\u003c/tr>\u003ctr>\u003ctd>07:13\u003c/td>\u003ctd>Bottom, far end\u003c/td>\u003ctd>20.8 %\u003c/td>\u003ctd>3 % LFL\u003c/td>\u003ctd>Not detected\u003c/td>\u003ctd>Within limits, start ventilation record\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10:40\u003c/td>\u003ctd>Weld being tested\u003c/td>\u003ctd>20.7 %\u003c/td>\u003ctd>12 % LFL\u003c/td>\u003ctd>Not detected\u003c/td>\u003ctd>Above 10 % LFL: leave, find the source, ventilate, retest\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The third row is the one that matters. A reading taken only at the manway at the start of the shift would never show it. Sample where the technician's head will be and at low and high points, keep monitoring while consumables are in use, and record instrument identity and its function check beside each result.\u003c/p>"
    },
    {
      "heading": "What the permit should contain before anyone signs",
      "html": "\u003cp>A permit is a record of decisions, not a formality. Under 1910.146 it identifies the space, the purpose, the date and authorised duration, the entrants, attendants and entry supervisor, the hazards, the isolation and control measures, the acceptable entry conditions, test results with the tester's name or initials, rescue services and how to call them, communication methods, equipment, and any other permits such as hot work.\u003c/p>\u003cp>Read it against the job you are about to do. A permit written for a mechanical fitter does not cover spraying solvent. The entry supervisor checks that tests and equipment are in place before endorsing it and cancels it when the work ends or conditions change. Cancelled permits are kept for at least one year under the OSHA standard, so write legibly.\u003c/p>\u003cp>Where a host employer and contractors are involved, 1910.146 requires information exchange about the space and a debrief afterwards. Use that debrief to report anything the next entry team should know.\u003c/p>"
    },
    {
      "heading": "The attendant and the entrant",
      "html": "\u003cp>The attendant stays outside until relieved by another attendant. That person keeps an accurate count of entrants, stays in contact, watches conditions, orders evacuation when needed, summons rescue and takes on no duty that interferes with those. A second technician who is also interpreting indications, changing couplant or writing the report is not an attendant.\u003c/p>\u003cul>\u003cli>Agree the check-in words and interval before entry.\u003c/li>\u003cli>Give the entrant a clear stop rule: any alarm, symptom, smell or loss of contact means leave.\u003c/li>\u003cli>Name who relieves the attendant for breaks; if nobody can, the entrant comes out.\u003c/li>\u003cli>Keep the attendant from reaching in to help, which turns one casualty into two.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Rescue that works in practice",
      "html": "\u003cp>Calling the public emergency number is not a plan by itself; HSE says plainly that relying on the emergency services is not enough. OSHA requires timely rescue appropriate to the hazard, rescue team members trained in first aid and CPR, and practice rescues at least once every 12 months. Retrieval systems are required for authorised entrants unless they would raise the overall risk or would not help: a chest or full body harness with the line attached at the centre of the back, and a mechanical device for vertical spaces more than 5 feet deep.\u003c/p>\u003ctable>\u003ccaption>Rescue questions to answer before the permit is issued\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Weak answer\u003c/th>\u003cth>Usable answer\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Who performs rescue?\u003c/td>\u003ctd>Whoever is nearby\u003c/td>\u003ctd>A named team, confirmed available for this shift\u003c/td>\u003c/tr>\u003ctr>\u003ctd>How long to reach the casualty?\u003c/td>\u003ctd>Quickly\u003c/td>\u003ctd>A time from a drill on this or a similar space\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Can the body pass the opening?\u003c/td>\u003ctd>Should do\u003c/td>\u003ctd>Checked with the harness and hoist actually on site\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What if retrieval snags on internals?\u003c/td>\u003ctd>Not considered\u003c/td>\u003ctd>Entry rescue with breathing apparatus planned\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "A briefing the crew lead can run at the manway",
      "html": "\u003cp>Ten minutes at the opening prevents most of the confusion that appears an hour later. Do it standing where the entry will happen, with the permit in hand and the attendant present. Ask each person to answer, not just to nod; a technician who cannot say what ends the entry has not been briefed.\u003c/p>\u003ctable>\u003ccaption>Manway briefing, who says what\u003c/caption>\u003cthead>\u003ctr>\u003cth>Speaker\u003c/th>\u003cth>States aloud\u003c/th>\u003cth>Listener checks\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Entry supervisor\u003c/td>\u003ctd>Space, hazards, isolations, permit expiry time\u003c/td>\u003ctd>Each entrant can repeat the expiry time\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Gas tester\u003c/td>\u003ctd>Latest readings, sample points, alarm settings\u003c/td>\u003ctd>Monitor worn is the one that was checked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>NDT technician\u003c/td>\u003ctd>Methods, consumables, expected duration, access needed\u003c/td>\u003ctd>Products match the permit list\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Attendant\u003c/td>\u003ctd>Contact words, interval, how rescue is called\u003c/td>\u003ctd>Radio tried from inside the opening\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rescue contact\u003c/td>\u003ctd>Where the team is and how long it needs\u003c/td>\u003ctd>Equipment fits this opening\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Watch for language gaps in mixed crews. Agree a small set of spoken words and hand signals that everyone has tried, and repeat the trial after any change of personnel. Radios that work in the open often fail inside a steel shell, so test from the far end before relying on them.\u003c/p>"
    },
    {
      "heading": "Planning the inspection to shorten the stay",
      "html": "\u003cp>Every minute not spent inside is a minute of exposure removed. Mark the examination grid from drawings before the entry, label probe cables, check calibration outside, and pack consumables in the quantity the job needs and no more. Photograph the access route on a first visual pass so the next technician knows where the footing is poor.\u003c/p>\u003cp>Split the scope into blocks with a natural break after each, such as one shell course or one nozzle. If an alarm cuts the work short, the report can then say exactly which blocks are complete. Plan surface preparation as a separate task with its own permit entry, finished and ventilated before the testing consumables go in. Heat and cold limit how long a person can concentrate, and a tired examiner misses indications; set rotation times with the site's safety lead.\u003c/p>"
    },
    {
      "heading": "Isolation is part of the permit, not background",
      "html": "\u003cp>Confirm that lines into the space are blanked or otherwise positively isolated as the site requires, that agitators and other moving parts are locked out, and that nothing can be filled, purged or heated while people are inside. Purge gases deserve particular respect because an inert atmosphere gives no warning by smell. Ask the permit issuer which connections were isolated and how that was proved, then walk the list. The \u003ca href=\"/compliance/lockout-tagout-for-ut-and-mt-on-rotating-equipment\">lockout steps for rotating equipment\u003c/a> apply to drives inside or attached to the space.\u003c/p>"
    },
    {
      "heading": "A worked case: the scope changes mid entry",
      "html": "\u003cp>Example, invented for teaching. Two technicians are booked for thickness readings on the lower shell of a water treatment drum. The permit lists couplant, hand tools and a low voltage lamp. After an hour the client's engineer asks over the radio for a penetrant check on a suspect nozzle weld, since the crew is already inside.\u003c/p>\u003cp>The correct answer is that the current permit does not cover it. Solvent products change the atmosphere, the ventilation was sized for breathing and not for vapour removal, and the cans are not on the list the gas tester saw. The technicians come out, the lead sends the data sheets to the permit issuer, the supervisor decides what ventilation and monitoring are needed, and a revised or new permit is raised with fresh readings.\u003c/p>\u003ctable>\u003ccaption>What changed and who had to act\u003c/caption>\u003cthead>\u003ctr>\u003cth>Change\u003c/th>\u003cth>Why the old permit fails\u003c/th>\u003cth>Action and owner\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>New consumables\u003c/td>\u003ctd>Flammable and toxic vapour not assessed\u003c/td>\u003ctd>Lead supplies SDS; issuer reassesses\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Longer duration\u003c/td>\u003ctd>May pass the expiry time\u003c/td>\u003ctd>Supervisor cancels and reissues\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Weld cleaning needed\u003c/td>\u003ctd>Grinding is hot work\u003c/td>\u003ctd>Separate permit and fire watch from the site\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Higher work position\u003c/td>\u003ctd>Fall and retrieval route differ\u003c/td>\u003ctd>Rescue contact confirms the method\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The delay is real, perhaps an hour or more. Planning for it in the quotation and the shift plan is how a lead avoids the pressure to say yes on the radio. Record the request, the reason for stopping and the time the entry resumed; a client who sees that record is more likely to list the extra test in the next work pack.\u003c/p>"
    },
    {
      "heading": "Stop points and record close-out",
      "html": "\u003cp>Stop the entry when an alarm sounds, when ventilation fails, when a product not listed on the permit appears, when the attendant leaves, or when the scope grows into hot work. A stopped entry needs a fresh check before restart, not a signature added to the old one.\u003c/p>\u003cp>At close-out record who left and when, what was inspected and what was not reached, and any condition found inside that changes the next entry. Unfinished areas belong in the inspection report too, so nobody reads the thickness results as covering surfaces that were never accessed. The \u003ca href=\"/guides/shift-change-inspection-readiness-handoff-record\">shift change handoff guide\u003c/a> helps when the entry crosses shifts.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is a tank with the manway removed still a confined space?",
      "a": "It can be. An open manway does not remove limited access or a hazardous atmosphere. The classification follows the definition in the governing rule and the site assessment, not whether a cover has been taken off."
    },
    {
      "q": "Can the NDT technician test the air instead of the plant's gas tester?",
      "a": "Only if that person is competent to do it and the permit system allows it. Under the OSHA rule, the entry supervisor checks that the required tests have been done before endorsing the permit."
    },
    {
      "q": "Does a visual inspection need a permit?",
      "a": "If the space is a permit space, yes, whatever the task. A short look inside carries the same atmosphere and rescue questions as a long survey."
    },
    {
      "q": "How often should gas be retested?",
      "a": "The permit should set the frequency, with continuous monitoring a sensible choice while solvents are being applied. OSHA requires periodic testing as needed to show acceptable conditions are maintained."
    },
    {
      "q": "Can ventilation alone make a space safe to enter?",
      "a": "OSHA allows an alternate procedure only when the sole hazard is atmospheric and continuous forced air ventilation alone keeps it safe, supported by monitoring data. Solvent use inside may take you outside that case."
    },
    {
      "q": "Who cancels the permit?",
      "a": "The entry supervisor, when the work is finished or when a condition arises that the permit does not allow."
    }
  ],
  "related": [
    "/guides/shift-change-inspection-readiness-handoff-record",
    "/compliance/fume-control-during-magnetic-particle-and-penetrant",
    "/compliance",
    "/regulations"
  ],
  "references": [
    {
      "label": "OSHA 29 CFR 1910.146 Permit-required confined spaces",
      "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.146"
    },
    {
      "label": "HSE: Introduction to confined spaces",
      "url": "https://www.hse.gov.uk/confinedspace/introduction.htm"
    },
    {
      "label": "Confined Spaces Regulations 1997",
      "url": "https://www.legislation.gov.uk/uksi/1997/1713/body/data.htm"
    },
    {
      "label": "HSE L101: Safe work in confined spaces",
      "url": "https://hse.gov.uk/pubns/books/l101.htm"
    }
  ],
  "modified": "2026-12-31"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://ndt-safety-compliance.vercel.app/compliance/confined-space-entry-for-ndt-permits-and-rescue" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://ndt-safety-compliance.vercel.app/compliance/confined-space-entry-for-ndt-permits-and-rescue", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
