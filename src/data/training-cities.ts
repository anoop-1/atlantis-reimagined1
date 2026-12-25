/**
 * NDT Training City Profiles
 * ────────────────────────────────────────────
 * Per-city data powering /ndt-training-{slug} pages built on TrainingLocationPage.
 * Every entry MUST have:
 *  - At least 2 real local employers (refineries, fabricators, inspection contractors)
 *  - A realistic salary band in local currency + USD reference
 *  - Cert body appropriate for the region (ASNT, PCN, CSWIP, ISO 9712, ABENDI, etc.)
 *  - At least 1 real exam center (PCN/ASNT/CSWIP/local body authorised)
 *  - Geo coords for LocalBusiness schema
 *
 * Adding a new city is a 4-step change:
 *   1. Add an entry to TRAINING_CITY_PROFILES
 *   2. Create src/pages/ndt-training-{slug}.tsx exporting <TrainingLocationPage {...profile} />
 *   3. Register the route in src/App.tsx
 *   4. Add the slug to scripts/prerender.mjs trainingExpansionCities
 */

export type CertBody =
  | "ASNT"
  | "PCN"
  | "CSWIP"
  | "ISO 9712"
  | "ABENDI"
  | "SNQC"
  | "CONOCER"
  | "CGSB"
  | "AINDT"
  | "ISNT"
  | "SAEP"
  | "BNSP"
  | "COFREND"
  | "SAIW";

export interface SalaryBand {
  currency: string;        // local currency symbol/code e.g. "AED", "USD", "INR"
  levelI: string;          // e.g. "AED 5,000–8,000/month"
  levelII: string;
  levelIII: string;
  usdReference: string;    // approximate USD reference range for Level II
}

export interface ExamCenter {
  name: string;            // e.g. "Bureau Veritas Dubai"
  bodies: CertBody[];      // which authorities they administer
}

export interface InstructorBio {
  name: string;
  cert: string;           // e.g. "ASNT Level III (UT/RT/MT/PT)"
  experience: string;     // e.g. "22 years"
}

export interface UpcomingCohort {
  /** ISO offset from "today" in days — page renders date = today + offsetDays */
  offsetDays: number;
  /** Course name e.g. "UT Level II — 5-day intensive" */
  courseLabel: string;
  format: "Classroom" | "Hybrid" | "Online" | "Onsite";
}

export interface SiblingTrainingCity {
  /** Slug only — link rendered as /ndt-training-{slug} */
  slug: string;
  label: string;          // display label
}

export interface TrainingCityProfile {
  /** URL slug — e.g. "abu-dhabi", "stavanger" */
  slug: string;
  /** Display city name — e.g. "Abu Dhabi", "Stavanger" */
  city: string;
  /** ISO country code or region label — e.g. "UAE", "Norway", "USA" */
  country: string;
  /** Latitude for LocalBusiness schema */
  lat: number;
  /** Longitude for LocalBusiness schema */
  lng: number;
  /** 3-4 sentence local context paragraph naming real local employers + industry */
  localContext: string;
  /** Primary certification body for the region */
  primaryCert: CertBody;
  /** Secondary certification body */
  secondaryCert?: CertBody;
  /** Other commonly-accepted certifications in this market */
  otherCerts: CertBody[];
  /** 1-2 sentence explanation of WHY this cert mix is most common locally */
  certPathwayNote: string;
  /** Salary band specific to this city */
  salary: SalaryBand;
  /** Real local exam / test centers */
  examCenters: ExamCenter[];
  /** 4-5 closest sibling training cities for internal linking */
  siblings: SiblingTrainingCity[];
  /** Indicator: is this a country/region page rather than city */
  isCountry?: boolean;
}

// ─── Atlantis instructor roster (shared across all city pages) ───────────────
export const ATLANTIS_INSTRUCTORS: InstructorBio[] = [
  // 2026-09-29: the roster previously listed three invented faculty with
  // years of experience. Atlantis training is led by one named instructor.
  {
    name: "Anoop Rayavarapu",
    cert: "ASNT NDT Level III — Founder, Atlantis NDT",
    experience: "",
  },
];

// ─── COUNTRY-LEVEL ARCHETYPES (used by both city + country pages) ────────────
const USA_OG_SIBLINGS: SiblingTrainingCity[] = [
  { slug: "houston", label: "Houston" },
  { slug: "new-orleans", label: "New Orleans" },
  { slug: "dallas", label: "Dallas" },
  { slug: "beaumont", label: "Beaumont" },
  { slug: "baton-rouge", label: "Baton Rouge" },
];

const GCC_SIBLINGS: SiblingTrainingCity[] = [
  { slug: "dubai", label: "Dubai" },
  { slug: "abu-dhabi", label: "Abu Dhabi" },
  { slug: "saudi-arabia", label: "Saudi Arabia" },
  { slug: "doha", label: "Doha" },
  { slug: "muscat", label: "Muscat" },
];

const INDIA_SIBLINGS: SiblingTrainingCity[] = [
  { slug: "mumbai", label: "Mumbai" },
  { slug: "chennai", label: "Chennai" },
  { slug: "bangalore", label: "Bangalore" },
  { slug: "delhi", label: "Delhi" },
  { slug: "kochi", label: "Kochi" },
];

const UK_NORTH_EU_SIBLINGS: SiblingTrainingCity[] = [
  { slug: "london", label: "London" },
  { slug: "glasgow", label: "Glasgow" },
  { slug: "edinburgh", label: "Edinburgh" },
  { slug: "stavanger", label: "Stavanger" },
  { slug: "rotterdam", label: "Rotterdam" },
];

const CANADA_SIBLINGS: SiblingTrainingCity[] = [
  { slug: "calgary", label: "Calgary" },
  { slug: "edmonton", label: "Edmonton" },
  { slug: "fort-mcmurray", label: "Fort McMurray" },
  { slug: "montreal", label: "Montreal" },
  { slug: "halifax", label: "Halifax" },
  { slug: "vancouver", label: "Vancouver" },
  { slug: "winnipeg", label: "Winnipeg" },
  { slug: "sarnia", label: "Sarnia" },
  { slug: "saint-john", label: "Saint John" },
];

const AUSTRALIA_SIBLINGS: SiblingTrainingCity[] = [
  { slug: "perth", label: "Perth" },
  { slug: "brisbane", label: "Brisbane" },
  { slug: "melbourne", label: "Melbourne" },
  { slug: "sydney", label: "Sydney" },
];

const CHINA_SIBLINGS: SiblingTrainingCity[] = [
  { slug: "shanghai", label: "Shanghai" },
  { slug: "beijing", label: "Beijing" },
  { slug: "shenzhen", label: "Shenzhen" },
  { slug: "guangzhou", label: "Guangzhou" },
  { slug: "tianjin", label: "Tianjin" },
  { slug: "qingdao", label: "Qingdao" },
];

const SE_ASIA_SIBLINGS: SiblingTrainingCity[] = [
  { slug: "singapore", label: "Singapore" },
  { slug: "kuala-lumpur", label: "Kuala Lumpur" },
  { slug: "jakarta", label: "Jakarta" },
  { slug: "ho-chi-minh", label: "Ho Chi Minh City" },
];

// ─── CITY PROFILES (~80 cities + ~10 country pages) ──────────────────────────
export const TRAINING_CITY_PROFILES: TrainingCityProfile[] = [
  // ──────── UAE & GCC (City-level) ────────────────────────────────
  {
    slug: "abu-dhabi",
    city: "Abu Dhabi",
    country: "UAE",
    lat: 24.4539, lng: 54.3773,
    localContext:
      "Abu Dhabi is the upstream and downstream nerve centre of the UAE, home to ADNOC Onshore, ADNOC Offshore, ADNOC Refining (Ruwais) and ADNOC Gas. Petrofac, Tecnimont, Bureau Veritas, TUV Rheinland and SGS run continuous NDT crews across Habshan, Bab and Ruwais, while Borouge runs Asia-Pacific's largest polyolefins complex at Ruwais West.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP", "SAEP"],
    certPathwayNote:
      "ADNOC and its tier-1 contractors accept ASNT SNT-TC-1A as default. European EPCs (Saipem, Tecnimont) prefer PCN or ISO 9712. CSWIP 3.1 is mandatory for welding inspector roles on most ADNOC LSTK packages.",
    salary: {
      currency: "AED",
      levelI: "AED 5,000–8,000/month (tax-free)",
      levelII: "AED 9,000–16,000/month (tax-free)",
      levelIII: "AED 18,000–32,000/month (tax-free)",
      usdReference: "USD 2,450–4,350 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Abu Dhabi (Mussafah)", bodies: ["ASNT", "ISO 9712", "PCN"] },
      { name: "TUV Rheinland Abu Dhabi", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ Velosi Abu Dhabi", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "dammam",
    city: "Dammam",
    country: "Saudi Arabia",
    lat: 26.4207, lng: 50.0888,
    localContext:
      "Dammam is the heart of Saudi Arabia's Eastern Province oil & gas economy, just north of Saudi Aramco's headquarters in Dhahran. Major employers include Saudi Aramco, SABIC (Petrokemya, Saudi Kayan), Schlumberger, Halliburton, Baker Hughes and a deep bench of national NDT contractors (NESMA, Al-Tuwairqi, Zamil Steel). Dammam port also feeds offshore work in the Arabian Gulf.",
    primaryCert: "ASNT",
    secondaryCert: "SAEP",
    otherCerts: ["ISO 9712", "CSWIP", "PCN"],
    certPathwayNote:
      "Saudi Aramco contractor work requires SAEP-1112 compliance which references ASNT SNT-TC-1A as the basis for personnel qualification. ISO 9712 is increasingly accepted on SABIC and Sadara projects.",
    salary: {
      currency: "SAR",
      levelI: "SAR 5,000–7,500/month (tax-free)",
      levelII: "SAR 8,500–15,000/month (tax-free)",
      levelIII: "SAR 18,000–32,000/month (tax-free)",
      usdReference: "USD 2,250–4,000 (Level II take-home)",
    },
    examCenters: [
      { name: "Saudi Aramco Industrial Training Centre, Dhahran", bodies: ["ASNT", "SAEP"] },
      { name: "TUV Middle East Al-Khobar", bodies: ["ASNT", "ISO 9712", "PCN"] },
      { name: "Bureau Veritas Al-Khobar", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "saudi-arabia", label: "Saudi Arabia" },
      { slug: "jubail", label: "Jubail" },
      { slug: "yanbu", label: "Yanbu" },
      { slug: "manama", label: "Manama" },
      { slug: "dubai", label: "Dubai" },
    ],
  },
  {
    slug: "jubail",
    city: "Jubail",
    country: "Saudi Arabia",
    lat: 27.0046, lng: 49.6580,
    localContext:
      "Jubail Industrial City is one of the world's largest petrochemical complexes. Major operators include SABIC affiliates (PetroKemya, SAFCO, Saudi Kayan, Yansab), Sadara (Aramco/Dow JV), SATORP refinery and dozens of EPC contractors during turnarounds — Petrofac, Tecnimont, Sinopec Engineering, and L&T. Every shutdown cycle absorbs hundreds of mobile NDT technicians.",
    primaryCert: "ASNT",
    secondaryCert: "SAEP",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "Jubail contractor packages cite SAEP-1112 + SAES-W-012 + Saudi Aramco 175 series specifications. ASNT Level II is the practical entry ticket; CSWIP 3.1 is required for any welding inspection role.",
    salary: {
      currency: "SAR",
      levelI: "SAR 5,500–8,000/month (plus camp + transport)",
      levelII: "SAR 9,000–16,000/month (plus benefits)",
      levelIII: "SAR 20,000–35,000/month (plus benefits)",
      usdReference: "USD 2,400–4,250 (Level II take-home)",
    },
    examCenters: [
      { name: "Saudi Aramco Jubail Training Center", bodies: ["ASNT", "SAEP"] },
      { name: "TUV NORD Saudi Arabia (Jubail branch)", bodies: ["ASNT", "ISO 9712"] },
      { name: "Velosi Jubail", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: [
      { slug: "saudi-arabia", label: "Saudi Arabia" },
      { slug: "dammam", label: "Dammam" },
      { slug: "yanbu", label: "Yanbu" },
      { slug: "manama", label: "Manama" },
      { slug: "kuwait", label: "Kuwait" },
    ],
  },
  {
    slug: "yanbu",
    city: "Yanbu",
    country: "Saudi Arabia",
    lat: 24.0233, lng: 38.1880,
    localContext:
      "Yanbu Industrial City on the Red Sea is Saudi Arabia's western oil & gas hub — home to Saudi Aramco's Yanbu Refinery, YASREF (Aramco/Sinopec JV), Petro Rabigh, and the SABIC Yanbu petrochemical complex (Yanpet, Yansab west of Jeddah). Continuous turnarounds drive demand for ASNT-certified UT, RT, PAUT and AUT technicians.",
    primaryCert: "ASNT",
    secondaryCert: "SAEP",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "All Saudi Aramco facilities in Yanbu apply SAEP-1112 personnel qualification — ASNT SNT-TC-1A is the recognised compliance basis. Yanbu also has growing renewables and NEOM-region adjacent project work that increasingly accepts ISO 9712.",
    salary: {
      currency: "SAR",
      levelI: "SAR 5,500–8,000/month",
      levelII: "SAR 9,000–16,000/month",
      levelIII: "SAR 19,000–34,000/month",
      usdReference: "USD 2,400–4,250 (Level II take-home)",
    },
    examCenters: [
      { name: "Saudi Aramco Yanbu Training Center", bodies: ["ASNT", "SAEP"] },
      { name: "Velosi Yanbu", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: [
      { slug: "saudi-arabia", label: "Saudi Arabia" },
      { slug: "jubail", label: "Jubail" },
      { slug: "dammam", label: "Dammam" },
      { slug: "dubai", label: "Dubai" },
      { slug: "kuwait", label: "Kuwait" },
    ],
  },
  {
    slug: "sharjah",
    city: "Sharjah",
    country: "UAE",
    lat: 25.3463, lng: 55.4209,
    localContext:
      "Sharjah hosts a dense cluster of fabrication yards, valve manufacturers and oilfield service shops along the Hamriyah Free Zone — Lamprell (jack-up rigs), Petrofac fabrication, Drydocks-related contractors, and dozens of stockyards supplying ADNOC. Hamriyah is also home to large pressure-vessel and skid fabricators serving GCC EPCs.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Fabrication yards in Sharjah follow client specs — usually ASNT for US-affiliated owners and PCN/CSWIP for UK and Norwegian operators. CSWIP 3.1 dominates welding inspector hiring.",
    salary: {
      currency: "AED",
      levelI: "AED 4,800–7,500/month (tax-free)",
      levelII: "AED 8,500–15,000/month (tax-free)",
      levelIII: "AED 17,000–30,000/month (tax-free)",
      usdReference: "USD 2,300–4,100 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Sharjah", bodies: ["ASNT", "ISO 9712"] },
      { name: "Lloyd's Register Sharjah", bodies: ["PCN", "CSWIP"] },
      { name: "TUV Rheinland Sharjah", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "ras-al-khaimah",
    city: "Ras Al Khaimah",
    country: "UAE",
    lat: 25.7895, lng: 55.9432,
    localContext:
      "Ras Al Khaimah (RAK) is the UAE's industrial cement and ceramics hub, also hosting RAK Gas operations, Stevin Rock quarries, Julphar Pharmaceuticals and an expanding fabrication base supplying ADNOC and DEWA projects. NDT demand mixes plant-side weld inspection with imported pipe and pressure-vessel acceptance.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "RAK fabrication and gas operations align with ADNOC standards — ASNT primary, ISO 9712 secondary, with CSWIP for European-spec packages.",
    salary: {
      currency: "AED",
      levelI: "AED 4,500–7,000/month (tax-free)",
      levelII: "AED 8,000–14,000/month (tax-free)",
      levelIII: "AED 16,000–28,000/month (tax-free)",
      usdReference: "USD 2,180–3,800 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Northern Emirates (RAK)", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ Velosi RAK", bodies: ["ASNT", "PCN"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "manama",
    city: "Manama",
    country: "Bahrain",
    lat: 26.2285, lng: 50.5860,
    localContext:
      "Manama hosts Bapco's Sitra refinery (now post-modernisation), GPIC fertilisers, Alba aluminium smelter (one of the world's largest) and the Tatweer Petroleum joint venture operating the onshore Bahrain Field. Eastern province contractors crew freely between Bahrain and Saudi Arabia via the King Fahd Causeway.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP", "SAEP"],
    certPathwayNote:
      "Bapco, GPIC and Alba accept ASNT SNT-TC-1A as the baseline standard. Saudi Aramco SAEP-1112 is honoured for cross-border crews. CSWIP for welding inspection on Bapco modernisation packages is common.",
    salary: {
      currency: "BHD",
      levelI: "BHD 500–800/month (tax-free)",
      levelII: "BHD 900–1,600/month (tax-free)",
      levelIII: "BHD 1,800–3,200/month (tax-free)",
      usdReference: "USD 2,400–4,250 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Bahrain", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV Middle East Bahrain", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "muscat",
    city: "Muscat",
    country: "Oman",
    lat: 23.5859, lng: 58.4059,
    localContext:
      "Muscat anchors Oman's hydrocarbon economy — PDO (Petroleum Development Oman), OQ, Oman LNG (Qalhat), Daleel Petroleum and BP Oman Khazzan tight gas. The Sohar–Duqm corridor adds refining, steel (Jindal Shadeed) and orient-port fabrication work feeding NDT demand year-round.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "PDO contractor specifications (SP-1191 series) align with ASNT SNT-TC-1A. ISO 9712 is broadly accepted on Oman LNG and OQ projects, while PCN appears on UK/EU-led EPC packages.",
    salary: {
      currency: "OMR",
      levelI: "OMR 400–650/month (tax-free)",
      levelII: "OMR 750–1,400/month (tax-free)",
      levelIII: "OMR 1,500–2,800/month (tax-free)",
      usdReference: "USD 1,950–3,650 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Muscat", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV Middle East Muscat", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "sohar",
    city: "Sohar",
    country: "Oman",
    lat: 24.3433, lng: 56.7459,
    localContext:
      "Sohar Industrial Port is Oman's heavy-industry cluster — OQ Sohar refinery, Vale pelletising plant, Jindal Shadeed steel and the Liwa Plastics complex. The port is also one of the Middle East's largest aluminium and steel reception terminals, generating continuous weld inspection and pressure-vessel NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "OQ and Sohar Port operators follow the same SP-1191 / ASNT-aligned framework as PDO. CSWIP is mandatory for welding inspector roles at Jindal Shadeed and OQ fabrication.",
    salary: {
      currency: "OMR",
      levelI: "OMR 380–620/month",
      levelII: "OMR 720–1,350/month",
      levelIII: "OMR 1,450–2,700/month",
      usdReference: "USD 1,870–3,500 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Sohar", bodies: ["ASNT", "ISO 9712"] },
      { name: "Lloyd's Register Sohar", bodies: ["PCN", "CSWIP"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "kuwait",
    city: "Kuwait City",
    country: "Kuwait",
    lat: 29.3759, lng: 47.9774,
    localContext:
      "Kuwait City sits at the centre of KOC's upstream operations, KNPC's three refineries (Mina Abdullah, Mina Al-Ahmadi, Shuaiba post-Clean Fuels), and PIC petrochemicals. The Al-Zour Refinery — one of the world's largest greenfield refineries — continues to expand turnaround and inspection scopes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "KOC and KNPC accept ASNT SNT-TC-1A as the basis for personnel qualification. PCN dominates on UK-led EPC contracts (Petrofac, Wood). CSWIP 3.1 is the welding inspector standard.",
    salary: {
      currency: "KWD",
      levelI: "KWD 380–600/month (tax-free)",
      levelII: "KWD 700–1,300/month (tax-free)",
      levelIII: "KWD 1,400–2,600/month (tax-free)",
      usdReference: "USD 2,280–4,250 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Kuwait", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV NORD Kuwait", bodies: ["ASNT", "ISO 9712"] },
      { name: "Velosi Kuwait", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "qatar",
    city: "Doha",
    country: "Qatar",
    lat: 25.2854, lng: 51.5310,
    localContext:
      "Doha is the QatarEnergy capital. The North Field expansion (NFE + NFS) will lift LNG output from 77 to 142 MTPA by 2030, creating one of the world's largest single-country inspection demand surges. QatarEnergy LNG (formerly Qatargas), Qapco, QAFAC, and major contractors (McDermott, Chiyoda, Hyundai E&C, Tecnicas Reunidas) all run continuous NDT crews.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "QatarEnergy contractor specifications cite ASNT SNT-TC-1A and ISO 9712 interchangeably. CSWIP 3.1 is the de-facto welding inspection standard on NFE EPC packages.",
    salary: {
      currency: "QAR",
      levelI: "QAR 5,500–9,000/month (tax-free)",
      levelII: "QAR 10,000–18,000/month (tax-free)",
      levelIII: "QAR 20,000–35,000/month (tax-free)",
      usdReference: "USD 2,750–4,950 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Doha", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV NORD Qatar", bodies: ["ASNT", "ISO 9712"] },
      { name: "QatarEnergy CP Examination Centre", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: GCC_SIBLINGS,
  },

  // ──────── USA Cities ────────────────────────────────────────────
  {
    slug: "anchorage",
    city: "Anchorage",
    country: "USA",
    lat: 61.2181, lng: -149.9003,
    localContext:
      "Anchorage is the inspection hub for Alaska's oil & gas industry — ConocoPhillips Alaska (Kuparuk, Willow), Hilcorp Alaska, BP Alaska legacy assets, and the Trans-Alaska Pipeline System operated by Alyeska Pipeline. Cold-environment UT, AUT and pipeline integrity work dominate, with significant API 570/653 demand on North Slope facilities.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Alaska oil & gas operators follow ASNT SNT-TC-1A as the personnel qualification basis. API 570 / 653 inspector certifications are mandatory for in-service piping and tank inspection on the North Slope.",
    salary: {
      currency: "USD",
      levelI: "USD 55,000–72,000/year",
      levelII: "USD 75,000–115,000/year (rotational North Slope premium)",
      levelIII: "USD 130,000–185,000/year",
      usdReference: "USD 75,000–115,000",
    },
    examCenters: [
      { name: "Acuren Anchorage (Mistras affiliate region)", bodies: ["ASNT"] },
      { name: "MISTRAS Group Anchorage Office", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "denver", label: "Denver" },
      { slug: "seattle", label: "Seattle" },
      { slug: "calgary", label: "Calgary" },
      { slug: "fort-mcmurray", label: "Fort McMurray" },
    ],
  },
  {
    slug: "austin",
    city: "Austin",
    country: "USA",
    lat: 30.2672, lng: -97.7431,
    localContext:
      "Austin is increasingly a high-tech and semiconductor manufacturing hub — Samsung Austin Semiconductor, Tesla Gigafactory Texas, NXP, and a growing additive-manufacturing cluster. While not a refining city, Austin-based NDT work focuses on aerospace and defense supply-chain work, semiconductor process piping, and structural inspection for major construction.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "ASNT SNT-TC-1A is the dominant cert for Austin's aerospace and high-tech manufacturing. Texas-based oil & gas contractors crossing into Austin also require API 510/570/653 for in-service work.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–62,000/year",
      levelII: "USD 65,000–90,000/year",
      levelIII: "USD 105,000–155,000/year",
      usdReference: "USD 65,000–90,000",
    },
    examCenters: [
      { name: "Acuren Austin", bodies: ["ASNT"] },
      { name: "Applus+ RTD Austin", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "dallas", label: "Dallas" },
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "san-diego", label: "San Diego" },
      { slug: "corpus-christi", label: "Corpus Christi" },
    ],
  },
  {
    slug: "baton-rouge",
    city: "Baton Rouge",
    country: "USA",
    lat: 30.4515, lng: -91.1871,
    localContext:
      "Baton Rouge is the largest refining centre on the Mississippi River — ExxonMobil Baton Rouge Refinery (one of the largest in the US), ExxonMobil Chemical Plant, Shell Geismar, BASF, Dow Plaquemine. The Louisiana petrochemical corridor employs thousands of API-certified inspectors and NDT technicians.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Louisiana refining operators use ASNT SNT-TC-1A across personnel qualification, with API 510 / 570 / 653 as the in-service inspector pathway. Mistras, Acuren, Team Industrial Services and IEM all maintain large NDT crews in Baton Rouge.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–58,000/year",
      levelII: "USD 62,000–88,000/year (turnaround premium)",
      levelIII: "USD 105,000–155,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Acuren Baton Rouge", bodies: ["ASNT"] },
      { name: "MISTRAS Group Baton Rouge", bodies: ["ASNT"] },
      { name: "Team Industrial Services Baton Rouge", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "lake-charles", label: "Lake Charles" },
      { slug: "houston", label: "Houston" },
      { slug: "beaumont", label: "Beaumont" },
      { slug: "mobile", label: "Mobile" },
    ],
  },
  {
    slug: "beaumont",
    city: "Beaumont",
    country: "USA",
    lat: 30.0860, lng: -94.1018,
    localContext:
      "Beaumont and the wider Sabine-Neches industrial corridor host ExxonMobil Beaumont Refinery (the largest in the US after the Beaumont expansion), Motiva Port Arthur (the single largest US refinery by capacity), TotalEnergies Port Arthur, and Valero. Every turnaround at one of these plants pulls hundreds of mobile NDT technicians from across Texas and Louisiana.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "The Sabine-Neches refining corridor runs on ASNT SNT-TC-1A. API 510/570/653 inspector certifications are essential for in-service piping, vessel and tank work. CSWIP 3.1 is widely accepted for fabrication-side welding inspection.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–92,000/year (turnaround OT can push past $130K)",
      levelIII: "USD 105,000–160,000/year",
      usdReference: "USD 62,000–92,000",
    },
    examCenters: [
      { name: "Acuren Beaumont", bodies: ["ASNT"] },
      { name: "MISTRAS Group Beaumont/Port Arthur", bodies: ["ASNT"] },
      { name: "Applus+ Beaumont", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "lake-charles", label: "Lake Charles" },
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "corpus-christi", label: "Corpus Christi" },
    ],
  },
  {
    slug: "cincinnati",
    city: "Cincinnati",
    country: "USA",
    lat: 39.1031, lng: -84.5120,
    localContext:
      "Cincinnati anchors the Ohio Valley manufacturing belt — GE Aviation (the world's largest commercial-engine maker, HQ in Evendale), Procter & Gamble, Cincinnati Milacron tool & die, AK Steel. Aerospace NDT (Nadcap AC7114) drives Level II/III demand, supplemented by petrochemical work along the Ohio River.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Cincinnati employers certify technicians under their own written practice. The jet-engine supply chain follows the personnel standard its customers' purchase orders name, with Nadcap audits common; refining, chemical and structural work runs on ASNT SNT-TC-1A. ASNT certification remains the foundation most technicians start from.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–88,000/year",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 64,000–88,000",
    },
    examCenters: [
      { name: "Acuren Cincinnati", bodies: ["ASNT"] },
      { name: "MISTRAS Group Cincinnati", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "cleveland", label: "Cleveland" },
      { slug: "detroit", label: "Detroit" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "kansas-city", label: "Kansas City" },
    ],
  },
  {
    slug: "cleveland",
    city: "Cleveland",
    country: "USA",
    lat: 41.4993, lng: -81.6944,
    localContext:
      "Cleveland is the manufacturing core of northeast Ohio — Cleveland-Cliffs (steel), Sherwin-Williams, Eaton Corporation, NASA Glenn Research Center, and Lincoln Electric (one of the world's largest welding equipment makers). Steel mills and fabrication shops generate dense Level II UT/MT/PT and PAUT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Steel and heavy-equipment manufacturing in Cleveland defaults to ASNT SNT-TC-1A. AWS CWI (Certified Welding Inspector) is the dominant welding inspection credential, complementing ASNT for fabrication.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Acuren Cleveland", bodies: ["ASNT"] },
      { name: "MISTRAS Group Cleveland", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "detroit", label: "Detroit" },
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "milwaukee", label: "Milwaukee" },
    ],
  },
  {
    slug: "corpus-christi",
    city: "Corpus Christi",
    country: "USA",
    lat: 27.8006, lng: -97.3964,
    localContext:
      "Corpus Christi is the largest US crude oil export port and a major refining centre — Citgo, Flint Hills Resources, Valero Refining (Bill Greehey + Three Rivers), Cheniere Energy Corpus Christi LNG, and ExxonMobil's Gulf Coast Growth Ventures (with Saudi Basic Industries) at Gregory. Continuous LNG construction and refinery turnarounds drive enormous NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Texas Gulf Coast refining and LNG construction runs on ASNT SNT-TC-1A and API 510 / 570 / 653. CSWIP 3.1 is widely accepted at LNG EPC sites led by Bechtel and McDermott.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–60,000/year",
      levelII: "USD 64,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 64,000–92,000",
    },
    examCenters: [
      { name: "Acuren Corpus Christi", bodies: ["ASNT"] },
      { name: "MISTRAS Group Corpus Christi", bodies: ["ASNT"] },
      { name: "Applus+ RTD Corpus Christi", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "beaumont", label: "Beaumont" },
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "lake-charles", label: "Lake Charles" },
    ],
  },
  {
    slug: "detroit",
    city: "Detroit",
    country: "USA",
    lat: 42.3314, lng: -83.0458,
    localContext:
      "Detroit anchors US automotive and heavy-equipment manufacturing — Ford, GM and Stellantis world headquarters, plus their major stamping, engine and powertrain plants. Aerospace and defense (Williams International turbines, BAE Land Systems) add structural and pressure-vessel NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Automotive Tier 1 suppliers use ASNT SNT-TC-1A with IATF 16949 quality framework. AWS CWI is the welding inspection credential of choice.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 102,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Acuren Detroit", bodies: ["ASNT"] },
      { name: "MISTRAS Group Detroit", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "cleveland", label: "Cleveland" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "milwaukee", label: "Milwaukee" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "minneapolis", label: "Minneapolis" },
    ],
  },
  {
    slug: "fort-worth",
    city: "Fort Worth",
    country: "USA",
    lat: 32.7555, lng: -97.3308,
    localContext:
      "Fort Worth is one of the largest aerospace manufacturing centres in the world — Lockheed Martin Aeronautics (F-35 production), Bell Textron (rotorcraft), Bombardier, and L3Harris. Energy-side, the Barnett Shale midstream and West Texas pipeline operators run continuous NDT work too.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Fort Worth employers certify technicians under their own written practice. Aerospace suppliers follow the personnel standard their customers' purchase orders name, with Nadcap AC7114 accreditation for many NDT suppliers; industrial and structural work runs on ASNT SNT-TC-1A. ASNT Level II in PT, MT, UT or ET is the usual minimum hire.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–62,000/year",
      levelII: "USD 65,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 65,000–92,000",
    },
    examCenters: [
      { name: "Acuren Fort Worth", bodies: ["ASNT"] },
      { name: "MISTRAS Group Fort Worth", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "dallas", label: "Dallas" },
      { slug: "houston", label: "Houston" },
      { slug: "oklahoma-city", label: "Oklahoma City" },
      { slug: "tulsa", label: "Tulsa" },
      { slug: "austin", label: "Austin" },
    ],
  },
  {
    slug: "kansas-city",
    city: "Kansas City",
    country: "USA",
    lat: 39.0997, lng: -94.5786,
    localContext:
      "Kansas City hosts NNSA's Kansas City National Security Campus (Honeywell), Ford Kansas City Assembly, General Motors Fairfax Assembly, Hallmark Cards, and the world's second-largest rail hub. Aerospace, defense and rail inspection drive the NDT mix here, plus pipeline crossings of the Mississippi/Missouri network.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Rail inspection follows AAR/FRA-recognised programs that still rely on ASNT for personnel qualification.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Acuren Kansas City", bodies: ["ASNT"] },
      { name: "MISTRAS Group Kansas City", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "st-louis", label: "St. Louis" },
      { slug: "tulsa", label: "Tulsa" },
      { slug: "oklahoma-city", label: "Oklahoma City" },
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "indianapolis", label: "Indianapolis" },
    ],
  },
  {
    slug: "lake-charles",
    city: "Lake Charles",
    country: "USA",
    lat: 30.2266, lng: -93.2174,
    localContext:
      "Lake Charles is one of the densest LNG and petrochemical construction zones in North America — Sasol Lake Charles Chemical Project, Cheniere Sabine Pass LNG, Cameron LNG, Venture Global, Phillips 66 Lake Charles Refinery, and Citgo Lake Charles. EPC contractors Bechtel and McDermott run continuous LNG construction NDT crews here.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Gulf Coast LNG and refining work uses ASNT SNT-TC-1A as the personnel basis with API 510 / 570 / 653 for in-service inspection. CSWIP 3.1 is heavily used on Bechtel and McDermott LNG packages.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–94,000/year (LNG project premium + OT)",
      levelIII: "USD 108,000–160,000/year",
      usdReference: "USD 64,000–94,000",
    },
    examCenters: [
      { name: "Acuren Lake Charles", bodies: ["ASNT"] },
      { name: "MISTRAS Group Lake Charles", bodies: ["ASNT"] },
      { name: "Applus+ RTD Lake Charles", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "beaumont", label: "Beaumont" },
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "mobile", label: "Mobile" },
    ],
  },
  {
    slug: "midland",
    city: "Midland",
    country: "USA",
    lat: 31.9974, lng: -102.0779,
    localContext:
      "Midland is the heart of the Permian Basin — the most prolific oil-producing region in the United States. Pioneer Natural Resources (now ExxonMobil), Diamondback Energy, Occidental Petroleum, ConocoPhillips, Endeavor Energy, Chevron and Halliburton all run massive operations here. NDT work focuses on midstream pipelines, frac iron, and processing facilities.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Permian Basin operators use ASNT SNT-TC-1A. API 1104 weld inspection on cross-country pipelines is mandatory. AWS CWI is the common welding inspection credential.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–64,000/year",
      levelII: "USD 70,000–105,000/year (Permian premium + per diem)",
      levelIII: "USD 115,000–170,000/year",
      usdReference: "USD 70,000–105,000",
    },
    examCenters: [
      { name: "Acuren Midland", bodies: ["ASNT"] },
      { name: "MISTRAS Group Midland-Odessa", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "dallas", label: "Dallas" },
      { slug: "oklahoma-city", label: "Oklahoma City" },
      { slug: "tulsa", label: "Tulsa" },
    ],
  },
  {
    slug: "milwaukee",
    city: "Milwaukee",
    country: "USA",
    lat: 43.0389, lng: -87.9065,
    localContext:
      "Milwaukee is a major manufacturing hub — Harley-Davidson, Rockwell Automation, Johnson Controls, Briggs & Stratton, Joy Global (mining equipment), and Generac power generation. Heavy fabrication, pressure-vessel and pipeline manufacturing across southeast Wisconsin drives Level II UT, RT, MT and PT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Wisconsin manufacturing follows ASNT SNT-TC-1A. AWS CWI is the dominant welding inspection credential for fabrication shops supplying power-gen and infrastructure markets.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–82,000/year",
      levelIII: "USD 100,000–140,000/year",
      usdReference: "USD 60,000–82,000",
    },
    examCenters: [
      { name: "Acuren Milwaukee", bodies: ["ASNT"] },
      { name: "MISTRAS Group Milwaukee", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "chicago", label: "Chicago" },
      { slug: "detroit", label: "Detroit" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "cleveland", label: "Cleveland" },
    ],
  },
  {
    slug: "minneapolis",
    city: "Minneapolis",
    country: "USA",
    lat: 44.9778, lng: -93.2650,
    localContext:
      "Minneapolis-St. Paul anchors a diversified industrial economy — 3M, Honeywell Aerospace (Minneapolis), Cargill, Polaris Industries, and Flint Hills Resources Pine Bend Refinery (the largest in the upper Midwest). Aerospace, refining, and food-grade pressure-vessel NDT are the dominant niches.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Twin Cities aerospace and refining work uses ASNT SNT-TC-1A. Pine Bend refinery follows API 510/570/653 for in-service inspection.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 102,000–144,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Acuren Minneapolis", bodies: ["ASNT"] },
      { name: "MISTRAS Group Minneapolis-St. Paul", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "milwaukee", label: "Milwaukee" },
      { slug: "chicago", label: "Chicago" },
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "detroit", label: "Detroit" },
      { slug: "indianapolis", label: "Indianapolis" },
    ],
  },
  {
    slug: "mobile",
    city: "Mobile",
    country: "USA",
    lat: 30.6954, lng: -88.0399,
    localContext:
      "Mobile is the Gulf Coast's largest shipbuilding centre — Austal USA (US Navy combat ships), Ingalls Shipbuilding (just west in Pascagoula), Airbus Mobile A320/A220 final assembly, and the AM/NS Calvert steel mill. Port operations, pipeline integrity along the Gulf shore, and the AM/NS Calvert mill feed continuous NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Mobile shipbuilders follow NAVSEA or class-society requirements on top of the employer's written practice, and the aircraft assembly line and its suppliers follow the personnel standard their customers name. Industrial and structural work runs on ASNT SNT-TC-1A.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Acuren Mobile", bodies: ["ASNT"] },
      { name: "MISTRAS Group Mobile", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "houston", label: "Houston" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "tampa", label: "Tampa" },
    ],
  },
  {
    slug: "nashville",
    city: "Nashville",
    country: "USA",
    lat: 36.1627, lng: -86.7816,
    localContext:
      "Nashville is one of the fastest-growing US industrial regions — Nissan North America, Bridgestone Americas HQ, General Motors Spring Hill, and a major Amazon and Oracle technology presence. Industrial NDT centres on automotive Tier 1 supply, pressure vessels for biopharma and energy, and TVA power generation across Tennessee.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "TVA (Tennessee Valley Authority) power generation and Nashville-area manufacturing default to ASNT SNT-TC-1A. AWS CWI dominates welding inspection on fabrication and infrastructure work.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Acuren Nashville", bodies: ["ASNT"] },
      { name: "MISTRAS Group Nashville", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "st-louis", label: "St. Louis" },
    ],
  },
  {
    slug: "oklahoma-city",
    city: "Oklahoma City",
    country: "USA",
    lat: 35.4676, lng: -97.5164,
    localContext:
      "Oklahoma City sits on top of the SCOOP / STACK / Anadarko Basin oil & gas plays — Devon Energy, Continental Resources, Chesapeake Energy, OGE Energy, and ONEOK Inc. midstream all run massive operations. The Tinker Air Force Base depot is one of the largest USAF aircraft repair facilities and a major NDT employer.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Oklahoma oil & gas work runs on ASNT SNT-TC-1A. Work at and around Tinker AFB follows Air Force directives and the contract's terms, and aerospace suppliers follow the personnel standard their customers' purchase orders name.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–88,000/year",
      levelIII: "USD 100,000–148,000/year",
      usdReference: "USD 60,000–88,000",
    },
    examCenters: [
      { name: "Acuren Oklahoma City", bodies: ["ASNT"] },
      { name: "MISTRAS Group Oklahoma City", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "tulsa", label: "Tulsa" },
      { slug: "midland", label: "Midland" },
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "dallas", label: "Dallas" },
      { slug: "kansas-city", label: "Kansas City" },
    ],
  },
  {
    slug: "st-louis",
    city: "St. Louis",
    country: "USA",
    lat: 38.6270, lng: -90.1994,
    localContext:
      "St. Louis is one of the largest aerospace and defense manufacturing centres in the US Midwest — Boeing Defense, Space & Security (F/A-18, F-15, MQ-25 production), Emerson, Anheuser-Busch, and Phillips 66 Wood River Refinery (Roxana, IL just across the river). Heavy rail, river barge and pipeline industries add continuous NDT scope.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "St. Louis employers certify technicians under their own written practice. Defense aerospace work follows the personnel standard the prime's contracts flow down, and Wood River Refinery and the surrounding petrochemical plants use ASNT SNT-TC-1A with API 510/570/653. AWS CWI is widely held.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–144,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Acuren St. Louis", bodies: ["ASNT"] },
      { name: "MISTRAS Group St. Louis", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "nashville", label: "Nashville" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "minneapolis", label: "Minneapolis" },
    ],
  },
  {
    slug: "tulsa",
    city: "Tulsa",
    country: "USA",
    lat: 36.1540, lng: -95.9928,
    localContext:
      "Tulsa is historically the 'Oil Capital of the World' and remains a midstream and downstream hub — Williams Companies (midstream gas), HF Sinclair (refining), Magellan Midstream (now ONEOK), ONEOK Inc., and American Airlines Tulsa Maintenance Base (the world's largest commercial airline MRO). Pipeline and refinery NDT plus aerospace MRO dominate.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Tulsa oil & gas and refining work runs on ASNT SNT-TC-1A with API 510/570/653. Airline maintenance under FAA Part 145 follows the standard named in the repair station's manual, and aerostructures suppliers follow the personnel standard their customers' purchase orders name.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–86,000/year",
      levelIII: "USD 100,000–148,000/year",
      usdReference: "USD 60,000–86,000",
    },
    examCenters: [
      { name: "Acuren Tulsa", bodies: ["ASNT"] },
      { name: "MISTRAS Group Tulsa", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "oklahoma-city", label: "Oklahoma City" },
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "dallas", label: "Dallas" },
      { slug: "midland", label: "Midland" },
      { slug: "kansas-city", label: "Kansas City" },
    ],
  },
  {
    slug: "jacksonville",
    city: "Jacksonville",
    country: "USA",
    lat: 30.3322, lng: -81.6557,
    localContext:
      "Jacksonville hosts the largest US Navy concentration on the East Coast — NAS Jacksonville, Naval Station Mayport, plus BAE Systems Jacksonville Ship Repair. Civilian side, JAXPORT, CSX Transportation HQ, and Anheuser-Busch brewing operations add port, rail and pressure-vessel NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Navy ship repair in Jacksonville follows NAVSEA's NDT personnel requirements (Technical Publication 271) alongside the contractor's written practice, and aviation depot work follows Navy directives and contract terms. Commercial port and plant work runs on ASNT SNT-TC-1A, with AWS CWI common on structural jobs.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Acuren Jacksonville", bodies: ["ASNT"] },
      { name: "MISTRAS Group Jacksonville", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "tampa", label: "Tampa" },
      { slug: "miami", label: "Miami" },
      { slug: "mobile", label: "Mobile" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "new-orleans", label: "New Orleans" },
    ],
  },
  {
    slug: "miami",
    city: "Miami",
    country: "USA",
    lat: 25.7617, lng: -80.1918,
    localContext:
      "Miami is one of the world's largest cruise and yacht hubs — PortMiami serves Royal Caribbean, Carnival and Norwegian, while Miami International Airport is the largest Latin-America freight gateway and home to LATAM Cargo MRO. Marine inspection, aerospace MRO and port infrastructure NDT dominate the local market.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Miami repair stations follow the NDT personnel standard named in their FAA-accepted manual and customer contracts; cruise-ship and marine work often follows ABS, Lloyd's Register or DNV class requirements. Plant and structural work runs on ASNT SNT-TC-1A.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 60,000–82,000",
    },
    examCenters: [
      { name: "Acuren Miami / South Florida", bodies: ["ASNT"] },
      { name: "MISTRAS Group Miami", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "tampa", label: "Tampa" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "mobile", label: "Mobile" },
    ],
  },
  {
    slug: "portland",
    city: "Portland",
    country: "USA",
    lat: 45.5152, lng: -122.6784,
    localContext:
      "Portland anchors a Pacific Northwest manufacturing and steel cluster — Vigor Industrial (shipbuilding & repair), Daimler Trucks North America, Boeing Portland, Intel Hillsboro semiconductor fabs, Precision Castparts (a Berkshire Hathaway aerospace forgings company), and ESCO Group mining. Refining via Zenith Energy Terminal and pipeline crossings add scope.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Pacific Northwest aerospace and shipbuilding use ASNT SNT-TC-1A with Nadcap AC7114 for aerospace primes. Vigor follows ABS / NAVSEA for ship-side work.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–62,000/year",
      levelII: "USD 64,000–88,000/year",
      levelIII: "USD 105,000–148,000/year",
      usdReference: "USD 64,000–88,000",
    },
    examCenters: [
      { name: "Acuren Portland", bodies: ["ASNT"] },
      { name: "MISTRAS Group Portland", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "seattle", label: "Seattle" },
      { slug: "san-diego", label: "San Diego" },
      { slug: "anchorage", label: "Anchorage" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "vancouver", label: "Vancouver" },
    ],
  },
  {
    slug: "salt-lake-city",
    city: "Salt Lake City",
    country: "USA",
    lat: 40.7608, lng: -111.8910,
    localContext:
      "Salt Lake City hosts the largest aerospace propulsion cluster in the US Mountain West — Northrop Grumman Promontory (rocket motors), Hill Air Force Base (Ogden Air Logistics Complex, F-35 sustainment), L3Harris, Boeing SLC. Refining adds Marathon, Chevron and HF Sinclair (Woods Cross) operations.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Salt Lake City employers certify technicians under their own written practice. Defense and aerospace contracts flow down their own personnel and procedure requirements, and refining work follows ASNT SNT-TC-1A with API 510/570/653 for in-service inspection.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–144,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Acuren Salt Lake City", bodies: ["ASNT"] },
      { name: "MISTRAS Group Salt Lake City", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "denver", label: "Denver" },
      { slug: "portland", label: "Portland" },
      { slug: "seattle", label: "Seattle" },
      { slug: "anchorage", label: "Anchorage" },
      { slug: "midland", label: "Midland" },
    ],
  },
  {
    slug: "san-diego",
    city: "San Diego",
    country: "USA",
    lat: 32.7157, lng: -117.1611,
    localContext:
      "San Diego is the largest naval base on the US west coast — Naval Base San Diego, BAE Systems San Diego Ship Repair, General Dynamics NASSCO (the largest west-coast new-build naval yard), and General Atomics Aeronautical (MQ-9 Reaper). Aerospace, naval ship repair and biotech process equipment NDT all run here.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "San Diego naval ship repair follows NAVSEA's NDT personnel requirements (Technical Publication 271) alongside the contractor's written practice. Aerospace suppliers follow the personnel standard their customers' purchase orders name, often with Nadcap audits; industrial work runs on ASNT SNT-TC-1A.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Acuren San Diego", bodies: ["ASNT"] },
      { name: "MISTRAS Group San Diego", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "los-angeles", label: "Los Angeles" },
      { slug: "portland", label: "Portland" },
      { slug: "seattle", label: "Seattle" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "austin", label: "Austin" },
    ],
  },
  {
    slug: "tampa",
    city: "Tampa",
    country: "USA",
    lat: 27.9506, lng: -82.4572,
    localContext:
      "Tampa Bay is a diversified industrial centre — Mosaic Company (the world's largest phosphate producer), TECO Energy, Port Tampa Bay (the largest cargo tonnage port in Florida), Honeywell Aerospace Pinellas, and major Citrus Park / cement industry. Power generation, fertiliser plants and ship repair drive NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Tampa fertiliser, power-gen and ship-repair work runs on ASNT SNT-TC-1A. Honeywell aerospace adds Nadcap AC7114. AWS CWI is widely held by fabrication-side staff.",
    salary: {
      currency: "USD",
      levelI: "USD 42,000–56,000/year",
      levelII: "USD 58,000–80,000/year",
      levelIII: "USD 96,000–138,000/year",
      usdReference: "USD 58,000–80,000",
    },
    examCenters: [
      { name: "Acuren Tampa", bodies: ["ASNT"] },
      { name: "MISTRAS Group Tampa", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "miami", label: "Miami" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "mobile", label: "Mobile" },
      { slug: "new-orleans", label: "New Orleans" },
    ],
  },
  {
    slug: "washington-dc",
    city: "Washington DC",
    country: "USA",
    lat: 38.9072, lng: -77.0369,
    localContext:
      "The Washington-Baltimore corridor hosts major defense and federal-government NDT activity — NAVAIR Patuxent River, Northrop Grumman, Lockheed Martin Bethesda, NASA Goddard Space Flight Center, and the Naval District Washington. Power generation along the Potomac and infrastructure inspection (rail, bridges) add commercial scope.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "DC-area defense work follows ASNT SNT-TC-1A / MIL-STD-2154 frameworks. Infrastructure and rail NDT relies on ASNT + AWS CWI, with API 570 for utility piping.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–62,000/year",
      levelII: "USD 64,000–90,000/year",
      levelIII: "USD 105,000–155,000/year",
      usdReference: "USD 64,000–90,000",
    },
    examCenters: [
      { name: "Acuren Washington DC / Baltimore", bodies: ["ASNT"] },
      { name: "MISTRAS Group DC / Baltimore", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "baltimore", label: "Baltimore" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "boston", label: "Boston" },
      { slug: "new-york", label: "New York" },
      { slug: "pittsburgh", label: "Pittsburgh" },
    ],
  },
  {
    slug: "baltimore",
    city: "Baltimore",
    country: "USA",
    lat: 39.2904, lng: -76.6122,
    localContext:
      "Baltimore is a major US east-coast port and industrial centre — Port of Baltimore (the largest US car-import port), Sparrows Point steel legacy operations, Northrop Grumman Baltimore, Lockheed Martin Middle River, and the region's coal- and gas-fired generating stations. Power generation, port and rail NDT lead demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Baltimore defense, port and power-gen work follows ASNT SNT-TC-1A.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–148,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Acuren Baltimore", bodies: ["ASNT"] },
      { name: "MISTRAS Group Baltimore", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "washington-dc", label: "Washington DC" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "new-york", label: "New York" },
      { slug: "boston", label: "Boston" },
      { slug: "pittsburgh", label: "Pittsburgh" },
    ],
  },
  {
    slug: "indianapolis",
    city: "Indianapolis",
    country: "USA",
    lat: 39.7684, lng: -86.1581,
    localContext:
      "Indianapolis hosts Rolls-Royce North America Headquarters (aircraft engines), Allison Transmission (a global commercial-vehicle transmission maker), Eli Lilly biopharma, and Cummins Engine Company Columbus (just south). Aerospace, automotive and pressure-vessel inspection across central Indiana drive NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Indianapolis employers certify technicians under their own written practice. Aero-engine production and engine MRO follow the personnel standard their customers and approvals call for, often with Nadcap AC7114; pharma pressure-vessel inspection uses ASME BPE with technicians certified to ASNT SNT-TC-1A.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Acuren Indianapolis", bodies: ["ASNT"] },
      { name: "MISTRAS Group Indianapolis", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "cleveland", label: "Cleveland" },
      { slug: "nashville", label: "Nashville" },
      { slug: "st-louis", label: "St. Louis" },
      { slug: "kansas-city", label: "Kansas City" },
    ],
  },
  {
    slug: "boston",
    city: "Boston",
    country: "USA",
    lat: 42.3601, lng: -71.0589,
    localContext:
      "Boston anchors New England's manufacturing and energy economy — General Electric (Boston HQ), Raytheon Technologies, Bose, Pratt & Whitney (East Hartford, CT just south), General Dynamics Electric Boat (submarines, Groton, CT), and the Pilgrim/Seabrook decommissioning ecosystem. Defense, submarine and pharma vessel inspection dominate NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "New England defense and aerospace work follows ASNT SNT-TC-1A + MIL-STD-2154. Submarine inspection at Electric Boat uses NAVSEA TP248/271 with ASNT certification basis.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Acuren Boston / New England", bodies: ["ASNT"] },
      { name: "MISTRAS Group Boston", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "new-york", label: "New York" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "washington-dc", label: "Washington DC" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "pittsburgh", label: "Pittsburgh" },
    ],
  },
  {
    slug: "seattle",
    city: "Seattle",
    country: "USA",
    lat: 47.6062, lng: -122.3321,
    localContext:
      "Seattle is the largest commercial aerospace manufacturing centre in North America — Boeing Commercial Airplanes (Everett & Renton), Boeing Defense (P-8, KC-46 production), and a deep aerospace supply chain (Senior Aerospace, Pacific Coast Avionics). The Port of Seattle, BNSF rail and Tesoro/Marathon Anacortes refineries add scope.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Seattle-area employers certify technicians under their own written practice. Refining, port and structural work runs on ASNT SNT-TC-1A with API 510/570/653 for in-service inspection; aerospace suppliers follow the personnel standard named in their customers' purchase orders, usually with Nadcap AC7114 audits of the NDT shop. ASNT Level II in PT, MT, UT or ET is the usual entry hire.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–95,000/year",
      levelIII: "USD 110,000–160,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Acuren Seattle", bodies: ["ASNT"] },
      { name: "MISTRAS Group Seattle / Everett", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "portland", label: "Portland" },
      { slug: "vancouver", label: "Vancouver" },
      { slug: "san-diego", label: "San Diego" },
      { slug: "anchorage", label: "Anchorage" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
    ],
  },
  {
    slug: "new-york",
    city: "New York",
    country: "USA",
    lat: 40.7128, lng: -74.0060,
    localContext:
      "New York City's NDT demand centres on critical infrastructure rather than heavy process industry: MTA / NYC Transit capital construction (East Side Access, Second Avenue Subway extension, and ongoing bridge and tunnel rehabilitation), the Port Authority of NY & NJ's crossings (George Washington Bridge, Lincoln and Holland Tunnels), Con Edison's steam and power distribution network, and NYC DEP's City Water Tunnel No. 3 programme. Marine repair and fabrication in the harbor region (Bayonne Dry Dock, Kearny Point) add hull and structural-steel inspection scope.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "New York infrastructure and utility work qualifies personnel under ASNT SNT-TC-1A. AWS CWI is the dominant credential for structural-steel weld inspection on bridge and transit projects; API 510/570 applies to Con Edison steam-system piping.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–96,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 68,000–96,000",
    },
    examCenters: [
      { name: "Acuren New York / New Jersey", bodies: ["ASNT"] },
      { name: "MISTRAS Group New York Metro", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "boston", label: "Boston" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "washington-dc", label: "Washington DC" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "pittsburgh", label: "Pittsburgh" },
    ],
  },

  // ──────── Canada ────────────────────────────────────────────────
  {
    slug: "calgary",
    city: "Calgary",
    country: "Canada",
    lat: 51.0447, lng: -114.0719,
    localContext:
      "Calgary is the headquarters city of Canada's oil patch — Suncor Energy, Cenovus, Canadian Natural Resources (CNRL), Imperial Oil, Enbridge, TC Energy, Pembina Pipeline. The corridor north into Edmonton and Fort McMurray runs continuous pipeline integrity and oil-sands NDT work that draws crews from across Western Canada.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "Most Alberta work asks for CAN/CGSB-48.9712 certification (Canada's adoption of ISO 9712), issued by the Natural Resources Canada NDT Certification Body (NDTCB) or CWB Group; the Canadian General Standards Board only published the standard. ASNT SNT-TC-1A is used by employers that run an ASNT written practice, often US-owned operators and contractors, and by cross-border crews.",
    salary: {
      currency: "CAD",
      levelI: "CAD 58,000–75,000/year",
      levelII: "CAD 80,000–115,000/year",
      levelIII: "CAD 125,000–180,000/year",
      usdReference: "USD 60,000–86,000 (Level II)",
    },
    examCenters: [
      { name: "SAIT NDT Office, Calgary (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "CWB Group, Nisku (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "edmonton",
    city: "Edmonton",
    country: "Canada",
    lat: 53.5461, lng: -113.4938,
    localContext:
      "Edmonton anchors Alberta's downstream and petrochemical economy — Suncor Edmonton Refinery, Imperial Oil Strathcona Refinery, North West Redwater Partnership (Sturgeon Refinery), Dow Chemical Fort Saskatchewan, Nutrien (Redwater), and Shell Scotford. The Industrial Heartland east of Edmonton is one of the largest refining-petrochem clusters in North America.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "Most Alberta refining and petrochemical work asks for CAN/CGSB-48.9712 certification, issued by the NRCan NDT Certification Body or CWB Group; ASNT SNT-TC-1A is used where an employer runs an ASNT written practice. In-service pressure-equipment work also follows ABSA requirements and the owner's integrity programme.",
    salary: {
      currency: "CAD",
      levelI: "CAD 56,000–72,000/year",
      levelII: "CAD 78,000–112,000/year (turnaround OT can push past 150K)",
      levelIII: "CAD 122,000–175,000/year",
      usdReference: "USD 58,000–83,000 (Level II)",
    },
    examCenters: [
      { name: "NAIT, Edmonton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "Quality Control Council of Canada, Edmonton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "CWB Group, Nisku (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "fort-mcmurray",
    city: "Fort McMurray",
    country: "Canada",
    lat: 56.7264, lng: -111.3803,
    localContext:
      "Fort McMurray is the centre of the Athabasca oil sands — Suncor Base / Millennium / Firebag, Syncrude Mildred Lake / Aurora, Canadian Natural Resources (CNRL) Horizon, Imperial Oil Kearl, and MEG Energy Christina Lake. Continuous inspection of bitumen upgraders, SAGD steam generators and tailings infrastructure makes Fort Mac one of the highest-demand NDT zones in Canada.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "Oil sands work generally asks for CAN/CGSB-48.9712 certification, issued by the NRCan NDT Certification Body or CWB Group, with ASNT SNT-TC-1A used where an employer runs an ASNT written practice. CSA Z662 governs pipeline welding, and in-service pressure equipment follows ABSA requirements.",
    salary: {
      currency: "CAD",
      levelI: "CAD 64,000–85,000/year (with camp / rotation premium)",
      levelII: "CAD 95,000–145,000/year (rotational + OT)",
      levelIII: "CAD 145,000–210,000/year",
      usdReference: "USD 70,000–108,000 (Level II)",
    },
    examCenters: [
      { name: "NAIT, Edmonton (nearest NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "Quality Control Council of Canada, Edmonton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "CWB Group, Nisku (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "halifax",
    city: "Halifax",
    country: "Canada",
    lat: 44.6488, lng: -63.5752,
    localContext:
      "Halifax is the headquarters of Irving Shipbuilding (Canadian National Shipbuilding Strategy — frigates, AOPS), the Imperial Oil Dartmouth Refinery, and CFB Halifax (the largest Royal Canadian Navy base). Ship-building, ship-repair, and East Coast offshore (Hibernia, White Rose tie-back work) drive Atlantic Canada NDT demand.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "Shipbuilding, defence and pressure-equipment work in Nova Scotia generally asks for CAN/CGSB-48.9712 certification, issued by the NRCan NDT Certification Body or CWB Group, alongside the governing welding code and class-society requirements. CSWIP 3.1 also appears on welding inspection scopes.",
    salary: {
      currency: "CAD",
      levelI: "CAD 52,000–68,000/year",
      levelII: "CAD 72,000–102,000/year",
      levelIII: "CAD 115,000–165,000/year",
      usdReference: "USD 54,000–76,000 (Level II)",
    },
    examCenters: [
      { name: "Quality Control Council of Canada, Saint John, New Brunswick (nearest NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "N.B. Research & Productivity Council, Fredericton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "montreal",
    city: "Montreal",
    country: "Canada",
    lat: 45.5017, lng: -73.5673,
    localContext:
      "Montreal anchors Quebec's aerospace and refining economy — Bombardier Aerospace, Pratt & Whitney Canada (Longueuil), Bell Textron Canada (Mirabel), CAE flight simulators, and the Suncor Montreal Refinery. Aerospace assembly, regional aviation MRO, and dense rail infrastructure drive NDT demand across Greater Montreal.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "Quebec industrial work generally asks for CAN/CGSB-48.9712 certification, issued by the NRCan NDT Certification Body or CWB Group. Aerospace employers qualify NDT staff under their own written practices, aligned to customer flow-down and Nadcap AC7114, and some aerospace postings accept ASNT alongside CAN/CGSB-48.9712.",
    salary: {
      currency: "CAD",
      levelI: "CAD 52,000–68,000/year",
      levelII: "CAD 72,000–100,000/year",
      levelIII: "CAD 115,000–160,000/year",
      usdReference: "USD 54,000–75,000 (Level II)",
    },
    examCenters: [
      { name: "CWB Group, Laval (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "Centre de Métallurgie du Québec / CEGEP de Trois-Rivières (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "vancouver",
    city: "Vancouver",
    country: "Canada",
    lat: 49.2827, lng: -123.1207,
    localContext:
      "Vancouver hosts the LNG Canada export terminal supply chain (Kitimat), Seaspan Shipyards (the National Shipbuilding Strategy non-combatant builder), Trans Mountain Pipeline expansion terminals, the Parkland Burnaby Refinery, and a deep mining-services cluster headquartered in BC. Port-of-Vancouver activity drives marine NDT demand.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "BC pipeline, LNG and shipyard work generally asks for CAN/CGSB-48.9712 certification, issued by the NRCan NDT Certification Body or CWB Group, with ASNT SNT-TC-1A on some US-owned or cross-border contracts. CSA Z662 governs pipeline welding, and class societies set requirements on ship work.",
    salary: {
      currency: "CAD",
      levelI: "CAD 56,000–72,000/year",
      levelII: "CAD 78,000–108,000/year",
      levelIII: "CAD 120,000–170,000/year",
      usdReference: "USD 58,000–80,000 (Level II)",
    },
    examCenters: [
      { name: "BCIT School of Energy, Burnaby (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "Stasuk Testing & Inspection, Burnaby (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "winnipeg",
    city: "Winnipeg",
    country: "Canada",
    lat: 49.8951, lng: -97.1384,
    localContext:
      "Winnipeg is home to Boeing Winnipeg, Canada's largest aerospace composites manufacturer — over 1,500 employees across 700,000+ sq ft producing composite parts and assemblies for every in-production Boeing commercial programme, including the 737 MAX acoustic inner barrel and the 787 Dreamliner's main landing gear doors. StandardAero, whose predecessor Standard Machine Works was founded in Winnipeg in 1911, still runs a roughly 1,500-employee engine MRO facility here overhauling GE CF34 and CFM International CFM56 turbofan engines — work built around eddy current, ultrasonic, penetrant and borescope NDT on rotating components. Manitoba Aerospace maintains a dedicated \"NDT — Nondestructive Testers and Inspectors\" occupation page, confirming NDT as a core, certified career track for the province's composite and engine-MRO workforce.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "CAN/CGSB-48.9712 remains the operative Canadian personnel standard. The Canadian General Standards Board, which published it, ceased operations on April 1, 2026; certificates are issued by the Natural Resources Canada NDT Certification Body (NDTCB) or CWB Group, and NRCan says its certification services continue without change. Aerospace composite and engine-MRO employers commonly qualify NDT staff under their own written practices, aligned to customer flow-down and Nadcap AC7114, and some postings accept ASNT alongside CAN/CGSB-48.9712.",
    salary: {
      currency: "CAD",
      levelI: "CAD 50,000–66,000/year",
      levelII: "CAD 70,000–98,000/year",
      levelIII: "CAD 112,000–155,000/year",
      usdReference: "USD 52,000–72,000 (Level II)",
    },
    examCenters: [
      { name: "Red River College Polytech, Stevenson Campus, Winnipeg (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "CWB Group, Winnipeg (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "sarnia",
    city: "Sarnia",
    country: "Canada",
    lat: 42.9746, lng: -82.4066,
    localContext:
      "Sarnia-Lambton is Canada's second-largest petrochemical and refining cluster — nicknamed \"Chemical Valley\" — with three refineries (Imperial Oil, Suncor, Shell) and more than 35 interconnected chemical facilities packed along a roughly 15-mile stretch of the St. Clair River, together representing close to 40% of Canada's petrochemical industry. Imperial Oil's Sarnia site is the country's most integrated fuels-and-chemicals manufacturing and research complex; Suncor runs a refinery here processing tens of thousands of barrels per day. NOVA Chemicals has operated four manufacturing sites in the region — Corunna, Moore, St. Clair River, and the newer Rokeby site — for more than 35 years, tracing back to its 1988 acquisition of Polysar. Continuous turnaround and in-service inspection of crackers, distillation columns and pressure piping makes Sarnia one of Ontario's highest-density NDT markets.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "Ontario refining and petrochemical work generally asks for CAN/CGSB-48.9712 certification, issued by the Natural Resources Canada NDT Certification Body (NDTCB) or CWB Group. The Canadian General Standards Board, which published the standard, ceased operations on April 1, 2026, and NRCan says its certification services continue without change. In-service pressure equipment in Ontario is regulated through TSSA.",
    salary: {
      currency: "CAD",
      levelI: "CAD 54,000–70,000/year",
      levelII: "CAD 76,000–108,000/year (turnaround OT can push higher)",
      levelIII: "CAD 118,000–165,000/year",
      usdReference: "USD 56,000–80,000 (Level II)",
    },
    examCenters: [
      { name: "CINDE, Hamilton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "Quality Control Council of Canada, Brantford (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "CWB Group, Milton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "saint-john",
    city: "Saint John",
    country: "Canada",
    lat: 45.2733, lng: -66.0633,
    localContext:
      "Saint John is home to the Irving Oil Refinery — the largest oil refinery in Canada at over 320,000 barrels per day, built in 1960 and exporting the majority of its output to the United States. The refinery, together with the nearby Canaport LNG import terminal and Saint John's deep-water port infrastructure, drives continuous demand for pressure-vessel, piping and storage-tank NDT inspection. Saint John fills the East Coast gap alongside Halifax: where Irving Shipbuilding's yards in Halifax cover naval fabrication, Saint John covers in-service refinery, tankage and marine-terminal inspection for Atlantic Canada.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "New Brunswick refining and marine-terminal work generally asks for CAN/CGSB-48.9712 certification, issued by the Natural Resources Canada NDT Certification Body (NDTCB) or CWB Group. The Canadian General Standards Board, which published the standard, ceased operations on April 1, 2026, and NRCan says its certification services continue without change. CSA Z662 governs the connecting pipeline and terminal infrastructure.",
    salary: {
      currency: "CAD",
      levelI: "CAD 54,000–70,000/year",
      levelII: "CAD 76,000–106,000/year",
      levelIII: "CAD 116,000–160,000/year",
      usdReference: "USD 56,000–79,000 (Level II)",
    },
    examCenters: [
      { name: "Quality Control Council of Canada, Saint John (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "N.B. Research & Productivity Council, Fredericton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },

  // ──────── India (City-level) ───────────────────────────────────────
  {
    slug: "bangalore",
    city: "Bangalore",
    country: "India",
    lat: 12.9716, lng: 77.5946,
    localContext:
      "Bangalore (Bengaluru) is India's aerospace and defense capital — Hindustan Aeronautics Limited (HAL), Indian Space Research Organisation (ISRO), Bharat Earth Movers, Boeing India, Airbus India, Collins Aerospace and a deep IT-services overlay (Wipro, Infosys, TCS). Aerospace NDT (Nadcap AC7114) drives the local market.",
    primaryCert: "ASNT",
    secondaryCert: "ISNT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "ISNT is the Indian National Society for NDT — its certification is widely respected for domestic work.",
    salary: {
      currency: "INR",
      levelI: "INR 25,000–45,000/month",
      levelII: "INR 50,000–90,000/month",
      levelIII: "INR 110,000–200,000/month",
      usdReference: "USD 600–1,100 (Level II)",
    },
    examCenters: [
      { name: "ISNT Bangalore Chapter Examination Centre", bodies: ["ISNT"] },
      { name: "TUV India Bangalore (ASNT exam venue)", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Bangalore", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: INDIA_SIBLINGS,
  },
  {
    slug: "chennai",
    city: "Chennai",
    country: "India",
    lat: 13.0827, lng: 80.2707,
    localContext:
      "Chennai is the automotive and refining hub of South India — Chennai Petroleum Corporation (CPCL/Manali), Hyundai Motor India, BMW Plant, Renault-Nissan, Ashok Leyland, TVS, and Larsen & Toubro's Manapakkam complex. Automotive Tier-1, refining and an expanding aerospace cluster (HAL Chennai, GE Aerospace India) feed NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISNT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Chennai refining (CPCL) and L&T fabrication follow ASNT SNT-TC-1A. Automotive supply chain uses IATF 16949 quality + ASNT. Aerospace work layers Nadcap.",
    salary: {
      currency: "INR",
      levelI: "INR 22,000–42,000/month",
      levelII: "INR 45,000–85,000/month",
      levelIII: "INR 100,000–190,000/month",
      usdReference: "USD 540–1,020 (Level II)",
    },
    examCenters: [
      { name: "ISNT Chennai Chapter Examination Centre", bodies: ["ISNT"] },
      { name: "TUV India Chennai", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Chennai", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: INDIA_SIBLINGS,
  },
  {
    slug: "delhi",
    city: "Delhi",
    country: "India",
    lat: 28.7041, lng: 77.1025,
    localContext:
      "Delhi-NCR hosts Indian Oil R&D Faridabad, BHEL Haridwar (just north — heavy-electrical fabrication), Maruti Suzuki Manesar, Hero MotoCorp, plus the headquarters of all major Indian PSUs (ONGC, GAIL, IOCL, BPCL). Power generation, automotive manufacturing and oil & gas head office contracting drive NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISNT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Indian PSU (ONGC, IOCL, BHEL) work uses ASNT SNT-TC-1A and ISNT interchangeably. ISO 9712 is increasingly preferred for export fabrication work. API 510/570/653 for downstream in-service inspection.",
    salary: {
      currency: "INR",
      levelI: "INR 25,000–48,000/month",
      levelII: "INR 50,000–95,000/month",
      levelIII: "INR 110,000–210,000/month",
      usdReference: "USD 600–1,140 (Level II)",
    },
    examCenters: [
      { name: "ISNT Delhi Chapter Examination Centre", bodies: ["ISNT"] },
      { name: "TUV India Delhi / Gurgaon", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Delhi", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: INDIA_SIBLINGS,
  },
  {
    slug: "kochi",
    city: "Kochi",
    country: "India",
    lat: 9.9312, lng: 76.2673,
    localContext:
      "Kochi (Cochin) hosts the BPCL Kochi Refinery (one of India's largest), Cochin Shipyard (India's largest public-sector shipyard — building the indigenous aircraft carrier INS Vikrant and commercial vessels), and the FACT (Fertilisers & Chemicals Travancore) complex. Shipbuilding, refining and offshore-tie-back inspection feed NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISNT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "BPCL Kochi follows ASNT SNT-TC-1A + API 510/570/653 in-service framework. Cochin Shipyard uses ASNT + Indian Register of Shipping (IRS) class society protocols.",
    salary: {
      currency: "INR",
      levelI: "INR 22,000–40,000/month",
      levelII: "INR 45,000–82,000/month",
      levelIII: "INR 100,000–180,000/month",
      usdReference: "USD 540–985 (Level II)",
    },
    examCenters: [
      { name: "ISNT Cochin Chapter Examination Centre", bodies: ["ISNT"] },
      { name: "TUV India Kochi", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: INDIA_SIBLINGS,
  },
  {
    slug: "kolkata",
    city: "Kolkata",
    country: "India",
    lat: 22.5726, lng: 88.3639,
    localContext:
      "Kolkata is the eastern Indian heavy-industry hub — Garden Reach Shipbuilders, IOCL Haldia Refinery, Indian Oil Corporation Haldia Petrochemicals (IOC-HPL), Tata Steel Jamshedpur (just south), and Coal India Limited (HQ). Shipbuilding, refining, steel and mining drive NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISNT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Kolkata heavy industry uses ASNT SNT-TC-1A and ISNT interchangeably. Tata Steel and Coal India accept ISO 9712. Garden Reach Shipbuilders applies IRS class protocols.",
    salary: {
      currency: "INR",
      levelI: "INR 22,000–40,000/month",
      levelII: "INR 45,000–82,000/month",
      levelIII: "INR 100,000–180,000/month",
      usdReference: "USD 540–985 (Level II)",
    },
    examCenters: [
      { name: "ISNT Kolkata Chapter Examination Centre", bodies: ["ISNT"] },
      { name: "TUV India Kolkata", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: INDIA_SIBLINGS,
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    country: "India",
    lat: 19.0760, lng: 72.8777,
    localContext:
      "Mumbai is India's commercial capital and the centre of Western India's oil & gas — ONGC's Mumbai High offshore complex (offshore Bombay), BPCL Mumbai Refinery, HPCL Mumbai Refinery (Mahul), Reliance Industries HQ (with Jamnagar 70 MMTPA capacity), L&T Hazira-Mumbai HQ, and Mazagon Dock Shipbuilders. Offshore and refining drive NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISNT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "ONGC offshore work uses ASNT SNT-TC-1A and ISNT with API 1104 pipeline weld inspection. Reliance and L&T export fabrication accept ISO 9712 for global customers. Mazagon Dock uses ASNT + IRS class.",
    salary: {
      currency: "INR",
      levelI: "INR 28,000–50,000/month",
      levelII: "INR 55,000–105,000/month",
      levelIII: "INR 120,000–230,000/month",
      usdReference: "USD 660–1,260 (Level II)",
    },
    examCenters: [
      { name: "ISNT Mumbai Chapter Examination Centre", bodies: ["ISNT"] },
      { name: "TUV India Mumbai", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Mumbai", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: INDIA_SIBLINGS,
  },

  // ──────── Asia-Pacific ─────────────────────────────────────────────
  {
    slug: "ho-chi-minh",
    city: "Ho Chi Minh City",
    country: "Vietnam",
    lat: 10.8231, lng: 106.6297,
    localContext:
      "Ho Chi Minh City anchors Vietnam's expanding oil & gas, fabrication and shipbuilding economy — PetroVietnam (PVN), PV Drilling, Vietsovpetro, Long Son Petrochemicals (Siam Cement Group), and the Vung Tau offshore base. Shipbuilding and oilfield-services fabrication at PTSC Vung Tau drives NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "PetroVietnam contractor specifications align with ASNT SNT-TC-1A. PCN and CSWIP are common on offshore packages led by Subsea 7 and McDermott. ISO 9712 increasingly accepted on export fabrication.",
    salary: {
      currency: "VND",
      levelI: "VND 18M–32M/month",
      levelII: "VND 35M–70M/month",
      levelIII: "VND 80M–150M/month",
      usdReference: "USD 1,400–2,800 (Level II)",
    },
    examCenters: [
      { name: "Vinacontrol Quality Certification Ho Chi Minh", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Ho Chi Minh", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: SE_ASIA_SIBLINGS,
  },
  {
    slug: "kuala-lumpur",
    city: "Kuala Lumpur",
    country: "Malaysia",
    lat: 3.1390, lng: 101.6869,
    localContext:
      "Kuala Lumpur is the headquarters city of Petronas — Malaysia's national oil company — plus MISC (LNG shipping), Malaysia Marine and Heavy Engineering (MMHE) at Pasir Gudang, Sapura Energy and Dialog Group. Petronas-led FPSO conversions, deepwater developments and the Pengerang Integrated Petroleum Complex drive Malaysian NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Petronas contractor specifications (PTS series) reference ASNT SNT-TC-1A and ISO 9712 interchangeably. PCN/CSWIP common on UK and European EPC packages. MMHE follows ABS / Lloyd's Register class protocols.",
    salary: {
      currency: "MYR",
      levelI: "MYR 3,500–5,500/month",
      levelII: "MYR 6,500–12,000/month",
      levelIII: "MYR 14,000–25,000/month",
      usdReference: "USD 1,400–2,600 (Level II)",
    },
    examCenters: [
      { name: "PETRONAS Leadership Centre (PLC) Bangi", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV NORD Malaysia KL", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Kuala Lumpur", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: SE_ASIA_SIBLINGS,
  },
  {
    slug: "shanghai",
    city: "Shanghai",
    country: "China",
    lat: 31.2304, lng: 121.4737,
    localContext:
      "Shanghai is the centre of China's offshore and shipbuilding industry — Hudong-Zhonghua Shipbuilding (CSSC, the largest LNG-carrier builder in China), Jiangnan Shipyard, Shanghai Waigaoqiao Shipbuilding, COMAC C919 aircraft assembly, and Sinopec Shanghai Petrochemical. Aerospace, shipbuilding and petrochem drive NDT scope.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Chinese shipyards run dual-track CCS (China Classification Society) personnel + ASNT SNT-TC-1A for export work. ISO 9712 increasingly required for foreign owners. Sinopec uses ASNT + Chinese GB/SY codes.",
    salary: {
      currency: "CNY",
      levelI: "CNY 8,000–14,000/month",
      levelII: "CNY 16,000–28,000/month",
      levelIII: "CNY 32,000–60,000/month",
      usdReference: "USD 2,200–3,900 (Level II)",
    },
    examCenters: [
      { name: "China Special Equipment Inspection (CSEI) Shanghai", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV SUD Shanghai", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Shanghai", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: SE_ASIA_SIBLINGS,
  },

  // ──────── Australia & NZ ───────────────────────────────────────────
  {
    slug: "brisbane",
    city: "Brisbane",
    country: "Australia",
    lat: -27.4698, lng: 153.0251,
    localContext:
      "Brisbane anchors Queensland's CSG-LNG cluster — Santos GLNG, Origin Energy APLNG, Shell QGC, and the Curtis Island LNG export terminals near Gladstone. Brisbane city itself hosts engineering offices, the BHP Mitsubishi Alliance coal HQ, and major fabrication shops supplying Queensland gas and mining.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A — recognised globally and accepted by US-affiliated operators in CSG-LNG and mining work (Santos JV partners, Glencore). Local Queensland employers also commonly require AINDT (Australia's ISO 9712 scheme), which candidates sit separately through AINDT's own accredited centres.",
    salary: {
      currency: "AUD",
      levelI: "AUD 70,000–95,000/year",
      levelII: "AUD 105,000–155,000/year",
      levelIII: "AUD 165,000–245,000/year",
      usdReference: "USD 68,000–100,000 (Level II)",
    },
    examCenters: [
      { name: "AINDT Brisbane Examination Centre", bodies: ["AINDT", "ISO 9712"] },
      { name: "Bureau Veritas Brisbane", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: AUSTRALIA_SIBLINGS,
  },
  {
    slug: "melbourne",
    city: "Melbourne",
    country: "Australia",
    lat: -37.8136, lng: 144.9631,
    localContext:
      "Melbourne hosts Boeing Aerostructures Australia, BAE Systems Australia, ExxonMobil Altona (now demolished — Viva Energy Geelong remains as the only Victorian refinery), Pacific Aluminium, and a deep advanced manufacturing supply chain. Aerospace, refining and rail (V/Line, Metro Trains) drive NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, which underpins the Nadcap AC7114 overlay Boeing Aerostructures and BAE Australia require. Viva Geelong and other Victorian employers also commonly require AINDT (Australia's ISO 9712 scheme), sat separately through AINDT's own accredited centres.",
    salary: {
      currency: "AUD",
      levelI: "AUD 68,000–92,000/year",
      levelII: "AUD 100,000–145,000/year",
      levelIII: "AUD 160,000–235,000/year",
      usdReference: "USD 65,000–94,000 (Level II)",
    },
    examCenters: [
      { name: "AINDT Melbourne Examination Centre", bodies: ["AINDT", "ISO 9712"] },
      { name: "Bureau Veritas Melbourne", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: AUSTRALIA_SIBLINGS,
  },
  {
    slug: "perth",
    city: "Perth",
    country: "Australia",
    lat: -31.9505, lng: 115.8605,
    localContext:
      "Perth anchors Western Australia's LNG and iron-ore economy — Woodside Energy (HQ; North West Shelf, Pluto, Scarborough), Chevron Australia (Gorgon, Wheatstone), Inpex Ichthys, BHP iron ore, Rio Tinto iron ore. The Karratha Gas Plant and offshore platforms in the Carnarvon Basin drive continuous NDT scope.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted interchangeably alongside AINDT and ISO 9712 on Woodside, Chevron and Inpex contractor specifications. Local employers commonly also require AINDT (Australia's ISO 9712 scheme), sat separately through AINDT's own accredited centres; PCN and CSWIP appear on UK-led EPC packages (Subsea 7, Saipem, McDermott).",
    salary: {
      currency: "AUD",
      levelI: "AUD 75,000–105,000/year",
      levelII: "AUD 115,000–175,000/year (offshore rotation premium)",
      levelIII: "AUD 175,000–265,000/year",
      usdReference: "USD 75,000–115,000 (Level II)",
    },
    examCenters: [
      { name: "AINDT Perth Examination Centre", bodies: ["AINDT", "ISO 9712"] },
      { name: "Bureau Veritas Perth", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ RTD Perth", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: AUSTRALIA_SIBLINGS,
  },
  {
    slug: "sydney",
    city: "Sydney",
    country: "Australia",
    lat: -33.8688, lng: 151.2093,
    localContext:
      "Sydney hosts BAE Systems Australia (Garden Island shipyards), Thales Australia (defence electronics), Boeing Defence Australia, plus Cobham Aviation Services and a major rail (Sydney Trains) infrastructure base. Defence shipbuilding, infrastructure inspection and pressure-vessel work feed NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, which underpins the MIL-STD-2154 overlays BAE Australia and Thales require for defence work (AS 3669 / AS 4037 codes for pressure vessels). Local employers also commonly require AINDT (Australia's ISO 9712 scheme), sat separately through AINDT's own accredited centres.",
    salary: {
      currency: "AUD",
      levelI: "AUD 72,000–98,000/year",
      levelII: "AUD 105,000–155,000/year",
      levelIII: "AUD 165,000–245,000/year",
      usdReference: "USD 68,000–100,000 (Level II)",
    },
    examCenters: [
      { name: "AINDT Sydney Examination Centre", bodies: ["AINDT", "ISO 9712"] },
      { name: "Bureau Veritas Sydney", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: AUSTRALIA_SIBLINGS,
  },

  // ──────── Europe & UK ──────────────────────────────────────────────
  {
    slug: "london",
    city: "London",
    country: "UK",
    lat: 51.5074, lng: -0.1278,
    localContext:
      "Greater London is the engineering and finance hub of UK industry — BP HQ, Shell UK HQ, Rolls-Royce London office, Babcock International, Crossrail / Elizabeth Line tunnel inspection, and ongoing HS2 high-speed rail construction. Most NDT field crews work from London satellite bases serving rail, nuclear (Hinkley Point C) and pressure-vessel sites.",
    primaryCert: "ASNT",
    secondaryCert: "PCN",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted by US-owned operators and aerospace primes in London. Local UK employers also commonly require PCN (BINDT — British Institute of Non-Destructive Testing, the UK national ISO 9712-aligned scheme) and CSWIP 3.1/3.2 for welding inspection, both sat separately through their own accredited bodies.",
    salary: {
      currency: "GBP",
      levelI: "GBP 28,000–38,000/year",
      levelII: "GBP 42,000–62,000/year",
      levelIII: "GBP 68,000–95,000/year",
      usdReference: "USD 52,000–77,000 (Level II)",
    },
    examCenters: [
      { name: "TWI Granta Park (Cambridge) — PCN exam venue", bodies: ["PCN", "CSWIP"] },
      { name: "Lavender International London", bodies: ["PCN", "CSWIP"] },
      { name: "Bureau Veritas London", bodies: ["PCN", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "glasgow",
    city: "Glasgow",
    country: "UK",
    lat: 55.8642, lng: -4.2518,
    localContext:
      "Glasgow anchors Scottish industry — BAE Systems Govan & Scotstoun (Type 26 frigates for Royal Navy and Australia), Babcock Rosyth (HMS Queen Elizabeth-class), Doosan Babcock (power), and the EnQuest / Repsol Sinopec North Sea contractor bases. The wider Clyde corridor drives shipbuilding and pressure-vessel NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "PCN",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted for US-affiliated owners on Doosan Babcock's ASME III/V/IX power work. BAE Glasgow shipbuilding also requires PCN + CSWIP + Royal Navy class society protocols, sat separately through their own accredited bodies.",
    salary: {
      currency: "GBP",
      levelI: "GBP 26,000–35,000/year",
      levelII: "GBP 38,000–58,000/year",
      levelIII: "GBP 62,000–88,000/year",
      usdReference: "USD 47,000–72,000 (Level II)",
    },
    examCenters: [
      { name: "TWI Aberdeen — PCN exam venue (Scottish region)", bodies: ["PCN", "CSWIP"] },
      { name: "Lavender International Sheffield (UK national exam centre)", bodies: ["PCN", "CSWIP"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "edinburgh",
    city: "Edinburgh",
    country: "UK",
    lat: 55.9533, lng: -3.1883,
    localContext:
      "Edinburgh and Fife host major UK industrial assets — Babcock Rosyth (Royal Navy carrier construction), ExxonMobil Mossmorran ethylene cracker, Ineos Grangemouth (UK's largest petrochemical complex, just west of Edinburgh), and a strong offshore-engineering consulting base serving the North Sea.",
    primaryCert: "ASNT",
    secondaryCert: "PCN",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, one of the schemes accepted on Grangemouth and Mossmorran petrochem work. Babcock Rosyth also requires Royal Navy / Lloyd's Register class protocols on top of PCN + CSWIP, sat separately through their own accredited bodies.",
    salary: {
      currency: "GBP",
      levelI: "GBP 26,000–35,000/year",
      levelII: "GBP 40,000–60,000/year",
      levelIII: "GBP 64,000–90,000/year",
      usdReference: "USD 50,000–74,000 (Level II)",
    },
    examCenters: [
      { name: "TWI Aberdeen — PCN exam venue", bodies: ["PCN", "CSWIP"] },
      { name: "Lavender International Sheffield", bodies: ["PCN", "CSWIP"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "oslo",
    city: "Oslo",
    country: "Norway",
    lat: 59.9139, lng: 10.7522,
    localContext:
      "Oslo is the corporate headquarters of Norway's energy economy — Equinor HQ (the world's largest offshore operator), Aker Solutions, Subsea 7, DNV (the world's largest classification society), and Kvaerner. NDT crews typically deploy from Oslo to Stavanger, Bergen and offshore platforms across the Norwegian Continental Shelf.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A. Norwegian employers govern personnel qualification under NS-EN ISO 9712 with NORSOK M-501/CR-04 for offshore work, and CSWIP dominates welding inspection on Subsea 7 / TechnipFMC packages — both sat separately through their own accredited bodies (PCN also widely accepted).",
    salary: {
      currency: "NOK",
      levelI: "NOK 480,000–620,000/year",
      levelII: "NOK 700,000–950,000/year",
      levelIII: "NOK 1,000,000–1,500,000/year",
      usdReference: "USD 66,000–90,000 (Level II)",
    },
    examCenters: [
      { name: "DNV Oslo Examination Centre", bodies: ["ISO 9712"] },
      { name: "Sentralforbund for Sertifisering (Norway)", bodies: ["ISO 9712"] },
      { name: "TWI Aberdeen (cross-border PCN)", bodies: ["PCN"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "stavanger",
    city: "Stavanger",
    country: "Norway",
    lat: 58.9700, lng: 5.7331,
    localContext:
      "Stavanger is Norway's offshore oil & gas capital — Equinor's main operational base (Forus), Aker BP HQ, Apply Sørco, Aibel, Subsea 7 Stavanger and Halliburton Stavanger. Almost every Norwegian Continental Shelf operator runs an inspection base here for Sleipner, Statfjord, Johan Sverdrup and Ekofisk fields.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A. Norwegian Continental Shelf operators apply NS-EN ISO 9712 + NORSOK M-501/CR-04, and CSWIP 3.1 is mandatory for offshore welding inspection — both sat separately through their own accredited bodies (PCN also widely accepted for UK-affiliated contractors).",
    salary: {
      currency: "NOK",
      levelI: "NOK 490,000–640,000/year",
      levelII: "NOK 720,000–1,000,000/year (offshore rotation premium)",
      levelIII: "NOK 1,050,000–1,600,000/year",
      usdReference: "USD 68,000–95,000 (Level II)",
    },
    examCenters: [
      { name: "DNV Stavanger Examination Centre", bodies: ["ISO 9712"] },
      { name: "Force Technology Stavanger", bodies: ["ISO 9712", "PCN"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "rotterdam",
    city: "Rotterdam",
    country: "Netherlands",
    lat: 51.9244, lng: 4.4777,
    localContext:
      "Rotterdam Europoort is Europe's largest refining and petrochemical cluster — Shell Pernis (Europe's largest refinery), BP Rotterdam, Exxon Rotterdam, Huntsman, Dow Terneuzen (just south), and the Maasvlakte container/LNG complex. Continuous turnaround and shutdown work pulls hundreds of mobile NDT crews from across Europe.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted by US-owned operators (ExxonMobil, BP). Dutch refining operators also apply NEN-EN-ISO 9712 (Stichting Hobéon administered), sat separately through its own accredited centres; PCN and CSWIP widely accepted on UK-led EPC packages.",
    salary: {
      currency: "EUR",
      levelI: "EUR 36,000–48,000/year",
      levelII: "EUR 52,000–75,000/year",
      levelIII: "EUR 85,000–125,000/year",
      usdReference: "USD 56,000–81,000 (Level II)",
    },
    examCenters: [
      { name: "Stichting Hobéon (Netherlands national NDT scheme)", bodies: ["ISO 9712"] },
      { name: "Applus+ RTD Rotterdam", bodies: ["ASNT", "PCN", "ISO 9712"] },
      { name: "Bureau Veritas Rotterdam", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "antwerp",
    city: "Antwerp",
    country: "Belgium",
    lat: 51.2194, lng: 4.4025,
    localContext:
      "Antwerp is Europe's second-largest port and petrochemical centre — ExxonMobil Antwerp Refinery, Total Antwerp, Borealis Kallo, BASF Antwerpen, INEOS Antwerp Olefins, and Air Liquide. Continuous turnaround, fabrication and offshore-pipeline supply work make Antwerp one of the highest-density NDT zones in Europe.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted by major refining operators (ExxonMobil, Total) for US-affiliated contractors. Belgian NDT certification is also administered via BeNeLux ISO 9712 schemes, sat separately through their own accredited bodies (PCN and CSWIP widely accepted too).",
    salary: {
      currency: "EUR",
      levelI: "EUR 34,000–46,000/year",
      levelII: "EUR 50,000–72,000/year",
      levelIII: "EUR 80,000–118,000/year",
      usdReference: "USD 54,000–78,000 (Level II)",
    },
    examCenters: [
      { name: "Bureau Veritas Antwerp", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ RTD Antwerp", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "barcelona",
    city: "Barcelona",
    country: "Spain",
    lat: 41.3851, lng: 2.1734,
    localContext:
      "Barcelona is Spain's second-largest industrial centre — Repsol Tarragona Refinery (just south), Cepsa Tarragona, Volkswagen Group (SEAT), Nissan Iberica, and a deep automotive and pharma-vessel supply chain. The Port of Barcelona drives marine inspection scope as well.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, used by US-owned operators. Spanish NDT also operates under UNE-EN-ISO 9712 (CERTIAEND administered), sat separately through its own accredited centres; PCN widely accepted on offshore work.",
    salary: {
      currency: "EUR",
      levelI: "EUR 30,000–42,000/year",
      levelII: "EUR 45,000–65,000/year",
      levelIII: "EUR 72,000–105,000/year",
      usdReference: "USD 49,000–70,000 (Level II)",
    },
    examCenters: [
      { name: "CERTIAEND Barcelona Examination Centre", bodies: ["ISO 9712"] },
      { name: "Bureau Veritas Barcelona", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "hamburg",
    city: "Hamburg",
    country: "Germany",
    lat: 53.5511, lng: 9.9937,
    localContext:
      "Hamburg is Germany's largest port and a major aerospace and refining hub — Airbus Hamburg Finkenwerder (A320 / A350 / A380 final assembly), Lufthansa Technik (one of the world's largest MROs), Shell Hamburg Refinery, Holborn European Marketing, and a deep shipbuilding/repair industry at Blohm+Voss.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, which underpins the Nadcap AC7114 overlay Airbus and Lufthansa Technik use. German NDT also operates under DIN-EN-ISO 9712 (DGZfP administered — Deutsche Gesellschaft für Zerstörungsfreie Prüfung), sat separately through its own accredited centres.",
    salary: {
      currency: "EUR",
      levelI: "EUR 38,000–52,000/year",
      levelII: "EUR 55,000–78,000/year",
      levelIII: "EUR 88,000–130,000/year",
      usdReference: "USD 59,000–84,000 (Level II)",
    },
    examCenters: [
      { name: "DGZfP Hamburg Examination Centre", bodies: ["ISO 9712"] },
      { name: "TUV NORD Hamburg", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Hamburg", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "marseille",
    city: "Marseille",
    country: "France",
    lat: 43.2965, lng: 5.3698,
    localContext:
      "Marseille and the Fos-Étang de Berre industrial zone host TotalEnergies La Mède (now a biorefinery), ExxonMobil Fos-sur-Mer, Esso Raffinage, ArcelorMittal Fos-sur-Mer steel works, and the major Marseille-Fos port. Refining, steel and ship-side NDT demand is high.",
    primaryCert: "COFREND",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "ASNT", "CSWIP"],
    certPathwayNote:
      "French NDT operates under COFREND (Confédération Française pour les Essais Non Destructifs), the national ISO 9712 scheme. ASNT and PCN accepted for international operators.",
    salary: {
      currency: "EUR",
      levelI: "EUR 32,000–44,000/year",
      levelII: "EUR 48,000–68,000/year",
      levelIII: "EUR 76,000–110,000/year",
      usdReference: "USD 52,000–73,000 (Level II)",
    },
    examCenters: [
      { name: "COFREND Marseille Examination Centre", bodies: ["COFREND", "ISO 9712"] },
      { name: "Bureau Veritas Marseille", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "paris",
    city: "Paris",
    country: "France",
    lat: 48.8566, lng: 2.3522,
    localContext:
      "Paris hosts the headquarters of France's industrial giants — TotalEnergies HQ, EDF, Framatome (formerly Areva NP — nuclear reactor builder), Airbus, Safran, Naval Group, and Vinci. Most NDT field crews deploy from Paris satellite bases serving nuclear (EDF Civaux, Flamanville, Penly), rail (SNCF), and aerospace.",
    primaryCert: "COFREND",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "ASNT"],
    certPathwayNote:
      "Framatome and EDF nuclear work follows COFREND COSAC (nuclear-specific) + ISO 9712. Airbus/Safran aerospace uses Nadcap AC7114. PCN accepted for cross-channel work.",
    salary: {
      currency: "EUR",
      levelI: "EUR 36,000–48,000/year",
      levelII: "EUR 52,000–75,000/year",
      levelIII: "EUR 82,000–120,000/year",
      usdReference: "USD 56,000–81,000 (Level II)",
    },
    examCenters: [
      { name: "COFREND Paris Examination Centre", bodies: ["COFREND", "ISO 9712"] },
      { name: "Bureau Veritas Paris", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "milan",
    city: "Milan",
    country: "Italy",
    lat: 45.4642, lng: 9.1900,
    localContext:
      "Milan is the financial and engineering capital of northern Italy — Eni HQ (San Donato Milanese), Saipem HQ, Tenaris (Dalmine pipe mill, just east), Pirelli HQ, and the deep automotive supply chain (Stellantis, Ferrari, Maserati). Saipem-led offshore and pipeline work generates major NDT demand globally.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, widely accepted by Saipem and Tenaris for international project work. Italian NDT also operates under UNI-EN-ISO 9712 (administered by AIPnD — Associazione Italiana Prove non Distruttive), sat separately through its own accredited centres.",
    salary: {
      currency: "EUR",
      levelI: "EUR 30,000–42,000/year",
      levelII: "EUR 46,000–66,000/year",
      levelIII: "EUR 74,000–108,000/year",
      usdReference: "USD 50,000–72,000 (Level II)",
    },
    examCenters: [
      { name: "AIPnD Milan Examination Centre", bodies: ["ISO 9712"] },
      { name: "Bureau Veritas Milan", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "gdansk",
    city: "Gdansk",
    country: "Poland",
    lat: 54.3520, lng: 18.6466,
    localContext:
      "Gdansk hosts Poland's largest shipyards — Remontowa Shiprepair Yard, Gdansk Shipyard, Stocznia Gdansk, plus the Lotos Group Gdansk Refinery (now part of PKN Orlen, one of the largest in Central Europe). The Baltic offshore wind boom is creating massive new fabrication and inspection demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A. Polish NDT also operates under PN-EN-ISO 9712 (administered by UDT — Urząd Dozoru Technicznego), sat separately through its own accredited centres; PCN and CSWIP widely accepted on offshore-wind and shipbuilding work led by Northern European EPCs.",
    salary: {
      currency: "PLN",
      levelI: "PLN 70,000–95,000/year",
      levelII: "PLN 110,000–165,000/year",
      levelIII: "PLN 180,000–270,000/year",
      usdReference: "USD 27,000–41,000 (Level II)",
    },
    examCenters: [
      { name: "UDT Gdansk Examination Centre", bodies: ["ISO 9712"] },
      { name: "Bureau Veritas Gdansk", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },

  // ──────── Africa & LatAm ───────────────────────────────────────────
  {
    slug: "lagos",
    city: "Lagos",
    country: "Nigeria",
    lat: 6.5244, lng: 3.3792,
    localContext:
      "Lagos anchors Nigeria's oil & gas economy — NNPC headquarters, Shell Nigeria (SPDC), Chevron Nigeria, ExxonMobil Nigeria (offshore), and the new Dangote Refinery (650,000 bpd — Africa's largest) on the Lekki peninsula. Offshore Niger Delta operations and Dangote turnaround work drive massive NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Nigerian operators (NNPC, Shell, Chevron, ExxonMobil) use ASNT SNT-TC-1A as the personnel basis. PCN and CSWIP widely accepted on UK-led contracting. Dangote Refinery accepts ASNT and ISO 9712.",
    salary: {
      currency: "NGN",
      levelI: "NGN 350,000–600,000/month (plus expat allowances)",
      levelII: "NGN 700,000–1,400,000/month",
      levelIII: "NGN 1,800,000–3,500,000/month",
      usdReference: "USD 950–1,900 (Level II — local-hire)",
    },
    examCenters: [
      { name: "Lloyd's Register Lagos", bodies: ["PCN", "CSWIP"] },
      { name: "Bureau Veritas Lagos", bodies: ["ASNT", "ISO 9712"] },
      { name: "DNV Lagos", bodies: ["ISO 9712"] },
    ],
    siblings: [
      { slug: "port-harcourt", label: "Port Harcourt" },
      { slug: "dubai", label: "Dubai" },
      { slug: "abu-dhabi", label: "Abu Dhabi" },
      { slug: "houston", label: "Houston" },
      { slug: "london", label: "London" },
    ],
  },
  {
    slug: "port-harcourt",
    city: "Port Harcourt",
    country: "Nigeria",
    lat: 4.8156, lng: 7.0498,
    localContext:
      "Port Harcourt is the centre of Nigeria's Niger Delta oil & gas economy — Shell Nigeria (SPDC, EA fields), Eni Nigeria (Agip), TotalEnergies Nigeria, Aiteo Eastern E&P, Indorama Eleme petrochemicals, and the Port Harcourt Refining Company. Onshore and shallow-water offshore work drives continuous NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Niger Delta operators apply ASNT SNT-TC-1A as the baseline. CSWIP 3.1 widely used on Shell SPDC fabrication packages. PCN accepted on European EPC work.",
    salary: {
      currency: "NGN",
      levelI: "NGN 320,000–550,000/month",
      levelII: "NGN 650,000–1,300,000/month",
      levelIII: "NGN 1,700,000–3,200,000/month",
      usdReference: "USD 880–1,750 (Level II — local-hire)",
    },
    examCenters: [
      { name: "Lloyd's Register Port Harcourt", bodies: ["PCN", "CSWIP"] },
      { name: "Bureau Veritas Port Harcourt", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "lagos", label: "Lagos" },
      { slug: "dubai", label: "Dubai" },
      { slug: "houston", label: "Houston" },
      { slug: "london", label: "London" },
      { slug: "abu-dhabi", label: "Abu Dhabi" },
    ],
  },
  {
    slug: "sao-paulo",
    city: "São Paulo",
    country: "Brazil",
    lat: -23.5505, lng: -46.6333,
    localContext:
      "São Paulo is Brazil's industrial capital — Petrobras HQ (Rio), with the Cubatão refinery and Petrobras São Paulo offices, plus Embraer (the world's third-largest commercial aircraft maker, São José dos Campos), Volkswagen do Brasil, and a deep automotive and offshore-supplier base. Pre-salt deepwater work drives huge NDT demand.",
    primaryCert: "ABENDI",
    secondaryCert: "ISO 9712",
    otherCerts: ["SNQC", "ASNT", "PCN"],
    certPathwayNote:
      "Brazilian NDT is governed by ABENDI (Associação Brasileira de Ensaios Não Destrutivos) and SNQC/SNQ (Sistema Nacional de Qualificação e Certificação). Petrobras N-1593 standard sets personnel requirements. ASNT and PCN accepted on international packages.",
    salary: {
      currency: "BRL",
      levelI: "BRL 4,500–7,000/month",
      levelII: "BRL 8,500–15,000/month",
      levelIII: "BRL 18,000–32,000/month",
      usdReference: "USD 1,650–2,900 (Level II)",
    },
    examCenters: [
      { name: "ABENDI São Paulo Examination Centre", bodies: ["ABENDI", "SNQC", "ISO 9712"] },
      { name: "Bureau Veritas São Paulo", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "mexico-city", label: "Mexico City" },
      { slug: "houston", label: "Houston" },
      { slug: "calgary", label: "Calgary" },
      { slug: "dubai", label: "Dubai" },
      { slug: "london", label: "London" },
    ],
  },
  {
    slug: "mexico-city",
    city: "Mexico City",
    country: "Mexico",
    lat: 19.4326, lng: -99.1332,
    localContext:
      "Mexico City is the headquarters city of PEMEX (Petróleos Mexicanos — Mexico's state oil company), with operations spanning Salina Cruz, Cadereyta, Tula, Salamanca and Madero refineries, plus PEMEX E&P offshore in the Bay of Campeche. Automotive (Nissan, GM, FCA Mexico) and aerospace MRO (Bombardier Querétaro) add scope.",
    primaryCert: "ASNT",
    secondaryCert: "CONOCER",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "PEMEX standards (NRF-031, NRF-032) recognise ASNT SNT-TC-1A as the personnel qualification basis. CONOCER is the national Mexican competency-certification body, increasingly required for local-hire NDT roles. ISO 9712 accepted on export work.",
    salary: {
      currency: "MXN",
      levelI: "MXN 22,000–38,000/month",
      levelII: "MXN 42,000–78,000/month",
      levelIII: "MXN 90,000–170,000/month",
      usdReference: "USD 2,200–4,100 (Level II)",
    },
    examCenters: [
      { name: "IMP — Instituto Mexicano del Petróleo (Mexico City)", bodies: ["ASNT", "CONOCER"] },
      { name: "Bureau Veritas Mexico City", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "corpus-christi", label: "Corpus Christi" },
      { slug: "sao-paulo", label: "São Paulo" },
      { slug: "los-angeles", label: "Los Angeles" },
      { slug: "san-diego", label: "San Diego" },
    ],
  },

  // ──────── COUNTRY / REGION TRAINING PAGES ──────────────────────────
  {
    slug: "australia",
    city: "Australia",
    country: "Australia",
    lat: -25.2744, lng: 133.7751,
    isCountry: true,
    localContext:
      "Australia's NDT market is dominated by LNG (Woodside North West Shelf + Pluto + Scarborough, Chevron Gorgon + Wheatstone, Inpex Ichthys), iron ore (BHP, Rio Tinto, FMG in the Pilbara), and Eastern Seaboard CSG-LNG (Santos, Origin, Shell QGC). National training centres in Perth, Brisbane, Melbourne, Sydney and Adelaide serve a high-paying market with AINDT as the home certification body.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, widely accepted for US-affiliated owners (Chevron, ExxonMobil) and recognised globally. Local Australian employers also commonly require AINDT (Australia's ISO 9712 scheme), sat separately through AINDT's own accredited centres; PCN/CSWIP appear on UK-led offshore packages (Subsea 7, Saipem).",
    salary: {
      currency: "AUD",
      levelI: "AUD 70,000–100,000/year",
      levelII: "AUD 105,000–165,000/year (offshore rotation premium)",
      levelIII: "AUD 165,000–250,000/year",
      usdReference: "USD 68,000–108,000 (Level II)",
    },
    examCenters: [
      { name: "AINDT Perth", bodies: ["AINDT", "ISO 9712"] },
      { name: "AINDT Brisbane", bodies: ["AINDT", "ISO 9712"] },
      { name: "AINDT Melbourne", bodies: ["AINDT", "ISO 9712"] },
      { name: "AINDT Sydney", bodies: ["AINDT", "ISO 9712"] },
    ],
    siblings: AUSTRALIA_SIBLINGS,
  },
  {
    slug: "brazil",
    city: "Brazil",
    country: "Brazil",
    lat: -14.2350, lng: -51.9253,
    isCountry: true,
    localContext:
      "Brazil's NDT market is anchored by Petrobras pre-salt deepwater developments (Búzios, Mero, Tupi, Atapu fields) and the world-class Embraer aerospace cluster in São José dos Campos. ABENDI is the national certification body; SNQC governs personnel qualification under Petrobras standards. Major shipyards in Rio and Niterói add scope.",
    primaryCert: "ABENDI",
    secondaryCert: "SNQC",
    otherCerts: ["ISO 9712", "ASNT", "PCN"],
    certPathwayNote:
      "Petrobras N-1593 is the master personnel-qualification standard. ABENDI administers domestic certification; SNQC certifies under the national scheme. ASNT and PCN accepted on international EPC packages.",
    salary: {
      currency: "BRL",
      levelI: "BRL 4,000–6,500/month",
      levelII: "BRL 8,000–14,500/month",
      levelIII: "BRL 17,000–30,000/month",
      usdReference: "USD 1,550–2,800 (Level II)",
    },
    examCenters: [
      { name: "ABENDI São Paulo", bodies: ["ABENDI", "SNQC", "ISO 9712"] },
      { name: "ABENDI Rio de Janeiro", bodies: ["ABENDI", "SNQC", "ISO 9712"] },
      { name: "ABENDI Macaé", bodies: ["ABENDI", "SNQC"] },
    ],
    siblings: [
      { slug: "sao-paulo", label: "São Paulo" },
      { slug: "mexico-city", label: "Mexico City" },
      { slug: "houston", label: "Houston" },
      { slug: "london", label: "London" },
      { slug: "dubai", label: "Dubai" },
    ],
  },
  {
    slug: "canada",
    city: "Canada",
    country: "Canada",
    lat: 56.1304, lng: -106.3468,
    isCountry: true,
    localContext:
      "Canada's NDT market spans nine core industrial hubs, each demanding a different method mix: Alberta oil sands and pipelines around Calgary, Edmonton and Fort McMurray (Suncor, Cenovus, Imperial Oil, CNRL, Enbridge, TC Energy); East Coast shipbuilding and refining around Halifax (Irving Shipbuilding) and Saint John (the Irving Oil Refinery — Canada's largest, at over 320,000 bpd); West Coast LNG and marine work around Vancouver (LNG Canada Kitimat, Seaspan Shipyards); Quebec aerospace around Montreal (Bombardier, Pratt & Whitney Canada); Manitoba aerospace composites and engine MRO around Winnipeg (Boeing Winnipeg, StandardAero); and Ontario's Chemical Valley refining-and-petrochemical cluster around Sarnia (Imperial Oil, Suncor, Shell, NOVA Chemicals) — Canada's second-largest such cluster after Alberta's Industrial Heartland. Most work in these markets asks for the same national personnel certification, CAN/CGSB-48.9712.",
    primaryCert: "CGSB",
    secondaryCert: "ASNT",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "CAN/CGSB-48.9712 is Canada's national standard for NDT personnel certification, an identical adoption of ISO 9712, and most Canadian NDT work asks for it. Certificates are issued by a third-party certification body, the Natural Resources Canada NDT Certification Body (NDTCB) or CWB Group; CWB Group states there is no difference in validity, recognition or technical requirements between the two. The Canadian General Standards Board, which published the standard, ceased operations on April 1, 2026; the standard remains valid through its current cycle, and NRCan says its certification services continue without change. Method training for that certification must come from a Recognized Training Organization. ASNT SNT-TC-1A runs alongside it for employers that operate an ASNT written practice, often US-owned contractors and cross-border crews, so some technicians hold both. CSA Z662 governs pipeline welding nationally on top of either personnel scheme.",
    salary: {
      currency: "CAD",
      levelI: "CAD 56,000–78,000/year",
      levelII: "CAD 78,000–125,000/year (oil sands premium)",
      levelIII: "CAD 120,000–185,000/year",
      usdReference: "USD 58,000–93,000 (Level II)",
    },
    examCenters: [
      { name: "SAIT NDT Office, Calgary (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "NAIT, Edmonton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "BCIT School of Energy, Burnaby (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "Red River College Polytech, Winnipeg (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "CINDE, Hamilton (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
      { name: "CWB Group: Nisku, Winnipeg, Milton and Laval (NRCan Authorized Examination Centre)", bodies: ["CGSB"] },
    ],
    siblings: CANADA_SIBLINGS,
  },
  {
    slug: "malaysia",
    city: "Malaysia",
    country: "Malaysia",
    lat: 4.2105, lng: 101.9758,
    isCountry: true,
    localContext:
      "Malaysia's NDT market is anchored by Petronas — the national oil company — and its subsidiaries (MISC, Petronas Carigali, Petronas Chemicals). Major industrial assets include the Pengerang Integrated Petroleum Complex (RAPID), MMHE Pasir Gudang yard, Sapura Energy and Dialog Group facilities. Petronas Technical Specifications (PTS) govern most NDT work.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Petronas PTS specifications accept ASNT SNT-TC-1A and ISO 9712 interchangeably. PCN and CSWIP widely accepted on UK-led FPSO and offshore packages. MMHE shipyard follows ABS / Lloyd's Register protocols.",
    salary: {
      currency: "MYR",
      levelI: "MYR 3,200–5,200/month",
      levelII: "MYR 6,000–11,500/month",
      levelIII: "MYR 13,000–24,000/month",
      usdReference: "USD 1,300–2,500 (Level II)",
    },
    examCenters: [
      { name: "PETRONAS Leadership Centre Bangi", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV NORD Malaysia Kuala Lumpur", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Kuala Lumpur", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: SE_ASIA_SIBLINGS,
  },
  {
    slug: "norway",
    city: "Norway",
    country: "Norway",
    lat: 60.4720, lng: 8.4689,
    isCountry: true,
    localContext:
      "Norway's NDT market is anchored by Equinor and the Norwegian Continental Shelf — Johan Sverdrup, Snorre, Ekofisk, Statfjord, Sleipner, plus pre-development fields like Castberg. Major contractors include Aker BP, Aker Solutions, TechnipFMC, Subsea 7 and Apply Sørco. NORSOK M-501 and CR-04 govern personnel qualification.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A. Norwegian Continental Shelf operators also apply NS-EN-ISO 9712 + NORSOK M-501/CR-04, sat separately through their own accredited bodies, and CSWIP 3.1 is mandatory for offshore welding inspection (PCN also widely accepted for UK-affiliated contractors).",
    salary: {
      currency: "NOK",
      levelI: "NOK 480,000–640,000/year",
      levelII: "NOK 720,000–1,050,000/year (offshore rotation premium)",
      levelIII: "NOK 1,050,000–1,650,000/year",
      usdReference: "USD 68,000–99,000 (Level II)",
    },
    examCenters: [
      { name: "DNV Stavanger", bodies: ["ISO 9712"] },
      { name: "DNV Oslo", bodies: ["ISO 9712"] },
      { name: "DNV Bergen", bodies: ["ISO 9712"] },
      { name: "Force Technology Stavanger", bodies: ["ISO 9712", "PCN"] },
    ],
    siblings: UK_NORTH_EU_SIBLINGS,
  },
  {
    slug: "philippines",
    city: "Philippines",
    country: "Philippines",
    lat: 12.8797, lng: 121.7740,
    isCountry: true,
    localContext:
      "The Philippines' NDT market is centred on Petron Bataan Refinery, the Pilipinas Shell Tabangao depot, Hanjin Subic shipyard legacy ops (now Cerberus / Agile), Petron Limay, Aboitiz Power generation fleet, and an expanding semiconductor manufacturing base. Maritime, refining and power-gen drive NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Petron and Pilipinas Shell follow ASNT SNT-TC-1A. Shipyard work uses ABS / Lloyd's Register class protocols. PCN/CSWIP widely accepted on international fabrication contracts.",
    salary: {
      currency: "PHP",
      levelI: "PHP 30,000–55,000/month",
      levelII: "PHP 60,000–115,000/month",
      levelIII: "PHP 130,000–240,000/month",
      usdReference: "USD 1,050–2,000 (Level II)",
    },
    examCenters: [
      { name: "TUV Rheinland Philippines Manila", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Manila", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: SE_ASIA_SIBLINGS,
  },
  {
    slug: "south-korea",
    city: "South Korea",
    country: "South Korea",
    lat: 35.9078, lng: 127.7669,
    isCountry: true,
    localContext:
      "South Korea is the world's largest shipbuilding centre — HD Hyundai Heavy Industries (Ulsan), Samsung Heavy Industries (Geoje), Hanwha Ocean (formerly DSME, Geoje). Refining is dominated by SK Energy, S-Oil, GS Caltex and Hyundai Oilbank. Nuclear power (KEPCO, KHNP) adds a major specialised NDT segment.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Korean shipyards run dual-track KS (Korean Standards) + ASNT SNT-TC-1A for export work. Major refining operators use ASNT + API 510/570/653. KEPCO/KHNP nuclear work uses ASME III/V/IX + ASNT.",
    salary: {
      currency: "KRW",
      levelI: "KRW 38M–55M/year",
      levelII: "KRW 62M–92M/year",
      levelIII: "KRW 105M–165M/year",
      usdReference: "USD 47,000–70,000 (Level II)",
    },
    examCenters: [
      { name: "KSNT (Korean Society for NDT) Seoul Examination Centre", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV NORD Korea Ulsan", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Busan", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: SE_ASIA_SIBLINGS,
  },
  {
    slug: "uae",
    city: "UAE",
    country: "UAE",
    lat: 23.4241, lng: 53.8478,
    isCountry: true,
    localContext:
      "The UAE NDT market is dominated by ADNOC Group (ADNOC Onshore, Offshore, Refining, Gas, Borouge), DEWA, and the UAE Barakah Nuclear Power Plant operated by ENEC. Major fabrication and EPC contractors include Petrofac, Tecnimont, NPCC, Lamprell, and dozens of mid-tier yards across Hamriyah and Mussafah.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP", "SAEP"],
    certPathwayNote:
      "ADNOC contractor specifications accept ASNT SNT-TC-1A and ISO 9712 interchangeably. CSWIP 3.1 mandatory for welding inspector roles. PCN accepted on UK / European EPC packages. Aramco SAEP-1112 honoured for cross-border crews.",
    salary: {
      currency: "AED",
      levelI: "AED 5,000–8,000/month (tax-free)",
      levelII: "AED 9,000–16,000/month (tax-free)",
      levelIII: "AED 18,000–32,000/month (tax-free)",
      usdReference: "USD 2,450–4,350 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Abu Dhabi", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV Rheinland Dubai", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ Velosi Abu Dhabi", bodies: ["ASNT", "PCN", "ISO 9712"] },
      { name: "Lloyd's Register Sharjah", bodies: ["PCN", "CSWIP"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "oman",
    city: "Oman",
    country: "Oman",
    lat: 21.4735, lng: 55.9754,
    isCountry: true,
    localContext:
      "Oman's NDT market is anchored by PDO (Petroleum Development Oman — Shell-operated, 60% state-owned), OQ (state oil/petrochem), Oman LNG (Qalhat), Daleel Petroleum, BP Oman (Khazzan tight gas), and the Sohar/Duqm industrial corridors. Continuous turnarounds and major capex projects keep NDT demand high.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "PDO SP-1191 specifications align with ASNT SNT-TC-1A. ISO 9712 broadly accepted on OQ and Oman LNG projects. PCN appears on UK/EU-led EPC packages.",
    salary: {
      currency: "OMR",
      levelI: "OMR 400–650/month (tax-free)",
      levelII: "OMR 750–1,400/month (tax-free)",
      levelIII: "OMR 1,500–2,800/month (tax-free)",
      usdReference: "USD 1,950–3,650 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Muscat", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV Middle East Muscat", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Sohar", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: GCC_SIBLINGS,
  },
  {
    slug: "nigeria",
    city: "Nigeria",
    country: "Nigeria",
    lat: 9.0820, lng: 8.6753,
    isCountry: true,
    localContext:
      "Nigeria's NDT market is one of Africa's largest — NNPC, Shell SPDC, Chevron Nigeria, ExxonMobil Nigeria (offshore), TotalEnergies Nigeria, Eni / Agip Nigeria, the new Dangote Refinery (650,000 bpd Lekki — Africa's largest), and the long-troubled Port Harcourt, Warri and Kaduna NNPC refineries currently undergoing rehabilitation.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Nigerian operators (NNPC, Shell, Chevron, ExxonMobil) use ASNT SNT-TC-1A. PCN and CSWIP widely accepted on UK-led contracting. Dangote Refinery accepts ASNT and ISO 9712.",
    salary: {
      currency: "NGN",
      levelI: "NGN 330,000–570,000/month",
      levelII: "NGN 670,000–1,350,000/month",
      levelIII: "NGN 1,750,000–3,300,000/month",
      usdReference: "USD 900–1,850 (Level II — local-hire)",
    },
    examCenters: [
      { name: "Lloyd's Register Lagos", bodies: ["PCN", "CSWIP"] },
      { name: "Lloyd's Register Port Harcourt", bodies: ["PCN", "CSWIP"] },
      { name: "Bureau Veritas Lagos", bodies: ["ASNT", "ISO 9712"] },
      { name: "DNV Lagos", bodies: ["ISO 9712"] },
    ],
    siblings: [
      { slug: "lagos", label: "Lagos" },
      { slug: "port-harcourt", label: "Port Harcourt" },
      { slug: "dubai", label: "Dubai" },
      { slug: "houston", label: "Houston" },
      { slug: "london", label: "London" },
    ],
  },
  {
    slug: "mexico",
    city: "Mexico",
    country: "Mexico",
    lat: 23.6345, lng: -102.5528,
    isCountry: true,
    localContext:
      "Mexico's NDT market is anchored by PEMEX — the national oil company — operating Salina Cruz, Cadereyta, Tula, Salamanca, Madero refineries plus offshore Cantarell, Ku-Maloob-Zaap, and the new Dos Bocas refinery. Automotive manufacturing (Nissan Aguascalientes, GM Ramos Arizpe, FCA Saltillo) and aerospace (Bombardier Querétaro, Safran Querétaro) add scope.",
    primaryCert: "ASNT",
    secondaryCert: "CONOCER",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "PEMEX NRF-031 / NRF-032 standards accept ASNT SNT-TC-1A. CONOCER is the national Mexican competency-certification body for local-hire NDT roles. ISO 9712 accepted on export work.",
    salary: {
      currency: "MXN",
      levelI: "MXN 21,000–36,000/month",
      levelII: "MXN 40,000–75,000/month",
      levelIII: "MXN 88,000–165,000/month",
      usdReference: "USD 2,100–3,950 (Level II)",
    },
    examCenters: [
      { name: "IMP — Instituto Mexicano del Petróleo (Mexico City)", bodies: ["ASNT", "CONOCER"] },
      { name: "Bureau Veritas Mexico City", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Monterrey", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "mexico-city", label: "Mexico City" },
      { slug: "houston", label: "Houston" },
      { slug: "corpus-christi", label: "Corpus Christi" },
      { slug: "sao-paulo", label: "São Paulo" },
      { slug: "los-angeles", label: "Los Angeles" },
    ],
  },

  // ── Training expansion 2026-05-24 ──────────────────────────────
  // 15 new training cities — Texas Gulf petrochem sub-cities, UAE
  // alternative ports, India Tier-2 industrial corridors, and missing
  // US mid-tier industrial hubs.
  {
    slug: "baytown",
    city: "Baytown",
    country: "USA",
    lat: 29.7355, lng: -94.9774,
    localContext:
      "Baytown is home to ExxonMobil Baytown Refinery (one of the largest in North America), ExxonMobil Baytown Olefins Plant, Chevron Phillips Cedar Bayou complex, and Covestro Baytown polymers. Daily turnaround and capital-project NDT volume is dominated by Acuren, MISTRAS, and Team Industrial Services serving ExxonMobil's integrated complex.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "ExxonMobil Baytown follows ASNT SNT-TC-1A with API 510 / 570 / 653 for in-service inspection. AWS CWI is required for welding inspection on capital projects.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 64,000–92,000",
    },
    examCenters: [
      { name: "Acuren Baytown", bodies: ["ASNT"] },
      { name: "MISTRAS Group Baytown", bodies: ["ASNT"] },
      { name: "Team Industrial Services Baytown", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "beaumont", label: "Beaumont" },
      { slug: "corpus-christi", label: "Corpus Christi" },
      { slug: "lake-charles", label: "Lake Charles" },
      { slug: "new-orleans", label: "New Orleans" },
    ],
  },
  {
    slug: "galveston",
    city: "Galveston",
    country: "USA",
    lat: 29.3013, lng: -94.7977,
    localContext:
      "Galveston and Galveston Bay host Marathon Petroleum Galveston Bay Refinery (former BP Texas City), Valero Texas City Refinery, and the Port of Galveston cruise & offshore terminals. The Houston Ship Channel runs through Galveston Bay, supplying NDT work for tank farms, jetty pipework, and offshore fabrication yards at Pelican Island.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Texas Gulf Coast refineries and marine fabrication follow ASNT SNT-TC-1A with API 510 / 570 / 653. CSWIP and AWS CWI are required for offshore fabrication weld inspection.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–58,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 105,000–148,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Acuren Texas City", bodies: ["ASNT"] },
      { name: "MISTRAS Group Texas City", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "baytown", label: "Baytown" },
      { slug: "beaumont", label: "Beaumont" },
      { slug: "corpus-christi", label: "Corpus Christi" },
      { slug: "lake-charles", label: "Lake Charles" },
    ],
  },
  {
    slug: "odessa",
    city: "Odessa",
    country: "USA",
    lat: 31.8457, lng: -102.3676,
    localContext:
      "Odessa sits alongside Midland in the Permian Basin and is the operational base for many drilling, completion, and midstream contractors — Halliburton, Schlumberger (SLB), Baker Hughes, NOV, and Liberty Oilfield Services. NDT focus is on frac iron, manifolds, midstream pipelines, gas processing plants (Targa, Enterprise Products), and refinery operations.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Permian Basin operators use ASNT SNT-TC-1A. API 1104 weld inspection on cross-country pipelines is mandatory. AWS CWI is the common welding inspection credential.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–64,000/year",
      levelII: "USD 70,000–105,000/year (Permian premium + per diem)",
      levelIII: "USD 115,000–170,000/year",
      usdReference: "USD 70,000–105,000",
    },
    examCenters: [
      { name: "Acuren Odessa", bodies: ["ASNT"] },
      { name: "MISTRAS Group Midland-Odessa", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "midland", label: "Midland" },
      { slug: "houston", label: "Houston" },
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "oklahoma-city", label: "Oklahoma City" },
      { slug: "tulsa", label: "Tulsa" },
    ],
  },
  {
    slug: "port-arthur",
    city: "Port Arthur",
    country: "USA",
    lat: 29.8850, lng: -93.9400,
    localContext:
      "Port Arthur is home to Motiva Port Arthur Refinery (largest refinery in North America at 636,500 bpd), Valero Port Arthur Refinery, Total Energies Port Arthur Refinery, and Sempra Energy's Port Arthur LNG project under construction by Bechtel. The continuous mix of refinery turnarounds and LNG construction creates one of the highest NDT demand corridors in the United States.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Texas Gulf Coast refineries and LNG construction use ASNT SNT-TC-1A with API 510 / 570 / 653 for in-service inspection. CSWIP 3.1 is widely accepted at LNG EPC sites led by Bechtel.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–94,000/year (LNG project premium + OT)",
      levelIII: "USD 108,000–160,000/year",
      usdReference: "USD 64,000–94,000",
    },
    examCenters: [
      { name: "Acuren Port Arthur", bodies: ["ASNT"] },
      { name: "MISTRAS Group Port Arthur", bodies: ["ASNT"] },
      { name: "Team Industrial Services Port Arthur", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "beaumont", label: "Beaumont" },
      { slug: "lake-charles", label: "Lake Charles" },
      { slug: "houston", label: "Houston" },
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "new-orleans", label: "New Orleans" },
    ],
  },
  {
    slug: "pasadena-texas",
    city: "Pasadena",
    country: "USA",
    lat: 29.6911, lng: -95.2091,
    localContext:
      "Pasadena, Texas sits along the Houston Ship Channel and hosts Chevron Pasadena Refinery (formerly Petrobras America), Kinder Morgan terminals, LyondellBasell Channelview Complex (across the channel), and large fabrication yards. The Ship Channel pipework, tankage and dock-side loading systems drive continuous API 570 / API 653 in-service inspection volume.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Houston Ship Channel facilities use ASNT SNT-TC-1A with API 510 / 570 / 653 for in-service inspection. AWS CWI is required for welding inspection on capital projects.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 64,000–92,000",
    },
    examCenters: [
      { name: "Acuren Pasadena", bodies: ["ASNT"] },
      { name: "MISTRAS Group Pasadena", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "baytown", label: "Baytown" },
      { slug: "deer-park", label: "Deer Park" },
      { slug: "galveston", label: "Galveston" },
      { slug: "beaumont", label: "Beaumont" },
    ],
  },
  {
    slug: "deer-park",
    city: "Deer Park",
    country: "USA",
    lat: 29.7050, lng: -95.1230,
    localContext:
      "Deer Park, Texas hosts Pemex Deer Park Refinery (acquired from Shell in 2022), Shell Deer Park Chemicals, LyondellBasell Channelview, Kinder Morgan Galena Park terminals and large tank-farm operations along the Houston Ship Channel. The Pemex acquisition triggered a wave of capital re-investment and continuing API 510 / 570 / 653 inspection programs.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Houston Ship Channel refineries use ASNT SNT-TC-1A with API 510 / 570 / 653 in-service inspection. Pemex Deer Park additionally requires bilingual inspection documentation in Spanish.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 64,000–92,000",
    },
    examCenters: [
      { name: "Acuren Deer Park", bodies: ["ASNT"] },
      { name: "MISTRAS Group Deer Park", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "pasadena-texas", label: "Pasadena" },
      { slug: "baytown", label: "Baytown" },
      { slug: "galveston", label: "Galveston" },
      { slug: "beaumont", label: "Beaumont" },
    ],
  },
  {
    slug: "sugar-land",
    city: "Sugar Land",
    country: "USA",
    lat: 29.6196, lng: -95.6349,
    localContext:
      "Sugar Land hosts the corporate and engineering offices for many oilfield service majors — Schlumberger (SLB), Nalco Champion, CGG, Noble Drilling, and Western Geco. While there is less heavy plant inspection inside Sugar Land itself, Level II/III NDT engineers based here support Permian, offshore Gulf, and international projects through SLB and Halliburton technology centers.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Service-company engineering offices use ASNT Level III + CSWIP / PCN for inspection methods development, plus API 1104 for pipeline weld procedure qualification.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–62,000/year",
      levelII: "USD 68,000–95,000/year (engineering office premium)",
      levelIII: "USD 115,000–165,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Acuren Houston (West)", bodies: ["ASNT"] },
      { name: "MISTRAS Houston Engineering Center", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "pasadena-texas", label: "Pasadena" },
      { slug: "baytown", label: "Baytown" },
      { slug: "beaumont", label: "Beaumont" },
      { slug: "corpus-christi", label: "Corpus Christi" },
    ],
  },
  {
    slug: "jebel-ali",
    city: "Jebel Ali",
    country: "UAE",
    lat: 25.0093, lng: 55.0617,
    localContext:
      "Jebel Ali Free Zone (JAFZA) and Jebel Ali Port together form one of the largest industrial and logistics hubs in the Middle East. EMAL / Emirates Global Aluminium (EGA) Jebel Ali smelter, DEWA M-Station power plant, DUBAL fabrication facilities, Drydocks World shipyards and over 7,000 multinational manufacturing/engineering firms drive constant demand for ASNT and CSWIP certified inspectors.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "UAE industrial sector predominantly uses ASNT SNT-TC-1A and ISO 9712. CSWIP 3.1 is the dominant welding inspection credential at JAFZA fabrication shops. Drydocks World additionally requires Lloyd's Register surveyor approval.",
    salary: {
      currency: "AED",
      levelI: "AED 6,000–10,000/month",
      levelII: "AED 12,000–22,000/month",
      levelIII: "AED 28,000–55,000/month",
      usdReference: "USD 3,250–6,000",
    },
    examCenters: [
      { name: "Bureau Veritas Jebel Ali", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV SUD Middle East Jebel Ali", bodies: ["ASNT", "PCN", "ISO 9712"] },
      { name: "TWI Middle East — CSWIP/PCN", bodies: ["CSWIP", "PCN"] },
    ],
    siblings: [
      { slug: "dubai", label: "Dubai" },
      { slug: "abu-dhabi", label: "Abu Dhabi" },
      { slug: "sharjah", label: "Sharjah" },
      { slug: "ras-al-khaimah", label: "Ras Al Khaimah" },
      { slug: "fujairah", label: "Fujairah" },
    ],
  },
  {
    slug: "fujairah",
    city: "Fujairah",
    country: "UAE",
    lat: 25.1288, lng: 56.3265,
    localContext:
      "Fujairah is the bunkering capital of the Middle East and the eastern oil export terminal for Abu Dhabi Crude Oil Pipeline (ADCOP) bypassing the Strait of Hormuz. ADNOC Fujairah Refinery, VTTI Fujairah Terminal, Vopak Horizon Fujairah, Brooge Energy and Gulf Petrochem operate massive tank farms and jetty pipework. NDT demand centers on API 653 tank inspection and pipeline weld inspection.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Fujairah tankage and bunkering operations follow ASNT SNT-TC-1A with API 653 for above-ground storage tanks. CSWIP 3.1 is required at ADNOC EPC contracts.",
    salary: {
      currency: "AED",
      levelI: "AED 6,500–10,500/month",
      levelII: "AED 13,000–24,000/month (tank-farm project premium)",
      levelIII: "AED 30,000–58,000/month",
      usdReference: "USD 3,540–6,535",
    },
    examCenters: [
      { name: "Bureau Veritas Fujairah", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV SUD Fujairah", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: [
      { slug: "dubai", label: "Dubai" },
      { slug: "abu-dhabi", label: "Abu Dhabi" },
      { slug: "sharjah", label: "Sharjah" },
      { slug: "ras-al-khaimah", label: "Ras Al Khaimah" },
      { slug: "jebel-ali", label: "Jebel Ali" },
    ],
  },
  {
    slug: "pune",
    city: "Pune",
    country: "India",
    lat: 18.5204, lng: 73.8567,
    localContext:
      "Pune is one of India's largest manufacturing and auto-component hubs — Tata Motors, Bajaj Auto, Mahindra & Mahindra, Bharat Forge, Kirloskar, Cummins India, Thyssenkrupp Industries, and Forbes Marshall all run major fabrication and machining operations. Pune also hosts BARC's nuclear research support contractors and Defence Research and Development Organisation (DRDO) facilities.",
    primaryCert: "ISNT",
    secondaryCert: "ASNT",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Indian automotive and heavy fabrication sectors follow ISNT NDT Level I-III (aligned with ISO 9712). ASNT SNT-TC-1A is required for export-oriented suppliers to GE, Caterpillar, and ASME-stamped pressure vessel work.",
    salary: {
      currency: "INR",
      levelI: "INR 2.4–4.2 LPA",
      levelII: "INR 4.8–9.0 LPA",
      levelIII: "INR 11–22 LPA",
      usdReference: "USD 5,750–10,800",
    },
    examCenters: [
      { name: "ISNT Pune Chapter", bodies: ["ISNT"] },
      { name: "QUEST Pune (ASNT-recognized)", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Pune", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "mumbai", label: "Mumbai" },
      { slug: "bangalore", label: "Bangalore" },
      { slug: "chennai", label: "Chennai" },
      { slug: "vadodara", label: "Vadodara" },
      { slug: "surat", label: "Surat" },
    ],
  },
  {
    slug: "vadodara",
    city: "Vadodara",
    country: "India",
    lat: 22.3072, lng: 73.1812,
    localContext:
      "Vadodara is the headquarters of L&T Hydrocarbon Engineering, GAIL India, IOC Koyali Refinery (273,000 bpd) and Gujarat Refinery, ONGC's largest Western Onshore Asset, and is the engineering capital of Gujarat's industrial corridor. Heavy refining, fertilizer plants (GSFC), and petrochemical assets drive non-stop ASNT/ISNT Level II demand.",
    primaryCert: "ISNT",
    secondaryCert: "ASNT",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "Indian refining and petrochemical sector follows ISNT NDT Level I-III. ASNT SNT-TC-1A is required at IOC, BPCL, HPCL, RIL refineries and L&T Hydrocarbon engineering projects. CSWIP 3.1 is used at L&T fabrication shops exporting to GCC clients.",
    salary: {
      currency: "INR",
      levelI: "INR 2.4–4.0 LPA",
      levelII: "INR 4.5–8.5 LPA",
      levelIII: "INR 10.5–21 LPA",
      usdReference: "USD 5,400–10,200",
    },
    examCenters: [
      { name: "ISNT Vadodara Chapter", bodies: ["ISNT"] },
      { name: "L&T Welding Research and Development Center", bodies: ["ASNT", "CSWIP"] },
      { name: "Bureau Veritas Vadodara", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "surat", label: "Surat" },
      { slug: "mumbai", label: "Mumbai" },
      { slug: "pune", label: "Pune" },
      { slug: "chennai", label: "Chennai" },
      { slug: "kochi", label: "Kochi" },
    ],
  },
  {
    slug: "surat",
    city: "Surat",
    country: "India",
    lat: 21.1702, lng: 72.8311,
    localContext:
      "Surat hosts ONGC Hazira complex, Essar Steel (now ArcelorMittal Nippon Steel India) Hazira, Reliance Industries Hazira manufacturing division, L&T Heavy Engineering Hazira, and Shell India's Hazira LNG terminal. The Hazira industrial belt is one of India's densest fabrication, gas processing, and steel production zones.",
    primaryCert: "ISNT",
    secondaryCert: "ASNT",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "Hazira heavy-engineering complex follows ISNT NDT Level I-III for domestic projects and ASNT SNT-TC-1A for export fabrication (oil & gas modules, pressure vessels, offshore jackets). CSWIP 3.1 is mandatory at L&T Heavy Engineering for client-witnessed welding inspection.",
    salary: {
      currency: "INR",
      levelI: "INR 2.4–4.0 LPA",
      levelII: "INR 4.5–8.5 LPA",
      levelIII: "INR 10.5–21 LPA",
      usdReference: "USD 5,400–10,200",
    },
    examCenters: [
      { name: "ISNT Surat Chapter", bodies: ["ISNT"] },
      { name: "L&T Heavy Engineering Hazira Training Center", bodies: ["ASNT", "CSWIP"] },
      { name: "ONGC Hazira NDT Training Cell", bodies: ["ISNT", "ASNT"] },
    ],
    siblings: [
      { slug: "vadodara", label: "Vadodara" },
      { slug: "mumbai", label: "Mumbai" },
      { slug: "pune", label: "Pune" },
      { slug: "ahmedabad", label: "Ahmedabad" },
      { slug: "kochi", label: "Kochi" },
    ],
  },
  {
    slug: "huntsville",
    city: "Huntsville",
    country: "USA",
    lat: 34.7304, lng: -86.5861,
    localContext:
      "Huntsville is the heart of US aerospace and defense — NASA Marshall Space Flight Center, Boeing Space Launch System, Blue Origin, United Launch Alliance, Lockheed Martin Missiles & Fire Control, Northrop Grumman, Aerojet Rocketdyne, Dynetics (Leidos), and the US Army Redstone Arsenal. NDT demand is concentrated in aerospace composites, rocket motor case inspection, and welded aluminum / titanium components.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP"],
    certPathwayNote:
      "Huntsville employers certify technicians under their own written practice. Space, missile and Army aviation contracts name the personnel standard and the NDT procedure, and many NDT suppliers are Nadcap-audited; Level II in UT, PT, MT or ET is the common entry point.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–62,000/year",
      levelII: "USD 68,000–95,000/year (aerospace clearance premium)",
      levelIII: "USD 115,000–165,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "MISTRAS Group Huntsville", bodies: ["ASNT"] },
      { name: "Acuren Huntsville", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "nashville", label: "Nashville" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "houston", label: "Houston" },
      { slug: "mobile", label: "Mobile" },
      { slug: "dallas", label: "Dallas" },
    ],
  },
  {
    slug: "orlando",
    city: "Orlando",
    country: "USA",
    lat: 28.5383, lng: -81.3792,
    localContext:
      "Orlando is a major aerospace and simulation hub — Lockheed Martin Missiles & Fire Control Orlando, Mitsubishi Power Americas (gas turbines), Siemens Energy turbine service center, Northrop Grumman, L3Harris Technologies, and the OUC Stanton Energy Center. Power-gen turbine MRO and aerospace component inspection are the primary NDT workloads.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP"],
    certPathwayNote:
      "Power-gen turbine MRO uses ASNT SNT-TC-1A with API 510 / 570 for ancillary plant. Aerospace work follows customer requirements with NADCAP audit. Both Mitsubishi Power and Siemens Energy require Level II UT/PT/MT/ET per the OEM procedure.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "MISTRAS Group Orlando", bodies: ["ASNT"] },
      { name: "Acuren Orlando", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "tampa", label: "Tampa" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "miami", label: "Miami" },
      { slug: "nashville", label: "Nashville" },
    ],
  },
  {
    slug: "norfolk",
    city: "Norfolk",
    country: "USA",
    lat: 36.8508, lng: -76.2859,
    localContext:
      "Norfolk and Hampton Roads are the heart of US Navy shipbuilding and maintenance — Norfolk Naval Shipyard, Naval Station Norfolk (largest naval base in the world), BAE Systems Norfolk Ship Repair, Newport News Shipbuilding (Huntington Ingalls — nuclear aircraft carriers and Virginia-class submarines). Nuclear, naval, and offshore wind NDT all converge here.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP"],
    certPathwayNote:
      "Naval shipbuilding follows NAVSEA T9074-AS-GIB-010/271 and MIL-STD-2035 and NAVSEA 250-1500-1 in addition to ASNT SNT-TC-1A. Nuclear work at Newport News requires N-stamp procedures and Level III approval per ASME Section XI.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–62,000/year (security clearance premium)",
      levelII: "USD 66,000–94,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 66,000–94,000",
    },
    examCenters: [
      { name: "MISTRAS Group Norfolk", bodies: ["ASNT"] },
      { name: "Acuren Norfolk", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "baltimore", label: "Baltimore" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "washington-dc", label: "Washington DC" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "huntsville", label: "Huntsville" },
    ],
  },

  // ── Training expansion 2026-05-25 (Day 2) ──────────────────────
  // 15 new training cities — Saudi Aramco upstream hubs, UAE alt ports,
  // Kuwait Al-Zour, Southeast Asian capital + petrochem corridors.
  {
    slug: "ruwais",
    city: "Ruwais",
    country: "UAE",
    lat: 24.1100, lng: 52.7300,
    localContext:
      "Ruwais is ADNOC's industrial city in Al Dhafra Region — home to ADNOC Refining Ruwais (the world's fourth-largest single-site refinery at 922,000 bpd), Borouge polyolefins complex (ADNOC + Borealis), Fertiglobe, and the Ta'ziz chemicals zone. Long-term framework NDT volume sits with Applus+ Velosi, TÜV Rheinland, Bureau Veritas, and Mistras Middle East against ADNOC-VR specifications.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "ADNOC Refining and Borouge enforce ASNT SNT-TC-1A together with ADNOC-VR-NDT specifications. CSWIP 3.1 is mandatory for welding inspection at EPC capital projects led by Tecnimont, Samsung Engineering, and Petrofac.",
    salary: {
      currency: "AED",
      levelI: "AED 6,500–10,000/month",
      levelII: "AED 11,000–18,000/month",
      levelIII: "AED 22,000–34,000/month",
      usdReference: "USD 36,000–59,000",
    },
    examCenters: [
      { name: "Applus+ Velosi Ruwais", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "TÜV Rheinland Abu Dhabi", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
      { name: "Bureau Veritas Abu Dhabi", bodies: ["ASNT", "CSWIP", "ISO 9712"] },
    ],
    siblings: [
      { slug: "abu-dhabi", label: "Abu Dhabi" },
      { slug: "mussafah", label: "Mussafah" },
      { slug: "dubai", label: "Dubai" },
      { slug: "fujairah", label: "Fujairah" },
      { slug: "jebel-ali", label: "Jebel Ali" },
    ],
  },
  {
    slug: "mussafah",
    city: "Mussafah",
    country: "UAE",
    lat: 24.3517, lng: 54.4944,
    localContext:
      "Mussafah is Abu Dhabi's primary industrial zone, hosting Lamprell Energy, NPCC (National Petroleum Construction Company), ADNOC L&S service yards, and heavy fabrication facilities supplying ADNOC offshore and onshore projects. The Mussafah Channel supports rig-construction yards, FPSO topsides fabrication, and large pressure-vessel shops that drive constant API 510, ASME VIII, and AWS D1.1 inspection demand.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Mussafah fabrication yards enforce ASNT SNT-TC-1A with AWS D1.1 / ASME IX welding qualifications. CSWIP 3.1 is the de-facto welding-inspection credential at NPCC and Lamprell.",
    salary: {
      currency: "AED",
      levelI: "AED 6,000–9,500/month",
      levelII: "AED 10,500–17,000/month",
      levelIII: "AED 21,000–32,000/month",
      usdReference: "USD 34,000–55,000",
    },
    examCenters: [
      { name: "Applus+ Velosi Mussafah", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "Bureau Veritas Mussafah", bodies: ["ASNT", "CSWIP", "ISO 9712"] },
      { name: "TÜV Middle East Abu Dhabi", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "abu-dhabi", label: "Abu Dhabi" },
      { slug: "ruwais", label: "Ruwais" },
      { slug: "dubai", label: "Dubai" },
      { slug: "sharjah", label: "Sharjah" },
      { slug: "jebel-ali", label: "Jebel Ali" },
    ],
  },
  {
    slug: "ras-tanura",
    city: "Ras Tanura",
    country: "Saudi Arabia",
    lat: 26.6500, lng: 50.1500,
    localContext:
      "Ras Tanura is the historic centre of Saudi Aramco's downstream operations — Saudi Aramco Ras Tanura Refinery (550,000 bpd) and Ras Tanura Terminal, the world's largest crude oil export terminal handling roughly 6 million bpd. The complex anchors API 510 / 570 / 653 turnaround NDT work alongside continuous tank-farm and marine loading-arm inspection.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Saudi Aramco operates under SAEP-1140 / SAEP-1112 NDT procedures aligned to ASNT SNT-TC-1A. CSWIP 3.1 is required for welding inspection on EPC packages and AWS CWI is accepted at US-led contractors.",
    salary: {
      currency: "SAR",
      levelI: "SAR 8,000–13,000/month",
      levelII: "SAR 14,000–22,000/month",
      levelIII: "SAR 28,000–42,000/month",
      usdReference: "USD 45,000–70,000",
    },
    examCenters: [
      { name: "Saudi Aramco IK&PM Training Center Dhahran", bodies: ["ASNT"] },
      { name: "Applus+ Velosi Dammam", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "TÜV Middle East Al Khobar", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
    ],
    siblings: [
      { slug: "dammam", label: "Dammam" },
      { slug: "jubail", label: "Jubail" },
      { slug: "khobar", label: "Al Khobar" },
      { slug: "yanbu", label: "Yanbu" },
      { slug: "saudi-arabia", label: "Saudi Arabia" },
    ],
  },
  {
    slug: "khurais",
    city: "Khurais",
    country: "Saudi Arabia",
    lat: 25.1167, lng: 48.2000,
    localContext:
      "Khurais is Saudi Aramco's second-largest oilfield with a 1.5 million bpd capacity gas-oil separation and stabilization complex. The Khurais Producing Department supports continuous in-service inspection on production manifolds, oil/gas separation trains, and the trunk pipelines feeding Abqaiq processing. NDT contractors at Khurais include Saudi Aramco's IK&PM division, Applus+ Velosi, and Mistras Saudi Arabia.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Saudi Aramco upstream sites enforce SAEP-1112 / SAEP-1140 aligned to ASNT SNT-TC-1A. Pipeline weld inspection follows API 1104, and CSWIP 3.1 is required at EPC capital-project contractors.",
    salary: {
      currency: "SAR",
      levelI: "SAR 8,000–13,000/month (remote-site uplift)",
      levelII: "SAR 14,500–23,000/month",
      levelIII: "SAR 28,000–43,000/month",
      usdReference: "USD 46,000–73,000",
    },
    examCenters: [
      { name: "Saudi Aramco IK&PM Training Center Dhahran", bodies: ["ASNT"] },
      { name: "Applus+ Velosi Dammam", bodies: ["ASNT", "PCN", "CSWIP"] },
    ],
    siblings: [
      { slug: "shaybah", label: "Shaybah" },
      { slug: "dammam", label: "Dammam" },
      { slug: "ras-tanura", label: "Ras Tanura" },
      { slug: "jubail", label: "Jubail" },
      { slug: "saudi-arabia", label: "Saudi Arabia" },
    ],
  },
  {
    slug: "shaybah",
    city: "Shaybah",
    country: "Saudi Arabia",
    lat: 22.5167, lng: 53.9667,
    localContext:
      "Shaybah is Saudi Aramco's flagship deep-desert oilfield in the Empty Quarter (Rub' al Khali) producing 1 million bpd of Arabian Extra Light crude alongside the Shaybah NGL recovery plant. Remote-site NDT runs against API 510 / 570 / 653 with strong focus on sulphur-recovery units, NGL columns, and the cross-desert export pipelines that feed Abqaiq.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Shaybah enforces SAEP-1112 / SAEP-1140 aligned to ASNT SNT-TC-1A with API 510/570/653 for in-service inspection. CSWIP 3.1 is mandatory at EPC contractors building NGL expansion trains.",
    salary: {
      currency: "SAR",
      levelI: "SAR 9,000–14,000/month (remote-site allowance)",
      levelII: "SAR 16,000–25,000/month",
      levelIII: "SAR 30,000–46,000/month",
      usdReference: "USD 50,000–80,000",
    },
    examCenters: [
      { name: "Saudi Aramco IK&PM Training Center Dhahran", bodies: ["ASNT"] },
      { name: "Applus+ Velosi Dammam", bodies: ["ASNT", "PCN", "CSWIP"] },
    ],
    siblings: [
      { slug: "khurais", label: "Khurais" },
      { slug: "dammam", label: "Dammam" },
      { slug: "ras-tanura", label: "Ras Tanura" },
      { slug: "jubail", label: "Jubail" },
      { slug: "saudi-arabia", label: "Saudi Arabia" },
    ],
  },
  {
    slug: "khobar",
    city: "Al Khobar",
    country: "Saudi Arabia",
    lat: 26.2172, lng: 50.1971,
    localContext:
      "Al Khobar sits next to Dhahran and Dammam in Saudi Arabia's Eastern Province — the headquarters region for Saudi Aramco, SABIC, and the major inspection contractors (Applus+ Velosi, Bureau Veritas, TÜV Middle East, Mistras Saudi Arabia, Inspection Engineering Co.). It is the primary residential and training base for Aramco contractors serving Ras Tanura, Jubail, Abqaiq, Khurais, and Shaybah.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Saudi Aramco contractors based in Al Khobar enforce SAEP-1112 / SAEP-1140 aligned to ASNT SNT-TC-1A. CSWIP 3.1 is mandatory for welding inspection on EPC capital projects across the Eastern Province.",
    salary: {
      currency: "SAR",
      levelI: "SAR 7,500–12,000/month",
      levelII: "SAR 13,500–21,000/month",
      levelIII: "SAR 27,000–41,000/month",
      usdReference: "USD 43,000–67,000",
    },
    examCenters: [
      { name: "TÜV Middle East Al Khobar", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
      { name: "Applus+ Velosi Al Khobar", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "Bureau Veritas Al Khobar", bodies: ["ASNT", "CSWIP", "ISO 9712"] },
    ],
    siblings: [
      { slug: "dammam", label: "Dammam" },
      { slug: "jubail", label: "Jubail" },
      { slug: "ras-tanura", label: "Ras Tanura" },
      { slug: "yanbu", label: "Yanbu" },
      { slug: "saudi-arabia", label: "Saudi Arabia" },
    ],
  },
  {
    slug: "abqaiq",
    city: "Abqaiq",
    country: "Saudi Arabia",
    lat: 25.9333, lng: 49.6667,
    localContext:
      "Abqaiq is Saudi Aramco's largest oil-processing facility — handling crude stabilization, gas separation, and NGL processing for around 7 million bpd of upstream production from Ghawar, Khurais, and Shaybah. Abqaiq's spheroids, sulfur recovery units, and gas-oil separation plants underpin the highest concentration of API 510, API 570, and PAUT inspection demand anywhere in Saudi Arabia.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "Abqaiq operates under SAEP-1112 / SAEP-1140 NDT procedures aligned to ASNT SNT-TC-1A. PAUT Level II is required for high-pressure equipment, and CSWIP 3.1 is mandatory at EPC contractors.",
    salary: {
      currency: "SAR",
      levelI: "SAR 8,000–13,000/month",
      levelII: "SAR 14,000–22,000/month",
      levelIII: "SAR 28,000–43,000/month",
      usdReference: "USD 45,000–71,000",
    },
    examCenters: [
      { name: "Saudi Aramco IK&PM Training Center Dhahran", bodies: ["ASNT"] },
      { name: "Applus+ Velosi Dammam", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "Mistras Group Saudi Arabia (Dammam)", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "dammam", label: "Dammam" },
      { slug: "khurais", label: "Khurais" },
      { slug: "shaybah", label: "Shaybah" },
      { slug: "ras-tanura", label: "Ras Tanura" },
      { slug: "saudi-arabia", label: "Saudi Arabia" },
    ],
  },
  {
    slug: "al-zour",
    city: "Al-Zour",
    country: "Kuwait",
    lat: 28.7167, lng: 48.3833,
    localContext:
      "Al-Zour hosts Kuwait's Al-Zour Refinery (615,000 bpd, the largest in the Middle East) operated by KIPIC, the Al-Zour LNG Import Terminal, and Kuwait's southern petrochemical zone. Continuing post-commissioning shutdown work plus tie-ins for the Clean Fuels Project drive strong API 510 / 570 / 653 inspection demand alongside CSWIP-graded weld inspection on the LNG receiving facility.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "KIPIC requires ASNT SNT-TC-1A and KOC-MP-014 NDT procedures. CSWIP 3.1 is mandatory at EPC contractors (Petrofac, Samsung Engineering, Tecnicas Reunidas, Saipem) building the refinery and LNG package units.",
    salary: {
      currency: "KWD",
      levelI: "KWD 500–800/month",
      levelII: "KWD 900–1,500/month",
      levelIII: "KWD 1,800–2,800/month",
      usdReference: "USD 35,000–58,000",
    },
    examCenters: [
      { name: "Applus+ Velosi Kuwait", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "TÜV Middle East Kuwait", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
      { name: "Bureau Veritas Kuwait", bodies: ["ASNT", "CSWIP", "ISO 9712"] },
    ],
    siblings: [
      { slug: "kuwait", label: "Kuwait City" },
      { slug: "khobar", label: "Al Khobar" },
      { slug: "dammam", label: "Dammam" },
      { slug: "jubail", label: "Jubail" },
      { slug: "abqaiq", label: "Abqaiq" },
    ],
  },
  {
    slug: "kerteh",
    city: "Kerteh",
    country: "Malaysia",
    lat: 4.5167, lng: 103.4500,
    localContext:
      "Kerteh in Terengganu is the heart of Petronas's east-coast Malaysia operations — Petronas Penapisan Terengganu refinery, PETLIN polyethylene, BASF Petronas Chemicals, and the Kerteh Centralised Tankage Facility. It anchors offshore Peninsular Malaysia oil & gas processing and feeds Petronas's downstream chemicals corridor toward Kemaman.",
    primaryCert: "ASNT",
    secondaryCert: "PCN",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "Petronas Operating Procedures (PTS — Petronas Technical Standards) require ASNT SNT-TC-1A. CSWIP 3.1 and PCN are widely accepted at Malaysian EPC contractors (Sapura Energy, Dialog Group, MMHE).",
    salary: {
      currency: "MYR",
      levelI: "MYR 3,500–5,500/month",
      levelII: "MYR 6,000–10,000/month",
      levelIII: "MYR 12,000–18,000/month",
      usdReference: "USD 16,000–27,000",
    },
    examCenters: [
      { name: "TWI Malaysia (Shah Alam)", bodies: ["CSWIP", "ASNT"] },
      { name: "Applus+ Velosi Malaysia", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "Bureau Veritas Malaysia", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: [
      { slug: "kemaman", label: "Kemaman" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "pengerang", label: "Pengerang" },
      { slug: "bintulu", label: "Bintulu" },
      { slug: "miri", label: "Miri" },
    ],
  },
  {
    slug: "manila",
    city: "Manila",
    country: "Philippines",
    lat: 14.5995, lng: 120.9842,
    localContext:
      "Metro Manila and the Bataan / Batangas industrial belt host Petron Bataan Refinery, Pilipinas Shell Tabangao Refinery, JG Summit Petrochemicals, San Miguel Corporation power and infrastructure, and the Philippine Navy. NDT contractors include Bureau Veritas Philippines, TÜV Rheinland Philippines, and Applus+ Velosi.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Philippine refining and shipyard work runs on ASNT SNT-TC-1A and ISO 9712. The Department of Labor & Employment (DOLE) Occupational Safety and Health Center (OSHC) administers technical worker accreditation, and CSWIP 3.1 is the dominant welding-inspection credential at EPC contractors.",
    salary: {
      currency: "PHP",
      levelI: "PHP 25,000–40,000/month",
      levelII: "PHP 45,000–75,000/month",
      levelIII: "PHP 90,000–150,000/month",
      usdReference: "USD 10,000–17,000",
    },
    examCenters: [
      { name: "TÜV Rheinland Philippines (Manila)", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
      { name: "Bureau Veritas Philippines (Manila)", bodies: ["ASNT", "CSWIP", "ISO 9712"] },
      { name: "Applus+ Velosi Philippines", bodies: ["ASNT", "PCN", "CSWIP"] },
    ],
    siblings: [
      { slug: "bangkok", label: "Bangkok" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "singapore", label: "Singapore" },
      { slug: "ho-chi-minh", label: "Ho Chi Minh City" },
      { slug: "jakarta", label: "Jakarta" },
    ],
  },
  {
    slug: "bangkok",
    city: "Bangkok",
    country: "Thailand",
    lat: 13.7563, lng: 100.5018,
    localContext:
      "Bangkok and the Eastern Economic Corridor (Map Ta Phut, Rayong, Sriracha) host PTT (Petroleum Authority of Thailand), Thai Oil (TOP) Sriracha Refinery, IRPC Industrial Estate, Bangchak Petroleum, SCG Chemicals, and Esso Sriracha. The corridor is South-East Asia's largest integrated petrochemical zone after Singapore.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Thailand follows TIS (Thai Industrial Standards) referenced to ASNT SNT-TC-1A and ISO 9712. The Department of Industrial Works (DIW) governs licensed welding inspection; CSWIP 3.1 dominates EPC welding inspection at Map Ta Phut.",
    salary: {
      currency: "THB",
      levelI: "THB 25,000–40,000/month",
      levelII: "THB 45,000–75,000/month",
      levelIII: "THB 90,000–150,000/month",
      usdReference: "USD 13,000–22,000",
    },
    examCenters: [
      { name: "TÜV SÜD Thailand (Bangkok)", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
      { name: "Bureau Veritas Thailand (Bangkok)", bodies: ["ASNT", "CSWIP", "ISO 9712"] },
      { name: "Applus+ Velosi Thailand", bodies: ["ASNT", "PCN", "CSWIP"] },
    ],
    siblings: [
      { slug: "manila", label: "Manila" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "singapore", label: "Singapore" },
      { slug: "ho-chi-minh", label: "Ho Chi Minh City" },
      { slug: "jakarta", label: "Jakarta" },
    ],
  },
  {
    slug: "balikpapan",
    city: "Balikpapan",
    country: "Indonesia",
    lat: -1.2379, lng: 116.8529,
    localContext:
      "Balikpapan in East Kalimantan hosts Pertamina Balikpapan Refinery (currently undergoing the RDMP — Refinery Development Master Plan expansion to 360,000 bpd) plus offshore Mahakam Block operations historically run by Total and now Pertamina Hulu Mahakam. It is the principal NDT hub of Indonesian Kalimantan.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["BNSP", "CSWIP"],
    certPathwayNote:
      "Pertamina enforces ASNT SNT-TC-1A and ISO 9712 alongside BNSP (Badan Nasional Sertifikasi Profesi) for Indonesian-national NDT competency. CSWIP 3.1 is mandatory at EPC contractors (Tecnimont, Saipem, Hyundai E&C) on RDMP.",
    salary: {
      currency: "IDR",
      levelI: "IDR 8M–14M/month",
      levelII: "IDR 16M–28M/month",
      levelIII: "IDR 32M–55M/month",
      usdReference: "USD 12,000–21,000",
    },
    examCenters: [
      { name: "PT Petrolog Indah Indonesia (Balikpapan)", bodies: ["ASNT", "BNSP"] },
      { name: "TÜV NORD Indonesia (Jakarta)", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
      { name: "Bureau Veritas Indonesia (Jakarta)", bodies: ["ASNT", "CSWIP", "ISO 9712"] },
    ],
    siblings: [
      { slug: "cilacap", label: "Cilacap" },
      { slug: "jakarta", label: "Jakarta" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "manila", label: "Manila" },
      { slug: "bangkok", label: "Bangkok" },
    ],
  },
  {
    slug: "cilacap",
    city: "Cilacap",
    country: "Indonesia",
    lat: -7.7167, lng: 109.0167,
    localContext:
      "Cilacap on Central Java's southern coast is the site of Pertamina's largest refinery — Pertamina RU IV Cilacap at 348,000 bpd — currently in RDMP-Phase 2 expansion to 400,000 bpd. The complex also runs lube-oil and asphalt production. Continuous turnaround NDT volume sits with Pertamina's in-house NDT team plus PT Petrolog Indah, Applus+ Velosi Indonesia, and Mitra Mandiri.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["BNSP", "CSWIP"],
    certPathwayNote:
      "Pertamina Cilacap operates under ASNT SNT-TC-1A with BNSP-issued national competency required for Indonesian nationals. CSWIP 3.1 is mandatory at the Saudi Aramco / Pertamina joint-venture RDMP EPC packages.",
    salary: {
      currency: "IDR",
      levelI: "IDR 7M–12M/month",
      levelII: "IDR 14M–25M/month",
      levelIII: "IDR 30M–50M/month",
      usdReference: "USD 11,000–19,000",
    },
    examCenters: [
      { name: "PT Petrolog Indah Indonesia (Cilacap)", bodies: ["ASNT", "BNSP"] },
      { name: "TÜV NORD Indonesia (Jakarta)", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
      { name: "Bureau Veritas Indonesia (Jakarta)", bodies: ["ASNT", "CSWIP", "ISO 9712"] },
    ],
    siblings: [
      { slug: "balikpapan", label: "Balikpapan" },
      { slug: "jakarta", label: "Jakarta" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "manila", label: "Manila" },
      { slug: "bangkok", label: "Bangkok" },
    ],
  },
  {
    slug: "pengerang",
    city: "Pengerang",
    country: "Malaysia",
    lat: 1.3667, lng: 104.1667,
    localContext:
      "Pengerang in southern Johor hosts the PIPC (Pengerang Integrated Petroleum Complex) — Petronas RAPID Refinery (300,000 bpd), Petronas RAPID Petrochemical complex (cracker + downstream derivatives), the Pengerang Deepwater Terminal, and Dialog Group's Pengerang Independent Terminals. It is Malaysia's largest single integrated refinery / petrochemical site, comparable in scale to Jurong Island across the strait.",
    primaryCert: "ASNT",
    secondaryCert: "PCN",
    otherCerts: ["CSWIP", "ISO 9712"],
    certPathwayNote:
      "Petronas RAPID enforces Petronas Technical Standards (PTS) aligned to ASNT SNT-TC-1A. CSWIP 3.1 was mandatory across the EPC packages led by Tecnimont, Saipem, Sinopec, and JGC Corporation, and remains the dominant welding-inspection credential.",
    salary: {
      currency: "MYR",
      levelI: "MYR 3,800–6,000/month",
      levelII: "MYR 6,500–11,000/month",
      levelIII: "MYR 13,000–20,000/month",
      usdReference: "USD 17,000–29,000",
    },
    examCenters: [
      { name: "TWI Malaysia (Shah Alam)", bodies: ["CSWIP", "ASNT"] },
      { name: "Applus+ Velosi Malaysia (Johor)", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "Bureau Veritas Malaysia (Johor)", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: [
      { slug: "kerteh", label: "Kerteh" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "singapore", label: "Singapore" },
      { slug: "bintulu", label: "Bintulu" },
      { slug: "kemaman", label: "Kemaman" },
    ],
  },
  {
    slug: "bintulu",
    city: "Bintulu",
    country: "Malaysia",
    lat: 3.1667, lng: 113.0333,
    localContext:
      "Bintulu in Sarawak hosts Malaysia LNG (the world's largest single-location LNG complex at roughly 30 MTPA across nine trains, operated by Petronas), Shell MDS (Middle Distillate Synthesis — gas-to-liquids), Petronas Chemicals Methanol, and the Samalaju Industrial Park aluminium smelters. NDT focus is LNG cryogenic trains, methanol reactors, and offshore Sarawak gas processing.",
    primaryCert: "ASNT",
    secondaryCert: "CSWIP",
    otherCerts: ["PCN", "ISO 9712"],
    certPathwayNote:
      "Malaysia LNG and Shell MDS enforce Shell DEP / Petronas PTS specs aligned to ASNT SNT-TC-1A. CSWIP 3.1 is mandatory for LNG cryogenic and stainless-steel welding inspection on Train expansions.",
    salary: {
      currency: "MYR",
      levelI: "MYR 4,000–6,500/month (Sarawak remote uplift)",
      levelII: "MYR 7,000–12,000/month",
      levelIII: "MYR 14,000–22,000/month",
      usdReference: "USD 18,000–32,000",
    },
    examCenters: [
      { name: "TWI Malaysia (Shah Alam)", bodies: ["CSWIP", "ASNT"] },
      { name: "Applus+ Velosi Malaysia (Bintulu)", bodies: ["ASNT", "PCN", "CSWIP"] },
      { name: "Bureau Veritas Malaysia (Bintulu)", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: [
      { slug: "kerteh", label: "Kerteh" },
      { slug: "miri", label: "Miri" },
      { slug: "pengerang", label: "Pengerang" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "singapore", label: "Singapore" },
    ],
  },

  // === Training expansion 2026-08-07 — verified gap cities (owner-directed, CLAUDE.md §28-class exception) ===
  {
    slug: "ras-laffan",
    city: "Ras Laffan",
    country: "Qatar",
    lat: 25.9153, lng: 51.5308,
    localContext:
      "Ras Laffan Industrial City is the operational core of QatarEnergy LNG's North Field Expansion — the world's largest LNG mega-train build-out — alongside Pearl GTL (Shell), Oryx GTL, and the Ras Laffan condensate refinery. Turnaround and construction-phase demand pulls thousands of mobile UT, RT and PAUT technicians through Doha-based contractors during peak train commissioning windows.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "QatarEnergy LNG contractor specifications default to ASNT SNT-TC-1A for personnel qualification, with ISO 9712 increasingly accepted for European EPC packages (Chiyoda, Technip, Saipem) on the North Field Expansion trains. CSWIP 3.1 is required for cryogenic and stainless-steel welding inspection roles.",
    salary: {
      currency: "QAR",
      levelI: "QAR 5,500–8,500/month (tax-free)",
      levelII: "QAR 9,500–17,000/month (tax-free)",
      levelIII: "QAR 19,000–34,000/month (tax-free)",
      usdReference: "USD 2,600–4,650 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Doha (Ras Laffan site liaison)", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV Rheinland Doha", bodies: ["ASNT", "ISO 9712", "PCN"] },
    ],
    siblings: [
      { slug: "mesaieed", label: "Mesaieed" },
      { slug: "doha", label: "Doha" },
      { slug: "qatar", label: "Qatar" },
      { slug: "dubai", label: "Dubai" },
      { slug: "abu-dhabi", label: "Abu Dhabi" },
    ],
  },
  {
    slug: "mesaieed",
    city: "Mesaieed",
    country: "Qatar",
    lat: 24.9927, lng: 51.5433,
    localContext:
      "Mesaieed Industrial City (historically Umm Said) hosts QAPCO (Qatar Petrochemical Company), QAFCO — the world's largest single-site urea and ammonia complex — QAFAC methanol/MTBE production, Qatar Steel, and the Mesaieed refinery. Continuous petrochemical turnarounds and fertiliser-plant shutdowns keep multi-method NDT crews rotating year-round.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "QAPCO and QAFCO contractor qualification follows ASNT SNT-TC-1A as the accepted baseline, with ISO 9712 recognised for European-affiliated EPC packages. CSWIP 3.1 is standard for ammonia-reactor and cryogenic-storage welding inspection.",
    salary: {
      currency: "QAR",
      levelI: "QAR 5,500–8,500/month (tax-free)",
      levelII: "QAR 9,500–16,500/month (tax-free)",
      levelIII: "QAR 18,500–33,000/month (tax-free)",
      usdReference: "USD 2,600–4,550 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Doha (Mesaieed site liaison)", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ Velosi Qatar (Mesaieed)", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: [
      { slug: "ras-laffan", label: "Ras Laffan" },
      { slug: "doha", label: "Doha" },
      { slug: "qatar", label: "Qatar" },
      { slug: "dubai", label: "Dubai" },
      { slug: "abu-dhabi", label: "Abu Dhabi" },
    ],
  },
  {
    slug: "ulsan",
    city: "Ulsan",
    country: "South Korea",
    lat: 35.5384, lng: 129.3114,
    localContext:
      "Ulsan hosts SK Energy's Ulsan Complex — the world's largest single-site refinery — alongside S-Oil's Onsan refinery, Hyundai Heavy Industries' main shipyard, Lotte Chemical Ulsan, and the Hyundai Motor Ulsan assembly plant. The combination of refining, petrochemical and heavy shipbuilding makes Ulsan Korea's densest multi-method NDT demand centre outside Geoje.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Korean shipyards and refiners run dual-track KS (Korean Standards) personnel qualification alongside ASNT SNT-TC-1A. SK Energy and S-Oil turnarounds require ASNT + API 510/570/653; Hyundai Heavy Industries hull and topside welding inspection commonly requires CSWIP 3.1 for export vessels.",
    salary: {
      currency: "KRW",
      levelI: "KRW 40M–58M/year",
      levelII: "KRW 65M–96M/year",
      levelIII: "KRW 110M–172M/year",
      usdReference: "USD 49,000–73,000 (Level II)",
    },
    examCenters: [
      { name: "KSNT (Korean Society for NDT) Ulsan Examination Centre", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV NORD Korea Ulsan", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Busan (Ulsan-serving)", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "busan", label: "Busan" },
      { slug: "south-korea", label: "South Korea" },
      { slug: "singapore", label: "Singapore" },
      { slug: "shanghai", label: "Shanghai" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
    ],
  },
  {
    slug: "jurong-island",
    city: "Jurong Island",
    country: "Singapore",
    lat: 1.2649, lng: 103.6959,
    localContext:
      "Jurong Island is Singapore's purpose-built petrochemical and refining complex — ExxonMobil's largest integrated refining and petrochemical site outside the US, Shell's Energy and Chemicals Park, Chevron Oronite, and dozens of specialty-chemical plants operating under JTC oversight. Continuous turnaround cycles and marine-adjacent fabrication drive steady demand for UT, RT, PAUT and TOFD technicians.",
    primaryCert: "ASNT",
    secondaryCert: "PCN",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "ExxonMobil and Shell Jurong Island turnarounds default to ASNT SNT-TC-1A for US-affiliated operators, with PCN and ISO 9712 required by UK/EU-led EPC packages. CSWIP 3.1 dominates hiring for structural and piping-weld inspection roles.",
    salary: {
      currency: "SGD",
      levelI: "SGD 3,200–4,800/month",
      levelII: "SGD 5,500–9,000/month",
      levelIII: "SGD 12,000–22,000/month",
      usdReference: "USD 4,100–6,700 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Singapore (Jurong Island)", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ RTD Singapore", bodies: ["ASNT", "PCN", "ISO 9712"] },
      { name: "TWI Singapore", bodies: ["CSWIP", "PCN"] },
    ],
    siblings: [
      { slug: "singapore", label: "Singapore" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "batam", label: "Batam" },
      { slug: "pengerang", label: "Pengerang" },
      { slug: "jakarta", label: "Jakarta" },
    ],
  },
  {
    slug: "karratha",
    city: "Karratha",
    country: "Australia",
    lat: -20.7364, lng: 116.8460,
    localContext:
      "Karratha is the operational base for Woodside Energy's North West Shelf and Pluto LNG projects, and the gateway to the Pilbara's iron-ore export network (Rio Tinto, BHP). FIFO (fly-in-fly-out) crews rotate continuously between Perth and Karratha for LNG train turnarounds, offshore platform inspection, and iron-ore port and rail infrastructure NDT.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted interchangeably with AINDT (ISO 9712) on Woodside's North West Shelf and Pluto contractor specifications. Rio Tinto and BHP Pilbara iron-ore infrastructure inspection follows AS 3669/AS 4037 with AINDT qualification, sat separately through AINDT's own accredited centres; PCN and CSWIP appear on UK-led offshore EPC packages (Subsea 7, Saipem).",
    salary: {
      currency: "AUD",
      levelI: "AUD 78,000–108,000/year (FIFO)",
      levelII: "AUD 120,000–185,000/year (FIFO + offshore rotation premium)",
      levelIII: "AUD 185,000–280,000/year",
      usdReference: "USD 78,000–120,000 (Level II)",
    },
    examCenters: [
      { name: "AINDT Karratha/Pilbara Examination Centre", bodies: ["AINDT", "ISO 9712"] },
      { name: "Bureau Veritas Perth (Karratha-serving)", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "perth", label: "Perth" },
      { slug: "australia", label: "Australia" },
      { slug: "singapore", label: "Singapore" },
      { slug: "jurong-island", label: "Jurong Island" },
      { slug: "brisbane", label: "Brisbane" },
    ],
  },
  {
    slug: "busan",
    city: "Busan",
    country: "South Korea",
    lat: 35.1796, lng: 129.0756,
    localContext:
      "Busan is South Korea's largest port city and a major shipbuilding centre — HJ Shipbuilding & Construction's Yeongdo shipyard, Busan Port Authority's container-terminal infrastructure, and continuous inspection-crew rotation supporting the HD Hyundai / Hyundai Heavy Industries shipyard cluster an hour north in Ulsan. Marine hull, port-structure and container-crane NDT drive local demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Korean shipyards run dual-track KS (Korean Standards) personnel qualification alongside ASNT SNT-TC-1A for export-vessel work. HJ Shipbuilding hull and structural weld inspection commonly requires CSWIP 3.1; port-authority crane and structural inspection follows ISO 9712.",
    salary: {
      currency: "KRW",
      levelI: "KRW 38M–55M/year",
      levelII: "KRW 62M–92M/year",
      levelIII: "KRW 105M–165M/year",
      usdReference: "USD 47,000–70,000 (Level II)",
    },
    examCenters: [
      { name: "KSNT (Korean Society for NDT) Busan Examination Centre", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Busan", bodies: ["ASNT", "ISO 9712"] },
      { name: "Lloyd's Register Busan", bodies: ["PCN", "CSWIP"] },
    ],
    siblings: [
      { slug: "ulsan", label: "Ulsan" },
      { slug: "south-korea", label: "South Korea" },
      { slug: "shanghai", label: "Shanghai" },
      { slug: "singapore", label: "Singapore" },
      { slug: "dalian", label: "Dalian" },
    ],
  },
  {
    slug: "dalian",
    city: "Dalian",
    country: "China",
    lat: 38.9140, lng: 121.6147,
    localContext:
      "Dalian is northeast China's principal shipbuilding and refining hub — PetroChina's Dalian Petrochemical complex, Dalian Shipbuilding Industry Company (DSIC, one of China's largest state shipbuilders), Dalian West Pacific Petrochemical, and COSCO Shipping Heavy Industry's Dalian yard. Refinery turnarounds and continuous newbuild hull inspection keep multi-method NDT crews busy year-round.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Dalian shipyards run dual-track CCS (China Classification Society) personnel qualification alongside ASNT SNT-TC-1A for export-vessel work. PetroChina Dalian Petrochemical turnarounds require ASNT + Chinese GB/SY code familiarity; ISO 9712 is increasingly required by foreign-flagged vessel owners.",
    salary: {
      currency: "CNY",
      levelI: "CNY 7,500–13,000/month",
      levelII: "CNY 15,000–26,000/month",
      levelIII: "CNY 30,000–55,000/month",
      usdReference: "USD 2,100–3,600 (Level II)",
    },
    examCenters: [
      { name: "China Special Equipment Inspection (CSEI) Dalian", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV SUD Dalian", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Dalian", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "busan", label: "Busan" },
      { slug: "shanghai", label: "Shanghai" },
      { slug: "south-korea", label: "South Korea" },
      { slug: "singapore", label: "Singapore" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
    ],
  },
  {
    slug: "batam",
    city: "Batam",
    country: "Indonesia",
    lat: 1.0456, lng: 104.0305,
    localContext:
      "Batam, just south of Singapore across the strait, is Indonesia's principal offshore-fabrication and shipyard hub — PT McDermott Indonesia's Batam yard, Drydocks World Graha Batam, Sembcorp Marine-affiliated fabricators, and the Batamindo Industrial Park's electronics and light-manufacturing base. Offshore-platform module fabrication and marine repair drive continuous UT, RT and MT demand.",
    primaryCert: "ASNT",
    secondaryCert: "BNSP",
    otherCerts: ["ISO 9712", "CSWIP"],
    certPathwayNote:
      "McDermott and Drydocks World Batam fabrication yards require ASNT SNT-TC-1A alongside BNSP (Badan Nasional Sertifikasi Profesi) for Indonesian-national NDT competency recognition. CSWIP 3.1 is mandatory for structural and pipeline weld inspection on export-bound offshore modules.",
    salary: {
      currency: "IDR",
      levelI: "IDR 7M–12M/month",
      levelII: "IDR 14M–24M/month",
      levelIII: "IDR 28M–48M/month",
      usdReference: "USD 10,500–18,500",
    },
    examCenters: [
      { name: "PT Petrolog Indah Indonesia (Batam)", bodies: ["ASNT", "BNSP"] },
      { name: "TUV NORD Indonesia (Batam branch)", bodies: ["ASNT", "ISO 9712", "CSWIP"] },
    ],
    siblings: [
      { slug: "singapore", label: "Singapore" },
      { slug: "jurong-island", label: "Jurong Island" },
      { slug: "jakarta", label: "Jakarta" },
      { slug: "kuala-lumpur", label: "Kuala Lumpur" },
      { slug: "balikpapan", label: "Balikpapan" },
    ],
  },
  {
    slug: "point-lisas",
    city: "Point Lisas",
    country: "Trinidad and Tobago",
    lat: 10.4167, lng: -61.4667,
    localContext:
      "Point Lisas Industrial Estate, on Trinidad's west coast near Couva, is the Caribbean's largest petrochemical and LNG-adjacent industrial complex — Atlantic LNG's liquefaction trains, the National Gas Company (NGC) pipeline network, Methanol Holdings Trinidad Limited's methanol/ammonia plants, and Yara Trinidad's ammonia production. Continuous ammonia-reactor and pipeline turnarounds drive steady multi-method NDT demand distinct from Trinidad's wider upstream sector.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN"],
    certPathwayNote:
      "Atlantic LNG, NGC and the Point Lisas ammonia/methanol plants apply ASNT SNT-TC-1A as the baseline personnel-qualification standard, with ISO 9712 recognised for European-affiliated EPC turnaround contractors. PCN appears on UK-led plant-integrity packages.",
    salary: {
      currency: "TTD",
      levelI: "TTD 6,000–9,000/month",
      levelII: "TTD 10,000–16,000/month",
      levelIII: "TTD 18,000–28,000/month",
      usdReference: "USD 1,500–2,400 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Trinidad (Point Lisas)", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ Trinidad (Point Lisas Estate)", bodies: ["ASNT", "PCN"] },
    ],
    siblings: [
      { slug: "trinidad", label: "Trinidad" },
      { slug: "houston", label: "Houston" },
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "lagos", label: "Lagos" },
      { slug: "port-harcourt", label: "Port Harcourt" },
    ],
  },
  {
    slug: "antofagasta",
    city: "Antofagasta",
    country: "Chile",
    lat: -23.6509, lng: -70.3975,
    localContext:
      "Antofagasta is the logistics and technical-services capital of the world's largest copper-mining region — BHP/Rio Tinto's Escondida (the world's largest copper mine), Codelco's Chuquicamata and Radomiro Tomic operations, and Antofagasta Minerals' Grupo Luksic mine portfolio. Slurry pipelines, concentrate-processing pressure vessels and mine-site structural steel drive NDT demand across the Atacama Desert corridor.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN"],
    certPathwayNote:
      "BHP Escondida and Codelco contractor qualification frameworks accept ASNT SNT-TC-1A as the default personnel standard, with ISO 9712 recognised for European engineering-firm packages (SGS, Bureau Veritas Chile). Mine-site pressure-equipment inspection follows ASME code stacks referenced in Chilean SERNAGEOMIN mining-safety regulation.",
    salary: {
      currency: "CLP",
      levelI: "CLP 900,000–1,400,000/month",
      levelII: "CLP 1,600,000–2,600,000/month",
      levelIII: "CLP 3,000,000–5,000,000/month",
      usdReference: "USD 1,700–2,750 (Level II take-home)",
    },
    examCenters: [
      { name: "Bureau Veritas Chile (Antofagasta)", bodies: ["ASNT", "ISO 9712"] },
      { name: "SGS Chile (Antofagasta mining division)", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "santiago", label: "Santiago" },
      { slug: "lima", label: "Lima" },
      { slug: "bogota", label: "Bogota" },
      { slug: "houston", label: "Houston" },
      { slug: "sao-paulo", label: "Sao Paulo" },
    ],
  },
  {
    slug: "nashik",
    city: "Nashik",
    country: "India",
    lat: 19.9975, lng: 73.7898,
    localContext:
      "Nashik anchors a distinct aerospace and defence manufacturing corridor separate from Pune's automotive base — Hindustan Aeronautics Limited's Nashik (Ozar) Division, which license-builds Sukhoi Su-30MKI airframe and engine components, alongside Mahindra's Nashik plant and multiple ordnance-linked precision manufacturers. Aerospace-grade NDT (RT film + digital, PAUT, ET) sits alongside conventional automotive-fabrication inspection.",
    primaryCert: "ISNT",
    secondaryCert: "ASNT",
    otherCerts: ["ISO 9712"],
    certPathwayNote:
      "HAL Nashik aerospace-component inspection requires ASNT SNT-TC-1A with NADCAP-aligned procedure control layered on top of ISNT Level I-III (India's ISO 9712-aligned national scheme) for the broader Nashik manufacturing base. Export-oriented Mahindra suppliers require ASNT for ASME-stamped fabrication.",
    salary: {
      currency: "INR",
      levelI: "INR 2.6–4.4 LPA",
      levelII: "INR 5.2–9.8 LPA",
      levelIII: "INR 12–24 LPA",
      usdReference: "USD 6,200–11,800",
    },
    examCenters: [
      { name: "ISNT Nashik Chapter", bodies: ["ISNT"] },
      { name: "QUEST Pune (ASNT-recognized, Nashik-serving)", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Pune (Nashik-serving)", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "pune", label: "Pune" },
      { slug: "mumbai", label: "Mumbai" },
      { slug: "vadodara", label: "Vadodara" },
      { slug: "bangalore", label: "Bangalore" },
      { slug: "surat", label: "Surat" },
    ],
  },

  // ──────── US aerospace, shipbuilding & nuclear gap cities 2026-08-11 ────────
  {
    slug: "wichita",
    city: "Wichita",
    country: "USA",
    lat: 37.6872, lng: -97.3301,
    localContext:
      "Wichita is the historic 'Air Capital of the World' — Textron Aviation (Cessna and Beechcraft general-aviation manufacturing) is headquartered here, and Spirit AeroSystems' Wichita plant, source of 737 fuselages and major 787/777 structures, became part of Boeing Commercial Airplanes when Boeing completed its $4.7B acquisition of Spirit in December 2025. Bombardier converted its former Learjet final-assembly site into its US headquarters, flight-test center and Bombardier Defense operation after ending Learjet production in March 2022, retaining more than 1,200 jobs across seven service-center hangars.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Wichita employers certify NDT technicians under their own written practice. Industrial and fabrication work runs on ASNT SNT-TC-1A; aerostructures suppliers follow whichever personnel standard their customers' purchase orders name, and the employer's Level 3 decides what earlier training to credit. The comparison section further down this page explains how the two schemes differ.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–88,000/year",
      levelIII: "USD 104,000–148,000/year",
      usdReference: "USD 64,000–88,000",
    },
    examCenters: [
      { name: "Acuren Wichita", bodies: ["ASNT"] },
      { name: "MISTRAS Group Wichita", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "tulsa", label: "Tulsa" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "seattle", label: "Seattle" },
    ],
  },
  {
    slug: "east-hartford",
    city: "East Hartford",
    country: "USA",
    lat: 41.7662, lng: -72.6120,
    localContext:
      "East Hartford is the world headquarters and primary US manufacturing site of Pratt & Whitney, which builds the F135 fighter engine (F-35) alongside commercial GTF and legacy military engines and employs roughly 11,000 people locally — about 82% of the division's work is done at this one site. Twenty minutes south in Stratford, Sikorsky (a Lockheed Martin company) builds the CH-53K heavy-lift helicopter under a $10.9B, up-to-99-aircraft Navy contract running through 2033. RTX sibling Collins Aerospace runs avionics and actuation manufacturing nearby in Windsor Locks. Between them, the corridor supports an estimated 21,000 Connecticut jobs tied to engine and rotorcraft production.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Central Connecticut employers certify technicians under their own written practice. Engine-part suppliers follow the personnel standard their customers' purchase orders name, typically with Nadcap AC7114 audits; structural, power and nuclear work follows ASNT SNT-TC-1A or the documents ASME calls for. F135 fighter-engine work adds ITAR-controlled procedures.",
    salary: {
      currency: "USD",
      levelI: "USD 52,000–68,000/year",
      levelII: "USD 70,000–98,000/year",
      levelIII: "USD 115,000–165,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "Acuren Hartford", bodies: ["ASNT"] },
      { name: "MISTRAS Group Hartford / Windsor", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "groton", label: "Groton" },
      { slug: "boston", label: "Boston" },
      { slug: "new-york", label: "New York" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "norfolk", label: "Norfolk" },
    ],
  },
  {
    slug: "north-charleston",
    city: "North Charleston",
    country: "USA",
    lat: 32.8546, lng: -79.9748,
    localContext:
      "North Charleston is home to Boeing South Carolina's 787 Dreamliner final assembly campus, which broke ground on a $1B, 1.2-million-square-foot expansion in November 2025 to push production toward 10 aircraft a month and is consolidating the remaining 787 production-engineering work from Washington State onto this site. The Naval Nuclear Power Training Command, on Joint Base Charleston in nearby Goose Creek, trains roughly 2,500 US Navy nuclear-propulsion students at a time through Nuclear Power School and Nuclear Field 'A' School — a distinct but locally overlapping pool of nuclear-qualified technical talent. SC Ports' North Charleston Terminal adds container-crane and heavy-lift structural inspection scope.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Lowcountry employers certify technicians under their own written practice. Aerostructures suppliers follow the personnel standard their customers' purchase orders name, often with Nadcap AC7114 audits; port, structural and plant work runs on ASNT SNT-TC-1A. The Naval Nuclear Power Training Command trains Navy reactor operators on a separate military track, but the base draws a steady pool of veterans into civilian NDT.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Acuren Charleston", bodies: ["ASNT"] },
      { name: "MISTRAS Group Charleston", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "savannah", label: "Savannah" },
      { slug: "norfolk", label: "Norfolk" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "seattle", label: "Seattle" },
    ],
  },
  {
    slug: "savannah",
    city: "Savannah",
    country: "USA",
    lat: 32.0809, lng: -81.0912,
    localContext:
      "Savannah is the headquarters and primary manufacturing home of Gulfstream Aerospace (General Dynamics), which builds the G500, G600 and G700 business-jet family and has completed a Savannah precision-manufacturing expansion backed by roughly $150M and about 1,600 new jobs. Hyundai Metaplant America, a large EV and battery-pack assembly plant in neighboring Bryan County, began production in 2025. Georgia Ports Authority's Garden City Terminal — one of the largest single-container terminals in North America — adds structural and lifting-equipment inspection scope, and Plant Vogtle's AP1000 nuclear units near Waynesboro, about 90 minutes inland, draw on the same regional Level III bench.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP"],
    certPathwayNote:
      "Savannah employers certify technicians under their own written practice. Business-jet manufacturing and service work follow the personnel standard their customers and approvals name, often with Nadcap AC7114 audits. Hyundai Metaplant's stamping, chassis and battery-pack welds are inspected under AWS D1.1/D8.1 by ASNT-qualified technicians, and port and marine-terminal structural work follows API and AWS practice.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–61,000/year",
      levelII: "USD 64,000–89,000/year",
      levelIII: "USD 105,000–148,000/year",
      usdReference: "USD 64,000–89,000",
    },
    examCenters: [
      { name: "Acuren Savannah", bodies: ["ASNT"] },
      { name: "MISTRAS Group Savannah", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "north-charleston", label: "North Charleston" },
      { slug: "aiken", label: "Aiken" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "mobile", label: "Mobile" },
      { slug: "huntsville", label: "Huntsville" },
    ],
  },
  {
    slug: "newport-news",
    city: "Newport News",
    country: "USA",
    lat: 36.9788, lng: -76.428,
    localContext:
      "Newport News Shipbuilding is the only US shipyard building nuclear-powered aircraft carriers and one of only two building nuclear submarines, employing roughly 25,000 people on the James River — the largest industrial employer in Virginia. Work runs under NAVSEA technical requirements and nuclear-propulsion program standards, which impose procedure qualification, personnel approval and documentation discipline well beyond commercial shipbuilding. The wider Hampton Roads market adds commercial ship repair, the coal and container terminals, and a defense supplier base.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Naval nuclear work qualifies NDT personnel under the shipyard's own program built on ASNT SNT-TC-1A and NAVSEA technical publications, with additional government clearance requirements for propulsion-plant scopes. Commercial ship repair in the same market runs classification-society rules instead, so technicians frequently hold qualification under both regimes.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–64,000/year",
      levelII: "USD 68,000–95,000/year",
      levelIII: "USD 110,000–160,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "norfolk", label: "Norfolk" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "savannah", label: "Savannah" },
      { slug: "jacksonville", label: "Jacksonville" },
    ],
  },
  {
    slug: "oak-ridge",
    city: "Oak Ridge",
    country: "USA",
    lat: 36.0104, lng: -84.2696,
    localContext:
      "Oak Ridge exists because of the Manhattan Project and still runs on it: the Y-12 National Security Complex handles enriched uranium for the nuclear weapons stockpile, Oak Ridge National Laboratory is the largest US Department of Energy science laboratory, and a long-running environmental management and decommissioning program generates continuous inspection work. Every scope carries nuclear quality-assurance requirements and, for most roles, a DOE security clearance.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "DOE contractors qualify NDT personnel under ASNT SNT-TC-1A combined with nuclear quality-assurance program requirements (10 CFR 830 / NQA-1) and ASME Section III and XI procedures. Clearance processing lengthens onboarding substantially compared with commercial industrial hiring, so employers plan qualification well ahead of need.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year (clearance premium)",
      levelII: "USD 72,000–100,000/year (clearance premium)",
      levelIII: "USD 118,000–168,000/year",
      usdReference: "USD 72,000–100,000 (clearance premium)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "aiken", label: "Aiken" },
      { slug: "nashville", label: "Nashville" },
      { slug: "knoxville", label: "Knoxville" },
      { slug: "charlotte", label: "Charlotte" },
      { slug: "indianapolis", label: "Indianapolis" },
    ],
  },
  {
    slug: "richland",
    city: "Richland",
    country: "USA",
    lat: 46.2857, lng: -119.2845,
    localContext:
      "Richland is the Tri-Cities' operational centre for the Hanford Site — one of the largest environmental cleanup programs in the world, where decommissioning legacy plutonium production facilities and commissioning the Waste Treatment and Immobilization Plant employ many thousands of workers. Inspection work spans new construction on the vitrification plant, aging legacy infrastructure and waste-transfer systems, all under nuclear quality-assurance requirements. The Columbia Generating Station adds commercial nuclear work nearby.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Hanford contractors qualify NDT personnel under ASNT SNT-TC-1A within an NQA-1 quality-assurance program, with ASME Section III and XI procedures on nuclear-safety-class systems. Most roles require DOE clearance, and the site's own procedure and training requirements sit on top of the underlying method certification.",
    salary: {
      currency: "USD",
      levelI: "USD 52,000–68,000/year",
      levelII: "USD 74,000–102,000/year",
      levelIII: "USD 120,000–170,000/year",
      usdReference: "USD 74,000–102,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "seattle", label: "Seattle" },
      { slug: "portland", label: "Portland" },
      { slug: "idaho-falls", label: "Idaho Falls" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "anchorage", label: "Anchorage" },
    ],
  },
  {
    slug: "idaho-falls",
    city: "Idaho Falls",
    country: "USA",
    lat: 43.4917, lng: -112.0339,
    localContext:
      "Idaho Falls is the gateway to Idaho National Laboratory, the US Department of Energy's lead nuclear energy research laboratory, where advanced reactor development, spent-fuel handling and legacy facility management all generate examination work. The laboratory is the region's dominant technical employer, and its research reactors and fuel-handling facilities operate under nuclear quality-assurance requirements distinct from commercial power practice.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "INL contractors qualify NDT personnel under ASNT SNT-TC-1A inside an NQA-1 program, with research-reactor and fuel-facility procedures adding requirements no commercial plant carries. Security clearance is typical, and advanced-reactor programs increasingly demand technicians comfortable with unfamiliar materials and geometries rather than standard plant configurations.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–65,000/year",
      levelII: "USD 70,000–98,000/year",
      levelIII: "USD 115,000–162,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "richland", label: "Richland" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "denver", label: "Denver" },
      { slug: "billings", label: "Billings" },
      { slug: "casper", label: "Casper" },
    ],
  },
  {
    slug: "texas-city",
    city: "Texas City",
    country: "USA",
    lat: 29.3838, lng: -94.9027,
    localContext:
      "Texas City packs some of the largest refining and petrochemical capacity on the Gulf Coast into a small city — a Marathon refinery among the biggest in the country, chemical manufacture alongside it, and the tank farms and terminals serving both. Inspection demand runs continuously and surges hard during turnarounds, with crews routinely crossing between Texas City, Galveston and the Houston Ship Channel.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Refinery and petrochemical operators qualify inspection personnel under ASNT SNT-TC-1A, with API 510, 570 and 653 certification required for the inspectors of record on vessels, piping and tanks. Site-specific safety and contractor-portal approval gate access, and lapsed records are the most common cause of a technician being turned away during a turnaround mobilisation.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–62,000/year",
      levelII: "USD 66,000–95,000/year",
      levelIII: "USD 112,000–158,000/year",
      usdReference: "USD 66,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "deer-park", label: "Deer Park" },
      { slug: "pasadena-texas", label: "Pasadena Texas" },
      { slug: "beaumont", label: "Beaumont" },
      { slug: "lake-charles", label: "Lake Charles" },
    ],
  },
  {
    slug: "san-antonio",
    city: "San Antonio",
    country: "USA",
    lat: 29.4241, lng: -98.4936,
    localContext:
      "San Antonio pairs a refinery on its east side and Eagle Ford Shale infrastructure to the south with substantial military aviation maintenance at the former Kelly Air Force Base campus, now Port San Antonio, where depot-level MRO work continues under military and commercial aviation regimes. Automotive assembly south of the city and a growing manufacturing base fill out a genuinely mixed inspection market.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "The market spans two regimes: refinery and Eagle Ford facility work under ASNT SNT-TC-1A with API certification for in-service inspection, and aviation MRO under aerospace personnel requirements with operator or OEM approval per method. Technicians who hold qualification in both are rare and priced accordingly.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–60,000/year",
      levelII: "USD 64,000–90,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 64,000–90,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "dallas", label: "Dallas" },
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "corpus-christi", label: "Corpus Christi" },
      { slug: "midland", label: "Midland" },
    ],
  },
  {
    slug: "billings",
    city: "Billings",
    country: "USA",
    lat: 45.7833, lng: -108.5007,
    localContext:
      "Billings runs on refining to a degree unusual for its size — refineries in the city and at nearby Laurel process Canadian and Rockies crude — alongside sugar processing, power generation and the agricultural-industrial plant of eastern Montana. Product pipelines converge here, adding integrity work across a service territory measured in hours of driving rather than miles.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Refinery programs qualify inspection personnel under ASNT SNT-TC-1A with API 510, 570 and 653 certification for in-service inspection roles. Pipeline work adds operator qualification for covered tasks, a separate requirement from NDT method certification that catches technicians who assume their ASNT credentials cover it.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 105,000–148,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "denver", label: "Denver" },
      { slug: "casper", label: "Casper" },
      { slug: "williston", label: "Williston" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "idaho-falls", label: "Idaho Falls" },
    ],
  },
  {
    slug: "williston",
    city: "Williston",
    country: "USA",
    lat: 48.147, lng: -103.618,
    localContext:
      "Williston is the service base for the Bakken — a market that exists because of the play. Gathering systems, gas processing plants, rail loading terminals and tank batteries spread across an enormous footprint, and the defining operational fact is distance: a crew's day is shaped by drive time more than by scope.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Operators qualify inspection contractors under ASNT SNT-TC-1A with API certification where in-service pressure equipment is involved, and pipeline scopes require operator qualification for covered tasks. Field conditions make offline data capture a practical necessity rather than a convenience — connectivity across much of the basin is unreliable.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–68,000/year",
      levelII: "USD 72,000–105,000/year",
      levelIII: "USD 115,000–160,000/year",
      usdReference: "USD 72,000–105,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "billings", label: "Billings" },
      { slug: "casper", label: "Casper" },
      { slug: "denver", label: "Denver" },
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
    ],
  },
  {
    slug: "aiken",
    city: "Aiken",
    country: "USA",
    lat: 33.5604, lng: -81.7196,
    localContext:
      "Aiken sits beside the Savannah River Site, a roughly 310-square-mile US Department of Energy nuclear complex whose management-and-operations contractors — Savannah River Nuclear Solutions and Savannah River Mission Completion — employ around 12,000 people, a workforce projected to grow toward 18,000 as the Savannah River Plutonium Processing Facility (SRPPF) ramps toward roughly 2,100 permanent operations staff. Plant Vogtle's four-unit nuclear station, across the Savannah River near Waynesboro, GA, draws on the same cross-border technical labor market. Most SRS technician roles require a DOE security clearance, and NDT work follows ASME Section XI and DOE nuclear-facility procedures rather than commercial-plant practice alone.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Savannah River Site contractors qualify NDT personnel under ASNT SNT-TC-1A combined with DOE Order 426.2 nuclear safety requirements and ASME Section XI / Section III procedures specific to nuclear-material processing facilities. Most inspector roles additionally require a DOE Q- or L-level security clearance, which lengthens onboarding relative to commercial-plant NDT hiring.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year (clearance premium)",
      levelII: "USD 70,000–98,000/year (clearance premium)",
      levelIII: "USD 115,000–165,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "MISTRAS Group Augusta / Aiken", bodies: ["ASNT"] },
      { name: "Team Industrial Services Augusta", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "savannah", label: "Savannah" },
      { slug: "north-charleston", label: "North Charleston" },
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "norfolk", label: "Norfolk" },
      { slug: "huntsville", label: "Huntsville" },
    ],
  },
  {
    slug: "pascagoula",
    city: "Pascagoula",
    country: "USA",
    lat: 30.3658, lng: -88.5561,
    localContext:
      "Pascagoula is home to Huntington Ingalls' Ingalls Shipbuilding, Mississippi's largest manufacturing employer at more than 11,000 workers and the sole builder of Navy San Antonio-class (LPD-17) amphibious ships alongside Arleigh Burke-class (DDG-51) destroyers and America-class (LHA) amphibious assault ships — 13 ships were under construction or modernization in 2026 with 11 more under contract. The Chevron Pascagoula refinery, one of the largest refineries in the US at roughly 330,000 barrels a day, runs continuous API 510/570/653 turnaround inspection alongside the shipyard's structural-weld NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["CSWIP"],
    certPathwayNote:
      "Ingalls Shipbuilding qualifies personnel under ASNT SNT-TC-1A plus NAVSEA 250-1500-1 and NAVSEA T9074-AS-GIB-010/271 and MIL-STD-2035 for Navy hull, deck and structural-steel welds. The adjacent Chevron refinery applies API 510/570/653 for its process piping and pressure-vessel turnarounds, so technicians who cross-qualify in both API and Navy weld-inspection procedures have the widest local hiring pool.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Acuren Pascagoula / Mobile", bodies: ["ASNT"] },
      { name: "MISTRAS Group Gulfport", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "mobile", label: "Mobile" },
      { slug: "norfolk", label: "Norfolk" },
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "lake-charles", label: "Lake Charles" },
      { slug: "groton", label: "Groton" },
    ],
  },
  {
    slug: "groton",
    city: "Groton",
    country: "USA",
    lat: 41.3501, lng: -72.0787,
    localContext:
      "Groton is the submarine-shipbuilding home of General Dynamics Electric Boat, which in July 2026 won the largest contract in its 127-year history — $76.6B covering nine Virginia-class attack submarines and five Columbia-class ballistic-missile submarines — and is hiring toward 8,000 new employees (more than 4,000 already added in 2026), with a further $5B allocated to renovate the Groton shipyard itself. Naval Submarine Base New London, the US Navy's primary East Coast submarine base, sits directly across the Thames River in Groton and adds a second concentration of naval nuclear-adjacent technical work. Structural, weld and radiographic inspection under Navy nuclear-submarine procedures drives sustained Level II/III demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Electric Boat qualifies personnel under ASNT SNT-TC-1A combined with NAVSEA 250-1500-1 and Navy nuclear-submarine-specific weld and NDT procedures. Roles supporting Columbia-class and Virginia-class hull work typically require a DoD security clearance, and Level III sign-off follows ASME Section III (nuclear) in addition to Section XI.",
    salary: {
      currency: "USD",
      levelI: "USD 52,000–68,000/year (clearance premium)",
      levelII: "USD 72,000–100,000/year (clearance premium)",
      levelIII: "USD 118,000–168,000/year",
      usdReference: "USD 72,000–100,000",
    },
    examCenters: [
      { name: "Acuren New London / Groton", bodies: ["ASNT"] },
      { name: "MISTRAS Group New London", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "bath-maine", label: "Bath" },
      { slug: "east-hartford", label: "East Hartford" },
      { slug: "boston", label: "Boston" },
      { slug: "norfolk", label: "Norfolk" },
      { slug: "new-york", label: "New York" },
    ],
  },
  {
    slug: "bath-maine",
    city: "Bath",
    country: "USA",
    lat: 43.9101, lng: -69.8214,
    localContext:
      "Bath is a one-company shipbuilding town: General Dynamics' Bath Iron Works employs more than 6,900 Mainers — about 15% of all Maine manufacturing employment — and is the lead yard for the Navy's Arleigh Burke-class (DDG-51) destroyer program, currently building toward its multiyear-contract ships with a new $40M Pier Support Center completed to speed hull production. Washburn & Doughty, a smaller vessel builder twelve miles away in East Boothbay, adds tugboat and workboat fabrication to the region's marine NDT scope. Portsmouth Naval Shipyard's submarine-overhaul workforce in Kittery, about an hour south, and Pratt & Whitney's North Berwick engine-component plant round out Maine's wider defense-manufacturing labor pool.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Bath Iron Works qualifies personnel under ASNT SNT-TC-1A plus NAVSEA 250-1500-1 for Arleigh Burke-class destroyer hull and structural welds. Level II hires typically come up through AWS-certified welding inspection before adding UT and RT; Level III sign-off follows NAVSEA procedures in addition to ASNT SNT-TC-1A.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 106,000–150,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Acuren Portland (Maine)", bodies: ["ASNT"] },
      { name: "MISTRAS Group Portland (Maine)", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "groton", label: "Groton" },
      { slug: "pascagoula", label: "Pascagoula" },
      { slug: "norfolk", label: "Norfolk" },
      { slug: "boston", label: "Boston" },
      { slug: "east-hartford", label: "East Hartford" },
    ],
  },

  // ──────── State-level expansion 2026-08-11 — 13 states with zero prior
  // Training/ERP presence (Consulting-only until now). State name used in the
  // `city` field, same pattern as the existing state-level /ndt-erp-* pages
  // (e.g. ndt-erp-alaska). lat/lng anchored on each state's largest or most
  // industrially relevant city. ────────
  {
    slug: "arkansas",
    city: "Arkansas",
    country: "USA",
    lat: 34.7465, lng: -92.2896,
    localContext:
      "Arkansas Nuclear One in Russellville, operated by Entergy, is the state's only nuclear plant and supplies roughly 20% of Arkansas electricity — both units are pursuing NRC license extensions through 2054 and 2058. Lockheed Martin's Camden facility is the sole US producer of PAC-3 interceptor missiles and is tripling output under a new Munitions Acceleration Center and Pentagon production agreements. Nucor-Yamato Steel in Blytheville is one of the largest structural-steel mills in the world at 2.5M+ tons/year of electric-arc-furnace capacity, and Delek US's El Dorado refinery processes roughly 75,000 barrels a day. Between nuclear, missile production, steel, and refining, Arkansas supports a genuinely diverse — if geographically spread out — base of ASME, MIL-STD, and API inspection demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Arkansas Nuclear One and Delek's El Dorado refinery qualify personnel under ASNT SNT-TC-1A with ASME Section XI (nuclear) or API 510/570/653 (refining) overlays.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–90,000/year (clearance premium at Camden)",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 64,000–90,000",
    },
    examCenters: [
      { name: "Acuren Little Rock", bodies: ["ASNT"] },
      { name: "MISTRAS Group Little Rock", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "tulsa", label: "Tulsa" },
      { slug: "st-louis", label: "St. Louis" },
      { slug: "oklahoma-city", label: "Oklahoma City" },
      { slug: "baton-rouge", label: "Baton Rouge" },
    ],
  },
  {
    slug: "delaware",
    city: "Delaware",
    country: "USA",
    lat: 39.7447, lng: -75.5484,
    localContext:
      "The Delaware City Refinery, owned by PBF Energy, is one of the largest and most complex refineries on the East Coast at roughly 190,000 barrels a day, running continuous API 510/570/653 turnaround inspection. Chemours is headquartered in Wilmington with an active R&D campus — part of Delaware's DuPont-founded chemical-manufacturing legacy — and Croda operates a specialty-chemical manufacturing site in the Newark/New Castle area. The Port of Wilmington, the largest port on the Delaware River, adds structural inspection demand for cranes, berths, and marine infrastructure. Delaware's industrial base is smaller than neighboring states, but the refinery anchor alone supports a real, if modestly scoped, technician pipeline.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "The Delaware City Refinery and Croda's Newark specialty-chemical site qualify personnel under ASNT SNT-TC-1A with API 510/570/653 inspector overlays; Port of Wilmington structural and lifting-equipment work follows AWS D1.1 practice.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 100,000–145,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Acuren Philadelphia / Wilmington", bodies: ["ASNT"] },
      { name: "MISTRAS Group Philadelphia", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "washington-dc", label: "Washington DC" },
      { slug: "new-york", label: "New York" },
    ],
  },
  {
    slug: "hawaii",
    city: "Hawaii",
    country: "USA",
    lat: 21.3069, lng: -157.8583,
    localContext:
      "Pearl Harbor Naval Shipyard is undergoing a multibillion-dollar infrastructure optimization program with four dry docks operating and a fifth under construction, backed by a 5,000+ civilian workforce performing submarine maintenance and overhaul — the largest concentration of NDT-relevant work in the state. Par Hawaii's Kapolei refinery, Hawaii's last remaining refinery, is now co-located with a new sustainable-aviation-fuel biorefinery. 'The Forge,' a DoD advanced-manufacturing facility at Schofield Barracks, provides precision machining and additive manufacturing supporting Army installations, and Joint Base Pearl Harbor-Hickam's associated installations require ongoing structural and pressure-equipment inspection across Oahu. Hawaii's NDT demand is real but narrow — concentrated almost entirely around the shipyard and a single refinery — so training pathways here lean heavily toward naval and marine-structure inspection.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Pearl Harbor Naval Shipyard qualifies personnel under ASNT SNT-TC-1A plus NAVSEA 250-1500-1 for submarine hull and structural welds, and most shipyard NDT roles require a DoD security clearance; Par Hawaii's refinery applies API 510/570/653 for its process piping and pressure vessels.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year (island cost-of-living + clearance premium)",
      levelII: "USD 70,000–98,000/year",
      levelIII: "USD 115,000–162,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "Acuren Honolulu", bodies: ["ASNT"] },
      { name: "MISTRAS Group Honolulu", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "seattle", label: "Seattle" },
      { slug: "san-diego", label: "San Diego" },
      { slug: "anchorage", label: "Anchorage" },
      { slug: "groton", label: "Groton" },
      { slug: "norfolk", label: "Norfolk" },
    ],
  },
  {
    slug: "idaho",
    city: "Idaho",
    country: "USA",
    lat: 43.6150, lng: -116.2023,
    localContext:
      "Idaho National Laboratory, managed by Battelle Energy Alliance for the US Department of Energy, is the nation's lead nuclear research and reactor-development laboratory, based near Idaho Falls. Micron Technology's Boise campus is undergoing a multibillion-dollar fab expansion as part of the company's 17,000-job national investment in semiconductor manufacturing. Simplot's southeast Idaho phosphate operations (Smoky Canyon, Pocatello) account for roughly 22-25% of US phosphate supply, and the state's #1-in-the-nation potato industry supports large-scale frozen-food processing plants requiring boiler and pressure-vessel inspection. Idaho's industrial base is thinner than most states with a training presence elsewhere on this site, but INL's nuclear-research mission and Micron's fast-growing fab construction support a real, modestly scoped technician pipeline.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Idaho National Laboratory qualifies NDT personnel under ASNT SNT-TC-1A combined with DOE Order 426.2 nuclear-safety requirements, and most INL technician roles require a DOE security clearance; Micron's Boise fab qualifies personnel under SEMI-standard and ASNT-aligned procedures for tool and process-equipment inspection.",
    salary: {
      currency: "USD",
      levelI: "USD 47,000–62,000/year (clearance premium at INL)",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Acuren Boise", bodies: ["ASNT"] },
      { name: "MISTRAS Group Boise / Idaho Falls", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "denver", label: "Denver" },
      { slug: "seattle", label: "Seattle" },
      { slug: "portland", label: "Portland" },
      { slug: "aiken", label: "Aiken" },
    ],
  },
  {
    slug: "iowa",
    city: "Iowa",
    country: "USA",
    lat: 41.5868, lng: -93.6250,
    localContext:
      "TPI Composites in Newton reopened in 2025 to supply wind-turbine blades to GE Vernova, part of Iowa's #1-in-the-nation wind-generation profile — wind supplies more than 64% of the state's electricity from over 12,200 MW of installed capacity. John Deere manufactures engines and tractors in Waterloo, construction equipment in Dubuque, and hay/forage equipment in Ottumwa. Iowa is the nation's top ethanol producer at roughly 4.5 billion gallons a year, adding pressure-vessel and piping inspection demand, and the Duane Arnold Energy Center — idle since 2020 — is being restarted by NextEra with NRC license-transfer approval, targeting full operation in Q1 2029. A reopened wind-blade plant, a major agricultural-equipment manufacturer, and a multi-year nuclear restart together support solid, diversifying NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "TPI Composites qualifies blade-inspection technicians under ASNT SNT-TC-1A with UT and PAUT specific to composite-laminate defect detection; John Deere's manufacturing plants apply AWS D1.1 weld-inspection practice, and the restarting Duane Arnold plant will return to ASME Section XI in-service inspection under NRC oversight.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–59,000/year",
      levelII: "USD 61,000–86,000/year",
      levelIII: "USD 100,000–144,000/year",
      usdReference: "USD 61,000–86,000",
    },
    examCenters: [
      { name: "Acuren Des Moines", bodies: ["ASNT"] },
      { name: "MISTRAS Group Cedar Rapids", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "milwaukee", label: "Milwaukee" },
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "st-louis", label: "St. Louis" },
      { slug: "chicago", label: "Chicago" },
    ],
  },
  {
    slug: "nebraska",
    city: "Nebraska",
    country: "USA",
    lat: 41.2565, lng: -95.9345,
    localContext:
      "Cooper Nuclear Station near Brownville, operated by Nebraska Public Power District, is pursuing a 20-year subsequent license renewal filed with the NRC in 2026. Nucor Steel Nebraska in Norfolk operates an electric-arc-furnace mill with an associated Vulcraft fabrication division requiring weld and plate inspection, and Offutt Air Force Base in Bellevue hosts US Strategic Command headquarters and multiple Air Force wings. Major agricultural processors including Tyson Fresh Meats (Dakota City) and JBS (Grand Island) require pressure-vessel and boiler inspection at scale. Nebraska's classic-NDT industrial base is thinner than most — no aerospace, shipbuilding, or refining — but a real operating nuclear plant, an active steel mill, and large ag-processing operations support an honest, modest technician pipeline.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Cooper Nuclear Station qualifies personnel under ASNT SNT-TC-1A with ASME Section XI in-service inspection procedures under NRC oversight; Nucor's Norfolk mill and Vulcraft fabrication apply AWS D1.1, and food-processing pressure-vessel and boiler inspection follows ASME Section I/VIII.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Acuren Omaha", bodies: ["ASNT"] },
      { name: "MISTRAS Group Omaha", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "st-louis", label: "St. Louis" },
      { slug: "wichita", label: "Wichita" },
      { slug: "milwaukee", label: "Milwaukee" },
    ],
  },
  {
    slug: "nevada",
    city: "Nevada",
    country: "USA",
    lat: 39.5296, lng: -119.8138,
    localContext:
      "The Tesla Gigafactory in Sparks/Storey County is expanding battery and Semi-truck production toward a 50,000-truck annual target and employs roughly 11,000 people, driving sustained demand for structural and pressure-system inspection on fast-growing manufacturing lines. Nevada Gold Mines, a joint venture between Barrick and Newmont, is the largest gold-mining complex in the US, and the Thacker Pass lithium project (Lithium Americas) is under active construction as part of Nevada's emerging role in US battery-material supply chains. The Nevada Test and Training Range and Creech Air Force Base support extensive unmanned-aircraft and weapons-systems testing infrastructure. Nevada has no meaningful oil refining or nuclear power, but the Gigafactory and the largest gold-mining complex in the country are two genuinely strong pillars for structural, pressure-vessel, and precision-manufacturing NDT.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "The Tesla Gigafactory qualifies weld and structural-inspection personnel under ASNT SNT-TC-1A with AWS D1.1/D1.6 overlays for battery-enclosure and Semi-truck chassis fabrication; Nevada Gold Mines' processing plants apply ASME Section VIII pressure-vessel practice, with MSHA safety training layered on top.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–94,000/year",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 66,000–94,000",
    },
    examCenters: [
      { name: "Acuren Reno / Sparks", bodies: ["ASNT"] },
      { name: "MISTRAS Group Las Vegas", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "los-angeles", label: "Los Angeles" },
      { slug: "san-diego", label: "San Diego" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "denver", label: "Denver" },
      { slug: "seattle", label: "Seattle" },
    ],
  },
  {
    slug: "new-hampshire",
    city: "New Hampshire",
    country: "USA",
    lat: 42.9956, lng: -71.4548,
    localContext:
      "Seabrook Station, operated by NextEra Energy, is New Hampshire's only nuclear plant and is licensed to operate through 2050. BAE Systems' Nashua microelectronics center is a DoD-designated Trusted Foundry producing defense and satellite chips, with a CHIPS Act-funded modernization underway. Portsmouth Naval Shipyard, physically located across the river in Kittery, Maine, draws more than 3,100 New Hampshire residents into its submarine-maintenance workforce — a real workforce story rather than an in-state facility claim — and the Merrimack Valley hosts a diversified cluster of precision-machining and advanced-manufacturing suppliers. New Hampshire's industrial base is narrower than most states with an established training presence, but Seabrook and BAE's Trusted Foundry are genuine, verifiable anchors.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Seabrook Station qualifies personnel under ASNT SNT-TC-1A with ASME Section XI in-service inspection under NRC oversight; BAE Systems' Nashua Trusted Foundry applies Nadcap AC7114 overlays for defense-microelectronics package inspection, with most roles requiring a DoD security clearance.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–65,000/year (clearance premium at BAE)",
      levelII: "USD 68,000–96,000/year",
      levelIII: "USD 110,000–158,000/year",
      usdReference: "USD 68,000–96,000",
    },
    examCenters: [
      { name: "Acuren Boston / New England", bodies: ["ASNT"] },
      { name: "MISTRAS Group Boston", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "boston", label: "Boston" },
      { slug: "east-hartford", label: "East Hartford" },
      { slug: "groton", label: "Groton" },
      { slug: "bath-maine", label: "Bath" },
      { slug: "new-york", label: "New York" },
    ],
  },
  {
    slug: "new-mexico",
    city: "New Mexico",
    country: "USA",
    lat: 35.0844, lng: -106.6504,
    localContext:
      "Los Alamos National Laboratory (operated by Triad National Security) and Sandia National Laboratories (operated by Honeywell's NTESS) conduct nuclear-weapons and national-security R&D requiring extensive radiographic and ultrasonic inspection of precision-machined and nuclear components. The Waste Isolation Pilot Plant (WIPP) near Carlsbad is the nation's only operating deep-geologic transuranic waste repository, with over 14,000 shipments received since 1999. Lea County is the #1 oil-producing county in the US, and southeastern New Mexico's Permian Basin operations account for a major share of national output, while HF Sinclair's Navajo Refinery — split between Artesia and Lovington — processes roughly 100,000 barrels a day. New Mexico is one of the strongest states in this expansion — a nuclear-weapons research complex, the nation's only operating deep-geologic nuclear-waste repository, and heavy Permian Basin oil, gas, and refining infrastructure together generate substantial, verifiable NDT demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Los Alamos and Sandia National Laboratories qualify NDT personnel under ASNT SNT-TC-1A combined with DOE Order 426.2 and NNSA nuclear-safety requirements, and nearly all laboratory technician roles require a DOE Q- or L-level security clearance; WIPP applies DOE nuclear-facility procedures, while Permian Basin and refinery work follows API 510/570/653.",
    salary: {
      currency: "USD",
      levelI: "USD 49,000–65,000/year (clearance premium at the labs)",
      levelII: "USD 70,000–98,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "Acuren Albuquerque", bodies: ["ASNT"] },
      { name: "MISTRAS Group Albuquerque / Carlsbad", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "midland", label: "Midland" },
      { slug: "odessa", label: "Odessa" },
      { slug: "denver", label: "Denver" },
      { slug: "aiken", label: "Aiken" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
    ],
  },
  {
    slug: "rhode-island",
    city: "Rhode Island",
    country: "USA",
    lat: 41.8240, lng: -71.4128,
    localContext:
      "General Dynamics Electric Boat's Quonset Point facility in North Kingstown fabricates submarine hull modules for the Columbia- and Virginia-class programs, employing 7,000+ under a landmark 2025 Navy submarine-construction contract. Naval Undersea Warfare Center Division Newport conducts submarine and undersea-weapons research, development, and test with a substantial nine-figure annual budget, and Naval Station Newport is home to the Naval War College and roughly 50 tenant commands. Quonset Point also serves as an operations hub for Ørsted's Revolution Wind project, which began delivering power to the regional grid in 2026. Rhode Island's NDT demand is deep but narrow — nearly all of it concentrates around submarine-module manufacturing and undersea-warfare R&D, with a growing offshore-wind component.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Electric Boat's Quonset Point module facility qualifies personnel under ASNT SNT-TC-1A plus NAVSEA 250-1500-1 for submarine hull-module welds, with most roles requiring a DoD security clearance; offshore-wind foundation and turbine-tower inspection at Quonset Point follows AWS D1.1 and API RP 2A structural-steel practice.",
    salary: {
      currency: "USD",
      levelI: "USD 51,000–67,000/year (clearance premium)",
      levelII: "USD 71,000–99,000/year",
      levelIII: "USD 116,000–166,000/year",
      usdReference: "USD 71,000–99,000",
    },
    examCenters: [
      { name: "Acuren Providence", bodies: ["ASNT"] },
      { name: "MISTRAS Group Providence / Quonset Point", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "groton", label: "Groton" },
      { slug: "bath-maine", label: "Bath" },
      { slug: "boston", label: "Boston" },
      { slug: "east-hartford", label: "East Hartford" },
      { slug: "new-york", label: "New York" },
    ],
  },
  {
    slug: "south-dakota",
    city: "South Dakota",
    country: "USA",
    lat: 43.5460, lng: -96.7313,
    localContext:
      "Ellsworth Air Force Base, near Rapid City, is being developed as the first operational base for the B-21 Raider bomber, backed by a multibillion-dollar infrastructure overhaul. The Wharf Mine (Coeur Mining) near Lead is the only active large-scale mine in the Black Hills, producing roughly 97,000 ounces of gold in 2025, and Smithfield Foods' Sioux Falls plant is one of the largest pork-processing facilities in the world, requiring boiler and pressure-vessel inspection. Multiple ethanol plants across the state process South Dakota's corn crop, adding pressure-vessel and piping NDT demand. South Dakota is genuinely thinner industrially than most states with a training presence elsewhere on this site — no nuclear power, refining, or shipbuilding — but Ellsworth's B-21 buildout, active gold mining, and large-scale food processing support a real, modestly scoped technician pipeline.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Ellsworth AFB's B-21 infrastructure buildout qualifies structural and weld-inspection personnel under ASNT SNT-TC-1A with USAF facility-construction standards; the Wharf Mine's processing plant applies ASME Section VIII pressure-vessel practice with MSHA safety training, and Smithfield's Sioux Falls plant follows ASME Section I/VIII for boiler and pressure-vessel inspection.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–57,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 96,000–138,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Acuren Sioux Falls", bodies: ["ASNT"] },
      { name: "MISTRAS Group Rapid City", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "milwaukee", label: "Milwaukee" },
      { slug: "denver", label: "Denver" },
      { slug: "nebraska", label: "Nebraska" },
    ],
  },
  {
    slug: "vermont",
    city: "Vermont",
    country: "USA",
    lat: 44.4759, lng: -73.2121,
    localContext:
      "GlobalFoundries' Essex Junction fab is Vermont's largest private employer, part of a multibillion-dollar combined New York/Vermont investment expanding chip production. Vermont Yankee's physical decommissioning, led by NorthStar, is nearing completion — years ahead of its original 2030 schedule — and still requires ongoing NDE-relevant cask and facility inspection. Collins Aerospace's Vergennes facility and a cluster of precision-machining suppliers support commercial and defense aircraft components, and BETA Technologies in South Burlington is developing and testing electric vertical-takeoff-and-landing (eVTOL) aircraft. Vermont's industrial base is smaller and more niche than most states with a training presence elsewhere on this site, but the semiconductor fab, the finishing nuclear-decommissioning project, and an emerging aerospace/eVTOL cluster support a real, modestly scoped pipeline.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "GlobalFoundries' Essex Junction fab qualifies tool and process-equipment inspection personnel under SEMI-standard and ASNT-aligned procedures.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 63,000–88,000/year",
      levelIII: "USD 102,000–145,000/year",
      usdReference: "USD 63,000–88,000",
    },
    examCenters: [
      { name: "Acuren Burlington", bodies: ["ASNT"] },
      { name: "MISTRAS Group Boston / Burlington", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "boston", label: "Boston" },
      { slug: "east-hartford", label: "East Hartford" },
      { slug: "groton", label: "Groton" },
      { slug: "bath-maine", label: "Bath" },
      { slug: "new-york", label: "New York" },
    ],
  },
  {
    slug: "west-virginia",
    city: "West Virginia",
    country: "USA",
    lat: 38.3498, lng: -81.6326,
    localContext:
      "Union Carbide, a Dow subsidiary, operates its South Charleston site as part of West Virginia's long-standing Kanawha Valley chemical corridor. West Virginia set a state production record of 3.6 Tcf of natural gas in 2025 from the Marcellus and Utica shales, making it the 5th-largest gas producer in the US, and Nucor Steel West Virginia (Apple Grove) alongside a major new Commercial Metals Company micro mill in Berkeley County represent active, modernizing steel capacity. The state's coal- and gas-fired power plants require ongoing boiler and pressure-system inspection under ASME Section I and V. West Virginia's active petrochemical corridor, record-setting shale-gas production, and modernizing steel capacity together generate real, verifiable demand for pipeline, pressure-vessel, and structural-weld NDT technicians.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Union Carbide's South Charleston site and the Kanawha Valley chemical corridor qualify personnel under ASNT SNT-TC-1A with API 510/570/653 overlays; Marcellus/Utica gas-gathering and transmission pipeline inspection follows PHMSA-aligned API 1104 weld-inspection practice, and the state's steel mills apply AWS D1.1.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–85,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 60,000–85,000",
    },
    examCenters: [
      { name: "Acuren Charleston (WV) / Pittsburgh", bodies: ["ASNT"] },
      { name: "MISTRAS Group Pittsburgh", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "washington-dc", label: "Washington DC" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "cincinnati", label: "Cincinnati" },
    ],
  },

  // ──────── China — ASNT SNT-TC-1A expansion (2026-09-19) ────────────
  {
    slug: "beijing",
    city: "Beijing",
    country: "China",
    lat: 39.9042, lng: 116.4074,
    localContext:
      "Beijing hosts the headquarters of China's largest energy and aerospace SOEs — CNPC (China National Petroleum Corporation) and Sinopec Group HQ, AVIC (Aviation Industry Corporation of China) headquarters and its Beijing research institutes, and a dense defense-manufacturing and MRO cluster. Export-facing suppliers to AVIC and CNPC's overseas pipeline and refinery projects drive ASNT demand alongside domestic GB/SY codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A — the scheme CNPC and Sinopec's overseas EPC divisions require for export-facing pipeline and refinery work, and the one AVIC suppliers use for US-linked aerospace subcontracts. Domestic Chinese plant inspection also runs on China Special Equipment Inspection (CSEI) + ISO 9712, sat separately through China's own accredited centres.",
    salary: {
      currency: "CNY",
      levelI: "CNY 9,000–15,000/month",
      levelII: "CNY 18,000–30,000/month",
      levelIII: "CNY 35,000–65,000/month",
      usdReference: "USD 2,500–4,150 (Level II)",
    },
    examCenters: [
      { name: "China Special Equipment Inspection (CSEI) Beijing", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Beijing", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV SUD Beijing", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: CHINA_SIBLINGS,
  },
  {
    slug: "shenzhen",
    city: "Shenzhen",
    country: "China",
    lat: 22.5431, lng: 114.0579,
    localContext:
      "Shenzhen anchors CNOOC's (China National Offshore Oil Corporation) South China Sea operations regional headquarters, CIMC Group (China International Marine Containers — one of the world's largest container and offshore-equipment manufacturers, headquartered in Shekou), and a dense electronics and EV manufacturing base (BYD, Huawei supply chain) that increasingly needs structural and battery-enclosure NDT.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted on CNOOC's offshore platform and FPSO inspection work in the South China Sea. CIMC's export-facing offshore-equipment fabrication also references ASNT for US and European buyers; domestic yard work runs on CCS (China Classification Society) + ISO 9712, sat separately through China's own accredited centres.",
    salary: {
      currency: "CNY",
      levelI: "CNY 8,500–14,000/month",
      levelII: "CNY 17,000–29,000/month",
      levelIII: "CNY 33,000–58,000/month",
      usdReference: "USD 2,350–4,000 (Level II)",
    },
    examCenters: [
      { name: "China Special Equipment Inspection (CSEI) Shenzhen", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Shenzhen", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: CHINA_SIBLINGS,
  },
  {
    slug: "guangzhou",
    city: "Guangzhou",
    country: "China",
    lat: 23.1291, lng: 113.2644,
    localContext:
      "Guangzhou is the industrial capital of the Pearl River Delta — GAC Group (Guangzhou Automobile Group) and its Honda/Toyota joint-venture plants, Sinopec Guangzhou Petrochemical, Guangzhou Shipyard International (a CSSC subsidiary), and the Nansha port free-trade zone. Automotive pressure-vessel, petrochemical turnaround, and shipyard NDT all draw from the same technician pool.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, used by Guangzhou's export-facing automotive and shipyard suppliers alongside domestic GB/SY codes. Sinopec Guangzhou Petrochemical's turnaround inspection follows China Special Equipment Inspection (CSEI) + ISO 9712, sat separately through China's own accredited centres; Guangzhou Shipyard International also accepts CCS classification protocols.",
    salary: {
      currency: "CNY",
      levelI: "CNY 8,000–13,500/month",
      levelII: "CNY 16,000–27,000/month",
      levelIII: "CNY 30,000–54,000/month",
      usdReference: "USD 2,200–3,750 (Level II)",
    },
    examCenters: [
      { name: "China Special Equipment Inspection (CSEI) Guangzhou", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Guangzhou", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: CHINA_SIBLINGS,
  },
  {
    slug: "tianjin",
    city: "Tianjin",
    country: "China",
    lat: 39.3434, lng: 117.3616,
    localContext:
      "Tianjin combines one of China's busiest ports with heavy petrochemical and aerospace manufacturing — Sinopec Tianjin, CNOOC's Bohai Bay offshore-oil operations base, and the Airbus Tianjin Final Assembly Line (A320-family aircraft). Offshore-platform, refinery-turnaround, and aerospace-structure NDT all run through Tianjin's port-adjacent industrial zones.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted on CNOOC's Bohai Bay offshore work and export-facing Sinopec Tianjin turnaround packages.",
    salary: {
      currency: "CNY",
      levelI: "CNY 8,200–13,800/month",
      levelII: "CNY 16,500–27,500/month",
      levelIII: "CNY 31,000–55,000/month",
      usdReference: "USD 2,250–3,800 (Level II)",
    },
    examCenters: [
      { name: "China Special Equipment Inspection (CSEI) Tianjin", bodies: ["ASNT", "ISO 9712"] },
      { name: "TUV SUD Tianjin", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: CHINA_SIBLINGS,
  },
  {
    slug: "qingdao",
    city: "Qingdao",
    country: "China",
    lat: 36.0671, lng: 120.3826,
    localContext:
      "Qingdao is a major northern Chinese refining and shipbuilding port — Sinopec Qingdao Refining Company (one of China's largest single-site refineries), Qingdao Port Group's bulk and container terminals, and shipyard/repair capacity serving the Yellow Sea and Bohai region. Refinery-turnaround and marine-hull NDT dominate local demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: ["PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted on Sinopec Qingdao Refining's export-facing turnaround contracts. Domestic refinery and marine inspection runs on China Special Equipment Inspection (CSEI) + ISO 9712 and CCS classification protocols, sat separately through their own accredited bodies.",
    salary: {
      currency: "CNY",
      levelI: "CNY 7,800–13,000/month",
      levelII: "CNY 15,500–26,000/month",
      levelIII: "CNY 29,000–52,000/month",
      usdReference: "USD 2,150–3,600 (Level II)",
    },
    examCenters: [
      { name: "China Special Equipment Inspection (CSEI) Qingdao", bodies: ["ASNT", "ISO 9712"] },
      { name: "Bureau Veritas Qingdao", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: CHINA_SIBLINGS,
  },

  // ──────── Australia — ASNT SNT-TC-1A expansion (2026-09-19) ────────
  {
    slug: "adelaide",
    city: "Adelaide",
    country: "Australia",
    lat: -34.9285, lng: 138.6007,
    localContext:
      "Adelaide's Osborne naval precinct is Australia's shipbuilding centre — ASC Pty Ltd (Collins-class submarine sustainment), BAE Systems Australia (Hunter-class frigate construction), and the AUKUS submarine program build-out. Defence-grade weld and hull NDT dominates, with additional demand from Osborne's broader marine-fabrication supply chain.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted for US-affiliated defence contractors and AUKUS-program subcontractors at Osborne. ASC and BAE Systems Australia also commonly require AINDT (Australia's ISO 9712 scheme), sat separately through AINDT's own accredited centres.",
    salary: {
      currency: "AUD",
      levelI: "AUD 68,000–92,000/year",
      levelII: "AUD 100,000–150,000/year",
      levelIII: "AUD 160,000–235,000/year",
      usdReference: "USD 64,000–96,000 (Level II)",
    },
    examCenters: [
      { name: "Bureau Veritas Adelaide", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "melbourne", label: "Melbourne" },
      { slug: "sydney", label: "Sydney" },
      { slug: "perth", label: "Perth" },
      { slug: "brisbane", label: "Brisbane" },
      { slug: "australia", label: "Australia" },
    ],
  },
  {
    slug: "newcastle",
    city: "Newcastle",
    country: "Australia",
    lat: -32.9283, lng: 151.7817,
    localContext:
      "Newcastle is home to the Port of Newcastle — the world's largest coal-export port — plus Orica's explosives and mining-chemicals manufacturing base and the Tomago Aluminium smelter, one of the Southern Hemisphere's largest. Bulk-handling infrastructure, chemical-plant pressure equipment, and smelter potline NDT drive local demand.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted by US-affiliated operators in Newcastle's chemical and smelting industry. Port and chemical-plant infrastructure inspection also commonly requires AINDT (Australia's ISO 9712 scheme), sat separately through AINDT's own accredited centres.",
    salary: {
      currency: "AUD",
      levelI: "AUD 66,000–90,000/year",
      levelII: "AUD 98,000–145,000/year",
      levelIII: "AUD 155,000–225,000/year",
      usdReference: "USD 62,000–93,000 (Level II)",
    },
    examCenters: [
      { name: "Bureau Veritas Newcastle", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "sydney", label: "Sydney" },
      { slug: "brisbane", label: "Brisbane" },
      { slug: "melbourne", label: "Melbourne" },
      { slug: "adelaide", label: "Adelaide" },
      { slug: "australia", label: "Australia" },
    ],
  },
  {
    slug: "gladstone",
    city: "Gladstone",
    country: "Australia",
    lat: -23.8419, lng: 151.2569,
    localContext:
      "Gladstone's Curtis Island hosts three LNG export terminals — Santos GLNG, QGC (Shell), and Australia Pacific LNG (Origin/ConocoPhillips/Sinopec) — alongside Boyne Smelters (aluminium), Rio Tinto Yarwun alumina refinery, and Queensland Alumina Limited. Few Australian cities pack this much continuous LNG-train and refinery-turnaround NDT scope into one port.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted by the US-affiliated operators behind Curtis Island's LNG trains (ConocoPhillips, Origin's US and Chinese partners). Local alumina and aluminium plants also commonly require AINDT (Australia's ISO 9712 scheme), sat separately through AINDT's own accredited centres; PCN and CSWIP appear on UK-led LNG EPC packages.",
    salary: {
      currency: "AUD",
      levelI: "AUD 74,000–102,000/year (LNG project premium)",
      levelII: "AUD 112,000–168,000/year",
      levelIII: "AUD 170,000–255,000/year",
      usdReference: "USD 72,000–108,000 (Level II)",
    },
    examCenters: [
      { name: "Bureau Veritas Gladstone", bodies: ["ASNT", "ISO 9712"] },
      { name: "Applus+ RTD Gladstone", bodies: ["ASNT", "PCN", "ISO 9712"] },
    ],
    siblings: [
      { slug: "brisbane", label: "Brisbane" },
      { slug: "melbourne", label: "Melbourne" },
      { slug: "sydney", label: "Sydney" },
      { slug: "perth", label: "Perth" },
      { slug: "australia", label: "Australia" },
    ],
  },
  {
    slug: "darwin",
    city: "Darwin",
    country: "Australia",
    lat: -12.4634, lng: 130.8456,
    localContext:
      "Darwin is the operations base for INPEX's Ichthys LNG onshore processing facility and ConocoPhillips' Darwin LNG (Bayu-Undan), plus East Arm Wharf's marine-fabrication and offshore-support industry. FIFO crews rotate continuously between Darwin and the Timor Sea offshore platforms feeding both LNG trains.",
    primaryCert: "ASNT",
    secondaryCert: "AINDT",
    otherCerts: ["ISO 9712", "PCN", "CSWIP"],
    certPathwayNote:
      "Atlantis NDT trains and certifies to ASNT SNT-TC-1A, accepted interchangeably with AINDT on INPEX Ichthys and ConocoPhillips Darwin LNG contractor specifications. Local employers commonly also require AINDT (Australia's ISO 9712 scheme), sat separately through AINDT's own accredited centres; PCN and CSWIP appear on UK-led offshore EPC packages.",
    salary: {
      currency: "AUD",
      levelI: "AUD 76,000–105,000/year (FIFO)",
      levelII: "AUD 118,000–175,000/year (offshore rotation premium)",
      levelIII: "AUD 180,000–265,000/year",
      usdReference: "USD 75,000–113,000 (Level II)",
    },
    examCenters: [
      { name: "Bureau Veritas Darwin", bodies: ["ASNT", "ISO 9712"] },
    ],
    siblings: [
      { slug: "perth", label: "Perth" },
      { slug: "brisbane", label: "Brisbane" },
      { slug: "karratha", label: "Karratha" },
      { slug: "singapore", label: "Singapore" },
      { slug: "australia", label: "Australia" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "sacramento",
    city: "Sacramento",
    country: "USA",
    lat: 38.58, lng: -121.49,
    localContext:
      "Sacramento's NDT work is driven by state infrastructure rather than oil: Caltrans bridge and structural steel, the Union Pacific rail yard at Roseville, rocket-propulsion and aerospace suppliers around Rancho Cordova, water conveyance and power generation, gas fields and pipelines in the Sacramento Valley, and electronics plants at Folsom. Welds are examined to AWS D1.1 and D1.5, ASME pressure codes and AAR rail rules, so VT, MT, PT and UT dominate and record-keeping is audited closely.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers in the Capital Region certify technicians under their own written practice based on ASNT SNT-TC-1A: training hours, logged experience, general, specific and practical examinations, a vision test, then employer certification. Aerospace and rail customers flow down their own requirements, which the employer's Level III reconciles. Radiography also needs California radiation safety licensing, which is separate.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "san-francisco", label: "san-francisco" },
      { slug: "san-jose", label: "san-jose" },
      { slug: "portland", label: "Portland" },
      { slug: "california", label: "california" },
      { slug: "los-angeles", label: "Los Angeles" },
    ],
  },
  {
    slug: "long-beach",
    city: "Long Beach",
    country: "USA",
    lat: 33.77, lng: -118.19,
    localContext:
      "Long Beach combines the Port of Long Beach and San Pedro Bay terminals with the refining and tank-storage district in nearby Wilmington and Carson, pierside ship repair, coastal gas-fired power stations, offshore oil pipelines, and an aircraft-manufacturing heritage that now includes launch and space-hardware companies. Technicians inspect tanks, process piping, terminal steel and machined aerospace parts to AWS, ASME and API practices, so UT thickness, MT, PT and VT lead demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Harbour, refinery and aerospace employers certify under their own written practice based on ASNT SNT-TC-1A, with aerospace primes flowing down extra requirements that the employer's Level III reconciles. Training hours, logged experience, general, specific and practical examinations and a vision test come first. California radiation safety licensing for radiography is separate from method certification.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "los-angeles", label: "Los Angeles" },
      { slug: "san-diego", label: "San Diego" },
      { slug: "el-segundo", label: "El Segundo" },
      { slug: "southern-california", label: "Southern California" },
      { slug: "california", label: "california" },
    ],
  },
  {
    slug: "bakersfield",
    city: "Bakersfield",
    country: "USA",
    lat: 35.37, lng: -119.02,
    localContext:
      "Bakersfield is the service centre for Kern County's oil fields: steam-injection production, gathering lines, tank batteries, crude and gas pipelines, and a refining sector moving toward renewable fuels, with wind and solar around Tehachapi. Edwards Air Force Base, the Mojave Air and Space Port and China Lake add aerospace test and maintenance work. Inspection follows ASME, API and federal pipeline-safety practice, so UT thickness, VT, MT and RT lead demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Oilfield, pipeline and aerospace employers certify technicians under a written practice based on ASNT SNT-TC-1A: training hours, logged experience, general, specific and practical examinations, a vision test, then employer certification. Government and prime customers may add flow-down rules the employer's Level III reconciles. California radiation licensing for radiography is separate.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "los-angeles", label: "Los Angeles" },
      { slug: "martinez", label: "Martinez" },
      { slug: "san-francisco", label: "san-francisco" },
      { slug: "southern-california", label: "Southern California" },
      { slug: "california", label: "california" },
    ],
  },
  {
    slug: "tucson",
    city: "Tucson",
    country: "USA",
    lat: 32.22, lng: -110.97,
    localContext:
      "Tucson's NDT work splits between aerospace and defence and southern Arizona mining. A missile-systems plant near the airport and its suppliers machine and test precision parts; Davis-Monthan Air Force Base and the 309th Aerospace Maintenance and Regeneration Group bring airframe maintenance; large copper mines and mills need structural, tank and piping inspection. Aerospace leans on PT, MT, ET and UT to customer specifications, mining on VT, MT and UT thickness.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers certify under a written practice based on ASNT SNT-TC-1A: training hours, logged experience, general, specific and practical examinations, a vision test, then employer certification. Defence and aerospace customers flow down their own requirements, which the employer's Level III reconciles. Arizona radiography needs state radiation licensing, separate from method certification.",
    salary: {
      currency: "USD",
      levelI: "USD 49,000–65,000/year (clearance premium at the labs)",
      levelII: "USD 70,000–98,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "phoenix", label: "phoenix" },
      { slug: "albuquerque", label: "Albuquerque" },
      { slug: "las-vegas", label: "Las Vegas" },
      { slug: "el-paso", label: "el-paso" },
      { slug: "san-diego", label: "San Diego" },
    ],
  },
  {
    slug: "reno",
    city: "Reno",
    country: "USA",
    lat: 39.53, lng: -119.81,
    localContext:
      "The Reno-Sparks area and the Tahoe-Reno Industrial Center in Storey County host battery manufacturing, data centre campuses, large distribution operations and materials recycling, while northern Nevada's gold mines, new lithium projects and geothermal power plants add heavy-industry work. Technicians inspect structural steel, process and geothermal piping, pressure equipment and mining machinery to AWS D1.1 and ASME practice, so VT, MT, PT and UT dominate.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers certify under a written practice based on ASNT SNT-TC-1A: training hours, logged experience, general, specific and practical examinations, a vision test, then employer certification. Plants owned by national companies sometimes import a written practice from another state, which a Level III then reconciles with local work. Nevada radiography needs state radiation licensing, separate from method certification.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–94,000/year",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 66,000–94,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "las-vegas", label: "Las Vegas" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "portland", label: "Portland" },
      { slug: "san-francisco", label: "san-francisco" },
      { slug: "nevada", label: "Nevada" },
    ],
  },
  {
    slug: "colorado-springs",
    city: "Colorado Springs",
    country: "USA",
    lat: 38.83, lng: -104.82,
    localContext:
      "Colorado Springs is a military and space city: Fort Carson, Peterson and Schriever Space Force Bases, Cheyenne Mountain and the Air Force Academy, with several large aerospace and defence contractors keeping sites nearby. Pueblo's steel mill, Front Range utilities, Cripple Creek mining and I-25 construction add structural and pressure-equipment work. Machined, welded and composite parts are inspected to customer specifications, so PT, MT, UT and ET lead demand alongside strict record control.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers certify under a written practice based on ASNT SNT-TC-1A: training hours, logged experience, general, specific and practical examinations, a vision test, then employer certification. Defence and space customers flow down procedure and record requirements that the employer's Level III reconciles with the written practice. Colorado radiography needs state radiation licensing, separate from method certification.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–144,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "denver", label: "Denver" },
      { slug: "albuquerque", label: "Albuquerque" },
      { slug: "wichita", label: "Wichita" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "colorado", label: "colorado" },
    ],
  },
  {
    slug: "spokane",
    city: "Spokane",
    country: "USA",
    lat: 47.66, lng: -117.43,
    localContext:
      "Spokane is the commercial centre of the Inland Northwest, and its inspection work is spread across several sectors: aircraft maintenance and refuelling operations at Fairchild Air Force Base, aluminium rolling at the Kaiser Aluminum Trentwood mill in Spokane Valley, hydroelectric and gas generation run by Avista Utilities, rail and bridge steel, and a base of metal fabricators and machine shops. The work runs to ASME, AWS D1.1 and D1.5, ASTM and customer specifications. For training that means VT, MT, PT and UT first, with RT and PAUT added where a plant or fabricator needs them.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Most Spokane employers certify under their own written practice based on ASNT SNT-TC-1A: the employer sets training and experience hours, examines the technician, and signs the certification. Military maintenance contractors and aerospace suppliers add the technical orders or customer flow-downs they work under, and their Level III reconciles those with the written practice. ASNT central certification is an alternative route for technicians who change employers often.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–95,000/year",
      levelIII: "USD 110,000–160,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "seattle", label: "Seattle" },
      { slug: "portland", label: "Portland" },
      { slug: "billings", label: "Billings" },
      { slug: "idaho-falls", label: "Idaho Falls" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
    ],
  },
  {
    slug: "tacoma",
    city: "Tacoma",
    country: "USA",
    lat: 47.25, lng: -122.44,
    localContext:
      "Tacoma is a working port city on Commencement Bay. The Port of Tacoma's container and bulk terminals, marine fabrication and ship repair, rail yards, pulp and paper manufacturing, steel and metal shops, and the large military presence at Joint Base Lewis-McChord all generate inspection work. Marine and structural steel follows AWS D1.1 and classification society rules, terminals follow owner specifications, and military maintenance follows contractor quality programmes. Visual, magnetic particle, penetrant and ultrasonic testing carry most of the load.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Tacoma employers generally certify technicians under a written practice based on ASNT SNT-TC-1A, signed off by the employer's Level III. Marine contractors may also answer to classification societies or the U.S. Coast Guard, and defence suppliers to customer flow-downs; the employer's Level III reconciles those with the written practice. ASNT central certification is an alternative for technicians who move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–95,000/year",
      levelIII: "USD 110,000–160,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "seattle", label: "Seattle" },
      { slug: "portland", label: "Portland" },
      { slug: "spokane", label: "Spokane" },
      { slug: "anchorage", label: "Anchorage" },
      { slug: "richland", label: "Richland" },
    ],
  },
  {
    slug: "ogden",
    city: "Ogden",
    country: "USA",
    lat: 41.22, lng: -111.97,
    localContext:
      "Ogden sits beside Hill Air Force Base, home of the Ogden Air Logistics Complex, which maintains fighter aircraft and other weapons systems and draws a ring of aerospace and defence suppliers into northern Utah. Northrop Grumman's propulsion operations in Box Elder County, Williams International's gas turbine engine work in Ogden and a broad machining and composites supplier base add to it. Refineries and pipelines to the south add pressure-equipment work. Aerospace inspection follows customer and military specifications, so documentation discipline matters.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Aerospace and defence employers around Ogden usually certify technicians under a written practice based on ASNT SNT-TC-1A, with the prime contractor's flow-down requirements and military technical orders layered on top. The employer's Level III reconciles those documents and signs the certification. ASNT central certification is an alternative for technicians who want a credential that is not tied to one employer.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–144,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "idaho-falls", label: "Idaho Falls" },
      { slug: "denver", label: "Denver" },
      { slug: "billings", label: "Billings" },
      { slug: "las-vegas", label: "Las Vegas" },
    ],
  },
  {
    slug: "farmington",
    city: "Farmington",
    country: "USA",
    lat: 36.73, lng: -108.22,
    localContext:
      "Farmington is the hub of the San Juan Basin, one of the larger natural gas producing regions in the United States. Producers, midstream operators, gathering and processing plants, compressor stations and transmission pipelines surround the city, and the Four Corners Power Plant near Fruitland adds steam-plant and boiler work. Pipeline and pressure-equipment inspection follows ASME B31 codes, API standards and operator specifications, with field welding inspection and in-service thickness work as the daily bread of NDT here.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Oil, gas and pipeline employers around Farmington generally certify technicians under a written practice based on ASNT SNT-TC-1A: the employer sets training and experience hours, examines the technician, and certifies. Operators and midstream companies often add their own contractor qualification requirements on top. ASNT central certification is an alternative for technicians who move between contractors.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–144,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "albuquerque", label: "Albuquerque" },
      { slug: "denver", label: "Denver" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "midland", label: "Midland" },
      { slug: "el-paso", label: "el-paso" },
    ],
  },
  {
    slug: "hobbs",
    city: "Hobbs",
    country: "USA",
    lat: 32.7, lng: -103.14,
    localContext:
      "Hobbs is the centre of Lea County and the New Mexico side of the Permian Basin. Oil and gas producers, gathering and processing plants, pipelines and oilfield service companies dominate, with potash mining and processing to the west and the Urenco enrichment plant near Eunice adding nuclear-fuel-cycle work. The Artesia refinery is within reach, and the Waste Isolation Pilot Plant is near Carlsbad. Work runs to ASME B31 and API codes and operator specifications, and demand follows the pace of drilling.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Hobbs employers normally certify technicians under a written practice based on ASNT SNT-TC-1A, with the employer setting hours, examining and signing the certification. Operators and plant owners add their own contractor qualification rules, and nuclear facilities impose additional quality and access requirements. ASNT central certification is an alternative for technicians who change employers.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–64,000/year",
      levelII: "USD 70,000–105,000/year (Permian premium + per diem)",
      levelIII: "USD 115,000–170,000/year",
      usdReference: "USD 70,000–105,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "midland", label: "Midland" },
      { slug: "odessa", label: "Odessa" },
      { slug: "el-paso", label: "el-paso" },
      { slug: "albuquerque", label: "Albuquerque" },
      { slug: "permian-basin", label: "the Permian Basin" },
    ],
  },
  {
    slug: "casper",
    city: "Casper",
    country: "USA",
    lat: 42.87, lng: -106.31,
    localContext:
      "Casper is Wyoming's energy service hub. Oil and gas producers and service companies work the Powder River and surrounding basins, refineries and pipelines serve the region, coal-fired and renewable generation supply the grid, and uranium recovery, wind projects and fabrication shops add more. Pressure piping, tanks and vessels follow ASME and API codes and operator specifications, and structural and wind-tower steel follows AWS. Visual, magnetic particle, ultrasonic and radiographic methods all have regular local use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Casper employers generally certify technicians under a written practice based on ASNT SNT-TC-1A, with the employer setting hours, examining and certifying. Operators and plant owners add contractor qualification rules of their own, and uranium and nuclear-related work carries additional quality requirements. ASNT central certification is an alternative for technicians who move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 105,000–148,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "billings", label: "Billings" },
      { slug: "denver", label: "Denver" },
      { slug: "williston", label: "Williston" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "idaho-falls", label: "Idaho Falls" },
    ],
  },
  {
    slug: "fairbanks",
    city: "Fairbanks",
    country: "USA",
    lat: 64.84, lng: -147.72,
    localContext:
      "Fairbanks anchors Interior Alaska. The Trans-Alaska Pipeline System runs through the region and is maintained by Alyeska, Fort Wainwright and Eielson Air Force Base are major military employers, and Fort Greely lies to the southeast. Gold mining, the North Pole fuel facilities, coal-fired and other power generation and the University of Alaska Fairbanks add more. Arctic temperatures change how inspection is done, from couplant and batteries to penetrant limits, and the codes are ASME, API and AWS.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Interior Alaska employers generally certify technicians under a written practice based on ASNT SNT-TC-1A, with the employer setting hours, examining and signing the certification. Pipeline operators and military contractors add their own qualification requirements, and the employer's Level III reconciles those with the written practice. ASNT central certification is an alternative for technicians who change employers.",
    salary: {
      currency: "USD",
      levelI: "USD 55,000–72,000/year",
      levelII: "USD 75,000–115,000/year (rotational North Slope premium)",
      levelIII: "USD 130,000–185,000/year",
      usdReference: "USD 75,000–115,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "anchorage", label: "Anchorage" },
      { slug: "seattle", label: "Seattle" },
      { slug: "tacoma", label: "Tacoma" },
      { slug: "williston", label: "Williston" },
      { slug: "billings", label: "Billings" },
    ],
  },
  {
    slug: "lafayette",
    city: "Lafayette",
    country: "USA",
    lat: 30.22, lng: -92.02,
    localContext:
      "Lafayette is the onshore base of the Gulf of Mexico oil patch. Oilfield service companies, drilling tool and machine shops, and tubular inspection yards around Broussard, Youngsville and Scott inspect drill pipe, casing, tubing and threaded connections before they go offshore. Fabricators at the Port of Iberia build skids, modules and structures, PHI Aviation maintains offshore helicopters from its Lafayette base, and pipelines converge on Henry Hub at Erath. The work runs to API drill stem and tubular standards, API 1104, AWS D1.1 and FAA requirements, so MT, VT and UT come first.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "In Lafayette the employer certifies. Service companies and inspection yards keep a written practice built on ASNT SNT-TC-1A, and their Level III signs off training, experience, examinations and vision checks. Operators add the inspection categories and acceptance criteria in their tubular specifications, and aviation maintenance follows FAA and manufacturer requirements. ASNT central certification is the alternative for technicians who want a credential that moves with them.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–94,000/year (LNG project premium + OT)",
      levelIII: "USD 108,000–160,000/year",
      usdReference: "USD 64,000–94,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "lake-charles", label: "Lake Charles" },
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "houma", label: "Houma" },
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "beaumont", label: "Beaumont" },
    ],
  },
  {
    slug: "houma",
    city: "Houma",
    country: "USA",
    lat: 29.6, lng: -90.72,
    localContext:
      "Houma is a shipbuilding and offshore support town. Bollinger Shipyards builds tugs, barges, liftboats, offshore support vessels and government vessels at its yard on the Houma Navigation Canal, Thoma-Sea Marine Constructors builds vessels nearby, and repair yards across Terrebonne and Lafourche parishes keep the Gulf's workboats running. Port Fourchon, the main supply base for the deepwater Gulf, is an hour south. The work runs to classification society rules, US Coast Guard requirements, AWS D1.1 and API 1104, so VT, MT, PT and UT thickness gauging dominate.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Houma yards and marine contractors certify their own technicians under written practices built on ASNT SNT-TC-1A. Their Level III reconciles the program with classification society rules and the customer's contract, then signs off examinations and vision checks. Government vessel work can add further customer requirements. ASNT central certification is the route for technicians who want a credential independent of one yard.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–58,000/year",
      levelII: "USD 62,000–88,000/year (turnaround premium)",
      levelIII: "USD 105,000–155,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "lafayette", label: "Lafayette" },
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "mobile", label: "Mobile" },
      { slug: "lake-charles", label: "Lake Charles" },
    ],
  },
  {
    slug: "shreveport",
    city: "Shreveport",
    country: "USA",
    lat: 32.53, lng: -93.75,
    localContext:
      "Shreveport and Bossier City sit on the Haynesville Shale, one of the largest natural gas plays in the country, so pipeline construction, gathering lines, compressor stations and treating plants supply much of the inspection work. Benteler Steel/Tube runs a tube mill at the Port of Caddo-Bossier, Calumet operates a specialty refinery in Shreveport, and Barksdale Air Force Base anchors military aviation across the river. The work runs to API 1104, ASME B31.8, ASME pressure equipment codes and product specifications, so VT, UT and RT are the core skills.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers in Caddo and Bossier parishes certify their own technicians under written practices built on ASNT SNT-TC-1A, with a Level III signing off examinations and vision checks. Pipeline owners, mill customers and refinery inspection programs add their own acceptance criteria and audit expectations. Air Force aircraft inspection follows military technical orders. ASNT central certification is the alternative for individuals who want a portable credential.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–58,000/year",
      levelII: "USD 62,000–88,000/year (turnaround premium)",
      levelIII: "USD 105,000–155,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "dallas", label: "Dallas" },
      { slug: "little-rock", label: "Little Rock" },
      { slug: "jackson", label: "Jackson" },
      { slug: "baton-rouge", label: "Baton Rouge" },
      { slug: "fort-worth", label: "Fort Worth" },
    ],
  },
  {
    slug: "freeport",
    city: "Freeport",
    country: "USA",
    lat: 28.95, lng: -95.36,
    localContext:
      "Freeport anchors the Brazosport industrial complex in southern Brazoria County. Dow's Texas Operations and BASF run large chemical sites here, Freeport LNG exports liquefied natural gas from Quintana Island, Phillips 66 operates the Sweeny Refinery nearby, and Port Freeport and the Strategic Petroleum Reserve's Bryan Mound site complete the picture. Most NDT work is maintenance and turnaround inspection on vessels, piping, exchangers and tanks, plus project construction, run to ASME Section VIII, ASME B31.3 and the owners' inspection programs. UT, RT, ET and the surface methods carry the load.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "On Brazosport plant sites the NDT contractor usually certifies its technicians under a written practice built on ASNT SNT-TC-1A, and its Level III signs off examinations and vision checks. Plant owners audit those files and set acceptance criteria in their specifications. Some inspector roles also ask for API individual certifications, which sit outside method certification. ASNT central certification is the portable alternative.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–62,000/year",
      levelII: "USD 66,000–95,000/year",
      levelIII: "USD 112,000–158,000/year",
      usdReference: "USD 66,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "houston", label: "Houston" },
      { slug: "texas-city", label: "Texas City" },
      { slug: "galveston", label: "Galveston" },
      { slug: "sugar-land", label: "Sugar Land" },
      { slug: "corpus-christi", label: "Corpus Christi" },
    ],
  },
  {
    slug: "brownsville",
    city: "Brownsville",
    country: "USA",
    lat: 25.9, lng: -97.5,
    localContext:
      "Brownsville's inspection work centers on the Port of Brownsville. NextDecade's Rio Grande LNG export plant is under construction there with Bechtel as contractor, a second project, Texas LNG, is in development, and the port's long-established rig and vessel shipyard, ship recycling yards, fuel terminals and pipelines add steady demand. SpaceX's Starbase at Boca Chica has drawn fabrication and supplier work to the area. Construction runs to ASME B31.3, LNG tank and piping codes and AWS D1.1, so VT, MT, PT, RT and UT are in demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Contractors at the port and on the LNG projects certify their own technicians under written practices built on ASNT SNT-TC-1A, and their Level III signs off examinations and vision checks. Project owners set acceptance criteria and audit the files. Radiographers also need Texas radiation safety certification. ASNT central certification is the alternative for technicians who want a credential that moves between contractors.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–60,000/year",
      levelII: "USD 64,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 64,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "corpus-christi", label: "Corpus Christi" },
      { slug: "san-antonio", label: "San Antonio" },
      { slug: "freeport", label: "Freeport" },
      { slug: "houston", label: "Houston" },
      { slug: "austin", label: "Austin" },
    ],
  },
  {
    slug: "birmingham",
    city: "Birmingham",
    country: "USA",
    lat: 33.52, lng: -86.81,
    localContext:
      "Birmingham's inspection work comes from metal. American Cast Iron Pipe Company and McWane make pipe and related products here, Nucor runs a steel mill, and U.S. Steel's Fairfield Works produces seamless tubulars. Structural steel fabricators serve buildings, bridges and plants across the Southeast, and Alabama Power, Southern Company and Southern Nuclear are headquartered downtown, with fossil plants nearby. The work runs to AWS D1.1 and D1.5, ASME codes and product specifications, so VT, MT and UT come first, with RT, PT and ET in mills and power plants.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Birmingham fabricators, mills and inspection companies certify their own technicians under written practices built on ASNT SNT-TC-1A, and their Level III signs off examinations and vision checks. Customer specifications and building or bridge codes set acceptance criteria. Nuclear work adds utility access programs and performance demonstration for UT. ASNT central certification is the alternative for individuals who want a portable credential.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–62,000/year",
      levelII: "USD 68,000–95,000/year (aerospace clearance premium)",
      levelIII: "USD 115,000–165,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "huntsville", label: "Huntsville" },
      { slug: "montgomery", label: "Montgomery" },
      { slug: "mobile", label: "Mobile" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "nashville", label: "Nashville" },
    ],
  },
  {
    slug: "memphis",
    city: "Memphis",
    country: "USA",
    lat: 35.15, lng: -90.05,
    localContext:
      "Memphis is a river, rail and air freight city, and most of its inspection work follows that. FedEx maintains aircraft at its Memphis hub, the Valero refinery on the south side runs pressure equipment and piping, Nucor operates a steel mill, and the Tennessee Valley Authority and the local utility keep power plants and substations. Barge terminals, rail yards and fabrication shops fill out the rest. The work runs to ASME, API, AWS and FAA maintenance requirements, so technicians need VT, MT, UT and RT foundations that an employer can document under a written practice.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "In Memphis the employer certifies. A shop, terminal or maintenance operation adopts a written practice built on ASNT SNT-TC-1A, and its Level III signs off examinations. Aviation maintenance customers and utility owners may add their own flow-down requirements, which the employer's Level III reconciles. ASNT central certification is the alternative route for individuals without a sponsoring employer.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "nashville", label: "Nashville" },
      { slug: "jackson", label: "Jackson" },
      { slug: "little-rock", label: "Little Rock" },
      { slug: "birmingham", label: "Birmingham" },
      { slug: "knoxville", label: "Knoxville" },
    ],
  },
  {
    slug: "louisville",
    city: "Louisville",
    country: "USA",
    lat: 38.25, lng: -85.76,
    localContext:
      "Louisville's inspection work comes from heavy manufacturing and the river. Ford builds trucks and SUVs at two assembly sites, GE Appliances runs a very large manufacturing campus, the Rubbertown chemical district sits along the Ohio, and UPS operates its worldwide air hub at the airport. Power generation, distilleries with pressure vessels and steel structure, and Ohio River locks and bridges add more. The work runs to ASME, AWS and customer standards, so technicians need weld, structural and thickness skills documented under an employer written practice.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Louisville employers certify their own technicians. The company adopts a written practice based on ASNT SNT-TC-1A, names the training and experience hours, and has a Level III approve examinations. Automotive, chemical and aviation customers may add flow-down rules. Individuals without a sponsor can pursue ASNT central certification, which Atlantis NDT also prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–88,000/year",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 64,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "lexington", label: "Lexington" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "nashville", label: "Nashville" },
      { slug: "columbus-ohio", label: "columbus-ohio" },
    ],
  },
  {
    slug: "knoxville",
    city: "Knoxville",
    country: "USA",
    lat: 35.96, lng: -83.92,
    localContext:
      "Knoxville is the headquarters city of the Tennessee Valley Authority and sits about twenty-five miles from the Oak Ridge national laboratory and weapons-complex sites. Around it are TVA fossil and nuclear generation, aluminum and automotive-component manufacturing in Blount County, Air National Guard aviation at McGhee Tyson, and a nuclear and defence supply chain. The work runs to ASME Section XI and III, AWS, and owner quality programmes, so technicians need documented qualification and clean records from the start.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Knoxville-area employers certify technicians under their own written practices built on ASNT SNT-TC-1A. Nuclear and defence customers add quality-assurance flow-down, including performance demonstrations for some UT work, which the employer's Level III reconciles. ASNT central certification remains an option for individuals without a sponsor, and Atlantis NDT prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year (clearance premium)",
      levelII: "USD 72,000–100,000/year (clearance premium)",
      levelIII: "USD 118,000–168,000/year",
      usdReference: "USD 72,000–100,000 (clearance premium)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "oak-ridge", label: "Oak Ridge" },
      { slug: "nashville", label: "Nashville" },
      { slug: "chattanooga", label: "Chattanooga" },
      { slug: "lexington", label: "Lexington" },
      { slug: "charlotte", label: "charlotte" },
    ],
  },
  {
    slug: "chattanooga",
    city: "Chattanooga",
    country: "USA",
    lat: 35.05, lng: -85.31,
    localContext:
      "Chattanooga combines river power, nuclear generation, automotive assembly and an old foundry and metalworking tradition. Volkswagen assembles vehicles at its Chattanooga plant, TVA operates the Sequoyah nuclear station at Soddy-Daisy and hydro dams on the Tennessee River, and the Watts Bar nuclear plant lies to the northeast. Rail yards, pipe and casting producers and general fabrication add steady work. Inspection runs to ASME, AWS and owner quality programmes, so documented, employer-certified technicians are in demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Chattanooga employers certify technicians under written practices based on ASNT SNT-TC-1A. Nuclear station contractors and automotive suppliers add their own quality flow-down, which the employer's Level III reconciles with the practice. Individuals without a sponsoring company can take the ASNT central certification route instead, which Atlantis NDT prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "knoxville", label: "Knoxville" },
      { slug: "nashville", label: "Nashville" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "huntsville", label: "Huntsville" },
      { slug: "oak-ridge", label: "Oak Ridge" },
    ],
  },
  {
    slug: "greenville-south-carolina",
    city: "Greenville",
    country: "USA",
    lat: 34.85, lng: -82.4,
    localContext:
      "Greenville anchors the Upstate corridor between Atlanta and Charlotte, where advanced manufacturing is dense. GE Vernova builds gas turbines in Greenville, Lockheed Martin assembles F-16 fighters at its Greenville facility, BMW's largest plant is in nearby Spartanburg, and Michelin and other tire and textile-machinery firms operate across the region. Duke Energy's Oconee nuclear station lies to the west. Work runs to ASME, AWS, aerospace prime and automotive customer requirements, so technicians need documented, employer-certified qualification.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Upstate employers certify technicians under written practices based on ASNT SNT-TC-1A. Aerospace, power-turbine and automotive customers add flow-down quality rules and audits, which the employer's Level III reconciles with the practice. Individuals without a sponsor can pursue ASNT central certification, which Atlantis NDT prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "charlotte", label: "charlotte" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "north-charleston", label: "North Charleston" },
      { slug: "savannah", label: "Savannah" },
      { slug: "raleigh", label: "Raleigh" },
    ],
  },
  {
    slug: "raleigh",
    city: "Raleigh",
    country: "USA",
    lat: 35.78, lng: -78.64,
    localContext:
      "Raleigh and the Research Triangle mix utilities, life-science manufacturing and general industry rather than heavy process plants. Duke Energy runs the Shearon Harris nuclear station in southwest Wake County and other generation in the region, biopharmaceutical plants in the surrounding counties rely on high-purity process piping, and fabricators, building-systems makers and North Carolina highway bridges fill out the demand. Work runs to ASME, AWS and owner quality rules, so technicians need documented, employer-certified qualification.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Triangle employers certify technicians under written practices built on ASNT SNT-TC-1A. Nuclear station contractors and pharmaceutical owners add their own quality requirements, which the employer's Level III reconciles with the practice. Individuals without a sponsoring company can pursue ASNT central certification, which Atlantis NDT prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "charlotte", label: "charlotte" },
      { slug: "fayetteville", label: "Fayetteville" },
      { slug: "norfolk", label: "Norfolk" },
      { slug: "greenville-south-carolina", label: "Greenville" },
      { slug: "atlanta", label: "Atlanta" },
    ],
  },
  {
    slug: "wilmington-north-carolina",
    city: "Wilmington",
    country: "USA",
    lat: 34.23, lng: -77.94,
    localContext:
      "Wilmington sits on the Cape Fear River with a state-run deepwater port, and the surrounding counties carry a nuclear fuel fabrication plant at Castle Hayne, the Brunswick nuclear plant near Southport, chemical and industrial sites along the river, and a steady flow of bridge, terminal and marine structural work. Nuclear quality assurance, ASME Section XI, AWS D1.1 and D1.5, API 653 for terminals and marine classification rules all appear on local purchase orders. For training, that means employers want records they can defend to an auditor, and technicians who can move between weld, plate and in-service work.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Most employers around Wilmington certify technicians themselves under a written practice built on ASNT SNT-TC-1A. Nuclear fuel and power work adds quality assurance rules, vendor qualification and sometimes plant-specific access training on top. A course does not certify anyone. ASNT central certification (ASNT 9712 for Level I and II, ASNT Level III exams) is the alternative when an employer or customer asks for a portable credential.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "charlotte", label: "charlotte" },
      { slug: "norfolk", label: "Norfolk" },
      { slug: "savannah", label: "Savannah" },
      { slug: "north-charleston", label: "North Charleston" },
      { slug: "jacksonville", label: "Jacksonville" },
    ],
  },
  {
    slug: "richmond",
    city: "Richmond",
    country: "USA",
    lat: 37.54, lng: -77.44,
    localContext:
      "Richmond is Virginia's state capital and a river-and-rail industrial hub. Employers in the metro area and along the James River corridor include the chemical complex at Hopewell, Dominion Energy's generation and transmission operations (its Surry and North Anna nuclear stations are a short drive away), the Port of Richmond, metal fabricators, food and tobacco processing plants, and the interstate bridges and rail yards that cross the region. Work runs to AWS D1.1 and D1.5, ASME B31.3 and Section VIII, API 653 for tanks and ASME Section XI at nuclear sites.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers in the Richmond area certify NDT personnel under their own written practice, usually built on ASNT SNT-TC-1A. Nuclear and utility work adds site access rules and quality assurance requirements, and chemical plants add their own owner standards. A training course is not certification. Candidates who need a portable credential can pursue ASNT central certification (ASNT 9712 for Level I and II, ASNT Level III exams).",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–62,000/year (security clearance premium)",
      levelII: "USD 66,000–94,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 66,000–94,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "norfolk", label: "Norfolk" },
      { slug: "newport-news", label: "Newport News" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "washington-dc", label: "Washington" },
      { slug: "charlotte", label: "charlotte" },
    ],
  },
  {
    slug: "lynchburg",
    city: "Lynchburg",
    country: "USA",
    lat: 37.41, lng: -79.14,
    localContext:
      "Lynchburg is the centre of a nuclear manufacturing cluster in central Virginia. BWX Technologies builds naval reactor components and nuclear equipment in the area, and Framatome operates a nuclear fuel and services business here as well; foundry, pipe, machining and metal fabrication suppliers support them. Work follows ASME Section III and NQA-1 style quality assurance, AWS D1.1 and D1.6, and customer-specific acceptance criteria. For training, that means disciplined records, procedure-driven examinations and employers who audit their own qualification programmes closely.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers around Lynchburg certify NDT personnel under written practices that usually start from ASNT SNT-TC-1A and are then tightened to meet nuclear quality assurance, naval and prime-contractor flow-downs. Those extra requirements belong to the employer's programme and its Level III. A course alone certifies no one; ASNT central certification is a separate, portable alternative.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–62,000/year (security clearance premium)",
      levelII: "USD 66,000–94,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 66,000–94,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "norfolk", label: "Norfolk" },
      { slug: "newport-news", label: "Newport News" },
      { slug: "charlotte", label: "charlotte" },
      { slug: "aiken", label: "Aiken" },
      { slug: "oak-ridge", label: "Oak Ridge" },
    ],
  },
  {
    slug: "portsmouth-new-hampshire",
    city: "Portsmouth",
    country: "USA",
    lat: 43.07, lng: -70.76,
    localContext:
      "Portsmouth sits on the Piscataqua River, directly across from Portsmouth Naval Shipyard in Kittery, Maine, where the Navy overhauls and modernises submarines. The Seacoast also has the Seabrook nuclear station, the Pease International Tradeport with aviation and technology employers, a working port, and the bridges that connect New Hampshire and Maine. Naval work follows NAVSEA requirements, nuclear work follows ASME Section XI and quality assurance rules, and bridges follow AWS D1.5. For training, supplier records and flow-down requirements matter as much as technique.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Seacoast employers certify NDT personnel themselves under written practices built on ASNT SNT-TC-1A. Navy and nuclear work add requirements that the employer and its Level III must meet; a course from an outside provider does not satisfy them alone. A course is not certification. ASNT central certification remains available for people who want a credential not tied to one employer.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "boston", label: "Boston" },
      { slug: "bath-maine", label: "Bath" },
      { slug: "providence", label: "Providence" },
      { slug: "groton", label: "Groton" },
      { slug: "east-hartford", label: "East Hartford" },
    ],
  },
  {
    slug: "albany",
    city: "Albany",
    country: "USA",
    lat: 42.65, lng: -73.76,
    localContext:
      "Albany anchors New York's Capital Region, where heavy electrical manufacturing and power technology have deep roots. GE Vernova builds steam turbines and generators in Schenectady, the Naval Nuclear Laboratory's Knolls site is nearby, the Watervliet Arsenal manufactures large-calibre cannon tubes for the Army, and the Port of Albany handles bulk and project cargo. State transportation, Hudson River bridges and regional pipelines and generating plants add inspection demand. Work follows ASME Sections I, III, V and VIII, AWS D1.1 and D1.5, and customer specifications for rotating equipment.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Capital Region employers certify NDT technicians under their own written practices, usually built on ASNT SNT-TC-1A. Government, naval and power-equipment customers add flow-down requirements the employer and its Level III must satisfy. A course is not certification. ASNT central certification is a separate credential some technicians pursue alongside or instead of employer certification.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–96,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 68,000–96,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "new-york", label: "New York" },
      { slug: "buffalo", label: "Buffalo" },
      { slug: "boston", label: "Boston" },
      { slug: "east-hartford", label: "East Hartford" },
      { slug: "providence", label: "Providence" },
    ],
  },
  {
    slug: "erie",
    city: "Erie",
    country: "USA",
    lat: 42.13, lng: -80.09,
    localContext:
      "Erie is Pennsylvania's Great Lakes port city and one of the country's best-known locomotive manufacturing centres, with Wabtec's Erie plant at Lawrence Park. Around it are metal castings and forging suppliers, plastics and tooling shops, ship and boat repair on Presque Isle Bay, paper and packaging plants and the bridges and rail lines of Lake Erie's southern shore. Work runs to AWS D1.1, AAR rail standards, ASME codes and customer specifications. For training, employers need technicians who can move between castings, welds and machined parts, with records that satisfy rail and industrial customers.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Erie-area employers certify NDT personnel under their own written practices, most often built on ASNT SNT-TC-1A, with rail, pressure-equipment and customer requirements layered on top. A course does not certify anyone; the employer does. ASNT central certification (ASNT 9712 for Level I and II, ASNT Level III exams) is a separate credential for those who want one that is not tied to a single employer.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "buffalo", label: "Buffalo" },
      { slug: "cleveland", label: "Cleveland" },
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "great-lakes", label: "the Great Lakes" },
      { slug: "detroit", label: "Detroit" },
    ],
  },
  {
    slug: "allentown",
    city: "Allentown",
    country: "USA",
    lat: 40.6, lng: -75.47,
    localContext:
      "Allentown, Bethlehem and Easton form the Lehigh Valley, a former steel region that now mixes heavy truck assembly (Mack Trucks' Lehigh Valley Operations in Macungie), industrial gas and cryogenic equipment (Air Products is headquartered in the area), utilities (PPL is based in Allentown), medical device and food manufacturing, cement and quarrying, and one of the East Coast's largest warehouse and logistics clusters. Work follows AWS D1.1, ASME Sections VIII and IX, ASME B31.3 and customer specifications. For training, that means employers who value technicians able to cross fabrication, cryogenic and structural work.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Lehigh Valley employers certify NDT personnel under their own written practices, generally built on ASNT SNT-TC-1A. Pressure-equipment, truck and industrial-gas customers add flow-down requirements the employer and its Level III must meet. A course does not certify anyone; ASNT central certification is a separate credential for those who want one not tied to a single employer.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–148,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "newark", label: "Newark" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "new-york", label: "New York" },
    ],
  },
  {
    slug: "toledo",
    city: "Toledo",
    country: "USA",
    lat: 41.65, lng: -83.54,
    localContext:
      "Toledo combines two refineries on the Maumee's east side, Jeep and powertrain plants, glass and thin-film solar manufacturers, a Great Lakes port and Davis-Besse nuclear station on Lake Erie. Work runs to API codes for refinery pressure equipment, ASME and AWS for fabrication, and customer quality manuals in automotive supply. Technicians usually start with visual and surface methods and add UT, so self-paced theory plus an employer-site practical suits shift workers and plants.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Most Toledo employers certify technicians under their own ASNT SNT-TC-1A written practice: the employer certifies, a course does not. Refinery, automotive and nuclear sites may add owner or customer requirements, which the employer's Level III reconciles. ASNT central certification is the alternative route, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–88,000/year",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 64,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "detroit", label: "Detroit" },
      { slug: "cleveland", label: "Cleveland" },
      { slug: "columbus-ohio", label: "columbus-ohio" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "dayton", label: "Dayton" },
    ],
  },
  {
    slug: "dayton",
    city: "Dayton",
    country: "USA",
    lat: 39.76, lng: -84.19,
    localContext:
      "Dayton is anchored by Wright-Patterson Air Force Base and the Air Force Research Laboratory, with a dense network of aerospace and defense suppliers, University of Dayton Research Institute materials work, and older foundry, forging and automotive supplier shops. Work runs to customer-specified aerospace requirements, ASTM and ASME methods and quality manuals. Training here needs traceable records and strong penetrant, magnetic particle and UT fundamentals under an employer written practice.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Dayton employers certify under an SNT-TC-1A written practice, and the employer signs the certificate. Aerospace and defense customers often add flow-down requirements or approvals of their own, which the employer's Level III reconciles with the program. ASNT central certification is the alternative route, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–88,000/year",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 64,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "columbus-ohio", label: "columbus-ohio" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "cleveland", label: "Cleveland" },
      { slug: "toledo", label: "Toledo" },
    ],
  },
  {
    slug: "grand-rapids",
    city: "Grand Rapids",
    country: "USA",
    lat: 42.96, lng: -85.67,
    localContext:
      "Grand Rapids and West Michigan run on manufacturing: furniture and office systems makers such as Steelcase and MillerKnoll, automotive and mobility suppliers, aerospace and defense machine shops, food and plastics plants, and many welding and stamping job shops. Work runs to AWS and ASME codes plus customer supplier requirements. Mid-sized shops with few technicians benefit from self-paced theory and an employer-site practical that avoids long absences.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "West Michigan employers certify technicians under their own ASNT SNT-TC-1A written practice, and the employer, not a school, issues the certification. Automotive and aerospace customers may add supplier requirements that the Level III reconciles. ASNT central certification is the alternative route, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 102,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "detroit", label: "Detroit" },
      { slug: "chicago", label: "Chicago" },
      { slug: "milwaukee", label: "Milwaukee" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "toledo", label: "Toledo" },
    ],
  },
  {
    slug: "peoria",
    city: "Peoria",
    country: "USA",
    lat: 40.69, lng: -89.59,
    localContext:
      "Peoria is a heavy-equipment center: Caterpillar's manufacturing and engineering presence in the area, plus foundries, forge shops, machine shops and weld fabricators, agricultural processing such as ADM, Illinois River barge and rail logistics, and utility and pipeline work. Inspection runs to AWS and ASTM methods and customer quality manuals. Magnetic particle, penetrant and visual skills lead, with UT and RT added for thick castings and critical welds.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Peoria manufacturers and suppliers certify technicians under an employer ASNT SNT-TC-1A written practice, and the employer issues the certification. Customer quality manuals may add requirements the Level III reconciles. ASNT central certification is the alternative route, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–144,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "chicago", label: "Chicago" },
      { slug: "st-louis", label: "St. Louis" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "des-moines", label: "Des Moines" },
      { slug: "milwaukee", label: "Milwaukee" },
    ],
  },
  {
    slug: "toronto",
    city: "Toronto",
    country: "Canada",
    lat: 43.65, lng: -79.38,
    localContext:
      "The Greater Toronto Area is a manufacturing and infrastructure market. Aerospace and aircraft-component suppliers cluster around Pearson airport and the Mississauga and Brampton corridors, while Ontario Power Generation's Darlington and Pickering nuclear stations anchor a nuclear and power supply chain along the lake. Fabricators, pressure-equipment shops, transit and rail owners and gas distribution add steady inspection work. Codes range from CSA and ASME to customer process specifications, so training has to match the specific customer's flow-down.",
    primaryCert: "ASNT",
    secondaryCert: "CGSB",
    otherCerts: [],
    certPathwayNote:
      "In Ontario, employers hire against either CAN/CGSB-48.9712 (central certification through NRCan NDTCB or CWB Group) or SNT-TC-1A. Under SNT-TC-1A the employer certifies under its written practice, often with an aerospace prime's flow-down on top. Atlantis courses count toward the second route only. In-service nuclear inspection follows the licensee's program, and radiography needs CNSC exposure device operator certification.",
    salary: {
      currency: "CAD",
      levelI: "CAD 54,000–70,000/year",
      levelII: "CAD 76,000–108,000/year (turnaround OT can push higher)",
      levelIII: "CAD 118,000–165,000/year",
      usdReference: "USD 56,000–80,000 (Level II)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "hamilton-ontario", label: "Hamilton" },
      { slug: "sudbury", label: "Sudbury" },
      { slug: "sarnia", label: "Sarnia" },
      { slug: "montreal", label: "Montreal" },
      { slug: "buffalo", label: "Buffalo" },
    ],
  },
  {
    slug: "hamilton-ontario",
    city: "Hamilton",
    country: "Canada",
    lat: 43.26, lng: -79.87,
    localContext:
      "Hamilton is Canada's steel city. ArcelorMittal Dofasco and Stelco's Hamilton Works, now owned by Cleveland-Cliffs, anchor primary metals on the bay, with a Golden Horseshoe base of structural and pressure-equipment fabricators, the Port of Hamilton, rail and highway infrastructure around them. Inspection leans on MT, VT and UT of ferrous plate, welds, forgings and lifting gear to CSA, ASME and AWS requirements, so training should favour those methods and heavy-steel specimens.",
    primaryCert: "ASNT",
    secondaryCert: "CGSB",
    otherCerts: [],
    certPathwayNote:
      "Hamilton employers hire against CAN/CGSB-48.9712 or SNT-TC-1A depending on the customer. Under SNT-TC-1A the employer certifies under its written practice, which suits fabricators selling to US customers. Atlantis courses do not count toward NRCan or CWB Group certification. Radiography additionally needs CNSC exposure device operator certification, a separate federal requirement.",
    salary: {
      currency: "CAD",
      levelI: "CAD 54,000–70,000/year",
      levelII: "CAD 76,000–108,000/year (turnaround OT can push higher)",
      levelIII: "CAD 118,000–165,000/year",
      usdReference: "USD 56,000–80,000 (Level II)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "toronto", label: "Toronto" },
      { slug: "sarnia", label: "Sarnia" },
      { slug: "buffalo", label: "Buffalo" },
      { slug: "detroit", label: "Detroit" },
      { slug: "sudbury", label: "Sudbury" },
    ],
  },
  {
    slug: "sudbury",
    city: "Sudbury",
    country: "Canada",
    lat: 46.49, lng: -81,
    localContext:
      "Sudbury's economy is built on underground nickel and copper mining and smelting by Vale and Glencore, backed by a cluster of mining equipment manufacturers and repair shops. Inspection demand sits in welded frames and booms of heavy mobile equipment, hoists and shafts, rotating machinery, wear plate, and pressure vessels and process plant at the smelters. MT, VT and UT dominate, and remote Northern Ontario distances favour online theory with the practical at the employer's site.",
    primaryCert: "ASNT",
    secondaryCert: "CGSB",
    otherCerts: [],
    certPathwayNote:
      "Mines and contractors in Northern Ontario often specify CAN/CGSB-48.9712, certified by NRCan NDTCB or CWB Group through a Recognized Training Organization, which Atlantis is not. Where an OEM or US customer names SNT-TC-1A, the employer certifies under its written practice. Radiography also needs CNSC exposure device operator certification.",
    salary: {
      currency: "CAD",
      levelI: "CAD 54,000–70,000/year",
      levelII: "CAD 76,000–108,000/year (turnaround OT can push higher)",
      levelIII: "CAD 118,000–165,000/year",
      usdReference: "USD 56,000–80,000 (Level II)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "toronto", label: "Toronto" },
      { slug: "hamilton-ontario", label: "Hamilton" },
      { slug: "montreal", label: "Montreal" },
      { slug: "winnipeg", label: "Winnipeg" },
      { slug: "sarnia", label: "Sarnia" },
    ],
  },
  {
    slug: "regina",
    city: "Regina",
    country: "Canada",
    lat: 50.45, lng: -104.61,
    localContext:
      "Regina's NDT work centres on a refinery and upgrader complex, steel pipe and tubular manufacturing, and contractors serving the potash mines outside the city. Provincially regulated pipelines run to CSA Z662 and interprovincial lines to the Canada Energy Regulator, while boilers and pressure vessels fall under the Technical Safety Authority of Saskatchewan. Rail, agricultural equipment and fabrication shops add steady magnetic particle, penetrant and visual work. Few full-time NDT schools serve the southern prairies, so online theory with a practical at the employer fits well.",
    primaryCert: "ASNT",
    secondaryCert: "CGSB",
    otherCerts: [],
    certPathwayNote:
      "Most Regina jobs name CAN/CGSB-48.9712, certified through NRCan or CWB Group after training from a Recognized Training Organization, which Atlantis is not. Atlantis courses follow ASNT SNT-TC-1A, where the employer's written practice governs training, examinations and certification. They suit US-code fabrication, cross-border pipeline work and supply-chain customers who specify ASNT. Radiography also needs CNSC exposure device operator certification.",
    salary: {
      currency: "CAD",
      levelI: "CAD 50,000–66,000/year",
      levelII: "CAD 70,000–98,000/year",
      levelIII: "CAD 112,000–155,000/year",
      usdReference: "USD 52,000–72,000 (Level II)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "saskatoon", label: "Saskatoon" },
      { slug: "winnipeg", label: "Winnipeg" },
      { slug: "calgary", label: "Calgary" },
      { slug: "edmonton", label: "Edmonton" },
      { slug: "red-deer", label: "Red Deer" },
    ],
  },
  {
    slug: "saskatoon",
    city: "Saskatoon",
    country: "Canada",
    lat: 52.13, lng: -106.67,
    localContext:
      "Saskatoon's NDT demand comes from potash mines and processing sites around the city, uranium producers headquartered here with operations in northern Saskatchewan, agricultural equipment and trailer manufacturing, and pipeline and oilfield service work. Pipelines run to CSA Z662, pressure equipment falls under the Technical Safety Authority of Saskatchewan, and licensed uranium sites answer to the CNSC. Corrosion on tanks and vessels and welding on fabricated equipment make UT, MT, PT and VT the everyday methods.",
    primaryCert: "ASNT",
    secondaryCert: "CGSB",
    otherCerts: [],
    certPathwayNote:
      "Saskatoon employers split between CAN/CGSB-48.9712, certified through NRCan or CWB Group after Recognized Training Organization courses, and ASNT SNT-TC-1A, where the employer's written practice governs certification. Atlantis courses follow SNT-TC-1A for suppliers on US-code work, cross-border contracts and customers who name ASNT. Licensed nuclear sites set their own scheme. Radiography needs CNSC exposure device operator certification.",
    salary: {
      currency: "CAD",
      levelI: "CAD 56,000–72,000/year",
      levelII: "CAD 78,000–112,000/year (turnaround OT can push past 150K)",
      levelIII: "CAD 122,000–175,000/year",
      usdReference: "USD 58,000–83,000 (Level II)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "regina", label: "Regina" },
      { slug: "edmonton", label: "Edmonton" },
      { slug: "winnipeg", label: "Winnipeg" },
      { slug: "calgary", label: "Calgary" },
      { slug: "red-deer", label: "Red Deer" },
    ],
  },
  {
    slug: "red-deer",
    city: "Red Deer",
    country: "Canada",
    lat: 52.27, lng: -113.81,
    localContext:
      "Red Deer sits between Calgary and Edmonton, serving gas processing, oilfield service, pipeline maintenance and the Joffre petrochemical complex to the east. Pipelines inside Alberta answer to the Alberta Energy Regulator and run to CSA Z662, pressure equipment is administered by the Alberta Boilers Safety Association, and fabrication shops build to ASME and CSA codes. UT, PAUT, MT, PT and VT dominate turnaround and pipeline integrity work. Technicians often rotate to plants across the province.",
    primaryCert: "ASNT",
    secondaryCert: "CGSB",
    otherCerts: [],
    certPathwayNote:
      "Many central Alberta operators expect CAN/CGSB-48.9712 through NRCan or CWB Group, which needs Recognized Training Organization courses; Atlantis is not one. Atlantis courses follow ASNT SNT-TC-1A, where the employer's written practice governs certification, for US-code fabrication, cross-border pipelines and customers who specify ASNT. Radiography needs CNSC exposure device operator certification.",
    salary: {
      currency: "CAD",
      levelI: "CAD 58,000–75,000/year",
      levelII: "CAD 80,000–115,000/year",
      levelIII: "CAD 125,000–180,000/year",
      usdReference: "USD 60,000–86,000 (Level II)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "calgary", label: "Calgary" },
      { slug: "edmonton", label: "Edmonton" },
      { slug: "grande-prairie", label: "Grande Prairie" },
      { slug: "fort-mcmurray", label: "Fort McMurray" },
      { slug: "saskatoon", label: "Saskatoon" },
    ],
  },
  {
    slug: "grande-prairie",
    city: "Grande Prairie",
    country: "Canada",
    lat: 55.17, lng: -118.8,
    localContext:
      "Grande Prairie is the hub of Alberta's Peace Country, where Montney and Duvernay gas feeds wells, gathering lines, compressor stations and processing plants. Forestry mills, oilfield service and heavy-equipment fabrication add work. Pipelines inside Alberta answer to the Alberta Energy Regulator and run to CSA Z662, and pressure equipment is administered by the Alberta Boilers Safety Association. Remote sites and camps make online theory with an employer practical a natural fit for UT, MT, PT and VT technicians.",
    primaryCert: "ASNT",
    secondaryCert: "CGSB",
    otherCerts: [],
    certPathwayNote:
      "Peace Country operators often expect CAN/CGSB-48.9712, certified through NRCan or CWB Group after training from a Recognized Training Organization, which Atlantis is not. Atlantis courses follow ASNT SNT-TC-1A, where the employer's written practice governs examinations and certification, for US-code fabrication, cross-border pipeline contracts and customers who specify ASNT. Radiography needs CNSC exposure device operator certification.",
    salary: {
      currency: "CAD",
      levelI: "CAD 56,000–72,000/year",
      levelII: "CAD 78,000–112,000/year (turnaround OT can push past 150K)",
      levelIII: "CAD 122,000–175,000/year",
      usdReference: "USD 58,000–83,000 (Level II)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "red-deer", label: "Red Deer" },
      { slug: "edmonton", label: "Edmonton" },
      { slug: "fort-mcmurray", label: "Fort McMurray" },
      { slug: "calgary", label: "Calgary" },
      { slug: "saskatoon", label: "Saskatoon" },
    ],
  },
  {
    slug: "kitimat",
    city: "Kitimat",
    country: "Canada",
    lat: 54.05, lng: -128.65,
    localContext:
      "Kitimat hosts Rio Tinto's modernised aluminium smelter, LNG Canada's export terminal at Douglas Channel, deep-water marine berths and the pipelines serving them. Inspection covers process and cryogenic-service piping, pressure vessels, structural and marine steel, cranes and coastal corrosion. Projects run to owner and engineering-contractor specifications under Technical Safety BC and the BC Energy Regulator, and remote location with rotating crews favours online theory plus a practical at the work site.",
    primaryCert: "ASNT",
    secondaryCert: "CGSB",
    otherCerts: [],
    certPathwayNote:
      "Owners and contractors in northwest BC may name CAN/CGSB-48.9712 (NRCan NDTCB or CWB Group, through a Recognized Training Organization, which Atlantis is not) or an employer-based SNT-TC-1A written practice, often when US owners or codes are involved. Radiography also needs CNSC exposure device operator certification.",
    salary: {
      currency: "CAD",
      levelI: "CAD 56,000–72,000/year",
      levelII: "CAD 78,000–108,000/year",
      levelIII: "CAD 120,000–170,000/year",
      usdReference: "USD 58,000–80,000 (Level II)",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "vancouver", label: "Vancouver" },
      { slug: "edmonton", label: "Edmonton" },
      { slug: "calgary", label: "Calgary" },
      { slug: "fort-mcmurray", label: "Fort McMurray" },
      { slug: "winnipeg", label: "Winnipeg" },
    ],
  },
  // === US training expansion 2026-11-23 (scripts/add-na-training-cities-2026-11.mjs; CLAUDE.md §82) ===
  {
    slug: "everett",
    city: "Everett",
    country: "USA",
    lat: 47.98, lng: -122.2,
    localContext:
      "Everett is the centre of Snohomish County's aerospace economy. Boeing assembles widebody airliners at its Paine Field factory, and machine shops, composite fabricators, surface-finishing plants and aircraft maintenance providers supply and support that work. Naval Station Everett homeports Navy surface ships, the Port of Everett handles heavy and oversized cargo, and four refineries sit within driving distance in Skagit and Whatcom counties. Aerospace parts are inspected to prime and customer specifications, so penetrant, eddy current and ultrasonic methods carry much of the load.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Everett-area employers certify technicians under their own written practice. Atlantis builds those practices on ASNT SNT-TC-1A and aligns them with the aerospace prime's purchase-order flow-down and, for Nadcap-accredited NDT shops, the AC7114 audit criteria; the employer's Level III confirms that fit. Refinery and naval contractors add owner and contract rules. ASNT central certification is the portable alternative.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–95,000/year",
      levelIII: "USD 110,000–160,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "seattle", label: "Seattle" },
      { slug: "tacoma", label: "Tacoma" },
      { slug: "bremerton", label: "Bremerton" },
      { slug: "spokane", label: "Spokane" },
      { slug: "portland", label: "Portland" },
    ],
  },
  {
    slug: "bremerton",
    city: "Bremerton",
    country: "USA",
    lat: 47.57, lng: -122.63,
    localContext:
      "Bremerton is a Navy town. Puget Sound Naval Shipyard and Intermediate Maintenance Facility maintains, modernises and inactivates nuclear-powered carriers and submarines, and Naval Base Kitsap spans the Bremerton waterfront, the submarine base at Bangor and the undersea warfare centre at Keyport. Around them work ship repair contractors, fabricators, machine shops and the Washington State Ferries maintenance operation. Navy work runs to NAVSEA technical publications and contract requirements; commercial marine and structural work follows classification rules and AWS codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "The shipyard qualifies its own inspectors under its internal Navy programme. Contractors and suppliers certify technicians under their own written practice based on ASNT SNT-TC-1A, and the employer's Level III reconciles it with NAVSEA personnel requirements flowed down in the contract. ASNT central certification gives individuals a credential that is not tied to one employer.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–95,000/year",
      levelIII: "USD 110,000–160,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "tacoma", label: "Tacoma" },
      { slug: "seattle", label: "Seattle" },
      { slug: "everett", label: "Everett" },
      { slug: "portland", label: "Portland" },
      { slug: "richland", label: "Richland" },
    ],
  },
  {
    slug: "pensacola",
    city: "Pensacola",
    country: "USA",
    lat: 30.42, lng: -87.22,
    localContext:
      "Pensacola's NDT work centers on aviation. Naval Air Station Pensacola hosts naval aviation training commands and the Blue Angels, NAS Whiting Field in Milton trains student pilots, and ST Engineering performs heavy airliner maintenance in hangars at Pensacola International Airport. Chemical and paper plants along the Escambia River, Florida Power & Light generation and the port add process and marine inspection, and Airbus and the Mobile and Pascagoula shipyards lie an hour west. Aircraft work follows manufacturers' NDT manuals and FAA or Navy requirements, while plant work follows API and ASME codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Pensacola employers certify technicians under written practices based on ASNT SNT-TC-1A. FAA repair stations layer aircraft-manufacturer and operator requirements on top, military aircraft contractors add the qualification rules their contracts specify, and plant owners impose contractor qualification programs. Technicians without a sponsoring employer can pursue ASNT central certification, which Atlantis prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "mobile", label: "Mobile" },
      { slug: "pascagoula", label: "Pascagoula" },
      { slug: "montgomery", label: "Montgomery" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "tampa", label: "Tampa" },
    ],
  },
  {
    slug: "melbourne-florida",
    city: "Melbourne",
    country: "USA",
    lat: 28.08, lng: -80.61,
    localContext:
      "Melbourne anchors the Brevard County stretch of Florida's Space Coast. L3Harris Technologies is headquartered in the city, Embraer assembles executive jets there, and Northrop Grumman and Collins Aerospace run engineering and manufacturing sites near Orlando Melbourne International Airport. To the north, Kennedy Space Center and Cape Canaveral Space Force Station host launch providers and their contractors, and Port Canaveral adds marine work. Inspection centers on light alloys, composites, welded pressure systems and audited aerospace records, following customer specifications, AWS D17.1 and ASME codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Brevard employers certify technicians under written practices built on ASNT SNT-TC-1A, then add the quality requirements that aerospace primes, launch customers and defense contracts flow down, sometimes including Nadcap audits. The employer's Level III reconciles those layers. Technicians who want a credential independent of one employer can pursue ASNT central certification, which Atlantis prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "orlando", label: "Orlando" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "tampa", label: "Tampa" },
      { slug: "miami", label: "Miami" },
      { slug: "savannah", label: "Savannah" },
    ],
  },
  {
    slug: "greensboro",
    city: "Greensboro",
    country: "USA",
    lat: 36.07, lng: -79.79,
    localContext:
      "Greensboro sits at the centre of North Carolina's Piedmont Triad. Honda Aircraft builds the HondaJet at Piedmont Triad International Airport, HAECO Americas maintains airline fleets there, and Boom Supersonic and JetZero have chosen the airport campus for aircraft factories. Petroleum product pipelines and terminal tank farms serve the city, Duke Energy's Belews Creek Steam Station runs nearby, and bus, truck-component and steel fabrication shops fill out the base. Work runs to AWS D1.1, API 653, ASME and aerospace customer specifications, so PT, ET, UT, MT and VT all see regular use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Triad employers certify technicians under their own written practices, usually built on ASNT SNT-TC-1A. Aerospace manufacturers and repair stations align that document to their customers' flow-down requirements and, where they hold Nadcap NDT accreditation, the AC7114 criteria. Pipeline, terminal and utility owners add contractor qualification rules. A course does not certify anyone; ASNT central certification is a portable alternative.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "raleigh", label: "Raleigh" },
      { slug: "charlotte", label: "charlotte" },
      { slug: "lynchburg", label: "Lynchburg" },
      { slug: "richmond", label: "Richmond" },
      { slug: "wilmington-north-carolina", label: "Wilmington" },
    ],
  },
  {
    slug: "columbia-south-carolina",
    city: "Columbia",
    country: "USA",
    lat: 34, lng: -81.03,
    localContext:
      "Columbia's NDT work comes from industry spread across the Midlands. Westinghouse makes nuclear fuel assemblies at its Columbia Fuel Fabrication Facility, Dominion Energy South Carolina operates the V.C. Summer nuclear station in Fairfield County, and Michelin's Lexington tire plant, a large paper mill at Eastover and the Scout Motors plant taking shape at Blythewood add manufacturing and maintenance work. McEntire Joint National Guard Base flies F-16s. Nuclear supply follows strict quality programs, plants follow ASME and API codes, and fabrication follows AWS.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Midlands employers certify technicians under written practices based on ASNT SNT-TC-1A. Nuclear fuel and component suppliers work under Appendix B quality programs, and plant owners may require ASNT CP-189 qualification, performance demonstration for ultrasonic work and site access screening, which the employer arranges. Technicians without a sponsor can pursue ASNT central certification, which Atlantis prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "charlotte", label: "charlotte" },
      { slug: "greenville-south-carolina", label: "Greenville" },
      { slug: "north-charleston", label: "North Charleston" },
      { slug: "aiken", label: "Aiken" },
      { slug: "augusta", label: "Augusta" },
    ],
  },
  {
    slug: "augusta",
    city: "Augusta",
    country: "USA",
    lat: 33.47, lng: -81.97,
    localContext:
      "Augusta's NDT market is anchored by nuclear power. Southern Nuclear's Plant Vogtle in Burke County runs four units, whose refueling outages draw contract technicians for in-service inspection, and the Savannah River Site lies across the river in South Carolina. In and around the city, a large paperboard mill, Nutrien's nitrogen fertilizer plant, specialty chemical plants and aircraft engine repair add maintenance and turnaround work. Plant inspection follows ASME Section XI, API inspection codes and ASME construction codes, so ultrasonic, visual, magnetic particle and penetrant skills are in steady demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Industrial employers around Augusta certify technicians under written practices based on ASNT SNT-TC-1A. Nuclear plant work adds the owner's requirements, including ASNT CP-189 qualification, performance demonstration for ultrasonic examination and Appendix B quality programs, which the employer manages. Technicians without a sponsor can pursue ASNT central certification, which Atlantis prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year (clearance premium)",
      levelII: "USD 70,000–98,000/year (clearance premium)",
      levelIII: "USD 115,000–165,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "aiken", label: "Aiken" },
      { slug: "columbia-south-carolina", label: "Columbia" },
      { slug: "atlanta", label: "Atlanta" },
      { slug: "savannah", label: "Savannah" },
      { slug: "greenville-south-carolina", label: "Greenville" },
    ],
  },
  {
    slug: "fort-wayne",
    city: "Fort Wayne",
    country: "USA",
    lat: 41.08, lng: -85.14,
    localContext:
      "Fort Wayne is northeast Indiana's steel and parts-manufacturing center. Steel Dynamics is headquartered here, with its Butler hot strip mill and Columbia City structural and rail mill nearby, and GM builds full-size pickups at Fort Wayne Assembly in Roanoke. Forge, foundry, machining and fabrication suppliers, defense electronics firms, an Air National Guard fighter wing, utilities and pipelines add more inspection work. Parts follow customer quality manuals, structural welds AWS D1.1 and pressure work ASME codes, so most technicians start with VT and MT, add PT and UT, and train while employed.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Fort Wayne employers certify technicians under their own written practice based on ASNT SNT-TC-1A; a course provides training, not certification. Automotive customers and defense primes may add requirements of their own, which the employer's Level III builds into the program. ASNT central certification (ASNT 9712 or the ASNT NDT Level III exams) is the portable alternative, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "toledo", label: "Toledo" },
      { slug: "detroit", label: "Detroit" },
      { slug: "grand-rapids", label: "Grand Rapids" },
      { slug: "lima-ohio", label: "Lima" },
    ],
  },
  {
    slug: "evansville",
    city: "Evansville",
    country: "USA",
    lat: 37.97, lng: -87.57,
    localContext:
      "Evansville anchors the Ohio River Tri-State. CountryMark refines crude at Mount Vernon beside a large SABIC plastics plant, Alcoa smelts aluminum near Newburgh next to Kaiser Aluminum's Warrick rolling mill, and Toyota assembles vehicles in Princeton. Across the river, Henderson County, Kentucky, adds Century Aluminum's Sebree smelter. Coal and gas generating stations, barge yards and river terminals bring more work. Refinery equipment follows API and ASME codes and structural steel AWS, so UT thickness gauging, VT, MT and PT are in steady demand, often on shifts and turnarounds.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers on both sides of the river certify technicians under their own ASNT SNT-TC-1A written practice; training supplies hours, and the employer certifies. Refinery, smelter and utility owners often add contractor qualification rules that the employer's Level III folds into the program. ASNT central certification is the portable alternative, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "louisville", label: "Louisville" },
      { slug: "indianapolis", label: "Indianapolis" },
      { slug: "st-louis", label: "St. Louis" },
      { slug: "nashville", label: "Nashville" },
      { slug: "lexington", label: "Lexington" },
    ],
  },
  {
    slug: "rochester-new-york",
    city: "Rochester",
    country: "USA",
    lat: 43.16, lng: -77.61,
    localContext:
      "Rochester, New York, on Lake Ontario, grew on imaging and optics and is still a precision-manufacturing city. Constellation's Ginna nuclear plant operates on the lake shore in Wayne County, L3Harris builds communications and space systems in Rochester, Gleason makes gear production machines, and Eastman Business Park hosts manufacturers on the former Kodak Park site. Rochester Gas and Electric, NYSDOT bridges, canal structures and freight rail add field work. Examinations follow ASME Sections V, VIII and XI, AWS D1.1 and D1.5, and customer drawings for gears, shafts and machined parts.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Rochester-area employers certify NDT personnel under written practices of their own, normally built on ASNT SNT-TC-1A. Nuclear plant work adds the utility's quality program and, for much ultrasonic examination, performance demonstration, while defense and aerospace customers flow down their own requirements. Training alone certifies nobody; ASNT central certification is the portable alternative.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–96,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 68,000–96,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "buffalo", label: "Buffalo" },
      { slug: "albany", label: "Albany" },
      { slug: "erie", label: "Erie" },
      { slug: "syracuse", label: "Syracuse" },
      { slug: "new-york", label: "New York" },
    ],
  },
  {
    slug: "syracuse",
    city: "Syracuse",
    country: "USA",
    lat: 43.05, lng: -76.15,
    localContext:
      "Syracuse is the hub of Central New York, and its NDT work stretches north to the Lake Ontario shore. Constellation operates Nine Mile Point Units 1 and 2 and the FitzPatrick plant in Scriba, Oswego County, Novelis rolls aluminum in Oswego, and Micron has begun building a semiconductor fab complex in Clay. Lockheed Martin builds radar systems locally, National Grid runs the regional gas and electric networks, and the Interstate 81 viaduct replacement is reshaping downtown. Work follows ASME Section XI and B31 codes, AWS D1.1 and D1.5, and defense customer requirements.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Central New York employers certify NDT technicians under their own written practices, generally based on ASNT SNT-TC-1A. Nuclear in-service inspection at the Oswego County plants adds utility quality programs and performance demonstration for much ultrasonic work, and defense manufacturers apply customer flow-down. Completing a course does not certify anyone. ASNT central certification is available for technicians who want a credential that moves with them.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–96,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 68,000–96,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "albany", label: "Albany" },
      { slug: "rochester-new-york", label: "Rochester" },
      { slug: "buffalo", label: "Buffalo" },
      { slug: "new-york", label: "New York" },
      { slug: "erie", label: "Erie" },
    ],
  },
  {
    slug: "harrisburg",
    city: "Harrisburg",
    country: "USA",
    lat: 40.27, lng: -76.88,
    localContext:
      "Harrisburg's inspection work comes from the Susquehanna Valley around it. Constellation runs the Peach Bottom nuclear station in York County and is preparing the former Three Mile Island Unit 1, now the Crane Clean Energy Center, for a planned restart; Talen's Susquehanna station lies upriver. BAE Systems builds combat vehicles in York, Letterkenny Army Depot rebuilds equipment near Chambersburg, Norfolk Southern's Enola Yard sits across the river, and turnpike and PennDOT bridges cross the valley. Work follows ASME Section XI, ASME B31, AWS D1.1 and D1.5, and Army and prime contractor specifications.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Central Pennsylvania employers certify NDT personnel under their own written practices, usually based on ASNT SNT-TC-1A. Nuclear in-service inspection adds performance demonstration for much ultrasonic work and the utility's own access and quality programs, while defense manufacturers apply Army and prime contractor flow-down. A training course is not certification, and ASNT central certification remains a portable alternative for technicians who change employers.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–148,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "allentown", label: "Allentown" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "erie", label: "Erie" },
    ],
  },
  {
    slug: "amarillo",
    city: "Amarillo",
    country: "USA",
    lat: 35.22, lng: -101.83,
    localContext:
      "Amarillo is the Texas Panhandle's energy, aerospace and agriculture center. Natural gas gathering, processing and transmission pipelines cross the region, refineries operate at Sunray and Borger, and wind farms spread across the high plains. Bell's Amarillo Assembly Center works on military tiltrotor and helicopter programs, and the NNSA's Pantex Plant sits northeast of the city. Pipelines follow API 1104 and federal pipeline rules, plant piping and vessels follow ASME and API codes, and structural and tower steel follows AWS. UT, MT, VT and RT carry most of the local inspection work.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Panhandle contractors and plant owners certify technicians under employer written practices based on ASNT SNT-TC-1A, and pipeline operators add operator qualification and contractor prequalification rules. Aerospace work adds the prime's flow-down requirements, and Pantex runs its own federal qualification and clearance programs. ASNT central certification is the alternative route, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–64,000/year",
      levelII: "USD 70,000–105,000/year (Permian premium + per diem)",
      levelIII: "USD 115,000–170,000/year",
      usdReference: "USD 70,000–105,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "oklahoma-city", label: "Oklahoma City" },
      { slug: "midland", label: "Midland" },
      { slug: "odessa", label: "Odessa" },
      { slug: "albuquerque", label: "Albuquerque" },
      { slug: "wichita", label: "Wichita" },
    ],
  },
  {
    slug: "palmdale",
    city: "Palmdale",
    country: "USA",
    lat: 34.58, lng: -118.12,
    localContext:
      "Palmdale and Lancaster form the Antelope Valley's aerospace base. Air Force Plant 42 hosts Northrop Grumman's B-21 Raider assembly and Lockheed Martin's Skunk Works, Edwards Air Force Base and NASA's Armstrong Flight Research Center fly test aircraft to the northeast, and the Mojave Air and Space Port lies beyond in Kern County. Machine shops, composite fabricators and tooling suppliers support those programmes, while mining, utilities and construction add steel work. Ultrasonic, penetrant, eddy current and radiographic methods lead local demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Antelope Valley employers certify technicians under their own written practice. Atlantis builds those practices on ASNT SNT-TC-1A and aligns them with the prime contractor's flow-down and, for Nadcap-accredited NDT shops, AC7114; the employer's Level III confirms the fit against each contract. Classified programmes add citizenship and security requirements. ASNT central certification is the portable alternative.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "los-angeles", label: "Los Angeles" },
      { slug: "el-segundo", label: "El Segundo" },
      { slug: "bakersfield", label: "Bakersfield" },
      { slug: "long-beach", label: "Long Beach" },
      { slug: "san-diego", label: "San Diego" },
    ],
  },
  {
    slug: "cedar-rapids",
    city: "Cedar Rapids",
    country: "USA",
    lat: 41.98, lng: -91.67,
    localContext:
      "Cedar Rapids is a major grain-processing city. ADM, Cargill and Ingredion process corn and soybeans, and Quaker Oats, General Mills and Kraft Heinz run food plants, all relying on boilers, pressure vessels, ammonia refrigeration, steam and process piping, tanks and tall steel structures. Collins Aerospace is a large local employer, and NextEra is working to restart the Duane Arnold nuclear plant near Palo. Pressure equipment follows ASME codes and structural welding AWS D1.1, so UT thickness surveys, VT, MT and PT dominate, much of it during planned shutdowns.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Cedar Rapids employers certify technicians under their own written practice based on ASNT SNT-TC-1A; a course supplies training, and the employer certifies. Aerospace customers and nuclear work add requirements of their own, such as customer flow-down and performance demonstration, which the employer's program must meet. ASNT central certification is the portable alternative, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–59,000/year",
      levelII: "USD 61,000–86,000/year",
      levelIII: "USD 100,000–144,000/year",
      usdReference: "USD 61,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "des-moines", label: "Des Moines" },
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "chicago", label: "Chicago" },
      { slug: "peoria", label: "Peoria" },
      { slug: "milwaukee", label: "Milwaukee" },
    ],
  },
  {
    slug: "green-bay",
    city: "Green Bay",
    country: "USA",
    lat: 44.52, lng: -88.02,
    localContext:
      "Green Bay is northeast Wisconsin's paper, port and manufacturing hub. Georgia-Pacific's Broadway tissue mill and Green Bay Packaging's containerboard mill run steam dryers, boilers, tanks and piping that need regular examination, and more mills line the Fox River Valley. Fincantieri Marinette Marine, about an hour north, builds naval ships; the Point Beach nuclear plant near Two Rivers runs outages; Oshkosh Corporation and Pierce Manufacturing weld heavy vehicles nearby. Work follows ASME codes, AWS D1.1 and D1.2, owner programs and, for naval work, NAVSEA requirements. UT, MT, PT and VT all see steady use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Green Bay employers certify technicians under an ASNT SNT-TC-1A written practice, with the employer examining and signing. Shipyard suppliers must also meet the NAVSEA personnel and acceptance requirements their contracts flow down, and nuclear outage UT usually needs performance demonstration qualification. Atlantis training is SNT-TC-1A based, and ASNT central certification is the alternative route for technicians who move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–82,000/year",
      levelIII: "USD 100,000–140,000/year",
      usdReference: "USD 60,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "milwaukee", label: "Milwaukee" },
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "duluth", label: "Duluth" },
      { slug: "chicago", label: "Chicago" },
      { slug: "grand-rapids", label: "Grand Rapids" },
    ],
  },
  {
    slug: "pueblo",
    city: "Pueblo",
    country: "USA",
    lat: 38.25, lng: -104.61,
    localContext:
      "Pueblo is southern Colorado's heavy-industry city. Rocky Mountain Steel Mills, part of Orion Steel since Atlas Holdings bought EVRAZ North America in 2025, rolls rail for North American railroads; a large wind-tower plant now run by CS Wind welds tower sections from heavy plate; Xcel Energy's Comanche station generates power south of town; and the federal Transportation Technology Center tests rail equipment to the northeast. Steel fabrication follows AWS D1.1, boilers and piping follow ASME practice, and rail work follows railroad and AAR requirements.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Pueblo employers certify technicians under their own written practice based on ASNT SNT-TC-1A: training hours, supervised experience, general, specific and practical examinations and a vision test, then employer certification. Utilities and railroads add their own contractor qualification rules, which the employer's Level III reconciles with the written practice. ASNT central certification is the portable alternative.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–144,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "colorado-springs", label: "Colorado Springs" },
      { slug: "denver", label: "Denver" },
      { slug: "albuquerque", label: "Albuquerque" },
      { slug: "wichita", label: "Wichita" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
    ],
  },
  {
    slug: "lima-ohio",
    city: "Lima",
    country: "USA",
    lat: 40.74, lng: -84.11,
    localContext:
      "Lima, Ohio, packs heavy industry into a small city. Cenovus Energy owns the Lima refinery, the Army's Joint Systems Manufacturing Center, operated by General Dynamics Land Systems, builds Abrams tanks and Stryker vehicles, and Ford's Lima Engine Plant machines and assembles engines. Chemical plants, fabricators, foundries and pipelines add more inspection work. Refinery equipment follows API and ASME codes, armor welding follows Army and prime-contractor specifications and structural steel AWS D1.1, so VT, MT and UT dominate and PT covers aluminum and stainless.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Lima employers certify technicians under their own written practice based on ASNT SNT-TC-1A; a course supplies training hours, while the employer certifies. Defense and refinery work can add customer or owner qualification rules, which the employer's Level III reconciles in the program. ASNT central certification is the portable alternative, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 64,000–88,000/year",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 64,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "toledo", label: "Toledo" },
      { slug: "dayton", label: "Dayton" },
      { slug: "columbus-ohio", label: "columbus-ohio" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "fort-wayne", label: "Fort Wayne" },
    ],
  },
  {
    slug: "joliet",
    city: "Joliet",
    country: "USA",
    lat: 41.53, lng: -88.08,
    localContext:
      "Joliet, in Will County southwest of Chicago, is a refining, pipeline and power town. ExxonMobil's Joliet refinery in Channahon Township and CITGO's Lemont refinery anchor a river corridor of tank terminals, chemical plants and crude and product pipelines, and Constellation's Braidwood and Dresden nuclear stations are close by. Fabricators, heavy-equipment component plants and the intermodal yards at Elwood and Joliet add structural and mechanical work. Piping and vessels follow ASME and API codes and owner programs, pipelines follow API 1104 and steel follows AWS. UT thickness and weld examination lead, with MT, PT, VT and RT close behind.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Joliet contractors and plant employers certify technicians under their own ASNT SNT-TC-1A written practice; the employer examines and signs the certification. Refinery owners add contractor prequalification rules, and nuclear outage work adds utility access programs and, for UT, performance demonstration qualification. ASNT central certification is the alternative route for technicians who move between contractors, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–144,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "chicago", label: "Chicago" },
      { slug: "peoria", label: "Peoria" },
      { slug: "rockford", label: "Rockford" },
      { slug: "whiting", label: "Whiting" },
      { slug: "milwaukee", label: "Milwaukee" },
    ],
  },
  {
    slug: "rockford",
    city: "Rockford",
    country: "USA",
    lat: 42.27, lng: -89.09,
    localContext:
      "Rockford, on the Rock River near the Wisconsin line, is a precision-manufacturing and aerospace city. Collins Aerospace and Woodward run aerospace operations in the area, AAR maintains aircraft at Chicago Rockford International Airport, and machine shops, gear makers, heat treaters and finishers supply them. Constellation's Byron Generating Station lies to the southwest. Aerospace parts are inspected to customer and prime specifications, ASTM practices such as E1417 for penetrant and E1444 for magnetic particle, and Nadcap audit criteria, while plant and structural work follows ASME and AWS. Fluorescent penetrant, MT and UT lead locally.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Rockford suppliers certify NDT personnel under an employer written practice that Atlantis builds on ASNT SNT-TC-1A, aligned to each prime's or OEM's flow-down and to Nadcap AC7114 audit criteria; the employer certifies and its Level III reconciles customer requirements. Aviation maintenance follows the aircraft manufacturer's manuals and the operator's program. ASNT central certification is an alternative route.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–144,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "chicago", label: "Chicago" },
      { slug: "milwaukee", label: "Milwaukee" },
      { slug: "peoria", label: "Peoria" },
      { slug: "joliet", label: "Joliet" },
      { slug: "minneapolis", label: "Minneapolis" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "decatur-alabama",
    city: "Decatur",
    country: "USA",
    lat: 34.61, lng: -86.98,
    localContext:
      "Decatur sits on the Tennessee River in Morgan County and builds things that have to be inspected. United Launch Alliance assembles heavy-lift rockets at its Decatur plant, Beyond Gravity makes payload fairings and adapters nearby, Nucor runs a sheet steel mill and a steel utility-structure plant, and the riverfront chemical and materials sites (3M, Ascend Performance Materials, Daikin America, Indorama Ventures) run pressure vessels, piping and tanks under ASME and API codes. TVA's Browns Ferry Nuclear Plant lies across the river in Limestone County. Visual, penetrant, magnetic particle, ultrasonic and eddy current work all have steady local use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Decatur employers usually certify technicians under their own written practice based on ASNT SNT-TC-1A: the employer sets the hours, examines and signs the certification. Aerospace suppliers add the standard their prime customer's purchase order names, nuclear work adds the plant owner's quality program, and chemical-plant contractors follow the owner's contractor qualification rules. ASNT central certification suits technicians who move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–62,000/year",
      levelII: "USD 68,000–95,000/year (aerospace clearance premium)",
      levelIII: "USD 115,000–165,000/year",
      usdReference: "USD 68,000–95,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "huntsville", label: "Huntsville" },
      { slug: "birmingham", label: "Birmingham" },
      { slug: "chattanooga", label: "Chattanooga" },
      { slug: "nashville", label: "Nashville" },
      { slug: "mobile", label: "Mobile" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "warner-robins",
    city: "Warner Robins",
    country: "USA",
    lat: 32.62, lng: -83.63,
    localContext:
      "Warner Robins grew up around Robins Air Force Base, and the base still shapes the local inspection economy. The Warner Robins Air Logistics Complex performs depot maintenance on military transport and fighter aircraft, and its commodities maintenance group runs a nondestructive inspection operation that checks airframe structure and components with penetrant, magnetic particle, eddy current, ultrasonic and radiographic methods. Defense contractors and aircraft parts suppliers around Houston County add more of the same work, while Middle Georgia manufacturers, utilities and construction contractors need weld and corrosion inspection under ASME, AWS and owner codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Civilian employers around Warner Robins certify technicians under their own written practice based on ASNT SNT-TC-1A: the employer sets the hours, runs the examinations and signs the certification. Military depot work follows the technical orders and personnel requirements the Air Force sets, and contractors supporting it follow whatever standard their contract names. ASNT central certification suits technicians who expect to change employers.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–61,000/year",
      levelII: "USD 64,000–89,000/year",
      levelIII: "USD 105,000–148,000/year",
      usdReference: "USD 64,000–89,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "atlanta", label: "Atlanta" },
      { slug: "augusta", label: "Augusta" },
      { slug: "savannah", label: "Savannah" },
      { slug: "montgomery", label: "Montgomery" },
      { slug: "columbia-south-carolina", label: "Columbia" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "akron",
    city: "Akron",
    country: "USA",
    lat: 41.08, lng: -81.52,
    localContext:
      "Akron is still the home of rubber and polymer engineering: Goodyear keeps its global headquarters in the city, and tire, polymer and industrial-product makers fill the region around it. Twenty miles south, Canton and North Canton add bearing and specialty steel production at Timken and Metallus. Summit and Stark counties also hold machine shops, forging and casting suppliers, utility plants and fabrication yards, so the inspection work here is mostly castings, forgings, bars, welds and rotating equipment checked to ASTM, ASME and AWS requirements and to customer specifications.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Manufacturers and inspection contractors around Akron certify their own technicians under a written practice based on ASNT SNT-TC-1A, setting the hours, running the examinations and signing the certification. Suppliers to aerospace, defense or nuclear customers add whatever personnel standard those customers flow down in the purchase order. Technicians who expect to move between employers often add ASNT central certification.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "cleveland", label: "Cleveland" },
      { slug: "columbus-ohio", label: "columbus-ohio" },
      { slug: "toledo", label: "Toledo" },
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "erie", label: "Erie" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "charleston-west-virginia",
    city: "Charleston",
    country: "USA",
    lat: 38.35, lng: -81.63,
    localContext:
      "Charleston anchors the Kanawha Valley chemical corridor. Union Carbide, a Dow subsidiary, runs its West Virginia Operations from the South Charleston site, Dow is a tenant at the Altivia-owned Institute site, and chemical production continues at Belle. Natural gas transmission lines and compressor stations cross the region, and Appalachian Power's John E. Amos plant sits in neighbouring Putnam County. Piping, vessels and welds follow ASME, API and AWS codes, so UT thickness, VT, MT and PT are in constant use, with RT on pipeline and process welds.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Kanawha Valley employers, most of them inspection contractors and plant maintenance firms, certify technicians under their own written practices based on ASNT SNT-TC-1A, setting hours, exams and vision checks. Chemical plant owners add contractor qualification and mechanical integrity requirements, and pipeline operators add operator qualification rules. ASNT central certification suits technicians who move between employers or states.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–85,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 60,000–85,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "lynchburg", label: "Lynchburg" },
      { slug: "cincinnati", label: "Cincinnati" },
      { slug: "west-virginia", label: "West Virginia" },
      { slug: "columbus-ohio", label: "columbus-ohio" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "longview-texas",
    city: "Longview",
    country: "USA",
    lat: 32.5, lng: -94.74,
    localContext:
      "Longview is the industrial center of East Texas. Eastman runs a large chemical manufacturing site on the Sabine River south of the city, Komatsu builds large mining wheel loaders at its Longview plant, and rail tank car building has a long local history, although Trinity announced in 2025 that one of its Longview facilities would close. Gas gathering and transmission pipelines cross the region from the East Texas and Haynesville producing areas. Process piping, vessels and welded structures follow ASME, API and AWS codes, so UT thickness, VT, MT and PT see daily use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Longview employers, chiefly plant maintenance and inspection contractors, fabricators and equipment builders, certify technicians under their own written practices based on ASNT SNT-TC-1A, setting hours, exams and vision checks. Chemical plant owners add mechanical integrity and contractor qualification rules, and pipeline operators add operator qualification requirements. ASNT central certification suits technicians who expect to move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–92,000/year (turnaround OT can push past $130K)",
      levelIII: "USD 105,000–160,000/year",
      usdReference: "USD 62,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "shreveport", label: "Shreveport" },
      { slug: "dallas", label: "Dallas" },
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "beaumont", label: "Beaumont" },
      { slug: "houston", label: "Houston" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "west-palm-beach",
    city: "West Palm Beach",
    country: "USA",
    lat: 26.71, lng: -80.05,
    localContext:
      "West Palm Beach sits at the center of a Palm Beach County inspection market built on jet engines and power generation. Pratt & Whitney runs its West Palm Beach Engine Center, an MRO shop for geared turbofan engines, and a product delivery center in nearby Jupiter where engines are assembled and tested. Florida Power & Light operates gas-fired plants in the county, and its two-unit St. Lucie nuclear plant lies to the north on Hutchinson Island. The Port of Palm Beach, marine repair yards, fabricators and machine shops round it out, working to customer engine specifications, ASME and AWS codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Palm Beach County employers certify technicians under a written practice built on ASNT SNT-TC-1A: the employer sets the hours, gives the examinations and signs the certification. Engine work adds the requirements that the engine maker or airline customer flows down, and nuclear plant work adds the licensee's quality program. ASNT central certification gives a technician a credential that is not tied to one employer.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 60,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "miami", label: "Miami" },
      { slug: "melbourne-florida", label: "Melbourne" },
      { slug: "orlando", label: "Orlando" },
      { slug: "tampa", label: "Tampa" },
      { slug: "jacksonville", label: "Jacksonville" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "daytona-beach",
    city: "Daytona Beach",
    country: "USA",
    lat: 29.21, lng: -81.02,
    localContext:
      "Daytona Beach is an aviation town before it is an industrial one. Embry-Riddle Aeronautical University trains aircraft maintenance technicians on its Daytona Beach campus and keeps its own training fleet flying, Daytona Beach International Airport hosts general aviation maintenance and avionics shops, and Daytona State College teaches welding and aviation maintenance. Around them sit machine shops, fabricators and repair vendors, with the Space Coast to the south and Jacksonville's naval aviation work to the north. Aircraft work follows FAA maintenance rules and the manufacturer's manuals; welded steel follows AWS and ASME codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Volusia County employers certify NDT technicians under a written practice based on ASNT SNT-TC-1A: the employer sets the hours, runs the examinations and signs the certification. Aircraft repair stations add the inspection methods and procedures the aircraft or engine manufacturer and their customers require, and suppliers to aerospace primes inherit the prime's specifications. ASNT central certification gives a technician a credential that is not tied to one employer.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "orlando", label: "Orlando" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "melbourne-florida", label: "Melbourne" },
      { slug: "tampa", label: "Tampa" },
      { slug: "west-palm-beach", label: "West Palm Beach" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "lincoln-nebraska",
    city: "Lincoln",
    country: "USA",
    lat: 40.81, lng: -96.7,
    localContext:
      "Lincoln's NDT work comes from a few distinct sources. Kawasaki's plant on the north side builds rail cars alongside other manufacturing lines, BNSF's Havelock shops repair freight cars, and Duncan Aviation runs a full-service business-jet maintenance base at Lincoln Airport, where the Nebraska Air National Guard also flies. Fabricators, utilities and ag-processing plants add welded steel, boilers and pressure piping. Work runs to AWS welding codes, rail customer and AAR specifications, ASME pressure codes and aircraft manufacturers' maintenance data, so VT, MT, PT, UT and ET all see steady use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Lincoln employers certify their own technicians under a written practice based on ASNT SNT-TC-1A: the course supplies training hours, and the employer documents experience, examines and certifies. Aviation maintenance adds the aircraft manufacturer's NDT requirements and the repair station's own procedures, and rail and pressure-equipment customers impose specifications of their own. ASNT central certification is the portable alternative for technicians who change employers.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "omaha", label: "Omaha" },
      { slug: "des-moines", label: "Des Moines" },
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "wichita", label: "Wichita" },
      { slug: "cedar-rapids", label: "Cedar Rapids" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "boise",
    city: "Boise",
    country: "USA",
    lat: 43.62, lng: -116.2,
    localContext:
      "Boise and the wider Treasure Valley employ NDT technicians across several sectors. Micron Technology is building new memory fabs beside its Boise headquarters site, bringing structural steel, process piping and weld inspection work. Food processors, including J.R. Simplot (headquartered in Boise) and Amalgamated Sugar's Nampa factory, run boilers, vessels, refrigeration systems and stainless piping. Idaho Power's Snake River hydro assets and many steel fabricators in Meridian, Nampa and Caldwell add more. Work follows AWS D1.1, ASME and owner specifications, mostly in VT, MT, PT and UT.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Boise employers generally certify technicians under a written practice built on ASNT SNT-TC-1A, setting hours, examinations and vision checks themselves. Construction owners and food processors add their own contractor qualification rules, and military aviation work follows its own maintenance programs. ASNT central certification suits technicians who move between employers, and gamma radiography in Idaho falls under NRC licensing.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–65,000/year",
      levelII: "USD 70,000–98,000/year",
      levelIII: "USD 115,000–162,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "idaho-falls", label: "Idaho Falls" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "spokane", label: "Spokane" },
      { slug: "portland", label: "Portland" },
      { slug: "richland", label: "Richland" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "lubbock",
    city: "Lubbock",
    country: "USA",
    lat: 33.58, lng: -101.86,
    localContext:
      "Lubbock sits at the northern edge of the Permian Basin, and much of its NDT work follows the oilfield: service companies, pipe yards, compressor stations and gathering lines that run north from Midland and Odessa. Xcel Energy's gas-fired Jones Generating Station on the city's east side runs boilers, turbines and high-energy piping. Steel fabricators, agricultural equipment makers, cotton processing plants and university construction add structural and pressure work. Most inspection runs to API, ASME and AWS D1.1, chiefly in VT, MT, PT and UT.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Lubbock employers usually certify technicians under their own written practice built on ASNT SNT-TC-1A, setting training hours, experience, exams and eye checks. Oilfield operators and pipeline owners add their own contractor qualification rules on top. ASNT central certification helps technicians who move between West Texas employers. Industrial radiographers in Texas are certified by the Department of State Health Services, separately from any NDT course.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–64,000/year",
      levelII: "USD 70,000–105,000/year (Permian premium + per diem)",
      levelIII: "USD 115,000–170,000/year",
      usdReference: "USD 70,000–105,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "amarillo", label: "Amarillo" },
      { slug: "midland", label: "Midland" },
      { slug: "odessa", label: "Odessa" },
      { slug: "fort-worth", label: "Fort Worth" },
      { slug: "el-paso", label: "el-paso" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "victoria-texas",
    city: "Victoria",
    country: "USA",
    lat: 28.81, lng: -97,
    localContext:
      "Victoria is the industrial center of the Crossroads region between Houston and Corpus Christi. South of town, the plastics complex on the Victoria Barge Canal hosts Invista's nylon intermediates operation and LyondellBasell's polyethylene plant. Dow runs a large manufacturing site at Seadrift, Formosa Plastics operates its Point Comfort complex across Lavaca Bay, and Caterpillar has an excavator assembly plant in Victoria. Process piping, vessels and tanks follow ASME and API codes and structural welds follow AWS D1.1, so UT thickness, VT, MT and PT see daily use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Victoria-area employers, mainly plant maintenance and inspection contractors, fabricators and equipment builders, certify technicians under their own written practices based on ASNT SNT-TC-1A, which set hours, exams and vision checks. Chemical plant owners add mechanical integrity and contractor qualification rules on top. ASNT central certification helps technicians who move between Coastal Bend and Houston employers.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–60,000/year",
      levelII: "USD 64,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 64,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "corpus-christi", label: "Corpus Christi" },
      { slug: "houston", label: "Houston" },
      { slug: "texas-city", label: "Texas City" },
      { slug: "san-antonio", label: "San Antonio" },
      { slug: "pasadena-texas", label: "Pasadena" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "linden-new-jersey",
    city: "Linden",
    country: "USA",
    lat: 40.63, lng: -74.24,
    localContext:
      "Linden's inspection work sits on the Arthur Kill. Phillips 66 runs the Bayway refinery, the largest on the East Coast, with its own Linden terminal; Kinder Morgan stores ethanol in a tank farm at Tremley Point, and more bulk liquid terminals line the waterway toward Carteret. Two large gas-fired plants, Linden Cogeneration and the Linden Generating Station, operate in the city, and Port Newark and Port Elizabeth lie just north. Work runs to ASME B31.3, API 510, 570 and 653, API 650, ASME Section VIII and AWS D1.1.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Linden employers certify NDT technicians under their own written practices, almost always based on ASNT SNT-TC-1A, with a Level III setting hours, examinations and vision checks. Refinery and terminal owners add contractor qualification rules and audit technician files before turnarounds, and API inspectors rely on those NDT results. A course does not certify anyone; ASNT central certification is a portable alternative for technicians who change contractors.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–66,000/year",
      levelII: "USD 68,000–96,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 68,000–96,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "newark", label: "Newark" },
      { slug: "new-york", label: "New York" },
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "allentown", label: "Allentown" },
      { slug: "harrisburg", label: "Harrisburg" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "wilmington-delaware",
    city: "Wilmington",
    country: "USA",
    lat: 39.74, lng: -75.55,
    localContext:
      "Wilmington sits at the northern end of Delaware's stretch of the Delaware River industrial corridor. PBF Energy's Delaware City refinery lies a short drive south, PBF's Paulsboro refinery and PSEG's Salem and Hope Creek nuclear units are across the river in New Jersey, and the Port of Wilmington handles cargo while a new container terminal is built at Edgemoor. Chemical company headquarters, process plants, power stations, bridges and fabrication shops add steady demand for ultrasonic, magnetic particle, penetrant and visual inspection to ASME, API and AWS codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Most Wilmington-area employers certify technicians under their own written practice based on ASNT SNT-TC-1A: the employer sets training and experience hours, gives the examinations and signs the certification. Refinery and chemical owners add contractor qualification rules, and nuclear supply-chain work across the river carries extra quality-program requirements. ASNT central certification suits technicians who move between employers in the corridor.",
    salary: {
      currency: "USD",
      levelI: "USD 46,000–60,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 102,000–148,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "philadelphia", label: "Philadelphia" },
      { slug: "baltimore", label: "Baltimore" },
      { slug: "linden-new-jersey", label: "Linden" },
      { slug: "allentown", label: "Allentown" },
      { slug: "harrisburg", label: "Harrisburg" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "youngstown",
    city: "Youngstown",
    country: "USA",
    lat: 41.1, lng: -80.65,
    localContext:
      "Youngstown and the wider Mahoning Valley still make steel and pipe. Vallourec's Youngstown site melts scrap, rolls seamless tube and threads oil country tubular goods, and began building a premium threading line for VAM connections in 2025. The valley is also full of foundries, fabrication shops, machine shops and metal processors. The 910th Airlift Wing flies from Youngstown Air Reserve Station. Pipe inspection follows API specifications, castings and forgings follow ASTM and customer drawings, and structural welds follow AWS.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Mills, foundries and fabricators in the Mahoning Valley certify their own NDT personnel under a written practice based on ASNT SNT-TC-1A: the employer sets training and experience hours, gives the examinations and signs the certification. Pipe customers and energy operators add their own inspection and qualification requirements through purchase orders. Technicians who expect to change employers often add ASNT central certification.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "akron", label: "Akron" },
      { slug: "cleveland", label: "Cleveland" },
      { slug: "pittsburgh", label: "Pittsburgh" },
      { slug: "erie", label: "Erie" },
      { slug: "columbus-ohio", label: "columbus-ohio" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "south-bend",
    city: "South Bend",
    country: "USA",
    lat: 41.68, lng: -86.25,
    localContext:
      "South Bend and Mishawaka anchor a manufacturing corridor along the St. Joseph River. AM General builds military vehicles here, including the JLTV A2, Honeywell Aerospace employs engineers and machinists in South Bend on aircraft wheels and brakes, and Elkhart County's recreational vehicle and component plants sit just east. Foundries, forge and machine shops, structural fabricators, utilities and the steel and refining belt of Lake and Porter counties to the west add inspection work. Defense and aerospace parts follow customer specifications, welds AWS D1.1, so VT, MT and PT come first, then UT.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "South Bend employers certify technicians under their own written practice based on ASNT SNT-TC-1A; a course gives training, not certification. Defense and aerospace customers often flow down extra personnel requirements, which the employer's Level III writes into the program. ASNT central certification (ASNT 9712 or the ASNT NDT Level III exams) is the portable alternative, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "fort-wayne", label: "Fort Wayne" },
      { slug: "chicago", label: "Chicago" },
      { slug: "grand-rapids", label: "Grand Rapids" },
      { slug: "joliet", label: "Joliet" },
      { slug: "indianapolis", label: "Indianapolis" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "kalamazoo",
    city: "Kalamazoo",
    country: "USA",
    lat: 42.29, lng: -85.59,
    localContext:
      "Kalamazoo and neighboring Portage combine life sciences with precision engineering. Pfizer runs a large manufacturing and sterile injectables operation in Portage, Zoetis manufactures in Kalamazoo, Stryker is headquartered in the area, Parker Aerospace's Hydraulic Systems Division builds aircraft hydraulic systems in the city, and Graphic Packaging operates a recycled paperboard mill. Stainless process piping, pressure vessels and boilers follow ASME codes, structural welds follow AWS, and aerospace parts follow customer specifications, so PT, VT and UT see heavy local use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Kalamazoo employers usually certify technicians under their own written practice based on ASNT SNT-TC-1A, with the employer setting hours, giving exams and signing certifications. Pharmaceutical plant owners and nuclear licensees add quality program requirements, and aerospace customers can flow down their own personnel rules. ASNT central certification suits technicians who move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 102,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "grand-rapids", label: "Grand Rapids" },
      { slug: "detroit", label: "Detroit" },
      { slug: "south-bend", label: "South Bend" },
      { slug: "fort-wayne", label: "Fort Wayne" },
      { slug: "chicago", label: "Chicago" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "springfield-missouri",
    city: "Springfield",
    country: "USA",
    lat: 37.21, lng: -93.29,
    localContext:
      "Springfield is the manufacturing center of the Missouri Ozarks. Paul Mueller Company builds stainless steel processing vessels and equipment at its West Phelps Street headquarters, John Deere Reman remanufactures engines and drivetrain components on its Springfield campus, and City Utilities runs the John Twitty Energy Center. Food processing plants, freight rail and steel fabricators add more inspection work. Stainless vessels follow ASME code rules and structural welds follow AWS D1.1, so VT, PT and UT are the methods local employers ask for most.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Springfield employers certify NDT technicians under their own written practice based on ASNT SNT-TC-1A: the employer sets training and experience hours, gives the exams and signs the certification. Pressure equipment makers working to ASME code add their quality manual on top. Technicians who move between Ozarks employers often choose ASNT central certification so the credential travels with them.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "st-louis", label: "St. Louis" },
      { slug: "tulsa", label: "Tulsa" },
      { slug: "wichita", label: "Wichita" },
      { slug: "memphis", label: "Memphis" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "elko",
    city: "Elko",
    country: "USA",
    lat: 40.83, lng: -115.76,
    localContext:
      "Elko is the service town for northern Nevada's gold belt. Nevada Gold Mines, the Barrick and Newmont joint venture, runs open pits, underground mines, heap leach pads, roasters and autoclaves across the region, and Barrick Goldstrike Mines and Newmont Mining both rank among Elko County's top employers. Haul trucks, shovels, crushers, mills, slurry and solution piping, process tanks and pressure vessels all need inspection, alongside gas pipeline, rail and fabrication work along Interstate 80. Mine work follows MSHA rules, structural and equipment welds follow AWS D1.1 and D14.3, and vessels and piping follow ASME and API codes, so MT, UT, VT and PT lead.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Mines and their maintenance contractors certify NDT technicians under a written practice based on ASNT SNT-TC-1A: the employer sets training and experience hours, gives the general, specific and practical examinations and a vision test, then certifies. Contractors on mine property also need the MSHA safety training the mine requires. ASNT central certification is the alternative for technicians who move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–63,000/year",
      levelII: "USD 66,000–94,000/year",
      levelIII: "USD 105,000–150,000/year",
      usdReference: "USD 66,000–94,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "reno", label: "Reno" },
      { slug: "salt-lake-city", label: "Salt Lake City" },
      { slug: "ogden", label: "Ogden" },
      { slug: "boise", label: "Boise" },
      { slug: "nevada", label: "Nevada" },
    ],
  },
  {
    slug: "fresno",
    city: "Fresno",
    country: "USA",
    lat: 36.74, lng: -119.79,
    localContext:
      "Fresno is the commercial center of the San Joaquin Valley and of Fresno County, one of the country's leading farm counties. Meat and poultry, nut, produce, canning, wine and dairy plants run ammonia refrigeration, boilers, pressure vessels and stainless sanitary piping. PG&E's Helms Pumped Storage Project and other Sierra hydro plants, gas transmission lines along the valley, canals and pumping plants, oil fields around Coalinga, high-speed rail construction and Navy aviation at Lemoore add more. Work runs to ASME, IIAR, API 1104 and AWS codes, so VT, PT, UT and MT lead.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Processors, utilities, contractors and fabricators around Fresno certify technicians under written practices based on ASNT SNT-TC-1A: the employer sets training and experience hours, examines and certifies. Pipeline operators add operator qualification, utilities and rail owners add contractor rules, and military aviation maintainers qualify under their own service programs. California certifies radiographers separately through the Department of Public Health.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "bakersfield", label: "Bakersfield" },
      { slug: "sacramento", label: "Sacramento" },
      { slug: "san-jose", label: "san-jose" },
      { slug: "san-francisco", label: "san-francisco" },
      { slug: "los-angeles", label: "Los Angeles" },
    ],
  },
  {
    slug: "laredo",
    city: "Laredo",
    country: "USA",
    lat: 27.53, lng: -99.49,
    localContext:
      "Laredo is one of the busiest trade crossings on the US-Mexico border and the service town for Webb County, one of the top gas-producing counties in Texas. Producers such as EOG drill Eagle Ford and Austin Chalk gas there, and the gathering lines, compressor stations, tank batteries and pipelines that carry gas into Mexico at Laredo all need inspection. CPKC's international rail bridge, rail yards, truck and trailer shops, warehouses and steel fabricators add structural and lifting-equipment work. Pipelines follow API 1104 and federal rules, plant piping follows ASME B31.3, and structural steel follows AWS D1.1.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Laredo-area inspection companies, pipeline contractors and fabricators certify their own technicians under written practices based on ASNT SNT-TC-1A; the employer's Level III sets the hours, gives the examinations and signs the certification. Pipeline operators add operator qualification and contractor prequalification, and radiographers also need Texas radiographer certification. ASNT central certification is the portable alternative, and Atlantis prepares candidates for it.",
    salary: {
      currency: "USD",
      levelI: "USD 45,000–60,000/year",
      levelII: "USD 64,000–90,000/year",
      levelIII: "USD 108,000–152,000/year",
      usdReference: "USD 64,000–90,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "san-antonio", label: "San Antonio" },
      { slug: "corpus-christi", label: "Corpus Christi" },
      { slug: "brownsville", label: "Brownsville" },
      { slug: "victoria-texas", label: "Victoria" },
      { slug: "austin", label: "Austin" },
    ],
  },
  {
    slug: "roanoke",
    city: "Roanoke",
    country: "USA",
    lat: 37.27, lng: -79.94,
    localContext:
      "Roanoke grew up as a railroad town, and Norfolk Southern main lines still run through it, although the railroad closed its Roanoke locomotive shop in 2020. Steel Dynamics runs its Roanoke Bar Division steel mill in the valley, Metalsa makes structural components for commercial vehicles in Botetourt County, and Volvo's New River Valley truck plant is about an hour southwest at Dublin. The Mountain Valley Pipeline, in service since 2024, and Appalachian Power's Smith Mountain hydro project add energy work. Most local inspection runs to AWS D1.1, ASME and API piping codes, federal pipeline rules and customer specifications.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Roanoke Valley manufacturers, steel fabricators and inspection contractors usually certify technicians under their own written practice based on ASNT SNT-TC-1A, with the employer's Level III giving examinations and signing certifications. Rail, automotive and pipeline customers add supplier and contractor requirements that the employer folds into its program. ASNT central certification is the alternative for technicians who want a credential that moves with them.",
    salary: {
      currency: "USD",
      levelI: "USD 48,000–62,000/year (security clearance premium)",
      levelII: "USD 66,000–94,000/year",
      levelIII: "USD 112,000–160,000/year",
      usdReference: "USD 66,000–94,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "lynchburg", label: "Lynchburg" },
      { slug: "richmond", label: "Richmond" },
      { slug: "charleston-west-virginia", label: "Charleston" },
      { slug: "greensboro", label: "Greensboro" },
      { slug: "norfolk", label: "Norfolk" },
    ],
  },
  {
    slug: "new-haven",
    city: "New Haven",
    country: "USA",
    lat: 41.31, lng: -72.92,
    localContext:
      "New Haven sits on Long Island Sound with petroleum terminals on its harbor, including those of Gulf Oil and Global Partners, with the kind of aboveground storage tanks API 653 covers. Sikorsky builds helicopters in nearby Stratford, Pratt & Whitney assembles F135 and Geared Turbofan engines in Middletown, General Dynamics Electric Boat builds submarines in Groton, and Dominion Energy's Millstone station operates in Waterford. Machine shops, heat treaters and fabricators across New Haven County supply them. Bridge and rail work follows AWS D1.5 and D1.1, vessels and piping follow ASME codes, and aerospace parts follow customer specifications, so PT, MT, UT and VT are all in steady demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "New Haven County employers certify NDT technicians under their own written practices, normally based on ASNT SNT-TC-1A. Aerospace suppliers align those programs with their customers' flow-down requirements, submarine suppliers reconcile them with the Navy requirements the shipyard passes down, and nuclear outage work adds the utility's quality program and performance demonstration. A course supplies hours and knowledge; ASNT central certification is the portable alternative.",
    salary: {
      currency: "USD",
      levelI: "USD 52,000–68,000/year",
      levelII: "USD 70,000–98,000/year",
      levelIII: "USD 115,000–165,000/year",
      usdReference: "USD 70,000–98,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "east-hartford", label: "East Hartford" },
      { slug: "groton", label: "Groton" },
      { slug: "providence", label: "Providence" },
      { slug: "new-york", label: "New York" },
      { slug: "boston", label: "Boston" },
    ],
  },
  {
    slug: "worcester",
    city: "Worcester",
    country: "USA",
    lat: 42.26, lng: -71.8,
    localContext:
      "Worcester, in central Massachusetts, is still a precision-manufacturing city. Wyman-Gordon's Grafton plant forges titanium, steel and nickel alloys for aircraft, gas turbines and submarine components, Saint-Gobain makes Norton grinding wheels in the city, and Kinefac builds precision machinery used to make aerospace fasteners and medical parts. Contract machine shops, fabricators and heat treaters across Worcester County supply aerospace, defense and medical customers. Turnpike and interstate bridge steel follows AWS D1.5, gas piping follows 49 CFR Part 192, and forgings and machined parts follow customer specifications, so UT, PT and MT lead local demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Worcester County manufacturers and inspection companies certify technicians under written practices of their own, usually based on ASNT SNT-TC-1A. Forges and aerospace machine shops align those programs with customer flow-down requirements, and nuclear outage work in neighboring states adds utility quality rules and performance demonstration. Training never certifies anyone by itself; ASNT central certification gives a technician a credential that travels between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "boston", label: "Boston" },
      { slug: "providence", label: "Providence" },
      { slug: "east-hartford", label: "East Hartford" },
      { slug: "albany", label: "Albany" },
      { slug: "portsmouth-new-hampshire", label: "Portsmouth" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "gulfport-mississippi",
    city: "Gulfport",
    country: "USA",
    lat: 30.37, lng: -89.09,
    localContext:
      "Gulfport is the Harrison County hub of the Mississippi Gulf Coast. Gulf Ship, an Edison Chouest Offshore company, builds and fabricates commercial and government vessels in Gulfport and is modernizing its yard; the Navy's Seabee base sits inside the city; the state port handles cargo and heavy lifts. Ingalls Shipbuilding and the Chevron refinery in Pascagoula lie a short drive east. Hull, structural and piping welds follow AWS, ABS and Navy rules, so VT, MT, UT and RT are in steady demand.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Gulfport employers certify NDT technicians under their own written practice built on ASNT SNT-TC-1A: the employer sets hours, gives the exams and signs the certification. Shipyard and Navy contract work adds the customer's specifications on top, and refinery contractors follow owner rules. Technicians who move between coast employers often add ASNT central certification so the credential travels with them.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–86,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 62,000–86,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "pascagoula", label: "Pascagoula" },
      { slug: "mobile", label: "Mobile" },
      { slug: "new-orleans", label: "New Orleans" },
      { slug: "pensacola", label: "Pensacola" },
      { slug: "baton-rouge", label: "Baton Rouge" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "panama-city",
    city: "Panama City",
    country: "USA",
    lat: 30.16, lng: -85.66,
    localContext:
      "Bay County inspection work is built on welding. Eastern Shipbuilding Group builds and repairs vessels in Panama City and has contracts for structural units of Navy destroyers assembled at another yard. Port Panama City, marine contractors on St. Andrew Bay, utilities and coastal construction add more. The planned Birdon module shipyard at the Port of Pensacola could bring further structural and pipe welding to the Panhandle. Commercial work runs to AWS D1.1, ASME and the customer's specification, which makes visual, magnetic particle and ultrasonic weld skills the core of local training.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Panama City employers certify their technicians under written practices built on ASNT SNT-TC-1A, with shipyard customers often adding their own specifications. Navy work brings separate NAVSEA personnel requirements, which Atlantis does not offer. Candidates without a sponsor can pursue ASNT central certification, which Atlantis prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "pensacola", label: "Pensacola" },
      { slug: "fort-walton-beach", label: "Fort Walton Beach" },
      { slug: "tallahassee", label: "Tallahassee" },
      { slug: "mobile", label: "Mobile" },
      { slug: "montgomery", label: "Montgomery" },
    ],
  },
  {
    slug: "fort-walton-beach",
    city: "Fort Walton Beach",
    country: "USA",
    lat: 30.42, lng: -86.62,
    localContext:
      "Okaloosa County inspection work centers on aerospace and defense manufacturing that grew up around Eglin Air Force Base and Hurlburt Field. Lockheed Martin Missiles and Fire Control has a Fort Walton Beach site, and Williams International broke ground on a large gas turbine engine plant in the county. Machine shops, finishing houses, aircraft component maintenance, utilities and coastal construction also use penetrant, magnetic particle, visual and ultrasonic testing, with the shipyards in Panama City and the planned Pensacola module yard within commuting reach.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Fort Walton Beach manufacturers certify technicians under written practices built on ASNT SNT-TC-1A, aligned with whatever NDT personnel requirements their customers flow down. Military and NAVSEA qualifications are outside what Atlantis offers. Technicians without a sponsoring employer can pursue ASNT central certification, which Atlantis prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "pensacola", label: "Pensacola" },
      { slug: "panama-city", label: "Panama City" },
      { slug: "tallahassee", label: "Tallahassee" },
      { slug: "mobile", label: "Mobile" },
      { slug: "montgomery", label: "Montgomery" },
    ],
  },
  {
    slug: "tallahassee",
    city: "Tallahassee",
    country: "USA",
    lat: 30.44, lng: -84.28,
    localContext:
      "Tallahassee's NDT work is spread across utilities, construction and fabrication rather than heavy industry. City of Tallahassee Utilities runs its own generating plants, Hopkins west of the city and Purdom in St. Marks, which are inspected during outages. Bridge, road and public building contractors, steel fabricators and mechanical contractors use visual, magnetic particle and ultrasonic weld inspection, and research facilities such as the National High Magnetic Field Laboratory add context. Many local technicians also travel to Panhandle shipyards and plants.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Tallahassee employers certify technicians under written practices built on ASNT SNT-TC-1A; utility owners and project specifications add contractor qualification and code requirements on top. Candidates without a sponsoring employer can pursue ASNT central certification, which Atlantis prepares candidates for.",
    salary: {
      currency: "USD",
      levelI: "USD 43,000–56,000/year",
      levelII: "USD 58,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 58,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "panama-city", label: "Panama City" },
      { slug: "fort-walton-beach", label: "Fort Walton Beach" },
      { slug: "pensacola", label: "Pensacola" },
      { slug: "jacksonville", label: "Jacksonville" },
      { slug: "savannah", label: "Savannah" },
    ],
  },
  {
    slug: "fort-lauderdale",
    city: "Fort Lauderdale",
    country: "USA",
    lat: 26.12, lng: -80.14,
    localContext:
      "Fort Lauderdale's NDT work centers on Port Everglades, where fuel terminals store much of South Florida's petroleum and FPL runs the gas-fired Port Everglades Clean Energy Center. Broward also has a large yacht refit and marine repair trade along the New River and Dania Beach waterfront, aircraft component repair shops around Miramar and the county's airports, and steady structural steel construction. Tanks and piping follow API standards, structural welds AWS D1.1, and aircraft parts the manufacturer's maintenance data, so VT, MT, PT and UT thickness gauging dominate.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Broward employers certify technicians under their own written practice based on ASNT SNT-TC-1A: the employer sets hours, runs the examinations and signs the certification. Terminal operators and power plants add contractor qualification rules, and aircraft component shops work to the customer's and manufacturer's requirements. ASNT central certification is an option for technicians who move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–82,000/year",
      levelIII: "USD 98,000–140,000/year",
      usdReference: "USD 60,000–82,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "miami", label: "Miami" },
      { slug: "west-palm-beach", label: "West Palm Beach" },
      { slug: "orlando", label: "Orlando" },
      { slug: "tampa", label: "Tampa" },
      { slug: "florida", label: "florida" },
    ],
  },
  {
    slug: "fort-myers",
    city: "Fort Myers",
    country: "USA",
    lat: 26.64, lng: -81.87,
    localContext:
      "Fort Myers and Lee County inspection work comes from power generation, including FPL's natural-gas combined-cycle Fort Myers Power Plant, from city and county water and wastewater plants, and from the bridges, causeways and steel-framed buildings of a fast-growing region. Marine services along the Caloosahatchee and aviation maintenance at Southwest Florida International Airport and Page Field add more. Structural welds follow AWS codes, plant piping ASME and owner specifications, and aircraft parts the manufacturer's data, so VT, MT, PT and UT thickness gauging see the most use.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Lee County employers certify technicians under a written practice based on ASNT SNT-TC-1A, with the employer setting hours, examining candidates and signing certifications. Many construction and utility contractors here have no in-house Level III and use an outside agency Level III for procedures and examinations. ASNT central certification is an alternative for technicians who change employers often.",
    salary: {
      currency: "USD",
      levelI: "USD 42,000–56,000/year",
      levelII: "USD 58,000–80,000/year",
      levelIII: "USD 96,000–138,000/year",
      usdReference: "USD 58,000–80,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "tampa", label: "Tampa" },
      { slug: "miami", label: "Miami" },
      { slug: "orlando", label: "Orlando" },
      { slug: "west-palm-beach", label: "West Palm Beach" },
      { slug: "florida", label: "florida" },
    ],
  },
  {
    slug: "lakeland",
    city: "Lakeland",
    country: "USA",
    lat: 28.04, lng: -81.95,
    localContext:
      "Lakeland sits in Polk County's phosphate district on the I-4 corridor. Mosaic's phosphate mining and fertilizer processing, with acid service, slurry piping and large tanks, drives much of the local inspection work. Lakeland Electric's C.D. McIntosh Power Plant and Tampa Electric's Polk Power Station add outage work, Lakeland Linder International Airport hosts the NOAA Aircraft Operations Center and maintenance providers, and food processing and cold-storage distribution bring pressure vessels and refrigeration systems. UT thickness gauging, VT, MT and PT are the core methods.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Polk County employers certify technicians under their own written practice based on ASNT SNT-TC-1A: the employer defines hours, examines and certifies. Plant owners add contractor qualification and safety requirements, and aircraft maintenance providers work to the manufacturer's and operator's requirements. Many operators rely on an outside agency Level III, and ASNT central certification suits technicians who move between employers.",
    salary: {
      currency: "USD",
      levelI: "USD 42,000–56,000/year",
      levelII: "USD 58,000–80,000/year",
      levelIII: "USD 96,000–138,000/year",
      usdReference: "USD 58,000–80,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "tampa", label: "Tampa" },
      { slug: "orlando", label: "Orlando" },
      { slug: "daytona-beach", label: "Daytona Beach" },
      { slug: "melbourne-florida", label: "Melbourne" },
      { slug: "florida", label: "florida" },
    ],
  },
  // === North American training expansion 2026-11-11 (scripts/add-na-training-cities-2026-11.mjs) ===
  {
    slug: "cheyenne",
    city: "Cheyenne",
    country: "USA",
    lat: 41.14, lng: -104.82,
    localContext:
      "Cheyenne's inspection work comes from a mix few Wyoming towns share. HF Sinclair runs a petroleum refinery in the city, Dyno Nobel has made ammonia and ammonium nitrate here for decades, and Microsoft and Meta operate data center campuses while much larger campuses are planned on the city's edges. Natural gas pipelines meet at the Cheyenne Hub, Union Pacific runs rail operations through the city, and Black Hills Energy runs a gas-fired generating station. Piping, vessels and tanks follow ASME and API codes; structural and tower steel follows AWS D1.1.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Cheyenne employers certify technicians under their own written practice based on ASNT SNT-TC-1A: the employer sets training and experience hours, gives the examinations and signs the certification. Refinery, chemical and pipeline operators add contractor qualification rules, and construction owners pass down code and customer requirements. ASNT central certification suits technicians who move between Front Range employers.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 105,000–148,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "casper", label: "Casper" },
      { slug: "denver", label: "Denver" },
      { slug: "colorado-springs", label: "Colorado Springs" },
      { slug: "pueblo", label: "Pueblo" },
      { slug: "wyoming", label: "wyoming" },
    ],
  },
  {
    slug: "gillette",
    city: "Gillette",
    country: "USA",
    lat: 44.29, lng: -105.5,
    localContext:
      "Gillette sits in the middle of the Powder River Basin, where large surface coal mines such as North Antelope Rochelle, Black Thunder, Eagle Butte and Belle Ayr run fleets of haul trucks, shovels, draglines, crushers and conveyors. Mine-mouth coal-fired generating stations, oil and gas production and the shops that rebuild heavy equipment add more inspection work. Most of it is visual, magnetic particle and ultrasonic testing on welded frames, booms, shafts, pressure parts and boiler tubes, done under owner specifications and AWS, ASME and API codes.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Mine operators, power producers and repair shops around Gillette normally certify NDT technicians under their own written practice based on ASNT SNT-TC-1A: the employer sets the training and experience hours, gives the examinations and signs the certification. Contractors may also have to meet the qualification rules a mine or utility writes into its contracts. ASNT central certification is the portable option for technicians who change employers.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 62,000–88,000/year",
      levelIII: "USD 105,000–148,000/year",
      usdReference: "USD 62,000–88,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "casper", label: "Casper" },
      { slug: "billings", label: "Billings" },
      { slug: "cheyenne", label: "Cheyenne" },
      { slug: "williston", label: "Williston" },
      { slug: "idaho-falls", label: "Idaho Falls" },
    ],
  },
  {
    slug: "manchester-new-hampshire",
    city: "Manchester",
    country: "USA",
    lat: 42.99, lng: -71.46,
    localContext:
      "Manchester anchors the manufacturing corridor along the Merrimack River in southern New Hampshire. Precision machine shops, investment and sand foundries, sheet-metal and welding fabricators, and suppliers to aerospace, defense, medical and industrial customers make up much of the base, with companies such as Hitchiner Manufacturing in nearby Milford producing investment castings for aerospace. Their inspection work is mostly fluorescent penetrant, magnetic particle, visual and ultrasonic testing on castings, forgings, machined parts and welds, done to customer specifications and ASTM, AWS and ASME documents.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Manufacturers around Manchester certify their own NDT personnel under a written practice built on ASNT SNT-TC-1A, and aerospace or defense customers often add their own requirements through purchase-order flow-down. The employer's Level III decides what outside training counts. Technicians who want a credential that travels between employers can also pursue ASNT central certification.",
    salary: {
      currency: "USD",
      levelI: "USD 50,000–64,000/year",
      levelII: "USD 66,000–92,000/year",
      levelIII: "USD 108,000–155,000/year",
      usdReference: "USD 66,000–92,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "portsmouth-new-hampshire", label: "Portsmouth" },
      { slug: "boston", label: "Boston" },
      { slug: "worcester", label: "Worcester" },
      { slug: "providence", label: "Providence" },
      { slug: "albany", label: "Albany" },
    ],
  },
  {
    slug: "topeka",
    city: "Topeka",
    country: "USA",
    lat: 39.05, lng: -95.68,
    localContext:
      "Topeka's inspection work comes from rail, manufacturing and energy. BNSF has long run a locomotive maintenance shop in the city, Goodyear operates a large tire plant there, and food and consumer-goods factories, metal fabricators and equipment builders add steady maintenance and quality work. Generating stations, pipelines and grain and fertilizer facilities across northeast Kansas bring pressure equipment, tanks and welded structures. Visual, magnetic particle, penetrant and ultrasonic testing do most of the job, under AWS, ASME, API and railroad or owner specifications.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Most Topeka employers certify NDT technicians under their own written practice based on ASNT SNT-TC-1A, setting hours, giving examinations and signing certifications. Railroads and utilities also apply internal qualification rules and contractor requirements. A technician who wants a certification recognized beyond one employer can pursue ASNT central certification.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 100,000–142,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "kansas-city", label: "Kansas City" },
      { slug: "wichita", label: "Wichita" },
      { slug: "lincoln-nebraska", label: "Lincoln" },
      { slug: "omaha", label: "Omaha" },
      { slug: "springfield-missouri", label: "Springfield" },
    ],
  },
  {
    slug: "fargo",
    city: "Fargo",
    country: "USA",
    lat: 46.88, lng: -96.79,
    localContext:
      "Fargo-Moorhead is the manufacturing center of the Red River Valley. CNH Industrial builds Case IH Steiger four-wheel-drive tractors in Fargo, and the region has other agricultural equipment makers, metal fabricators, sugar beet and food processors, grain and ethanol plants, and contractors serving pipelines and power across North Dakota and Minnesota. Inspection there is mostly visual, magnetic particle, ultrasonic and penetrant testing on welded frames, castings, axles, pressure equipment and tanks, done to AWS, ASME and API codes and customer specifications.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Fargo manufacturers and contractors usually certify NDT personnel under a written practice based on ASNT SNT-TC-1A: the employer sets training and experience requirements, examines technicians and issues the certification. Customers in energy or heavy equipment may add their own qualification conditions. ASNT central certification gives technicians a credential that does not depend on one employer.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 102,000–144,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "williston", label: "Williston" },
      { slug: "duluth", label: "Duluth" },
      { slug: "sioux-falls", label: "Sioux Falls" },
      { slug: "billings", label: "Billings" },
    ],
  },
  {
    slug: "sioux-falls",
    city: "Sioux Falls",
    country: "USA",
    lat: 43.54, lng: -96.73,
    localContext:
      "Sioux Falls combines food processing with a growing manufacturing base. Smithfield Foods runs a large pork plant in the city, and meat, dairy and other food producers operate boilers, refrigeration systems, pressure vessels and stainless process piping. Raven Industries, now part of CNH, is based here, alongside agricultural and trailer equipment builders, steel fabricators, precast and construction firms, and contractors serving utilities and pipelines across the Dakotas, Minnesota and Iowa. Visual, penetrant, magnetic particle and ultrasonic testing cover most of their inspection needs.",
    primaryCert: "ASNT",
    secondaryCert: "ISO 9712",
    otherCerts: [],
    certPathwayNote:
      "Employers around Sioux Falls certify NDT technicians under their own written practice, usually based on ASNT SNT-TC-1A, which sets training and experience hours, examinations and vision checks. Utilities, pipeline operators and some manufacturing customers add contractor qualification rules. ASNT central certification is available to technicians who want a credential that moves with them.",
    salary: {
      currency: "USD",
      levelI: "USD 44,000–58,000/year",
      levelII: "USD 60,000–84,000/year",
      levelIII: "USD 102,000–144,000/year",
      usdReference: "USD 60,000–84,000",
    },
    examCenters: [
      { name: "Atlantis NDT — on-site corporate delivery", bodies: ["ASNT"] },
    ],
    siblings: [
      { slug: "minneapolis", label: "Minneapolis" },
      { slug: "omaha", label: "Omaha" },
      { slug: "lincoln-nebraska", label: "Lincoln" },
      { slug: "des-moines", label: "Des Moines" },
      { slug: "fargo", label: "Fargo" },
    ],
  },
];

// ─── Lookup helpers ───────────────────────────────────────────────────────
export function getTrainingCityProfile(slug: string): TrainingCityProfile | undefined {
  return TRAINING_CITY_PROFILES.find((p) => p.slug === slug);
}

export const TRAINING_EXPANSION_SLUGS: string[] = TRAINING_CITY_PROFILES.map(
  (p) => p.slug,
);
