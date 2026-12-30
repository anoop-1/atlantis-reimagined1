// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "asset-integrity-hub",
  "path": "/blog/inspection-data-quality-when-it-quietly-fails-rbi",
  "title": "Inspection Data Quality: Errors That Mislead an RBI Model",
  "description": "Six data errors that make risk-based inspection results look safe, with worked corrosion-rate examples, screening tests and a rule for grading confidence.",
  "h1": "Inspection data quality: how bad readings quietly mislead an RBI model",
  "summary": "An RBI model rarely crashes on bad inspection data. It returns a neat, low risk instead. The usual causes are a wrong starting thickness, readings at the wrong spot, averages that hide local loss, short gaps between readings, unproven inspection effectiveness and missing material facts. Test for those six before you trust an interval, and record how sure you are of each input.",
  "offer": "reporting",
  "handoff": "If the errors come from paper sheets and retyped numbers, look for a reporting tool that keeps location, date, instrument, technician and raw reading together, and flags a reading that disagrees with the previous one before the crew leaves.",
  "related": [
    "/blog/what-owners-should-demand-from-inspection-contractor-data",
    "/blog/why-rbi-programmes-drift-and-how-to-tell-early",
    "/blog/measuring-asset-integrity-kpis-that-actually-matter"
  ],
  "references": [
    {
      "label": "Inspectioneering: changes to API RP 581, risk-based inspection methodology",
      "url": "https://inspectioneering.com/journal/2016-12-29/5947/examining-the-latest-changes-to-api-rp-581-risk-based-inspection"
    },
    {
      "label": "40 CFR 68.73: mechanical integrity under the EPA risk management program",
      "url": "https://www.law.cornell.edu/cfr/text/40/68.73"
    },
    {
      "label": "API: Mechanical Integrity Booklet, 2025 (PDF)",
      "url": "https://www.api.org/-/media/MISG/Mechanical-Integrity-Booklet_2025.pdf"
    },
    {
      "label": "HSE research report 016: statistics for sample inspection of corrosion",
      "url": "https://hse.gov.uk/Research/rrhtm/rr016.htm"
    }
  ],
  "sections": [
    {
      "heading": "Why the failure is quiet",
      "html": "\u003cp>This article is for the RBI analyst who receives a spreadsheet of readings and must turn it into inspection intervals. Software for risk-based inspection checks that a cell holds a number. It has no way to know that the number belongs to a different elbow.\u003c/p>\u003cp>Errors also have a direction. Missing damage reports, readings on easy straight pipe and thick starting assumptions all push the risk down. A falsely high risk gets challenged, because it costs somebody work. A falsely low one is welcomed. After two or three cycles, the comfortable answer has become the accepted history of the line.\u003c/p>\u003cp>So do not ask whether the data is perfect. Ask which single error, if present, would move this item out of its risk category. Then check that one.\u003c/p>"
    },
    {
      "heading": "Error 1: a starting thickness nobody measured",
      "html": "\u003cp>Many circuits have no baseline survey. The analyst enters nominal thickness from the pipe schedule. Real pipe can be thicker or thinner than nominal, so the first calculated loss is partly fiction.\u003c/p>\u003ctable>\u003ccaption>Example: one pipe, two starting points (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>\u003c/th>\u003cth>Nominal used\u003c/th>\u003cth>Actual original\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Starting thickness\u003c/td>\u003ctd>7.1 mm\u003c/td>\u003ctd>7.9 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reading after 10 years\u003c/td>\u003ctd>6.9 mm\u003c/td>\u003ctd>6.9 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Calculated rate\u003c/td>\u003ctd>0.02 mm per year\u003c/td>\u003ctd>0.10 mm per year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Required thickness\u003c/td>\u003ctd>3.5 mm\u003c/td>\u003ctd>3.5 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Calculated life\u003c/td>\u003ctd>3.4 &divide; 0.02 = 170 years\u003c/td>\u003ctd>3.4 &divide; 0.10 = 34 years\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A fivefold error in rate came from a starting figure that looked official. When a reading is above nominal, that is proof that nominal was not the starting point. When you have no baseline, say so in the record, use a rate from similar service or expert judgement, and take the next reading sooner. The first measured value then becomes the baseline for a real rate.\u003c/p>"
    },
    {
      "heading": "Error 2: the average that hides the thin spot",
      "html": "\u003cp>Suppose an elbow has eight readings. Seven are healthy and one, on the outer bend, is not. Feeding the average to the model is easy, and it is wrong for localized damage.\u003c/p>\u003ctable>\u003ccaption>Example: average against minimum on one elbow (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>\u003c/th>\u003cth>Average of eight\u003c/th>\u003cth>Lowest reading\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Original\u003c/td>\u003ctd>8.2 mm\u003c/td>\u003ctd>8.2 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Now, after 10 years\u003c/td>\u003ctd>7.7 mm\u003c/td>\u003ctd>6.1 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Rate\u003c/td>\u003ctd>0.05 mm per year\u003c/td>\u003ctd>0.21 mm per year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Life to a required 4.0 mm\u003c/td>\u003ctd>3.7 &divide; 0.05 = 74 years\u003c/td>\u003ctd>2.1 &divide; 0.21 = 10 years\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The first question is what kind of damage the mechanism produces. Even thinning can be described with averages and a spread. Erosion-corrosion, under-deposit attack and pitting cannot. For those, eight points may miss the worst place altogether, and a scan with a stated grid is the better input.\u003c/p>\u003cp>Statistics can estimate how bad an unmeasured area might be, but only when the readings are a fair sample of one population. HSE has published guidance on using statistics for sample inspection of corrosion. Mixing elbows with straight pipe, or two circuits with different chemistry, breaks the assumption before any formula is applied.\u003c/p>"
    },
    {
      "heading": "Error 3: a rate made from noise",
      "html": "\u003cp>Every reading carries uncertainty from the instrument, surface, temperature, coupling and exact probe position. The shorter the gap between two readings, the more that uncertainty dominates.\u003c/p>\u003cp>\u003cstrong>Example.\u003c/strong> The true rate is 0.10 mm per year, and each reading may be out by 0.2 mm either way. These figures are illustrative.\u003c/p>\u003cul>\u003cli>Readings two years apart: true loss is 0.2 mm, but the measured loss could be anywhere from &minus;0.2 to 0.6 mm. The rate comes out between &minus;0.10 and 0.30 mm per year.\u003c/li>\u003cli>Readings ten years apart: true loss is 1.0 mm, and the measured loss lies between 0.6 and 1.4 mm. The rate comes out between 0.06 and 0.14 mm per year.\u003c/li>\u003c/ul>\u003cp>So a two-year rate from single readings can be three times too high or can show the pipe getting thicker. Neither is useful. Do not simply throw the short-term rate away, though. A true change in service first appears there. If the short-term rate is much higher than the long-term one, repeat the reading, then ask operations what changed.\u003c/p>"
    },
    {
      "heading": "Error 4: negative growth, deleted without a question",
      "html": "\u003cp>Metal does not grow. When a pipe reads thicker than last time, one of the two readings is wrong, or they were taken at different places. Many databases set the rate to zero and carry on. That choice turns a data fault into good news.\u003c/p>\u003ctable>\u003ccaption>What a thicker reading may mean\u003c/caption>\u003cthead>\u003ctr>\u003cth>Possible cause\u003c/th>\u003cth>Clue\u003c/th>\u003cth>Check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Different spot\u003c/td>\u003ctd>Several points on one component have moved\u003c/td>\u003ctd>Compare the sketch and photograph; mark the location physically\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Paint included in the reading\u003c/td>\u003ctd>Small, steady increase after repainting\u003c/td>\u003ctd>Repeat in a mode that ignores coating, or on bare metal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hot surface\u003c/td>\u003ctd>Readings taken on-stream this time, cold last time\u003c/td>\u003ctd>Apply the procedure&rsquo;s temperature method\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Doubled echo\u003c/td>\u003ctd>Value is about twice the expected one on thin wall\u003c/td>\u003ctd>Look at the screen trace, not only the number\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wrong sound velocity or calibration\u003c/td>\u003ctd>All readings from one day are shifted\u003c/td>\u003ctd>Review the calibration record and block\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Component replaced\u003c/td>\u003ctd>Whole spool is thicker\u003c/td>\u003ctd>Find the work order; start a new baseline\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Typing error\u003c/td>\u003ctd>One digit out, such as 7.9 for 6.9\u003c/td>\u003ctd>Return to the raw file\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Count the thicker readings by survey. If a third of the points went up, the survey is suspect, including the points that went down. The same shift may be hiding real loss. Reject or repeat the set instead of deleting only the values that look silly.\u003c/p>"
    },
    {
      "heading": "Error 5: claiming a better inspection than was done",
      "html": "\u003cp>Under API RP 581, an inspection earns credit according to how well it can find and size the expected damage. Its effectiveness categories run from highly effective down to ineffective. A better grade reduces uncertainty, and the calculated risk falls.\u003c/p>\u003cp>This is where optimism enters. An external thickness survey may have been excellent work. For stress corrosion cracking it is worth almost nothing, because the method was not looking for cracks. Grade the inspection against the mechanism, never against the effort.\u003c/p>\u003cul>\u003cli>Was the method capable of detecting this damage in this material and thickness?\u003c/li>\u003cli>How much of the susceptible area was covered, as a measured share and not an impression?\u003c/li>\u003cli>Was it done where the damage is expected?\u003c/li>\u003cli>Does the report state limits such as blocked access or a rough surface?\u003c/li>\u003cli>Was the technique shown to work on a sample with similar flaws?\u003c/li>\u003c/ul>\u003cp>If the report cannot answer the coverage question, give the lower grade. Also check which edition of RP 581 the software follows. The third edition replaced the older table approach for thinning and changed the thinning calculation substantially, so a result copied from an earlier study is not directly comparable.\u003c/p>"
    },
    {
      "heading": "Error 6: facts that were assumed once and never marked",
      "html": "\u003cp>Material grade, heat treatment after welding, lining condition, insulation type, operating temperature and inventory are typed in on day one. Some were known. Others were filled in to complete the form. Ten years later both look the same.\u003c/p>\u003cp>Look for tell-tale patterns: every vessel in a unit with the same temperature, every insulated line rated &ldquo;good&rdquo;, or heat treatment marked &ldquo;yes&rdquo; for the whole plant. For cracking, one wrong entry can be decisive. A carbon steel vessel in caustic service has a very different outlook depending on whether its welds were stress relieved.\u003c/p>\u003cp>Trace a sample of these fields to a document: the manufacturer&rsquo;s data report, a mill certificate, a material check or an inspection photograph. If no document exists, change the entry to &ldquo;assumed&rdquo;. The model may not accept the word, but the register can.\u003c/p>"
    },
    {
      "heading": "An evening of screening tests",
      "html": "\u003cp>You can run these checks on an export before any modelling. Sort the results by risk and begin at the top.\u003c/p>\u003col>\u003cli>Readings greater than the previous value by more than the repeat tolerance.\u003c/li>\u003cli>Readings above nominal by an unlikely margin.\u003c/li>\u003cli>Points with identical values on successive dates. Someone may have copied them.\u003c/li>\u003cli>Rates of exactly zero.\u003c/li>\u003cli>Points not read for longer than their planned interval.\u003c/li>\u003cli>Components with one reading where the mechanism is localized.\u003c/li>\u003cli>Damage mechanisms with no inspection that could detect them.\u003c/li>\u003cli>Equipment whose last report has no date, technician, location or result.\u003c/li>\u003cli>Operating conditions unchanged since the first study.\u003c/li>\u003cli>Calculated lives over 50 years, which are nearly always a data comment and not a fact about steel.\u003c/li>\u003c/ol>\u003cp>Test eight overlaps with basic record rules. In the United States, 40 CFR 68.73 calls for the date, the person, the equipment identifier, a description and the results of each inspection or test. Records that fail there should not support a longer interval.\u003c/p>\u003cp>Then go to the field. Repeat 20 readings chosen from high-risk circuits with a different technician. If 17 agree within the tolerance you set, that is 85 percent. Look at the three that failed one by one. A shared cause, such as poor location marks, tells you far more than the percentage.\u003c/p>"
    },
    {
      "heading": "Grade confidence and let it change the plan",
      "html": "\u003cp>Give each key input a letter and keep it beside the value.\u003c/p>\u003ctable>\u003ccaption>A simple confidence scale\u003c/caption>\u003cthead>\u003ctr>\u003cth>Grade\u003c/th>\u003cth>Meaning\u003c/th>\u003cth>Effect on the plan\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>A\u003c/td>\u003ctd>Measured, repeatable, location proven, document on file\u003c/td>\u003ctd>Use the value\u003c/td>\u003c/tr>\u003ctr>\u003ctd>B\u003c/td>\u003ctd>Measured once, or from a clear document not checked in the field\u003c/td>\u003ctd>Use it; confirm at the next opportunity\u003c/td>\u003c/tr>\u003ctr>\u003ctd>C\u003c/td>\u003ctd>Taken from similar service or expert judgement\u003c/td>\u003ctd>Use a cautious value and name the test that would confirm it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>D\u003c/td>\u003ctd>Unknown or in conflict\u003c/td>\u003ctd>No interval extension until resolved\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Now run the high-consequence items twice, first with the entered value and then with the pessimistic end of the likely range. If the risk category stays put, the data is good enough for the decision. If it jumps, you have found where a day of inspection buys the most certainty.\u003c/p>\u003cp>This keeps effort in proportion. Cleaning every record in a refinery is a project without an end. Cleaning the inputs that could change a decision is a few weeks of work.\u003c/p>"
    },
    {
      "heading": "Stopping the errors at the source",
      "html": "\u003cp>Most repairs belong with the crew and the report form. Ask for location marks that survive repainting, the raw file with each survey, a comparison with the previous reading before leaving the area, and a coverage statement for every scan. The article on \u003ca href=\"/blog/what-owners-should-demand-from-inspection-contractor-data\">what owners should ask for in contractor data\u003c/a> turns that into contract wording.\u003c/p>\u003cp>A reporting system can reject a blank date or highlight a reading that rose. It cannot tell you that the technician stood at the wrong elbow. Corrosion rate and remaining life on any screen are arithmetic on the inputs people supplied. When a result falls below the required thickness, or a crack is reported, the matter goes to the owner&rsquo;s engineer.\u003c/p>\u003cp>If the data is sound and the risk picture is still wrong, look at the assumptions and governance instead. The article on \u003ca href=\"/blog/why-rbi-programmes-drift-and-how-to-tell-early\">why RBI programs drift\u003c/a> covers that side.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Should the RBI model use the long-term or short-term corrosion rate?",
      "a": "Compare both and explain the choice. The higher rate is the cautious pick when they differ and the readings are sound. If the short-term figure rests on two noisy readings, repeat them before using it. A rate that rises after a feed change should be believed until shown otherwise."
    },
    {
      "q": "How many thickness readings does a circuit need?",
      "a": "It depends on the damage and on how much the readings vary. Even thinning can be described with modest numbers. Localized damage needs scanning at the likely places, because more scattered points still leave gaps. Increase coverage where readings disagree with each other."
    },
    {
      "q": "Can negative corrosion rates be set to zero?",
      "a": "Only in the calculation, and only with the reading flagged for repeat. Setting it to zero and moving on removes the evidence of a faulty survey. Keep the original value in the record, together with the reason it was not used."
    },
    {
      "q": "Is old inspection data still worth loading?",
      "a": "Usually yes, if the location and date are clear. A long time span makes rates far more reliable. Load the raw readings, mark their source, and grade them lower when the instrument, surface or position is unknown. Leave out values nobody can link to a component."
    },
    {
      "q": "Who should own inspection data quality?",
      "a": "Shared ownership tends to mean none. Name one person for the rules and the monthly checks. The contractor answers for the reading and location, the inspector for accepting the report, and the analyst for challenging values that do not fit the mechanism."
    },
    {
      "q": "Does a digital twin or new software fix poor data?",
      "a": "No. It makes faults easier to see, because a reading shown on a model in the wrong place looks odd to people who know the unit. The underlying values still need checking at the source. Moving bad records to a better screen only makes them more persuasive."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://asset-integrity-hub.vercel.app/blog/inspection-data-quality-when-it-quietly-fails-rbi" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://asset-integrity-hub.vercel.app/blog/inspection-data-quality-when-it-quietly-fails-rbi", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
