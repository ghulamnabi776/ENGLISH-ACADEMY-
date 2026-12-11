import type {
  ChoukaiTrack,
  HeroSlide,
  PillarCardMeta,
  TangoSubAppMeta,
} from "../types/studio";
import { SECTION_MEDIA } from "./scenes";
export { DOKKAI_GENRES, DOKKAI_PASSAGES } from "./dokkaiStories";

function resolveAssetPath(relPath: string): string {
  const base = import.meta.env?.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  return `${cleanBase}${relPath.replace(/^\/+/, "")}`;
}

export const BUNPO_SUBAPP = {
  id: "bunpou-studio" as const,
  url: resolveAssetPath("subapps/bunpou-studio.html"),
  badgeLabel: "Grammar Studio",
};

export const BUNPO_SUBSECTIONS = [
  {
    id: "studio" as const,
    title: "GRAMMAR DIRECTORY",
    jp: "IELTS / CEFR · A1–C3",
    subtitle: "Complete A1–C3 rules, flashcards & audio",
    image: SECTION_MEDIA.bunpoGrammar,
  },
  {
    id: "mocktest" as const,
    title: "GRAMMAR MOCK TEST",
    jp: "MOCK EXAM · 4 MODES",
    subtitle: "Prepositions · Verb Forms · Word Order · Error Spot",
    image: SECTION_MEDIA.kyotoAutumnBridge,
  },
];

export const CHOUKAI_SUBAPP = {
  id: "choukai-workbench" as const,
  url: resolveAssetPath("assets/aistudio/Dokkai-v11_04ba3676.html"),
  badgeLabel: "Listening Workbench",
};

export const JFT_EXAM_SUBAPP = {
  id: "jft-exam" as const,
  url: resolveAssetPath("assets/aistudio/jft-basic-offline-prep_3b6af2f4.html"),
  badgeLabel: "IELTS Mock Test Portal",
};

export const TANGO_SUBAPPS: TangoSubAppMeta[] = [
  {
    id: "core2000",
    title: "VOCABULARY 5000",
    jp: "CEFR A1–C3 · 5000 WORDS",
    subtitle: "5,000 essential & academic English words",
    image: SECTION_MEDIA.core2000Flashcards,
    url: resolveAssetPath("subapps/core2000.html"),
    badgeJp: "5000 LEXICON",
    badgeLabel: "Vocabulary 5000",
  },
  {
    id: "anki",
    title: "ANKI",
    jp: "SPACED REPETITION · SRS",
    subtitle: "5000 Core deck · Spaced repetition & card browser",
    image: SECTION_MEDIA.ankiFlashcards,
    url: "",
    badgeJp: "ANKI STUDIO",
    badgeLabel: "5000 Core Deck",
  },
];

