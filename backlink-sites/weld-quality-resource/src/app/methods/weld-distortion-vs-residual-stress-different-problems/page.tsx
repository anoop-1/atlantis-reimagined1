// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "weld-quality-resource",
  "path": "/methods/weld-distortion-vs-residual-stress-different-problems",
  "title": "Weld Distortion vs Residual Stress: Two Different Problems",
  "description": "Weld distortion is movement you can measure; residual stress is locked in and invisible. How to tell which one you have, control it and record the evidence.",
  "h1": "Weld distortion and residual stress: why fixing one can worsen the other",
  "summary": "Distortion is a change of shape. Residual stress is locked inside a part that may look perfectly straight. Both come from the same heating and shrinkage, but they trade against each other: hold the part rigid and it moves less but keeps more stress. Decide first whether your risk is fit and tolerance, or cracking and service behaviour.",
  "offer": "consulting",
  "handoff": "Ask for independent support when a tolerance failure, a cracking problem and a proposed heat treatment are all being argued as one issue, or when measured stress values will be used in an engineering decision.",
  "sections": [
    {
      "heading": "Tell the two problems apart in five minutes",
      "html": "\u003cp>A fabrication engineer usually meets both on the same day: a frame has pulled out of square, and somebody suggests stress relieving it. That suggestion mixes two problems. Heat treatment after the fact lowers stored stress. It does not push a bent flange back into place.\u003c/p>\u003ctable>\u003ccaption>Quick separation of the two conditions\u003c/caption>\u003cthead>\u003ctr>\u003cth>Question\u003c/th>\u003cth>Distortion\u003c/th>\u003cth>Residual stress\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Can you see it?\u003c/td>\u003ctd>Yes, with a straightedge, level or laser\u003c/td>\u003ctd>No\u003c/td>\u003c/tr>\u003ctr>\u003ctd>What is it measured in?\u003c/td>\u003ctd>Millimetres or degrees\u003c/td>\u003ctd>Megapascals\u003c/td>\u003c/tr>\u003ctr>\u003ctd>When does it cause trouble?\u003c/td>\u003ctd>Fit-up, machining, alignment, appearance, buckling\u003c/td>\u003ctd>Cracking, fatigue, brittle fracture, movement during machining\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Does clamping help?\u003c/td>\u003ctd>Yes, while clamps are on, and partly after\u003c/td>\u003ctd>No, it usually raises it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Does furnace stress relief help?\u003c/td>\u003ctd>No, and parts can sag\u003c/td>\u003ctd>Yes, it lowers it\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Who sets the limit?\u003c/td>\u003ctd>Drawing tolerance or fabrication standard\u003c/td>\u003ctd>Rarely a direct number; controlled by procedure and thickness rules\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ask one question before you choose a remedy: \"Would the part be acceptable if it had this exact shape but no locked-in force?\" If the answer is no, you have a shape problem. Then reverse it: \"Would the part be acceptable if it were perfectly straight and still carried this force?\" If that answer is no, you have a stress problem. Sometimes both answers are no, and you need two plans.\u003c/p>"
    },
    {
      "heading": "One cause, two outcomes",
      "html": "\u003cp>Weld metal shrinks as it cools. The hot metal next to it wants to shrink as well, but the cold plate further away resists. Something has to give. If the plate is free, it moves. If the plate is stiff or clamped, the hot zone stretches and stays in tension.\u003c/p>\u003cp>A short calculation shows how little temperature it takes. The figures are illustrative for a carbon steel with a stiffness of 200 GPa, expansion of 12 millionths per kelvin and yield strength of 350 MPa.\u003c/p>\u003ctable>\u003ccaption>Example: fully restrained heating\u003c/caption>\u003cthead>\u003ctr>\u003cth>Quantity\u003c/th>\u003cth>Working\u003c/th>\u003cth>Result\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Stress for each kelvin of blocked expansion\u003c/td>\u003ctd>200,000 x 0.000012\u003c/td>\u003ctd>2.4 MPa\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Temperature change that reaches yield\u003c/td>\u003ctd>350 / 2.4\u003c/td>\u003ctd>About 146 K\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>A weld runs far beyond that. Metal close to the bead therefore yields during heating and again during cooling. Tension near yield strength in the weld is a normal assumption for a thick joint that has not been heat treated. It is balanced by compression further out. The total has to balance, which explains why cutting into a welded part can make it spring.\u003c/p>"
    },
    {
      "heading": "Recognise the forms of distortion",
      "html": "\u003cp>Different shapes have different causes. Name the shape before you pick the cure.\u003c/p>\u003cp>\u003cstrong>Transverse shrinkage\u003c/strong> pulls plates together across the weld. It grows with weld volume and root gap.\u003c/p>\u003cp>\u003cstrong>Longitudinal shrinkage\u003c/strong> shortens the part along the weld. On a long beam it may also bow the member if the weld sits away from the centre of the section.\u003c/p>\u003cp>\u003cstrong>Angular distortion\u003c/strong> tilts one plate toward the welded side, because the cap is wider than the root and shrinks more.\u003c/p>\u003cp>\u003cstrong>Buckling\u003c/strong> ripples thin plate. Compression from the welds exceeds what the sheet can carry, and it pops out of plane. Extra clamping often delays this until the clamps come off.\u003c/p>\u003cp>Angular movement looks small at the weld and large at the edge. Example: 2 degrees of tilt on a 300 mm wide flange outstand gives 300 x tan 2 = 10.5 mm at the tip. A 1 mm check beside the weld would never reveal it. Measure where the tolerance applies.\u003c/p>"
    },
    {
      "heading": "Control shape before the first arc",
      "html": "\u003cp>Most distortion is decided by the drawing and the sequence. Heat straightening afterwards is a correction, not a control.\u003c/p>\u003col>\u003cli>\u003cstrong>Cut the weld volume.\u003c/strong> An oversized fillet is the most common waste. A leg of 10 mm where 8 mm is required has (10 x 10) / (8 x 8) = 1.56 times the metal, so 56 percent more shrinkage volume.\u003c/li>\u003cli>\u003cstrong>Balance about the neutral axis.\u003c/strong> Alternate sides and split long runs between them.\u003c/li>\u003cli>\u003cstrong>Choose double-sided preparation\u003c/strong> on thicker plate, where access allows.\u003c/li>\u003cli>\u003cstrong>Offset the parts.\u003c/strong> Set them out of position by the amount they are expected to pull.\u003c/li>\u003cli>\u003cstrong>Use back-step or skip welding\u003c/strong> on long seams in thin plate.\u003c/li>\u003cli>\u003cstrong>Tack for the load.\u003c/strong> Small tacks crack and let the gap close.\u003c/li>\u003cli>\u003cstrong>Record movement early.\u003c/strong> Measure after the first few passes, while there is still a second side to correct it.\u003c/li>\u003c/ol>\u003cp>Example: a trial frame is measured at four stages: fit-up 0 mm, after side one 4.0 mm, after side two 1.5 mm, after release 2.5 mm. The final figure alone looks fine against a 3 mm tolerance. The stage readings tell you more. Side one moves the frame beyond tolerance and side two only partly recovers it. If work stops after side one, the frame cools out of tolerance.\u003c/p>"
    },
    {
      "heading": "Control stress through the procedure",
      "html": "\u003cp>You cannot see stress, so you control what creates it and what makes it dangerous.\u003c/p>\u003cp>Preheat slows cooling and widens the hot zone. Its main purpose in steel is usually to avoid hard microstructure and let hydrogen escape. Low-hydrogen consumables tackle the second ingredient of cold cracking. Good detailing lowers restraint: avoid three thick plates meeting at one point, and avoid closing the last weld in a stiff box if an earlier joint could be the last instead.\u003c/p>\u003cp>Post-weld heat treatment heats steel until its yield strength falls, so locked-in stress relaxes through small plastic flow and creep. Construction codes set when it is required according to material, thickness and service. It also tempers hard zones. It can damage some materials, and quenched and tempered steels have an upper temperature that must be respected. Read the material certificate before approving a furnace cycle.\u003c/p>\u003cp>Local heat treatment has its own trap. A narrow heated band creates new thermal gradients at its edges. Band width, insulation and thermocouple positions should be drawn, not left to the operator.\u003c/p>"
    },
    {
      "heading": "Methods that measure stored stress",
      "html": "\u003cp>No common site method simply reads \"the stress in the weld\". Each samples a certain depth and assumes something about the metal.\u003c/p>\u003ctable>\u003ccaption>What each method actually samples\u003c/caption>\u003cthead>\u003ctr>\u003cth>Method\u003c/th>\u003cth>Leaves a mark?\u003c/th>\u003cth>Depth sampled\u003c/th>\u003cth>Watch for\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>X-ray diffraction\u003c/td>\u003ctd>No, unless layers are removed\u003c/td>\u003ctd>Thin surface layer\u003c/td>\u003ctd>Grinding changes the surface; coarse grain scatters readings\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Hole drilling with a strain gauge\u003c/td>\u003ctd>Small hole\u003c/td>\u003ctd>Roughly the hole depth\u003c/td>\u003ctd>Yielding around the hole when stress is high; careful alignment\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Contour or sectioning\u003c/td>\u003ctd>Destroys the part\u003c/td>\u003ctd>Full cross-section map\u003c/td>\u003ctd>Used on mock-ups, needs a clean cut\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Neutron diffraction\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Through thickness\u003c/td>\u003ctd>Needs a research facility\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Ultrasonic velocity\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Depends on wave\u003c/td>\u003ctd>Texture and grain affect speed as well as stress\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Magnetic methods\u003c/td>\u003ctd>No\u003c/td>\u003ctd>Near surface\u003c/td>\u003ctd>Hardness and microstructure affect the signal\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Ask for direction as well as value. Stress along the weld and stress across it can differ widely, and they matter for different cracks. A report should give location, depth, direction, sign, uncertainty and surface preparation. \"Residual stress: 210 MPa\" cannot be used on its own.\u003c/p>\u003cp>Research laboratories have published many comparisons of measured and predicted weld stress. The common message is caution: even careful methods scatter. Take several readings and compare patterns rather than single points.\u003c/p>"
    },
    {
      "heading": "When one remedy harms the other",
      "html": "\u003ctable>\u003ccaption>Trade-offs to settle before approving a remedy\u003c/caption>\u003cthead>\u003ctr>\u003cth>Proposed action\u003c/th>\u003cth>Effect on shape\u003c/th>\u003cth>Effect on stress\u003c/th>\u003cth>Check before approval\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Stronger clamps\u003c/td>\u003ctd>Less movement\u003c/td>\u003ctd>Higher\u003c/td>\u003ctd>Cracking risk, release sequence\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Flame straightening\u003c/td>\u003ctd>Corrects locally\u003c/td>\u003ctd>Adds new local tension\u003c/td>\u003ctd>Maximum temperature, material type\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Press straightening\u003c/td>\u003ctd>Corrects\u003c/td>\u003ctd>Redistributes; may strain weld toes\u003c/td>\u003ctd>Surface examination after pressing\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Furnace stress relief\u003c/td>\u003ctd>May sag without supports\u003c/td>\u003ctd>Lower\u003c/td>\u003ctd>Supports, temperature, material limits\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Peening\u003c/td>\u003ctd>Slight change\u003c/td>\u003ctd>Compression near the surface if controlled\u003c/td>\u003ctd>Coverage control, code permission\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Cutting and rewelding\u003c/td>\u003ctd>May over-correct\u003c/td>\u003ctd>New cycle\u003c/td>\u003ctd>Repair limits and procedure\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Flame straightening is the usual shortcut. It works by upsetting a small hot area, which means it relies on creating new shrinkage. On quenched and tempered steel, stainless steel or duplex, uncontrolled flame heating can ruin properties. Require a written temperature limit, a crayon or thermometer, and a named person to stop the work.\u003c/p>"
    },
    {
      "heading": "What to inspect and when",
      "html": "\u003cp>Inspect for the consequence, not just the condition. If restraint is high, examine for cracks after the waiting period set by the procedure, because hydrogen cracks can appear late. If a part was pressed straight, examine weld toes by a surface method. If it was heat treated, check dimensions again and compare them with the pre-furnace sheet.\u003c/p>\u003cp>Keep dimensional and examination records separate but linked. The \u003ca href=\"/guides/repair-reexamination-evidence-chronology\">repair evidence chronology\u003c/a> shows why order matters: an examination performed before straightening does not cover damage from the straightening.\u003c/p>\u003ch3>Minimum record for a distortion decision\u003c/h3>\u003cul>\u003cli>Datum points marked on the part and shown on a sketch.\u003c/li>\u003cli>Readings at fit-up, mid-sequence, clamps off, and after correction.\u003c/li>\u003cli>Support condition, because a long beam sags under its own weight.\u003c/li>\u003cli>Part temperature, since warm steel reads long. A 10 m member grows about 1.2 mm for every 10 K.\u003c/li>\u003cli>The tolerance and its source.\u003c/li>\u003c/ul>\u003ch3>Minimum record for a stress decision\u003c/h3>\u003cul>\u003cli>Material, thickness, restraint and preheat.\u003c/li>\u003cli>Heat treatment chart with thermocouple positions.\u003c/li>\u003cli>Measurement method, depth, direction and uncertainty, if values were taken.\u003c/li>\u003cli>The name of the engineer who accepted the result.\u003c/li>\u003c/ul>"
    },
    {
      "heading": "Two situations worked through",
      "html": "\u003cp>\u003cstrong>A machined face moves after the first cut.\u003c/strong> The welded base plate was flat before machining. Removing 3 mm from one side released tension, and the plate bowed. The welding shop is blamed for distortion, yet its dimensional report was correct. The remedy is about stress: relieve before finish machining, take equal cuts from both faces, or rough machine, rest and finish.\u003c/p>\u003cp>\u003cstrong>A thin panel ripples after stiffeners are welded.\u003c/strong> Someone suggests a furnace cycle. The ripples come from compression in thin plate, so heating the whole panel may let it sag further. Smaller or intermittent fillets, where design permits, and a better sequence deal with the source on the next panel. The present one may accept careful local shrinkage by a skilled straightener.\u003c/p>"
    },
    {
      "heading": "Limits of this comparison",
      "html": "\u003cp>Simple formulas for shrinkage give trends, not predictions for your exact part. Computer models can help when they are tuned against a mock-up. The calculation at full restraint above is a teaching case; real joints yield, move and share load.\u003c/p>\u003cp>Do not use a residual stress reading to judge whether a cracked item can remain in service. That is a fitness-for-service assessment, which belongs to the owner's engineer with fracture data, loads and qualified sizing. Likewise, a part being within tolerance says nothing about cracks. Shape, stress and soundness are three separate questions and deserve three separate answers.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Does a straight part have low residual stress?",
      "a": "Not at all. A part welded in a strong fixture can come out straight because it was prevented from moving. The blocked movement remains as stress, and may show itself only when the part is cut, loaded or heated."
    },
    {
      "q": "Will vibration treatment replace furnace stress relief?",
      "a": "It should not be treated as a substitute where a code requires heat treatment. Vibration is sometimes used to help dimensional stability, but it does not temper hard zones. Any use needs the engineer's agreement and evidence for that part."
    },
    {
      "q": "Can ultrasonic flaw detection find residual stress?",
      "a": "Ordinary flaw detection cannot. Special velocity methods can estimate stress, though grain texture also affects the reading. They need reference material and an experienced operator."
    },
    {
      "q": "Why did distortion get worse after a change of welder?",
      "a": "Check bead size, travel speed, number of passes and sequence. Two welders can both produce acceptable welds, yet one may deposit far more metal. Compare arc energy and leg size before blaming skill."
    },
    {
      "q": "Is residual stress always harmful?",
      "a": "No. Compression at a surface can slow fatigue crack growth, and peening uses this on purpose. Tension is usually the concern, mainly where notches, hydrogen, corrosion or low temperature are present."
    },
    {
      "q": "Should dimensional checks be done before or after heat treatment?",
      "a": "Do both. The first reading shows what welding caused. The second shows what the furnace and supports caused. Without the first, there is no way to assign the movement."
    }
  ],
  "related": [
    "/guides/repair-reexamination-evidence-chronology",
    "/guides/weld-acceptance-document-map",
    "/methods/duplex-stainless-weld-inspection-watchouts"
  ],
  "references": [
    {
      "label": "TWI, Distortion: types and causes",
      "url": "https://twi-global.com/technical-knowledge/job-knowledge/distortion-types-and-causes-033"
    },
    {
      "label": "TWI, What is residual stress?",
      "url": "https://www.twi-global.com/technical-knowledge/faqs/residual-stress"
    },
    {
      "label": "TWI, What are the factors affecting distortion?",
      "url": "https://www.twi-global.com/technical-knowledge/faqs/faq-what-are-the-factors-affecting-distortion"
    },
    {
      "label": "TWI, Heat treatment of welded joints, part 1",
      "url": "https://www.twi-global.com/technical-knowledge/job-knowledge/heat-treatment-of-welded-joints-part-1-114"
    },
    {
      "label": "Los Alamos National Laboratory, weld residual stress paper (preprint)",
      "url": "https://public.lanl.gov/prime/WRS_jpvt_preprint.pdf"
    }
  ],
  "modified": "2026-12-25"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://weld-quality-resource.vercel.app/methods/weld-distortion-vs-residual-stress-different-problems" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://weld-quality-resource.vercel.app/methods/weld-distortion-vs-residual-stress-different-problems", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
