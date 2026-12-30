// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "corrosion-management-ndt",
  "path": "/management/corrosion-rate-vs-thickness-trends-what-the-data-says",
  "title": "Corrosion Rate vs Thickness Trend: How to Read UT Data",
  "description": "How to tell real metal loss from scatter in UT thickness data, with worked short-term, long-term and best-fit corrosion rates and a review routine.",
  "h1": "Corrosion Rate vs Thickness Trends: What the Data Can and Cannot Tell You",
  "summary": "A thickness trend is what was measured. A corrosion rate is a sum done on it. The rate is only as good as the two readings behind it and the years between them. Before using one, check that both readings came from the same spot, that the loss is larger than the measurement scatter, and that the process has not changed since.",
  "offer": "reporting",
  "handoff": "Outside help makes sense when old readings cannot be matched to locations, or when a new baseline is needed before the next interval is set. Ask for records that keep every reading, its position and its set-up, not only the lowest value.",
  "sections": [
    {
      "heading": "Trend first, rate second",
      "html": "\u003cp>This guide is for the inspector or integrity engineer who owns the thickness database for a process unit and must defend an inspection date. The database prints a corrosion rate for every condition monitoring location (CML). The question is which of those numbers deserve belief.\u003c/p>\u003cp>Work in this order. Plot the readings against time. Look at the shape. Then calculate, and keep the plot beside the answer.\u003c/p>\u003cul>\u003cli>\u003cstrong>Straight, gentle slope over four or more surveys:\u003c/strong> long-term and short-term rates agree, and either will serve.\u003c/li>\u003cli>\u003cstrong>Steeper at the end:\u003c/strong> something may have changed. Treat the short-term rate as a warning until a repeat reading confirms or clears it.\u003c/li>\u003cli>\u003cstrong>Saw-tooth:\u003c/strong> the points are moving more than the metal is. The calculated rate is mostly noise.\u003c/li>\u003cli>\u003cstrong>Rising wall:\u003c/strong> steel does not grow. A reading, a location or a component has changed.\u003c/li>\u003cli>\u003cstrong>Two points only:\u003c/strong> there is a rate but no trend. One bad reading controls everything.\u003c/li>\u003c/ul>\u003cp>Most arguments about a rate end once both parties look at the same plot with the dates, instruments and repairs marked on it.\u003c/p>"
    },
    {
      "heading": "One location worked three ways",
      "html": "\u003cp>Inspection codes for in-service vessels and piping use two simple rates. The long-term rate runs from the first (or nominal) thickness to the latest. The short-term rate runs from the previous reading to the latest. A best-fit line uses every point. Here is a carbon steel elbow measured four times. The figures are illustrative.\u003c/p>\u003ctable>\u003ccaption>Example: one CML, readings in millimetres\u003c/caption>\u003cthead>\u003ctr>\u003cth>Survey year\u003c/th>\u003cth>Reading\u003c/th>\u003cth>Loss since last survey\u003c/th>\u003cth>Rate for that period\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>2012\u003c/td>\u003ctd>9.50\u003c/td>\u003ctd>Start\u003c/td>\u003ctd>Start\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2017\u003c/td>\u003ctd>9.10\u003c/td>\u003ctd>0.40\u003c/td>\u003ctd>0.080 mm/year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2022\u003c/td>\u003ctd>8.80\u003c/td>\u003ctd>0.30\u003c/td>\u003ctd>0.060 mm/year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2026\u003c/td>\u003ctd>8.20\u003c/td>\u003ctd>0.60\u003c/td>\u003ctd>0.150 mm/year\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Take a required thickness of 5.00 mm for this example. The metal left to lose is 8.20 minus 5.00, or 3.20 mm.\u003c/p>\u003ctable>\u003ccaption>Example: three rates from the same four readings\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Working\u003c/th>\u003cth>Rate\u003c/th>\u003cth>Remaining life\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Long-term\u003c/td>\u003ctd>(9.50 − 8.20) ÷ 14 years\u003c/td>\u003ctd>0.093 mm/year\u003c/td>\u003ctd>3.20 ÷ 0.093 = about 34 years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Short-term\u003c/td>\u003ctd>(8.80 − 8.20) ÷ 4 years\u003c/td>\u003ctd>0.150 mm/year\u003c/td>\u003ctd>3.20 ÷ 0.150 = about 21 years\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Best-fit line\u003c/td>\u003ctd>Least squares through all four points\u003c/td>\u003ctd>0.088 mm/year\u003c/td>\u003ctd>3.20 ÷ 0.088 = about 36 years\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Three honest methods give answers from 21 to 36 years. None is wrong. They answer different questions. Long-term asks what the average has been. Short-term asks what happened lately. The fitted line asks what single slope explains all the points best.\u003c/p>\u003cp>The code answer is normally to govern by the rate that gives the shorter life, unless the inspector and corrosion specialist can justify another. The justification must be written down. API 510 and API 570 set the rules for vessels and piping, so check the edition your jurisdiction and site have adopted.\u003c/p>\u003cp>Notice the fitted line here. It misses the 2022 point by about 0.14 mm on one side and the 2026 point by about 0.10 mm on the other. That pattern can be a 2022 reading that was slightly high. It can also be a slope that broke after 2022. The numbers alone cannot say which. A repeat reading can.\u003c/p>"
    },
    {
      "heading": "How much of the rate is measurement scatter?",
      "html": "\u003cp>Every thickness reading carries some error. Couplant film, probe rocking, surface roughness, zero setting, temperature and probe position all move it. A rate uses the difference between two readings, so it inherits the error of both.\u003c/p>\u003cp>Suppose repeat readings at one spot scatter with a standard deviation of 0.20 mm. That is an assumed value for the sum; find your own from repeat trials. The scatter of a difference is 0.20 multiplied by the square root of two, or 0.28 mm. Divide by the years between surveys to turn it into rate scatter.\u003c/p>\u003ctable>\u003ccaption>Example: rate scatter from two readings with 0.20 mm repeatability\u003c/caption>\u003cthead>\u003ctr>\u003cth>Years between readings\u003c/th>\u003cth>Rate scatter (one standard deviation)\u003c/th>\u003cth>Approximate 95% band\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>0.28 mm/year\u003c/td>\u003ctd>± 0.55 mm/year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>0.14 mm/year\u003c/td>\u003ctd>± 0.28 mm/year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>0.06 mm/year\u003c/td>\u003ctd>± 0.11 mm/year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10\u003c/td>\u003ctd>0.03 mm/year\u003c/td>\u003ctd>± 0.06 mm/year\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Now look back at the elbow. The last period lasted four years, so its 95% band is 0.55 divided by 4, or about ± 0.14 mm/year. The short-term rate was 0.150. The rise is suggestive, but it sits only just outside what scatter alone could give when no metal is being lost.\u003c/p>\u003cp>Two lessons follow. Measuring more often with the same technique makes individual short-term rates worse, not better. And cutting scatter is worth as much as adding years. If repeatability improves from 0.20 to 0.10 mm, a two-year gap tells you as much as a four-year gap did before.\u003c/p>"
    },
    {
      "heading": "When the average hides the damage",
      "html": "\u003cp>A circuit average suits general, even thinning. It misleads badly when loss is local. The next set comes from eight CMLs on one pipe circuit after five years.\u003c/p>\u003ctable>\u003ccaption>Example: eight CMLs, loss over five years (mm)\u003c/caption>\u003cthead>\u003ctr>\u003cth>CML\u003c/th>\u003cth>Component\u003c/th>\u003cth>Loss\u003c/th>\u003cth>Rate (mm/year)\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>Straight pipe\u003c/td>\u003ctd>0.1\u003c/td>\u003ctd>0.02\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>Elbow\u003c/td>\u003ctd>0.0\u003c/td>\u003ctd>0.00\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>Straight pipe\u003c/td>\u003ctd>−0.1\u003c/td>\u003ctd>−0.02\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>Reducer\u003c/td>\u003ctd>0.2\u003c/td>\u003ctd>0.04\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>Straight pipe\u003c/td>\u003ctd>0.1\u003c/td>\u003ctd>0.02\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6\u003c/td>\u003ctd>Elbow after control valve\u003c/td>\u003ctd>0.9\u003c/td>\u003ctd>0.18\u003c/td>\u003c/tr>\u003ctr>\u003ctd>7\u003c/td>\u003ctd>Straight pipe\u003c/td>\u003ctd>0.1\u003c/td>\u003ctd>0.02\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8\u003c/td>\u003ctd>Tee\u003c/td>\u003ctd>0.0\u003c/td>\u003ctd>0.00\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The mean loss is 1.3 divided by 8, or 0.16 mm, which gives 0.03 mm/year. CML 6 is thinning at 0.18 mm/year, more than five times faster. Anyone reading only the circuit mean would call this line quiet.\u003c/p>\u003cp>CML 6 also has a reason to be different: it sits downstream of a control valve. A high reading with a physical cause is information, not an outlier. Move it to its own circuit, extend the grid around it, and look at other fittings after valves. The background on flow damage is in \u003ca href=\"/management/erosion-corrosion-vs-flow-accelerated-corrosion\">erosion corrosion\u003c/a>.\u003c/p>\u003cp>For pitting, even a location-by-location rate can fail. A pit may start late and then grow fast, or a probe may land beside it. Rate from spot readings should not set the interval for a pitting service. Area scanning and a pit-depth approach are needed, as explained under \u003ca href=\"/types\">pitting corrosion\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Wall that appears to grow",
      "html": "\u003cp>Negative corrosion rates turn up in every database. Many programs hide them by setting the rate to zero. That throws away the best evidence you have about data quality. Sort them by cause first.\u003c/p>\u003ctable>\u003ccaption>Apparent wall gain: likely causes and the check that settles each\u003c/caption>\u003cthead>\u003ctr>\u003cth>What the record shows\u003c/th>\u003cth>Likely cause\u003c/th>\u003cth>Check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>One CML up by a large step, then normal\u003c/td>\u003ctd>Pipe or fitting replaced and not logged\u003c/td>\u003ctd>Work orders, weld map, new nominal\u003c/td>\u003c/tr>\u003ctr>\u003ctd>A whole survey up by a similar amount\u003c/td>\u003ctd>Calibration, velocity setting or paint included\u003c/td>\u003ctd>Calibration log, test block reading, coating state\u003c/td>\u003c/tr>\u003ctr>\u003ctd>One reading doubled\u003c/td>\u003ctd>Second echo measured on thin wall\u003c/td>\u003ctd>Stored A-scan, or repeat with a dual-element probe\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Up when hot, down when cold\u003c/td>\u003ctd>Sound velocity falls as metal heats, so thickness reads high\u003c/td>\u003ctd>Surface temperature on both dates\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Random gains across the circuit\u003c/td>\u003ctd>Probe position moved\u003c/td>\u003ctd>Photographs, permanent marks, grid origin\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A new pipe section needs a new baseline, and the old history must be closed rather than carried across. Mixing the two gives a false gain first and a false rate later. The steps for repairing broken histories are set out in \u003ca href=\"/guides/reconciling-mismatched-corrosion-campaign-baselines\">reconciling mismatched campaign baselines\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Process changes break the line",
      "html": "\u003cp>A rate is a forecast that tomorrow will resemble the past. Feed changes, higher temperature, a new injection point, more water, lost inhibitor or a longer dead leg all end that assumption.\u003c/p>\u003cp>Consider a line that lost 0.05 mm/year for ten years, then 0.40 mm in a single year after a feed change. The total is 0.90 mm in 11 years. Its long-term rate reads 0.08 mm/year, about one fifth of what is happening now. The older the plant, the more the past dilutes the present.\u003c/p>\u003cp>The short-term rate would show 0.40, but one-year readings with 0.20 mm repeatability cannot prove it. This is where thickness data needs a second witness: corrosion probes, coupons, iron counts, water chemistry or a permanently mounted thickness sensor. The strengths of two of those are compared in pH monitoring against coupons.\u003c/p>\u003cp>Record process changes on the same time axis as the readings. A break in slope that lines up with a dated change can be acted on. A break with no known cause needs a repeat measurement and a wider look.\u003c/p>"
    },
    {
      "heading": "Making the next survey worth trending",
      "html": "\u003cp>Rate quality is decided in the field, before any calculation. These controls matter most.\u003c/p>\u003col>\u003cli>\u003cstrong>Same place.\u003c/strong> Mark a grid origin that survives painting. For an elbow, state extrados or intrados, clock position and distance from the weld.\u003c/li>\u003cli>\u003cstrong>Same method.\u003c/strong> Do not compare the lowest value from a scan with a single spot reading from an earlier year. A scan finds the thinnest place, so its minimum will nearly always be lower.\u003c/li>\u003cli>\u003cstrong>Same settings.\u003c/strong> Record instrument, probe type, frequency, velocity, calibration block and whether coating was measured through or removed.\u003c/li>\u003cli>\u003cstrong>Temperature logged.\u003c/strong> Calibrate near the working temperature or apply the correction in the written procedure.\u003c/li>\u003cli>\u003cstrong>Repeat a sample.\u003c/strong> Have a second technician re-measure a few CMLs without seeing the first results. The spread is your real repeatability.\u003c/li>\u003cli>\u003cstrong>Challenge surprises on the day.\u003c/strong> A reading that differs from the forecast by more than an agreed amount is repeated before the scaffold comes down.\u003c/li>\u003c/ol>\u003cp>Probe choice and coating effects are covered in UT thickness testing. A short pre-job check for matching two campaigns is in the \u003ca href=\"/guides/thickness-campaign-comparability\">thickness campaign comparability guide\u003c/a>.\u003c/p>"
    },
    {
      "heading": "From a believable rate to a date",
      "html": "\u003cp>Once a rate has been accepted, the remaining life is the thickness above the required minimum divided by that rate. The required minimum comes from the pressure design sum and structural needs, not from the nominal wall less a corrosion allowance. Someone competent has to calculate it for that component.\u003c/p>\u003cp>The inspection date is then set as a fraction of remaining life and capped by a maximum interval in the governing code. For the elbow, a half-life rule on the short-term rate would give about ten years, and a cap could shorten that. The authorized inspector and owner fix the date.\u003c/p>\u003cp>Software can run these sums across thousands of points in seconds. It cannot know that a spool was replaced, or that a thickness was typed with a digit missing. Its output depends on the readings, dates and minimum thickness that people entered. More on the sum itself is in remaining life calculation.\u003c/p>\u003cp>If the measured thickness is already close to the minimum, or the loss is a local groove, stop trending and refer the item. An assessment to API 579-1/ASME FFS-1 belongs to the owner’s engineer, and it needs a thickness grid rather than one low number.\u003c/p>"
    },
    {
      "heading": "What to write in the review record",
      "html": "\u003cp>A reviewer five years from now should be able to follow the decision without phoning anyone. For each CML that drives a date, keep these items together.\u003c/p>\u003cul>\u003cli>The plot, with replaced sections, process changes and instrument changes marked.\u003c/li>\u003cli>Long-term and short-term rates, and which one was used.\u003c/li>\u003cli>The reason if a less severe rate was accepted, and who accepted it.\u003c/li>\u003cli>Readings excluded, with the evidence. Never delete them.\u003c/li>\u003cli>The estimated repeatability of the survey.\u003c/li>\u003cli>Required thickness, its source and its date.\u003c/li>\u003cli>The next action: repeat, extend, monitor, assess or replace.\u003c/li>\u003c/ul>\u003cp>Separate what was seen from what was concluded. “8.20 mm, repeated twice at 8.2 and 8.1” is an observation. “Rate has increased since the feed change” is a judgement, and it should carry a name.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Should I use the short-term or the long-term corrosion rate?",
      "a": "Calculate both and start from the one that gives the shorter life. A less severe rate needs a written reason agreed by the inspector and a corrosion specialist. Check the adopted edition of API 510 or API 570 for the exact rule."
    },
    {
      "q": "How many readings make a trend?",
      "a": "Two readings give a rate but no check on it. Three show whether the slope is steady. Four or more, taken the same way at the same spot, let you see scatter and changes in slope separately."
    },
    {
      "q": "Is a negative corrosion rate always an error?",
      "a": "It is always a sign that the two readings do not describe the same metal in the same way. The part may have been replaced, the probe moved or the calibration changed. Find the cause before setting the value to zero."
    },
    {
      "q": "Does measuring every year improve the corrosion rate?",
      "a": "Not by itself. Over one year the metal lost is often smaller than the reading scatter. Annual surveys help when they are analysed together, or when the technique is repeatable enough to see the small change."
    },
    {
      "q": "Can I average the readings around a pipe?",
      "a": "Averaging suits uniform thinning and reduces scatter. Keep the minimum as well. If one quadrant is thinning and three are not, the average hides the part that matters."
    },
    {
      "q": "Can I combine hand-held UT readings with a corrosion map?",
      "a": "Yes, if the comparison is like for like. Pull the map value at the old grid position and trend that. Report the map minimum separately as a new finding, since earlier spot readings never searched for it."
    }
  ],
  "related": [
    "/guides/thickness-campaign-comparability",
    "/management/erosion-corrosion-vs-flow-accelerated-corrosion"
  ],
  "references": [
    {
      "label": "Imperial College London: High Accuracy Ultrasonic Corrosion Rate Monitoring",
      "url": "https://spiral.imperial.ac.uk/entities/publication/5ab4eab8-c5d6-4a72-90b2-095cf97bc532"
    },
    {
      "label": "Imperial College London: High accuracy ultrasonic degradation monitoring",
      "url": "https://spiral.imperial.ac.uk/entities/publication/a655b82d-675a-4cdb-8ef3-be3dc2a94b79"
    },
    {
      "label": "Imperial College London: Partial coverage inspection of corroded engineering components using extreme value analysis",
      "url": "https://spiral.imperial.ac.uk/entities/publication/181329c0-0d3f-48ed-b192-9a63dcd5c83b"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://corrosion-management-ndt.vercel.app/management/corrosion-rate-vs-thickness-trends-what-the-data-says" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://corrosion-management-ndt.vercel.app/management/corrosion-rate-vs-thickness-trends-what-the-data-says", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
