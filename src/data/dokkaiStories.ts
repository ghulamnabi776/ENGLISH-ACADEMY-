import type { DokkaiPassage } from "../types/studio";
import { createStory, DOKKAI_GENRES } from "./dokkaiStoryBuilder";
import { RARE_C2_C3_PASSAGES } from "./dokkaiStoriesRareC3";
import { ANIME_SCENES } from "./scenes";

export { DOKKAI_GENRES };

export const DOKKAI_PASSAGES: DokkaiPassage[] = [
  // ===================== IELTS GENERAL & ACADEMIC READING (A1 – C3) =====================
  createStory({
    id: "ielts-a1-library-notice",
    level: "A1",
    titleJp: "City Library Membership & Opening Hours",
    titleEn: "A1 · General Reading · Community Notice",
    description:
      "Read a public library registration notice covering borrowing limits, opening hours, and weekend return rules.",
    genres: ["Daily Life", "Education"],
    animeTheme: "schoolCourtyard",
    image: ANIME_SCENES.schoolCourtyard,
    pages: [
      {
        heading: "Paragraph A · Registration & Hours",
        sentences: [
          {
            jp: "Welcome to the Riverside Community Library, which is open from Monday to Saturday between 9:00 a.m. and 7:00 p.m.",
            romaji: "Key detail: Open Mon–Sat, 9:00 a.m.–7:00 p.m. (Closed Sundays).",
            en: "The library operates six days a week from morning until early evening.",
            ur: "ریورسائیڈ کمیونٹی لائبریری میں خوش آمدید، جو پیر سے ہفتہ صبح 9 بجے سے شام 7 بجے تک کھلی رہتی ہے۔",
            sd: "رورسائيڊ ڪميونٽي لائبريريءَ ۾ ڀليڪار، جيڪا سومر کان ڇنڇر صبح ٩ کان شام ٧ وڳي تائين کليل رهي ٿي.",
          },
          {
            jp: "New residents can apply for a free library card at the main reception desk on the ground floor.",
            romaji: "Paraphrase: 'apply for a free card' = obtain membership without charge.",
            en: "Membership is free for residents at the ground-floor desk.",
            ur: "نئے رہائشی گراؤنڈ فلور کے مرکزی استقبالیہ ڈیسک پر مفت لائبریری کارڈ کے لیے درخواست دے سکتے ہیں۔",
            sd: "نوان رهواسي گرائونڊ فلور جي مکيه رسيپشن ڊيسڪ تان مفت لائبريري ڪارڊ لاءِ درخواست ڏئي سگهن ٿا.",
          },
          {
            jp: "To complete registration, please bring a valid photo ID and a recent utility bill showing your current address.",
            romaji: "Requirements: photo identification + proof of address.",
            en: "Two documents are required to verify identity and address.",
            ur: "رجسٹریشن مکمل کرنے کے لیے براہ کرم درست تصویری شناختی کارڈ اور حالیہ یوٹیلیٹی بل لائیں جس پر موجودہ پتہ درج ہو۔",
            sd: "رجسٽريشن مڪمل ڪرڻ لاءِ مهرباني ڪري سڃاڻپ ڪارڊ ۽ هاڻوڪي پتي وارو تازو بل کڻي اچو.",
          },
        ],
        vocabNotes: [
          { word: "registration", reading: "/ˌrɛdʒɪˈstreɪʃən/", meaning: "official sign-up process" },
          { word: "valid", reading: "/ˈvælɪd/", meaning: "legally acceptable and current" },
        ],
      },
      {
        heading: "Paragraph B · Borrowing & Returns",
        sentences: [
          {
            jp: "Each member may borrow up to eight printed books for a period of fourteen days without charge.",
            romaji: "Limit: maximum 8 books for 2 weeks (14 days).",
            en: "Members can keep eight borrowed books for two weeks.",
            ur: "ہر رکن چودہ دن کی مدت کے لیے آٹھ کتابیں مفت ادھار لے سکتا ہے۔",
            sd: "هر ميمبر چوڏهن ڏينهن لاءِ وڌ ۾ وڌ اٺ ڇپيل ڪتاب مفت کڻي سگهي ٿو.",
          },
          {
            jp: "If the library is closed on Sunday, borrowed items can be placed inside the blue drop-box beside the main entrance.",
            romaji: "After-hours return: blue drop-box outside the main door.",
            en: "A drop-box allows returns even when the building is closed.",
            ur: "اگر اتوار کو لائبریری بند ہو تو کتابیں مرکزی دروازے کے ساتھ نیلے ڈراپ باکس میں ڈالی جا سکتی ہیں۔",
            sd: "جيڪڏهن آچر تي لائبريري بند هجي ته ڪتاب مکيه دروازي واري نيري ڊراپ باڪس ۾ وجهي سگهجن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "borrow", reading: "/ˈbɒroʊ/", meaning: "take temporarily with permission" },
          { word: "entrance", reading: "/ˈɛntrəns/", meaning: "door or gate where people enter" },
        ],
      },
    ],
    question: "What two items must new residents bring to receive a library card?",
    options: [
      "A university degree and a passport copy",
      "A valid photo ID and a recent utility bill with their address",
      "Two reference letters and a refundable deposit",
      "Only a phone number written on a form",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-a1-library-notice-q1",
        question: "What two items must new residents bring to receive a library card?",
        options: [
          "A university degree and a passport copy",
          "A valid photo ID and a recent utility bill with their address",
          "Two reference letters and a refundable deposit",
          "Only a phone number written on a form",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A states: 'bring a valid photo ID and a recent utility bill showing your current address.'",
      },
      {
        id: "ielts-a1-library-notice-q2",
        question: "TRUE / FALSE / NOT GIVEN: Members must pay a small fee to borrow eight books for fourteen days.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "FALSE — Paragraph B explicitly says members can borrow up to eight books 'without charge'.",
      },
      {
        id: "ielts-a1-library-notice-q3",
        question: "How can books be returned on Sundays when the library is closed?",
        options: [
          "By mailing them to City Hall",
          "Using the blue drop-box beside the main entrance",
          "Handing them to security staff inside",
          "Waiting until Tuesday morning",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B specifies the 'blue drop-box beside the main entrance'.",
      },
    ],
  }),

  createStory({
    id: "ielts-a1-train-schedule",
    level: "A1",
    titleJp: "Weekend Maintenance on the Central Metro Line",
    titleEn: "A1 · General Reading · Transport Advisory",
    description:
      "Understand weekend station closures, replacement shuttle buses, and normal ticket validity.",
    genres: ["Daily Life", "Work"],
    animeTheme: "trainCommute",
    image: ANIME_SCENES.trainCommute,
    pages: [
      {
        heading: "Paragraph A · Track Work Notice",
        sentences: [
          {
            jp: "Engineering work will take place on the Central Metro Line this Saturday and Sunday between Oak Park and Harbour Station.",
            romaji: "Scope: Weekend track maintenance affecting two central stations.",
            en: "Saturday and Sunday maintenance affects the Oak Park to Harbour section.",
            ur: "اس ہفتے اور اتوار کو اوک پارک اور ہاربر اسٹیشن کے درمیان سینٹرل میٹرو لائن پر مرمت کا کام ہوگا۔",
            sd: "هن ڇنڇر ۽ آچر تي اوڪ پارڪ ۽ هاربر اسٽيشن جي وچ ۾ سينٽرل ميٽرو لائين تي مرمت جو ڪم ٿيندو.",
          },
          {
            jp: "During these two days, underground trains will not stop at Green Market Station.",
            romaji: "Key exception: Green Market Station is skipped.",
            en: "Green Market Station has no train service over the weekend.",
            ur: "ان دو دنوں کے دوران زیرِ زمین ٹرینیں گرین مارکیٹ اسٹیشن پر نہیں رکیں گی۔",
            sd: "انهن ٻن ڏينهن دوران زير زمين ٽرينون گرين مارڪيٽ اسٽيشن تي نه بيهنديون.",
          },
        ],
        vocabNotes: [
          { word: "maintenance", reading: "/ˈmeɪntənəns/", meaning: "repair and upkeep of equipment" },
          { word: "replacement", reading: "/rɪˈpleɪsmənt/", meaning: "substitute service or item" },
        ],
      },
      {
        heading: "Paragraph B · Shuttle Buses & Fares",
        sentences: [
          {
            jp: "A free replacement shuttle bus will depart every ten minutes from Exit B outside each affected station.",
            romaji: "Frequency: every 10 minutes from Exit B, free of charge.",
            en: "Passengers can catch a free shuttle bus every ten minutes.",
            ur: "متاثرہ اسٹیشنوں کے باہر ایگزٹ بی سے ہر دس منٹ بعد مفت شٹل بس روانہ ہوگی۔",
            sd: "متاثر اسٽيشنن جي ٻاهران ايگزٽ بي تان هر ڏهن منٽن بعد مفت شٽل بس هلندي.",
          },
          {
            jp: "Standard metro passes remain valid on all shuttle buses, and normal train schedules will resume at 5:30 a.m. on Monday.",
            romaji: "Resume time: Monday 5:30 a.m.; existing passes accepted.",
            en: "Regular passes work on the shuttle, and trains restart early Monday.",
            ur: "معمول کے میٹرو پاس شٹل بسوں پر بھی قابلِ قبول رہیں گے اور ٹرین سروس پیر کی صبح 5:30 بجے بحال ہو جائے گی۔",
            sd: "عام ميٽرو پاس شٽل بسن تي به هلندا رهندا ۽ ٽرين سروس سومر صبح ٥:٣٠ تي بحال ٿيندي.",
          },
        ],
        vocabNotes: [
          { word: "depart", reading: "/dɪˈpɑːrt/", meaning: "leave to start a journey" },
          { word: "resume", reading: "/rɪˈzjuːm/", meaning: "begin again after a pause" },
        ],
      },
    ],
    question: "How often will the replacement shuttle bus leave during the weekend maintenance?",
    options: ["Every 5 minutes", "Every 10 minutes", "Every 20 minutes", "Once an hour"],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-a1-train-schedule-q1",
        question: "How often will the replacement shuttle bus leave during the weekend maintenance?",
        options: ["Every 5 minutes", "Every 10 minutes", "Every 20 minutes", "Once an hour"],
        answerIndex: 1,
        explanationRomaji: "Paragraph B states the shuttle bus 'will depart every ten minutes from Exit B'.",
      },
      {
        id: "ielts-a1-train-schedule-q2",
        question: "TRUE / FALSE / NOT GIVEN: Passengers must buy a separate ticket to ride the shuttle bus.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "FALSE — Shuttle buses are free, and standard metro passes remain valid.",
      },
      {
        id: "ielts-a1-train-schedule-q3",
        question: "In the notice, what does 'resume' mean?",
        options: ["Cancel permanently", "Start again", "Increase prices", "Change routes"],
        answerIndex: 1,
        explanationRomaji: "'Resume' means to begin again after a temporary stop.",
      },
    ],
  }),

  createStory({
    id: "ielts-a2-office-wellness",
    level: "A2",
    titleJp: "Flexible Working Hours Trial at Northstar Logistics",
    titleEn: "A2 · General Training · Workplace Memo",
    description:
      "Evaluate an internal company announcement introducing core collaboration hours and remote Fridays.",
    genres: ["Work", "Society"],
    animeTheme: "konbiniNight",
    image: ANIME_SCENES.konbiniNight,
    pages: [
      {
        heading: "Paragraph A · Core Hours Policy",
        sentences: [
          {
            jp: "Starting next month, Northstar Logistics will test a three-month flexible schedule for all administrative employees.",
            romaji: "Duration: 3-month trial for administrative staff.",
            en: "Administrative staff are testing flexible working hours for three months.",
            ur: "اگلے ماہ سے نارتھ اسٹار لاجسٹکس تمام انتظامی عملے کے لیے تین ماہ کے لچکدار اوقاتِ کار کا تجربہ کرے گی۔",
            sd: "ايندڙ مهيني کان نارٿ اسٽار لاجسٽڪس سمورن انتظامي ملازمن لاءِ ٽن مهينن جي لچڪدار وقت جي آزمائش ڪندي.",
          },
          {
            jp: "Staff members may start work anytime between 7:30 a.m. and 10:00 a.m., provided they complete eight hours each day.",
            romaji: "Condition: 8 hours daily; start window 7:30–10:00 a.m.",
            en: "Start times are flexible within a morning window while keeping an 8-hour workday.",
            ur: "عملہ صبح 7:30 سے 10:00 بجے کے درمیان کسی بھی وقت کام شروع کر سکتا ہے، بشرطیکہ روزانہ آٹھ گھنٹے پورے ہوں۔",
            sd: "اسٽاف صبح ٧:٣٠ کان ١٠:٠٠ وڳي تائين ڪنهن به وقت ڪم شروع ڪري سگهي ٿو، بشرطيڪ روزانو اٺ ڪلاڪ پورا ڪري.",
          },
        ],
        vocabNotes: [
          { word: "flexible", reading: "/ˈflɛksəbəl/", meaning: "able to adjust easily to different needs" },
          { word: "provided", reading: "/prəˈvaɪdɪd/", meaning: "on the condition that" },
        ],
      },
      {
        heading: "Paragraph B · Team Coordination",
        sentences: [
          {
            jp: "However, everyone must remain available between 10:30 a.m. and 3:00 p.m. for client calls and team meetings.",
            romaji: "Contrast link ('However'): core mandatory window is 10:30–3:00.",
            en: "Core hours require every employee to be reachable midday.",
            ur: "تاہم کلائنٹ کالز اور ٹیم میٹنگز کے لیے ہر ملازم کو صبح 10:30 سے دوپہر 3:00 بجے تک دستیاب رہنا ہوگا۔",
            sd: "جڏهن ته ڪلائنٽ ڪالن ۽ ٽيم ميٽنگن لاءِ هر ملازم کي صبح ١٠:٣٠ کان منجهند ٣:٠٠ تائين دستياب رهڻ لازمي آهي.",
          },
          {
            jp: "Managers will review productivity surveys at the end of June before deciding whether to make the policy permanent.",
            romaji: "Evaluation: June productivity review determines permanence.",
            en: "Survey feedback at the end of the trial will guide the final decision.",
            ur: "پالیسی کو مستقل کرنے کا فیصلہ کرنے سے پہلے منیجرز جون کے آخر میں کارکردگی کے سروے کا جائزہ لیں گے۔",
            sd: "پاليسي کي مستقل ڪرڻ کان اڳ مئنيجر جون جي آخر ۾ ڪارڪردگي سرويز جو جائزو وٺندا.",
          },
        ],
        vocabNotes: [
          { word: "productivity", reading: "/ˌprɒdʌkˈtɪvəti/", meaning: "efficiency and rate of useful output" },
          { word: "permanent", reading: "/ˈpɜːrmənənt/", meaning: "lasting indefinitely without change" },
        ],
      },
    ],
    question: "Why must all administrative employees be available from 10:30 a.m. to 3:00 p.m.?",
    options: [
      "Because office elevators close outside those hours",
      "To attend team meetings and handle client calls",
      "Because overtime pay is only given at midday",
      "To complete mandatory safety drills every afternoon",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-a2-office-wellness-q1",
        question: "Why must all administrative employees be available from 10:30 a.m. to 3:00 p.m.?",
        options: [
          "Because office elevators close outside those hours",
          "To attend team meetings and handle client calls",
          "Because overtime pay is only given at midday",
          "To complete mandatory safety drills every afternoon",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B specifies 'for client calls and team meetings'.",
      },
      {
        id: "ielts-a2-office-wellness-q2",
        question: "TRUE / FALSE / NOT GIVEN: The flexible schedule applies to warehouse drivers as well as administrative staff.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "FALSE — Paragraph A limits the trial specifically to 'administrative employees'.",
      },
      {
        id: "ielts-a2-office-wellness-q3",
        question: "What will determine whether the trial policy becomes permanent?",
        options: [
          "Client ticket revenue",
          "Productivity surveys reviewed at the end of June",
          "Government labor inspections",
          "The number of remote Fridays taken",
        ],
        answerIndex: 1,
        explanationRomaji: "Managers will review productivity surveys at the end of June.",
      },
    ],
  }),

  createStory({
    id: "ielts-a2-farmers-market",
    level: "A2",
    titleJp: "Why Local Farmers' Markets Are Expanding",
    titleEn: "A2 · Reading · Food & Community",
    description:
      "Explore how weekend farmers' markets connect regional growers with urban shoppers while cutting transport waste.",
    genres: ["Daily Life", "Environment", "Economy"],
    animeTheme: "ramenShop",
    image: ANIME_SCENES.ramenShop,
    pages: [
      {
        heading: "Paragraph A · Freshness & Regional Income",
        sentences: [
          {
            jp: "Over the past decade, weekly outdoor farmers' markets have grown rapidly in suburban neighborhoods and city squares.",
            romaji: "Trend: steady expansion in cities and suburbs over 10 years.",
            en: "Farmers' markets have become increasingly common in urban and suburban areas.",
            ur: "گزشتہ دہائی کے دوران مضافاتی علاقوں اور شہری چوکوں میں ہفتہ وار کسان منڈیاں تیزی سے بڑھی ہیں۔",
            sd: "گذريل ڏهاڪي دوران شهري چوڪن ۽ مضافاتي علائقن ۾ هفتيوار هاري منڊيون تيزيءَ سان وڌيون آهن.",
          },
          {
            jp: "Shoppers appreciate buying seasonal fruit and vegetables harvested within twenty-four hours, rather than produce shipped across continents.",
            romaji: "Contrast: freshly harvested local crops vs. long-distance shipments.",
            en: "Consumers value fresh, locally picked produce over long-haul imports.",
            ur: "خریدار طویل فاصلے سے لائی گئی فصلوں کے بجائے چوبیس گھنٹوں کے اندر توڑی گئی تازہ موسمی سبزیاں اور پھل خریدنا پسند کرتے ہیں۔",
            sd: "خريدار پري کان آندل شين بدران چوويهن ڪلاڪن اندر پٽيل تازا موسمي ميوا ۽ ڀاڄيون خريد ڪرڻ پسند ڪن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "seasonal", reading: "/ˈsiːzənəl/", meaning: "available naturally during a specific time of year" },
          { word: "produce", reading: "/ˈprɒdjuːs/", meaning: "fresh agricultural fruits and vegetables" },
        ],
      },
      {
        heading: "Paragraph B · Direct Sales & Challenges",
        sentences: [
          {
            jp: "Selling directly to families allows small farms to keep a larger share of the retail price instead of paying wholesale distributors.",
            romaji: "Economic benefit: higher profit margin by bypassing wholesalers.",
            en: "Direct sales let growers earn more without middlemen.",
            ur: "براہِ راست خاندانوں کو فروخت کرنے سے چھوٹے کاشتکار تھوک فروشوں کو کمیشن دیے بغیر زیادہ منافع رکھ سکتے ہیں۔",
            sd: "سڌو سنئون گراهڪن کي وڪڻڻ سان ننڍا هاري واپارين کي ڪميشن ڏيڻ کانسواءِ وڌيڪ منافعو رکي سگهن ٿا.",
          },
          {
            jp: "Still, poor weather and limited cold storage mean market organizers must plan carefully to prevent unsold food from spoiling.",
            romaji: "Challenge ('Still'): weather and storage risks cause spoilage.",
            en: "Organizers face weather and refrigeration constraints.",
            ur: "پھر بھی خراب موسم اور کولڈ اسٹوریج کی کمی کے باعث منتظمین کو بچے ہوئے کھانے کو خراب ہونے سے بچانے کے لیے محتاط منصوبہ بندی کرنی پڑتی ہے۔",
            sd: "تاهم خراب موسم ۽ ڪولڊ اسٽوريج جي گهٽتائي سبب منتظمين کي بچيل کاڌو خراب ٿيڻ کان بچائڻ لاءِ احتياط سان رٿابندي ڪرڻي پوي ٿي.",
          },
        ],
        vocabNotes: [
          { word: "wholesale", reading: "/ˈhoʊlseɪl/", meaning: "selling goods in large quantities to retailers" },
          { word: "spoil", reading: "/spɔɪl/", meaning: "decay or become unfit to eat" },
        ],
      },
    ],
    question: "How do direct sales at farmers' markets financially benefit small growers?",
    options: [
      "Governments double the price of all vegetables",
      "Farmers keep more of the retail price by avoiding wholesale distributors",
      "Supermarkets pay rent for outdoor market stalls",
      "Customers harvest the crops themselves without charge",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-a2-farmers-market-q1",
        question: "How do direct sales at farmers' markets financially benefit small growers?",
        options: [
          "Governments double the price of all vegetables",
          "Farmers keep more of the retail price by avoiding wholesale distributors",
          "Supermarkets pay rent for outdoor market stalls",
          "Customers harvest the crops themselves without charge",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B explains small farms 'keep a larger share of the retail price instead of paying wholesale distributors'.",
      },
      {
        id: "ielts-a2-farmers-market-q2",
        question: "TRUE / FALSE / NOT GIVEN: Farmers' markets only sell organic fruit certified by national agencies.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 2,
        explanationRomaji: "NOT GIVEN — Organic certification is never mentioned in the passage.",
      },
      {
        id: "ielts-a2-farmers-market-q3",
        question: "What problem requires careful planning by market organizers?",
        options: [
          "Traffic lights near train stations",
          "Weather disruptions and limited cold storage causing spoilage",
          "Shortage of paper shopping bags",
          "Rising international shipping taxes",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B cites 'poor weather and limited cold storage' leading to spoilage.",
      },
    ],
  }),

  createStory({
    id: "ielts-b1-urban-cycling",
    level: "B1",
    titleJp: "Designing Safer Cycling Corridors in Mid-Sized Cities",
    titleEn: "B1 · Academic Reading · Urban Planning",
    description:
      "Examine evidence showing why physically separated bike lanes increase commuter numbers far more than painted lines.",
    genres: ["Society", "Environment", "Academic"],
    animeTheme: "arashiyamaDawn",
    image: ANIME_SCENES.arashiyamaDawn,
    pages: [
      {
        heading: "Paragraph A · Paint vs. Physical Barriers",
        sentences: [
          {
            jp: "When municipalities first attempted to encourage bicycle commuting in the 1990s, many simply painted narrow white lines beside fast-moving traffic.",
            romaji: "Historical approach: painted stripes adjacent to car lanes.",
            en: "Early bike networks relied on paint rather than physical separation.",
            ur: "جب 1990 کی دہائی میں بلدیات نے سائیکل چلانے کی حوصلہ افزائی شروع کی تو بیشتر نے تیز ٹریفک کے ساتھ محض سفید لکیریں کھینچ دیں۔",
            sd: "جڏهن ١٩٩٠ع جي ڏهاڪي ۾ بلدياتي ادارن سائيڪل هلائڻ کي هٿي ڏيڻ جي ڪوشش ڪئي ته گھڻن رڳو تيز ٽريفڪ جي ڀرسان سفيد لڪيرون ٺاهي ڇڏيون.",
          },
          {
            jp: "Transport surveys later showed that painted lanes mainly attracted confident riders, while families and older residents avoided cycling due to safety fears.",
            romaji: "Limitation: painted lanes failed to attract cautious demographics.",
            en: "Only experienced cyclists felt comfortable using unprotected lanes.",
            ur: "بعد کے ٹرانسپورٹ سروے سے پتا چلا کہ رنگدار لینز زیادہ تر پُراعتماد سواروں کو متوجہ کرتی تھیں جبکہ خاندان اور بزرگ حادثات کے خوف سے گریز کرتے تھے۔",
            sd: "پوءِ جي سرويز مان ظاهر ٿيو ته رنگين لينون رڳو تجربيڪار سوارن کي راغب ڪنديون هيون جڏهن ته خاندان ۽ بزرگ خوف سبب پري رهندا هئا.",
          },
        ],
        vocabNotes: [
          { word: "municipality", reading: "/mjuːˌnɪsɪˈpæləti/", meaning: "city or town governed by local officials" },
          { word: "commuter", reading: "/kəˈmjuːtər/", meaning: "person who travels regularly to work or school" },
        ],
      },
      {
        heading: "Paragraph B · Protected Networks & Retail Impact",
        sentences: [
          {
            jp: "Cities that later installed concrete curbs or planter boxes between cyclists and vehicles recorded a forty-to-seventy percent rise in daily trips.",
            romaji: "Evidence: physical dividers boosted daily cycling trips by 40–70%.",
            en: "Physical barriers produced substantial growth in everyday cycling.",
            ur: "جن شہروں نے بعد میں سائیکل سواروں اور گاڑیوں کے درمیان کنکریٹ کی رکاوٹیں یا پودوں کے بکس لگائے وہاں روزانہ سفر میں چالیس سے ستر فیصد اضافہ ہوا۔",
            sd: "جن شهرن پوءِ سائيڪل سوارن ۽ گاڏين جي وچ ۾ ڪنڪريٽ جا بلاڪ يا گملن جون قطارون لڳايون، اتي روزاني سفر ۾ ٤٠ کان ٧٠ سيڪڙو واڌ رڪارڊ ٿي.",
          },
          {
            jp: "Contrary to initial fears from shopkeepers, wider bike corridors often increased retail footfall because cyclists stop more frequently at local cafés and bakeries than motorists.",
            romaji: "Counter-intuitive finding: shop revenue rose rather than fell.",
            en: "Local businesses benefited as cyclists made more spontaneous stops.",
            ur: "دکانداروں کے ابتدائی خدشات کے برعکس، کشادہ سائیکل کوریڈورز نے کاروباری گہماگہمی بڑھا دی کیونکہ سائیکل سوار گاڑی والوں کے مقابلے میں مقامی کیفے پر زیادہ رکتے ہیں۔",
            sd: "دڪاندارن جي شروعاتي خدشن جي ابتڙ، ويڪري سائيڪل رستن مقامي دڪانن تي گراهڪ وڌائي ڇڏيا ڇاڪاڻ ته سائيڪل سوار ڪار وارن کان وڌيڪ روڪجي خريداري ڪندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "corridor", reading: "/ˈkɒrɪdɔːr/", meaning: "designated transport strip linking key districts" },
          { word: "footfall", reading: "/ˈfʊtfɔːl/", meaning: "number of visitors entering a shopping area" },
        ],
      },
    ],
    question: "Why did shopkeepers initially worry about building wider protected bike corridors?",
    options: [
      "They feared losing customer traffic and sales",
      "They wanted cyclists to pay higher parking taxes",
      "They preferred concrete barriers for advertising",
      "Delivery trucks were already banned from city centers",
    ],
    answerIndex: 0,
    mcqs: [
      {
        id: "ielts-b1-urban-cycling-q1",
        question: "Why did shopkeepers initially worry about building wider protected bike corridors?",
        options: [
          "They feared losing customer traffic and sales",
          "They wanted cyclists to pay higher parking taxes",
          "They preferred concrete barriers for advertising",
          "Delivery trucks were already banned from city centers",
        ],
        answerIndex: 0,
        explanationRomaji: "Paragraph B states 'Contrary to initial fears from shopkeepers, wider bike corridors often increased retail footfall'.",
      },
      {
        id: "ielts-b1-urban-cycling-q2",
        question: "TRUE / FALSE / NOT GIVEN: Painted bike lines alone convinced most families and older adults to commute by bicycle.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "FALSE — Families and older residents avoided cycling on painted lanes due to safety fears.",
      },
      {
        id: "ielts-b1-urban-cycling-q3",
        question: "What does 'footfall' refer to in Paragraph B?",
        options: [
          "Pedestrian injuries on icy roads",
          "The number of shoppers visiting local businesses",
          "Concrete steps beside bike racks",
          "Annual road maintenance spending",
        ],
        answerIndex: 1,
        explanationRomaji: "In retail contexts, 'footfall' means customer visits to shops.",
      },
    ],
  }),

  createStory({
    id: "ielts-b1-sleep-memory",
    level: "B1",
    titleJp: "How Sleep Consolidates Newly Learned Vocabulary",
    titleEn: "B1 · Academic Reading · Health & Learning",
    description:
      "Investigate cognitive experiments comparing daytime cramming against spaced review followed by deep sleep.",
    genres: ["Health", "Education", "Academic"],
    animeTheme: "starryObservatory",
    image: ANIME_SCENES.starryObservatory,
    pages: [
      {
        heading: "Paragraph A · Neural Replay Overnight",
        sentences: [
          {
            jp: "Neuroscientists have long observed that sleeping shortly after studying improves long-term recall compared with staying awake for the same duration.",
            romaji: "Core claim: post-study sleep enhances durable memory retention.",
            en: "Sleep strengthens newly acquired memories better than continuous waking study.",
            ur: "اعصابی سائنس دان طویل عرصے سے مشاہدہ کر رہے ہیں کہ مطالعے کے فوراً بعد نیند طویل مدتی یادداشت کو بہتر بناتی ہے۔",
            sd: "نيورو سائنسدان گهڻي وقت کان ڏسي رهيا آهن ته پڙهائيءَ کان پوءِ سمهڻ جاڳندي رهڻ کان وڌيڪ يادگيري مضبوط ڪري ٿو.",
          },
          {
            jp: "During slow-wave sleep, the hippocampus rapidly replays newly encoded word pairs, transferring fragile traces into stable cortical networks.",
            romaji: "Mechanism: hippocampus -> cortex memory consolidation.",
            en: "Deep sleep transfers short-term memories into permanent brain storage.",
            ur: "گہری نیند کے دوران ہپپوکیمپس نئے الفاظ کو تیزی سے دہراتا ہے اور کمزور نقوش کو مستحکم دماغی نیٹ ورکس میں منتقل کر دیتا ہے۔",
            sd: "گهري ننڊ دوران دماغ جو هپوڪيمپس نوان لفظ تيزيءَ سان دهرائيندو آهي ۽ ڪمزور ياداشتن کي مستقل نيٽ ورڪن ۾ منتقل ڪندو آهي.",
          },
        ],
        vocabNotes: [
          { word: "consolidate", reading: "/kənˈsɒlɪdeɪt/", meaning: "make stronger and more permanent" },
          { word: "retention", reading: "/rɪˈtɛnʃən/", meaning: "ability to keep or remember information" },
        ],
      },
      {
        heading: "Paragraph B · Practical Implications for Learners",
        sentences: [
          {
            jp: "In one controlled experiment, participants who studied twenty unfamiliar terms before a full night's rest remembered thirty-five percent more a week later than morning learners.",
            romaji: "Finding: evening study + sleep yielded +35% recall after 7 days.",
            en: "Evening learners retained significantly more vocabulary after one week.",
            ur: "ایک کنٹرولڈ تجربے میں جن شرکاء نے پوری نیند سے قبل بیس نئے الفاظ پڑھے انہیں ایک ہفتے بعد صبح پڑھنے والوں کے مقابلے میں پینتیس فیصد زیادہ الفاظ یاد رہے۔",
            sd: "هڪ تجربي ۾ جن شرڪت ڪندڙن سڄي رات سمهڻ کان اڳ ويهه نوان لفظ پڙهيا، تن کي هڪ هفتي بعد صبح جو پڙهندڙن کان ٣٥ سيڪڙو وڌيڪ لفظ ياد رهيا.",
          },
          {
            jp: "Consequently, educators recommend brief, distributed evening review sessions rather than exhausting late-night cramming before examinations.",
            romaji: "Recommendation ('Consequently'): short spaced reviews beat cramming.",
            en: "Short spaced practice beats sleep-deprived cramming.",
            ur: "لہٰذا ماہرینِ تعلیم امتحان سے پہلے رات بھر جاگ کر رٹا لگانے کے بجائے شام میں مختصر وقفوں سے دہرائی کا مشورہ دیتے ہیں۔",
            sd: "تنهنڪري استاد امتحان کان اڳ سڄي رات جاڳي رٽو هڻڻ بدران شام جو مختصر وقفي وارو مطالعو ڪرڻ جي صلاح ڏين ٿا.",
          },
        ],
        vocabNotes: [
          { word: "consequently", reading: "/ˈkɒnsɪkwəntli/", meaning: "as a logical result" },
          { word: "distributed", reading: "/dɪˈstrɪbjuːtɪd/", meaning: "spread out over multiple intervals" },
        ],
      },
    ],
    question: "What happens inside the brain during slow-wave sleep according to Paragraph A?",
    options: [
      "Unfamiliar words are deleted to save energy",
      "The hippocampus replays new words and transfers them to stable cortical networks",
      "Blood flow stops in areas responsible for reading",
      "Morning memories replace evening study sessions",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-b1-sleep-memory-q1",
        question: "What happens inside the brain during slow-wave sleep according to Paragraph A?",
        options: [
          "Unfamiliar words are deleted to save energy",
          "The hippocampus replays new words and transfers them to stable cortical networks",
          "Blood flow stops in areas responsible for reading",
          "Morning memories replace evening study sessions",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A explains how the hippocampus replays word pairs into cortical networks.",
      },
      {
        id: "ielts-b1-sleep-memory-q2",
        question: "TRUE / FALSE / NOT GIVEN: Evening learners in the study remembered 35% more vocabulary one week later than morning learners.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 0,
        explanationRomaji: "TRUE — Directly confirmed by the controlled experiment in Paragraph B.",
      },
      {
        id: "ielts-b1-sleep-memory-q3",
        question: "Which study habit do educators advise against in Paragraph B?",
        options: [
          "Brief evening review sessions",
          "Using flashcards with audio",
          "Exhausting late-night cramming without sleep",
          "Testing vocabulary after a week",
        ],
        answerIndex: 2,
        explanationRomaji: "Educators advise against 'exhausting late-night cramming before examinations'.",
      },
    ],
  }),

  createStory({
    id: "ielts-b2-green-roofs",
    level: "B2",
    titleJp: "Urban Heat Islands and Vegetated Rooftop Systems",
    titleEn: "B2 · Academic Reading · Environmental Engineering",
    description:
      "Analyze how extensive vs. intensive green roofs reduce building cooling loads and absorb stormwater runoff.",
    genres: ["Environment", "Academic"],
    animeTheme: "kyotoAutumnBridge",
    image: ANIME_SCENES.kyotoAutumnBridge,
    pages: [
      {
        heading: "Paragraph A · Thermal Stress in Cities",
        sentences: [
          {
            jp: "Dark asphalt pavements and concrete facades absorb solar radiation throughout the afternoon, causing dense city centers to remain up to four degrees Celsius warmer than surrounding rural landscapes.",
            romaji: "Phenomenon: Urban Heat Island (+4°C over rural areas).",
            en: "Urban surfaces store heat and elevate city temperatures significantly.",
            ur: "سیاہ اسفالٹ سڑکیں اور کنکریٹ کی عمارتیں دوپہر بھر سورج کی حرارت جذب کرتی ہیں جس سے گنجان شہر دیہی علاقوں سے چار ڈگری سینٹی گریڈ زیادہ گرم رہتے ہیں۔",
            sd: "ڪارا روڊ ۽ ڪنڪريٽ جون عمارتون منجهند جو سج جي گرمي جذب ڪن ٿيون، جنهن ڪري شهر آسپاس جي ڳوٺن کان چار ڊگري وڌيڪ گرم رهن ٿا.",
          },
          {
            jp: "To counteract this urban heat island effect, civil engineers increasingly retrofit flat commercial roofs with layered vegetation systems.",
            romaji: "Intervention: retrofitting flat roofs with layered plant beds.",
            en: "Vegetated roofs are added to existing commercial buildings to cool districts.",
            ur: "اس شہری حرارتی جزیرے کے اثر کو کم کرنے کے لیے سول انجینئرز تجارتی عمارتوں کی ہموار چھتوں پر پودوں کی تہہ دار نظام لگا رہے ہیں۔",
            sd: "شهري گرميءَ جي هن اثر کي گهٽائڻ لاءِ انجنيئر تجارتي عمارتن جي ڇتن تي ٻوٽن جا تهه لڳائي رهيا آهن.",
          },
        ],
        vocabNotes: [
          { word: "retrofit", reading: "/ˈrɛtroʊfɪt/", meaning: "add new technology or features to an older structure" },
          { word: "radiation", reading: "/ˌreɪdiˈeɪʃən/", meaning: "energy emitted in waves such as sunlight" },
        ],
      },
      {
        heading: "Paragraph B · Cooling & Stormwater Trade-offs",
        sentences: [
          {
            jp: "Lightweight 'extensive' roofs use drought-tolerant sedum mats that require minimal maintenance and cut peak rooftop surface temperatures by nearly thirty degrees.",
            romaji: "Extensive roofs: light, low-upkeep, -30°C surface temp drop.",
            en: "Thin extensive roofs offer low upkeep and steep surface cooling.",
            ur: "ہلکی 'ایکسٹینسو' چھتیں خشک سالی برداشت کرنے والے پودوں کا استعمال کرتی ہیں جنہیں کم دیکھ بھال چاہیے اور جو سطح کا درجہ حرارت تقریباً تیس ڈگری کم کر دیتی ہیں۔",
            sd: "هلڪي 'ايڪسٽينسو' ڇتن ۾ گهٽ سار سنڀال وارا ٻوٽا استعمال ٿيندا آهن جيڪي ڇت جي مٿاڇري جو گرمي پد لڳ ڀڳ ٽيهه ڊگري گهٽائيندا آهن.",
          },
          {
            jp: "Furthermore, porous soil substrates retain up to sixty percent of heavy rainfall, delaying runoff and relieving overloaded municipal storm drains—though structural reinforcement raises upfront costs.",
            romaji: "Dual benefit + caveat: retains 60% rain, but higher initial cost.",
            en: "Green roofs reduce flood pressure despite higher installation costs.",
            ur: "مزید برآں مسام دار مٹی تیز بارش کا ساٹھ فیصد پانی روک لیتی ہے جس سے نکاسی آب کے نظام پر دباؤ کم ہوتا ہے، تاہم تعمیراتی مضبوطی سے ابتدائی لاگت بڑھ جاتی ہے۔",
            sd: "ان کان علاوه مسامدار مٽي تيز برسات جو سٺ سيڪڙو پاڻي روڪي نالين تي دٻاءُ گهٽائي ٿي، پر ڍانچي کي مضبوط ڪرڻ سبب شروعاتي خرچ وڌي وڃي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "substrate", reading: "/ˈsʌbstreɪt/", meaning: "underlying soil or supporting layer" },
          { word: "runoff", reading: "/ˈrʌnɒf/", meaning: "excess rainwater flowing over hard surfaces" },
        ],
      },
    ],
    question: "What limitation is mentioned regarding vegetated rooftop installations in Paragraph B?",
    options: [
      "They attract invasive insect species every summer",
      "Structural reinforcement increases initial construction expenses",
      "Sedum plants cannot survive in rainy coastal climates",
      "City ordinances prohibit green roofs on commercial buildings",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-b2-green-roofs-q1",
        question: "What limitation is mentioned regarding vegetated rooftop installations in Paragraph B?",
        options: [
          "They attract invasive insect species every summer",
          "Structural reinforcement increases initial construction expenses",
          "Sedum plants cannot survive in rainy coastal climates",
          "City ordinances prohibit green roofs on commercial buildings",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B notes 'though structural reinforcement raises upfront costs'.",
      },
      {
        id: "ielts-b2-green-roofs-q2",
        question: "TRUE / FALSE / NOT GIVEN: Lightweight extensive roofs can reduce rooftop surface temperatures by almost 30°C.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 0,
        explanationRomaji: "TRUE — Paragraph B states they 'cut peak rooftop surface temperatures by nearly thirty degrees'.",
      },
      {
        id: "ielts-b2-green-roofs-q3",
        question: "What secondary environmental function do porous soil substrates serve?",
        options: [
          "Generating wind electricity",
          "Absorbing rainfall and easing pressure on storm drains",
          "Reflecting aircraft noise",
          "Replacing underground subway tunnels",
        ],
        answerIndex: 1,
        explanationRomaji: "They retain up to 60% of heavy rainfall, delaying runoff into storm drains.",
      },
    ],
  }),

  createStory({
    id: "ielts-b2-microplastics-marine",
    level: "B2",
    titleJp: "Synthetic Textiles and Invisible Ocean Microfibers",
    titleEn: "B2 · Academic Reading · Marine Science",
    description:
      "Trace how everyday domestic laundry releases synthetic microfibers into rivers and evaluate filtration solutions.",
    genres: ["Environment", "Academic", "Technology"],
    animeTheme: "toriiMistLake",
    image: ANIME_SCENES.toriiMistLake,
    pages: [
      {
        heading: "Paragraph A · Hidden Laundry Pollution",
        sentences: [
          {
            jp: "While public campaigns frequently spotlight discarded plastic bottles and shopping bags, marine biologists estimate that over one-third of primary microplastics entering oceans originate from synthetic clothing.",
            romaji: "Key contrast: bottles get attention, yet synthetic textiles account for >1/3.",
            en: "Synthetic fabrics represent a major overlooked source of marine microplastics.",
            ur: "اگرچہ عوامی مہمات اکثر پھینکی ہوئی پلاسٹک کی بوتلوں پر توجہ دیتی ہیں، مگر سمندری ماہرین کا اندازہ ہے کہ سمندر میں داخل ہونے والے ایک تہائی سے زیادہ مائیکرو پلاسٹکس مصنوعی کپڑوں سے آتے ہیں۔",
            sd: "جيتوڻيڪ عوامي مهمون اڪثر پلاسٽڪ جي بوتلن تي ڌيان ڏين ٿيون، پر سامونڊي ماهرن جو اندازو آهي ته سمنڊ ۾ پهچندڙ ٽين حصي کان وڌيڪ مائڪروپلاسٽڪ مصنوعي ڪپڙن مان اچي ٿو.",
          },
          {
            jp: "A single domestic wash of polyester fleece garments can shed several hundred thousand microscopic fibers through wastewater pipes.",
            romaji: "Mechanism: abrasion during machine washing sheds fibers.",
            en: "Washing synthetic garments releases massive fiber counts into sewage.",
            ur: "پالیسٹر فلیس کپڑوں کی صرف ایک گھریلو دھلائی گندے پانی کے پائپوں کے ذریعے لاکھوں خوردبینی ریشے خارج کر سکتی ہے۔",
            sd: "پاليسٽر ڪپڙن جي رڳو هڪ گهريلو ڌوئڻ سان گندي پاڻيءَ جي پائپن ذريعي لکين ننڍڙا ريشا خارج ٿي سگهن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "synthetic", reading: "/sɪnˈθɛtɪk/", meaning: "manufactured chemically rather than naturally" },
          { word: "originate", reading: "/əˈrɪdʒɪneɪt/", meaning: "have a specified beginning or source" },
        ],
      },
      {
        heading: "Paragraph B · Mitigation Engineering",
        sentences: [
          {
            jp: "Wastewater treatment plants trap most solids, yet ultra-fine filaments still bypass older filters and accumulate inside filter-feeding shellfish.",
            romaji: "Food-chain entry: ultra-fine fibers enter shellfish.",
            en: "Some fibers escape treatment facilities and enter marine food webs.",
            ur: "ویسٹ واٹر ٹریٹمنٹ پلانٹس زیادہ تر ذرات روک لیتے ہیں، تاہم انتہائی باریک ریشے پرانے فلٹرز سے گزر کر سمندری سیپوں میں جمع ہو جاتے ہیں۔",
            sd: "گندي پاڻي جا پلانٽ گهڻو ڪچرو روڪين ٿا، پر تمام سنها ريشا پراڻن فلٽرن مان نڪري سامونڊي سپين ۾ جمع ٿي وڃن ٿا.",
          },
          {
            jp: "Accordingly, several European governments now mandate built-in microfiber traps on newly manufactured washing machines, alongside slower, cooler wash cycles.",
            romaji: "Policy shift: mandatory built-in machine filters + gentle cycles.",
            en: "Regulations now target appliance design and consumer washing habits.",
            ur: "اسی مناسبت سے متعدد یورپی حکومتیں اب نئی واشنگ مشینوں میں بلٹ ان مائیکروفائبر فلٹرز لازمی قرار دے رہی ہیں۔",
            sd: "ان ڪري ڪيترين يورپي حڪومتن هاڻي نين واشنگ مشينن ۾ مائڪروفائبر فلٽر لڳائڻ لازمي قرار ڏنو آهي.",
          },
        ],
        vocabNotes: [
          { word: "accumulate", reading: "/əˈkjuːmjʊleɪt/", meaning: "gradually gather or build up over time" },
          { word: "mandate", reading: "/ˈmændeɪt/", meaning: "require officially by law or policy" },
        ],
      },
    ],
    question: "Why do ultra-fine synthetic fibers pose a concern even where wastewater plants operate?",
    options: [
      "They dissolve completely into drinking salt",
      "They pass through older filtration systems and build up in shellfish",
      "They block sunlight from reaching mountain reservoirs",
      "They instantly corrode stainless steel washing drums",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-b2-microplastics-marine-q1",
        question: "Why do ultra-fine synthetic fibers pose a concern even where wastewater plants operate?",
        options: [
          "They dissolve completely into drinking salt",
          "They pass through older filtration systems and build up in shellfish",
          "They block sunlight from reaching mountain reservoirs",
          "They instantly corrode stainless steel washing drums",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B states they 'bypass older filters and accumulate inside filter-feeding shellfish'.",
      },
      {
        id: "ielts-b2-microplastics-marine-q2",
        question: "TRUE / FALSE / NOT GIVEN: Over one-third of primary marine microplastics are estimated to come from synthetic clothing.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 0,
        explanationRomaji: "TRUE — Stated explicitly in Paragraph A.",
      },
      {
        id: "ielts-b2-microplastics-marine-q3",
        question: "What legislative action have several European countries introduced?",
        options: [
          "Banning polyester exports completely",
          "Requiring built-in microfiber filters on new washing machines",
          "Closing municipal wastewater plants",
          "Taxing cotton and wool producers",
        ],
        answerIndex: 1,
        explanationRomaji: "They 'mandate built-in microfiber traps on newly manufactured washing machines'.",
      },
    ],
  }),

  createStory({
    id: "ielts-b2-remote-economy",
    level: "B2",
    titleJp: "Hybrid Work and the Restructuring of Downtown Districts",
    titleEn: "B2 · Academic Reading · Economics & Cities",
    description:
      "Examine how shifting commuter patterns reshape commercial real estate, transit budgets, and neighborhood economies.",
    genres: ["Economy", "Work", "Society"],
    animeTheme: "kyotoLanternAlley",
    image: ANIME_SCENES.kyotoLanternAlley,
    pages: [
      {
        heading: "Paragraph A · Redistributed Spending",
        sentences: [
          {
            jp: "Before 2020, central business districts relied heavily on five-day-a-week office workers purchasing lunches, transit passes, and after-work services.",
            romaji: "Baseline: pre-2020 CBD economy built on 5-day commuters.",
            en: "Downtown businesses previously depended on full-week commuter spending.",
            ur: "2020 سے پہلے مرکزی کاروباری اضلاع ہفتے میں پانچ دن آنے والے دفتری کارکنوں کے کھانے اور ٹرانسپورٹ اخراجات پر منحصر تھے۔",
            sd: "٢٠٢٠ کان اڳ مرڪزي ڪاروباري علائقا هفتي ۾ پنج ڏينهن آفيس ايندڙ ملازمن جي خرچ تي هلندا هئا.",
          },
          {
            jp: "With hybrid schedules averaging three in-office days, economists describe a 'doughnut effect' in which spending shifts outward from city cores into residential suburbs.",
            romaji: "Concept: 'doughnut effect' = hollow center, vibrant outer ring.",
            en: "Consumer spending moved from downtown centers toward suburban neighborhoods.",
            ur: "ہفتے میں اوسطاً تین دن دفتر جانے کے نظام سے ماہرینِ معاشیات 'ڈونٹ ایفیکٹ' کا ذکر کرتے ہیں جہاں اخراجات شہر کے مرکز سے مضافاتی علاقوں میں منتقل ہو گئے ہیں۔",
            sd: "هائبرڊ شيڊول سبب معاشيات جا ماهر 'ڊونٽ ايفيڪٽ' جو ذڪر ڪن ٿا جتي خرچ شهر جي مرڪز کان رهواسي علائقن ڏانهن منتقل ٿي ويا آهن.",
          },
        ],
        vocabNotes: [
          { word: "redistribute", reading: "/ˌriːdɪˈstrɪbjuːt/", meaning: "spread or allocate across different areas" },
          { word: "suburb", reading: "/ˈsʌbɜːrb/", meaning: "residential district outside a city center" },
        ],
      },
      {
        heading: "Paragraph B · Adaptive Reuse of Towers",
        sentences: [
          {
            jp: "Urban planners argue that rather than subsidizing empty cubicles, cities must convert aging office towers into mixed-income apartments and cultural venues.",
            romaji: "Proposal: repurpose surplus office towers into housing & culture.",
            en: "Converting surplus offices into housing revives downtown vitality.",
            ur: "شہری منصوبہ سازوں کا مؤقف ہے کہ خالی دفاتر کو سبسڈی دینے کے بجائے پرانی عمارتوں کو رہائشی اپارٹمنٹس اور ثقافتی مراکز میں تبدیل کیا جائے۔",
            sd: "شهري رٿابندي ڪندڙن جو چوڻ آهي ته خالي آفيسن کي سبسڊي ڏيڻ بدران پراڻين عمارتن کي گهرن ۽ ثقافتي مرڪزن ۾ بدلائڻ گهرجي.",
          },
          {
            jp: "Although deep floor plates and plumbing upgrades make conversions expensive, successful projects restore round-the-clock foot traffic seven days a week.",
            romaji: "Concession + outcome: high conversion cost yields 7-day vibrancy.",
            en: "Despite architectural hurdles, residential conversions stabilize downtown life.",
            ur: "اگرچہ گہرے فلور ڈیزائن اور پلمبنگ کی تبدیلی مہنگی پڑتی ہے، مگر کامیاب منصوبے ہفتے کے ساتوں دن رونق بحال کر دیتے ہیں۔",
            sd: "جيتوڻيڪ عمارتي تبديليون مهانگيون هونديون آهن، پر ڪامياب منصوبا هفتي جا ست ئي ڏينهن رونق بحال ڪندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "subsidize", reading: "/ˈsʌbsɪdaɪz/", meaning: "support financially using public funds" },
          { word: "conversion", reading: "/kənˈvɜːrʒən/", meaning: "process of adapting something to a new use" },
        ],
      },
    ],
    question: "What does the 'doughnut effect' refer to in Paragraph A?",
    options: [
      "A sharp rise in bakery prices across downtown districts",
      "Consumer spending shifting from city centers into outer residential neighborhoods",
      "Suburban factories closing due to transit strikes",
      "Building circular highways around commercial airports",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-b2-remote-economy-q1",
        question: "What does the 'doughnut effect' refer to in Paragraph A?",
        options: [
          "A sharp rise in bakery prices across downtown districts",
          "Consumer spending shifting from city centers into outer residential neighborhoods",
          "Suburban factories closing due to transit strikes",
          "Building circular highways around commercial airports",
        ],
        answerIndex: 1,
        explanationRomaji: "Economists use it to describe spending shifting outward from city cores to suburbs.",
      },
      {
        id: "ielts-b2-remote-economy-q2",
        question: "Why are office-to-apartment conversions costly according to Paragraph B?",
        options: [
          "Zoning laws ban residential buildings downtown",
          "Deep floor plates and plumbing modifications require heavy investment",
          "Banks refuse to finance cultural venues",
          "Suburban workers reject apartment living",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B cites 'deep floor plates and plumbing upgrades'.",
      },
      {
        id: "ielts-b2-remote-economy-q3",
        question: "YES / NO / NOT GIVEN: Urban planners believe cities should subsidize empty office cubicles indefinitely.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — Planners explicitly argue 'rather than subsidizing empty cubicles, cities must convert aging office towers'.",
      },
    ],
  }),

  createStory({
    id: "ielts-c1-ai-diagnosis",
    level: "C1",
    titleJp: "Algorithmic Triage and Human Accountability in Medicine",
    titleEn: "C1 · Academic Reading · Technology & Ethics",
    description:
      "Critically evaluate why diagnostic machine-learning models require transparent uncertainty metrics alongside clinician judgment.",
    genres: ["Technology", "Health", "Academic"],
    animeTheme: "animeSchoolCourtyard",
    image: ANIME_SCENES.animeSchoolCourtyard,
    pages: [
      {
        heading: "Paragraph A · Pattern Accuracy vs. Dataset Bias",
        sentences: [
          {
            jp: "Diagnostic neural networks now rival specialist radiologists in flagging subtle lung nodules on standardized hospital scans.",
            romaji: "Strength: high sensitivity on benchmark imaging datasets.",
            en: "Medical AI matches specialists at spotting patterns in clean scan benchmarks.",
            ur: "تشخیصی نیورل نیٹ ورکس اب معیاری اسپتال اسکینز میں پھیپھڑوں کے باریک نشانات کی نشاندہی کرنے میں ماہر ریڈیالوجسٹس کے برابر پہنچ چکے ہیں۔",
            sd: "تشخيصي نيورل نيٽ ورڪ هاڻي معياري اسپتال اسڪينن ۾ ڦڦڙن جي نفيس نشانين جي سڃاڻپ ۾ ماهرن جي برابر آهن.",
          },
          {
            jp: "Yet performance frequently degrades when models encounter equipment from rural clinics or populations underrepresented in training archives.",
            romaji: "Vulnerability ('Yet'): domain shift and demographic underrepresentation.",
            en: "Accuracy drops when tools are deployed outside training hospital conditions.",
            ur: "تاہم جب ماڈلز کو دیہی کلینکس کے آلات یا کم نمائندگی والی آبادیوں پر آزمایا جاتا ہے تو کارکردگی اکثر گر جاتی ہے۔",
            sd: "پر جڏهن ماڊلز کي ڳوٺاڻين ڪلينڪن جي مشينن يا گهٽ نمائندگي واري آباديءَ تي آزمايو ويندو آهي ته نتيجا ڪمزور ٿي ويندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "degrade", reading: "/dɪˈɡreɪd/", meaning: "drop in quality, accuracy, or condition" },
          { word: "underrepresented", reading: "/ˌʌndərˌrɛprɪˈzɛntɪd/", meaning: "insufficiently included in a sample" },
        ],
      },
      {
        heading: "Paragraph B · Automation Bias & Governance",
        sentences: [
          {
            jp: "Furthermore, human clinicians risk falling prey to 'automation bias'—deferring uncritically to an algorithmic confidence score even when bedside symptoms contradict it.",
            romaji: "Human factor: over-trusting software outputs over clinical signs.",
            en: "Doctors may over-rely on high software scores despite conflicting symptoms.",
            ur: "مزید یہ کہ معالجین 'آٹومیشن بائس' کا شکار ہو سکتے ہیں یعنی مریض کی علامات کے برعکس ہونے کے باوجود الگورتھم کے اسکور پر اندھا اعتماد کر لینا۔",
            sd: "ان کان علاوه ڊاڪٽر 'آٽوميشن بائيس' جو شڪار ٿي سگهن ٿا يعني مريض جي علامتن جي ابتڙ هوندي به سافٽويئر جي اسڪور تي اڻ ڏٺو اعتماد ڪرڻ.",
          },
          {
            jp: "Effective clinical governance therefore pairs calibrated uncertainty indicators with mandatory physician sign-off, preserving software as decision support rather than autonomous authority.",
            romaji: "Solution: uncertainty calibration + final human sign-off.",
            en: "Safe adoption keeps physicians accountable while flagging model uncertainty.",
            ur: "اس لیے مؤثر طبی نگرانی میں غیر یقینی صورتحال کی واضح نشاندہی کے ساتھ ڈاکٹر کی حتمی منظوری لازم رکھی جاتی ہے تاکہ سافٹ ویئر صرف معاون رہے۔",
            sd: "تنهنڪري محفوظ طبي نظام ۾ شڪي انگن اکرن جي نشاندهي سان گڏ ڊاڪٽر جي حتمي منظوري لازمي رکي وڃي ٿي.",
          },
        ],
        vocabNotes: [
          { word: "defer", reading: "/dɪˈfɜːr/", meaning: "yield judgment or authority to another" },
          { word: "autonomous", reading: "/ɔːˈtɒnəməs/", meaning: "acting independently without human control" },
        ],
      },
    ],
    question: "What is meant by 'automation bias' in Paragraph B?",
    options: [
      "Hospitals refusing to adopt digital record software",
      "Clinicians accepting algorithmic outputs uncritically even when clinical symptoms conflict",
      "Patients preferring robotic surgery over human doctors",
      "Manufacturers calibrating rural scanners slower than urban scanners",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c1-ai-diagnosis-q1",
        question: "What is meant by 'automation bias' in Paragraph B?",
        options: [
          "Hospitals refusing to adopt digital record software",
          "Clinicians accepting algorithmic outputs uncritically even when clinical symptoms conflict",
          "Patients preferring robotic surgery over human doctors",
          "Manufacturers calibrating rural scanners slower than urban scanners",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B defines it as 'deferring uncritically to an algorithmic confidence score even when bedside symptoms contradict it'.",
      },
      {
        id: "ielts-c1-ai-diagnosis-q2",
        question: "YES / NO / NOT GIVEN: The author recommends allowing diagnostic software to issue final clinical decisions without physician sign-off.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — The writer insists on 'mandatory physician sign-off, preserving software as decision support'.",
      },
      {
        id: "ielts-c1-ai-diagnosis-q3",
        question: "Why can model accuracy decline in rural clinics according to Paragraph A?",
        options: [
          "Clinicians intentionally disable updates",
          "Equipment differences and population underrepresentation in training data",
          "Rural hospitals lack electricity for MRI scans",
          "Lung nodules heal faster outside cities",
        ],
        answerIndex: 1,
        explanationRomaji: "Models struggle with unfamiliar clinic equipment and underrepresented populations.",
      },
    ],
  }),

  createStory({
    id: "ielts-c1-ancient-aqueducts",
    level: "C1",
    titleJp: "Hydraulic Precision in Nabataean Desert Cities",
    titleEn: "C1 · Academic Reading · History & Archaeology",
    description:
      "Explore how ancient desert engineers sustained permanent populations in Petra using gravity-fed conduits and flash-flood cisterns.",
    genres: ["History", "Academic", "Environment"],
    animeTheme: "japaneseCastleMist",
    image: ANIME_SCENES.japaneseCastleMist,
    pages: [
      {
        heading: "Paragraph A · Capturing Seasonal Flash Floods",
        sentences: [
          {
            jp: "Receiving less than one hundred millimeters of annual rainfall, the ancient caravan city of Petra nevertheless supported nearly thirty thousand inhabitants alongside lush public gardens.",
            romaji: "Paradox: arid climate (<100mm rain) yet dense urban oasis.",
            en: "Petra sustained a large city and gardens despite extreme aridity.",
            ur: "سالانہ سو ملی میٹر سے کم بارش کے باوجود قدیم تجارتی شہر پیٹرا نے تقریباً تیس ہزار باشندوں اور سرسبز باغات کو سہارا دیا۔",
            sd: "ساليانو هڪ سؤ ملي ميٽر کان گهٽ برسات هوندي به قديم تجارتي شهر پيٽرا اٽڪل ٽيهه هزار رهاڪن ۽ باغن کي آباد رکيو.",
          },
          {
            jp: "Rather than relying solely on scarce springs, Nabataean engineers terraced surrounding sandstone canyons with check dams to slow destructive flash floods and channel runoff into subterranean cisterns.",
            romaji: "Engineering: canyon check dams + underground storage.",
            en: "Stone barriers slowed floodwater and directed it into cool underground tanks.",
            ur: "محض نایاب چشموں پر انحصار کرنے کے بجائے نبطی انجینئرز نے سیلابی پانی کی رفتار کم کرنے کے لیے چٹانی گھاٹیوں میں چھوٹے بند بنا کر پانی زیرِ زمین حوضوں میں ذخیرہ کیا۔",
            sd: "نبطي انجنيئرن پهاڙي لڪن ۾ ننڍا بند ٺاهي تيز برساتي وهڪري کي سست ڪيو ۽ پاڻي زير زمين تلائن ۾ گڏ ڪيو.",
          },
        ],
        vocabNotes: [
          { word: "subterranean", reading: "/ˌsʌbtəˈreɪniən/", meaning: "existing or operating underground" },
          { word: "cistern", reading: "/ˈsɪstərn/", meaning: "reservoir tank for storing rainwater" },
        ],
      },
      {
        heading: "Paragraph B · Terracotta Pipeline Hydraulics",
        sentences: [
          {
            jp: "Excavations reveal interlocking terracotta pipes laid at a remarkably uniform gradient of roughly four millimeters per meter, preventing both sediment clogging and pipe bursts.",
            romaji: "Precision: 4 mm/m slope balanced flow speed and pressure.",
            en: "Exact pipe gradients prevented blockages and pressure damage.",
            ur: "کھدائی سے ایسے مٹی کے پائپ ملے ہیں جو فی میٹر تقریباً چار ملی میٹر کی یکساں ڈھلوان پر بچھائے گئے تھے تاکہ گاد نہ جمے اور پائپ نہ پھٹیں۔",
            sd: "کوٽائيءَ مان مٽيءَ جا اهڙا پائپ مليا آهن جيڪي في ميٽر چار ملي ميٽر جي برابر لاهيءَ تي رکيا ويا ته جيئن گاد نه ڄمي.",
          },
          {
            jp: "Crucially, decentralized storage across dozens of hidden reservoirs protected the metropolis against both prolonged drought and military siege.",
            romaji: "Resilience: distributed cisterns ensured drought and defense security.",
            en: "Multiple dispersed reservoirs provided climate and strategic resilience.",
            ur: "سب سے اہم بات یہ کہ درجنوں خفیہ ذخائر میں پانی کی تقسیم نے شہر کو طویل قحط اور فوجی محاصرے دونوں سے محفوظ رکھا۔",
            sd: "سڀ کان اهم ته ڪيترن ڳجهن تلائن ۾ پاڻي رکڻ سبب شهر ڊگهي ڏڪار ۽ محاصري کان محفوظ رهيو.",
          },
        ],
        vocabNotes: [
          { word: "gradient", reading: "/ˈɡreɪdiənt/", meaning: "degree of slope or inclination" },
          { word: "decentralized", reading: "/diːˈsɛntrəlaɪzd/", meaning: "spread across multiple locations rather than one hub" },
        ],
      },
    ],
    question: "Why did Nabataean builders maintain a precise pipe gradient of roughly four millimeters per meter?",
    options: [
      "To carry decorative boats through temple courtyards",
      "To avoid both sediment build-up and excessive water pressure bursting pipes",
      "To ensure rainwater evaporated before reaching gardens",
      "To heat bathwater naturally using volcanic rocks",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c1-ancient-aqueducts-q1",
        question: "Why did Nabataean builders maintain a precise pipe gradient of roughly four millimeters per meter?",
        options: [
          "To carry decorative boats through temple courtyards",
          "To avoid both sediment build-up and excessive water pressure bursting pipes",
          "To ensure rainwater evaporated before reaching gardens",
          "To heat bathwater naturally using volcanic rocks",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B explains this gradient prevented 'both sediment clogging and pipe bursts'.",
      },
      {
        id: "ielts-c1-ancient-aqueducts-q2",
        question: "TRUE / FALSE / NOT GIVEN: Petra depended exclusively on natural underground springs for its water supply.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "FALSE — Paragraph A says 'Rather than relying solely on scarce springs', they captured flash floods.",
      },
      {
        id: "ielts-c1-ancient-aqueducts-q3",
        question: "What strategic advantage did decentralized hidden cisterns provide?",
        options: [
          "Easier tax collection on foreign merchants",
          "Protection during prolonged droughts and military sieges",
          "Faster stone carving on canyon walls",
          "Lower salt content in coastal wells",
        ],
        answerIndex: 1,
        explanationRomaji: "Decentralized storage protected Petra against drought and siege.",
      },
    ],
  }),

  createStory({
    id: "ielts-c2-cognitive-offloading",
    level: "C2",
    titleJp: "Cognitive Offloading and the Paradox of Effortless Retrieval",
    titleEn: "C2 · Academic Reading · Cognitive Psychology",
    description:
      "Assess how instant search engines reshape metacognition, blurring the line between internal knowledge and external access.",
    genres: ["Academic", "Education", "Technology"],
    animeTheme: "kyotoShrineCourtyard",
    image: ANIME_SCENES.kyotoShrineCourtyard,
    pages: [
      {
        heading: "Paragraph A · Transactive Memory & Search Engines",
        sentences: [
          {
            jp: "Humans have outsourced memory to external artifacts—from knotted cords to printed encyclopedias—for millennia, a practice psychologists term 'cognitive offloading'.",
            romaji: "Continuity: offloading predates digital tech by thousands of years.",
            en: "Externalizing memory is an ancient human strategy rather than a modern anomaly.",
            ur: "انسان ہزاروں برس سے گرہ دار ڈوریوں سے لے کر مطبوعہ دائرۃ المعارف تک بیرونی ذرائع پر یادداشت منتقل کرتا آیا ہے، جسے ماہرینِ نفسیات 'کاگنیٹو آف لوڈنگ' کہتے ہیں۔",
            sd: "انسان هزارين سالن کان ٻاهرين وسيلن تي يادگيري محفوظ ڪندو آيو آهي، جنهن کي نفسيات جا ماهر 'ڪاگنيٽو آف لوڊنگ' چون ٿا.",
          },
          {
            jp: "What distinguishes algorithmic search, however, is its frictionless immediacy: because answers materialize within milliseconds, users frequently mistake evanescent access for erudite personal mastery, allowing convenient retrieval to obfuscate genuine ignorance.",
            romaji: "Novel risk: instant access creates an illusion of internal knowledge.",
            en: "Speedy retrieval tricks users into overestimating what they actually know.",
            ur: "تاہم الگورتھمک سرچ کی منفرد بات اس کی فوری دستیابی ہے؛ چونکہ جوابات ملی سیکنڈز میں مل جاتے ہیں اس لیے صارفین اکثر عارضی رسائی کو گہری ذاتی مہارت سمجھ بیٹھتے ہیں جو حقیقی لاعلمی پر پردہ ڈال دیتی ہے۔",
            sd: "تاهم سرچ انجڻين جي خاص ڳالهه انهن جي تيز رفتاري آهي؛ جواب پل ۾ ملڻ سبب ماڻهو عارضي سهولت کي پنهنجي گهري علمي مهارت سمجهي ويهن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "metacognition", reading: "/ˌmɛtəkɒɡˈnɪʃən/", meaning: "awareness and evaluation of one's own thinking" },
          { word: "evanescent", reading: "/ˌɛvəˈnɛsənt/", meaning: "fading quickly from sight or memory like mist" },
          { word: "obfuscate", reading: "/ˈɒbfʌskeɪt/", meaning: "deliberately or subtly obscure clear awareness or truth" },
        ],
      },
      {
        heading: "Paragraph B · Desirable Difficulty in Synthesis",
        sentences: [
          {
            jp: "Laboratory trials confirm that participants permitted to look up trivia subsequently rated their unaided general knowledge substantially higher—even on recondite topics far afield.",
            romaji: "Experimental finding: inflated confidence spills over to unrelated domains.",
            en: "Using search inflates self-assessed intelligence beyond searched subjects.",
            ur: "لیبارٹری تجربات تصدیق کرتے ہیں کہ جن شرکاء کو معلومات تلاش کرنے کی اجازت دی گئی انہوں نے دور از کار اور دقیق موضوعات پر بھی اپنے ذاتی علم کو نمایاں طور پر زیادہ قرار دیا۔",
            sd: "ليبارٽري تجربن مان ظاهر ٿيو ته جن ماڻهن کي ڳولا جي اجازت هئي، تن غير لاڳاپيل ۽ ڏکين موضوعن بابت به پنهنجي ڄاڻ جو اندازو وڌائي پيش ڪيو.",
          },
          {
            jp: "While offloading quotidian dates frees working memory for creative synthesis, perspicacious mastery still requires 'desirable difficulty'—the mental effort of reconstructing concepts without digital scaffolding.",
            romaji: "Balanced conclusion: offload trivia, preserve effortful synthesis.",
            en: "Deep expertise still depends on unassisted mental reconstruction.",
            ur: "اگرچہ روزمرہ تاریخیں بیرونی ذرائع پر چھوڑنے سے تخلیقی سوچ کے لیے گنجائش بنتی ہے، تاہم تیز فہم مہارت اب بھی بغیر ڈیجیٹل سہارے کے تصورات کی ذہنی تعمیرِ نو کا تقاضا کرتی ہے۔",
            sd: "جيتوڻيڪ روزاني معلومات ٻاهر رکڻ سان تخليقي سوچ لاءِ جاءِ ٺهي ٿي، پر بصيرت واري مهارت لاءِ بنا ڊجيٽل مدد جي ذهني محنت اڃا به ضروري آهي.",
          },
        ],
        vocabNotes: [
          { word: "recondite", reading: "/ˈrɛkəndaɪt/", meaning: "little known, abstruse, and obscure to ordinary audiences" },
          { word: "quotidian", reading: "/kwoʊˈtɪd.i.ən/", meaning: "ordinary, daily, and recurring routinely" },
          { word: "perspicacious", reading: "/ˌpɜːrspɪˈkeɪʃəs/", meaning: "having keen mental penetration and sharp discernment" },
          { word: "synthesis", reading: "/ˈsɪnθəsɪs/", meaning: "combining distinct ideas into a coherent whole" },
        ],
      },
    ],
    question: "What paradoxical effect did laboratory trials in Paragraph B uncover?",
    options: [
      "Searching online permanently erased childhood memories",
      "Participants who used search overestimated their unaided knowledge even on unrelated topics",
      "Printed encyclopedias slowed down creative writing tasks",
      "Working memory expanded automatically without mental effort",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c2-cognitive-offloading-q1",
        question: "What paradoxical effect did laboratory trials in Paragraph B uncover?",
        options: [
          "Searching online permanently erased childhood memories",
          "Participants who used search overestimated their unaided knowledge even on unrelated topics",
          "Printed encyclopedias slowed down creative writing tasks",
          "Working memory expanded automatically without mental effort",
        ],
        answerIndex: 1,
        explanationRomaji: "Search users rated their unaided knowledge substantially higher, even in unrelated areas.",
      },
      {
        id: "ielts-c2-cognitive-offloading-q2",
        question: "YES / NO / NOT GIVEN: The writer views all forms of cognitive offloading as harmful to human intelligence.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — Paragraph B notes offloading routine dates 'frees working memory for creative synthesis'.",
      },
      {
        id: "ielts-c2-cognitive-offloading-q3",
        question: "In Paragraph B, 'desirable difficulty' refers to:",
        options: [
          "Slow internet connections in libraries",
          "Effortful mental reconstruction of ideas without external prompts",
          "Memorizing random historical phone numbers",
          "Installing strict filters on academic databases",
        ],
        answerIndex: 1,
        explanationRomaji: "It is explicitly defined as 'the mental effort of reconstructing concepts without digital scaffolding'.",
      },
    ],
  }),

  createStory({
    id: "ielts-c2-linguistic-relativity",
    level: "C2",
    titleJp: "Spatial Metaphors and Cross-Linguistic Perception of Time",
    titleEn: "C2 · Academic Reading · Linguistics & Culture",
    description:
      "Examine psycholinguistic evidence on how writing direction and spatial grammar shape mental timelines.",
    genres: ["Academic", "Society", "History"],
    animeTheme: "kyotoShrineWaterfall",
    image: ANIME_SCENES.kyotoShrineWaterfall,
    pages: [
      {
        heading: "Paragraph A · Horizontal vs. Vertical Timelines",
        sentences: [
          {
            jp: "Across virtually every spoken language, speakers borrow spatial vocabulary to discuss abstract duration, describing meetings as 'long' or deadlines as 'approaching'.",
            romaji: "Universal pattern: space metaphors structure temporal speech.",
            en: "Languages universally map physical space onto abstract time.",
            ur: "تقریباً ہر بولی جانے والی زبان میں لوگ وقت کو بیان کرنے کے لیے مکانی الفاظ مستعار لیتے ہیں، مثلاً طویل ملاقاتیں یا قریب آتی ہوئی آخری تاریخیں۔",
            sd: "تقريباً هر ٻوليءَ ۾ ماڻهو وقت بيان ڪرڻ لاءِ مڪاني لفظ استعمال ڪندا آهن، جيئن ڊگهيون ملاقاتون يا ويجهو ايندڙ تاريخون.",
          },
          {
            jp: "Yet experimental evidence demonstrates that cultural conventions—especially orthography—steer the geometry of how speakers mentally sequence events.",
            romaji: "Divergence: writing direction shapes mental timeline orientation.",
            en: "Script conventions influence how people arrange past and future spatially.",
            ur: "تاہم تجرباتی شواہد بتاتے ہیں کہ ثقافتی روایات، بالخصوص تحریری سمت، اس بات کو متاثر کرتی ہیں کہ لوگ ذہنی طور پر واقعات کو کس ترتیب سے دیکھتے ہیں۔",
            sd: "تاهم تجرباتي ثبوت ڏيکارين ٿا ته ثقافتي روايتون، خاص طور لکڻ جو رخ، ذهني طور واقعن جي ترتيب تي اثر انداز ٿين ٿيون.",
          },
        ],
        vocabNotes: [
          { word: "orthography", reading: "/ɔːrˈθɒɡrəfi/", meaning: "conventional spelling and writing system of a language" },
          { word: "temporal", reading: "/ˈtɛmpərəl/", meaning: "relating to time" },
        ],
      },
      {
        heading: "Paragraph B · Absolute Compass Frameworks",
        sentences: [
          {
            jp: "Whereas English readers arrange chronological picture cards left-to-right and Arabic readers right-to-left, speakers of the Australian language Kuuk Thaayorre align time strictly from east to west, regardless of which direction their bodies face.",
            romaji: "Three systems: L-to-R (English), R-to-L (Arabic), E-to-W (Kuuk Thaayorre).",
            en: "Some languages anchor time to absolute cardinal directions rather than the body.",
            ur: "جہاں انگریزی قارئین تصاویر کو بائیں سے دائیں اور عربی قارئین دائیں سے بائیں ترتیب دیتے ہیں، وہیں آسٹریلوی زبان کوک تھاؤرے کے بولنے والے جسم کی سمت سے قطع نظر وقت کو ہمیشہ مشرق سے مغرب ترتیب دیتے ہیں۔",
            sd: "جتي انگريزي پڙهندڙ تصويرون کاٻي کان ساڄي ۽ عربي پڙهندڙ ساڄي کان کاٻي رکن ٿا، اتي آسٽريليا جي ڪوڪ ٿائيوري ٻوليءَ جا ڳالهائيندڙ هميشه اوڀر کان اولهه وقت ترتيب ڏين ٿا.",
          },
          {
            jp: "Such findings refute rigid linguistic determinism while illustrating how habitual grammatical framing nudges moment-to-moment attention.",
            romaji: "Balanced synthesis: language guides attention without imprisoning thought.",
            en: "Language nudges habitual attention without rigidly dictating cognition.",
            ur: "یہ نتائج سخت لسانی جبر کی تردید کرتے ہوئے واضح کرتے ہیں کہ عادتاً استعمال ہونے والا نحوی ڈھانچہ لمحہ بہ لمحہ توجہ کو رخ دیتا ہے۔",
            sd: "اهي نتيجا سخت لساني پابندي رد ڪندي ڏيکارين ٿا ته ٻوليءَ جو معمولي استعمال روزاني ڌيان کي هڪ خاص رخ ڏئي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "refute", reading: "/rɪˈfjuːt/", meaning: "prove a claim or theory to be wrong" },
          { word: "cardinal", reading: "/ˈkɑːrdɪnəl/", meaning: "relating to north, south, east, and west" },
        ],
      },
    ],
    question: "How do Kuuk Thaayorre speakers organize chronological picture cards?",
    options: [
      "Always from left to right relative to their hands",
      "Strictly from east to west regardless of body orientation",
      "From bottom to top based on age",
      "Randomly depending on seasonal winds",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c2-linguistic-relativity-q1",
        question: "How do Kuuk Thaayorre speakers organize chronological picture cards?",
        options: [
          "Always from left to right relative to their hands",
          "Strictly from east to west regardless of body orientation",
          "From bottom to top based on age",
          "Randomly depending on seasonal winds",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B states they 'align time strictly from east to west, regardless of which direction their bodies face'.",
      },
      {
        id: "ielts-c2-linguistic-relativity-q2",
        question: "YES / NO / NOT GIVEN: The author concludes that language completely traps speakers inside rigid thought boundaries.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — The passage explicitly states such findings 'refute rigid linguistic determinism'.",
      },
      {
        id: "ielts-c2-linguistic-relativity-q3",
        question: "Which factor most strongly influences left-to-right vs. right-to-left timelines?",
        options: [
          "Dietary habits",
          "Orthography (writing direction conventions)",
          "Regional elevation",
          "Average annual daylight",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A highlights 'orthography' as steering horizontal timeline geometry.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-biomimicry-materials",
    level: "C3",
    titleJp: "Biomimetic Structural Color and Zero-Pigment Photonics",
    titleEn: "C3 · Academic Reading · Materials Physics",
    description:
      "Analyze how nanoscale photonic lattices inspire fade-proof coatings without toxic heavy-metal pigments.",
    genres: ["Technology", "Academic", "Environment"],
    animeTheme: "kyotoUmbrellaRain",
    image: ANIME_SCENES.kyotoUmbrellaRain,
    pages: [
      {
        heading: "Paragraph A · Interference Over Chemical Dye",
        sentences: [
          {
            jp: "Unlike conventional paints that achieve hue by absorbing selected wavelengths through chemical chromophores, the iridescent blue of Morpho butterfly scales arises from a concatenation of microscopic chitin lattices that remain impervious to ultraviolet degradation.",
            romaji: "Distinction: chemical absorption vs. structural light interference.",
            en: "Butterfly wing color stems from nanoscale geometry rather than pigment molecules.",
            ur: "روایتی رنگوں کے برعکس جو کیمیائی اجزاء کے ذریعے روشنی جذب کر کے رنگ پیدا کرتے ہیں، مورفو تتلی کے پروں کا چمکدار نیلا رنگ خوردبینی جالیوں کے سلسلے سے پیدا ہوتا ہے جو الٹرا وائلٹ شعاعوں سے متاثر نہیں ہوتا۔",
            sd: "روايتي رنگن جي ابتڙ مورفو تتليءَ جي پرن جو چمڪندڙ نيرو رنگ مائڪرو اسڪوپڪ ڄارين جي سلسلي مان پيدا ٿئي ٿو جيڪو اس جي شعاعن کان متاثر نٿو ٿئي.",
          },
          {
            jp: "Because constructive light interference depends strictly on geometric spacing rather than fugacious molecular bonds prone to solar bleaching, structural coloration endures without losing effulgent brilliance for centuries.",
            romaji: "Durability: geometry resists UV photobleaching.",
            en: "Structural colors do not fade under prolonged ultraviolet exposure.",
            ur: "چونکہ تعمیری روشنی کی مداخلت جلد مٹنے والے کیمیائی بندھنوں کے بجائے خالصتاً ہندسی فاصلے پر منحصر ہے، اس لیے ساختی رنگ صدیوں تک اپنی تابناک چمک برقرار رکھتا ہے۔",
            sd: "ڇاڪاڻ ته هي تداخل جلد ختم ٿيندڙ ڪيميائي بانڊن بدران جاميٽري فاصلي تي ٻڌل آهي، تنهنڪري هي رنگ صدين تائين پنهنجي چمڪ برقرار رکي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "iridescent", reading: "/ˌɪrɪˈdɛsənt/", meaning: "showing luminous colors that shift with viewing angle" },
          { word: "chromophore", reading: "/ˈkroʊməfɔːr/", meaning: "chemical group responsible for absorbing color in dyes" },
          { word: "concatenation", reading: "/kɒnˌkæt.əˈneɪ.ʃən/", meaning: "linked chain or structured series of interconnected elements" },
          { word: "impervious", reading: "/ɪmˈpɜːrviəs/", meaning: "unable to be penetrated, altered, or harmed" },
          { word: "effulgent", reading: "/ɪˈfʌl.dʒənt/", meaning: "shining forth with dazzling radiant brilliance" },
        ],
      },
      {
        heading: "Paragraph B · Industrial Scalability Hurdles",
        sentences: [
          {
            jp: "Harnessing this principle, materials scientists have fabricated ultra-thin diaphanous photonic coatings that eliminate pernicious cadmium and lead pigments while trimming aircraft paint weight by up to ninety percent.",
            romaji: "Benefits: zero heavy-metal toxins + 90% weight reduction.",
            en: "Photonic films remove toxic metals and sharply cut aviation weight.",
            ur: "اس اصول کو بروئے کار لاتے ہوئے مٹیریل سائنس دانوں نے ایسی باریک شفاف فوٹونک تہیں تیار کی ہیں جو مہلک کیڈمیئم اور سیسے کے رنگوں کا خاتمہ کرتے ہوئے طیاروں کے پینٹ کا وزن نوے فیصد تک کم کر دیتی ہیں۔",
            sd: "هن اصول کي استعمال ڪندي سائنسدانن اهڙا نفيس شفاف فوٽونڪ تهه تيار ڪيا آهن جيڪي زهريلن ڌاتن کي ختم ڪري جهازن جي رنگ جو وزن ٩٠ سيڪڙو تائين گهٽائين ٿا.",
          },
          {
            jp: "Nevertheless, replicating sub-micron tolerances uniformly across curved industrial surfaces at commercially viable speeds remains the recalcitrant bottleneck separating laboratory prototypes from mass deployment.",
            romaji: "Bottleneck ('Nevertheless'): rapid uniform nano-fabrication on curved shapes.",
            en: "Scaling precision nanostructures across curved industrial panels remains difficult.",
            ur: "تاہم خم دار صنعتی سطحوں پر تجارتی رفتار کے ساتھ سب مائیکرون پیمائش کو یکساں طور پر دہرانا اب بھی لیبارٹری نمونوں اور بڑے پیمانے پر استعمال کے درمیان سب سے ضدی رکاوٹ ہے۔",
            sd: "تاهم مڙيل صنعتي مٿاڇرن تي تجارتي رفتار سان هڪجهڙي نفيس بناوٽ تيار ڪرڻ اڃا به وڏي پيماني تي استعمال لاءِ ضدي رڪاوٽ آهي.",
          },
        ],
        vocabNotes: [
          { word: "diaphanous", reading: "/daɪˈæf.ə.nəs/", meaning: "delicate, ultra-thin, and light-transmitting" },
          { word: "pernicious", reading: "/pərˈnɪʃəs/", meaning: "having a subtly harmful or destructive effect" },
          { word: "recalcitrant", reading: "/rɪˈkælsɪtrənt/", meaning: "stubbornly resisting control, simplification, or solution" },
        ],
      },
    ],
    question: "Why does structural coloration resist fading compared with conventional chemical paints?",
    options: [
      "It contains thick metallic protective wax",
      "Its hue relies on physical nanoscale spacing rather than UV-vulnerable molecular bonds",
      "It absorbs every wavelength of infrared sunlight",
      "Butterfly scales regenerate continuously after drying",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c3-biomimicry-materials-q1",
        question: "Why does structural coloration resist fading compared with conventional chemical paints?",
        options: [
          "It contains thick metallic protective wax",
          "Its hue relies on physical nanoscale spacing rather than UV-vulnerable molecular bonds",
          "It absorbs every wavelength of infrared sunlight",
          "Butterfly scales regenerate continuously after drying",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A states light interference depends on geometric spacing rather than molecular bonds prone to UV degradation.",
      },
      {
        id: "ielts-c3-biomimicry-materials-q2",
        question: "What currently prevents immediate mass adoption of photonic coatings?",
        options: [
          "Lack of interest from aerospace companies",
          "Difficulty fabricating uniform sub-micron structures quickly on curved surfaces",
          "Excessive cadmium emissions during drying",
          "Regulations requiring heavier aircraft exteriors",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B identifies 'replicating sub-micron tolerances uniformly across curved industrial surfaces at commercially viable speeds' as the bottleneck.",
      },
      {
        id: "ielts-c3-biomimicry-materials-q3",
        question: "TRUE / FALSE / NOT GIVEN: Photonic coatings could reduce aircraft paint weight by up to 90%.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 0,
        explanationRomaji: "TRUE — Stated directly in Paragraph B.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-arctic-permafrost",
    level: "C3",
    titleJp: "Feedback Loops in Thawing Boreal Permafrost",
    titleEn: "C3 · Academic Reading · Climate Science",
    description:
      "Interpret nonlinear carbon-release mechanisms in northern wetlands and why abrupt thaw complicates climate projections.",
    genres: ["Environment", "Academic"],
    animeTheme: "starryMtFujiNight",
    image: ANIME_SCENES.starryMtFujiNight,
    pages: [
      {
        heading: "Paragraph A · Carbon Reservoir Below Frozen Soil",
        sentences: [
          {
            jp: "Circumpolar permafrost holds roughly twice as much organic carbon as currently circulates in Earth's entire atmosphere, locked away for millennia by sub-zero microbial dormancy.",
            romaji: "Scale: permafrost stores ~2x atmospheric carbon.",
            en: "Frozen northern soils contain an enormous reservoir of ancient organic carbon.",
            ur: "قطبی علاقوں کی منجمد مٹی میں اس وقت پورے کرۂ فضائی میں موجود کاربن سے تقریباً دو گنا زیادہ نامیاتی کاربن ہزاروں سالوں سے جراثیمی جمود کے باعث محفوظ ہے۔",
            sd: "قطبي علائقن جي ڄميل مٽيءَ ۾ هن وقت سڄي فضا ۾ موجود ڪاربن کان لڳ ڀڳ ٻيڻو نامياتي ڪاربن هزارين سالن کان محفوظ آهي.",
          },
          {
            jp: "As Arctic temperatures climb nearly four times faster than the global mean, soil microbes reawaken and metabolize ancient peat into carbon dioxide and methane.",
            romaji: "Trigger: rapid Arctic warming -> microbial decomposition -> GHG release.",
            en: "Warming reactivates microbes that release greenhouse gases from peat.",
            ur: "جیسے جیسے قطبِ شمالی کا درجہ حرارت عالمی اوسط سے تقریباً چار گنا تیزی سے بڑھ رہا ہے، مٹی کے جرثومے بیدار ہو کر قدیم پیٹ کو کاربن ڈائی آکسائیڈ اور میتھین میں بدل رہے ہیں۔",
            sd: "جيئن قطبي گرمي عالمي اوسط کان چار ڀيرا تيز وڌي رهي آهي، تيئن مٽيءَ جا جراثيم جاڳي پراڻي پيٽ کي ڪاربن ڊاءِ آڪسائيڊ ۽ ميٿين ۾ تبديل ڪري رهيا آهن.",
          },
        ],
        vocabNotes: [
          { word: "dormancy", reading: "/ˈdɔːrmənsi/", meaning: "state of temporary biological inactivity" },
          { word: "metabolize", reading: "/məˈtæbəlaɪz/", meaning: "chemically break down substances inside organisms" },
        ],
      },
      {
        heading: "Paragraph B · Abrupt Thermokarst Collapse",
        sentences: [
          {
            jp: "Early Earth-system models assumed permafrost would thaw top-down like slowly melting butter, yet field observations highlight 'abrupt thaw' where melting ice wedges trigger sudden ground collapse.",
            romaji: "Model gap: gradual top-down thaw vs. abrupt collapse (thermokarst).",
            en: "Sudden structural ground collapse accelerates emissions beyond gradual projections.",
            ur: "ابتدائی زمینی ماڈلز کا مفروضہ تھا کہ منجمد مٹی مکھن کی طرح اوپر سے آہستہ پگھلے گی، تاہم میدانی مشاہدات 'اچانک پگھلاؤ' کی نشاندہی کرتے ہیں جہاں برف پگھلنے سے زمین یکدم دھنس جاتی ہے۔",
            sd: "شروعاتي ماڊلن سمجهيو ته مٽي مٿان کان آهستي ڳرندي، پر زميني مشاهدا 'اوچتي ڳرڻ' جي نشاندهي ڪن ٿا جتي برف پگهرڻ سان زمين اوچتو ويهجي وڃي ٿي.",
          },
          {
            jp: "Because waterlogged collapse basins deprive microbes of oxygen, abrupt thaw disproportionately favors methane—a gas possessing far higher short-term warming potency than carbon dioxide.",
            romaji: "Amplifier: anaerobic flooded basins favor potent methane.",
            en: "Flooded collapse pits shift emissions toward potent methane gas.",
            ur: "چونکہ پانی سے بھرے دھنسے ہوئے گڑھے جرثوموں کو آکسیجن سے محروم کر دیتے ہیں، اس لیے اچانک پگھلاؤ میتھین گیس کو بڑھاوا دیتا ہے جس کی قلیل مدتی تپش پیدا کرنے کی طاقت کہیں زیادہ ہے۔",
            sd: "ڇاڪاڻ ته پاڻيءَ سان ڀريل کڏا جراثين کي آڪسيجن کان محروم رکن ٿا، تنهنڪري اوچتو پگهرڻ ميٿين گيس وڌائي ٿو جنهن جي گرمي پيدا ڪرڻ جي طاقت تمام گهڻي آهي.",
          },
        ],
        vocabNotes: [
          { word: "potency", reading: "/ˈpoʊtənsi/", meaning: "strength or power to produce an effect" },
          { word: "disproportionately", reading: "/ˌdɪsprəˈpɔːrʃənətli/", meaning: "to an extent out of keeping with normal share" },
        ],
      },
    ],
    question: "Why did early climate models underestimate emissions from thawing permafrost?",
    options: [
      "They assumed gradual top-down warming rather than sudden ground collapse",
      "They ignored the existence of carbon dioxide in Arctic oceans",
      "They overestimated microbial activity in sub-zero ice",
      "They excluded coastal shipping routes from northern charts",
    ],
    answerIndex: 0,
    mcqs: [
      {
        id: "ielts-c3-arctic-permafrost-q1",
        question: "Why did early climate models underestimate emissions from thawing permafrost?",
        options: [
          "They assumed gradual top-down warming rather than sudden ground collapse",
          "They ignored the existence of carbon dioxide in Arctic oceans",
          "They overestimated microbial activity in sub-zero ice",
          "They excluded coastal shipping routes from northern charts",
        ],
        answerIndex: 0,
        explanationRomaji: "Paragraph B explains early models assumed gradual top-down thawing and missed 'abrupt thaw' collapses.",
      },
      {
        id: "ielts-c3-arctic-permafrost-q2",
        question: "What causes abrupt-thaw basins to release more methane than carbon dioxide?",
        options: [
          "Excess oxygen inside dry sandy ridges",
          "Waterlogged pits depriving microbes of oxygen",
          "Volcanic vents beneath Arctic tundra",
          "Higher forest canopy density",
        ],
        answerIndex: 1,
        explanationRomaji: "Waterlogged collapse basins deprive microbes of oxygen, favoring methane production.",
      },
      {
        id: "ielts-c3-arctic-permafrost-q3",
        question: "TRUE / FALSE / NOT GIVEN: Circumpolar permafrost stores roughly half as much carbon as the current atmosphere.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "FALSE — Paragraph A states it holds 'roughly twice as much organic carbon' as the atmosphere.",
      },
    ],
  }),

  ...RARE_C2_C3_PASSAGES,

  // ===================== IELTS READING WORKBOOK UNITS (sourceBook: "SKM_N4") =====================
  createStory({
    id: "ielts-wb-unit1-tfng",
    level: "B1",
    sourceBook: "SKM_N4",
    titleJp: "Workbook Unit 1 · Mastering True / False / Not Given",
    titleEn: "Strategy Unit 1 · Distinguishing Contradiction from Absence",
    description:
      "Learn the classic IELTS Reading distinction between FALSE (explicit contradiction) and NOT GIVEN (missing detail) with guided practice.",
    genres: ["Academic", "Education"],
    animeTheme: "schoolCourtyard",
    image: ANIME_SCENES.schoolCourtyard,
    pages: [
      {
        heading: "Strategy · FALSE vs. NOT GIVEN",
        sentences: [
          {
            jp: "Many IELTS candidates lose marks by confusing FALSE with NOT GIVEN when a statement introduces plausible extra details absent from the text.",
            romaji: "Core rule: FALSE contradicts the text; NOT GIVEN cannot be verified either way.",
            en: "Never mark FALSE unless the passage explicitly states the opposite.",
            ur: "متعدد آئی ایل ٹی ایس امیدوار اس وقت نمبر کھو دیتے ہیں جب وہ عبارت میں غیر موجود اضافی تفصیل کو دیکھ کر NOT GIVEN کے بجائے FALSE منتخب کر لیتے ہیں۔",
            sd: "گهڻا آءِ ايل ٽي ايس اميدوار تڏهن نمبر وڃائيندا آهن جڏهن عبارت ۾ غير موجود ڳالهه کي NOT GIVEN بدران FALSE سمجهي ويهندا آهن.",
          },
          {
            jp: "For instance, if an article states that 'solar panels were installed on campus in 2021', the claim 'solar panels cut electricity bills by half' is NOT GIVEN—even though it sounds likely.",
            romaji: "Test method: look for direct contradiction vs. unmentioned consequence.",
            en: "Logical guesses outside the text must be marked NOT GIVEN.",
            ur: "مثال کے طور پر اگر مضمون کہے کہ 'کیمپس میں 2021 میں سولر پینل لگائے گئے'، تو 'سولر پینلز نے بجلی کا بل آدھا کر دیا' کا دعویٰ NOT GIVEN ہوگا۔",
            sd: "مثال طور جيڪڏهن مضمون چوي ته '٢٠٢١ ۾ سولر پينل لڳايا ويا' ته 'بل اڌ ٿي ويو' واري دعويٰ NOT GIVEN هوندي.",
          },
        ],
        vocabNotes: [
          { word: "plausible", reading: "/ˈplɔːzəbəl/", meaning: "seeming reasonable or probable" },
          { word: "contradict", reading: "/ˌkɒntrəˈdɪkt/", meaning: "assert the opposite of a statement" },
        ],
      },
      {
        heading: "Guided Practice Passage · Campus Bike Share",
        sentences: [
          {
            jp: "Greenfield University launched a forty-bicycle sharing program in September to reduce short car journeys between lecture halls.",
            romaji: "Facts stated: 40 bikes, September launch, goal = cut short car trips.",
            en: "The bike program aims to replace short campus car trips.",
            ur: "گرین فیلڈ یونیورسٹی نے لیکچر ہالز کے درمیان مختصر کار سفر کم کرنے کے لیے ستمبر میں چالیس سائیکلوں کا شیئرنگ پروگرام شروع کیا۔",
            sd: "گرين فيلڊ يونيورسٽيءَ ليڪچر هالن وچ ۾ ننڍا ڪار سفر گهٽائڻ لاءِ سيپٽمبر ۾ چاليهه سائيڪلن جو پروگرام شروع ڪيو.",
          },
          {
            jp: "Students borrow bicycles free for thirty minutes using their campus ID cards, while longer rides incur a modest hourly fee.",
            romaji: "Fee rule: first 30 mins free; >30 mins = hourly charge.",
            en: "Short 30-minute trips are free, while longer rides cost extra.",
            ur: "طلبہ اپنے کیمپس آئی ڈی کارڈ کے ذریعے تیس منٹ تک سائیکل مفت لے سکتے ہیں جبکہ طویل سفر پر معمولی فی گھنٹہ فیس لاگو ہوتی ہے۔",
            sd: "شاگرد پنهنجي ڪيمپس ڪارڊ ذريعي ٽيهه منٽن لاءِ مفت سائيڪل وٺي سگهن ٿا جڏهن ته وڌيڪ وقت تي معمولي فيس لڳندي آهي.",
          },
        ],
        vocabNotes: [
          { word: "incur", reading: "/ɪnˈkɜːr/", meaning: "become subject to a cost or charge" },
          { word: "modest", reading: "/ˈmɒdɪst/", meaning: "relatively small or moderate in size" },
        ],
      },
    ],
    question: "TRUE / FALSE / NOT GIVEN: Students must pay a fee from the very first minute they ride a Greenfield bike.",
    options: ["TRUE", "FALSE", "NOT GIVEN"],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-wb-unit1-tfng-q1",
        question: "TRUE / FALSE / NOT GIVEN: Students must pay a fee from the very first minute they ride a Greenfield bike.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "FALSE — The text explicitly states students 'borrow bicycles free for thirty minutes'.",
      },
      {
        id: "ielts-wb-unit1-tfng-q2",
        question: "TRUE / FALSE / NOT GIVEN: More than half of Greenfield students live within walking distance of campus.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 2,
        explanationRomaji: "NOT GIVEN — Student housing distances are not mentioned anywhere in the passage.",
      },
      {
        id: "ielts-wb-unit1-tfng-q3",
        question: "Why did Greenfield University introduce the bike-sharing scheme?",
        options: [
          "To generate parking revenue",
          "To cut down short car journeys between lecture halls",
          "To replace all campus shuttle buses",
          "To train cycling athletes",
        ],
        answerIndex: 1,
        explanationRomaji: "It was launched 'to reduce short car journeys between lecture halls'.",
      },
    ],
  }),

  createStory({
    id: "ielts-wb-unit2-headings",
    level: "B2",
    sourceBook: "SKM_N4",
    titleJp: "Workbook Unit 2 · Matching Paragraph Headings",
    titleEn: "Strategy Unit 2 · Identifying Main Purpose Over Examples",
    description:
      "Avoid keyword traps in IELTS Matching Headings by summarizing each paragraph's topic sentence and overarching function.",
    genres: ["Academic", "Education"],
    animeTheme: "animeTrainCommute",
    image: ANIME_SCENES.animeTrainCommute,
    pages: [
      {
        heading: "Strategy · Topic Sentence Before Details",
        sentences: [
          {
            jp: "Heading traps occur when a distractor quotes a vivid example from the middle of a paragraph rather than its overarching thesis.",
            romaji: "Rule: headings match the main idea of the whole paragraph, not one word.",
            en: "Ignore isolated examples when choosing the best paragraph heading.",
            ur: "ہیڈنگ کے جال اس وقت بنتے ہیں جب کوئی غلط آپشن پیراگراف کے مرکزی خیال کے بجائے درمیان کی کسی مثال کا لفظ دہرا دے۔",
            sd: "هيڊنگ جو ڦندو تڏهن ٿيندو آهي جڏهن ڪو غلط آپشن پوري پيراگراف جي مرڪزي خيال بدران رڳو هڪ مثال جو لفظ ورجائي.",
          },
          {
            jp: "Reading the opening sentence alongside the concluding transition usually reveals whether the paragraph explains a cause, compares alternatives, or critiques a flaw.",
            romaji: "Technique: combine first + last sentence to classify paragraph function.",
            en: "First and final sentences reveal a paragraph's structural purpose.",
            ur: "ابتدائی جملے اور آخری جملے کو ساتھ پڑھنے سے عام طور پر معلوم ہو جاتا ہے کہ پیراگراف سبب بتا رہا ہے، موازنہ کر رہا ہے یا تنقید کر رہا ہے۔",
            sd: "پهريون ۽ آخري جملو گڏ پڙهڻ سان خبر پئجي ويندي آهي ته پيراگراف سبب ٻڌائي ٿو، ڀيٽ ڪري ٿو يا تنقيد ڪري ٿو.",
          },
        ],
        vocabNotes: [
          { word: "overarching", reading: "/ˌoʊvərˈɑːrtʃɪŋ/", meaning: "comprehensive and shaping everything within a text" },
          { word: "critique", reading: "/krɪˈtiːk/", meaning: "evaluate strengths and weaknesses analytically" },
        ],
      },
      {
        heading: "Guided Practice Paragraph · Vertical Farming Costs",
        sentences: [
          {
            jp: "Although indoor vertical farms slash water usage by ninety-five percent and eliminate seasonal frosts, their reliance on continuous LED illumination drives substantial electricity expenses.",
            romaji: "Main balance: high water efficiency vs. steep energy bills.",
            en: "Energy costs currently limit the crops vertical farms can profitably grow.",
            ur: "اگرچہ انڈور ورٹیکل فارمز پانی کے استعمال میں پچانوے فیصد کمی لاتے ہیں، مگر مسلسل ایل ای ڈی روشنی پر انحصار بجلی کے بھاری اخراجات پیدا کرتا ہے۔",
            sd: "جيتوڻيڪ انڊور ورٽيڪل فارم پاڻيءَ جو استعمال ٩٥ سيڪڙو گهٽائين ٿا، پر مسلسل ايل اي ڊي روشني بجليءَ جو وڏو خرچ پيدا ڪري ٿي.",
          },
          {
            jp: "As a result, commercial operators mostly cultivate fast-growing leafy greens and culinary herbs rather than calorie-dense staple grains like wheat or rice.",
            romaji: "Consequence: focus on high-margin herbs rather than staple grains.",
            en: "High power bills restrict commercial vertical farming to leafy crops.",
            ur: "نتیجتاً تجارتی فارمز گندم یا چاول جیسے اناج کے بجائے زیادہ تر تیزی سے اگنے والی پتوں والی سبزیاں اور جڑی بوٹیاں کاشت کرتے ہیں۔",
            sd: "نتيجي طور تجارتي فارم ڪڻڪ يا چانورن بدران گهڻو ڪري تيز وڌندڙ پنن واريون ڀاڄيون پوکيندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "cultivate", reading: "/ˈkʌltɪveɪt/", meaning: "prepare land or systems to grow crops" },
          { word: "staple", reading: "/ˈsteɪpəl/", meaning: "basic and essential dietary food" },
        ],
      },
    ],
    question: "Which heading best summarizes the Guided Practice Paragraph on vertical farming?",
    options: [
      "A global shortage of wheat seeds in winter",
      "How energy expenses shape commercial crop selection indoors",
      "The invention of LED street lighting in Europe",
      "Why traditional irrigation wastes zero water",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-wb-unit2-headings-q1",
        question: "Which heading best summarizes the Guided Practice Paragraph on vertical farming?",
        options: [
          "A global shortage of wheat seeds in winter",
          "How energy expenses shape commercial crop selection indoors",
          "The invention of LED street lighting in Europe",
          "Why traditional irrigation wastes zero water",
        ],
        answerIndex: 1,
        explanationRomaji: "The paragraph explains how high electricity expenses cause farms to choose leafy greens over staple grains.",
      },
      {
        id: "ielts-wb-unit2-headings-q2",
        question: "Why do indoor vertical farms rarely grow wheat or rice commercially?",
        options: [
          "Herbs require more water than rice",
          "Electricity costs for lighting make calorie-dense staple grains less profitable",
          "Wheat seeds cannot germinate under LED lamps",
          "Governments ban indoor grain farming",
        ],
        answerIndex: 1,
        explanationRomaji: "Continuous LED illumination creates high electricity expenses, favoring fast-growing leafy greens.",
      },
      {
        id: "ielts-wb-unit2-headings-q3",
        question: "In the strategy notes, what usually exposes a distractor heading?",
        options: [
          "It uses formal academic grammar",
          "It focuses on a narrow isolated detail instead of the paragraph's main thesis",
          "It matches the paragraph's topic sentence",
          "It appears shorter than four words",
        ],
        answerIndex: 1,
        explanationRomaji: "Distractors latch onto isolated examples rather than the overarching thesis.",
      },
    ],
  }),

  createStory({
    id: "ielts-wb-unit3-summary",
    level: "B2",
    sourceBook: "SKM_N4",
    titleJp: "Workbook Unit 3 · Summary Completion & Paraphrase",
    titleEn: "Strategy Unit 3 · Matching Grammar Slots to Synonyms",
    description:
      "Master IELTS summary completion by predicting parts of speech and spotting academic paraphrases in dense text.",
    genres: ["Academic", "History"],
    animeTheme: "kyotoMistyTorii",
    image: ANIME_SCENES.kyotoMistyTorii,
    pages: [
      {
        heading: "Strategy · Grammar Slot Prediction",
        sentences: [
          {
            jp: "Before scanning the passage, identify whether each blank requires a singular noun, plural noun, adjective, or past-participle verb.",
            romaji: "Step 1: diagnose word class and number agreement.",
            en: "Grammatical clues around the gap narrow down valid answers immediately.",
            ur: "عبارت کو اسکین کرنے سے پہلے پہچان لیں کہ خالی جگہ میں واحد اسم، جمع اسم، صفت یا فعل کی ضرورت ہے۔",
            sd: "عبارت ڳولڻ کان اڳ سڃاڻو ته خالي جاءِ ۾ واحد اسم، جمع اسم، صفت يا فعل گهربل آهي.",
          },
          {
            jp: "Next, translate keywords into expected synonyms—for example, 'rapid growth' in the summary often appears as 'exponential expansion' or 'accelerated rise' inside the reading.",
            romaji: "Step 2: anticipate synonym paraphrasing rather than exact word matches.",
            en: "IELTS summaries almost always rephrase the source wording.",
            ur: "اس کے بعد کلیدی الفاظ کے مترادفات ذہن میں رکھیں، کیونکہ خلاصے میں عموماً متن کے الفاظ کو مختلف انداز میں بیان کیا جاتا ہے۔",
            sd: "ان کان پوءِ مکيه لفظن جا هم معنيٰ لفظ ذهن ۾ رکو، ڇاڪاڻ ته خلاصي ۾ اڪثر عبارت جا لفظ تبديل ڪيا ويندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "paraphrase", reading: "/ˈpærəfreɪz/", meaning: "express the same meaning using different words" },
          { word: "exponential", reading: "/ˌɛkspəˈnɛnʃəl/", meaning: "increasing at a rapidly accelerating rate" },
        ],
      },
      {
        heading: "Guided Practice Passage · Medieval Paper Making",
        sentences: [
          {
            jp: "Before wood-pulp processing emerged in the nineteenth century, European workshops produced durable paper from discarded linen and cotton rags.",
            romaji: "Key fact: pre-19th-century paper used linen/cotton rags.",
            en: "Recycled cloth rags served as the primary raw material for early European paper.",
            ur: "انیسویں صدی میں لکڑی کے گودے کی تیاری سے پہلے یورپی کارخانے پرانے سوتی اور کتان کے چیتھڑوں سے مضبوط کاغذ بناتے تھے۔",
            sd: "اوڻهين صديءَ ۾ ڪاٺيءَ جي گودي کان اڳ يورپي ڪارخانا پراڻين سوٽي ۽ ڪتان جي چيٿڙن مان مضبوط ڪاغذ ٺاهيندا هئا.",
          },
          {
            jp: "Water-powered stampers pulverized soaked fabric into fine pulp, yielding archival sheets that survived centuries without yellowing.",
            romaji: "Mechanism: water-powered stampers crushed cloth -> archival sheets.",
            en: "Rag-based paper resisted yellowing far longer than acidic wood paper.",
            ur: "پانی سے چلنے والی مشینوں نے بھیگے ہوئے کپڑے کو باریک گودے میں بدلا جس سے ایسا کاغذ تیار ہوا جو صدیوں تک پیلا پڑے بغیر محفوظ رہا۔",
            sd: "پاڻيءَ تي هلندڙ مشينن آلي ڪپڙي کي نفيس گودي ۾ بدلايو جنهن مان اهڙو ڪاغذ ٺهيو جيڪو صدين تائين پيلو ٿيڻ کانسواءِ محفوظ رهيو.",
          },
        ],
        vocabNotes: [
          { word: "pulverize", reading: "/ˈpʌlvəraɪz/", meaning: "crush or grind into fine particles" },
          { word: "archival", reading: "/ɑːrˈkaɪvəl/", meaning: "designed to last long without decaying" },
        ],
      },
    ],
    question: "Complete the summary: 'Until the 1800s, European paper makers relied on recycled _____ rather than wood pulp.'",
    options: ["rags", "leaves", "clay", "metal"],
    answerIndex: 0,
    mcqs: [
      {
        id: "ielts-wb-unit3-summary-q1",
        question: "Complete the summary: 'Until the 1800s, European paper makers relied on recycled _____ rather than wood pulp.'",
        options: ["rags", "leaves", "clay", "metal"],
        answerIndex: 0,
        explanationRomaji: "'Discarded linen and cotton rags' paraphrases 'recycled rags'.",
      },
      {
        id: "ielts-wb-unit3-summary-q2",
        question: "What drove the stampers that turned soaked fabric into pulp?",
        options: ["Steam boilers", "Water power", "Wind turbines", "Hand cranks"],
        answerIndex: 1,
        explanationRomaji: "The passage mentions 'water-powered stampers'.",
      },
      {
        id: "ielts-wb-unit3-summary-q3",
        question: "What advantage did rag paper have over later wood-pulp paper?",
        options: [
          "It resisted yellowing for centuries",
          "It dissolved rapidly in rain",
          "It required zero water to make",
          "It was naturally waterproof",
        ],
        answerIndex: 0,
        explanationRomaji: "Rag-based sheets 'survived centuries without yellowing'.",
      },
    ],
  }),

  createStory({
    id: "ielts-wb-unit4-inference",
    level: "C1",
    sourceBook: "SKM_N4",
    titleJp: "Workbook Unit 4 · Writer's Tone & Attitude (Yes / No / Not Given)",
    titleEn: "Strategy Unit 4 · Detecting Hedging & Concessive Clauses",
    description:
      "Recognize modal verbs and concessive markers ('admittedly', 'while', 'yet') to answer Band 7.5–9.0 attitude questions.",
    genres: ["Academic", "Society"],
    animeTheme: "animeShrineFestival",
    image: ANIME_SCENES.animeShrineFestival,
    pages: [
      {
        heading: "Strategy · Hedging vs. Endorsement",
        sentences: [
          {
            jp: "Academic writers rarely express absolute agreement; instead, they concede a point with 'admittedly' or 'while' before introducing their core objection with 'nonetheless' or 'however'.",
            romaji: "Signal pattern: Concession ('while...') -> Real stance ('nonetheless...').",
            en: "The writer's true opinion usually follows the contrast pivot.",
            ur: "علمی مصنفین شاذ و نادر ہی مکمل اتفاق کرتے ہیں؛ وہ پہلے 'اگرچہ' یا 'مانا کہ' سے ایک نکتہ تسلیم کرتے ہیں اور پھر 'تاہم' کے بعد اپنا اصل مؤقف پیش کرتے ہیں۔",
            sd: "علمي ليکڪ تمام گهٽ مڪمل اتفاق ڪندا آهن؛ اهي پهرين هڪ ڳالهه مڃي پوءِ 'تاهم' کان پوءِ پنهنجو اصل موقف رکندا آهن.",
          },
          {
            jp: "Similarly, reporting another scholar's theory using 'proponents claim' or 'early theorists assumed' signals neutral distance rather than personal endorsement.",
            romaji: "Attribution clue: 'proponents claim' ≠ author's own belief.",
            en: "Check whether a claim belongs to the author or a cited third party.",
            ur: "اسی طرح 'حامیوں کا دعویٰ ہے' جیسے الفاظ مصنف کی ذاتی تائید کے بجائے محض دوسروں کا نقطہ نظر بیان کرنے کی علامت ہوتے ہیں۔",
            sd: "اهڙيءَ طرح 'حامين جي دعويٰ' جهڙا لفظ ليکڪ جي پنهنجي راءِ بدران ٻين جو خيال بيان ڪن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "concede", reading: "/kənˈsiːd/", meaning: "admit that something is true before contrasting it" },
          { word: "endorsement", reading: "/ɪnˈdɔːrsmənt/", meaning: "public approval or support of an idea" },
        ],
      },
      {
        heading: "Guided Practice Excerpt · Congestion Pricing",
        sentences: [
          {
            jp: "Proponents of congestion pricing argue that toll zones dramatically clear central boulevards, yet critics rightly warn that flat daily charges place a heavier burden on shift workers lacking rail access.",
            romaji: "Two sides presented; author validates the fairness concern ('rightly warn').",
            en: "The author agrees that flat tolls disproportionately affect transit-poor commuters.",
            ur: "کنجیشن پرائسنگ کے حامی کہتے ہیں کہ ٹول زون مرکزی سڑکوں پر رش کم کرتے ہیں، تاہم ناقدین بجا طور پر خبردار کرتے ہیں کہ یکساں روزانہ فیس ریل سہولت سے محروم شفٹ ورکرز پر زیادہ بوجھ ڈالتی ہے۔",
            sd: "حامين جو چوڻ آهي ته ٽول زون رش گهٽائن ٿا، پر نقاد صحيح خبردار ڪن ٿا ته هڪجهڙي روزاني فيس ريل سهولت کان محروم مزدورن تي وڌيڪ بار وجهي ٿي.",
          },
          {
            jp: "Consequently, equitable reform requires pairing road charges with discounted off-peak transit and targeted exemptions rather than abandoning pricing altogether.",
            romaji: "Author's synthesis: keep pricing, add targeted transit relief.",
            en: "The author favors modified congestion pricing over total cancellation.",
            ur: "چنانچہ منصفانہ اصلاح کے لیے سڑکوں کی فیس کو مکمل ختم کرنے کے بجائے رعایتی پبلک ٹرانسپورٹ اور مخصوص استثنیٰ کے ساتھ جوڑنا ضروری ہے۔",
            sd: "تنهنڪري منصفاڻي سڌاري لاءِ فيس مڪمل ختم ڪرڻ بدران رعايتي ٽرانسپورٽ ۽ خاص رعايتون گڏ هلائڻ ضروري آهن.",
          },
        ],
        vocabNotes: [
          { word: "equitable", reading: "/ˈɛkwɪtəbəl/", meaning: "fair and impartial across income groups" },
          { word: "exemption", reading: "/ɪɡˈzɛmpʃən/", meaning: "official freedom from an obligation or fee" },
        ],
      },
    ],
    question: "YES / NO / NOT GIVEN: The writer believes congestion pricing should be completely abolished.",
    options: ["YES", "NO", "NOT GIVEN"],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-wb-unit4-inference-q1",
        question: "YES / NO / NOT GIVEN: The writer believes congestion pricing should be completely abolished.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — The writer calls for pairing charges with relief 'rather than abandoning pricing altogether'.",
      },
      {
        id: "ielts-wb-unit4-inference-q2",
        question: "Which word in the excerpt reveals the author agrees with critics about shift workers?",
        options: ["Proponents", "Dramatically", "Rightly", "Daily"],
        answerIndex: 2,
        explanationRomaji: "The adverb 'rightly' signals authorial agreement with the critics' warning.",
      },
      {
        id: "ielts-wb-unit4-inference-q3",
        question: "What reform does the author advocate?",
        options: [
          "Doubling flat tolls during weekends",
          "Combining road charges with discounted off-peak transit and targeted exemptions",
          "Eliminating night-shift employment",
          "Building toll booths inside train stations",
        ],
        answerIndex: 1,
        explanationRomaji: "Stated explicitly in the final sentence of the excerpt.",
      },
    ],
  }),
];
