/**
 * Day-12 — Enquiry capture form for /erp + /digital-twins hub pages.
 *
 * Captures lead info (name + email + company + use case + message) and POSTs to
 * the EmailJS endpoint already configured in the project (env VITE_EMAILJS_*).
 *
 * Two variants — "erp" + "dt" — render the same form with different copy.
 */
import { useState, useRef, useId, FormEvent } from "react";
import { trackAcceptedEnquiry, trackEngagement } from "@/lib/enquiry-analytics";
import { submitLead, mailtoAction } from "@/lib/lead-submit";
import { MS_FORM_URL } from "@/lib/enquiry-endpoint";

interface Props {
  variant: "erp" | "dt" | "consulting" | "training" | "3d-scanning" | "reporting" | "lms" | "academy" | "practical-ndt" | "maritime" | "inspection" | "rbi" | "validation";
}

const COPY = {
  // 2026-07-29 rewrite. Previously this copy spoke only to NDT inspection
  // companies and led with product internals and figures. The ERP is a general
  // business management platform — inspection is one of the industries it
  // serves, not its ceiling — and per owner direction the copy carries no
  // numbers of any kind. Positioning: affordable, accessible, fully
  // customizable; call to action is always a conversation, never a price.
  erp: {
    badge: "Free consultation — no obligation",
    title: "Run Your Whole Business on One Affordable, Fully Customizable Platform",
    sub: "Sales, projects, people, stock, field teams, quality and accounts — joined up, and shaped around the way you already work. Affordable. Accessible. Fully customizable. Book a free consultation and we will show you it running on your own workflow.",
    subject: "ERP Enquiry",
    usecasePlaceholder: "What are you trying to fix? Quoting and sales, projects and job costing, field teams, stock, compliance records, or moving off spreadsheets…",
    submitLabel: "Book My Free Consultation",
    trustSignals: [
      "Affordable, accessible and fully customizable — built around your process, not the other way round",
      "One joined-up platform instead of disconnected tools that never agree with each other",
      "Every business app you need included — sales, CRM, projects, inventory, HR, accounts, field service and more",
      "Configured for your industry before you ever log in, then tailored further as you grow",
      "Your data stays yours: open export, documented structure, no lock-in",
      "Free consultation and a quote tailored to your region, team size and scope",
    ],
  },
  dt: {
    badge: "Asset Owner — Free Digital Twin Demo",
    title: "Schedule a Free 30-Min Digital Twin Demo for Your Asset",
    sub: "Affordable. Accessible. Fully Customizable. 3D visualisation of API 510 / 570 / 653 inspection data, thickness trends and damage mapping. ASNT Level III led. Free consultation + tailored quote on request.",
    subject: "Digital Twin Enquiry",
    usecasePlaceholder: "Which assets (tanks, vessels, piping circuits), where your inspection data lives today, and whether you want it standalone or inside the ERP…",
    submitLabel: "Schedule My Free DT Demo",
    trustSignals: [
      "Affordable, accessible, fully customizable",
      "API 510/570/653 inspection data + thickness trending",
      "ASNT NDT Level III led implementation",
      "Every reading bound to its CML on the 3D model",
      "Free consultation + tailored quote",
    ],
  },
  consulting: {
    badge: "Asset Owner — Free ASNT Level III Consulting Scoping",
    title: "Request a Free ASNT Level III Consulting Scoping Call",
    sub: "Affordable. Accessible. Fully Customizable. ASNT NDT Level III consulting: procedures, written practices, technique sheets, audits and report review, plus business consulting. Free consultation + tailored quote on request.",
    subject: "Consulting Enquiry",
    usecasePlaceholder: "API 510/570/653 audit prep, NDT procedure and technique sheet development, ASNT written practice authoring, code consulting, client audit preparation, Level III documentation…",
    submitLabel: "Request My Free Consulting Call",
    trustSignals: [
      "ASNT NDT Level III lead consultant",
      "Procedures / Audits / Written Practice — all in-house",
      "ISO 9001 and ISO 14001 certified",
      "On-site + remote + hybrid delivery models",
      "Free consultation + tailored quote on request",
    ],
  },
  training: {
    badge: "Inspector — Free Training Pathway Consultation",
    title: "Book Your Free Training Pathway Consultation",
    sub: "Affordable. Accessible. Fully Customizable. ASNT NDT Level III-led training under your SNT-TC-1A or CP-189 written practice. Tell us your method, level and location and we will map the route.",
    subject: "Training Enquiry",
    usecasePlaceholder: "ASNT Level I/II/III (UT/RT/MT/PT/VT/ET/PAUT/TOFD), SNT-TC-1A written practice development, ASNT Level III consulting…",
    submitLabel: "Book My Free Pathway Call",
    trustSignals: [
      "ASNT NDT Level III-led delivery",
      "Employer-based certification under SNT-TC-1A / CP-189",
      "On-site practicals at your facility, arranged with you",
      "Self-paced online theory with Level III Q&A",
      "Free consultation + tailored cert roadmap",
    ],
  },
  "3d-scanning": {
    badge: "Asset Owner — Free 3D Scanning Project Scoping",
    title: "Request a Free 3D Scanning Project Scoping Call",
    sub: "Affordable. Accessible. Fully Customizable. Survey-grade LiDAR + photogrammetry + drone capture. ASNT NDT Level III led. API 653 + 510 + ASME V code-aligned. Free consultation + tailored quote on request.",
    subject: "3D Scanning Enquiry",
    usecasePlaceholder: "Tank settlement (API 653), pressure-vessel deformation (API 510), as-built BIM (IFC + Revit + AutoCAD), FPSO drydock + classification, refinery turnaround pre-scoping, heritage scan…",
    submitLabel: "Request My Free 3D Scan Quote",
    trustSignals: [
      "Survey-grade LiDAR + photogrammetry + drone",
      "ASNT NDT Level III led every delivery",
      "Output: LAS, E57, RCP, RCS, Revit, IFC, AutoCAD",
      "We reply within one business day",
      "API code-aligned deliverables",
    ],
  },
  reporting: {
    badge: "Inspection Lead — Free Reporting Software Demo",
    title: "Get a Free Reporting Software Demo",
    sub: "Affordable. Accessible. Fully Customizable. Mobile + offline capture. API 510/570/653 and ASME V report templates. ASNT NDT Level III led. Free consultation + tailored quote on request.",
    subject: "Reporting Software Enquiry",
    usecasePlaceholder: "Methods you report (UT, PAUT, RT, MT…), how reports are made today, and how many technicians write them…",
    submitLabel: "Get My Free Reporting Demo",
    trustSignals: [
      "Mobile + offline-first field capture",
      "API 510/570/653 + ASME V report templates",
      "ASNT NDT Level III led implementation",
      "Custom format + multi-language support",
      "Free consultation + tailored quote",
    ],
  },
  lms: {
    badge: "Training Lead — Free Atlantis NDT LMS Demo",
    title: "Schedule a Free Atlantis NDT LMS Demo",
    sub: "Affordable. Accessible. Fully Customizable. SCORM + xAPI + Cmi5 content authoring. Multi-site + multi-language rollout. Free consultation + tailored quote on request.",
    subject: "LMS Enquiry",
    usecasePlaceholder: "Who you train (new hires, Level II recertification, a training centre), how many learners, and what you use today…",
    submitLabel: "Schedule My Free LMS Demo",
    trustSignals: [
      "Training records your written practice can rely on",
      "SCORM + xAPI + Cmi5 content authoring",
      "Multi-site + multi-tenant + on-prem options",
      "Native ATS / ERP / HRIS integration",
      "Free consultation + tailored quote",
    ],
  },
  academy: {
    badge: "Inspector — Free Atlantis NDT Academy Consultation",
    title: "Book Your Free Atlantis NDT Academy Consultation",
    sub: "Affordable. Accessible. Fully Customizable. ASNT SNT-TC-1A and CP-189 pathway curation, ASNT NDT Level III-led.",
    subject: "Academy Enquiry",
    usecasePlaceholder: "ASNT Level I/II/III pathway, recertification tracking, written practice alignment…",
    submitLabel: "Book My Free Academy Call",
    trustSignals: [
      "ASNT SNT-TC-1A and CP-189 pathway curation",
      "Recertification calendar tracked per technician",
      "Written practice and records audit-ready",
      "ASNT NDT Level III led delivery",
      "Online + on-site + hybrid models",
    ],
  },
  "practical-ndt": {
    badge: "Trainee or Working Tech — Free Practical NDT Demo",
    title: "Book a Free Practical NDT Simulator Demo",
    sub: "Affordable. Accessible. Fully Customizable. Immersive 3D skills practice for UT, PAUT, RT, MT, PT, VT, ET and TOFD — any skill level. Complements formal ASNT training; does not replace the certifying practical exam. Free consultation + tailored quote on request.",
    subject: "Practical NDT Enquiry",
    usecasePlaceholder: "New trainee skill-building, refresher practice between assignments, Level III scenario library for a team, supplementing an existing training program…",
    submitLabel: "Book My Free Simulator Demo",
    trustSignals: [
      "Immersive 3D, game-like practice environment",
      "UT, PAUT, RT, MT, PT, VT, ET, TOFD scenarios",
      "Three levels of assistance, guided to independent, trainee through Level III",
      "Complements ASNT SNT-TC-1A training — not a certification substitute",
      "Free consultation + tailored quote on request",
    ],
  },
  // 2026-11-07 maritime inspection section (/maritime): ship thickness measurement enquiries.
  // No class-approval claim here — the section states the IACS UR Z17 rule centrally (model.mjs).
  maritime: {
    badge: "Ship thickness measurement — quote on request",
    title: "Request a Ship Gauging Quote",
    sub: "Send the vessel name or IMO number, the class society, the survey due and the port. We reply with the scope, the mobilisation plan and a quote for that vessel.",
    subject: "Maritime inspection enquiry",
    usecasePlaceholder: "Vessel name / IMO, ship type, class society, survey due (annual, intermediate, renewal No. 3, CAP, owner's survey), port and dates, scope (hull, tanks, piping, scrubber)…",
    submitLabel: "Request a Quote",
    trustSignals: [
      "Teams mobilised from India to the vessel's port",
      "Responsible NDT Level III: ASNT Level III in UT, RT, MT, PT and VT",
      "Technicians certified under the company's SNT-TC-1A written practice",
      "Reports on the class thickness-measurement formats, with sketches",
      "ISO 9001 and ISO 14001 certified company",
      "Quote prepared for each vessel, survey and port",
    ],
  },
  // 2026-11-23 (owner: RBI as a remote service, /inspection/risk-based-inspection/*). Deliverables only: no named
  // credentials or software; fitness-for-service is not offered.
  rbi: {
    badge: "Risk-based inspection — proposal on request",
    title: "Request an RBI Proposal",
    sub: "Tell us the facility, the equipment in scope (pressure vessels, piping circuits, storage tanks), the codes or operator standard you work to and the inspection data you hold. RBI studies are delivered remotely.",
    subject: "Risk-based inspection enquiry",
    usecasePlaceholder: "Facility and country, equipment count (vessels, piping circuits, tanks), governing codes or operator RBI standard, existing RBI or inspection history, target dates…",
    submitLabel: "Request a Proposal",
    trustSignals: [
      "Delivered remotely from your drawings, data and inspection history",
      "Methodology to API RP 580 and API RP 581, or your operator's RBI standard",
      "Damage mechanisms reviewed against API 571",
      "Inspection plans your inspector of record can approve and execute",
      "UT, MT, PT and VT inspection in the USA to close data gaps",
      "ISO 9001 and ISO 14001 certified company",
    ],
  },
  // 2026-11-23 (owner: NDT report validation across US and Middle East cities, /report-validation/*). Independent review
  // of reports and digital inspection data the client sends; no pricing on these pages (buyers ask for scope and a quote).
  validation: {
    badge: "Independent report validation — quote on request",
    title: "Send a Report for Independent Review",
    sub: "Tell us what the report covers, the method, the code or procedure it was written to and what decision depends on it. Reviews are carried out remotely on the reports and digital inspection data you send. We reply within one business day with the scope and a quote.",
    subject: "NDT report validation enquiry",
    usecasePlaceholder: "Report type and method (PAUT, TOFD, CR/DR radiographs, eddy current tube data, UT thickness, MT/PT/VT), code or procedure, number of reports or welds, why you need the review (acceptance, rejection, dispute, acquisition)…",
    submitLabel: "Request a Review",
    trustSignals: [
      "Independent and impartial: we do not review work we performed",
      "Reviews in UT, RT, MT, PT and VT led by an ASNT NDT Level III in those methods",
      "Review team with nuclear, maritime, oil and gas and petrochemical backgrounds",
      "Raw digital inspection data opened, not only the PDF report",
      "Every finding tied to the clause, table or procedure step it rests on",
      "ISO 9001 and ISO 14001 certified company",
    ],
  },
  // 2026-11-14 (owner: more inspection leads, MT/PT/UT in the US): inspection pages had no form, only
  // /contact links (GA4, US, 28 days: 32 inspection landings → 2 key events). Shown mid-article on
  // method-city pages, state hubs and editorial inspection pages (src/data/lead-variant-2026-11.mjs).
  inspection: {
    badge: "NDT inspection — quote on request",
    title: "Request an Inspection Quote",
    sub: "Tell us the component and material, the method (MT, PT or UT), the code or specification and where the site is. We reply within one business day with the scope and a quote.",
    subject: "Inspection quote request",
    usecasePlaceholder: "Component and material, method (MT, PT, UT), code or spec (ASME, AWS D1.1, API 510/570/653), quantity, site address and timing…",
    submitLabel: "Request a Quote",
    trustSignals: [
      "Magnetic particle, liquid penetrant and ultrasonic inspection on site",
      "Technicians qualified under the company's ASNT SNT-TC-1A written practice",
      "Procedures and reports reviewed by an ASNT NDT Level III (UT, RT, MT, PT, VT)",
      "Reports name the procedure, equipment, calibration and acceptance criteria",
      "ISO 9001 and ISO 14001 certified company",
      "Quote prepared for each scope and site",
    ],
  },
} as const;

