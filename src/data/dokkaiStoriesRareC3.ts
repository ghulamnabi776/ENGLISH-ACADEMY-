import type { DokkaiPassage } from "../types/studio";
import { createStory } from "./dokkaiStoryBuilder";
import { ANIME_SCENES } from "./scenes";

export const RARE_C2_C3_PASSAGES: DokkaiPassage[] = [
  createStory({
    id: "ielts-c2-palimpsest-archives",
    level: "C2",
    titleJp: "Streamlining Workflow Bottlenecks Before Burnout Takes Hold",
    titleEn: "C2 · Modern Workplace & Operational Management",
    description:
      "Examine why organizations rely on redundant approvals and obsolete tools until a workflow overhaul relieves team burnout.",
    genres: ["Work", "Society", "Academic"],
    animeTheme: "japaneseCastleMist",
    image: ANIME_SCENES.japaneseCastleMist,
    pages: [
      {
        heading: "Paragraph A · Hidden Bottlenecks and Mounting Backlog",
        sentences: [
          {
            jp: "When rapid growth collides with obsolete reporting habits, teams quietly accumulate a frustrating backlog behind every tiny bottleneck.",
            romaji: "Key pattern: outdated habits slow modern workflows and pile up delayed tasks.",
            en: "Outdated reporting routines trap fast-moving teams behind hidden delays and unfinished work.",
            ur: "جب تیز ترقی فرسودہ رپورٹنگ کی عادتوں سے ٹکراتی ہے تو ٹیموں کے پاس ہر چھوٹی رکاوٹ کے پیچھے بقایا کام کا انبار جمع ہو جاتا ہے۔",
            sd: "جڏهن تيز ترقي پراڻين عادتن سان ٽڪرائجي ٿي، تڏهن هر ننڍي رنڊڪ پويان رهيل ڪم جو ڍير جمع ٿي وڃي ٿو.",
          },
          {
            jp: "Rather than taking accountability to streamline redundant sign-offs, reluctant managers often delegate routine fixes downward while demanding unrealistic output.",
            romaji: "Root cause: leaders hesitate to cut duplicate approvals and overload staff instead.",
            en: "Hesitant managers keep unnecessary approvals in place and pass extra pressure down to staff.",
            ur: "غیر ضروری منظوریوں کو کم کرنے کی ذمہ داری لینے کے بجائے ہچکچانے والے مینیجر اکثر اضافی کام ماتحتوں کو سونپ دیتے ہیں اور غیر حقیقی نتائج مانگتے ہیں۔",
            sd: "غير ضروري مرحلا گهٽائڻ بدران هٻڪندڙ مينيجر عام ڪم هيٺين اسٽاف ڏانهن سونپي وڌيڪ نتيجن جي گهر ڪن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "obsolete", reading: "/ˌɒb.səˈliːt/", meaning: "outdated and no longer practical because newer tools exist" },
          { word: "backlog", reading: "/ˈbæk.lɒɡ/", meaning: "an accumulation of unfinished tasks waiting to be cleared" },
          { word: "bottleneck", reading: "/ˈbɒt.əl.nɛk/", meaning: "a narrow stage that slows down an entire workflow" },
          { word: "redundant", reading: "/rɪˈdʌn.dənt/", meaning: "unnecessary because it duplicates something already done" },
          { word: "delegate", reading: "/ˈdɛl.ɪ.ɡeɪt/", meaning: "assign tasks or authority to another team member" },
        ],
      },
      {
        heading: "Paragraph B · Measuring Outcomes and Preventing Burnout",
        sentences: [
          {
            jp: "Although employees initially feel skeptical about any structural overhaul, setting a clear benchmark helps teams prioritize urgent tasks without constant overtime.",
            romaji: "Solution: transparent standards clarify priorities and win back team trust.",
            en: "Clear benchmarks help skeptical staff focus on top priorities instead of frantic busywork.",
            ur: "اگرچہ ملازمین شروع میں کسی بھی بڑی تبدیلی پر شکی ہوتے ہیں، لیکن واضح معیار طے کرنے سے ٹیمیں اوور ٹائم کے بغیر اہم کاموں کو ترجیح دے پاتی ہیں۔",
            sd: "جيتوڻيڪ ملازم شروعات ۾ شڪي هوندا آهن، پر واضح معيار مقرر ڪرڻ سان ٽيمون ضروري ڪمن کي ترجيح ڏئي سگهن ٿيون.",
          },
          {
            jp: "Only when leadership safeguards recovery hours and expedites legitimate reimbursements can an organization prevent chronic burnout and costly turnover.",
            romaji: "Long-term payoff: fair policies retain skilled workers and stabilize output.",
            en: "Protecting rest time and paying expenses promptly stops exhaustion and resignations.",
            ur: "صرف تب ہی جب قیادت آرام کے اوقات کی حفاظت کرے اور واجب الادا رقم کی ادائیگی تیز کرے، ادارہ شدید تھکاوٹ اور ملازمین کے چھوڑنے کے نقصان سے بچ سکتا ہے۔",
            sd: "جڏهن قيادت آرام جي وقت جي حفاظت ڪري ۽ خرچن جي ادائيگي تڪڙي ڪري، تڏهن ئي سخت ٿڪاوٽ ۽ ملازمن جي وڃڻ کان بچي سگهجي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "skeptical", reading: "/ˈskɛp.tɪ.kəl/", meaning: "doubting claims until solid proof appears" },
          { word: "overhaul", reading: "/ˈoʊ.vər.hɔːl/", meaning: "thoroughly reorganize or modernize a system" },
          { word: "benchmark", reading: "/ˈbɛntʃ.mɑːrk/", meaning: "standard reference point used to evaluate results" },
          { word: "prioritize", reading: "/praɪˈɒr.ɪ.taɪz/", meaning: "handle the most important tasks first" },
          { word: "burnout", reading: "/ˈbɜːrn.aʊt/", meaning: "severe physical and mental exhaustion from prolonged overwork" },
          { word: "turnover", reading: "/ˈtɜːrnˌoʊ.vər/", meaning: "the rate at which employees leave and must be replaced" },
        ],
      },
    ],
    question: "Why do fast-growing teams often accumulate a serious backlog of work?",
    options: [
      "Employees refuse to use modern digital calendars",
      "Outdated workflows and redundant approvals create bottlenecks that stall progress",
      "Clear benchmarks force everyone to leave early",
      "Reimbursements are processed too quickly by finance teams",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c2-palimpsest-archives-q1",
        question: "Why do fast-growing teams often accumulate a serious backlog of work?",
        options: [
          "Employees refuse to use modern digital calendars",
          "Outdated workflows and redundant approvals create bottlenecks that stall progress",
          "Clear benchmarks force everyone to leave early",
          "Reimbursements are processed too quickly by finance teams",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A states that obsolete reporting habits, redundant sign-offs, and bottlenecks build up a backlog.",
      },
      {
        id: "ielts-c2-palimpsest-archives-q2",
        question: "YES / NO / NOT GIVEN: Protecting employee rest and fair expense policies helps curb staff turnover.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 0,
        explanationRomaji: "YES — Paragraph B explicitly says safeguarding recovery hours and expediting reimbursements prevents chronic burnout and turnover.",
      },
      {
        id: "ielts-c2-palimpsest-archives-q3",
        question: "In Paragraph A, what does 'redundant' mean?",
        options: [
          "Urgent and confidential",
          "Unnecessary because it duplicates existing effort",
          "Financially profitable",
          "Approved unanimously",
        ],
        answerIndex: 1,
        explanationRomaji: "Redundant means unnecessary because it repeats something already done.",
      },
    ],
  }),

  createStory({
    id: "ielts-c2-circadian-zeitgebers",
    level: "C2",
    titleJp: "Alleviating Digital Fatigue and Sleepless Routine Drift",
    titleEn: "C2 · Everyday Health, Focus & Digital Habits",
    description:
      "Explore how hectic schedules, late-night screen glare, and sluggish mornings harm focus—and practical precautions that restore tranquil sleep.",
    genres: ["Health", "Daily Life", "Technology"],
    animeTheme: "starryObservatory",
    image: ANIME_SCENES.starryObservatory,
    pages: [
      {
        heading: "Paragraph A · Hectic Evenings and Sluggish Mornings",
        sentences: [
          {
            jp: "When hectic workdays bleed past midnight, checking urgent alerts in bed makes restless sleep almost inevitable.",
            romaji: "Key link: late-night notifications sabotage deep rest.",
            en: "Answering work messages late at night reliably ruins deep sleep quality.",
            ur: "جب مصروف ترین دن آدھی رات کے بعد بھی جاری رہیں تو بستر میں ضروری پیغامات دیکھنے سے بے چین نیند تقریباً ناگزیر ہو جاتی ہے۔",
            sd: "جڏهن مصروف ڏينهن اڌ رات کان پوءِ به جاري رهي، تڏهن بستري ۾ پيغام ڏسڻ سان خراب ننڊ لازمي ٿي وڃي ٿي.",
          },
          {
            jp: "By dawn, people wake feeling sluggish and overwhelmed, tempted to procrastinate on demanding tasks rather than tackling them steadily.",
            romaji: "Morning effect: poor sleep triggers daytime procrastination and exhaustion.",
            en: "Tired mornings leave people slow, stressed, and inclined to put off hard jobs.",
            ur: "صبح ہوتے ہی لوگ سست اور دباؤ کا شکار محسوس کرتے ہیں اور مشکل کام کرنے کے بجائے ٹال مٹول پر مجبور ہو جاتے ہیں۔",
            sd: "صبح جو ماڻهو سست ۽ دٻاءُ جو شڪار محسوس ڪن ٿا ۽ مشڪل ڪم ٽارڻ لڳن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "hectic", reading: "/ˈhɛk.tɪk/", meaning: "full of frantic rush, tight deadlines, and nonstop activity" },
          { word: "inevitable", reading: "/ɪnˈɛv.ɪ.tə.bəl/", meaning: "certain to happen and impossible to avoid" },
          { word: "sluggish", reading: "/ˈslʌɡ.ɪʃ/", meaning: "moving, thinking, or recovering unusually slowly" },
          { word: "overwhelming", reading: "/ˌoʊ.vərˈwɛl.mɪŋ/", meaning: "so heavy or intense that it feels impossible to manage" },
          { word: "procrastinate", reading: "/prəˈkræs.tɪ.neɪt/", meaning: "keep delaying important tasks until the last minute" },
        ],
      },
      {
        heading: "Paragraph B · Simple Precautions That Restore Balance",
        sentences: [
          {
            jp: "Fortunately, even modest precautions—such as silencing phones after dinner and taking a tranquil evening walk—rapidly alleviate next-day exhaustion.",
            romaji: "Practical fix: small evening boundaries relieve morning brain fog.",
            en: "Simple phone-free evenings and calm walks noticeably reduce next-day fatigue.",
            ur: "خوش قسمتی سے معمولی احتیاطی تدابیر، مثلاً رات کے کھانے کے بعد فون بند رکھنا اور پرسکون چہل قدمی، اگلے دن کی تھکان کو تیزی سے کم کر دیتی ہیں۔",
            sd: "خوشقسمتيءَ سان ننڍيون احتياطي تدبيرون جيئن رات جو فون بند رکڻ ۽ پرسڪون سير، ٻئي ڏينهن جي ٿڪاوٽ گهٽائي ڇڏين ٿيون.",
          },
          {
            jp: "If teams compromise on realistic response deadlines instead of expecting instant replies, employees persevere without jeopardizing long-term health.",
            romaji: "Shared habit: reasonable expectations protect both output and well-being.",
            en: "Mutual agreements on response hours let staff stay consistent without burning out.",
            ur: "اگر ٹیمیں فوری جواب کی توقع کے بجائے مناسب اوقاتِ کار پر سمجھوتہ کر لیں تو ملازمین صحت کو خطرے میں ڈالے بغیر ثابت قدم رہ سکتے ہیں۔",
            sd: "جيڪڏهن ٽيمون فوري جواب بدران مناسب وقت تي سمجهوتو ڪن، ته ملازم صحت کي خطري ۾ وجهڻ بنا ڪم جاري رکي سگهن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "precaution", reading: "/prɪˈkɔː.ʃən/", meaning: "a preventive step taken early to avoid later harm" },
          { word: "tranquil", reading: "/ˈtræŋ.kwɪl/", meaning: "deeply peaceful, quiet, and free from disturbance" },
          { word: "alleviate", reading: "/əˈliː.vi.eɪt/", meaning: "make stress, pain, or difficulty lighter and easier to bear" },
          { word: "compromise", reading: "/ˈkɒm.prə.maɪz/", meaning: "mutual agreement where both sides adjust expectations" },
          { word: "persevere", reading: "/ˌpɜːr.sɪˈvɪər/", meaning: "keep going steadily despite fatigue or obstacles" },
        ],
      },
    ],
    question: "What does Paragraph A identify as a direct cause of sluggish mornings?",
    options: [
      "Drinking herbal tea after an evening walk",
      "Checking late-night work alerts in bed, which disrupts restful sleep",
      "Setting realistic daytime deadlines at work",
      "Leaving phones in another room overnight",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c2-circadian-zeitgebers-q1",
        question: "What does Paragraph A identify as a direct cause of sluggish mornings?",
        options: [
          "Drinking herbal tea after an evening walk",
          "Checking late-night work alerts in bed, which disrupts restful sleep",
          "Setting realistic daytime deadlines at work",
          "Leaving phones in another room overnight",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A explains that checking urgent alerts in bed ruins sleep and leaves people sluggish by dawn.",
      },
      {
        id: "ielts-c2-circadian-zeitgebers-q2",
        question: "In Paragraph B, what does 'alleviate' mean?",
        options: [
          "Make exhaustion much more painful",
          "Ease or reduce stress and tiredness",
          "Schedule extra midnight meetings",
          "Ignore physical warning signs",
        ],
        answerIndex: 1,
        explanationRomaji: "Alleviate means to make stress, pain, or hardship less severe.",
      },
      {
        id: "ielts-c2-circadian-zeitgebers-q3",
        question: "TRUE / FALSE / NOT GIVEN: Teams agreeing on realistic response times helps staff stay healthy.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 0,
        explanationRomaji: "TRUE — Paragraph B notes that compromising on realistic deadlines lets employees persevere without harming health.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-casuistry-rhetoric",
    level: "C3",
    titleJp: "Closing Legal Loopholes, Whistleblowers, and Public Accountability",
    titleEn: "C3 · Contracts, Consumer Rights & Ethics",
    description:
      "See how hidden fee loopholes spark consumer disputes, why whistleblowers matter, and how unbiased arbitration settles claims fairly.",
    genres: ["Society", "Work", "Academic"],
    animeTheme: "kyotoLanternAlley",
    image: ANIME_SCENES.kyotoLanternAlley,
    pages: [
      {
        heading: "Paragraph A · Hidden Loopholes and Evasive Replies",
        sentences: [
          {
            jp: "When service contracts bury automatic fees inside vague loopholes, angry customers frequently escalate complaints into formal litigation.",
            romaji: "Pattern: unfair fine print drives dissatisfied users toward court disputes.",
            en: "Sneaky contract gaps trigger heavy legal disputes when customers discover unexpected charges.",
            ur: "جب معاہدوں میں مبہم قانونی سقم کے اندر خفیہ فیسیں چھپائی جاتی ہیں تو ناراض صارفین اکثر شکایات کو باقاعدہ مقدمہ بازی تک لے جاتے ہیں۔",
            sd: "جڏهن معاهدن جي قانوني خالن ۾ لڪيل فيسون رکيون وڃن ٿيون، تڏهن ناراض گراهڪ شڪايت کي عدالتي مقدمي تائين وٺي وڃن ٿا.",
          },
          {
            jp: "Instead of rectifying billing errors promptly, negligent support desks sometimes offer evasive scripts or dismissive excuses that aggravate public backlash.",
            romaji: "Escalation: brushing off legitimate claims makes reputation damage worse.",
            en: "Dodging fair complaints with careless, brush-off answers only fuels public anger.",
            ur: "بلنگ کی غلطیاں فوراً درست کرنے کے بجائے غافل عملہ کبھی کبھار ٹال مٹول والے یا تحقیر آمیز بہانے بناتا ہے جو عوامی غصے کو مزید بھڑکا دیتے ہیں۔",
            sd: "غلطيون سڌارڻ بدران غافل عملو ڪڏهن ٽال مٽول وارا بهانا ٺاهي ماڻهن جي ڪاوڙ کي وڌيڪ ڀڙڪائي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "loophole", reading: "/ˈluːp.hoʊl/", meaning: "a gap or ambiguity in a rule used to bypass fairness" },
          { word: "litigation", reading: "/ˌlɪt.ɪˈɡeɪ.ʃən/", meaning: "the formal process of resolving a dispute through courts" },
          { word: "rectify", reading: "/ˈrɛk.tɪ.faɪ/", meaning: "correct an error or unfair situation properly" },
          { word: "negligent", reading: "/ˈnɛɡ.lɪ.dʒənt/", meaning: "failing to take proper care or fulfill a clear duty" },
          { word: "evasive", reading: "/ɪˈveɪ.sɪv/", meaning: "deliberately vague to avoid giving an honest answer" },
          { word: "aggravate", reading: "/ˈæɡ.rə.veɪt/", meaning: "make a bad situation or frustration worse" },
        ],
      },
      {
        heading: "Paragraph B · Whistleblowers, Substantiated Claims, and Arbitration",
        sentences: [
          {
            jp: "In landmark consumer scandals, courageous whistleblowers often provide internal emails that substantiate serious allegations without fear of retaliation.",
            romaji: "Turning point: insiders supply proof that confirms misconduct.",
            en: "Brave insiders share solid records proving fraud when rules protect them from payback.",
            ur: "بڑے اسکینڈلز میں باہمت اندرونی افراد اکثر ایسے ای میلز فراہم کرتے ہیں جو انتقامی کارروائی کے خوف کے بغیر سنگین الزامات کو ثبوت کے ساتھ ثابت کر دیتے ہیں۔",
            sd: "وڏن اسڪينڊلن ۾ باهمت ماڻهو اندروني ثبوت ڏين ٿا جيڪي انتقامي ڪارروائيءَ جي خوف بنا الزامن کي سچ ثابت ڪن ٿا.",
          },
          {
            jp: "To resolve disputes fairly, unbiased arbitration panels weigh every documented fact before issuing a binding verdict that holds firms accountable.",
            romaji: "Resolution: neutral panels deliver clear, enforceable accountability.",
            en: "Fair, independent arbitrators examine real proof and issue decisive rulings.",
            ur: "تنازعات کے منصفانہ حل کے لیے غیر جانبدار ثالثی پینل ہر دستاویزی ثبوت کا جائزہ لے کر حتمی فیصلہ سناتے ہیں جو اداروں کو جوابدہ ٹھہراتا ہے۔",
            sd: "تڪرارن جي منصفاڻي حل لاءِ غير جانبدار ثالثي پينل ثبوت جانچي حتمي فيصلو ٻڌائين ٿا جيڪو ادارن کي جوابده بڻائي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "whistleblower", reading: "/ˈwɪs.əlˌbloʊ.ər/", meaning: "an insider who exposes hidden fraud or unsafe practices" },
          { word: "substantiate", reading: "/səbˈstæn.ʃi.eɪt/", meaning: "prove a claim using solid, verifiable evidence" },
          { word: "allegation", reading: "/ˌæl.ɪˈɡeɪ.ʃən/", meaning: "a serious accusation not yet officially proven" },
          { word: "retaliation", reading: "/rɪˌtæl.iˈeɪ.ʃən/", meaning: "punishing someone in revenge for speaking up" },
          { word: "arbitration", reading: "/ˌɑːr.bɪˈtreɪ.ʃən/", meaning: "settling a dispute outside court via a neutral panel" },
          { word: "accountable", reading: "/əˈkaʊn.tə.bəl/", meaning: "responsible for explaining and fixing one's actions" },
        ],
      },
    ],
    question: "According to Paragraph A, what turns routine billing errors into major public disputes?",
    options: [
      "Issuing immediate refunds with a polite apology",
      "Contract loopholes combined with negligent, evasive customer support",
      "Publishing clear pricing terms on the homepage",
      "Inviting neutral arbitrators to review claims early",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c3-casuistry-rhetoric-q1",
        question: "According to Paragraph A, what turns routine billing errors into major public disputes?",
        options: [
          "Issuing immediate refunds with a polite apology",
          "Contract loopholes combined with negligent, evasive customer support",
          "Publishing clear pricing terms on the homepage",
          "Inviting neutral arbitrators to review claims early",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A states that vague loopholes, negligent desks, and evasive or dismissive excuses aggravate public backlash.",
      },
      {
        id: "ielts-c3-casuistry-rhetoric-q2",
        question: "How do whistleblowers assist formal consumer investigations in Paragraph B?",
        options: [
          "They hide internal emails from regulators",
          "They supply internal evidence that helps substantiate allegations",
          "They delay arbitration hearings indefinitely",
          "They rewrite corporate marketing slogans",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B explains whistleblowers provide internal emails that substantiate serious allegations.",
      },
      {
        id: "ielts-c3-casuistry-rhetoric-q3",
        question: "Which word in Paragraph B describes a fair panel with zero favoritism?",
        options: ["unbiased", "evasive", "dismissive", "negligent"],
        answerIndex: 0,
        explanationRomaji: "Unbiased means fair and free from prejudice or favoritism.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-antediluvian-hydrology",
    level: "C3",
    titleJp: "Navigating Economic Downturns With Contingency Planning",
    titleEn: "C3 · Personal Finance & Economic Resilience",
    description:
      "Learn how thrifty households build emergency reserves to cushion layoffs, stagnant wages, and sudden market downturns.",
    genres: ["Society", "Work", "Daily Life"],
    animeTheme: "kyotoAutumnBridge",
    image: ANIME_SCENES.kyotoAutumnBridge,
    pages: [
      {
        heading: "Paragraph A · Stagnant Wages and Sudden Layoffs",
        sentences: [
          {
            jp: "During an economic downturn, stagnant salaries and rising bills leave households vulnerable to unexpected layoffs or steep medical costs.",
            romaji: "Risk factor: flat paychecks paired with higher living expenses weaken stability.",
            en: "When prices rise while wages stall, families face sharp pressure from job cuts or sudden bills.",
            ur: "معاشی مندی کے دوران رکی ہوئی تنخواہوں اور بڑھتے بلوں کی وجہ سے خاندان اچانک برطرفی یا علاج کے بھاری اخراجات کے خطرے سے دوچار ہو جاتے ہیں۔",
            sd: "معاشي منديءَ دوران بيٺل پگهارن ۽ وڌندڙ بلن سبب گهراڻا اوچتي نوڪري وڃڻ يا علاج جي وڏن خرچن جي خطري ۾ اچي وڃن ٿا.",
          },
          {
            jp: "Without a modest contingency fund, one emergency can force borrowers to default on loans and jeopardize long-term savings.",
            romaji: "Consequence: missing a backup reserve escalates a short setback into debt trouble.",
            en: "Lacking emergency cash turns one surprise bill into missed payments and financial risk.",
            ur: "ہنگامی متبادل فنڈ نہ ہونے کی صورت میں ایک ہی اچانک مصیبت قرض کی ادائیگی میں ناکامی اور جمع پونجی کو خطرے میں ڈال سکتی ہے۔",
            sd: "هنگامي متبادل فنڊ نه هجڻ سبب هڪ اوچتو خرچ قرض نه لاهي سگهڻ ۽ بچت کي خطري ۾ وجهڻ جو سبب بڻجي سگهي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "downturn", reading: "/ˈdaʊn.tɜːrn/", meaning: "a noticeable decline in business, hiring, or economic strength" },
          { word: "stagnant", reading: "/ˈstæɡ.nənt/", meaning: "stuck without growth, movement, or improvement" },
          { word: "vulnerable", reading: "/ˈvʌl.nər.ə.bəl/", meaning: "exposed and easily hurt financially, physically, or emotionally" },
          { word: "layoff", reading: "/ˈleɪ.ɒf/", meaning: "job termination caused by company budget cuts rather than poor work" },
          { word: "contingency", reading: "/kənˈtɪn.dʒən.si/", meaning: "a practical backup reserve or plan prepared for emergencies" },
          { word: "default", reading: "/dɪˈfɔːlt/", meaning: "fail to make a loan payment by its required due date" },
        ],
      },
      {
        heading: "Paragraph B · Thrifty Habits Over Reckless Spending",
        sentences: [
          {
            jp: "Rather than making impulsive purchases on credit, thrifty planners audit monthly subscriptions and downsize avoidable expenses before trouble hits.",
            romaji: "Smart habit: cutting waste early protects freedom later.",
            en: "Careful budgeters cancel unused services and trim costs calmly ahead of crises.",
            ur: "قرض لے کر جذباتی خریداری کرنے کے بجائے کفایت شعار لوگ ماہانہ اخراجات کا جائزہ لیتے ہیں اور مشکل آنے سے پہلے فالتو خرچ کم کر لیتے ہیں۔",
            sd: "قرض کڻي جذباتي خريداري ڪرڻ بدران ڪفايت شعار ماڻهو مهيني جا خرچ جاچي فضول خرچي گهٽائي ڇڏين ٿا.",
          },
          {
            jp: "While severance pay offers brief relief after job loss, diversified freelance skills and prudent savings cushion any turbulent fallout.",
            romaji: "Resilience formula: multiple income options plus discipline absorb shocks.",
            en: "Adaptable work skills alongside steady savings soften unpredictable career changes.",
            ur: "اگرچہ ملازمت ختم ہونے کا معاوضہ وقتی سہارا دیتا ہے، لیکن آزادانہ ہنر اور دانشمندانہ بچت ہر ہنگامہ خیز اثر کو سنبھال لیتے ہیں۔",
            sd: "جيتوڻيڪ نوڪري ختم ٿيڻ جو معاوضو وقتي سهارو ڏئي ٿو، پر آزاد هنر ۽ سمجھداريءَ واري بچت هر اوچتي جھٽڪي کان بچائي ٿي.",
          },
        ],
        vocabNotes: [
          { word: "impulsive", reading: "/ɪmˈpʌl.sɪv/", meaning: "acting suddenly on emotion without weighing consequences" },
          { word: "thrifty", reading: "/ˈθrɪf.ti/", meaning: "careful with money and avoiding waste sensibly" },
          { word: "downsize", reading: "/ˈdaʊn.saɪz/", meaning: "reduce monthly commitments, space, or living costs" },
          { word: "severance", reading: "/ˈsɛv.ər.əns/", meaning: "financial payment given when an employer ends a job" },
          { word: "turbulent", reading: "/ˈtɜːr.bjʊ.lənt/", meaning: "marked by sudden disruption, instability, or stress" },
          { word: "fallout", reading: "/ˈfɔːl.aʊt/", meaning: "unpleasant side effects continuing after a difficult event" },
        ],
      },
    ],
    question: "Why can one emergency severely harm a family during a downturn according to Paragraph A?",
    options: [
      "Banks double interest rates exclusively for thrifty savers",
      "Without a contingency reserve, one surprise cost can trigger loan default",
      "Freelance skills permanently replace all full-time jobs",
      "Stagnant salaries always eliminate household utility bills",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c3-antediluvian-hydrology-q1",
        question: "Why can one emergency severely harm a family during a downturn according to Paragraph A?",
        options: [
          "Banks double interest rates exclusively for thrifty savers",
          "Without a contingency reserve, one surprise cost can trigger loan default",
          "Freelance skills permanently replace all full-time jobs",
          "Stagnant salaries always eliminate household utility bills",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A states that without a contingency fund, one emergency can force borrowers to default on loans.",
      },
      {
        id: "ielts-c3-antediluvian-hydrology-q2",
        question: "How does 'thrifty' behavior differ from 'impulsive' spending in Paragraph B?",
        options: [
          "Thrifty planners audit costs and downsize avoidable expenses early",
          "Thrifty planners rely completely on unverified credit loans",
          "Impulsive buyers save extra contingency cash each month",
          "Both habits produce identical financial outcomes",
        ],
        answerIndex: 0,
        explanationRomaji: "Paragraph B contrasts impulsive credit purchases with thrifty planners auditing subscriptions and downsizing costs.",
      },
      {
        id: "ielts-c3-antediluvian-hydrology-q3",
        question: "YES / NO / NOT GIVEN: Severance pay alone guarantees permanent income stability.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — Paragraph B says severance offers only 'brief relief', whereas adaptable skills and savings cushion fallout.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-aporia-epistemology",
    level: "C3",
    titleJp: "Spotting Online Phishing Scams and Preventing Critical Outages",
    titleEn: "C3 · Everyday Cybersecurity & Digital Safety",
    description:
      "Understand how fraudulent phishing messages exploit human trust, why teams encrypt sensitive accounts, and how engineers troubleshoot sudden outages.",
    genres: ["Technology", "Daily Life", "Work"],
    animeTheme: "arashiyamaDawn",
    image: ANIME_SCENES.arashiyamaDawn,
    pages: [
      {
        heading: "Paragraph A · Sophisticated Scams and Verification Habits",
        sentences: [
          {
            jp: "Modern phishing scams rarely look sloppy; deceitful links mimic official banks so convincingly that busy users overlook subtle warning clues.",
            romaji: "Threat profile: polished fake alerts trick rushed users into clicking unsafe links.",
            en: "Realistic fake emails imitate trusted banks closely enough to fool tired readers.",
            ur: "آج کل کے جعلی فشنگ فراڈ شاذ و نادر ہی اناڑی لگتے ہیں؛ دھوکہ باز لنک اصل بینکوں کی اتنی ہوبہو نقل کرتے ہیں کہ مصروف صارفین باریک اشاروں کو نظرانداز کر دیتے ہیں۔",
            sd: "اڄڪلهه جا فشنگ فراڊ تمام چالاڪ آهن؛ دوکيباز لنڪس اصلي بينڪن جهڙا لڳن ٿا جنهن ڪري مصروف ماڻهو ننڍا اشارا نظرانداز ڪري ويهن ٿا.",
          },
          {
            jp: "Because even a single leaked password can jeopardize whole accounts, companies now authenticate every login and encrypt stored files automatically.",
            romaji: "Defense: strong identity verification plus encryption limit breach fallout.",
            en: "Multi-step verification and encrypted records keep private accounts protected even under attack.",
            ur: "چونکہ ایک بھی پاسورڈ لیک ہونا پورے اکاؤنٹ کو خطرے میں ڈال سکتا ہے، اس لیے ادارے اب ہر لاگ ان کی تصدیق کرتے ہیں اور محفوظ ڈیٹا کو خفیہ کوڈ میں تبدیل رکھتے ہیں۔",
            sd: "هڪ پاسورڊ ليڪ ٿيڻ به سڄو اڪائونٽ خطري ۾ وجهي سگهي ٿو، تنهنڪري هاڻي هر لاگ ان جي تصديق ۽ فائلن کي ڳجهي ڪوڊ ۾ محفوظ رکيو وڃي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "phishing", reading: "/ˈfɪʃ.ɪŋ/", meaning: "fake emails or texts pretending to be trusted firms to steal logins" },
          { word: "scam", reading: "/skæm/", meaning: "a dishonest scheme designed to trick people out of money" },
          { word: "deceitful", reading: "/dɪˈsiːt.fəl/", meaning: "dishonestly misleading others through hidden lies" },
          { word: "subtle", reading: "/ˈsʌt.əl/", meaning: "slight and easy to miss unless paying close attention" },
          { word: "authenticate", reading: "/ɔːˈθɛn.tɪ.keɪt/", meaning: "verify that a user or login request is genuinely authorized" },
          { word: "encrypt", reading: "/ɪnˈkrɪpt/", meaning: "convert sensitive messages or files into unreadable secure code" },
        ],
      },
      {
        heading: "Paragraph B · Troubleshooting Outages Without Panic",
        sentences: [
          {
            jp: "When a software glitch triggers a nationwide service outage, skilled engineers calibrate backup servers and troubleshoot root causes methodically.",
            romaji: "Incident response: calm diagnostics beat frantic guesswork.",
            en: "Trained specialists track down system failures step-by-step instead of guessing blindly.",
            ur: "جب کوئی سافٹ ویئر خرابی ملک گیر سروس کی بندش کا باعث بنتی ہے تو ماہر انجینئر بیک اپ سرورز کی ترتیب درست کرتے ہیں اور اصل وجہ ڈھونڈ کر ٹھیک کرتے ہیں۔",
            sd: "جڏهن ڪنهن فني خرابيءَ سبب سروس بند ٿئي ٿي ته ماهر انجنيئر بيڪ اپ سرور سيٽ ڪري قدم به قدم خرابي سڌارين ٿا.",
          },
          {
            jp: "Rather than hiding a malfunction behind superficial press lines, trustworthy platforms explain exact repercussions and safeguard user data transparently.",
            romaji: "Trust principle: honest disclosure earns far more respect than vague excuses.",
            en: "Reliable companies explain technical failures openly instead of offering shallow excuses.",
            ur: "تکنیکی خرابی کو سطحی بیانات کے پیچھے چھپانے کے بجائے قابلِ اعتماد ادارے اصل اثرات واضح کرتے ہیں اور صارفین کے ڈیٹا کا تحفظ یقینی بناتے ہیں۔",
            sd: "مٿاڇرن بهانن بدران قابل اعتماد ادارا فني خرابيءَ جا اصل اثر صاف ٻڌائين ٿا ۽ صارفين جي ڊيٽا محفوظ رکن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "glitch", reading: "/ɡlɪtʃ/", meaning: "a sudden minor software bug or technical hiccup" },
          { word: "outage", reading: "/ˈaʊ.tɪdʒ/", meaning: "a temporary shutdown of electricity, internet, or digital service" },
          { word: "troubleshoot", reading: "/ˈtrʌb.əl.ʃuːt/", meaning: "locate and repair the exact source of a system fault" },
          { word: "malfunction", reading: "/ˌmælˈfʌŋk.ʃən/", meaning: "fail to work properly because of a hardware or code fault" },
          { word: "superficial", reading: "/ˌsuː.pərˈfɪʃ.əl/", meaning: "only on the surface; lacking honesty, care, or real depth" },
          { word: "trustworthy", reading: "/ˈtrʌstˌwɜːr.ði/", meaning: "honest, reliable, and deserving steady confidence" },
        ],
      },
    ],
    question: "Why do busy people frequently fall victim to modern phishing scams?",
    options: [
      "Scammers exclusively send blank messages with zero links",
      "Deceitful messages imitate real banks closely, hiding subtle clues rushed readers miss",
      "Encrypting files disables official banking websites",
      "Outages automatically reveal passwords publicly",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c3-aporia-epistemology-q1",
        question: "Why do busy people frequently fall victim to modern phishing scams?",
        options: [
          "Scammers exclusively send blank messages with zero links",
          "Deceitful messages imitate real banks closely, hiding subtle clues rushed readers miss",
          "Encrypting files disables official banking websites",
          "Outages automatically reveal passwords publicly",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A states modern phishing looks convincing and causes busy users to overlook subtle warning clues.",
      },
      {
        id: "ielts-c3-aporia-epistemology-q2",
        question: "How do trustworthy platforms respond when a malfunction causes an outage?",
        options: [
          "They issue superficial excuses to hide the failure",
          "They troubleshoot systematically and explain repercussions openly",
          "They delete user passwords permanently",
          "They blame customers for calibrating servers",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B contrasts superficial press lines with trustworthy platforms troubleshooting issues and explaining repercussions.",
      },
      {
        id: "ielts-c3-aporia-epistemology-q3",
        question: "In Paragraph A, what does 'authenticate' mean?",
        options: [
          "Erase backup files immediately",
          "Verify that a login or user is genuine and permitted",
          "Broadcast private data publicly",
          "Delay server updates indefinitely",
        ],
        answerIndex: 1,
        explanationRomaji: "Authenticate means to prove and verify that a user or document is genuine.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-urban-anomie",
    level: "C3",
    titleJp: "Tactful Communication, Empathy, and Unanimous Community Trust",
    titleEn: "C3 · Everyday Leadership & Healthy Relationships",
    description:
      "Contrast patronizing arrogance and biased rumors with assertive, empathetic dialogue that turns community stalemates into unanimous cooperation.",
    genres: ["Society", "Daily Life", "Work"],
    animeTheme: "toriiMistLake",
    image: ANIME_SCENES.toriiMistLake,
    pages: [
      {
        heading: "Paragraph A · Why Patronizing Tone Creates Stalemates",
        sentences: [
          {
            jp: "In neighborhood meetings, nothing creates a faster deadlock than an outspoken speaker using a patronizing or condescending tone toward neighbors.",
            romaji: "Communication trap: talking down to people shuts down honest problem-solving.",
            en: "Treating listeners as inferior quickly turns shared discussions into bitter standoffs.",
            ur: "محلے کے اجلاسوں میں کوئی چیز اتنی تیزی سے تعطل پیدا نہیں کرتی جتنا کسی بے باک مقرر کا دوسروں کے ساتھ متکبرانہ اور کمتر سمجھنے والا لہجہ۔",
            sd: "پاڙي جي گڏجاڻين ۾ ٻين کي گهٽ سمجهڻ وارو تڪبر ڀريو لهجو سڀ کان تڪڙو تڪرار ۽ اٽڪاءُ پيدا ڪري ٿو.",
          },
          {
            jp: "When biased rumors and manipulative comments replace calm facts, constructive neighbors withdraw and grow resentful instead of cooperating.",
            romaji: "Result: unfair gossip breeds quiet resentment and disengagement.",
            en: "One-sided gossip and emotional manipulation push helpful community members away.",
            ur: "جب متعصب افواہیں اور چالاک باتیں ٹھوس حقائق کی جگہ لے لیں تو مثبت سوچ رکھنے والے لوگ تعاون کرنے کے بجائے دل میں رنجش لے کر پیچھے ہٹ جاتے ہیں۔",
            sd: "جڏهن طرفدار افواهه ۽ چالاڪ ڳالهيون حقيقت جي جاءِ وٺن ٿيون، تڏهن سٺا ماڻهو دل ۾ ناراضگي رکي پري هٽي وڃن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "deadlock", reading: "/ˈdɛd.lɒk/", meaning: "complete standstill where neither side will budge" },
          { word: "outspoken", reading: "/ˌaʊtˈspoʊ.kən/", meaning: "stating strong opinions directly without holding back" },
          { word: "patronizing", reading: "/ˈpæt.rə.naɪ.zɪŋ/", meaning: "speaking down to others as though you are far superior" },
          { word: "biased", reading: "/ˈbaɪ.əst/", meaning: "unfairly favoring one side or view over another" },
          { word: "manipulative", reading: "/məˈnɪp.jʊ.lə.tɪv/", meaning: "cleverly steering people's emotions for selfish control" },
          { word: "resentful", reading: "/rɪˈzɛnt.fəl/", meaning: "holding lingering bitterness over unfair treatment" },
        ],
      },
      {
        heading: "Paragraph B · Assertive Empathy and Reconciling Differences",
        sentences: [
          {
            jp: "By contrast, tactful mediators combine assertive clarity with empathetic listening—reassuring worried residents before disagreements escalate.",
            romaji: "Effective leadership: firm honesty paired with genuine care.",
            en: "Skilled leaders speak clearly without hurting feelings and genuinely listen to worries.",
            ur: "اس کے برعکس باسلیقہ ثالث پراعتماد وضاحت کو ہمدردانہ سماعت کے ساتھ جوڑتے ہیں اور اختلاف بڑھنے سے پہلے فکرمند رہائشیوں کو تسلی دیتے ہیں۔",
            sd: "ان جي ابتڙ سليقي وارا ثالث پراعتماد وضاحت سان گڏ همدرديءَ سان ڳالهه ٻڌن ٿا ۽ فڪرمند رهواسين کي تسلي ڏين ٿا.",
          },
          {
            jp: "Once competing voices reconcile practical priorities, even sharp disputes soften into unanimous agreements that bring lasting peace.",
            romaji: "Outcome: respectful compromise builds durable shared consensus.",
            en: "Aligning practical goals transforms loud conflicts into united community action.",
            ur: "جب حریف آوازیں عملی ترجیحات پر آپس میں مطابقت پیدا کر لیتی ہیں تو سخت تنازعات بھی متفقہ معاہدوں میں بدل جاتے ہیں جو دیرپا سکون لاتے ہیں۔",
            sd: "جڏهن مخالف آوازون عملي ترجيحن تي متفق ٿين ٿيون، تڏهن سخت تڪرار به متفقه فيصلن ۾ تبديل ٿي مستقل سڪون آڻين ٿا.",
          },
        ],
        vocabNotes: [
          { word: "tactful", reading: "/ˈtækt.fəl/", meaning: "skilled at handling sensitive topics without hurting feelings" },
          { word: "assertive", reading: "/əˈsɜːr.tɪv/", meaning: "calmly confident in expressing views without aggression" },
          { word: "empathetic", reading: "/ˌɛm.pəˈθɛt.ɪk/", meaning: "genuinely able to understand another person's feelings" },
          { word: "reassure", reading: "/ˌriː.əˈʃʊər/", meaning: "ease someone's anxiety and restore calm confidence" },
          { word: "reconcile", reading: "/ˈrɛk.ən.saɪl/", meaning: "restore harmony or align conflicting positions fairly" },
          { word: "unanimous", reading: "/juːˈnæn.ɪ.məs/", meaning: "fully agreed upon by every single participant" },
        ],
      },
    ],
    question: "What causes neighborhood meetings to hit a deadlock in Paragraph A?",
    options: [
      "Mediation led with empathetic listening and tactful feedback",
      "Patronizing tones, biased rumors, and manipulative remarks that alienate people",
      "Reconciling practical neighborhood priorities early",
      "Encouraging unanimous agreement among residents",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c3-urban-anomie-q1",
        question: "What causes neighborhood meetings to hit a deadlock in Paragraph A?",
        options: [
          "Mediation led with empathetic listening and tactful feedback",
          "Patronizing tones, biased rumors, and manipulative remarks that alienate people",
          "Reconciling practical neighborhood priorities early",
          "Encouraging unanimous agreement among residents",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A states patronizing tones, biased rumors, and manipulative comments create deadlocks and resentment.",
      },
      {
        id: "ielts-c3-urban-anomie-q2",
        question: "Which pairing best describes effective mediators in Paragraph B?",
        options: [
          "Tactful and assertive while listening empathetically",
          "Impulsive and condescending toward speakers",
          "Evasive and biased toward loud cliques",
          "Apathetic and silent during disputes",
        ],
        answerIndex: 0,
        explanationRomaji: "Paragraph B describes tactful mediators combining assertive clarity with empathetic listening.",
      },
      {
        id: "ielts-c3-urban-anomie-q3",
        question: "In Paragraph B, 'unanimous' means:",
        options: [
          "Supported by one outspoken leader alone",
          "Agreed upon completely by everyone involved",
          "Postponed until next year",
          "Rejected without discussion",
        ],
        answerIndex: 1,
        explanationRomaji: "Unanimous means fully agreed upon by every member with zero dissent.",
      },
    ],
  }),
];
