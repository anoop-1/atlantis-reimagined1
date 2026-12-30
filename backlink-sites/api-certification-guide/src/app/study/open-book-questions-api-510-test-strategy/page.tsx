// Generated from scripts/satellite-upgrade/rewrites. Edit the JSON record and run rewrites.mjs.
import type { Metadata } from 'next';
import DeepArticle from '../../_deep-article';

const article = {
  "site": "api-certification-guide",
  "path": "/study/open-book-questions-api-510-test-strategy",
  "title": "API 510 Open-Book Section: Timing, Look-Up and Worked Problems",
  "description": "A working method for the 60 open-book questions in the API 510 exam: time budget, code navigation, three worked problems and a drill plan that builds speed.",
  "h1": "How to work the open-book half of the API 510 exam",
  "summary": "You have 225 minutes for 60 open-book questions, which averages 3.75 minutes each. The codes are PDF files on the test computer, limited to the sections on your effectivity sheet. Work in three passes: quick look-ups, then calculations, then checks. Learn the paragraph numbers beforehand, because there is no time to discover the code during the exam.",
  "offer": "training",
  "handoff": "Consider a course if your timed scores stay flat after two full papers, or if joint efficiency and static head still feel like guesswork. A tutor who watches you work can see a navigation habit that you cannot.",
  "sections": [
    {
      "heading": "What “open book” means at the test centre",
      "html": "\u003cp>It does not mean your own books. API provides the code files on screen, in English. Paper copies, notes, tabs and marked-up standards stay outside. Only the sections named on the publications effectivity sheet are there.\u003c/p>\u003cp>The open-book half comes after lunch. Once you submit the closed-book section you cannot go back to it, and blank answers are marked wrong. So answer every closed-book question before you finish that part.\u003c/p>\u003ctable>\u003ccaption>The exam day in minutes\u003c/caption>\u003cthead>\u003ctr>\u003cth>Part\u003c/th>\u003cth>Questions\u003c/th>\u003cth>Minutes\u003c/th>\u003cth>Minutes per question\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Closed book\u003c/td>\u003ctd>110\u003c/td>\u003ctd>165\u003c/td>\u003ctd>1.5\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Scheduled break\u003c/td>\u003ctd>None\u003c/td>\u003ctd>45\u003c/td>\u003ctd>Not applicable\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Open book\u003c/td>\u003ctd>60\u003c/td>\u003ctd>225\u003c/td>\u003ctd>3.75\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Both sections together\u003c/td>\u003ctd>170\u003c/td>\u003ctd>390\u003c/td>\u003ctd>2.3\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>API’s tutorial for the 510, 570 and 653 exams shows an on-screen calculator. It also says test-centre candidates can ask the proctor for a handheld one. Go through that tutorial before you book. The tutorial does not say whether the code files can be searched or questions can be flagged. Prepare as if neither is available, and treat either one as a bonus.\u003c/p>"
    },
    {
      "heading": "Which questions are slow and which are quick",
      "html": "\u003cp>The body of knowledge draws the line this way. Closed-book questions test what an inspector should carry in the head. Open-book questions test detail that you would look up at work. The open half therefore mixes three kinds of task.\u003c/p>\u003ctable>\u003ccaption>Example time budget for 60 questions\u003c/caption>\u003cthead>\u003ctr>\u003cth>Kind of question\u003c/th>\u003cth>Assumed number\u003c/th>\u003cth>Minutes each\u003c/th>\u003cth>Total\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Single look-up, one paragraph or table\u003c/td>\u003ctd>18\u003c/td>\u003ctd>2\u003c/td>\u003ctd>36\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Calculation with one or more look-ups\u003c/td>\u003ctd>22\u003c/td>\u003ctd>5.5\u003c/td>\u003ctd>121\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Reading a rule and applying it to a case\u003c/td>\u003ctd>20\u003c/td>\u003ctd>2.5\u003c/td>\u003ctd>50\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Planned total\u003c/td>\u003ctd>60\u003c/td>\u003ctd>\u003c/td>\u003ctd>207\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Left for checking\u003c/td>\u003ctd>\u003c/td>\u003ctd>\u003c/td>\u003ctd>18\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The mix is an assumption, since API does not publish one. The point is the budget. If each calculation takes you eight minutes in practice, 22 of them need 176 minutes. Add the other 86 and you are at 262, which is 37 minutes over.\u003c/p>"
    },
    {
      "heading": "The three-pass method",
      "html": "\u003col>\u003cli>\u003cstrong>Pass one, about 75 minutes.\u003c/strong> Read all 60 questions. Answer those where you know the paragraph. Limit yourself to 75 seconds on average and note the rest.\u003c/li>\u003cli>\u003cstrong>Pass two, about 117 minutes.\u003c/strong> Return to the harder ones. If 36 remain, you have 3.25 minutes for each. Do the ones with a clear method first.\u003c/li>\u003cli>\u003cstrong>Pass three, about 33 minutes.\u003c/strong> Fill any blanks, then recheck units, joint efficiency and the final wording of calculation questions.\u003c/li>\u003c/ol>\u003cp>Those three blocks add up to 225 minutes. The first pass does more than collect easy marks. It lets you group questions by code, so you stay in Section VIII for ten questions rather than jump between files.\u003c/p>\u003cp>Some items may ask for several correct options or for matching pairs. The tutorial says these carry no partial credit. Read the instruction line, and count the choices you have made before moving on.\u003c/p>"
    },
    {
      "heading": "Build a paragraph map before the exam",
      "html": "\u003cp>Your best tool is a one-page map that lives in your memory. Write it by hand each week until you no longer need to look. The entries below come from the September 2026 to May 2027 body of knowledge.\u003c/p>\u003ctable>\u003ccaption>Paragraph map for API 510 calculations\u003c/caption>\u003cthead>\u003ctr>\u003cth>If the question mentions\u003c/th>\u003cth>Go to\u003c/th>\u003cth>Then check\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Radiography extent, seam type\u003c/td>\u003ctd>UW-11 and UW-12\u003c/td>\u003ctd>Whether the seam is longitudinal, circumferential or a head seam\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Required shell thickness\u003c/td>\u003ctd>UG-27\u003c/td>\u003ctd>Inside radius in the corroded condition\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Elliptical, torispherical or hemispherical head\u003c/td>\u003ctd>UG-32\u003c/td>\u003ctd>Which diameter or radius the formula wants\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Liquid level or a tall tower\u003c/td>\u003ctd>Static head, then UG-27 or UG-32\u003c/td>\u003ctd>Elevation of the point being checked\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Test pressure\u003c/td>\u003ctd>UG-99 for water, UG-100 for gas\u003c/td>\u003ctd>Stress ratio and gauge location\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Pressure gauges\u003c/td>\u003ctd>UG-102\u003c/td>\u003ctd>Range against test pressure\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Brittle fracture or a cold start\u003c/td>\u003ctd>Impact test rules, including UG-84\u003c/td>\u003ctd>Material group and governing thickness\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Fillet size at a nozzle\u003c/td>\u003ctd>UW-16\u003c/td>\u003ctd>Leg or throat\u003c/td>\u003c/tr>\u003ctr>\u003ctd>WPS, PQR or welder record\u003c/td>\u003ctd>ASME Section IX\u003c/td>\u003ctd>Essential variable and qualified range\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Vacuum\u003c/td>\u003ctd>UG-28\u003c/td>\u003ctd>Rule knowledge only, per the current list\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Learn what is left out as well. The current list excludes tubesheet design, relief valve sizing, wind and seismic loads, acoustic emission and eddy current testing, among others. Do not practise on old question banks that still use them.\u003c/p>"
    },
    {
      "heading": "Worked problem 1: static head",
      "html": "\u003cp>Example with illustrative numbers. A vertical vessel holds water. The design pressure at the top is 150 psi. The point being checked is 30 ft below the liquid surface. Inside radius is 36 in., S is 20,000 psi and E is 0.85.\u003c/p>\u003col>\u003cli>Convert the water column: 30 × 0.433 = 12.99 psi.\u003c/li>\u003cli>Add it to the top pressure: 150 + 12.99 = 162.99 psi.\u003c/li>\u003cli>Work the upper line of PR / (SE − 0.6P): 162.99 × 36 = 5,867.6.\u003c/li>\u003cli>Work the lower line: 17,000 − 97.8 = 16,902.2.\u003c/li>\u003cli>Divide to get 0.347 in.\u003c/li>\u003c/ol>\u003cp>Leave out the head and you get 5,400 ÷ 16,910 = 0.319 in. That wrong value will probably be one of the choices. For liquids other than water, multiply by specific gravity.\u003c/p>"
    },
    {
      "heading": "Worked problem 2: pressure rating of a corroded shell",
      "html": "\u003cp>Use the same vessel. The shell at that elevation now measures 0.400 in. Take the inside radius as 36 in. in this condition. Turn the formula around: P = SEt / (R + 0.6t).\u003c/p>\u003col>\u003cli>SEt is 17,000 × 0.400 = 6,800.\u003c/li>\u003cli>R + 0.6t is 36 + 0.24 = 36.24.\u003c/li>\u003cli>The part can hold 6,800 ÷ 36.24 = 187.6 psi.\u003c/li>\u003cli>Subtract the static head: 187.6 − 13.0 = 174.6 psi at the top of the vessel.\u003c/li>\u003c/ol>\u003cp>The direction of the head correction is the trap. Going from top pressure to a part, add it. Going from a part back to the top, subtract it. The lowest result among all parts sets the vessel rating.\u003c/p>\u003cp>If you are asked for the maximum allowable working pressure at a future date, first reduce the wall by the expected loss. API 510 has its own rule for how much loss to allow, so open Section 7 before you pick a factor.\u003c/p>"
    },
    {
      "heading": "Worked problem 3: corrosion rate to inspection date",
      "html": "\u003cp>Rate and remaining life formulas belong to the closed-book list. They still turn up as the first step of longer problems, so they must be automatic.\u003c/p>\u003ctable>\u003ccaption>Example thickness history at one location\u003c/caption>\u003cthead>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Value\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>Previous reading\u003c/td>\u003ctd>0.500 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Current reading, 6 years later\u003c/td>\u003ctd>0.470 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Required thickness\u003c/td>\u003ctd>0.420 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Metal loss\u003c/td>\u003ctd>0.030 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Corrosion rate\u003c/td>\u003ctd>0.030 ÷ 6 = 0.005 in. per year\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Remaining corrosion allowance\u003c/td>\u003ctd>0.470 − 0.420 = 0.050 in.\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Remaining life\u003c/td>\u003ctd>0.050 ÷ 0.005 = 10 years\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>The question may then ask for the next internal or external inspection date. Apply the interval rule in Section 6 of the current API 510. Half the remaining life is 5 years here, and the code sets the caps and exceptions around that figure. Check whether the question gives both a short-term and a long-term rate, and which one the code tells you to use.\u003c/p>"
    },
    {
      "heading": "Five habits that waste minutes",
      "html": "\u003cul>\u003cli>Opening a file before you know what you want. Name the paragraph first.\u003c/li>\u003cli>Scrolling through tables. Learn the table number, and read the notes under it.\u003c/li>\u003cli>Rounding early. Keep four figures until the end, then match the choices.\u003c/li>\u003cli>Reading only the first half of a paragraph. Exceptions often sit in the last line.\u003c/li>\u003cli>Arguing with a trial question. Thirty of the 170 do not count, and a strange one may be among them. Answer it and go.\u003c/li>\u003c/ul>\u003cp>Units deserve a separate check. Welding questions like to swap leg and throat. For an equal-leg fillet, throat is about 0.7 of the leg. A 3/8 in. leg gives 0.375 × 0.7 = 0.26 in. of throat.\u003c/p>"
    },
    {
      "heading": "A six-week speed drill",
      "html": "\u003cp>Speed comes from repetition on screen. If you have legal PDF copies, practise with those and leave your paper books shut.\u003c/p>\u003ctable>\u003ccaption>Example drill plan\u003c/caption>\u003cthead>\u003ctr>\u003cth>Week\u003c/th>\u003cth>Drill\u003c/th>\u003cth>Target\u003c/th>\u003c/tr>\u003c/thead>\u003ctbody>\u003ctr>\u003ctd>1\u003c/td>\u003ctd>Write the paragraph map from memory each day\u003c/td>\u003ctd>No blanks by Friday\u003c/td>\u003c/tr>\u003ctr>\u003ctd>2\u003c/td>\u003ctd>20 single look-ups, on screen\u003c/td>\u003ctd>40 minutes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>3\u003c/td>\u003ctd>10 thickness and rating problems\u003c/td>\u003ctd>60 minutes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>4\u003c/td>\u003ctd>10 test pressure, impact and weld problems\u003c/td>\u003ctd>60 minutes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>5\u003c/td>\u003ctd>30 mixed questions, three passes\u003c/td>\u003ctd>112 minutes\u003c/td>\u003c/tr>\u003ctr>\u003ctd>6\u003c/td>\u003ctd>60 mixed questions after a 165-minute closed-book paper\u003c/td>\u003ctd>225 minutes\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>Week six matters most. Many people have never done the open half when tired. Record each miss under one of three headings: did not know, could not find, or slipped in arithmetic. The cure is different for each.\u003c/p>"
    },
    {
      "heading": "Worked problem 4: choosing the joint efficiency",
      "html": "\u003cp>This is the look-up that decides many thickness questions. Follow the same order each time, with the tables open.\u003c/p>\u003col>\u003cli>Identify the weld that matters. For hoop stress in a shell, it is the longitudinal seam.\u003c/li>\u003cli>Find the joint type: double-welded butt, single-welded with backing, and so on.\u003c/li>\u003cli>Find the extent of radiography given in the question, and convert it to full, spot or none.\u003c/li>\u003cli>Read the value in the UW-12 table for that joint type and extent.\u003c/li>\u003cli>Check whether the head is seamless, since a separate rule can apply to seamless parts.\u003c/li>\u003cli>Carry the value into the shell or head formula.\u003c/li>\u003c/ol>\u003cp>Example of the effect: P is 200 psi, R is 30 in. and S is 20,000 psi. With E of 1.0 the thickness is 6,000 ÷ 19,880 = 0.302 in. With E of 0.85 it is 6,000 ÷ 16,880 = 0.355 in. With E of 0.70 it is 6,000 ÷ 13,880 = 0.432 in. The spread is 0.13 in., and each figure could appear as a choice.\u003c/p>\u003cp>Radiography marks on a nameplate, such as RT 1 or RT 3, are shorthand for extent. Know where Section VIII defines them, so you can find the text in seconds.\u003c/p>"
    },
    {
      "heading": "When you cannot find the paragraph",
      "html": "\u003cp>It will happen. Give yourself a fixed routine so that one question does not eat ten minutes.\u003c/p>\u003cul>\u003cli>At two minutes, ask which document would own the rule. In-service duties sit in API 510. New construction sits in Section VIII. Repair methods sit in PCC-2.\u003c/li>\u003cli>At three minutes, look at the section headings of that document, not the text.\u003c/li>\u003cli>At four minutes, cross out choices that break a rule you know, pick one and remember the topic.\u003c/li>\u003cli>Return in the last pass only if time remains.\u003c/li>\u003c/ul>\u003cp>A useful clue is the verb. “Shall be approved by” often points to the authority rules in API 510. “Shall be tested at” points to the construction code. A question about who may authorize an alteration will not be answered in Section VIII, however long you scroll.\u003c/p>\u003cp>Do not let a hard item upset the next one. The section has 60 questions, so a single miss is a small loss. Three easy ones left blank at the end cost more.\u003c/p>"
    },
    {
      "heading": "If you plan 510, 570 and 653 in one year",
      "html": "\u003cp>The tutorial covers all three exams with one format, so this method carries over. The code maps do not. Section VIII serves 510. B31.3 serves 570. The tank exam uses API 653 with the tank construction and related standards on its own sheet.\u003c/p>\u003cp>An example year puts 510 in the first window, 570 in the next and 653 last, with four months between them. Reuse your welding, examination and damage notes, and draw a new paragraph map each time. Do this only if you have the documented field time for each type of equipment. If one falls short, move it to the following year.\u003c/p>\u003cp>If you have not settled on an order, read \u003ca href=\"/study/api-510-vs-api-570-which-cert-first\">which exam to take first\u003c/a>. The \u003ca href=\"/api-510\">API 510 page\u003c/a> explains the program.\u003c/p>"
    }
  ],
  "faq": [
    {
      "q": "Can I bring my own code books to the API 510 exam?",
      "a": "No. The test centre supplies the permitted code sections as PDF files on the computer. Personal books, notes and tabs are not allowed."
    },
    {
      "q": "How long is the open-book part?",
      "a": "It is 3.75 hours for 60 questions. The closed-book part before lunch is 2.75 hours for 110 questions."
    },
    {
      "q": "Can I go back to closed-book questions after lunch?",
      "a": "No. API’s tutorial says a submitted section cannot be reopened, and unanswered questions count as incorrect."
    },
    {
      "q": "May I use a calculator?",
      "a": "There is one on screen, and the tutorial says you can ask the proctor for a handheld model at a test centre."
    },
    {
      "q": "Should I guess when I run out of time?",
      "a": "Yes. A blank is marked incorrect, so an answer can only help. Leave the last few minutes to fill gaps."
    },
    {
      "q": "Which edition of the codes will be on the screen?",
      "a": "The editions and sections on the effectivity sheet for your exam window. Download that sheet before you buy or borrow any standard."
    }
  ],
  "related": [
    "/api-510",
    "/study/api-510-vs-api-570-which-cert-first",
    "/study"
  ],
  "references": [
    {
      "label": "API 510 certification page",
      "url": "https://www.api.org/products-and-services/individual-certification-programs/certifications/api510"
    },
    {
      "label": "API 510 body of knowledge, September 2026 to May 2027",
      "url": "https://www.api.org/-/media/Files/Certification/ICP/ICP-Certification-Programs/510/2026/Sept%202026%20510%20BOK_final%20(1).pdf"
    },
    {
      "label": "API exam tutorial for 510, 570 and 653",
      "url": "https://www.api.org/-/media/files/certification/icp/examinations/icp-pd-201a_icp%20tutorial%20510_570_653.pdf"
    },
    {
      "label": "API certification policies",
      "url": "https://www.api.org/products-and-services/individual-certification-programs/policies"
    }
  ],
  "modified": "2026-12-30"
};

export const metadata: Metadata = {
  title: { absolute: article.title },
  description: article.description,
  alternates: { canonical: "https://api-certification-guide.vercel.app/study/open-book-questions-api-510-test-strategy" },
  robots: { index: true, follow: true },
  openGraph: { title: article.title, description: article.description, url: "https://api-certification-guide.vercel.app/study/open-book-questions-api-510-test-strategy", type: 'article' },
};

export default function Page() {
  return <DeepArticle article={article} />;
}