export const CHOUKAI_TRACKS: ChoukaiTrack[] = [
  {
    id: "c-1",
    level: "A1",
    category: "Transport",
    title: "Track 01 · Train Station Directions",
    jpLabel: "A1 · Everyday Travel",
    transcriptJp:
      "Excuse me, could you tell me which platform the express train to Manchester leaves from? — Certainly, it departs from Platform 4 in twelve minutes. Please walk straight ahead and take the stairs on your left.",
    romaji: "Key focus: polite request ('Could you tell me...'), platform number, prepositions of movement.",
    en: "Excuse me, could you tell me which platform the express train to Manchester leaves from? — It departs from Platform 4 in twelve minutes.",
    ur: "معاف کیجیے، کیا آپ بتا سکتے ہیں کہ مانچسٹر جانے والی ایکسپریس ٹرین کس پلیٹ فارم سے روانہ ہوتی ہے؟ — یقیناً، یہ بارہ منٹ میں پلیٹ فارم ۴ سے روانہ ہوگی۔",
    sd: "معاف ڪجو، ڇا اوهان ٻڌائي سگهو ٿا ته مانچسٽر ويندڙ ايڪسپريس ٽرين ڪهڙي پليٽ فارم تان رواني ٿيندي؟ — يقيناً، اها ٻارهن منٽن ۾ پليٽ فارم ۴ تان رواني ٿيندي.",
    question: "From which platform does the Manchester train depart?",
    options: [
      "Platform 2 in five minutes",
      "Platform 4 in twelve minutes",
      "Platform 6 on the right",
    ],
    answerIndex: 1,
  },
  {
    id: "c-2",
    level: "A1",
    category: "Food & Dining",
    title: "Track 02 · Ordering at a Café",
    jpLabel: "A1 · Café Service",
    transcriptJp:
      "Good morning! Are you ready to order? — Yes, I would like a toasted cheese sandwich and an iced Americano, please. — Would you like to eat in or take away? — To eat in, please.",
    romaji: "Key focus: 'I would like...', food items, eat in vs. take away.",
    en: "A customer orders a toasted cheese sandwich and an iced Americano to eat in at a café.",
    ur: "ایک گاہک کیفے میں بیٹھ کر کھانے کے لیے ٹوسٹڈ چیز سینڈوچ اور آئسڈ امریکانو کافی کا آرڈر دیتا ہے۔",
    sd: "هڪ گراهڪ ڪيفي ۾ ويهي کائڻ لاءِ ٽوسٽڊ چيز سينڊوچ ۽ آئيسڊ آمريڪانو ڪافي آرڊر ڪري ٿو.",
    question: "What did the customer order?",
    options: [
      "Two hot teas and a muffin to take away",
      "A toasted cheese sandwich and an iced Americano to eat in",
      "Soup and sparkling water for delivery",
    ],
    answerIndex: 1,
  },
  {
    id: "c-3",
    level: "A2",
    category: "Housing & Services",
    title: "Track 03 · Renting an Apartment",
    jpLabel: "A2 · Accommodation Inquiry",
    transcriptJp:
      "Hello, I'm calling about the two-bedroom apartment advertised near Victoria Park. Is the monthly rent inclusive of utility bills? — Water is included, though electricity and high-speed internet are billed separately each month.",
    romaji: "Key focus: accommodation vocabulary ('inclusive of utility bills', 'billed separately').",
    en: "Water is included in the apartment's monthly rent, while electricity and internet are billed separately.",
    ur: "اپارٹمنٹ کے ماہانہ کرائے میں پانی شامل ہے، جبکہ بجلی اور انٹرنیٹ کا بل الگ سے آتا ہے۔",
    sd: "اپارٽمينٽ جي ماهوار مسواڙ ۾ پاڻي شامل آهي، جڏهن ته بجلي ۽ انٽرنيٽ جا بل الڳ ادا ڪرڻا پوندا.",
    question: "Which utility is included in the monthly rent?",
    options: [
      "Electricity and gas",
      "Water only",
      "High-speed internet and heating",
    ],
    answerIndex: 1,
  },
  {
    id: "c-4",
    level: "A2",
    category: "Daily Life",
    title: "Track 04 · Clinic Appointment",
    jpLabel: "A2 · Healthcare Reception",
    transcriptJp:
      "Good afternoon, Riverside Medical Clinic. How may I assist you? — I've had a persistent sore throat and a mild fever since Tuesday evening. Could I book an appointment with Dr. Patel tomorrow morning? — Yes, 9:30 a.m. is available.",
    romaji: "Key focus: present perfect ('I've had... since Tuesday'), symptom vocabulary, appointment times.",
    en: "The patient books a 9:30 a.m. appointment with Dr. Patel due to a sore throat and mild fever since Tuesday evening.",
    ur: "مریض منگل کی شام سے گلے کی خراش اور ہلکے بخار کی وجہ سے ڈاکٹر پٹیل کے ساتھ صبح ۹:۳۰ بجے کا وقت مقرر کرتا ہے۔",
    sd: "مريض اڱاري جي شام کان ڳلي جي سور ۽ هلڪي بخار سبب ڊاڪٽر پٽيل سان صبح ۹:۳۰ جو وقت مقرر ڪري ٿو.",
    question: "What time is the available appointment with Dr. Patel?",
    options: [
      "8:15 a.m. today",
      "9:30 a.m. tomorrow morning",
      "4:00 p.m. on Tuesday",
    ],
    answerIndex: 1,
  },
  {
    id: "c-5",
    level: "B1",
    category: "Campus & Study",
    title: "Track 05 · University Library Orientation",
    jpLabel: "B1 · IELTS Section 1/2",
    transcriptJp:
      "Welcome to the Central Academic Library. Undergraduate students may borrow up to fifteen books at a time for three weeks. However, reference journals on the third floor cannot be removed from the building and must be read on-site.",
    romaji: "Key focus: modal verbs of permission/prohibition ('may borrow', 'cannot be removed', 'must be read').",
    en: "Undergraduates can borrow 15 books for 3 weeks, whereas reference journals on the third floor are strictly for on-site reading.",
    ur: "انڈرگریجویٹ طلبہ تین ہفتوں کے لیے ۱۵ کتابیں ادھار لے سکتے ہیں، تاہم تیسری منزل پر موجود ریفرنس جرنلز عمارت سے باہر نہیں لے جائے جا سکتے۔",
    sd: "انڊرگريجوئيٽ شاگرد ٽن هفتن لاءِ ۱۵ ڪتاب اڌار کڻي سگهن ٿا، پر ٽئين ماڙ تي موجود ريفرنس رسالا عمارت کان ٻاهر نٿا کڻي وڃي سگهجن.",
    question: "What rule applies to reference journals on the third floor?",
    options: [
      "They can be borrowed for three weeks",
      "They must only be read inside the library",
      "Only postgraduate students may read them",
    ],
    answerIndex: 1,
  },
  {
    id: "c-6",
    level: "B1",
    category: "Work",
    title: "Track 06 · Schedule Change Call",
    jpLabel: "B1 · Workplace Notice",
    transcriptJp:
      "Hi Hannah, it's David from the logistics office. Because the morning supplier shipment has been delayed by heavy fog at the port, we've pushed the inventory review back from 10:00 to 1:30 p.m. Please inform the warehouse team.",
    romaji: "Key focus: phrasal verbs ('pushed back'), present perfect passive ('has been delayed').",
    en: "Due to port fog delaying the morning shipment, the inventory review has been moved from 10:00 a.m. to 1:30 p.m.",
    ur: "بندرگاہ پر شدید دھند کی وجہ سے صبح کی ترسیل میں تاخیر کے باعث انوینٹری کا جائزہ ۱۰ بجے سے مؤخر کر کے دوپہر ۱:۳۰ بجے کر دیا گیا ہے۔",
    sd: "بندرگاهه تي گهاٽي ڪوهيڙي سبب صبح جي سامان ۾ دير ٿيڻ ڪري انوینٽري جو جائزو ۱۰ بجي کان ملتوي ڪري منجهند ۱:۳۰ بجي رکيو ويو آهي.",
    question: "Why was the inventory review rescheduled to 1:30 p.m.?",
    options: [
      "The warehouse staff went on holiday",
      "Heavy fog delayed the morning port shipment",
      "The computer system was under maintenance",
    ],
    answerIndex: 1,
  },
  {
    id: "c-7",
    level: "B2",
    category: "Academic Discussion",
    title: "Track 07 · Research Project Tutorial",
    jpLabel: "B2 · IELTS Section 3",
    transcriptJp:
      "Tutor: Have you narrowed down your sample size for the urban cycling survey, Maya? — Maya: Yes, rather than surveying the entire city, I'm focusing on three commuter corridors that recently added protected bike lanes, so we can compare before-and-after ridership data reliably.",
    romaji: "Key focus: academic contrast ('rather than'), purpose clauses ('so we can compare'), collocations ('narrowed down').",
    en: "Maya narrowed her urban cycling survey to three commuter corridors with new bike lanes to compare before-and-after data accurately.",
    ur: "مایا نے شہری سائیکلنگ سروے کو تین اہم راستوں تک محدود کر دیا ہے جہاں حال ہی میں محفوظ بائیک لین بنائی گئی ہیں تاکہ پہلے اور بعد کے اعداد و شمار کا درست موازنہ ہو سکے۔",
    sd: "مايا پنهنجي شهري سائيڪلنگ سروي کي ٽن اهم رستن تائين محدود ڪيو آهي جتي نوان بائيڪ لين ٺاهيا ويا آهن ته جيئن اڳ ۽ پوءِ جي انگن اکرن جو صحيح مقابلو ٿي سگهي.",
    question: "Why did Maya focus on three specific commuter corridors?",
    options: [
      "To finish her report before the summer break",
      "To reliably compare ridership data before and after new bike lanes",
      "Because residents in other districts declined to participate",
    ],
    answerIndex: 1,
  },
  {
    id: "c-8",
    level: "B2",
    category: "Environment",
    title: "Track 08 · Urban Rewilding Lecture",
    jpLabel: "B2 · IELTS Section 4",
    transcriptJp:
      "Over the past decade, municipal planners have shifted from manicured ornamental lawns toward native meadow corridors. Not only do deep-rooted native grasses absorb excess stormwater far more effectively, but they also sustain declining pollinator populations without chemical fertilizers.",
    romaji: "Key focus: negative inversion ('Not only do... but they also...'), academic environmental lexis.",
    en: "Cities are replacing manicured lawns with native meadows because deep roots manage stormwater better and support pollinators naturally.",
    ur: "شہری منصوبہ ساز سجاوٹی گھاس کے میدانوں کی جگہ مقامی پودوں کی پٹیاں لگا رہے ہیں کیونکہ گہری جڑیں بارش کا پانی بہتر جذب کرتی ہیں اور کیمیائی کھاد کے بغیر پولینیٹرز کو بچاتی ہیں۔",
    sd: "شهري رٿابندي ڪندڙ سينگاريل لان بدران مقامي گاهه جا ميدان لڳائي رهيا آهن ڇاڪاڻ ته انهن جون گهريون پاڙون برساتي پاڻي بهتر جذب ڪن ٿيون ۽ پولينيٽرن جي حفاظت ڪن ٿيون.",
    question: "What are two benefits of native meadow corridors mentioned by the lecturer?",
    options: [
      "Lower water absorption and cheaper pavement",
      "Better stormwater absorption and pollinator support",
      "Faster tree felling and fewer parks",
    ],
    answerIndex: 1,
  },
  {
    id: "c-9",
    level: "C1",
    category: "Economics & Society",
    title: "Track 09 · Behavioral Economics Seminar",
    jpLabel: "C1 · Advanced Academic",
    transcriptJp:
      "Traditional economic models presuppose that consumers evaluate every choice through pure utility maximization. Yet empirical trials demonstrate that default enrollment options exert a disproportionate influence on pension savings, precisely because decision fatigue leads individuals to defer complex financial commitments.",
    romaji: "Key focus: C1 academic verbs ('presuppose', 'exert', 'defer'), concession ('Yet'), causal precision.",
    en: "Empirical trials show default options strongly shape pension savings because decision fatigue causes people to postpone complex financial choices.",
    ur: "تجرباتی مطالعات سے ثابت ہوتا ہے کہ ڈیفالٹ آپشنز پینشن بچت پر غیر معمولی اثر ڈالتے ہیں، کیونکہ فیصلوں کی تھکاوٹ لوگوں کو پیچیدہ مالی فیصلے مؤخر کرنے پر مجبور کرتی ہے۔",
    sd: "تجرباتي اڀياسن مان ظاهر ٿئي ٿو ته ڊيفالٽ چونڊون پينشن جي بچت تي وڏو اثر وجهن ٿيون، ڇو ته فيصلن جي ٿڪاوٽ سبب ماڻهو پيچيده مالي فيصلا ملتوي ڪري ڇڏيندا آهن.",
    question: "According to the speaker, why do default options strongly affect pension enrollment?",
    options: [
      "Because consumers maximize mathematical utility in every purchase",
      "Because decision fatigue makes people put off complex financial choices",
      "Because employers prohibit employees from opting out",
    ],
    answerIndex: 1,
  },
  {
    id: "c-10",
    level: "C2",
    category: "Philosophy & Science",
    title: "Track 10 · Epistemology of Measurement",
    jpLabel: "C2 · Keynote Excerpt",
    transcriptJp:
      "Were historians of science to treat early meteorological instruments merely as quaint precursors to digital satellites, they would overlook how standardized barometric networks first rendered planetary weather intelligible as an interconnected physical system.",
    romaji: "Key focus: formal conditional inversion ('Were historians... to treat... they would overlook'), C2 register.",
    en: "Dismissing early meteorological instruments ignores how standardized barometric networks first revealed global weather as an interconnected physical system.",
    ur: "اگر سائنس کے مؤرخین ابتدائی موسمیاتی آلات کو محض سادہ چیز سمجھ کر نظرانداز کر دیں، تو وہ یہ حقیقت کھو دیں گے کہ بیرومیٹر کے معیاری نیٹ ورکس نے ہی عالمی موسم کو ایک مربوط نظام کے طور پر قابلِ فہم بنایا۔",
    sd: "جيڪڏهن سائنس جا مورخ شروعاتي موسمياتي اوزارن کي رڳو پراڻي نشاني سمجهن ته اهي ان حقيقت کي نظرانداز ڪندا ته بيروميٽر نیٽ ورڪن ئي عالمي موسم کي هڪ جڙيل نظام طور سمجهڻ لائق بڻايو.",
    question: "What did standardized barometric networks achieve according to the keynote?",
    options: [
      "They replaced satellites during the nineteenth century",
      "They first made planetary weather understandable as a connected system",
      "They proved early weather records were completely inaccurate",
    ],
    answerIndex: 1,
  },
  {
    id: "c-11",
    level: "C3",
    category: "Policy & Rhetoric",
    title: "Track 11 · Global Regulatory Convergence",
    jpLabel: "C3 · Mastery Symposium",
    transcriptJp:
      "So intricate have cross-border algorithmic supply chains become that unilateral national legislation, however stringently drafted, risks degenerating into performative compliance unless underpinned by reciprocal technical auditing standards across major jurisdictions.",
    romaji: "Key focus: C3 fronting & inversion ('So intricate have... become that...'), concessive 'however stringently drafted', 'unless underpinned by'.",
    en: "Unilateral national tech laws risk becoming merely symbolic unless backed by shared cross-border auditing standards across major jurisdictions.",
    ur: "سرحد پار الگورتھمک سپلائی چین اتنی پیچیدہ ہو چکی ہیں کہ یکطرفہ قومی قوانین، خواہ کتنے ہی سخت بنائے جائیں، محض رسمی کارروائی بن کر رہ جانے کا خطرہ رکھتے ہیں جب تک بڑی عدالتی حدود میں باہمی تکنیکی آڈٹ معیارات موجود نہ ہوں۔",
    sd: "سرحد پار الگورٿمڪ سپلائي چين ايتريون پيچيده ٿي چڪيون آهن جو هڪطرفا قومي قانون، ڀلي ڪيترا به سخت هجن، رڳو ظاهري پورائي بڻجڻ جو خطرو رکن ٿا جيستائين گڏيل فني آڊٽ معيار نه هجن.",
    question: "What condition is necessary for national legislation on algorithmic supply chains to remain effective?",
    options: [
      "Eliminating all international trade agreements",
      "Supporting laws with reciprocal technical auditing standards across jurisdictions",
      "Replacing technical audits with voluntary corporate pledges",
    ],
    answerIndex: 1,
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  { num: "01", label: "Morning Study Sanctuary", image: SECTION_MEDIA.toriiMistLake },
  {
    num: "02",
    label: "Quiet Courtyard Desk",
    image: SECTION_MEDIA.kyotoCourtyard,
  },
  {
    num: "03",
    label: "Cascade Focus Retreat",
    image: SECTION_MEDIA.kyotoWaterfall,
  },
  { num: "04", label: "Cedar Reading Path", image: SECTION_MEDIA.kyotoCanopy },
  {
    num: "05",
    label: "Bamboo Dawn Horizon",
    image: SECTION_MEDIA.arashiyamaBambooDawn,
  },
  {
    num: "06",
    label: "Autumn Study Bridge",
    image: SECTION_MEDIA.kyotoAutumnBridge,
  },
  {
    num: "07",
    label: "Evening Lantern Dusk",
    image: SECTION_MEDIA.kyotoLanternAlley,
  },
];

export const PILLAR_CARDS: PillarCardMeta[] = [
  {
    id: "bunpo",
    title: "GRAMMAR",
    jp: "IELTS / CEFR · A1–C3",
    subtitle: "A1 to C3 Grammar · Mock Test Practice",
    image: SECTION_MEDIA.bunpoGrammar,
  },
  {
    id: "tango",
    title: "VOCABULARY",
    jp: "5000 WORDS · ANKI SRS",
    subtitle: "5,000 English words, IPA & audio",
    image: SECTION_MEDIA.tangoVocabulary,
  },
  {
    id: "dokkai",
    title: "READING",
    jp: "IELTS PASSAGES · A1–C3",
    subtitle: "IELTS Reading passages · Personal dictionary",
    image: SECTION_MEDIA.dokkaiReading,
  },
  {
    id: "books",
    title: "WORKBOOK",
    jp: "IELTS READING SKILLS",
    subtitle: "Academic Reading Mastery · Structured Units",
    image: SECTION_MEDIA.kyotoCanopy,
  },
  {
    id: "choukai",
    title: "LISTENING",
    jp: "ENGLISH AUDIO & SUBTITLES",
    subtitle: "Audio & subtitle listening workbench",
    image: SECTION_MEDIA.choukaiListening,
  },
  {
    id: "jft",
    title: "IELTS MOCK TEST",
    jp: "BAND 0–9.0 · CBT MOCK",
    subtitle: "Timed IELTS Mock · Listening · Reading · Grammar · Vocab",
    image: SECTION_MEDIA.jftExam,
  },
];

export const INTRO_SAKURA_MOTES = [
  { left: "10%", size: 7, dur: "16s", delay: "-2s" },
  { left: "24%", size: 6, dur: "20s", delay: "-8s" },
  { left: "41%", size: 8, dur: "18s", delay: "-4s" },
  { left: "58%", size: 6, dur: "21s", delay: "-11s" },
  { left: "74%", size: 8, dur: "17s", delay: "-6s" },
  { left: "89%", size: 7, dur: "19s", delay: "-13s" },
];

export const INTRO_PILLAR_ORBITS = [
  {
    id: "bunpo",
    num: "01",
    jp: "A1–C3",
    en: "Grammar",
    posDesk: "translate3d(-228px, -114px, 0)",
    posMob: "translate3d(-96px, -124px, 0)",
    delay: "80ms",
  },
  {
    id: "tango",
    num: "02",
    jp: "5000",
    en: "Vocabulary",
    posDesk: "translate3d(228px, -114px, 0)",
    posMob: "translate3d(96px, -124px, 0)",
    delay: "140ms",
  },
  {
    id: "dokkai",
    num: "03",
    jp: "IELTS",
    en: "Reading",
    posDesk: "translate3d(-238px, 108px, 0)",
    posMob: "translate3d(-96px, 98px, 0)",
    delay: "200ms",
  },
  {
    id: "choukai",
    num: "04",
    jp: "AUDIO",
    en: "Listening",
    posDesk: "translate3d(238px, 108px, 0)",
    posMob: "translate3d(96px, 98px, 0)",
    delay: "260ms",
  },
] as const;
