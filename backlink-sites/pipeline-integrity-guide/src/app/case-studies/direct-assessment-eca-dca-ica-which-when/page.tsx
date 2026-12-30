// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pipeline-integrity-guide",
  "path": "/case-studies/direct-assessment-eca-dca-ica-which-when",
  "title": "Direct Assessment: When to Use ECDA, ICDA or SCCDA",
  "description": "Choose external corrosion, internal corrosion or stress corrosion cracking direct assessment, see where each breaks down, and learn how to pick the digs.",
  "h1": "Direct assessment for pipelines: ECDA, ICDA and SCCDA, and when each applies",
  "summary": "Direct assessment is three separate methods, one for each time-dependent threat. External corrosion direct assessment (ECDA) uses surveys above the pipe. Internal corrosion direct assessment (ICDA) predicts where water collects. Stress corrosion cracking direct assessment (SCCDA) selects digs from operating and coating history. None covers another threat, so a segment with two threats needs two assessments or a different tool.",
  "offer": "consulting",
  "handoff": "Specialist help makes sense when survey regions, low-point modelling or dig selection must stand up to a regulator, or when the crew exposing the pipe has no one qualified to look for cracks.",
  "sections": [
    {
      "heading": "Which method for which threat",
      "html": "\u003cp>Pipeline teams often shorten the names in ways that cause trouble. ECA, for example, normally means engineering critical assessment, which is a calculation on a known flaw and not a survey method. This page uses the full abbreviations ECDA, ICDA and SCCDA. It is written for the corrosion or integrity engineer planning an assessment of a line that cannot easily be pigged.\u003c/p>\u003ctable>\u003ccaption>The three methods side by side\u003c/caption>\u003cthead>\u003ctr>\u003cth>\u003c/th>\u003cth>ECDA\u003c/th>\u003cth>ICDA\u003c/th>\u003cth>SCCDA\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Threat addressed\u003c/td>\u003ctd>External corrosion at coating faults\u003c/td>\u003ctd>Internal corrosion where liquid settles\u003c/td>\u003ctd>Outside cracks, usually axial, under failed coating\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Main evidence\u003c/td>\u003ctd>Electrical surveys from the surface\u003c/td>\u003ctd>Flow and elevation modelling\u003c/td>\u003ctd>Stress, temperature, coating, soil and history\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What is excavated\u003c/td>\u003ctd>Indications ranked by severity\u003c/td>\u003ctd>Predicted wet locations\u003c/td>\u003ctd>Locations with matching conditions\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What is done at the dig\u003c/td>\u003ctd>Measure corrosion and coating\u003c/td>\u003ctd>Measure wall from outside\u003c/td>\u003ctd>Remove coating, clean and test for cracks\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Main weakness\u003c/td>\u003ctd>Shielded pipe gives no signal\u003c/td>\u003ctd>Wrong or missing flow history\u003c/td>\u003ctd>Cracks are clustered and easy to miss\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The US pipeline regulator describes direct assessment as a structured process and restricts it to the threats it was designed for. A line with seam defects or a manufacturing flaw problem needs a pressure test or a suitable \u003ca href=\"/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat\">in-line inspection tool\u003c/a>.\u003c/p>"
    },
    {
      "heading": "The four steps all three share",
      "html": "\u003cp>Although the evidence differs, each method moves through the same stages. The order protects the result, because each step can send you back to the one before.\u003c/p>\u003col>\u003cli>\u003cstrong>Pre-assessment.\u003c/strong> Gather records, decide whether the method can work here, and divide the line into regions with similar conditions.\u003c/li>\u003cli>\u003cstrong>Indirect inspection.\u003c/strong> Survey or model the pipe to rank likely locations.\u003c/li>\u003cli>\u003cstrong>Direct examination.\u003c/strong> Excavate, measure, and find out what caused any damage.\u003c/li>\u003cli>\u003cstrong>Post-assessment.\u003c/strong> Estimate how long remaining flaws can be left, set the next assessment and judge whether the process worked.\u003c/li>\u003c/ol>\u003cp>Stage one is a real gate. If diameter, coating type, cathodic protection history or past pressures are unknown and cannot be estimated with support, the honest result is that direct assessment is not feasible. Recording that early saves a season of survey work.\u003c/p>"
    },
    {
      "heading": "ECDA: pairing surveys so that one covers the other’s blind spot",
      "html": "\u003cp>ECDA relies on at least two surveys that work on different principles. One usually looks at the protection level along the pipe and another looks for individual coating faults.\u003c/p>\u003ctable>\u003ccaption>Common ECDA surveys\u003c/caption>\u003cthead>\u003ctr>\u003cth>Survey\u003c/th>\u003cth>What it measures\u003c/th>\u003cth>Poor choice when\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Close-interval potential survey\u003c/td>\u003ctd>Pipe-to-soil potential every metre or so\u003c/td>\u003ctd>Stray current is strong or surface contact is poor\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Direct current voltage gradient\u003c/td>\u003ctd>Voltage in the soil around a coating fault\u003c/td>\u003ctd>Cathodic protection current cannot be switched cleanly\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Alternating current voltage gradient\u003c/td>\u003ctd>Same idea, using an applied AC signal\u003c/td>\u003ctd>Other buried metal distorts the signal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>AC current attenuation\u003c/td>\u003ctd>How fast a signal leaks away along the pipe\u003c/td>\u003ctd>Small single faults must be separated\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Soil resistivity\u003c/td>\u003ctd>How aggressive and conductive the ground is\u003c/td>\u003ctd>Used alone; it shows conditions, not damage\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Survey the same stationing on both passes and do them close together in time. A wet week between the two can change every reading. Combine the results by location, and rank a spot higher when a coating fault and weak protection fall together.\u003c/p>\u003cp>Regions matter as much as instruments. Cased crossings, rocky backfill, paved streets and river crossings each change what a survey can see. Do not carry the tool choice from an open field into a cased crossing without asking whether it still works there.\u003c/p>\u003cp>Agree the severity rules before the first reading is taken. Write down what counts as severe, moderate and minor for each instrument, and what happens when two instruments disagree. Rules written after the results arrive tend to fit the number of digs the budget allows. A short trial over a location with a known fault is also worthwhile, because it shows whether the crew, the current source and the ground conditions can produce a readable signal at all. Keep the trial results with the survey file.\u003c/p>"
    },
    {
      "heading": "Example: turning two surveys into a dig list",
      "html": "\u003cp>This is an invented example that shows the logic. The severity classes would come from the written ECDA plan, set before the survey started.\u003c/p>\u003ctable>\u003ccaption>Example: combined ranking of five indications\u003c/caption>\u003cthead>\u003ctr>\u003cth>Station\u003c/th>\u003cth>Potential survey\u003c/th>\u003cth>Gradient survey\u003c/th>\u003cth>Other facts\u003c/th>\u003cth>Priority\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>2+140\u003c/td>\u003ctd>Below criterion, on and off\u003c/td>\u003ctd>Severe fault\u003c/td>\u003ctd>Corrosion found nearby in the past\u003c/td>\u003ctd>Dig first\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3+905\u003c/td>\u003ctd>Dips but meets criterion\u003c/td>\u003ctd>Severe fault\u003c/td>\u003ctd>High-resistivity sand\u003c/td>\u003ctd>Scheduled dig\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5+260\u003c/td>\u003ctd>Below criterion\u003c/td>\u003ctd>No fault found\u003c/td>\u003ctd>Shrink sleeves at joints\u003c/td>\u003ctd>Resolve the conflict, then rank\u003c/td>\u003c/tr>\u003ctr>\u003ctd>7+015\u003c/td>\u003ctd>Meets criterion\u003c/td>\u003ctd>Minor fault\u003c/td>\u003ctd>Clay, well drained\u003c/td>\u003ctd>Monitor\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8+480\u003c/td>\u003ctd>Meets criterion\u003c/td>\u003ctd>No indication\u003c/td>\u003ctd>Same region as 2+140\u003c/td>\u003ctd>Candidate for a check dig\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Station 5+260 deserves attention. Two surveys disagree, and shrink sleeves are known to come loose and block current. Averaging the two results into a medium rank would bury the most interesting location on the list.\u003c/p>\u003cp>Station 8+480 looks clean, which is the point. A dig at a location with no indication tests whether the process misses corrosion. Without at least one such check, the assessment can only confirm its own predictions.\u003c/p>"
    },
    {
      "heading": "ICDA: find where the water stopped",
      "html": "\u003cp>In a line that carries mostly dry gas, small upsets can bring in water. Gas drags it along until the pipe rises too steeply for the flow to push the film uphill. The water then sits at the foot of that slope, and corrosion can start there. ICDA for dry gas uses that behaviour. If the first places able to hold water are sound, places further downstream are less likely to have been wet.\u003c/p>\u003ctable>\u003ccaption>Example: comparing pipe slope with a modelled critical angle of 2.0°\u003c/caption>\u003cthead>\u003ctr>\u003cth>Section\u003c/th>\u003cth>Rise\u003c/th>\u003cth>Length\u003c/th>\u003cth>Slope\u003c/th>\u003cth>Can hold water?\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A\u003c/td>\u003ctd>0.9 m\u003c/td>\u003ctd>60 m\u003c/td>\u003ctd>0.9°\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B\u003c/td>\u003ctd>0.4 m\u003c/td>\u003ctd>30 m\u003c/td>\u003ctd>0.8°\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C\u003c/td>\u003ctd>1.8 m\u003c/td>\u003ctd>40 m\u003c/td>\u003ctd>2.6°\u003c/td>\u003ctd>Yes, first candidate\u003c/td>\u003c/tr>\u003ctr>\u003ctd>D\u003c/td>\u003ctd>2.1 m\u003c/td>\u003ctd>70 m\u003c/td>\u003ctd>1.7°\u003c/td>\u003ctd>No, but close\u003c/td>\u003c/tr>\u003ctr>\u003ctd>E\u003c/td>\u003ctd>3.2 m\u003c/td>\u003ctd>50 m\u003c/td>\u003ctd>3.7°\u003c/td>\u003ctd>Yes, second candidate\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Slope is the angle whose sine is rise divided by length. For section C, 1.8 ÷ 40 = 0.045, which gives 2.6 degrees. The critical angle here is assumed for illustration. In real work it comes from pressure, temperature, gas speed and pipe bore, and it must be calculated for the worst credible period, not for today’s flow.\u003c/p>\u003cp>Section D shows the danger of a single number. If gas speed was lower for two years after a customer left, the critical angle for those years was also lower, and D may have held water then. Low flow is the condition to search for in the records.\u003c/p>\u003cp>Wet gas and liquid lines need their own ICDA procedures. The regulation for gas transmission deals with ICDA in 49 CFR 192.927 and links it to a named industry standard. Drips, dead legs and inlets are examined on their own merits, because the slope model does not describe them.\u003c/p>"
    },
    {
      "heading": "SCCDA: choose digs by conditions, then look properly",
      "html": "\u003cp>Stress corrosion cracking (SCC) appears in colonies on the outside of the pipe, usually where coating has come loose and the steel has been wet for years. No survey from the surface detects it. SCCDA therefore selects locations where the known ingredients come together.\u003c/p>\u003cul>\u003cli>Operating stress that is high in relation to the pipe grade, and pressure that cycles.\u003c/li>\u003cli>Warm pipe downstream of a compressor station, for the high-pH form of cracking.\u003c/li>\u003cli>A coating that can come away in sheets while blocking protection current, such as field-applied tape.\u003c/li>\u003cli>Pipe age, manufacturer and surface preparation similar to joints that have cracked before.\u003c/li>\u003cli>Local soils and drainage that match earlier finds, and dents or bends that add stress.\u003c/li>\u003c/ul>\u003cp>ASME B31.8S gives screening factors for gas lines, and 49 CFR 192.929 sets the US requirements for covered segments. That rule calls for a plan that follows NACE SP0204, at least two above-ground surveys and at least three excavations where cracking is most likely. The surveys look for coating and protection faults, not for the cracks themselves. Take the numerical screening values from the edition your programme uses.\u003c/p>\u003cp>The dig itself decides the outcome. Record coating condition and any liquid under it before anything is disturbed. Remove coating without gouging the steel, clean to a finish suited to magnetic particle testing, and examine the full circumference where practical. A crew that wipes the pipe, sees no corrosion and backfills has not carried out an SCC examination. More on handling the finds is in the page about \u003ca href=\"/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat\">crack management\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Where direct assessment breaks down",
      "html": "\u003cp>Each method is an argument built on assumptions. These conditions remove an assumption and with it the conclusion:\u003c/p>\u003ctable>\u003ccaption>Failure points and alternatives\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Why it matters\u003c/th>\u003cth>Alternative to consider\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Coating that shields protection current\u003c/td>\u003ctd>Surveys may show nothing over active corrosion\u003c/td>\u003ctd>In-line inspection or planned exposures\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metallic casing in contact with the pipe\u003c/td>\u003ctd>The casing distorts electrical readings\u003c/td>\u003ctd>Guided wave testing or an in-line tool\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bare pipe\u003c/td>\u003ctd>There is no coating fault to find\u003c/td>\u003ctd>Methods written for bare pipe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Regular liquid in the line\u003c/td>\u003ctd>The dry gas model no longer applies\u003c/td>\u003ctd>Wet gas or liquid ICDA, or in-line inspection\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Internal lining or frequent cleaning pigs\u003c/td>\u003ctd>Water distribution is changed\u003c/td>\u003ctd>Case-by-case justification\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cracks in the long seam\u003c/td>\u003ctd>The method was not designed for them\u003c/td>\u003ctd>Pressure test or crack detection tool\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Shielding deserves its own plan. The companion page on \u003ca href=\"/case-studies/pipeline-coating-disbondment-detection-tools\">finding disbonded coating\u003c/a> explains which surveys go blind and why.\u003c/p>"
    },
    {
      "heading": "Closing the assessment",
      "html": "\u003cp>Post-assessment is where a set of digs becomes a statement about pipe that nobody saw. Compare the severity predicted by the indirect step with the damage measured in the trench. If minor indications hid worse corrosion than severe ones, the ranking rule is wrong. The rest of the list must then be ranked again before the interval is set.\u003c/p>\u003cul>\u003cli>State the largest flaw that could remain, and how that size was chosen.\u003c/li>\u003cli>State the growth rate used, its source, and why it suits this soil or product.\u003c/li>\u003cli>Give the resulting interval and compare it with the maximum the regulation allows.\u003c/li>\u003cli>List the causes found and the work ordered to remove them, such as a recoat or a current adjustment.\u003c/li>\u003cli>Record any region where the method proved unfeasible and what will assess it instead.\u003c/li>\u003c/ul>\u003cp>The remaining-life estimate depends wholly on the flaw size and growth rate that somebody enters. Keep both beside the result so that a later reader can challenge them. If the soil, the product or the operating pressure changes before the interval ends, repeat the estimate instead of waiting for the planned date. A new leak in the same region is also a reason to reopen it at once.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is direct assessment equal to in-line inspection?",
      "a": "They answer different questions. A suitable in-line tool measures the whole length it passes through. Direct assessment infers the condition of the whole from surveys, models and a few excavations. It is mainly useful where pigging or pressure testing is impractical."
    },
    {
      "q": "What is confirmatory direct assessment?",
      "a": "A lighter form of ECDA and ICDA that US gas rules allow for certain interim reassessments. It is described in 49 CFR 192.931. It does not replace a full assessment at the longer interval."
    },
    {
      "q": "Can one excavation serve two methods?",
      "a": "Yes, if both plans call for that location or the extra examination is written into the dig sheet. Checking for cracks whenever coating is removed is good practice, but opportunistic checks do not amount to a complete SCCDA."
    },
    {
      "q": "How many digs are required?",
      "a": "The number depends on the method, the region, the severity of indications and whether it is a first assessment. Take it from the regulation and the referenced standard for your line. Treat it as a minimum."
    },
    {
      "q": "Does ECDA find third-party damage?",
      "a": "It may reveal coating faults caused by a strike, so it can support that work. A dent under intact coating gives no electrical signal. Mechanical damage needs a geometry tool, line patrol data and excavation records."
    },
    {
      "q": "Can the surveys be done in winter?",
      "a": "Frozen or very dry ground raises contact resistance and may stop a potential or gradient survey from working. Set limits for soil condition in the plan and record moisture on the day."
    }
  ],
  "related": [
    "/case-studies/pipeline-coating-disbondment-detection-tools",
    "/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat"
  ],
  "references": [
    {
      "label": "PHMSA fact sheet: Direct assessment, gas pipelines",
      "url": "https://primis.phmsa.dot.gov/stakeholder-comms/factsheets/fsdirectassessmentgas"
    },
    {
      "label": "49 CFR 192.925, External corrosion direct assessment (eCFR)",
      "url": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-D/part-192/subpart-O/section-192.925"
    },
    {
      "label": "49 CFR 192.927, Internal corrosion direct assessment (Cornell Legal Information Institute)",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.927"
    },
    {
      "label": "49 CFR 192.931, Confirmatory direct assessment (Cornell Legal Information Institute)",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.931"
    },
    {
      "label": "PHMSA research report: ECDA unique threats, project DTPH56-06-T-0012",
      "url": "https://primis.phmsa.dot.gov/rd/FileGet/6456/ECDA_Unique_Threats_Final__report_DTPH56_06_T_0012.pdf"
    },
    {
      "label": "49 CFR 192.929, Stress corrosion cracking direct assessment (FindLaw)",
      "url": "https://codes.findlaw.com/cfr/title-49-transportation/cfr-sect-49-192-929/"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pipeline-integrity-guide.vercel.app/case-studies/direct-assessment-eca-dca-ica-which-when" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pipeline-integrity-guide.vercel.app/case-studies/direct-assessment-eca-dca-ica-which-when", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
