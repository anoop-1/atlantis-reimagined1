// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "mining-ndt-hub",
  "path": "/mining/dragline-boom-and-bucket-inspection-program",
  "title": "Dragline Boom and Bucket Inspection: A Working Program",
  "description": "Plan a dragline boom and bucket inspection program: tubular cluster welds, chord air pressure, boom point, suspension, bucket lip and rigging checks.",
  "h1": "Dragline Boom and Bucket Inspection Program",
  "summary": "Run the boom and the bucket as two separate programs. The boom needs cluster-by-cluster crack testing, a daily look at chord air pressure where chords are pressurised, and special attention to the boom point and foot. The bucket needs wear measurement and crack checks at every rebuild. Both need fixed names for each weld, or the history is lost.",
  "offer": "inspection",
  "handoff": "Seek outside weld testing when the boom is lowered for a major shutdown and hundreds of cluster welds must be covered in a short window, or when a chord has lost pressure and the leak cannot be found by eye.",
  "sections": [
    {
      "heading": "Two structures, two clocks",
      "html": "\u003cp>A dragline boom is a long-life structure. A crack there can take the machine out for months, and a lost boom is a danger to everyone near it. A bucket is a wear item that is swapped and rebuilt on a regular cycle. If both share one inspection list, bucket repairs fill the pages and the boom gets a tick.\u003c/p> \u003cp>The person this page is written for is the dragline shutdown planner or structural inspector who has to split the work. Here is the split.\u003c/p> \u003ctable>\u003ccaption>Program outline for a walking dragline\u003c/caption>\u003cthead>\u003ctr>\u003cth>When\u003c/th>\u003cth>Boom, mast and suspension\u003c/th>\u003cth>Bucket and rigging\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>Each shift\u003c/td>\u003ctd>Chord pressure reading, unusual noise, loose or fallen parts on the ground\u003c/td>\u003ctd>Teeth, shrouds, missing pins, chain and rope condition\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Planned service\u003c/td>\u003ctd>Walk or camera check of priority clusters, boom foot, lubrication points\u003c/td>\u003ctd>Wear readings at set points, visual check of lip and arch\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Set interval by engineer\u003c/td>\u003ctd>MT and UT of ranked clusters, boom point and foot pins\u003c/td>\u003ctd>Not applicable\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Bucket change-out\u003c/td>\u003ctd>Not applicable\u003c/td>\u003ctd>Blast, then full MT and UT before rebuild\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Boom-down shutdown\u003c/td>\u003ctd>All clusters, chord splices, sheaves, suspension ends\u003c/td>\u003ctd>Hoist and drag attachment points on the machine\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Why tubular clusters crack",
      "html": "\u003cp>Large dragline booms are often space frames. A few long tubes, the main chords, run from the boom foot to the point. Smaller tubes, the lacings, tie them together. Where several lacings meet a chord is a cluster. Some booms use open rolled sections or plate box girders instead, so check the drawing.\u003c/p> \u003cp>Each swing, dig and dump changes the load in the cluster. The count rises fast. For an illustration, use a 60-second cycle, 20 digging hours a day and 330 days a year: 60 × 20 = 1,200 cycles a day, and 1,200 × 330 = 396,000 a year. Each may contain more than one stress swing.\u003c/p> \u003cp>Field research by Western Sydney University put strain gauges on a dragline cluster and recorded static, swing and digging tests. Stress at the weld toe was higher in the lacings than in the chords. Bending also made up a larger share of the nominal stress in the lacings. That gives the inspector a starting rule: begin at the lacing side toe, then the chord side toe.\u003c/p> \u003cp>A patent on cluster repair, which describes the background problem, adds that fatigue cracks grow at the welds joining the secondary lacings to the main chord. A patent argues for its own repair method, so use it as background and let your own crack history decide. It says about ten per cent of the weld can be hidden where one lacing overlaps another. Those covered lengths cannot be passed by MT. The report has to name them.\u003c/p>"
    },
    {
      "heading": "Naming the welds before the first test",
      "html": "\u003cp>A boom has mirror-image panels, so \"left side near the middle\" is useless a year later. Use a code with four parts: chord, panel, lacing and clock position.\u003c/p> \u003cp>Take the code \u003cstrong>UL-07-D2-3\u003c/strong>. UL is the upper left chord seen from the operator's cab. 07 is the seventh cluster from the boom foot. D2 is the second diagonal lacing at that cluster in drawing order. 3 means three o'clock on the lacing, with twelve o'clock on the side facing the boom point. Print the key on every sheet. Paint the cluster number on the chord where it can be read by camera.\u003c/p> \u003cp>Then rank. Give each cluster a score from facts you hold, as in this sample.\u003c/p> \u003ctable>\u003ccaption>Sample ranking score, to be tuned on site\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Points\u003c/th>\u003cth>Cluster 07\u003c/th>\u003cth>Cluster 12\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>Calculated stress in the top quarter?\u003c/td>\u003ctd>3\u003c/td>\u003ctd>3\u003c/td>\u003ctd>0\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Cracked before on this machine?\u003c/td>\u003ctd>3\u003c/td>\u003ctd>3\u003c/td>\u003ctd>0\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Cracked on a sister machine?\u003c/td>\u003ctd>2\u003c/td>\u003ctd>0\u003c/td>\u003ctd>2\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Overlapped or hidden weld?\u003c/td>\u003ctd>1\u003c/td>\u003ctd>1\u003c/td>\u003ctd>1\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Not tested at the last stop?\u003c/td>\u003ctd>1\u003c/td>\u003ctd>0\u003c/td>\u003ctd>1\u003c/td>\u003c/tr> \u003ctr>\u003ctd>\u003cstrong>Total\u003c/strong>\u003c/td>\u003ctd>10\u003c/td>\u003ctd>7\u003c/td>\u003ctd>4\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>The score does not judge safety. It only says who is tested first when the crane time runs out.\u003c/p>"
    },
    {
      "heading": "Chord air pressure as a daily alarm",
      "html": "\u003cp>On many tubular booms the main chords are sealed and filled with dry air or gas. A through-wall crack in a chord, or in a lacing joined to the same volume, lets the pressure drop. It is a simple warning that works while the machine digs.\u003c/p> \u003cp>Its weakness is temperature. Pressure in a sealed tube follows absolute temperature. Suppose the gauge shows 100 kPa on a 30 °C afternoon. Absolute pressure is about 201 kPa. At 10 °C before dawn the same air gives 201 × 283 ÷ 303, about 188 kPa absolute, or roughly 87 kPa on the gauge. A fall of 13 kPa is only the weather. A dawn reading of 70 kPa is not.\u003c/p> \u003cp>So log pressure and steel temperature together, at the same hour each day, and compare corrected values. Agree the drop that stops the machine with the manufacturer. Topping up again and again without a search removes the only alarm the chord has.\u003c/p> \u003cp>When a leak is suspected, listen, then use soap solution or an acoustic leak detector along the clusters. The patent mentioned above notes that finding the leak can be difficult. If nothing turns up, move to crack testing of the ranked clusters on that chord. A chord which holds pressure has no open through-wall crack. It may still have a deep one.\u003c/p>"
    },
    {
      "heading": "Testing a cluster weld",
      "html": "\u003cp>Access comes first. With the boom up, technicians work from rope access, boom walkways or a crane basket, under the site's work at height and isolation rules. The swing, hoist and drag motions must be locked out. With the boom down on stands, the lower clusters may still be hard to reach, so fix stand positions with the inspector.\u003c/p> \u003col>\u003cli>Remove paint and grease from the whole weld and about 25 mm on each side. Boom paint is often several coats thick.\u003c/li>\u003cli>Look with a lamp and a mirror. Note undercut, old grinding marks and earlier repair ends.\u003c/li>\u003cli>MT with an articulated-leg yoke. Curved joints between tubes leave poor pole contact in the tight angle, called the crotch. Check field direction with an indicator at that point, and use a second position.\u003c/li>\u003cli>UT where a crack has been found or where the root is suspect. Tube wall, curvature and a changing weld angle make this a job for a technician tested on a similar joint. A general plate weld qualification is not enough.\u003c/li>\u003cli>Record both ends of each crack by clock position and by length along the toe.\u003c/li>\u003c/ol> \u003cp>Eddy current or alternating current field testing can speed up a first pass through sound paint. Prove it on a painted sample with cracks before you rely on it. Radiographs of cluster welds are hard to read because several tube walls overlap.\u003c/p>"
    },
    {
      "heading": "Boom point, foot and suspension",
      "html": "\u003cp>The clusters get the attention, but heavy parts at the ends can fall. In 2021 the Queensland mines regulator issued a notice after boom point sheaves came to the ground. It said a structural defect in the sheave swivel yoke had been missed in routine maintenance. Its position and a build-up of grease made it hard to see. The regulator recommended routine visual and ultrasonic inspection of the sheaves and swivel yoke, and of the upper boom connections at the boom point box.\u003c/p> \u003cp>Take that as the pattern for each end connection:\u003c/p> \u003cul>\u003cli>\u003cstrong>Boom point:\u003c/strong> degrease the yoke, shaft, box welds and sheave hubs before looking. Use UT along shafts and pins from the end face.\u003c/li>\u003cli>\u003cstrong>Boom foot:\u003c/strong> test lug welds and pin bores, measure pin wear, look for movement marks in the paint.\u003c/li>\u003cli>\u003cstrong>Mast and A-frame:\u003c/strong> treat head welds and lugs like cluster welds.\u003c/li>\u003cli>\u003cstrong>Suspension ropes or strands:\u003c/strong> look for broken wires at sockets, rust stains and vibration damage. Equal tension matters, since one slack leg moves load into the boom. The methods used on \u003ca href=\"/mining/underground-mining-shaft-rope-inspection\">shaft ropes\u003c/a> help here, though the discard rules are different.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Bucket: what wears, what cracks",
      "html": "\u003cp>Bucket damage comes from rubbing, impact and the pull of the chains. Wear plates thin first at the floor, heel and lower sides. Cracks favour the lip and its corners, the arch to side joint, the drag hitch area and the hoist trunnions. Fabricated shells are plate; lips, hitches and trunnions are often cast steel.\u003c/p> \u003ctable>\u003ccaption>Bucket check sheet by area\u003c/caption>\u003cthead>\u003ctr>\u003cth>Area\u003c/th>\u003cth>Measure or test\u003c/th>\u003cth>Watch for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>Lip and tooth noses\u003c/td>\u003ctd>MT after blasting; gauge the nose fit\u003c/td>\u003ctd>Cracks running back from nose corners into the lip\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Floor and heel\u003c/td>\u003ctd>UT thickness on a 200 mm grid\u003c/td>\u003ctd>Overlay read as base plate\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Arch connections\u003c/td>\u003ctd>MT on weld toes, check arch shape\u003c/td>\u003ctd>Bent arch after a hard hit\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Drag hitch, trunnions\u003c/td>\u003ctd>MT, bore and pin wear\u003c/td>\u003ctd>Cracks below built-up weld metal\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Chains, spreader bar, dump block\u003c/td>\u003ctd>Link and pin wear, visual, MT on suspect parts\u003c/td>\u003ctd>Mixed links of different wear\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>Hard overlay complicates the result in two ways. Many overlays crack across the bead as they cool, and that fine pattern is normal for them. The finding that matters is a crack that leaves the overlay and enters the base plate. Overlay also adds to an ultrasonic thickness reading. Measure from the clean side, or state that the overlay is included.\u003c/p>"
    },
    {
      "heading": "Working out bucket life from wear readings",
      "html": "\u003cp>Thickness readings turn into a date with one short sum. The figures are made up for the exercise. The heel plate was 50 mm at fitting. After 1,600 digging hours the lowest reading is 38 mm. The rebuild limit in the bucket drawing is 25 mm.\u003c/p> \u003cul>\u003cli>Wear so far: 50 − 38 = 12 mm\u003c/li>\u003cli>Rate: 12 ÷ 1,600 = 0.0075 mm an hour\u003c/li>\u003cli>Left before limit: 38 − 25 = 13 mm\u003c/li>\u003cli>Hours left at that rate: 13 ÷ 0.0075 = 1,733 h\u003c/li>\u003c/ul> \u003cp>Use the lowest reading, not the average. Rock changes from one block to the next, so repeat the measurement when digging moves to harder ground. Plan the change-out before the calculated date, since a heel that wears through also lets the frame behind it wear.\u003c/p>"
    },
    {
      "heading": "Acting on boom cracks",
      "html": "\u003cp>Bucket cracks are normally a workshop decision within the rebuild specification. Boom cracks are not. Any crack in a chord, or any lacing crack beyond the length set in the manufacturer's manual, goes to the structural engineer the same day. The Queensland notice puts it firmly: structural cracking should be dealt with at once, as the maker's manual describes.\u003c/p> \u003cp>In-place repair has limits. A temporary weld made with the boom up is often done in poor access and weather. The repair patent says that even with the boom lowered and conditions under control, a repaired cluster can have a shorter fatigue life than wanted. Three habits help. Remove the crack fully and prove it by MT. Weld to a procedure qualified for that tube steel, with preheat and position controlled. Blend the toe, then retest after a set number of digging hours, not at the next yearly stop.\u003c/p> \u003cp>If one cluster cracks again, the answer is rarely more weld metal. Ask for a stress review of that cluster. Published fatigue work on dragline clusters combines measured strains with joint details, and the same approach can be used on your machine.\u003c/p>"
    },
    {
      "heading": "What to keep in the file",
      "html": "\u003cp>For the boom, keep a chart with one row per cluster and one column per inspection. Colour a cell only when it was tested, and use a separate mark for \"visual only\" and \"hidden\". Attach crack sketches with clock positions, chord pressure logs, repair weld records and the tonnes and hours at each date.\u003c/p> \u003cp>For buckets, the file follows the bucket serial number, because buckets move between machines. Hold wear maps, lip history, weld build-up dates and the reason for each change-out. If other mobile gear on site uses the same method, the \u003ca href=\"/mining/haul-truck-frame-crack-inspection-program\">truck frame program\u003c/a> shows how to keep crack growth records in the same form.\u003c/p> \u003cp>At the yearly review ask three things. Which clusters have never had a real test? Which repairs came back? Which readings were taken and never used? The answers write next year's scope.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How often should dragline boom clusters be crack tested?",
      "a": "There is no single figure for all machines. The manufacturer or a structural engineer sets the interval from stress level, crack history and past growth. Ranked clusters are tested more often, and all clusters are covered when the boom is lowered."
    },
    {
      "q": "Does chord pressure prove the boom is free of cracks?",
      "a": "No. It shows there is no open leak in the pressurised tubes. Part-depth cracks, cracks in unpressurised members and cracks at brackets will not change the reading. Use it as an alarm between tests."
    },
    {
      "q": "Can drones replace hands-on boom inspection?",
      "a": "A camera on a drone can show broken paint, rust stains, missing parts and large cracks, and it helps to choose where to climb. It cannot clean a weld or run a magnetic particle test, so it supports the program and does not replace it."
    },
    {
      "q": "Which bucket areas should be tested at every rebuild?",
      "a": "Test the lip and tooth noses, the lip-to-side corners, arch joints, drag hitch and trunnions after blasting. Take floor, heel and side thickness on a fixed grid, and check pins and bores for wear."
    },
    {
      "q": "Are cracks in hardfacing a reason to reject a bucket?",
      "a": "Not by themselves. Fine cross-cracks are common in hard overlay. Reject or repair when a crack passes into the base plate or when the overlay lifts away."
    },
    {
      "q": "What should happen when a chord suddenly loses pressure?",
      "a": "Follow the stop rule agreed with the manufacturer, which normally means making the machine safe and searching for the leak. Correct the reading for temperature first, then check gauge and fittings, then test the clusters on that chord."
    }
  ],
  "related": [
    "/mining/underground-mining-shaft-rope-inspection",
    "/mining/haul-truck-frame-crack-inspection-program",
    "/tools/mining-component-inspection-priorities"
  ],
  "references": [
    {
      "label": "Western Sydney University: Site testing of dragline tubular structures",
      "url": "https://researchers.westernsydney.edu.au/en/publications/site-testing-of-dragline-tubular-structures/"
    },
    {
      "label": "Western Sydney University: Cumulative damage analysis for fatigue life in dragline clusters",
      "url": "https://researchers.westernsydney.edu.au/en/publications/cumulative-damage-analysis-for-fatigue-life-in-dragline-clusters/"
    },
    {
      "label": "Resources Safety and Health Queensland: Dragline boom point sheaves fall to ground",
      "url": "https://www.rshq.qld.gov.au/safety-notices/mines/dragline-boom-point-sheaves-fall-to-ground"
    },
    {
      "label": "US Patent 10,100,489: tubular cluster repair on dragline booms",
      "url": "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10100489"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://mining-ndt-hub.vercel.app/mining/dragline-boom-and-bucket-inspection-program" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://mining-ndt-hub.vercel.app/mining/dragline-boom-and-bucket-inspection-program", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
