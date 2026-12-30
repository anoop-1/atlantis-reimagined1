// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "asset-integrity-hub",
  "path": "/blog/integrity-operating-windows-ow-best-practices-refineries",
  "title": "Integrity Operating Windows: Setting Limits Refineries Use",
  "description": "How to choose integrity operating windows for a refining unit, set critical, standard and informational levels, work out response times and act on exceedances.",
  "h1": "Integrity operating windows: choosing, setting and acting on the limits",
  "summary": "An integrity operating window, or IOW, is a limit on a process variable that keeps equipment from degrading faster than the inspection plan assumes. Pick only variables that drive a known damage mechanism, give each limit a level and a response time, and send every exceedance to the person who owns the inspection plan, not just to the control room log.",
  "offer": "inspection",
  "handoff": "An outside inspection team helps when an exceedance calls for a prompt check at the exposed location, for example close-grid ultrasonic thickness readings downstream of a failed wash-water supply. Give them the exposed circuit, the likely damage and the last readings.",
  "related": [
    "/blog/damage-mechanism-review-dmr-step-by-step",
    "/blog/measuring-asset-integrity-kpis-that-actually-matter",
    "/digital-twins/oil-gas"
  ],
  "references": [
    {
      "label": "API: Recommended Practice 584, second edition",
      "url": "https://www.api.org/products-and-services/standards/important-standards-announcements/rp584"
    },
    {
      "label": "Inspenet: integrity operating windows and the API RP 584 levels",
      "url": "https://inspenet.com/en/articles/asset-integrity-integrity-operation/"
    },
    {
      "label": "AFPM Q&A: ammonium salts, wash water and API 932-B in hydroprocessing effluent systems",
      "url": "https://afpm.org/print/pdf/node/43082"
    },
    {
      "label": "OSHA: 29 CFR 1910.119, process safety management of highly hazardous chemicals",
      "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119"
    },
    {
      "label": "API: Mechanical Integrity Booklet, 2025 (PDF)",
      "url": "https://www.api.org/-/media/MISG/Mechanical-Integrity-Booklet_2025.pdf"
    }
  ],
  "sections": [
    {
      "heading": "The short answer: link three things",
      "html": "\u003cp>This guide is for the process or corrosion engineer who owns the IOW list for a unit. A window works when it joins a process variable, a damage mechanism and an inspection interval. Take away any one and it stops being useful.\u003c/p>\u003cul>\u003cli>No mechanism: the limit is a product quality or efficiency target. Leave it in the process book.\u003c/li>\u003cli>No measurable variable: the operator cannot act. Find a surrogate or a sample point.\u003c/li>\u003cli>No tie to inspection: an exceedance is logged and forgotten, while the next inspection date stays where it was.\u003c/li>\u003c/ul>\u003cp>API RP 584 is the reference for the subject. Its second edition is listed with a December 2021 date. It does not hand you a finished list for your unit, so copying another site&rsquo;s table is a poor start.\u003c/p>"
    },
    {
      "heading": "How an IOW differs from the other limits on the screen",
      "html": "\u003cp>A refinery already has design limits, relief settings, safe operating limits, alarms and targets. An IOW often sits inside them. Running at 20 &deg;C below the design temperature can be perfectly safe today and still double the rate of attack over a year.\u003c/p>\u003ctable>\u003ccaption>Limits that are often confused\u003c/caption>\u003cthead>\u003ctr>\u003cth>Limit\u003c/th>\u003cth>Question it answers\u003c/th>\u003cth>Time scale\u003c/th>\u003cth>Who reacts first\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Design pressure or temperature\u003c/td>\u003ctd>Is the equipment being used as it was built to be used?\u003c/td>\u003ctd>Immediate\u003c/td>\u003ctd>Operator and engineer\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Safe operating limit\u003c/td>\u003ctd>What happens if this deviates, and how is it corrected?\u003c/td>\u003ctd>Minutes to hours\u003c/td>\u003ctd>Operator\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Integrity operating window\u003c/td>\u003ctd>Is damage running faster than the plan assumes?\u003c/td>\u003ctd>Hours to months\u003c/td>\u003ctd>Operator for urgent levels; specialist for the rest\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Economic or quality target\u003c/td>\u003ctd>Is the product right and the unit efficient?\u003c/td>\u003ctd>Shift to month\u003c/td>\u003ctd>Process engineer\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Safe upper and lower limits, and an evaluation of the consequences of deviation, are part of the process safety information that OSHA requires for covered processes. Where an integrity limit is also a safe limit, show it in one place only. Two documents with two numbers will drift apart.\u003c/p>"
    },
    {
      "heading": "Three levels, and how to pick one",
      "html": "\u003cp>RP 584 is commonly summarized with three levels. The difference is how quickly somebody must do something.\u003c/p>\u003ctable>\u003ccaption>Choosing the level\u003c/caption>\u003cthead>\u003ctr>\u003cth>Level\u003c/th>\u003cth>Meaning\u003c/th>\u003cth>Response\u003c/th>\u003cth>Illustration\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Critical\u003c/td>\u003ctd>Exceeding it could damage equipment quickly\u003c/td>\u003ctd>Predetermined operator action, at once\u003c/td>\u003ctd>Tube metal temperature on a fired heater moving into a range where life is short\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Standard\u003c/td>\u003ctd>Exceeding it for a stated period speeds up damage or starts a new mechanism\u003c/td>\u003ctd>Planned action within a stated time; specialist told\u003c/td>\u003ctd>Loss of wash-water flow ahead of an effluent air cooler\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Informational\u003c/td>\u003ctd>A slow trend that specialists use to predict condition\u003c/td>\u003ctd>Reviewed on a routine; no operator action\u003c/td>\u003ctd>Slow rise in iron content of overhead water\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The team that manages the windows has to agree the response times. Do not let the level be set by how annoying the alarm would be. Ask instead: if nobody notices until the monthly meeting, how much metal or life has gone?\u003c/p>\u003cp>Keep the critical list short. An operator with 60 critical integrity limits has none. If the response is &ldquo;call the corrosion engineer in the morning&rdquo;, the limit is not critical.\u003c/p>"
    },
    {
      "heading": "Working out a response time from the damage rate",
      "html": "\u003cp>Response time can be calculated, at least roughly. Start with the wall loss the plan can absorb before the next inspection, then compare it with the rate expected outside the window.\u003c/p>\u003ctable>\u003ccaption>Example: what a 30-day overhead pH excursion costs (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Quantity\u003c/th>\u003cth>Value\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Rate inside the window\u003c/td>\u003ctd>0.10 mm per year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Estimated rate outside the window\u003c/td>\u003ctd>2.5 mm per year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Duration of the excursion\u003c/td>\u003ctd>30 days\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metal lost\u003c/td>\u003ctd>2.5 &times; 30 &divide; 365 = 0.21 mm\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Equivalent time at the normal rate\u003c/td>\u003ctd>0.21 &divide; 0.10 = about two years\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>One month used up two years of planned loss. If the interval assumed 0.10 mm per year, it is now wrong, although nothing leaked and nobody had an incident to report. If the team will tolerate no more than 0.05 mm of extra loss, the time allowed is 0.05 &divide; 2.5 &times; 365, or about 7 days. That gives you a defensible response time.\u003c/p>\u003cp>The weak figure is the outside-window rate. Treat it as a range and use the pessimistic end. For cracking there may be no usable rate at all. In that case the response should be immediate correction plus an inspection for cracks, not a sum.\u003c/p>"
    },
    {
      "heading": "Worked window: ammonium bisulfide in a hydrotreater effluent",
      "html": "\u003cp>Nitrogen and sulfur in the feed become ammonia and hydrogen sulfide in the reactor. On cooling they combine as ammonium bisulfide. Water is injected to dissolve the salt. Too little water leaves a strong, corrosive solution in the air cooler.\u003c/p>\u003cp>An AFPM technical panel gives the rule of thumb for carbon steel systems: keep the salt at or below about 4 percent by weight in the cold separator water, and keep tube velocity below 20 feet per second. Treat these as panel guidance and not as a code limit. Your own limit must come from the current API RP 932-B, your metallurgy and your specialist.\u003c/p>\u003ctable>\u003ccaption>Example: wash water needed to hold 4 percent (illustrative figures)\u003c/caption>\u003cthead>\u003ctr>\u003cth>Step\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Nitrogen converted to ammonia\u003c/td>\u003ctd>Assumed\u003c/td>\u003ctd>200 kg/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Bisulfide formed, with enough hydrogen sulfide\u003c/td>\u003ctd>200 &times; 51.1 &divide; 14.0\u003c/td>\u003ctd>730 kg/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Total solution at 4 percent\u003c/td>\u003ctd>730 &divide; 0.04\u003c/td>\u003ctd>18,250 kg/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Water required\u003c/td>\u003ctd>18,250 &minus; 730\u003c/td>\u003ctd>17,520 kg/h\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Strength if water falls to 15,000 kg/h\u003c/td>\u003ctd>730 &divide; 15,730\u003c/td>\u003ctd>4.6 percent\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>This tells you which tags matter. Water flow alone is not enough, because a high-nitrogen feed at the same water rate breaks the limit. The window needs feed nitrogen, feed rate and water flow, confirmed by a separator water sample. It should also cover water quality. The panel advises wash water free of dissolved oxygen and chloride.\u003c/p>\u003cp>The sum also ignores uneven flow. If one air cooler bank gets half its share of water, the average looks fine while that bank corrodes.\u003c/p>"
    },
    {
      "heading": "Candidate windows by unit",
      "html": "\u003cp>Use the list as a set of prompts. Every number is left out on purpose, because it depends on your materials and chemistry.\u003c/p>\u003ctable>\u003ccaption>Starting points for a refinery list\u003c/caption>\u003cthead>\u003ctr>\u003cth>Area\u003c/th>\u003cth>Variables to consider\u003c/th>\u003cth>Mechanism behind them\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Crude unit overhead\u003c/td>\u003ctd>Water pH, chloride, iron, wash and inhibitor flow, tower top temperature against salt point\u003c/td>\u003ctd>Hydrochloric acid corrosion, salt deposits\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hot crude and vacuum circuits\u003c/td>\u003ctd>Metal temperature, total sulfur, acid number, velocity\u003c/td>\u003ctd>Sulfidation, naphthenic acid corrosion\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reactor feed and effluent, hot end\u003c/td>\u003ctd>Temperature, hydrogen partial pressure\u003c/td>\u003ctd>High-temperature hydrogen attack\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Amine unit\u003c/td>\u003ctd>Rich and lean loading, heat-stable salts, reboiler temperature, line velocity\u003c/td>\u003ctd>Amine corrosion and cracking\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Sour water stripper overhead\u003c/td>\u003ctd>Reflux strength, velocity, temperature\u003c/td>\u003ctd>Ammonium bisulfide corrosion\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fired heaters\u003c/td>\u003ctd>Tube metal temperature, firing balance, pass flow\u003c/td>\u003ctd>Creep, coking, oxidation\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A completed \u003ca href=\"/blog/damage-mechanism-review-dmr-step-by-step\">damage mechanism review\u003c/a> should supply this list for your unit. If it does not exist, start there. Windows written without it tend to follow whatever instruments happen to be installed.\u003c/p>"
    },
    {
      "heading": "What to do on the day a limit is broken",
      "html": "\u003cp>Write the reaction before you need it. For each window, a single card should name the action, the time allowed, the person told and the follow-up check.\u003c/p>\u003col>\u003cli>Confirm the reading. Check the instrument, the sample or a second tag. Do not assume a bad signal because the news is unwelcome.\u003c/li>\u003cli>Bring the variable back, using the action on the card.\u003c/li>\u003cli>Record start, end, peak value and average value outside the limit.\u003c/li>\u003cli>List the circuits exposed, including bypasses.\u003c/li>\u003cli>Estimate the metal or life used, with the assumption stated.\u003c/li>\u003cli>Decide whether to inspect, where, by what method and by when.\u003c/li>\u003cli>Update the interval or record why it stands.\u003c/li>\u003cli>Look for the cause. A third repeat means the limit, the equipment or the feed plan is wrong.\u003c/li>\u003c/ol>\u003cp>Step seven is the one most often missed. The authorized inspector and the RBI analyst should see the exceedance record without asking for it.\u003c/p>"
    },
    {
      "heading": "Mistakes that empty the program of value",
      "html": "\u003cul>\u003cli>\u003cstrong>Limits set to match present operation.\u003c/strong> The unit runs hot, so the window is widened. That is a change to the inspection basis and needs a management of change review.\u003c/li>\u003cli>\u003cstrong>Averages.\u003c/strong> A daily mean hides four bad hours each night. Store the time above the limit.\u003c/li>\u003cli>\u003cstrong>A thermocouple in the wrong place.\u003c/strong> A reading in the bulk stream does not show a cold wall where salt settles.\u003c/li>\u003cli>\u003cstrong>Monthly samples for a fast mechanism.\u003c/strong> If damage takes days, a sample every 30 days is history, not control.\u003c/li>\u003cli>\u003cstrong>Alarms without a reason.\u003c/strong> Operators respect a limit when the display says what it protects.\u003c/li>\u003cli>\u003cstrong>No route for good news.\u003c/strong> A year of clean operation, with readings to match, is evidence that may support the planned interval.\u003c/li>\u003c/ul>\u003cp>Software can count exceedances and total the hours. It cannot tell whether the corrosion rate typed in for the out-of-window condition was sensible. That rate is an engineering input with a name against it.\u003c/p>"
    },
    {
      "heading": "Changing a limit without losing the reasoning",
      "html": "\u003cp>Sooner or later production will ask for a wider window. The request may be sound. Handle it as a change to the inspection basis, and answer five points in writing before the number moves.\u003c/p>\u003col>\u003cli>Which mechanism does this limit control, and which circuits share it?\u003c/li>\u003cli>What rate or probability of cracking is expected at the new value, and where does that figure come from?\u003c/li>\u003cli>Which existing inspection results support it?\u003c/li>\u003cli>Which intervals, monitoring points and risk rankings change as a result?\u003c/li>\u003cli>What reading, at what date, would show that the decision was wrong?\u003c/li>\u003c/ol>\u003cp>The fifth answer is the most valuable, because it turns an opinion into a test. Give a trial period an end date, and return to the old limit if nobody has collected the evidence by then.\u003c/p>"
    },
    {
      "heading": "Reviewing the list",
      "html": "\u003cp>Go through the windows once a year with operations, and whenever feed, catalyst, metallurgy or chemistry changes. Ask for three numbers: windows never exceeded, windows exceeded every month, and exceedances with no recorded assessment. The first group may hold dead limits. The second may be set wrongly. The third shows whether anyone uses the system. The page on \u003ca href=\"/blog/measuring-asset-integrity-kpis-that-actually-matter\">integrity indicators\u003c/a> shows how to report them.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How many IOWs should a refinery unit have?",
      "a": "Enough to cover each mechanism that depends on operation, and no more. Start from the mechanism table, not from the tag list. A handful of critical limits and a longer set of standard and informational ones is a workable shape. If operators cannot say what a limit protects, remove it or explain it."
    },
    {
      "q": "Does OSHA require integrity operating windows by name?",
      "a": "The federal process safety standard does not use the term. It does require safe limits and consequences of deviation in the process safety information, and operating limits in the operating procedures. RP 584 is one recognized way to handle limits that affect equipment condition. State rules can go further."
    },
    {
      "q": "Who owns the IOW list?",
      "a": "One named person, usually the corrosion or process engineer for the unit. Operations owns the response to urgent limits. Inspection owns the reaction in the inspection plan. Changing any limit should pass through management of change with all three involved."
    },
    {
      "q": "Can an IOW replace thickness readings?",
      "a": "No. A window controls the assumed cause of damage, while a reading shows the effect. If the readings and the windows disagree, believe the metal first and look for an exposure or a mechanism that the list left out."
    },
    {
      "q": "Should a short exceedance always trigger an inspection?",
      "a": "Not always. Estimate what it used up. A brief excursion above a standard thinning limit may cost very little. For a mechanism that cracks steel, even a short exposure can justify an inspection at the next chance. Record the reasoning either way."
    },
    {
      "q": "What if the variable cannot be measured online?",
      "a": "Use a laboratory sample, a calculated tag or a related variable, and state the uncertainty. Set the sampling frequency from the speed of damage. If no measure is practical, treat the condition as present and let inspection carry the load."
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://asset-integrity-hub.vercel.app/blog/integrity-operating-windows-ow-best-practices-refineries" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://asset-integrity-hub.vercel.app/blog/integrity-operating-windows-ow-best-practices-refineries", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
