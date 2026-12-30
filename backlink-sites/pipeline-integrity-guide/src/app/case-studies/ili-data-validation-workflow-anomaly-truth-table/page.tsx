// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "pipeline-integrity-guide",
  "path": "/case-studies/ili-data-validation-workflow-anomaly-truth-table",
  "title": "ILI Data Validation: Truth Table and Dig Comparison Workflow",
  "description": "Validate an in-line inspection run with a truth table, a depth comparison against field measurements and a clear rule for accepting, regrading or rejecting it.",
  "h1": "Validating in-line inspection data with a truth table and dig results",
  "summary": "An in-line inspection (ILI) report is validated in three passes: confirm the run was good, match reported features to what is really on the pipe, and test whether sizing errors fit the stated tolerance. A truth table sorts each comparison into true, false or missed calls. Depth errors are then checked for scatter and bias before the results are used for response decisions.",
  "offer": "reporting",
  "handoff": "Outside support is useful when field measurements and tool calls disagree and the vendor is also the judge. Independent reviewers can check the exposure records, the matching and the statistics, and set up reports that keep both data sets together.",
  "sections": [
    {
      "heading": "The three questions validation must answer",
      "html": "\u003cp>The reader for this page is the data analyst or integrity engineer who has just received a final ILI report. Before any feature list drives a dig plan, three questions need answers. Was the run itself sound? Did the tool find and name the right things? Are the sizes good enough to calculate with?\u003c/p>\u003cp>They must be taken in that order. Statistics on depth error are worthless if the features were matched to the wrong joints, and matching is wasted effort if a third of the line was run outside the speed window.\u003c/p>\u003ctable>\u003ccaption>Validation passes and their outputs\u003c/caption>\u003cthead>\u003ctr>\u003cth>Pass\u003c/th>\u003cth>Evidence used\u003c/th>\u003cth>Output\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1. Run quality\u003c/td>\u003ctd>Speed plot, sensor loss, magnetisation or echo loss, odometer closure\u003c/td>\u003ctd>List of pipe lengths with full, reduced or no data\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2. Identity and detection\u003c/td>\u003ctd>Dig records, earlier runs, known fittings, construction logs\u003c/td>\u003ctd>Truth table with counts\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3. Sizing\u003c/td>\u003ctd>Paired tool and field measurements\u003c/td>\u003ctd>Bias, scatter and share within tolerance\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Pass one: decide which lengths of pipe were really inspected",
      "html": "\u003cp>Vendors normally issue a run-quality summary soon after the tool is received. Do not file it unread. Turn it into a table of pipe lengths, because integrity decisions are made by location.\u003c/p>\u003cul>\u003cli>Mark every length where speed left the specified range and state what the vendor says about accuracy there.\u003c/li>\u003cli>Mark sensors that failed, their clock position, and whether two or more neighbours failed together.\u003c/li>\u003cli>For flux leakage tools, mark joints where magnetisation dropped, often in heavy wall at crossings and stations.\u003c/li>\u003cli>For ultrasonic tools, mark echo loss and look for a pattern at low points where wax or water gathers.\u003c/li>\u003cli>Compare tool distance with surveyed distance between above-ground markers and note the slip.\u003c/li>\u003c/ul>\u003cp>If a degraded length includes a road crossing, a populated area or a known problem joint, ask for a rerun or plan another assessment there. Accepting the run as a whole while carving out named lengths is often a better answer than a simple pass or fail.\u003c/p>"
    },
    {
      "heading": "Pass two: match features before you count them",
      "html": "\u003cp>A feature is matched only when several independent facts agree. Odometer distance alone is not enough, since wheels slip and pipelines are cut and rerouted. Work from the girth welds. Joint lengths form a pattern almost as distinctive as a barcode, and that pattern ties a dig site to the log.\u003c/p>\u003col>\u003cli>Confirm the upstream and downstream girth welds by the lengths of three or more neighbouring joints.\u003c/li>\u003cli>Measure the distance from the upstream weld to the feature along the pipe, at the depth of the excavation and not on the surface.\u003c/li>\u003cli>Record the clock position looking downstream, and write down that you did so.\u003c/li>\u003cli>Compare length, width and surface (internal or external).\u003c/li>\u003cli>Photograph the feature with a scale, the flow arrow and the weld distance visible.\u003c/li>\u003c/ol>\u003cp>An offset that is the same for every feature on a joint points to a reference mistake, such as clock position read while facing upstream. An offset that changes at random points to poor measurement. For line-wide alignment, see the guide on \u003ca href=\"/guides/reconcile-chainage-coordinates-feature-identity\">chainage and feature identity\u003c/a>.\u003c/p>"
    },
    {
      "heading": "The anomaly truth table",
      "html": "\u003cp>A truth table compares what the tool said with what was found. For it to mean anything, fix the threshold first. A pit shallower than the stated detection limit is not a miss, because the vendor never promised to find it.\u003c/p>\u003ctable>\u003ccaption>How to classify each comparison\u003c/caption>\u003cthead>\u003ctr>\u003cth>Tool report\u003c/th>\u003cth>Found on the pipe\u003c/th>\u003cth>Class\u003c/th>\u003cth>What it tells you\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Metal loss\u003c/td>\u003ctd>Metal loss above threshold\u003c/td>\u003ctd>True positive\u003c/td>\u003ctd>Detection and naming both worked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metal loss\u003c/td>\u003ctd>Nothing, or something else\u003c/td>\u003ctd>False positive\u003c/td>\u003ctd>Dig effort wasted; check for debris, scrape, lamination or fitting\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Nothing\u003c/td>\u003ctd>Metal loss above threshold\u003c/td>\u003ctd>False negative\u003c/td>\u003ctd>A miss; the most serious class\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Nothing\u003c/td>\u003ctd>Sound pipe, fully examined\u003c/td>\u003ctd>True negative\u003c/td>\u003ctd>Counts only if the bare pipe really was examined\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metal loss\u003c/td>\u003ctd>Crack in or beside corrosion\u003c/td>\u003ctd>Wrong identity\u003c/td>\u003ctd>Treat as a miss for the cracking threat\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Internal\u003c/td>\u003ctd>External, or the reverse\u003c/td>\u003ctd>Wrong surface\u003c/td>\u003ctd>Sizing may stand, but the cause and growth rate do not\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The last two rows do not fit a four-box table, and that is why they are listed separately. A crack reported as corrosion would look like a success in a simple count. In practice it would send the wrong assessment method to a planar flaw.\u003c/p>\u003cp>To earn any true negatives or find any false negatives, the crew has to clean and examine pipe where the tool reported nothing. Extend each excavation to include some unreported surface, and record how many square metres were examined.\u003c/p>"
    },
    {
      "heading": "Worked example: counts from a set of digs",
      "html": "\u003cp>This example is illustrative. Several excavations exposed 18 reported metal-loss features. Fifteen were real. Three were not: two surface scrapes with no measurable depth and one piece of steel lying against the pipe. The crews also found two unreported areas of metal loss that were above the detection threshold.\u003c/p>\u003ctable>\u003ccaption>Example: rates from the counts\u003c/caption>\u003cthead>\u003ctr>\u003cth>Measure\u003c/th>\u003cth>Sum\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Share of real features that were reported\u003c/td>\u003ctd>15 ÷ (15 + 2)\u003c/td>\u003ctd>88%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Share of reports that were false\u003c/td>\u003ctd>3 ÷ 18\u003c/td>\u003ctd>17%\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Features missed\u003c/td>\u003ctd>2 of 17\u003c/td>\u003ctd>12%\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Quote these with care. Digs are chosen because the tool reported something serious, so the sample leans toward features that are easy to find. The 88% applies to the exposed pipe. It is not a probability of detection for the whole line, and seventeen features are too few to prove a figure of 90%.\u003c/p>\u003cp>What the counts do support is a question. Were the two misses close to a weld, under a failed sensor, or long and narrow in a way the technology handles poorly? The reason decides whether the misses are local or likely to repeat along the line.\u003c/p>"
    },
    {
      "heading": "Pass three: test the depth sizing",
      "html": "\u003cp>Now take the matched true positives that were measured with a sound field method. Subtract field depth from tool depth. A negative number means the tool called the feature too shallow, which is the unsafe direction. The set below is an invented example, with depths as a percentage of wall thickness.\u003c/p>\u003ctable>\u003ccaption>Example: tool depth against field depth, % of wall\u003c/caption>\u003cthead>\u003ctr>\u003cth>Feature\u003c/th>\u003cth>Tool\u003c/th>\u003cth>Field\u003c/th>\u003cth>Error\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>32\u003c/td>\u003ctd>38\u003c/td>\u003ctd>−6\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>45\u003c/td>\u003ctd>41\u003c/td>\u003ctd>+4\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>28\u003c/td>\u003ctd>40\u003c/td>\u003ctd>−12\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>51\u003c/td>\u003ctd>55\u003c/td>\u003ctd>−4\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>22\u003c/td>\u003ctd>25\u003c/td>\u003ctd>−3\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6\u003c/td>\u003ctd>37\u003c/td>\u003ctd>30\u003c/td>\u003ctd>+7\u003c/td>\u003c/tr>\u003ctr>\u003ctd>7\u003c/td>\u003ctd>60\u003c/td>\u003ctd>66\u003c/td>\u003ctd>−6\u003c/td>\u003c/tr>\u003ctr>\u003ctd>8\u003c/td>\u003ctd>41\u003c/td>\u003ctd>43\u003c/td>\u003ctd>−2\u003c/td>\u003c/tr>\u003ctr>\u003ctd>9\u003c/td>\u003ctd>35\u003c/td>\u003ctd>47\u003c/td>\u003ctd>−12\u003c/td>\u003c/tr>\u003ctr>\u003ctd>10\u003c/td>\u003ctd>26\u003c/td>\u003ctd>24\u003c/td>\u003ctd>+2\u003c/td>\u003c/tr>\u003ctr>\u003ctd>11\u003c/td>\u003ctd>48\u003c/td>\u003ctd>53\u003c/td>\u003ctd>−5\u003c/td>\u003c/tr>\u003ctr>\u003ctd>12\u003c/td>\u003ctd>30\u003c/td>\u003ctd>33\u003c/td>\u003ctd>−3\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cul>\u003cli>\u003cstrong>Within ±10%:\u003c/strong> 10 of 12, or 83%. A specification of ±10% of wall at 80% certainty looks satisfied.\u003c/li>\u003cli>\u003cstrong>Average error:\u003c/strong> the errors add up to −40, so the mean is −3.3% of wall. The tool tends to undersize.\u003c/li>\u003cli>\u003cstrong>Scatter:\u003c/strong> the sample standard deviation is 5.7% of wall.\u003c/li>\u003cli>\u003cstrong>Outliers:\u003c/strong> features 3 and 9 were both undersized by 12%. Look at their shape before doing anything else.\u003c/li>\u003c/ul>\u003cp>How strong is the evidence? If the true share within tolerance is 80%, a sample of twelve would show six or fewer inside only about 2% of the time. Seven or fewer would happen about 7% of the time. So a result of ten is consistent with the claim, but a tool that achieved only 70% could easily produce it as well. Twelve digs can expose a bad run. They cannot prove a good one.\u003c/p>\u003cp>Outlier 9 shows why direction matters. On 9.5 mm pipe, a depth of 35% leaves 6.2 mm of wall, while 47% leaves 5.0 mm. If both outliers are narrow axial features, the average error for the whole set hides a problem with one shape class.\u003c/p>"
    },
    {
      "heading": "Do not forget that the field measurement has error too",
      "html": "\u003cp>A pit gauge, a laser scan and a manual ultrasonic probe give different answers on the same corrosion. If the original surface is gone, a pit gauge has nothing true to rest on. Blasting can remove product and open up depth that was hidden. Internal corrosion measured from outside depends on finding the thinnest point.\u003c/p>\u003cp>When both errors are independent and random, combine them as the square root of the sum of squares. With a tool tolerance of ±10% of wall and a field tolerance of ±3% at the same certainty, the comparison band is ±10.4%. In that case field error barely matters. With a careless field tolerance of ±8%, the band grows to ±12.8%, and the dig no longer tests the tool.\u003c/p>\u003ctable>\u003ccaption>Field method and its weak point\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Suited to\u003c/th>\u003cth>Weak point\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Pit gauge or bridging bar\u003c/td>\u003ctd>Isolated external pits\u003c/td>\u003ctd>Needs sound surface on both sides\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Laser or structured-light scan\u003c/td>\u003ctd>Complex external corrosion\u003c/td>\u003ctd>Sees only what is clean and visible\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Manual ultrasonic grid\u003c/td>\u003ctd>Internal loss\u003c/td>\u003ctd>Grid spacing can step over the deepest point\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Encoded ultrasonic scan\u003c/td>\u003ctd>Internal loss and laminations\u003c/td>\u003ctd>Needs smooth outer surface and access\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic particle testing with ultrasonic crack sizing\u003c/td>\u003ctd>Cracks found at the surface\u003c/td>\u003ctd>Depth depends on crack orientation and operator skill\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Levels of validation and what to do with the outcome",
      "html": "\u003cp>API Standard 1163 describes validation in three levels. In broad terms, the first relies on history with the same system on similar lines and suits low-risk populations. The second uses a limited set of field measurements to see whether the stated performance should be rejected. The third uses enough measurements to state the performance the run really achieved. Read the edition named in your procedure for the exact tests.\u003c/p>\u003ctable>\u003ccaption>Outcome and action\u003c/caption>\u003cthead>\u003ctr>\u003cth>Finding\u003c/th>\u003cth>Reasonable action\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Errors fit, no bias, no unexplained misses\u003c/td>\u003ctd>Accept and use the stated tolerance in calculations\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Errors fit but show steady undersizing\u003c/td>\u003ctd>Accept with an allowance for bias, agreed with the integrity engineer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>One shape class is wrong\u003c/td>\u003ctd>Ask the vendor to regrade that class; review all similar features\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Tolerance rejected for the run\u003c/td>\u003ctd>Have data regraded, then compare again with digs not used in the regrade\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Missed feature that threatens the pipe\u003c/td>\u003ctd>Check similar locations at once and consider another technology or a rerun\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Never test a regraded data set on the same digs that were used to correct it. It will pass, and the pass will mean nothing.\u003c/p>\u003cp>Response timing does not wait for tidy statistics. Rules such as 49 CFR 192.933 start their clocks from discovery of a condition, so a feature that already meets a prompt-response criterion must be handled while validation continues. The US pipeline regulator proposed changes to its repair criteria in July 2026, so confirm the wording in force on the day you use it.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How many validation digs are enough?",
      "a": "There is no single number. It depends on how much risk rests on the run, how varied the features are and what history exists with the same tool. Cover each important shape class and the deepest calls, and state what the sample can and cannot show."
    },
    {
      "q": "Is an earlier ILI run good evidence?",
      "a": "Yes, when the features are matched and the comparison allows for growth between runs. Agreement between two runs of the same technology can also mean both share the same blind spot, so it does not replace field measurement."
    },
    {
      "q": "What is a unity plot?",
      "a": "A chart with field depth on one axis and tool depth on the other. Points on the diagonal are exact. Lines either side show the tolerance. It makes bias and outliers visible faster than a table does."
    },
    {
      "q": "Should cut-outs and old dig records be used?",
      "a": "They are valuable if the location is certain and the measurement method is known. Allow for corrosion since the record was made. Discard records that cannot be tied to a joint."
    },
    {
      "q": "Who should carry out the comparison?",
      "a": "Someone who understands both the tool and field measurement, and who is not under pressure to accept the run. Vendor analysts should see the results, since they can explain signals, but the acceptance decision belongs to the operator."
    },
    {
      "q": "Can software do the matching?",
      "a": "It can propose matches by weld pattern and flag conflicts. A person still has to review rerouted sections, replaced joints and clusters, where a close distance can pair the wrong pits."
    }
  ],
  "related": [
    "/case-studies/in-line-inspection-tool-selection-mfl-vs-ut-vs-emat",
    "/guides/reconcile-chainage-coordinates-feature-identity",
    "/case-studies/pipeline-rehabilitation-options-composite-vs-steel-sleeve"
  ],
  "references": [
    {
      "label": "Inspectioneering: The third edition of API Standard 1163, in-line inspection systems qualification",
      "url": "https://inspectioneering.com/journal/2022-12-29/10402/the-third-edition-of-api-standard-1163-in-line-inspection-systems-qualification"
    },
    {
      "label": "American Statistical Association proceedings 2020: comparing excavated pipeline anomaly depths with in-line inspection estimates",
      "url": "https://ww2.amstat.org/meetings/proceedings/2020/data/assets/pdf/1505317.pdf"
    },
    {
      "label": "49 CFR 192.933, What actions must be taken to address integrity issues? (Cornell Legal Information Institute)",
      "url": "https://www.law.cornell.edu/cfr/text/49/192.933"
    },
    {
      "label": "Federal Register, 8 July 2026: Repair criteria for hazardous liquid and gas transmission pipelines (proposed rule)",
      "url": "https://www.federalregister.gov/documents/2026/07/08/2026-13805/pipeline-safety-repair-criteria-for-hazardous-liquid-and-gas-transmission-pipelines"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://pipeline-integrity-guide.vercel.app/case-studies/ili-data-validation-workflow-anomaly-truth-table" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://pipeline-integrity-guide.vercel.app/case-studies/ili-data-validation-workflow-anomaly-truth-table", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