const BUSINESS_LINE: Record<Props["variant"], string> = {
  erp: "erp",
  dt: "digital-twins",
  consulting: "consulting",
  training: "training",
  "3d-scanning": "3d-scanning",
  reporting: "reporting",
  lms: "training",
  academy: "training",
  "practical-ndt": "practical-ndt",
  maritime: "inspection",
  inspection: "inspection",
  rbi: "inspection",
  validation: "consulting",
};

// 2026-10-09 sprint: lead_type per line, so the central business-event mapping
// (businessEventFor) and the [PIPELINE] subject tag route each enquiry correctly.
const LEAD_TYPE: Record<Props["variant"], string> = {
  erp: "erp_consultation",
  dt: "digital_twin_demo",
  consulting: "level3_consultation",
  training: "training_enquiry",
  "3d-scanning": "consultation",
  reporting: "reporting_software_demo",
  lms: "training_enquiry",
  academy: "training_enquiry",
  "practical-ndt": "ndt_simulation_demo",
  maritime: "rfq", // businessEventFor → inspection_rfq_submit
  inspection: "rfq", // businessEventFor → inspection_rfq_submit
  rbi: "rfq", // 2026-11-23: RBI enquiries count as inspection RFQs
  validation: "level3_consultation", // 2026-11-23: report validation → level3_consulting_enquiry
};
const STAGES = ["Ready to start, within this quarter", "Comparing options", "Just researching"];
/** Only training enquiries continue to the Microsoft Form (it asks methods, levels, headcount). */
const USES_MS_FORM = new Set<Props["variant"]>(["training", "academy", "lms"]);
const NEXT_STEP: Partial<Record<Props["variant"], { text: string; href: string; label: string }>> = {
  erp: { text: "While you wait, build your rollout plan in the configurator so the first call starts from it.", href: "/erp#erp-configurator", label: "Open the ERP configurator" },
  dt: { text: "While you wait, click through the sample digital twin report to see what your data would look like.", href: "/digital-twin-reporting#dt-preview", label: "Open the sample report" },
  reporting: { text: "While you wait, click through the sample digital twin report.", href: "/digital-twin-reporting#dt-preview", label: "Open the sample report" },
  "practical-ndt": { text: "While you wait, try the simplified A-scan demo.", href: "/practical-ndt#ut-demo", label: "Try the A-scan demo" },
  consulting: { text: "While you wait, the free written-practice template shows the structure we work to.", href: "/resources/ndt-written-practice-template", label: "Open the template" },
};

