// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "mining-ndt-hub",
  "path": "/mining/crusher-and-mill-liner-bolt-inspection-strategies",
  "title": "Mill and Crusher Liner Bolt Inspection: Test or Replace?",
  "description": "A shutdown guide to crusher and mill liner bolt inspection: loose or cracked, ultrasonic length checks, torque scatter, retightening and replacement rules.",
  "h1": "Crusher and Mill Liner Bolt Inspection: Retighten, Test or Replace",
  "summary": "Sort liner bolts into three groups: loose, stretched or cracked, and sound. Leaks, movement and torque checks find the first group. A straight ultrasonic beam from the threaded end finds cracks and breaks in the second. Most failures begin with lost clamp load, so checks soon after a reline prevent more broken bolts than late crack hunting does.",
  "offer": "inspection",
  "handoff": "Get an ultrasonic technician in when bolts break in the same rows more than once, or when used bolts are to go back in service. Supply spare bolts from the same batch so that a reference sample can be made.",
  "sections": [
    {
      "heading": "Three questions before anyone picks up a wrench",
      "html": "\u003cp>This guide is for the maintenance supervisor who has a short stop, a leaking mill or a rattling crusher, and must decide for each bolt: retighten, test or replace.\u003c/p> \u003col>\u003cli>\u003cstrong>Has it lost clamp load?\u003c/strong> If yes, retightening may be enough, but only when the bolt is whole and the cause is known.\u003c/li>\u003cli>\u003cstrong>Is it cracked or stretched?\u003c/strong> If yes, replace it. Tightening a cracked bolt finishes the crack.\u003c/li>\u003cli>\u003cstrong>Is the pattern wider than one bolt?\u003c/strong> Two broken bolts next to each other usually mean the liner, the seat or the tightening method is at fault.\u003c/li>\u003c/ol> \u003ctable>\u003ccaption>Quick decision grid\u003c/caption>\u003cthead>\u003ctr>\u003cth>What you see\u003c/th>\u003cth>Likely state\u003c/th>\u003cth>Action now\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>Slurry weep at the washer, nut turns below target torque\u003c/td>\u003ctd>Loose, seal worn\u003c/td>\u003ctd>Ultrasonic check, retighten if whole, renew seal\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Nut and stub come off by hand\u003c/td>\u003ctd>Broken in the shank or first thread\u003c/td>\u003ctd>Replace; test both neighbours\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Nut turns with no rise in torque\u003c/td>\u003ctd>Yielding, or thread stripped\u003c/td>\u003ctd>Replace\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Tight, dry, short service\u003c/td>\u003ctd>Probably sound\u003c/td>\u003ctd>Sample test only\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Bolt head turning in the liner\u003c/td>\u003ctd>Worn or cracked liner pocket\u003c/td>\u003ctd>Plan liner change\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    },
    {
      "heading": "Clamp load is what keeps a liner bolt alive",
      "html": "\u003cp>A liner bolt works by stretching. Tightening pulls it a fraction of a millimetre longer, and that stretch squeezes the liner to the shell. While the squeeze is higher than the outside load trying to part them, the bolt itself sees only a small change of stress with each turn or crushing stroke. When the squeeze is gone, the liner moves and the bolt takes the full swing. Fatigue follows.\u003c/p> \u003cp>The stretch is tiny, so small losses matter. The next figures are invented to show scale. Take a bolt with a clamped length of 250 mm tightened to 400 megapascals. Steel stiffness is about 200,000 megapascals.\u003c/p> \u003cul>\u003cli>Stretch = 250 × 400 ÷ 200,000 = 0.5 mm\u003c/li>\u003cli>If the seat, washer, rubber and paint settle by 0.1 mm, one fifth of the clamp load is lost.\u003c/li>\u003cli>With a clamped length of 500 mm the stretch is 1.0 mm, and the same settling costs one tenth.\u003c/li>\u003c/ul> \u003cp>Two lessons follow. Short bolts through thin shell need a check sooner than long ones. Tapered or oval heads need more care still, as a wedge-shaped head that beds sideways moves much further along its axis. On a taper where the diameter changes 1 mm in every 4 mm of length, a 0.1 mm loss across the diameter lets the head travel about 0.4 mm. In the first bolt above, that is four-fifths of the stretch.\u003c/p>"
    },
    {
      "heading": "Why the torque reading can mislead",
      "html": "\u003cp>Torque measures how hard the nut is to turn. Most of that effort goes into friction, not stretch. The common formula is T = K × D × F, where K stands for friction, D for bolt diameter and F for clamp force. For a fixed torque, force changes in the opposite direction to K.\u003c/p> \u003cp>Suppose a well-greased clean thread has K = 0.12 and a dry gritty one has K = 0.20. The same wrench setting gives forces in the ratio 0.20 ÷ 0.12, which is about 1.7 to 1. Both bolts \"passed\". One has far less clamp than the other.\u003c/p> \u003cp>Checking torque later has its own problem. A nut stuck by rust or dried slurry needs a high breakaway effort even when the bolt behind it is slack or broken. So write down what was measured: breakaway, moving torque, or the angle turned to reach target. Angle is often the most telling figure. A nut that travels a long way before it reaches target had little clamp left.\u003c/p> \u003cp>Where bolt load is important enough, measure stretch directly. ASTM E1685 describes measuring the change in length of bolts by ultrasonic pulse-echo from one end. Its published scope is metal bolts of at least 6.3 mm diameter with an effective length at least twice the diameter. It needs a reading on each bolt before tightening, so it is a plan made before the reline.\u003c/p>"
    },
    {
      "heading": "Ultrasonic crack testing from the threaded end",
      "html": "\u003cp>To find a cracked bolt in place, a straight compression-wave probe sits on the end of the bolt and sends sound along it. A whole bolt returns an echo from the far end at the full bolt length. A bolt broken or deeply cracked returns an echo at the depth of the damage, and the far echo shrinks or goes.\u003c/p> \u003ctable>\u003ccaption>Example readings on 480 mm bolts, nut-side access\u003c/caption>\u003cthead>\u003ctr>\u003cth>Bolt\u003c/th>\u003cth>Echo depths\u003c/th>\u003cth>Meaning\u003c/th>\u003cth>Action\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>R4-07\u003c/td>\u003ctd>480 mm, strong\u003c/td>\u003ctd>Full length, no large reflector\u003c/td>\u003ctd>Accept, record\u003c/td>\u003c/tr> \u003ctr>\u003ctd>R4-08\u003c/td>\u003ctd>62 mm strong, 480 mm absent\u003c/td>\u003ctd>Break or large crack near the inner end of the nut\u003c/td>\u003ctd>Replace, test 07 and 09\u003c/td>\u003c/tr> \u003ctr>\u003ctd>R4-09\u003c/td>\u003ctd>62 mm small, 480 mm reduced\u003c/td>\u003ctd>Possible part crack\u003c/td>\u003ctd>Replace, then confirm with MT\u003c/td>\u003c/tr> \u003ctr>\u003ctd>R4-10\u003c/td>\u003ctd>Nothing readable\u003c/td>\u003ctd>Rough end, no contact\u003c/td>\u003ctd>Dress the end and repeat; not a pass\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>Setting up takes care. Bolt ends are often flame cut or hammered, so they need grinding flat and square. The probe must be smaller than the bolt end. Threads return a regular row of small echoes. Oval heads return a broad, untidy far echo. The only fair comparison is with a known good bolt of the same drawing, plus one with a saw cut at the first loaded thread.\u003c/p> \u003cp>Expect the method to find a crack that has taken a fair share of the section. It is weak on small thread-root cracks, because the threads themselves reflect sound at the same depth. A bolt that passed can still hold an early crack. When bolts are out, magnetic particle testing on the cleaned thread roots and under the head is much more sensitive, provided the bolt is ferromagnetic and the threads are properly cleaned.\u003c/p>"
    },
    {
      "heading": "Where the cracks are, bolt by bolt",
      "html": "\u003cp>Three places take most of the stress. The first loaded thread, just inside the nut, carries more than its share. The change of section below the head comes next. The thread run-out is third, mainly if the bolt was cut to length or the thread was run too short.\u003c/p> \u003cp>The fracture face tells you why it broke. Keep every broken bolt, label it and store it dry.\u003c/p> \u003cul>\u003cli>\u003cstrong>Flat, smooth face with curved lines, small rough patch:\u003c/strong> fatigue under fairly low load. Look for lost clamp.\u003c/li>\u003cli>\u003cstrong>Two smooth areas from opposite sides:\u003c/strong> bending both ways. Look for a rocking liner.\u003c/li>\u003cli>\u003cstrong>Necking and a dull cup shape:\u003c/strong> overload, usually during tightening.\u003c/li>\u003cli>\u003cstrong>Polished band on the shank:\u003c/strong> rubbing on the hole, so the liner has been sliding.\u003c/li>\u003c/ul> \u003cp>If breaks repeat, send two or three complete pieces to a metallurgical laboratory with the row and position noted. A hardness check on the spares from the same delivery costs little effort and rules out a material mix-up.\u003c/p>"
    },
    {
      "heading": "Mill bolts: what differs from a crusher",
      "html": "\u003cp>On a grinding mill the bolts pass through the shell, with the nut and seal outside. That is helpful. The nut side can be tested with the liners in place while the mill is isolated and turned in steps.\u003c/p> \u003cp>The bolt row number and position from the feed end give a natural map. Discharge-end and lifter rows often work harder, but let your own break count show that. A leaking bolt has two costs: the lost clamp, and slurry cutting the shell behind the liner. Check the plate around old leaks by ultrasonic thickness, and use the same shutdown to look at the \u003ca href=\"/mining/mill-shell-girth-weld-inspection-sag-ball\">mill shell girth welds\u003c/a>.\u003c/p> \u003cp>Stand well clear when a nut comes off a broken bolt. The inner part can drop into the mill, and a liner with several broken bolts may be held only by its neighbours. Nobody works inside under such a liner until it has been made safe.\u003c/p>"
    },
    {
      "heading": "Crusher fasteners by machine type",
      "html": "\u003cp>\"Crusher liner bolt\" covers several different things. Ask which machine it is first.\u003c/p> \u003cul>\u003cli>\u003cstrong>Jaw crusher.\u003c/strong> Jaw dies are held by bolts and wedges. A mining trade article warns that a die which moves in service can damage the crusher frame. Look for bright rubbing marks, a gap behind the die, and wedges that have reached the end of their travel.\u003c/li>\u003cli>\u003cstrong>Cone crusher.\u003c/strong> The mantle is usually held by a head nut or locking bolt and the bowl liner by wedges or a clamping ring, often with a backing compound. The same article notes that loose liners may harm the head or bowl. Tapping and listening helps, though the main sign is rising metal noise and movement.\u003c/li>\u003cli>\u003cstrong>Gyratory crusher.\u003c/strong> Concaves are set in rows with backing. There may be few bolts to test, so look at key pieces, backing loss and rubbing lines.\u003c/li>\u003cli>\u003cstrong>Impact crusher.\u003c/strong> Side and apron liners are bolted through plate and take heavy shock. These are the nearest to mill bolts and suit the same ultrasonic check when an end is accessible.\u003c/li>\u003c/ul> \u003cp>Many crusher liners are austenitic manganese steel, which is not magnetic. MT will not work on the liner itself. It will work on carbon steel bolts, wedges and frame seats. While the liner is off, test the frame seat and the bolt holes. A hammered seat will loosen the next set, however well it is tightened.\u003c/p>"
    },
    {
      "heading": "A checking calendar tied to the reline",
      "html": "\u003cp>Start the clock at the reline, not at the first day of the month.\u003c/p> \u003ctable>\u003ccaption>Sample schedule to adjust with the machine maker\u003c/caption>\u003cthead>\u003ctr>\u003cth>Moment\u003c/th>\u003cth>Check\u003c/th>\u003cth>Scope\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody> \u003ctr>\u003ctd>Before fitting\u003c/td>\u003ctd>Bolt grade, thread fit, seat clean, length reading if stretch will be measured\u003c/td>\u003ctd>All\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Fitting\u003c/td>\u003ctd>Sequence, lubricant, tool number and setting\u003c/td>\u003ctd>All\u003c/td>\u003c/tr> \u003ctr>\u003ctd>First stop after start-up\u003c/td>\u003ctd>Retighten, note angle turned\u003c/td>\u003ctd>All, if time allows; otherwise hard-working rows first\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Next planned stop\u003c/td>\u003ctd>Retighten check, leaks\u003c/td>\u003ctd>Rows that moved the first time\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Mid liner life\u003c/td>\u003ctd>Ultrasonic crack check\u003c/td>\u003ctd>Sample per row, plus all past problem positions\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Late liner life\u003c/td>\u003ctd>Leaks, movement, ultrasonic check\u003c/td>\u003ctd>Wider sample as liners thin and flex\u003c/td>\u003c/tr> \u003ctr>\u003ctd>Liner removal\u003c/td>\u003ctd>MT on a set of old bolts; seat and hole condition\u003c/td>\u003ctd>At least one from each row\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table> \u003cp>The first retightening is the most valuable line in that table. Do it when the machine maker says, and keep doing it until a round shows no movement. If a row still moves at the third visit, the joint is not settling; something is wearing or yielding.\u003c/p>"
    },
    {
      "heading": "Extending the sample when you find one",
      "html": "\u003cp>Sampling only works with a rule for growth. One that is easy to explain: test one bolt in five in each row. If a crack is found, test the four bolts nearest to it and all bolts at that position in the rows on each side. If a second is found, test the entire row and its neighbours.\u003c/p> \u003cp>As an example, a mill with 30 rows of 10 bolts has 300 bolts. One in five is 60. At four minutes a bolt including cleaning, the first pass takes 240 minutes, or four hours, plus the time to turn the mill. A single cracked row with neighbours adds at most 30 more. That is a plan a supervisor can fit into a stop.\u003c/p> \u003cp>Do not reuse a bolt from a joint that has run loose. It has fatigue damage no field test can measure. Do not replace one bolt in a group with a stronger grade either; it changes how the group shares load. Take that question to the liner designer.\u003c/p>"
    },
    {
      "heading": "What to write down",
      "html": "\u003cp>The record is a grid: rows down the side, positions across. In each cell put a code for sound, retightened with angle, leaking, cracked, broken or not tested. Add the date fitted, bolt batch, lubricant, tool setting and tonnes at failure. After two liner sets the pattern is usually clear without any software. If you use a maintenance system, attach the grid as well as closing the work order, because \"retightened bolts\" as free text cannot be counted.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "How soon after a reline should liner bolts be retightened?",
      "a": "Follow the liner or machine maker. The reason for an early check is that seats, rubber and washers settle in the first running hours and clamp load falls. Repeat until a round shows no nut movement."
    },
    {
      "q": "Can ultrasonics find every cracked liner bolt?",
      "a": "No. It reliably shows breaks and larger cracks when the bolt end is flat and a good reference bolt is used. Small cracks at a thread root can hide among thread echoes. Magnetic particle testing on removed bolts is more sensitive."
    },
    {
      "q": "Is hammer testing good enough?",
      "a": "It can pick out a loose or fully broken bolt to an experienced ear. It gives no record, and a tight but cracked bolt may sound normal. Use it as a quick screen, not as proof."
    },
    {
      "q": "Why do bolts keep breaking in the same row?",
      "a": "Usual causes are a liner that rocks on a worn seat, wrong lubricant or tool setting, short clamped length, or a missed retightening. Check the fracture faces and the seat before ordering stronger bolts."
    },
    {
      "q": "Should liner bolts be reused?",
      "a": "Many sites do not, because fatigue damage cannot be seen and a used thread changes the torque-to-clamp relation. If the maker allows reuse, clean, measure and MT each bolt, and reject any from a loose or leaking position."
    },
    {
      "q": "Can manganese steel liners be tested with magnetic particles?",
      "a": "No, austenitic manganese steel is not magnetic. Penetrant testing or close visual examination is used for open cracks, and the coarse grain makes ultrasonic testing difficult."
    }
  ],
  "related": [
    "/mining/mill-shell-girth-weld-inspection-sag-ball",
    "/guides/mining-component-inspection-priorities",
    "/equipment"
  ],
  "references": [
    {
      "label": "ASTM E1685-20(2026): Measuring change in length of bolts by ultrasonic pulse-echo",
      "url": "https://store.astm.org/e1685-20r26.html"
    },
    {
      "label": "Mining.com: Failure to adequately maintain crushers",
      "url": "https://www.mining.com/web/failure-adequately-maintain-crushers-comes-high-price/"
    },
    {
      "label": "Canadian Mining Journal: Slurry wash and hidden mill damage",
      "url": "https://canadianminingjournal.com/features/what-you-dont-see-can-hurt-your-mill"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://mining-ndt-hub.vercel.app/mining/crusher-and-mill-liner-bolt-inspection-strategies" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://mining-ndt-hub.vercel.app/mining/crusher-and-mill-liner-bolt-inspection-strategies", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
