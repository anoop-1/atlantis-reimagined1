// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "coating-inspection-guide",
  "path": "/inspections/dew-point-vs-substrate-temp-painting-decision-rule",
  "title": "Dew Point vs Steel Temperature: When Painting Can Start",
  "description": "How to decide if steel is dry enough to paint: the 5°F (3°C) margin, worked dew point tables, falling evening temperatures and what to log each time.",
  "h1": "Dew point and steel temperature: the go or no-go rule for painting",
  "summary": "Paint only when the steel is at least 5°F (3°C) warmer than the dew point, and stays so through blasting, application and early cure. Measure the coldest steel, not the air. Check the product’s own temperature and humidity limits too. If the margin is shrinking as the day cools, stop before it reaches the limit.",
  "offer": "inspection",
  "handoff": "Ask for outside inspection when work must run overnight, in enclosed tanks or near the climate limits, and nobody independent is logging conditions. Share the product data sheets, the planned shift times and the heating or drying arrangement.",
  "sections": [
    {
      "heading": "The decision at the start of the shift",
      "html": "\u003cp>Dew point is the temperature at which air can no longer hold its moisture. Steel at or below that temperature gets wet, often as a film too thin to notice. Paint over it and the coating bonds to water.\u003c/p>\u003cp>The usual rule asks for steel at least 5°F (3°C) above the dew point. Guidance from the gauge maker DeFelsko links that margin to ASTM D3276 and ISO 8502-4. A NASA coating standard for launch structures asks for the same margin and adds that the steel temperature should be rising.\u003c/p>\u003ctable>\u003ccaption>Start-of-shift decision\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Yes\u003c/th>\u003cth>No\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Is the coldest steel at least 5°F (3°C) above dew point?\u003c/td>\u003ctd>Next question\u003c/td>\u003ctd>Do not blast to final grade or paint\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Will it stay there until the film has set?\u003c/td>\u003ctd>Next question\u003c/td>\u003ctd>Shorten the area, heat, dry the air, or wait\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Are air, steel and paint inside the data sheet limits?\u003c/td>\u003ctd>Next question\u003c/td>\u003ctd>Hold and tell the coating supplier\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Is relative humidity inside the product range?\u003c/td>\u003ctd>Record and release\u003c/td>\u003ctd>Hold; some products need less, some need more\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Why three degrees and not zero",
      "html": "\u003cp>In a perfect world, steel half a degree above dew point would stay dry. Site readings are not that good. The margin covers several things at once.\u003c/p>\u003cul>\u003cli>\u003cstrong>Instrument error.\u003c/strong> The same guidance shows that a one-degree error on each thermometer of a wet-and-dry pair near 75°F can shift calculated humidity by almost nine points.\u003c/li>\u003cli>\u003cstrong>Evaporating solvent.\u003c/strong> It takes heat from the surface and cools it.\u003c/li>\u003cli>\u003cstrong>Cold paint or cold air from the blast nozzle.\u003c/strong> Either can chill the steel after the reading was taken.\u003c/li>\u003cli>\u003cstrong>Places nobody measured.\u003c/strong> The back of a flange or the plate next to cold liquid may be cooler than the spot under the probe.\u003c/li>\u003c/ul>\u003cp>The margin is a safety allowance, so spending it on purpose defeats it. A reading of 5.1°F above dew point at sunset is not a comfortable pass.\u003c/p>"
    },
    {
      "heading": "Dew point figures to check your meter against",
      "html": "\u003cp>The table was calculated with the Magnus formula, a standard approximation for dew point over water. Use it to spot a faulty meter, not to replace one.\u003c/p>\u003ctable>\u003ccaption>Dew point and lowest steel temperature with a 3°C margin\u003c/caption>\u003cthead>\u003ctr>\u003cth>Air\u003c/th>\u003cth>Relative humidity\u003c/th>\u003cth>Dew point\u003c/th>\u003cth>Steel must be at least\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>10°C (50°F)\u003c/td>\u003ctd>85%\u003c/td>\u003ctd>7.6°C\u003c/td>\u003ctd>10.6°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>20°C (68°F)\u003c/td>\u003ctd>50%\u003c/td>\u003ctd>9.3°C\u003c/td>\u003ctd>12.3°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>20°C (68°F)\u003c/td>\u003ctd>70%\u003c/td>\u003ctd>14.4°C\u003c/td>\u003ctd>17.4°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>20°C (68°F)\u003c/td>\u003ctd>80%\u003c/td>\u003ctd>16.4°C\u003c/td>\u003ctd>19.4°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>20°C (68°F)\u003c/td>\u003ctd>85%\u003c/td>\u003ctd>17.4°C\u003c/td>\u003ctd>20.4°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>30°C (86°F)\u003c/td>\u003ctd>70%\u003c/td>\u003ctd>23.9°C\u003c/td>\u003ctd>26.9°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>30°C (86°F)\u003c/td>\u003ctd>85%\u003c/td>\u003ctd>27.2°C\u003c/td>\u003ctd>30.2°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>35°C (95°F)\u003c/td>\u003ctd>70%\u003c/td>\u003ctd>28.7°C\u003c/td>\u003ctd>31.7°C\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Look at the rows with 85% humidity. Many specifications allow painting up to 85%. Yet at that humidity, steel at the same temperature as the air fails the 3°C rule in all three rows. The two limits are separate, and the stricter one governs. With steel at air temperature, the margin runs out at roughly 82 to 83% humidity.\u003c/p>"
    },
    {
      "heading": "Taking the three readings properly",
      "html": "\u003ch3>Air temperature and humidity\u003c/h3>\u003cp>Measure beside the work, out of direct sun and away from heaters. With a sling psychrometer, whirl it until the wet bulb stops falling, then read the wet bulb first. Iowa’s highway department describes two to three turns a second for about a minute and a half. Its example has a dry bulb of 71°F and a wet bulb of 64°F, giving a dew point of 60°F. The steel must then be at least 65°F.\u003c/p>\u003cp>Near or below freezing, the wet bulb becomes unreliable. Use an electronic meter rated for the cold.\u003c/p>\u003ch3>Steel temperature\u003c/h3>\u003cp>A magnetic dial thermometer needs a few minutes to settle. A contact probe is quicker. An infrared gun reads an average over a spot that grows with distance, and shiny blasted steel can fool it, so check it against a contact reading.\u003c/p>\u003ch3>Where to put the probe\u003c/h3>\u003cp>Look for the coldest steel in the area to be coated. That is often the shaded side, the bottom plate, thick sections that warm slowly, and any wall with cold liquid behind it.\u003c/p>"
    },
    {
      "heading": "Example: an evening that looked fine at four o’clock",
      "html": "\u003cp>\u003cstrong>Example.\u003c/strong> These readings are invented to show the pattern. A crew wants to spray the shaded side of a vessel. The two-pack epoxy needs several hours to set.\u003c/p>\u003ctable>\u003ccaption>Example log, shaded side\u003c/caption>\u003cthead>\u003ctr>\u003cth>Time\u003c/th>\u003cth>Air\u003c/th>\u003cth>Humidity\u003c/th>\u003cth>Dew point\u003c/th>\u003cth>Steel\u003c/th>\u003cth>Margin\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>16:00\u003c/td>\u003ctd>25°C\u003c/td>\u003ctd>60%\u003c/td>\u003ctd>16.7°C\u003c/td>\u003ctd>23.0°C\u003c/td>\u003ctd>6.3°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>18:00\u003c/td>\u003ctd>20°C\u003c/td>\u003ctd>80%\u003c/td>\u003ctd>16.4°C\u003c/td>\u003ctd>20.0°C\u003c/td>\u003ctd>3.6°C\u003c/td>\u003c/tr>\u003ctr>\u003ctd>20:00\u003c/td>\u003ctd>18°C\u003c/td>\u003ctd>80%\u003c/td>\u003ctd>14.5°C\u003c/td>\u003ctd>16.5°C\u003c/td>\u003ctd>2.0°C\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>At four o’clock the margin is wide. Two hours later it still passes, though only just. By eight it has failed, with paint applied at six still soft. Notice that dew point barely moved in the first two hours. The steel did the falling.\u003c/p>\u003cp>The right call was made by looking at the trend. Either spray a smaller area by late afternoon, or heat and enclose the vessel so the steel stays warm until the film has set. NASA’s wording, that the temperature should be rising, points to the same lesson. Morning work has the opposite pattern: the air warms and gains moisture while thick steel is still cold from the night.\u003c/p>"
    },
    {
      "heading": "Cold contents, thick plate and closed tanks",
      "html": "\u003cp>Some surfaces never follow the air. A tank wall below the liquid line sits close to product temperature all day. Thick flanges and ship frames warm slowly after a cold night, so a humid morning breeze can wet them hours after sunrise.\u003c/p>\u003ch3>Example: painting the outside of a tank that is still in use\u003c/h3>\u003cp>Liquid in the tank is at 13°C. Air is at 25°C with 60% relative humidity, which gives a dew point near 16.7°C. The wall below the liquid line will sweat, and no change to the paint will alter that. To hold a 3°C margin on 13°C steel, the dew point must fall to 10°C. At 25°C air temperature that means about 39% humidity. The choices are to lower the liquid level, enclose and dry the area, or wait for drier weather. All figures are illustrative.\u003c/p>\u003ch3>Inside a lining job\u003c/h3>\u003cp>Dehumidified air is normally kept running from the final blast until the lining has cured enough. Place loggers where the air is worst, not beside the supply duct. Good spots are the floor-to-shell corner, behind internal frames, and the point farthest from the inlet. Log overnight as well. A generator that stops at two in the morning can leave dry-looking steel with new rust and nobody to explain it.\u003c/p>\u003cul>\u003cli>Read the steel on the shaded and sunny sides of the shell.\u003c/li>\u003cli>Check the floor separately, because the ground keeps it cool.\u003c/li>\u003cli>After any stoppage, inspect the blast again before mixing.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Limits that sit beside the dew point rule",
      "html": "\u003cp>Passing the margin does not release the job by itself. The product data sheet may be tighter. These are common figures from published guidance, and the sheet for the actual product wins.\u003c/p>\u003ctable>\u003ccaption>Other climate limits to check\u003c/caption>\u003cthead>\u003ctr>\u003cth>Condition\u003c/th>\u003cth>Common figure\u003c/th>\u003cth>Why it matters\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Lowest surface temperature, conventional two-pack coatings\u003c/td>\u003ctd>About 50°F (10°C)\u003c/td>\u003ctd>Below this, cure slows or stops\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Lowest surface temperature, many other coatings\u003c/td>\u003ctd>About 40°F (5°C)\u003c/td>\u003ctd>Poor film formation\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Highest surface temperature\u003c/td>\u003ctd>Often about 125°F (50°C)\u003c/td>\u003ctd>Dry spray, solvent trapped, pinholes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Highest relative humidity\u003c/td>\u003ctd>Often 85%\u003c/td>\u003ctd>Flash rust, slow drying, haze on some epoxies\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Solvent-based inorganic zinc, NASA example\u003c/td>\u003ctd>Not below 40% humidity\u003c/td>\u003ctd>The coating needs moisture to cure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Wind while spraying, NASA example\u003c/td>\u003ctd>Not above 15 mph (25 km/h)\u003c/td>\u003ctd>Overspray and dry film\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Inorganic zinc catches people out. Dry air that is ideal for an epoxy can leave a zinc coat uncured. On such jobs, humidity has a lower limit as well as an upper one.\u003c/p>"
    },
    {
      "heading": "How often to measure, and who can stop work",
      "html": "\u003cp>Four-hour intervals are a common starting point. Shorten that when weather is changing, when the margin is under about 5°C, or when work moves to a new face. Take one set before final blasting, one immediately before mixing paint, and others during application and early cure.\u003c/p>\u003cp>Settle the authority to stop beforehand. A useful site rule names two levels: a warning level where the crew stops opening new kits, and a stop level where spraying ends. \u003cstrong>Example:\u003c/strong> warn at 4.5°C, stop at 3°C. A written warning level avoids an argument with a full spray pot waiting.\u003c/p>"
    },
    {
      "heading": "If the margin was lost",
      "html": "\u003ch3>Before paint went on\u003c/h3>\u003cp>Blasted steel that has been wet needs a fresh look even after it dries. Flash rust or staining may put it outside the specified cleanliness. Sweep blast or re-clean as the specification requires, then inspect again. The article on \u003ca href=\"/inspections/ssp-sp10-vs-sp5-blast-profile-decisions\">near-white and white metal blasting\u003c/a> covers that judgement.\u003c/p>\u003ch3>After paint went on\u003c/h3>\u003cp>Mark the boundary of the area coated while the margin was short. Photograph the surface for haze, water spots, craters or loss of gloss. Report it and ask the coating manufacturer in writing what checks would support acceptance. Those may include a cure test, a pull-off adhesion test on an agreed area, or removal. The inspector reports the facts, and the owner’s representative decides whether the area stays.\u003c/p>"
    },
    {
      "heading": "Checking the instruments themselves",
      "html": "\u003cp>A dew point meter that is wrong by two degrees uses up most of the margin without telling anyone. A few minutes of comparison at the start of a job is worth the time.\u003c/p>\u003ctable>\u003ccaption>Simple checks before trusting a reading\u003c/caption>\u003cthead>\u003ctr>\u003cth>Instrument\u003c/th>\u003cth>What goes wrong\u003c/th>\u003cth>Quick check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Sling psychrometer\u003c/td>\u003ctd>Dirty or dry wick, too little airflow\u003c/td>\u003ctd>Fit a clean wick, wet it with distilled water, and spin until two readings agree\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Electronic humidity probe\u003c/td>\u003ctd>Drift, solvent exposure, no time to settle after leaving a warm van\u003c/td>\u003ctd>Compare with a second meter in the same air after both have settled\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic surface thermometer\u003c/td>\u003ctd>Slow response, poor contact on rough steel\u003c/td>\u003ctd>Leave it several minutes and tap it before reading\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Infrared thermometer\u003c/td>\u003ctd>Low readings or reflections from bright blasted steel\u003c/td>\u003ctd>Compare against a contact probe on the same spot\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Charts and calculators also have to match the units used. \u003cstrong>Example in Fahrenheit:\u003c/strong> air at 77°F and 60% humidity gives a dew point of about 62°F. The steel must then read at least 67°F under a five-degree rule. If the thermometer shows 68°F and its stated accuracy is ±2°F, the true margin could be only four degrees. That is a reason to wait or take a better reading.\u003c/p>"
    },
    {
      "heading": "A log that proves the decision",
      "html": "\u003cp>For each set, write the time, exact place, dry bulb, wet bulb or humidity, dew point, steel temperature, margin and product being applied. Add instrument serial numbers and the name of the person reading.\u003c/p>\u003cp>Then add one line about what was decided. “Margin 3.4°C and falling, stopped mixing at 18:15” is worth more than a page of figures with no action. Keep readings from cure too, since the film is still at risk after the crew has gone home. The guide to \u003ca href=\"/guides/coating-hold-point-evidence-and-open-observations\">hold point evidence\u003c/a> shows how to tie these readings to a release.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Is it 5°F or 3°C? They are not the same.",
      "a": "5°F is about 2.8°C, so 3°C is slightly stricter. Use the unit in the contract and do not convert back and forth in the log."
    },
    {
      "q": "Can painting continue above 85% relative humidity?",
      "a": "Only if the specification and the product data sheet allow it. Some moisture-tolerant products do. The steel still has to meet the dew point margin unless the manufacturer states otherwise in writing."
    },
    {
      "q": "Does the rule apply to blasting as well?",
      "a": "Yes for the final blast before coating. Condensation on fresh steel causes flash rust. Rough cleaning that will be blasted again is less sensitive."
    },
    {
      "q": "Will heating the steel fix the problem?",
      "a": "It can, if the heat is even and clean. Direct-fired heaters add water vapour and sometimes soot. Dehumidified air or indirect heat is usually safer in enclosed spaces."
    },
    {
      "q": "Can I use a weather app for dew point?",
      "a": "No. It reports a station some distance away. Conditions inside a tank or under a deck can be quite different, and the app cannot tell you the steel temperature."
    },
    {
      "q": "How long after painting do the readings still matter?",
      "a": "Until the film has reached the stage the data sheet calls safe from moisture. That depends on product and temperature, so take the time from the sheet."
    }
  ],
  "related": [
    "/inspections/ssp-sp10-vs-sp5-blast-profile-decisions",
    "/guides/coating-hold-point-evidence-and-open-observations",
    "/blog/coating-inspection-records-that-survive-a-warranty-dispute"
  ],
  "references": [
    {
      "label": "DeFelsko: measuring environmental conditions for coating work",
      "url": "https://defelsko.com/resources/measuring-environmental-conditions"
    },
    {
      "label": "Iowa DOT Instructional Memorandum 378: dew point and steel temperature",
      "url": "https://ia.iowadot.gov/erl/archiveoct2019/IM/content/378.htm"
    },
    {
      "label": "NASA-STD-5008B: protective coating of carbon steel at launch facilities",
      "url": "https://standards.nasa.gov/sites/default/files/standards/NASA/B-w/CHANGE-2/2/2024-09-30-NASA-STD-5008B-w-Change-2-Final-Revalidation.pdf"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://coating-inspection-guide.vercel.app/inspections/dew-point-vs-substrate-temp-painting-decision-rule" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://coating-inspection-guide.vercel.app/inspections/dew-point-vs-substrate-temp-painting-decision-rule", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
