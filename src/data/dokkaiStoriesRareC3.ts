import type { DokkaiPassage } from "../types/studio";
import { createStory } from "./dokkaiStoryBuilder";
import { ANIME_SCENES } from "./scenes";

export const RARE_C2_C3_PASSAGES: DokkaiPassage[] = [
  createStory({
    id: "ielts-c2-palimpsest-archives",
    level: "C2",
    titleJp: "Resurrecting Erased Treatises Beneath Medieval Palimpsests",
    titleEn: "C2 · Paleography & Multispectral Imaging",
    description:
      "Uncover how ultraviolet spectroscopy recovers erased ancient mathematics hidden beneath recycled medieval parchment folios.",
    genres: ["History", "Academic", "Technology"],
    animeTheme: "japaneseCastleMist",
    image: ANIME_SCENES.japaneseCastleMist,
    pages: [
      {
        heading: "Paragraph A · Parchment Scarcity and Overwritten Folios",
        sentences: [
          {
            jp: "When tenth-century parchment grew prohibitively scarce, monastic scribes scraped away older Greek treatises to fashion a reusable palimpsest for liturgical hymns.",
            romaji: "Key contrast: scarcity of calfskin forced scribes to overwrite older texts.",
            en: "Medieval scribes recycled scarce vellum sheets, erasing ancient science under newer ink.",
            ur: "جب دسویں صدی میں چمڑے کا کاغذ نہایت نایاب ہو گیا تو خانقاہی کاتبوں نے پرانے یونانی علمی رسالوں کو کھرچ کر عبادتی ترانوں کے لیے قابلِ تجدید پالیمپسسٹ تیار کیا۔",
            sd: "جڏهن ڏهين صديءَ ۾ چمڙي جو ڪاغذ ناياب ٿي ويو، تڏهن لکارين پراڻا يوناني رسالا کرچي نوان مذهبي گيت لکڻ لاءِ پاليمپسسٽ ٺاهيا.",
          },
          {
            jp: "Rather than acting out of iconoclasm, every hurried amanuensis sought merely to bridge an exiguous scriptorium budget while copying revered incunabula precedents.",
            romaji: "Motive: economic pragmatism rather than ideological destruction.",
            en: "Economic shortage—not hostility toward science—drove manuscript reuse.",
            ur: "یہ عمل کسی روایت شکنی کے بجائے محض اس لیے تھا کہ ہر مصروف کاتب قلیل وسائل کے ساتھ قدیم کتابت کے تسلسل کو برقرار رکھ سکے۔",
            sd: "اهو عمل ڪنهن مخالفت بدران رڳو گهٽ وسيلن سبب هو ته جيئن لکاري پراڻي ڪتابت کي جاري رکي سگهن.",
          },
        ],
        vocabNotes: [
          { word: "palimpsest", reading: "/ˈpæl.ɪmp.sɛst/", meaning: "parchment scraped and overwritten so earlier text hides beneath" },
          { word: "amanuensis", reading: "/əˌmæn.juˈɛn.sɪs/", meaning: "scribe or literary assistant copying manuscripts by hand" },
          { word: "exiguous", reading: "/ɛɡˈzɪɡ.ju.əs/", meaning: "meager, scanty, and pathetically insufficient" },
          { word: "iconoclasm", reading: "/aɪˈkɒn.ə.klæz.əm/", meaning: "forceful rejection or destruction of cherished traditions" },
        ],
      },
      {
        heading: "Paragraph B · Multispectral Exegesis of Ghost Ink",
        sentences: [
          {
            jp: "Although chemical washing faded iron-gall strokes to near invisibility, minute metallic traces persisted inside interstitial collagen fibers, leaving a faint textual lacuna rather than total obliteration.",
            romaji: "Physical clue: trace iron persists inside parchment fibers.",
            en: "Microscopic iron residue survived inside parchment pores despite surface scraping.",
            ur: "اگرچہ کیمیائی دھلائی سے سیاہی تقریباً اوجھل ہو گئی، تاہم باریک دھاتی ذرات درمیانی ریشوں میں باقی رہے جس سے مکمل مٹنے کے بجائے محض ایک خلا رہ گیا۔",
            sd: "جيتوڻيڪ ڌوئڻ سان مس اوجھل ٿي وئي، پر ڌاتوءَ جا ذرا چمڙي جي وچين تهه ۾ باقي رهيا.",
          },
          {
            jp: "Today, multispectral illumination and philological exegesis render these antediluvian proofs legible once more, satisfying a century-old historical desideratum.",
            romaji: "Modern breakthrough: multi-wavelength light + textual scholarship.",
            en: "Specialized optical wavelengths restore lost mathematical works without touching fragile pages.",
            ur: "آج ملٹی اسپیکٹرل روشنی اور دقیق متن شناسی ان قدیم ترین ثبوتوں کو دوبارہ پڑھنے کے قابل بنا کر ایک صدی پرانی علمی آرزو پوری کر رہی ہے۔",
            sd: "اڄ جديد روشني ۽ علمي تشريح انهن قديم ثبوتن کي ٻيهر پڙهڻ لائق بڻائي هڪ پراڻي علمي خواهش پوري ڪري رهي آهي.",
          },
        ],
        vocabNotes: [
          { word: "interstitial", reading: "/ˌɪn.tərˈstɪʃ.əl/", meaning: "occupying tiny intervening spaces, pores, or crevices" },
          { word: "lacuna", reading: "/ləˈkjuː.nə/", meaning: "unfilled gap or missing passage in a manuscript" },
          { word: "exegesis", reading: "/ˌɛk.sɪˈdʒiː.sɪs/", meaning: "rigorous critical explanation and textual interpretation" },
          { word: "antediluvian", reading: "/ˌæn.ti.dɪˈluː.vi.ən/", meaning: "extremely ancient; belonging to remote antiquity" },
          { word: "desideratum", reading: "/dɪˌzɪd.əˈreɪ.təm/", meaning: "essential thing urgently desired by scholars" },
        ],
      },
    ],
    question: "Why can multispectral cameras still recover erased medieval text on palimpsests?",
    options: [
      "Monastic scribes secretly copied duplicates inside leather bindings",
      "Trace iron-gall particles remained embedded inside microscopic parchment fibers",
      "Ancient Greek ink glows naturally under moonlight",
      "Liturgical hymns dissolved only the top vowel markings",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c2-palimpsest-archives-q1",
        question: "Why can multispectral cameras still recover erased medieval text on palimpsests?",
        options: [
          "Monastic scribes secretly copied duplicates inside leather bindings",
          "Trace iron-gall particles remained embedded inside microscopic parchment fibers",
          "Ancient Greek ink glows naturally under moonlight",
          "Liturgical hymns dissolved only the top vowel markings",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B explains that minute metallic traces persisted inside interstitial collagen fibers.",
      },
      {
        id: "ielts-c2-palimpsest-archives-q2",
        question: "YES / NO / NOT GIVEN: The author claims tenth-century monks erased Greek treatises out of ideological hatred for science.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — Paragraph A explicitly rejects iconoclasm and attributes reuse to an exiguous budget and parchment scarcity.",
      },
      {
        id: "ielts-c2-palimpsest-archives-q3",
        question: "In Paragraph A, what does 'exiguous' most nearly mean?",
        options: [
          "Abundant and inexhaustible",
          "Scanty and meager",
          "Heavily fortified",
          "Ornately decorated",
        ],
        answerIndex: 1,
        explanationRomaji: "Exiguous means meager, scanty, or insufficient.",
      },
    ],
  }),

  createStory({
    id: "ielts-c2-circadian-zeitgebers",
    level: "C2",
    titleJp: "Liminal Circadian Rhythms and Nocturnal Light Drift",
    titleEn: "C2 · Chronobiology & Neurophysiology",
    description:
      "Investigate how artificial blue-spectrum lighting scrambles biological zeitgebers, hypnagogic transitions, and seasonal resilience.",
    genres: ["Health", "Academic", "Technology"],
    animeTheme: "starryObservatory",
    image: ANIME_SCENES.starryObservatory,
    pages: [
      {
        heading: "Paragraph A · Synchronization via Solar Zeitgebers",
        sentences: [
          {
            jp: "Before urban electrification, human sleep calibrated effortlessly to dawn alpenglow and crepuscular dusk—an external circadian zeitgeber anchoring hormone synthesis.",
            romaji: "Baseline biology: natural twilight cues align internal clocks.",
            en: "Natural dawn and dusk once anchored human biological clocks reliably.",
            ur: "شہری بجلی کی آمد سے پہلے انسانی نیند طلوعِ سحر اور شفق کی نیم تاریکی کے مطابق فطری طور پر منظم رہتی تھی جو حیاتیاتی گھڑی کے لیے بیرونی اشارے کا کام دیتی تھی۔",
            sd: "بجليءَ کان اڳ انساني ننڊ فجر جي روشني ۽ شفق جي اونداهيءَ سان پاڻمرادو ڳنڍيل هوندي هئي، جيڪا جسماني گھڙيءَ جو قدرتي اشارو هئي.",
          },
          {
            jp: "Even brief nocturnal exposure to blue-rich screens can attenuate melatonin secretion, stranding tired commuters inside a restless hypnagogic limbo long past midnight.",
            romaji: "Disruption: late LED blue light blunts melatonin onset.",
            en: "Evening screen glare weakens sleep hormones and traps users in light drowsy wakefulness.",
            ur: "رات گئے نیلی روشنی والی اسکرینوں کا مختصر سامنا بھی میلاٹونن کے اخراج کو مدھم کر سکتا ہے، جس سے تھکے مسافر آدھی رات کے بعد بھی نیم بیداری میں الجھے رہتے ہیں۔",
            sd: "رات جو اسڪرين جي نيري روشني ميلاٽونن کي گهٽائي ٿي، جنهن سبب ٿڪل ماڻهو اڌ رات تائين اڌ جاڳندڙ حالت ۾ ڦاٿل رهن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "zeitgeber", reading: "/ˈtsaɪt.ɡeɪ.bər/", meaning: "external environmental cue synchronizing biological rhythms" },
          { word: "crepuscular", reading: "/krɪˈpʌs.kjʊ.lər/", meaning: "resembling twilight; dim or active at dawn and dusk" },
          { word: "hypnagogic", reading: "/ˌhɪp.nəˈɡɒdʒ.ɪk/", meaning: "relating to the drowsy liminal state just before falling asleep" },
          { word: "alpenglow", reading: "/ˈæl.pən.ɡloʊ/", meaning: "rosy luminescence illuminating high horizons at dawn or dusk" },
        ],
      },
      {
        heading: "Paragraph B · Escaping Chronic Lassitude",
        sentences: [
          {
            jp: "Unlike fugacious daytime naps, consolidated slow-wave rest shields neural synapses from morning hebetude and lingering afternoon lassitude.",
            romaji: "Clinical finding: deep continuous sleep prevents cognitive dullness.",
            en: "Brief naps cannot substitute for deep unbroken nocturnal sleep.",
            ur: "دن کے عارضی قیلولوں کے برعکس رات کی گہری اور مسلسل نیند اعصابی خلیوں کو صبح کی ذہنی کندی اور سہ پہر کی مستقل تھکان سے بچاتی ہے۔",
            sd: "ڏينهن جي عارضي ننڊ جي ابتڙ رات جي گهري ننڊ دماغي سستي ۽ ٿڪاوٽ کان بچائي ٿي.",
          },
          {
            jp: "Lighting architects now advocate amber streetlamps and liminal twilight dimming in hospitals so convalescent wards maintain an equable metabolic rhythm.",
            romaji: "Design shift: warm amber evening lighting restores recovery cycles.",
            en: "Warm spectrum hospital lighting preserves steady biological recovery.",
            ur: "روشنیاں ڈیزائن کرنے والے ماہرین اب اسپتالوں میں امبر رنگ کی بتیاں اور عبوری مدھم روشنی کی سفارش کرتے ہیں تاکہ مریضوں کا جسمانی توازن معتدل رہے۔",
            sd: "هاڻي ماهر اسپتالن ۾ رات جو هلڪي گرم روشني رکڻ جي صلاح ڏين ٿا ته جيئن مريضن جو جسماني توازن سٺو رهي.",
          },
        ],
        vocabNotes: [
          { word: "fugacious", reading: "/fjuːˈɡeɪ.ʃəs/", meaning: "fleeting, short-lived, and vanishing rapidly" },
          { word: "hebetude", reading: "/ˈhɛb.ɪ.tjuːd/", meaning: "mental dullness, sluggish torpor, and lethargy" },
          { word: "liminal", reading: "/ˈlɪm.ɪ.nəl/", meaning: "occupying a transitional threshold between two states" },
          { word: "equable", reading: "/ˈɛk.wə.bəl/", meaning: "calmly even, balanced, and free from sharp extremes" },
        ],
      },
    ],
    question: "How does late-night blue screen illumination disrupt sleep architecture?",
    options: [
      "It permanently eliminates rapid-eye-movement dreaming",
      "It attenuates melatonin secretion and prolongs a restless hypnagogic threshold",
      "It transforms morning alpenglow into infrared waves",
      "It triggers immediate slow-wave recovery inside hospitals",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c2-circadian-zeitgebers-q1",
        question: "How does late-night blue screen illumination disrupt sleep architecture?",
        options: [
          "It permanently eliminates rapid-eye-movement dreaming",
          "It attenuates melatonin secretion and prolongs a restless hypnagogic threshold",
          "It transforms morning alpenglow into infrared waves",
          "It triggers immediate slow-wave recovery inside hospitals",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph A states nocturnal blue exposure attenuates melatonin secretion, leaving users in a hypnagogic limbo.",
      },
      {
        id: "ielts-c2-circadian-zeitgebers-q2",
        question: "In Paragraph B, what does 'hebetude' refer to?",
        options: [
          "Sharp artistic inspiration",
          "Mental dullness and sluggish cognitive torpor",
          "High atmospheric barometric pressure",
          "Rapid heart palpitations after exercise",
        ],
        answerIndex: 1,
        explanationRomaji: "Hebetude denotes mental dullness or sluggish lethargy.",
      },
      {
        id: "ielts-c2-circadian-zeitgebers-q3",
        question: "TRUE / FALSE / NOT GIVEN: Lighting designers propose amber hospital lighting to support steady patient rhythms.",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answerIndex: 0,
        explanationRomaji: "TRUE — Paragraph B recommends amber lamps and liminal dimming for an equable rhythm.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-casuistry-rhetoric",
    level: "C3",
    titleJp: "Sesquipedalian Obfuscation, Casuistry, and Legal Pellucidity",
    titleEn: "C3 · Jurisprudence & Civic Rhetoric",
    description:
      "Critique how legalistic jargon and evasive tergiversation erode democratic accountability, and why plain prose upholds civic probity.",
    genres: ["Society", "Academic", "Work"],
    animeTheme: "kyotoLanternAlley",
    image: ANIME_SCENES.kyotoLanternAlley,
    pages: [
      {
        heading: "Paragraph A · Bafflegab as Institutional Shield",
        sentences: [
          {
            jp: "For centuries, insular guilds preserved monopoly power through sesquipedalian bafflegab—embedding simple obligations beneath tenebrous clauses meant to obfuscate ordinary scrutiny.",
            romaji: "Thesis: ornate jargon historically concealed power rather than ensuring accuracy.",
            en: "Dense technical legalese has long shielded monopolies from public inspection.",
            ur: "صدیوں تک بند پیشہ ورانہ حلقوں نے طویل اور مشکل اصطلاحات کی بھول بھلیوں سے اپنی اجارہ داری بچائی اور سادہ ذمہ داریوں کو گنجلک دفعات میں الجھا کر عوامی جانچ سے اوجھل رکھا۔",
            sd: "صدين تائين خاص حلقن ڏکين ۽ ڊگهن لفظن ذريعي سادن قانونن کي ڳجهو رکي عوامي جاچ کان پنهنجا مفاد بچايا.",
          },
          {
            jp: "When consumer tribunals confront hidden penalty riders, corporate counsel routinely deploys polished casuistry and blandiloquence to mask the true gravamen of investor losses.",
            romaji: "Tactic: honeyed rhetoric + hair-splitting logic dodge core liability.",
            en: "Sophisticated wordplay often obscures the central substance of financial harm.",
            ur: "جب صارفین کی عدالتیں خفیہ جرمانوں کی شقوں پر سوال اٹھاتی ہیں تو وکلاء عموماً چکنی چپڑی لفاظی اور حیلہ سازی سے نقصان کے اصل بنیادی نکتے کو چھپانے کی کوشش کرتے ہیں۔",
            sd: "جڏهن عدالتون لڪيل ڏنڊن بابت پڇن ٿيون ته وڪيل مٺي لفاظي ۽ دليلن جي هيرڦير ذريعي نقصان جو اصل نڪتو لڪائڻ جي ڪوشش ڪن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "sesquipedalian", reading: "/ˌsɛs.kwɪ.pɪˈdeɪ.li.ən/", meaning: "characterized by long, ponderous, polysyllabic words" },
          { word: "bafflegab", reading: "/ˈbæf.əl.ɡæb/", meaning: "incomprehensible bureaucratic jargon meant to obscure meaning" },
          { word: "casuistry", reading: "/ˈkæʒ.u.ɪ.stri/", meaning: "overly subtle, specious reasoning defending dubious acts" },
          { word: "gravamen", reading: "/ɡrəˈveɪ.mən/", meaning: "central core or heaviest essence of a legal complaint" },
        ],
      },
      {
        heading: "Paragraph B · Perspicacity Over Tergiversation",
        sentences: [
          {
            jp: "Happily, appellate judges armed with sharp perspicacity look askance at textual tergiversation, demanding irrefragable clarity in public statutory drafting.",
            romaji: "Counter-trend: courts reject evasive drafting and enforce plain precision.",
            en: "Discerning judges increasingly reject linguistic evasion in public contracts.",
            ur: "خوش آئند بات یہ ہے کہ تیز فہم اور بصیرت رکھنے والے جج تحریری ٹال مٹول کو شک کی نظر سے دیکھتے ہیں اور سرکاری قوانین میں ناقابلِ تردید وضاحت کا مطالبہ کرتے ہیں۔",
            sd: "خوشيءَ جي ڳالهه آهي ته بصيرت وارا جج لفاظيءَ واري ٽال مٽول کي شڪ جي نظر سان ڏسن ٿا ۽ واضح قانون سازيءَ جو مطالبو ڪن ٿا.",
          },
          {
            jp: "True legal pellucidity requires neither puerile simplification nor hollow fustian; rather, disciplined syntax mirrors institutional probity.",
            romaji: "Principle: lucid prose signals honest, accountable governance.",
            en: "Clear legal language reflects ethical integrity rather than dumbed-down law.",
            ur: "حقیقی قانونی شفافیت کا مطلب بچگانہ سادگی یا کھوکھلی خطابت نہیں، بلکہ منظم اسلوبِ بیان ادارہ جاتی دیانت کا آئینہ دار ہوتا ہے۔",
            sd: "حقيقي قانوني صفائي جو مطلب سادگي بدران خالي ڏيکاءُ نه پر منظم ۽ ايماندارانه بيان آهي.",
          },
        ],
        vocabNotes: [
          { word: "perspicacity", reading: "/ˌpɜːr.spɪˈkæs.ɪ.ti/", meaning: "acute mental discernment and penetrating insight" },
          { word: "tergiversation", reading: "/ˌtɜːr.dʒɪ.vərˈseɪ.ʃən/", meaning: "evasive equivocation or fickle abandonment of a stance" },
          { word: "irrefragable", reading: "/ɪˈrɛf.rə.ɡə.bəl/", meaning: "impossible to refute, disprove, or contest" },
          { word: "pellucidity", reading: "/ˌpɛl.juːˈsɪd.ɪ.ti/", meaning: "crystal-clear transparency of expression and thought" },
          { word: "fustian", reading: "/ˈfʌs.tʃən/", meaning: "pompous, inflated rhetorical speech lacking substance" },
        ],
      },
    ],
    question: "According to Paragraph B, why do appellate judges demand 'pellucidity' in public statutes?",
    options: [
      "To increase contract page counts for commercial printers",
      "Because clear, disciplined drafting reflects institutional probity and prevents evasion",
      "So lawyers can preserve traditional medieval Latin rhymes",
      "To replace statutory courts with informal neighborhood juries",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c3-casuistry-rhetoric-q1",
        question: "According to Paragraph B, why do appellate judges demand 'pellucidity' in public statutes?",
        options: [
          "To increase contract page counts for commercial printers",
          "Because clear, disciplined drafting reflects institutional probity and prevents evasion",
          "So lawyers can preserve traditional medieval Latin rhymes",
          "To replace statutory courts with informal neighborhood juries",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B states that judges reject tergiversation and link disciplined syntax directly to institutional probity.",
      },
      {
        id: "ielts-c3-casuistry-rhetoric-q2",
        question: "In Paragraph A, how does 'bafflegab' serve entrenched monopolies?",
        options: [
          "It clarifies penalty fees in large print",
          "It buries plain obligations inside opaque technical language",
          "It lowers legal costs for consumer tribunals",
          "It translates foreign treaties automatically",
        ],
        answerIndex: 1,
        explanationRomaji: "Bafflegab embeds simple obligations beneath tenebrous clauses to obfuscate scrutiny.",
      },
      {
        id: "ielts-c3-casuistry-rhetoric-q3",
        question: "Which phrase in Paragraph B expresses disapproval or skepticism?",
        options: [
          "look askance at",
          "armed with",
          "mirrored probity",
          "statutory drafting",
        ],
        answerIndex: 0,
        explanationRomaji: "'Look askance at' means to view with suspicion, distrust, or disapproval.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-antediluvian-hydrology",
    level: "C3",
    titleJp: "Alluvial Silt Cores and the Concatenation of Monsoon Cycles",
    titleEn: "C3 · Paleoclimatology & Geomorphology",
    description:
      "Decode how aeolian dust veins and alluvial floodplains reveal ancient climatic vicissitudes shaping delta civilizations.",
    genres: ["Environment", "Academic", "History"],
    animeTheme: "kyotoAutumnBridge",
    image: ANIME_SCENES.kyotoAutumnBridge,
    pages: [
      {
        heading: "Paragraph A · Stratigraphic Archives of River Deltas",
        sentences: [
          {
            jp: "Drilling thirty meters beneath fertile alluvial deltas recovers a silent concatenation of river floods and wind-blown aeolian quartz veins spanning five millennia.",
            romaji: "Method: deep sediment cores interleave river mud and desert dust.",
            en: "Deep delta sediment layers alternate between wet flood silt and windblown drought dust.",
            ur: "زرخیز دریائی ڈیلٹا سے تیس میٹر نیچے کھدائی کرنے پر پانچ ہزار برسوں پر محیط سیلابی گاد اور ہوا سے اڑ کر آئی ہوئی ریت کی تہوں کا ایک خاموش سلسلہ برآمد ہوتا ہے۔",
            sd: "زرخيز دريائي ڊيلٽا کان ٽيهه ميٽر هيٺ کوٽائي مان پنج هزار سالن جي سيلابي لٽ ۽ هوا ذريعي آيل واريءَ جي تهن جو سلسلو ملي ٿو.",
          },
          {
            jp: "Close mineralogical inspection distinguishes autochthonous basin clays from distant desert dust, revealing how sudden atmospheric vicissitudes repeatedly disrupted agrarian calendars.",
            romaji: "Diagnostic clue: local mud vs. windborne desert dust tracks drought severity.",
            en: "Comparing local clay with windblown dust exposes ancient monsoon failures.",
            ur: "معدنیات کے باریک بینی سے تجزیے میں مقامی مٹی کو دور دراز صحرائی دھول سے الگ پہچانا جاتا ہے، جس سے معلوم ہوتا ہے کہ موسمی اتار چڑھاؤ نے بار بار زراعت کو متاثر کیا۔",
            sd: "معدنيات جي باريك جاچ مقامي مٽيءَ کي ڏورانهين ريگستاني مٽيءَ کان الڳ سڃاڻي ٿي، جنهن مان قديم موسمي تبديلين جو پتو پوي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "alluvial", reading: "/əˈluː.vi.əl/", meaning: "deposited by flowing rivers, streams, or floodplain currents" },
          { word: "concatenation", reading: "/kɒnˌkæt.əˈneɪ.ʃən/", meaning: "linked chain or sequence of interconnected events and layers" },
          { word: "aeolian", reading: "/iːˈoʊ.li.ən/", meaning: "borne, eroded, or deposited by the action of wind" },
          { word: "autochthonous", reading: "/ɔːˈtɒk.θə.nəs/", meaning: "originating natively in the exact locality where found" },
        ],
      },
      {
        heading: "Paragraph B · Propinquity and Coastal Subsidence",
        sentences: [
          {
            jp: "Because ancient granary towns clustered in dense propinquity along tidal channels, even minor coastal subsidence ineluctably pushed brackish tides inland across shallow wells.",
            romaji: "Vulnerability: dense settlement near tidal waterways amplifies salt intrusion.",
            en: "Close proximity to river mouths left dense towns exposed when land sank.",
            ur: "چونکہ قدیم غلہ منڈیاں دریائی راستوں کے انتہائی قرب میں آباد تھیں، اس لیے زمین کے معمولی دھنساؤ نے بھی ناگزیر طور پر کھارے پانی کو میٹھے کنوؤں تک دھکیل دیا۔",
            sd: "ڇاڪاڻ ته قديم اناج وارا شهر درياءَ جي بلڪل ويجهو آباد هئا، تنهنڪري زمين جي هلڪي ويهجڻ سان کارو پاڻي کوهن تائين پهچي ويو.",
          },
          {
            jp: "Ignoring such coeval geomorphological precedents leaves modern megacities relying on chimerical seawalls rather than restoring sacrificial flood meadows.",
            romaji: "Lesson: work with river dynamics rather than trusting illusory barriers.",
            en: "Modern coastal engineering must heed geological records instead of relying solely on rigid walls.",
            ur: "ایسے ہم عصر ارضیاتی شواہد کو نظرانداز کرنے سے جدید بڑے شہر سیلابی چراگاہیں بحال کرنے کے بجائے محض خیالی حفاظتی دیواروں پر بھروسہ کرتے رہ جاتے ہیں۔",
            sd: "اهڙن تاريخي ارضياتي ثبوتن کي نظرانداز ڪرڻ سان جديد وڏا شهر رڳو خيالي حفاظتي ديوارن تي ڀروسو ڪندا رهن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "propinquity", reading: "/prəˈpɪŋ.kwɪ.ti/", meaning: "close physical nearness or immediate spatial proximity" },
          { word: "ineluctably", reading: "/ˌɪn.ɪˈlʌk.tə.bli/", meaning: "unavoidably and irresistibly as by natural law" },
          { word: "coeval", reading: "/koʊˈiː.vəl/", meaning: "belonging to the same historical period or epoch" },
          { word: "chimerical", reading: "/kaɪˈmɛr.ɪ.kəl/", meaning: "wildly fanciful, illusory, and practically unrealizable" },
        ],
      },
    ],
    question: "How do geologists distinguish local river floods from severe droughts inside delta cores?",
    options: [
      "By comparing local alluvial clays against distant windblown aeolian quartz dust",
      "By counting fossilized harbor boat hulls near mountain glaciers",
      "By measuring rainwater acidity inside bronze coins",
      "By checking written royal decrees inscribed on river dykes",
    ],
    answerIndex: 0,
    mcqs: [
      {
        id: "ielts-c3-antediluvian-hydrology-q1",
        question: "How do geologists distinguish local river floods from severe droughts inside delta cores?",
        options: [
          "By comparing local alluvial clays against distant windblown aeolian quartz dust",
          "By counting fossilized harbor boat hulls near mountain glaciers",
          "By measuring rainwater acidity inside bronze coins",
          "By checking written royal decrees inscribed on river dykes",
        ],
        answerIndex: 0,
        explanationRomaji: "Paragraph A explains mineralogical inspection separates autochthonous clays from distant aeolian desert dust.",
      },
      {
        id: "ielts-c3-antediluvian-hydrology-q2",
        question: "What risk did 'propinquity' along tidal channels create for ancient towns?",
        options: [
          "Excessive altitude sickness",
          "Brackish saltwater intrusion whenever land subsided slightly",
          "Total isolation from river trade",
          "Scarcity of alluvial soil",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B states that clustering along tidal channels meant slight subsidence pushed brackish tides into shallow wells.",
      },
      {
        id: "ielts-c3-antediluvian-hydrology-q3",
        question: "YES / NO / NOT GIVEN: The writer trusts rigid concrete seawalls alone to solve future delta flooding.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — Paragraph B dismisses relying solely on them as 'chimerical seawalls' and favors restoring flood meadows.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-aporia-epistemology",
    level: "C3",
    titleJp: "Hermeneutic Aporia and Heterodox Revolutions in Science",
    titleEn: "C3 · Philosophy of Science & Epistemology",
    description:
      "Examine why constructive intellectual perplexity sparks paradigm shifts while hollow eristic debate stalls inquiry.",
    genres: ["Academic", "Education", "History"],
    animeTheme: "arashiyamaDawn",
    image: ANIME_SCENES.arashiyamaDawn,
    pages: [
      {
        heading: "Paragraph A · Aporia Over Eristic Dogmatism",
        sentences: [
          {
            jp: "When experimental anomalies shatter an orthodox model, scientists briefly inhabit epistemic aporia—a fertile state of honest perplexity forcing investigators to cogitate anew.",
            romaji: "Key idea: confronting genuine uncertainty drives foundational breakthroughs.",
            en: "Admitting perplexity in the face of anomalies ignites genuine scientific revision.",
            ur: "جب تجرباتی بے قاعدگیاں کسی مروجہ نظریے کو توڑ دیتی ہیں تو سائنس دان عارضی طور پر علمی تذبذب (اپوریا) میں داخل ہوتے ہیں جو انہیں نئے سرے سے غور و فکر پر مجبور کرتا ہے۔",
            sd: "جڏهن تجرباتي نتيجا پراڻي نظريي کي ٽوڙيندا آهن، تڏهن سائنسدان علمي الجھن ۾ داخل ٿين ٿا جيڪا کين نئين سر سوچڻ تي مجبور ڪري ٿي.",
          },
          {
            jp: "This disciplined hermeneutic humility contrasts starkly with eristic polemics, where rival coteries chase rhetorical applause rather than empirical truth.",
            romaji: "Contrast: truth-seeking reflection vs. competitive point-scoring.",
            en: "Careful interpretation differs sharply from combative rhetoric aimed merely at winning debates.",
            ur: "یہ منظم تاویلی عاجزی اس مناظرانہ بحث سے بالکل مختلف ہے جہاں حریف ٹولے سچ کی تلاش کے بجائے محض تقریری جیت کے پیچھے بھاگتے ہیں۔",
            sd: "هي منظم علمي عاجزي ان تڪراري بحث کان بلڪل الڳ آهي جتي مخالف گروهه سچ بدران رڳو لفظي کٽڻ چاهيندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "aporia", reading: "/əˈpɔːr.i.ə/", meaning: "irresolvable contradiction or productive philosophical perplexity" },
          { word: "cogitate", reading: "/ˈkɒdʒ.ɪ.teɪt/", meaning: "ponder deeply and reflect analytically over complex ideas" },
          { word: "hermeneutic", reading: "/ˌhɜːr.məˈnjuː.tɪk/", meaning: "pertaining to rigorous interpretation and methodology of meaning" },
          { word: "eristic", reading: "/ɪˈrɪs.tɪk/", meaning: "disputatious and aimed at rhetorical victory over truth" },
          { word: "coterie", reading: "/ˈkoʊ.tə.ri/", meaning: "exclusive inner circle sharing specialized tastes or doctrines" },
        ],
      },
      {
        heading: "Paragraph B · Vindicating Heterodox Observations",
        sentences: [
          {
            jp: "Repeatedly in scientific history, heterodox observations dismissed as arrant heresy eventually overturned ossified consensus once better instruments arrived.",
            romaji: "Historical pattern: radical outliers become tomorrow's standard models.",
            en: "Upgraded measurement tools often vindicate once-heretical hypotheses.",
            ur: "سائنسی تاریخ میں بارہا ایسا ہوا کہ جن غیر روایتی مشاہدات کو سراسر بدعت کہہ کر رد کیا گیا، بہتر آلات کی آمد پر انہوں نے جامد نظریات کو بدل ڈالا۔",
            sd: "سائنس جي تاريخ ۾ بار بار غير روايتي مشاهدن، جن کي اڳ رد ڪيو ويو، بهتر اوزارن اچڻ تي پراڻا نظريا بدلائي ڇڏيا.",
          },
          {
            jp: "Even when established journals cast aspersions on unfamiliar datasets, persistent researchers refuse to gainsay anomalous numbers until independent replication resolves the clinamen.",
            romaji: "Ethos: preserve anomalous data rather than hiding inconvenient deviations.",
            en: "Conscientious scientists defend puzzling measurements until independent tests explain them.",
            ur: "جب مستند رسالے بھی اجنبی اعداد و شمار پر طعنہ زنی کریں تب بھی مستقل مزاج محققین آزادانہ تصدیق تک غیر معمولی نتائج کی تردید کرنے سے انکار کرتے ہیں۔",
            sd: "جڏهن وڏا رسالا نون انگن اکرن تي شڪ ڪن، تڏهن به سچا محقق آزاد تصديق تائين انهن جو انڪار نٿا ڪن.",
          },
        ],
        vocabNotes: [
          { word: "heterodox", reading: "/ˈhɛt.ər.ə.dɒks/", meaning: "departing sharply from established consensus or orthodoxy" },
          { word: "arrant", reading: "/ˈær.ənt/", meaning: "utter, complete, and shamelessly blatant" },
          { word: "ossify", reading: "/ˈɒs.ɪ.faɪ/", meaning: "harden into rigid, unyielding institutional dogma" },
          { word: "gainsay", reading: "/ˌɡeɪnˈseɪ/", meaning: "deny, contradict, or dispute an observed fact" },
          { word: "clinamen", reading: "/klaɪˈneɪ.mən/", meaning: "subtle unexpected swerve or creative deviation from a norm" },
        ],
      },
    ],
    question: "How does the passage distinguish 'aporia' from 'eristic' debate?",
    options: [
      "Aporia sparks honest rethinking after anomalies, whereas eristic debate chases hollow rhetorical wins",
      "Aporia bans laboratory instruments, whereas eristic debate promotes fieldwork",
      "Both terms refer to deliberate falsification of archival numbers",
      "Eristic arguments belong strictly to medieval poetry",
    ],
    answerIndex: 0,
    mcqs: [
      {
        id: "ielts-c3-aporia-epistemology-q1",
        question: "How does the passage distinguish 'aporia' from 'eristic' debate?",
        options: [
          "Aporia sparks honest rethinking after anomalies, whereas eristic debate chases hollow rhetorical wins",
          "Aporia bans laboratory instruments, whereas eristic debate promotes fieldwork",
          "Both terms refer to deliberate falsification of archival numbers",
          "Eristic arguments belong strictly to medieval poetry",
        ],
        answerIndex: 0,
        explanationRomaji: "Paragraph A pairs aporia with hermeneutic reflection and contrasts it against eristic polemics chasing applause.",
      },
      {
        id: "ielts-c3-aporia-epistemology-q2",
        question: "What typically enables heterodox findings to overturn 'ossified consensus'?",
        options: [
          "Louder applause from exclusive coteries",
          "Improved measuring instruments and independent replication",
          "Suppressing anomalous records",
          "Shortening academic peer review",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B cites 'better instruments' and 'independent replication'.",
      },
      {
        id: "ielts-c3-aporia-epistemology-q3",
        question: "In Paragraph B, 'gainsay' means:",
        options: [
          "Celebrate triumphantly",
          "Deny or contradict",
          "Translate into Latin",
          "Measure thermally",
        ],
        answerIndex: 1,
        explanationRomaji: "Gainsay means to deny, contradict, or dispute.",
      },
    ],
  }),

  createStory({
    id: "ielts-c3-urban-anomie",
    level: "C3",
    titleJp: "Civic Anomie, Diaphanous Pavilions, and Urban Bricolage",
    titleEn: "C3 · Urban Sociology & Architecture",
    description:
      "Contrast sterile promotional panegyrics for glass towers with human-scale architectural bricolage that heals neighborhood anomie.",
    genres: ["Society", "Academic", "Daily Life"],
    animeTheme: "toriiMistLake",
    image: ANIME_SCENES.toriiMistLake,
    pages: [
      {
        heading: "Paragraph A · Meretricious Towers and Civic Anomie",
        sentences: [
          {
            jp: "When speculative zoning replaces shaded street bazaars with sealed glass plazas, sociologists observe rising civic anomie masked behind meretricious real-estate panegyrics.",
            romaji: "Critique: glossy promotional towers can fracture everyday community life.",
            en: "Replacing lively street life with sterile luxury plazas deepens urban isolation despite glowing marketing.",
            ur: "جب منافع خور منصوبہ بندی سایہ دار گلی بازاروں کی جگہ بند شیشے کے پلازے بنا دیتی ہے تو ماہرینِ عمرانیات خوشنما اشتہاری قصیدوں کے پیچھے بڑھتی ہوئی سماجی بیگانگی دیکھتے ہیں۔",
            sd: "جڏهن منافع خور رٿابندي ڇانوري گهٽي بازارن بدران بند شيشي جا پلازا ٺاهي ٿي، تڏهن سماجي ماهر چمڪندڙ مشهوريءَ پويان وڌندڙ سماجي بيگانگي ڏسن ٿا.",
          },
          {
            jp: "Too often, pusillanimous planning boards genuflect before philistine mega-developers, ignoring how quotidian street benches sustain mutual neighborhood comity.",
            romaji: "Governance failure: timid regulators overlook modest social infrastructure.",
            en: "Timid officials appease grand developers while neglecting everyday benches that build trust.",
            ur: "اکثر اوقات کم ہمت منصوبہ بندی بورڈ سطحی ذوق رکھنے والے بڑے بلڈرز کے آگے جھک جاتے ہیں اور نظرانداز کر دیتے ہیں کہ روزمرہ کی سادہ بینچیں محلے کا باہمی احترام کیسے برقرار رکھتی ہیں۔",
            sd: "اڪثر ڪمزور رٿابندي بورڊ وڏن بلڊرن اڳيان جهڪي ويندا آهن ۽ وساري ڇڏيندا آهن ته روزاني سادين بئنچن سان پاڙيوارو احترام برقرار رهي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "anomie", reading: "/ˈæn.ə.mi/", meaning: "social alienation and breakdown of shared civic bonds" },
          { word: "meretricious", reading: "/ˌmɛr.ɪˈtrɪʃ.əs/", meaning: "flashily attractive on the surface yet hollow underneath" },
          { word: "panegyric", reading: "/ˌpæn.ɪˈdʒɪr.ɪk/", meaning: "elaborate formal text or speech of exalted praise" },
          { word: "pusillanimous", reading: "/ˌpjuː.sɪˈlæn.ɪ.məs/", meaning: "faint-hearted, timid, and lacking civic courage" },
          { word: "quotidian", reading: "/kwoʊˈtɪd.i.ən/", meaning: "ordinary, daily, and recurring in everyday life" },
        ],
      },
      {
        heading: "Paragraph B · Diaphanous Courtyards Built from Bricolage",
        sentences: [
          {
            jp: "By contrast, humane architects weave creative bricolage from salvaged brick, timber trellises, and diaphanous rain canopies—welcoming residents from every income bracket without social obloquy.",
            romaji: "Alternative: adaptive reuse + open breathable thresholds unite residents.",
            en: "Thoughtful adaptive design uses reclaimed materials to create welcoming shared pavilions.",
            ur: "اس کے برعکس انسان دوست معمار پرانی اینٹوں، لکڑی کی جالیوں اور شفاف بارش سائبانوں سے تخلیقی امتزاج بناتے ہیں جو ہر طبقے کے شہریوں کو بلا تعصب خوش آمدید کہتا ہے۔",
            sd: "ان جي ابتڙ انساني همدردي رکندڙ معمار پراڻين سرن ۽ شفاف ڇتين سان اهڙا عام هنڌ ٺاهين ٿا جيڪي هر طبقي جي ماڻهن کي بنا ڪنهن بدناميءَ جي گڏ ڪن ٿا.",
          },
          {
            jp: "Fueled by civic munificence rather than ballyhoo, open micro-parks transform anonymous thoroughfares after dusk—turning rain-washed stone fragrant with evening petrichor into shared living rooms.",
            romaji: "Outcome: modest generous design restores living urban community.",
            en: "Generously maintained pocket parks foster warmth and lingering neighborhood life.",
            ur: "بے جا تشہیر کے بجائے شہری فیاضی سے بننے والے چھوٹے پارک شام کے وقت سنسان سڑکوں کو بارش سے دھلی مٹی کی خوشبو کے ساتھ مشترکہ بیٹھکوں میں بدل دیتے ہیں۔",
            sd: "بيجا مشهوري بدران شهري سخاوت سان ٺهيل ننڍا پارڪ شام جو مينهن کان پوءِ سڳنڌ ڀريل گڏيل ويهڪ جا هنڌ بڻجي وڃن ٿا.",
          },
        ],
        vocabNotes: [
          { word: "bricolage", reading: "/ˌbriː.kəˈlɑːʒ/", meaning: "creative construction assembled from diverse salvaged materials" },
          { word: "diaphanous", reading: "/daɪˈæf.ə.nəs/", meaning: "light, gossamer-thin, and delicately translucent" },
          { word: "obloquy", reading: "/ˈɒb.lə.kwi/", meaning: "public disgrace, stigma, or harsh social censure" },
          { word: "munificence", reading: "/mjuːˈnɪf.ɪ.səns/", meaning: "extraordinary, open-handed civic generosity" },
          { word: "petrichor", reading: "/ˈpɛt.rɪ.kɔːr/", meaning: "earthy fragrance rising when rain falls on warm stone or soil" },
        ],
      },
    ],
    question: "Why does the author praise 'architectural bricolage' in Paragraph B?",
    options: [
      "It maximizes rent per square meter using imported steel",
      "It turns reclaimed local materials into welcoming, inclusive public spaces",
      "It eliminates all street trees and rain canopies",
      "It restricts pocket parks exclusively to private tower residents",
    ],
    answerIndex: 1,
    mcqs: [
      {
        id: "ielts-c3-urban-anomie-q1",
        question: "Why does the author praise 'architectural bricolage' in Paragraph B?",
        options: [
          "It maximizes rent per square meter using imported steel",
          "It turns reclaimed local materials into welcoming, inclusive public spaces",
          "It eliminates all street trees and rain canopies",
          "It restricts pocket parks exclusively to private tower residents",
        ],
        answerIndex: 1,
        explanationRomaji: "Paragraph B praises using salvaged brick, timber trellises, and rain canopies to welcome residents from every income bracket.",
      },
      {
        id: "ielts-c3-urban-anomie-q2",
        question: "What does 'petrichor' refer to in the closing sentence?",
        options: [
          "Exhaust fumes trapped beneath glass plazas",
          "The earthy scent released when rain hits dry stone or soil",
          "Acoustic echoes inside marble corridors",
          "Artificial turf installed over park soil",
        ],
        answerIndex: 1,
        explanationRomaji: "Petrichor is the earthy fragrance rising when rain falls on dry ground or stone.",
      },
      {
        id: "ielts-c3-urban-anomie-q3",
        question: "YES / NO / NOT GIVEN: The writer admires planning boards that defer uncritically to mega-developers.",
        options: ["YES", "NO", "NOT GIVEN"],
        answerIndex: 1,
        explanationRomaji: "NO — Paragraph A condemns them as 'pusillanimous planning boards' bowing to 'philistine mega-developers'.",
      },
    ],
  }),
];
