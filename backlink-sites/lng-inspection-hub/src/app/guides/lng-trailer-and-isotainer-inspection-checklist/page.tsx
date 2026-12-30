// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "lng-inspection-hub",
  "path": "/guides/lng-trailer-and-isotainer-inspection-checklist",
  "title": "LNG Trailer and ISO Tank Inspection Checklist, MC 338 and UN",
  "description": "LNG trailer and ISO tank checklist: which US test dates apply to MC 338 and UN portable tanks, a gate check, vacuum loss signs and worked holding time sums.",
  "h1": "LNG trailer and ISO tank container inspection checklist",
  "summary": "Identify the tank type from its plate before checking any date. In the US, an MC 338 LNG trailer needs an external visual inspection every year and a pressure test every five years. A UN portable tank follows a 2.5-year and five-year cycle. At the gate, look for frost, valve leaks, pressure rise and a working remote shutoff.",
  "offer": "erp",
  "handoff": "Get a registered inspector or approval agency involved when a test date has passed, the outer jacket is dented, or vacuum loss is suspected. For fleets, a shared register of plates, due dates and holding time results prevents most missed tests.",
  "faq": [
    {
      "q": "How often does an MC 338 LNG trailer need inspection?",
      "a": "In the US, the external visual inspection is yearly and the pressure test is every five years. Damage, leakage or a long period out of service can bring an inspection forward. Check the current text of 49 CFR 180.407."
    },
    {
      "q": "Does an MC 338 need an annual leakage test?",
      "a": "The compliance table in 180.407 excludes MC 338 from the general leakage row, and the Oregon roadside guide marks it as not applicable. A site or carrier may still require its own leak check."
    },
    {
      "q": "What test dates apply to an LNG ISO tank?",
      "a": "A UN portable tank has an intermediate inspection at about 2.5 years and a fuller one at five years. Tanks for refrigerated liquefied gases have special provisions, so read the approval certificate as well as 49 CFR 180.605."
    },
    {
      "q": "Does frost on the jacket always mean vacuum loss?",
      "a": "No. A small, stable patch at a pipe exit or support can be normal for that unit. Growth, a new location, or frost with a faster pressure rise points to a real insulation problem."
    },
    {
      "q": "Can ultrasonic testing measure the inner tank from outside?",
      "a": "No. Sound does not cross the vacuum space, so readings on the jacket describe the jacket only. Inner tank condition is judged from pressure tests, leak tests and holding time."
    },
    {
      "q": "Can a tank with an expired test date be loaded?",
      "a": "Under US rules, a specification cargo tank with an overdue test may not be filled and offered until the test is passed. Send it empty to a registered facility and record the reason for refusal."
    }
  ],
  "related": [
    "/guides",
    "/guides/lng-loading-arm-inspection-program",
    "/safety"
  ],
  "references": [
    {
      "label": "49 CFR 180.407, test and inspection of cargo tanks",
      "url": "https://www.law.cornell.edu/cfr/text/49/180.407"
    },
    {
      "label": "49 CFR 180.605, periodic testing of portable tanks",
      "url": "https://www.law.cornell.edu/cfr/text/49/180.605"
    },
    {
      "label": "Oregon DOT: MC 338 roadside inspection procedure",
      "url": "https://www.oregon.gov/odot/MCT/Roadside_Inspector_Documents/Inspection-Procedure_MC338.pdf"
    },
    {
      "label": "49 CFR 173.318, cryogenic liquids in cargo tanks",
      "url": "https://www.law.cornell.edu/cfr/text/49/173.318"
    },
    {
      "label": "49 CFR 193.2621, testing transfer hoses",
      "url": "https://www.law.cornell.edu/cfr/text/49/193.2621"
    }
  ],
  "sections": [
    {
      "heading": "Read the plate first",
      "html": "\u003cp>This checklist is for the person at an LNG loading bay, or the fleet manager behind them, who must say yes or no to a tank that has just arrived. Two units can look alike from the ground and still sit under different rules. The plate settles it.\u003c/p>\n\u003ctable>\u003ccaption>Two tank types, two rule sets in the United States\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>MC 338 cargo tank trailer\u003c/th>\u003cth>UN portable tank in an ISO frame\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Main retest rule\u003c/td>\u003ctd>49 CFR 180.407\u003c/td>\u003ctd>49 CFR 180.605\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Yearly inspection\u003c/td>\u003ctd>External visual, every 12 months\u003c/td>\u003ctd>No yearly item in the periodic cycle; checks before each filling still apply\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Intermediate inspection\u003c/td>\u003ctd>None listed\u003c/td>\u003ctd>Every 2.5 years\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pressure test\u003c/td>\u003ctd>Every 5 years\u003c/td>\u003ctd>Part of the 5-year inspection, with special provisions for refrigerated gas tanks\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Who signs\u003c/td>\u003ctd>A registered inspector or tester\u003c/td>\u003ctd>An approval agency witness, as the rule requires\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Extra frame check\u003c/td>\u003ctd>King pin, landing gear, suspension, rear protection\u003c/td>\u003ctd>Corner castings, frame welds, container safety plate\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>The 12-month and 5-year entries for MC 338 match a roadside inspection guide issued by the Oregon Department of Transportation, which shows leakage and internal visual tests as not applicable to this tank type. An older fleet checklist that asks for an annual “K” leakage test on every cargo tank has probably been copied from another specification.\u003c/p>\n\u003cp>Outside the US, road tankers and tank containers fall under ADR, the IMDG Code or national rules. Use the approval plate and certificate to find the right one.\u003c/p>"
    },
    {
      "heading": "How the tank is built, and why it hides damage",
      "html": "\u003cp>An LNG road tank is a vessel inside a vessel. The inner tank, usually stainless steel, holds the liquid. Around it is insulation in a high vacuum, closed by an outer jacket. Low-conductivity supports hold the inner tank in place, and all pipes cross the vacuum space before leaving through a cabinet at the rear or side.\u003c/p>\n\u003cp>This layout protects the inner tank and also hides it. An inspector sees the jacket, the piping and the instruments, but not the inner shell. Damage has to be read from its effects: heat getting in, pressure rising too fast, frost where the jacket should be at air temperature.\u003c/p>\n\u003cp>The main ways these units go wrong are:\u003c/p>\n\u003cul>\n\u003cli>\u003cstrong>Vacuum loss\u003c/strong>, through a weld leak, a damaged pump-out port or slow gas release from the insulation.\u003c/li>\n\u003cli>\u003cstrong>Support damage\u003c/strong>, after a hard coupling, rail shunt or rollover, often with an unmarked jacket.\u003c/li>\n\u003cli>\u003cstrong>Piping fatigue\u003c/strong>, where pipes leave the jacket and shake on every journey.\u003c/li>\n\u003cli>\u003cstrong>Valve and seal wear\u003c/strong>, from cold cycling several times a week.\u003c/li>\n\u003cli>\u003cstrong>Frame and running gear wear\u003c/strong>, the same as on any heavy trailer, made worse by the high centre of gravity.\u003c/li>\n\u003c/ul>"
    },
    {
      "heading": "Gate check: ten points before loading",
      "html": "\u003cp>The list takes a trained person a few minutes. A “no” at points 1 to 6 stops loading until a responsible person has cleared it.\u003c/p>\n\u003ctable>\u003ccaption>Arrival checklist\u003c/caption>\u003cthead>\u003ctr>\u003cth>No.\u003c/th>\u003cth>Check\u003c/th>\u003cth>Stop if\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>1\u003c/td>\u003ctd>Specification plate legible and tank type accepted at this bay\u003c/td>\u003ctd>Plate missing, painted over or not matching the papers\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>2\u003c/td>\u003ctd>Test markings show month, year and test type, still in date\u003c/td>\u003ctd>Any required test has expired\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>3\u003c/td>\u003ctd>Frost or sweating on the outer jacket\u003c/td>\u003ctd>A patch is present away from the piping exit\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>4\u003c/td>\u003ctd>Tank pressure compared with the driver’s last log entry\u003c/td>\u003ctd>Rise is faster than the unit’s normal pattern\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>5\u003c/td>\u003ctd>Relief valve outlets clear, caps fitted, no ice plug\u003c/td>\u003ctd>Outlet blocked, or valve weeping\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>6\u003c/td>\u003ctd>Remote shutoff controls reachable and working\u003c/td>\u003ctd>Internal or external stop valve does not close\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>7\u003c/td>\u003ctd>Previous cargo and tank temperature\u003c/td>\u003ctd>Cargo is unknown, or tank is warm when a cold one was booked\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>8\u003c/td>\u003ctd>Coupling face, gasket and cap\u003c/td>\u003ctd>Scored face or wrong gasket\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>9\u003c/td>\u003ctd>Fresh dents, scrapes, rear bumper and cabinet door\u003c/td>\u003ctd>Damage is not in the inspection file\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>10\u003c/td>\u003ctd>Earth bond, wheel chocks, placards\u003c/td>\u003ctd>Bond reading fails or placards are wrong\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>Point 6 depends on size. The Oregon guide notes one remote control for MC 338 tanks up to 3,500 gallons and two for larger ones. Try each control rather than accepting the driver’s word, because a cable that is never pulled tends to seize.\u003c/p>\n\u003cp>US rule text at 180.407 also says that a tank with an overdue test may not be filled and offered for transport until it has passed. A tank filled before the due date is a separate question for the carrier’s compliance officer, not the loading operator.\u003c/p>"
    },
    {
      "heading": "Holding time: the number that shows insulation health",
      "html": "\u003cp>Holding time is how long the tank can keep its liquid before heat raises the pressure to the relief valve setting. Each MC 338 for flammable cryogenic liquid has a rated value and a marked one-way travel time under 49 CFR 173.318. Real holding time falls as vacuum decays, so the trend matters more than one reading.\u003c/p>\n\u003ch3>Example: a rough estimate from two pressure readings\u003c/h3>\n\u003cp>All figures here are illustrative. A trailer stands full at 10 psig and reads 22 psig after 24 hours. The rise is 12 ÷ 24 = 0.5 psi per hour. The relief valve is set at 70 psig, so 60 psi was available at the start. At a constant rate, that gives 60 ÷ 0.5 = 120 hours.\u003c/p>\n\u003ctable>\u003ccaption>The same trailer over three years, at similar fill and weather\u003c/caption>\u003cthead>\u003ctr>\u003cth>Check\u003c/th>\u003cth>Rise in 24 h\u003c/th>\u003cth>Rate\u003c/th>\u003cth>Rough time from 10 to 70 psig\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>Year 1\u003c/td>\u003ctd>7.2 psi\u003c/td>\u003ctd>0.30 psi/h\u003c/td>\u003ctd>200 h\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Year 2\u003c/td>\u003ctd>8.4 psi\u003c/td>\u003ctd>0.35 psi/h\u003c/td>\u003ctd>171 h\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Year 3\u003c/td>\u003ctd>12.0 psi\u003c/td>\u003ctd>0.50 psi/h\u003c/td>\u003ctd>120 h\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>The step from year 2 to year 3 is the warning. The straight-line sum is only a screening tool: pressure does not rise evenly, still liquid forms warm layers on top, and a part-full tank behaves differently. It does not replace the regulatory method. Section 173.318 asks for the actual holding time to be worked out after each shipment of flammable cryogenic liquid. If the adjusted figure falls below 90 per cent of the marked rating, the tank may not be refilled with such a liquid until it is restored or re-marked. Use it to pick which trailers go to the workshop for a vacuum reading.\u003c/p>\n\u003cp>Never compare a parked reading with one taken after driving. Movement mixes the liquid and can drop the pressure quickly, which makes a poor tank look healthy.\u003c/p>"
    },
    {
      "heading": "Vacuum loss and jacket damage",
      "html": "\u003cp>Frost on the jacket is the plainest sign. Its shape helps. A small spot at a support or pipe exit may be a normal cold bridge, and older photographs will show it. A growing patch on open shell suggests lost vacuum or shifted insulation. Frost over the whole jacket with rapid pressure rise is an emergency: move people away, call the carrier and follow the site plan.\u003c/p>\n\u003cp>Do not remove the vacuum port cover to “have a look”. Opening it ruins the vacuum, and the relief plate on the jacket is a safety device. A vacuum gauge reading should be taken by a workshop with the right fitting, and recorded with the tank’s temperature. Cold and warm readings on one unit can differ by a wide margin.\u003c/p>\n\u003cp>For a dent, record length, depth and distance from the nearest ring or support. Then ask what lies behind it. A shallow dent on open shell may be cosmetic. The same dent over a support pad may have loaded the inner tank. Ultrasonic testing from outside reads only the jacket thickness, since the vacuum stops sound from reaching the inner shell. If inner damage is suspected, a pressure test and helium leak test by a qualified repair shop give better evidence.\u003c/p>"
    },
    {
      "heading": "The five-year test on an MC 338",
      "html": "\u003cp>At the five-year point, 180.407 sets the test pressure at 1.25 times the maximum allowable working pressure, or the re-rated pressure if that applies. For a tank marked 70 psig, that is 70 × 1.25 = 87.5 psig. The rule gives a minimum hold of ten minutes for a water test and five minutes for a gas test, with soap solution on the joints.\u003c/p>\n\u003cp>Water in an LNG tank is a serious nuisance, since any left behind will freeze in valves. A gas test avoids that but stores far more energy, so it needs an exclusion zone, a controlled pressure rise in steps and nobody close to the tank during the climb. The decision belongs to the test facility’s written procedure.\u003c/p>\n\u003cp>Before the visit, agree on the following:\u003c/p>\n\u003cul>\n\u003cli>who empties, purges and warms the tank, and what gas reading proves it safe;\u003c/li>\n\u003cli>removal of pressure relief valves for separate testing, with as-found results asked for;\u003c/li>\n\u003cli>which gaskets and valve seats will be renewed while the unit is down;\u003c/li>\n\u003cli>how cleanliness and dryness are proved if the tank is opened;\u003c/li>\n\u003cli>a vacuum reading before and after the test.\u003c/li>\n\u003c/ul>\n\u003cp>Test dates also come early after certain events. Damage, leakage, or a year or more out of hazardous materials service all call for inspection or test before the tank goes back to work. For the year out of service, the rule names a pressure test.\u003c/p>"
    },
    {
      "heading": "The 2.5-year and five-year cycle for ISO tanks",
      "html": "\u003cp>Under 49 CFR 180.605, a UN portable tank gets an intermediate inspection about every 2.5 years. It includes inside and outside examination, a leakproofness test and a check that the service equipment works. For some tanks holding a refrigerated gas, the inside examination can be waived, because the insulated design does not allow it. The five-year inspection adds the pressure test and relief device tests, again with set exceptions for refrigerated gases.\u003c/p>\n\u003cp>For illustration, take a tank with an initial inspection in March 2024. The 2.5-year date falls in September 2026 and the five-year date in March 2029. The next intermediate is due in September 2031. Put all three in the register on day one. Fleets that enter only the next date lose the pattern when a unit is sold or leased.\u003c/p>\n\u003cp>An exceptional inspection is needed after damage, corrosion or a leak, whatever the calendar says. The ISO frame brings its own duties. Look at the bottom corner castings, the welds where saddles meet the frame, and cracks in the walkway brackets. A magnetic particle or dye penetrant check on the saddle ends is worthwhile when paint is cracked along the weld toe.\u003c/p>\n\u003cp>A container lifted by a crane with one twistlock still engaged may show little at the frame, yet strain the tank supports. Ask for the handling report and treat it as damage until checked.\u003c/p>"
    },
    {
      "heading": "Piping cabinet: where most leaks are found",
      "html": "\u003cp>Open the cabinet with a gas detector running and stand to one side. Look first for frost with the valves shut, since a closed valve with a frosted downstream pipe is passing. Then work from the tank outward.\u003c/p>\n\u003ctable>\u003ccaption>Reading the cabinet\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Look for\u003c/th>\u003cth>Better evidence than a glance\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\n\u003ctr>\u003ctd>First weld outside the jacket\u003c/td>\u003ctd>Rust-coloured line, fine crack, flaking frost\u003c/td>\u003ctd>Dye penetrant when warm and dry\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Extended valve stems\u003c/td>\u003ctd>Ice up to the packing, bent stem\u003c/td>\u003ctd>Gas reading at the gland during cooldown\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pressure gauge and level gauge\u003c/td>\u003ctd>Needle stuck, equalising valve left open\u003c/td>\u003ctd>Comparison with a calibrated gauge\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pressure-building coil\u003c/td>\u003ctd>Dents, broken brackets\u003c/td>\u003ctd>Operation test under supervision\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Relief valve manifold\u003c/td>\u003ctd>Diverter between positions, missing seal\u003c/td>\u003ctd>Tag matched to the test certificate\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pump and seal\u003c/td>\u003ctd>Oil, ice ring, noise\u003c/td>\u003ctd>Seal gas reading and vibration trend\u003c/td>\u003c/tr>\n\u003c/tbody>\u003c/table>\n\u003cp>Pipe brackets deserve more notice than they get. A loose bracket lets the pipe shake, and the crack appears at the next fixed point, not at the bracket. Tighten or replace it, then test that next weld.\u003c/p>"
    },
    {
      "heading": "Hoses, arms and the site’s own equipment",
      "html": "\u003cp>A trailer check is only half of the loading system. For LNG plants under 49 CFR Part 193, rule 193.2621 asks for transfer hoses to be tested once each calendar year, at intervals of no more than 15 months, to the maximum pump pressure or relief valve setting. They also need a visual check before each use.\u003c/p>\n\u003cp>Look for crushed corrugations, broken outer braid, twist, and corrosion at the end fitting. Store hoses capped and supported. Give each one a number and a use count, so that a failure can be traced to age, handling or one bay. Related ship-side equipment is covered in the \u003ca href=\"/guides/lng-loading-arm-inspection-program\">LNG loading arm guide\u003c/a>, and smaller plants can fit both into the \u003ca href=\"/guides\">small-scale LNG integrity program\u003c/a>.\u003c/p>"
    },
    {
      "heading": "Decide, record and release",
      "html": "\u003cp>Use three outcomes and avoid a fourth called “monitor”. \u003cstrong>Accept\u003c/strong>: all points clear, dates valid. \u003cstrong>Accept with a repair note\u003c/strong>: a defect that does not affect containment, control or road safety, with a named person and a date. \u003cstrong>Reject\u003c/strong>: anything that touches containment, relief, shutoff, test dates or unexplained frost.\u003c/p>\n\u003cp>A useful gate record holds the tank number, plate type, the last test month for each required test, arrival pressure and time, photographs of any frost or damage, the outcome and a name. Arrival pressure with a time stamp is the entry most often missed. It is also the one that builds the insulation trend described above.\u003c/p>\n\u003cp>Give rejected tanks a safe parking place and a written reason. A driver sent away with a rising pressure and no plan is a greater hazard than the original finding. If the tank must be vented or emptied, that is a planned task under site control, with the carrier’s agreement.\u003c/p>"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://lng-inspection-hub.vercel.app/guides/lng-trailer-and-isotainer-inspection-checklist" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://lng-inspection-hub.vercel.app/guides/lng-trailer-and-isotainer-inspection-checklist", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