export default function EnquiryCaptureForm({ variant }: Props) {
  const c = COPY[variant];
  const submitting = useRef(false);
  const uid = "ecf" + useId().replace(/:/g, "");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [usecase, setUsecase] = useState("");
  const [message, setMessage] = useState("");
  const [stage, setStage] = useState("");
  // 2026-10-10 (CLAUDE.md §51, owner 90-day plan): training leads say who is buying and
  // where the trainees are, so the quote can be specific and individual vs corporate
  // enquiries are routed differently. Optional, training variants only.
  const isTraining = USES_MS_FORM.has(variant);
  const [buyer, setBuyer] = useState("");
  const [location, setLocation] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    // Honeypot: bots fill the hidden "atl_ref_check" field (not "website": browser autofill fills that name and real enquiries were dropped). Pretend success, send nothing.
    const hp = (e.currentTarget.elements.namedItem("atl_ref_check") as HTMLInputElement | null)?.value;
    if (hp) { trackEngagement("enquiry_spam_blocked", { form_id: `enquiry-${variant}` }); setStatus("sent"); return; }
    submitting.current = true;
    setStatus("sending");
    try {
      // 2026-09-30: delivery moved to the shared submitLead helper (EmailJS, then
      // the VPS /api/contact relay). generate_lead fires only after a provider
      // accepted the enquiry, with business_line / landing_page / lead_type.
      const result = await submitLead({
        name,
        email,
        company,
        subject: c.subject,
        formId: `enquiry-${variant}`,
        service: variant,
        businessLine: BUSINESS_LINE[variant],
        leadType: LEAD_TYPE[variant],
        stage,
        fields: {
          "Use case": usecase,
          Timeline: stage,
          ...(isTraining ? { "Buyer": buyer, "Trainee location": location } : {}),
          Message: message,
          Source: typeof window !== "undefined" ? window.location.pathname : "(unknown page)",
        },
      });
      trackAcceptedEnquiry(result.id, `enquiry-${variant}`, variant, result.method, result.analytics);
      setStatus("sent");
      setName(""); setEmail(""); setCompany(""); setUsecase(""); setMessage(""); setStage(""); setBuyer(""); setLocation("");
    } catch (err) {
      console.error("Enquiry delivery failed", err);
      trackEngagement("enquiry_delivery_failed", { form_id: `enquiry-${variant}` });
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  const color = variant === "erp" ? "amber" : "blue";

  return (
    <section className={`py-20 bg-gradient-to-b from-${color}-50 to-white`}>
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-10">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${color}-100 text-${color}-900 text-sm font-semibold mb-4`}>
            {c.badge}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{c.title}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{c.sub}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Why businesses choose Atlantis</h3>
            <ul className="space-y-3">
              {c.trustSignals.map((t, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-${color}-500 text-white flex items-center justify-center font-bold text-xs`}>✓</span>
                  <span className="text-foreground/80">{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              <strong>Led by Anoop Rayavarapu</strong> — founder, ASNT NDT Level III, with live deployments across the Americas, Europe, the Middle East, Africa and Asia-Pacific.
            </p>
          </div>

          {status === "sent" ? (
            <div role="status" aria-live="polite" className={`p-6 rounded-xl border-2 border-${color}-300 bg-white`}>
              {USES_MS_FORM.has(variant) ? (
                <>
                  <h3 className="text-2xl font-bold mb-3 text-green-700">Got it — one more step</h3>
                  <p className="text-muted-foreground mb-4">
                    Thanks for reaching out. So we can quote accurately and call you prepared, please complete the short enrolment and requirements form — it takes a couple of minutes and tells us methods, levels, headcount and timing.
                  </p>
                  <a
                    href={MS_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-5 py-3 rounded-lg bg-green-700 text-white font-semibold hover:bg-green-800 transition-colors"
                  >
                    Complete your enquiry form →
                  </a>
                  <p className="text-sm text-muted-foreground mt-4">
                    Prefer to talk first? A consultant will call you either way — the form simply means the first call is a useful one.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-bold mb-3 text-green-700">Thanks, we have your enquiry</h3>
                  <p className="text-muted-foreground mb-4">
                    We reply within one business day from info@atlantisndt.com. Reply to that email with anything you would like us to see before the call.
                  </p>
                  {NEXT_STEP[variant] && (
                    <p className="text-muted-foreground">
                      {NEXT_STEP[variant]!.text}{" "}
                      <a href={NEXT_STEP[variant]!.href} className="font-semibold text-primary underline">{NEXT_STEP[variant]!.label} →</a>
                    </p>
                  )}
                </>
              )}
            </div>
          ) : (
            // 2026-09-30: every field is named and the form POSTs to a mailto: action,
            // so a hydration failure still delivers instead of a silent GET to this page.
            <form
              onSubmit={onSubmit}
              method="post"
              action={mailtoAction(c.subject)}
              encType="text/plain"
              name={`enquiry-${variant}`}
              className={`p-6 rounded-xl border-2 border-${color}-200 bg-white space-y-4`}
            >
              <input type="hidden" name="form_id" value={`enquiry-${variant}`} />
              <input type="hidden" name="business_line" value={BUSINESS_LINE[variant]} />
              <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor={`${uid}-website`}>Leave this field empty</label>
                <input id={`${uid}-website`} name="atl_ref_check" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>
              <div>
                <label htmlFor={`${uid}-name`} className="block text-sm font-semibold mb-1">Your name *</label>
                <input id={`${uid}-name`} name="name" autoComplete="name" required value={name} onChange={e => setName(e.target.value)} type="text" className={`w-full px-3 py-2 rounded-md border border-${color}-200 focus:border-${color}-500 outline-none`} placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor={`${uid}-email`} className="block text-sm font-semibold mb-1">Work email *</label>
                <input id={`${uid}-email`} name="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} type="email" className={`w-full px-3 py-2 rounded-md border border-${color}-200 focus:border-${color}-500 outline-none`} placeholder="you@yourcompany.com" />
              </div>
              <div>
                <label htmlFor={`${uid}-company`} className="block text-sm font-semibold mb-1">{isTraining ? "Company (optional for individuals)" : "Company *"}</label>
                <input id={`${uid}-company`} name="company" autoComplete="organization" required={!isTraining} value={company} onChange={e => setCompany(e.target.value)} type="text" className={`w-full px-3 py-2 rounded-md border border-${color}-200 focus:border-${color}-500 outline-none`} placeholder="Your company" />
              </div>
              {isTraining && (
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`${uid}-buyer`} className="block text-sm font-semibold mb-1">Who is the training for?</label>
                    <select id={`${uid}-buyer`} name="buyer" value={buyer} onChange={e => setBuyer(e.target.value)} className={`w-full px-3 py-2 rounded-md border border-${color}-200 focus:border-${color}-500 outline-none bg-white`}>
                      <option value="">Choose (optional)</option>
                      <option value="Individual (paying myself)">Me, paying myself</option>
                      <option value="Employer (training staff)">My company's staff</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`${uid}-location`} className="block text-sm font-semibold mb-1">Where are the trainees?</label>
                    <input id={`${uid}-location`} name="trainee_location" value={location} onChange={e => setLocation(e.target.value)} type="text" className={`w-full px-3 py-2 rounded-md border border-${color}-200 focus:border-${color}-500 outline-none`} placeholder="City, state or country" />
                  </div>
                </div>
              )}
              <div>
                <label htmlFor={`${uid}-usecase`} className="block text-sm font-semibold mb-1">{isTraining ? "Course needed" : "Use case"}</label>
                <input id={`${uid}-usecase`} name="usecase" value={usecase} onChange={e => setUsecase(e.target.value)} type="text" className={`w-full px-3 py-2 rounded-md border border-${color}-200 focus:border-${color}-500 outline-none`} placeholder={c.usecasePlaceholder} />
              </div>
              <div>
                <label htmlFor={`${uid}-stage`} className="block text-sm font-semibold mb-1">Timeline</label>
                <select id={`${uid}-stage`} name="timeline" value={stage} onChange={e => setStage(e.target.value)} className={`w-full px-3 py-2 rounded-md border border-${color}-200 focus:border-${color}-500 outline-none bg-white`}>
                  <option value="">Choose (optional)</option>
                  {STAGES.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor={`${uid}-message`} className="block text-sm font-semibold mb-1">Anything else?</label>
                <textarea id={`${uid}-message`} name="message" value={message} onChange={e => setMessage(e.target.value)} rows={3} className={`w-full px-3 py-2 rounded-md border border-${color}-200 focus:border-${color}-500 outline-none`} placeholder="Where you are based, roughly how big the team is, what you use today, and when you would like to move…" />
              </div>
              <button type="submit" disabled={status === "sending"} className={`w-full px-6 py-3 rounded-lg bg-${color}-600 text-white font-semibold hover:bg-${color}-500 transition disabled:opacity-60`}>
                {status === "sending" ? "Sending…" : c.submitLabel}
              </button>
              {status === "error" && (
                <p className="text-sm text-red-600">
                  Something went wrong. Email us directly:{" "}
                  <a href="mailto:info@atlantisndt.com" className={`underline text-${color}-700`}>info@atlantisndt.com</a>
                </p>
              )}
              <p className="text-xs text-muted-foreground text-center">
                Free consultation and a tailored quote. Pricing depends on your region, team size and scope — tell us the shape of it and we will come back with a figure that fits.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
