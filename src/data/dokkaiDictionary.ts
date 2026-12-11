import type { DokkaiVocabNote } from "../types/studio";
import type { PersonalDictWord } from "../utils/dokkaiStorage";
import { CORE_2000_VOCAB } from "./core2000Vocab";
import { DOKKAI_EXTRA_WORD_MEANINGS } from "./dokkaiExtraMeanings";
import type { DokkaiKanjiInfo } from "./dokkaiKanjiBank";
import { DOKKAI_SINDHI_MEANINGS } from "./dokkaiSindhiMeanings";
import { RARE_C2_C3_LEXICON } from "./rareLexiconSeed";
import {
  VOCAB_ROMAN_URDU_BY_ID,
  VOCAB_ROMAN_URDU_BY_WORD,
} from "./vocabRomanUrduMap";

export interface PassageDictEntry {
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  meaningUrRo?: string;
  urduMeaning?: string;
  sindhiMeaning?: string;
  scriptType: "Kanji" | "Katakana" | "Hiragana" | "Word" | string;
  partOfSpeech?: string;
  cefr?: string;
  inCore2000?: boolean;
  coreId?: number;
  coreRank?: number;
  count?: number;
  kanjiDetails: DokkaiKanjiInfo[];
}

export interface CoreWordInfo {
  reading: string;
  meaning: string;
  meaningUrRo?: string;
  urduMeaning?: string;
  sindhiMeaning?: string;
}

export interface LexiconSeedItem {
  w: string;
  r: string;
  pos: string;
  cefr: string;
  en: string;
  urRo?: string;
  ur?: string;
  sd?: string;
}

/**
 * Curated English high-frequency & IELTS Academic lexicon with IPA, POS, CEFR,
 * Urdu, and Sindhi translations to complement the 5,000-word Vocabulary 5000 list.
 */
const IELTS_CORE_LEXICON: LexiconSeedItem[] = [
  { w: "the", r: "/ðə/", pos: "article", cefr: "A1", en: "definite article specifying a known person or thing", urRo: "makhsoos ishara (woh / yeh)", ur: "مخصوص اشارہ (وہ / یہ)", sd: "مخصوص اشارو (اهو)" },
  { w: "a", r: "/ə/", pos: "article", cefr: "A1", en: "indefinite article used before singular countable nouns", urRo: "ek (aam wahid)", ur: "ایک (غیر مخصوص)", sd: "هڪ (عام)" },
  { w: "an", r: "/æn/", pos: "article", cefr: "A1", en: "indefinite article used before vowel sounds", urRo: "ek", ur: "ایک", sd: "هڪ" },
  { w: "and", r: "/ænd/", pos: "conj.", cefr: "A1", en: "used to connect words, phrases, or clauses", urRo: "aur", ur: "اور", sd: "۽" },
  { w: "or", r: "/ɔːr/", pos: "conj.", cefr: "A1", en: "used to link alternatives", urRo: "ya", ur: "یا", sd: "يا" },
  { w: "but", r: "/bʌt/", pos: "conj.", cefr: "A1", en: "used to introduce contrast", urRo: "lekin / magar", ur: "لیکن / مگر", sd: "پر" },
  { w: "in", r: "/ɪn/", pos: "prep.", cefr: "A1", en: "expressing location inside or during a period", urRo: "mein / andar", ur: "میں / اندر", sd: "۾" },
  { w: "on", r: "/ɒn/", pos: "prep.", cefr: "A1", en: "supported by a surface or indicating a specific day", urRo: "par", ur: "پر", sd: "تي" },
  { w: "at", r: "/æt/", pos: "prep.", cefr: "A1", en: "expressing exact location or time", urRo: "par / mein", ur: "پر / میں", sd: "تي" },
  { w: "to", r: "/tuː/", pos: "prep.", cefr: "A1", en: "expressing direction, recipient, or infinitive verb", urRo: "ko / ki taraf", ur: "کو / کی طرف", sd: "ڏانهن / کي" },
  { w: "for", r: "/fɔːr/", pos: "prep.", cefr: "A1", en: "indicating purpose, recipient, or duration", urRo: "ke liye", ur: "کے لیے", sd: "لاءِ" },
  { w: "of", r: "/ʌv/", pos: "prep.", cefr: "A1", en: "expressing possession, origin, or relation", urRo: "ka / ki / ke", ur: "کا / کی / کے", sd: "جو / جي / جا" },
  { w: "with", r: "/wɪð/", pos: "prep.", cefr: "A1", en: "accompanied by or using an instrument", urRo: "ke sath", ur: "کے ساتھ", sd: "سان گڏ" },
  { w: "from", r: "/frɒm/", pos: "prep.", cefr: "A1", en: "indicating starting point or origin", urRo: "se", ur: "سے", sd: "کان" },
  { w: "by", r: "/baɪ/", pos: "prep.", cefr: "A1", en: "identifying the agent, method, or deadline", urRo: "ke zariye / tak", ur: "کے ذریعے / تک", sd: "ذريعي / تائين" },
  { w: "is", r: "/ɪz/", pos: "verb", cefr: "A1", en: "third-person singular present of 'be'", urRo: "hai", ur: "ہے", sd: "آهي" },
  { w: "are", r: "/ɑːr/", pos: "verb", cefr: "A1", en: "present plural / second-person form of 'be'", urRo: "hain / ho", ur: "ہیں / ہو", sd: "آهن / آهيو" },
  { w: "was", r: "/wɒz/", pos: "verb", cefr: "A1", en: "past singular form of 'be'", urRo: "tha / thi", ur: "تھا / تھی", sd: "هو / هئي" },
  { w: "were", r: "/wɜːr/", pos: "verb", cefr: "A1", en: "past plural / second-person form of 'be'", urRo: "the / thin", ur: "تھے / تھیں", sd: "هئا / هيون" },
  { w: "be", r: "/biː/", pos: "verb", cefr: "A1", en: "to exist, occur, or have a state", urRo: "hona", ur: "ہونا", sd: "هئڻ / ٿيڻ" },
  { w: "been", r: "/biːn/", pos: "verb", cefr: "A2", en: "past participle of 'be'", urRo: "raha hai / ho chuka", ur: "رہا ہے / ہو چکا", sd: "ٿي چڪو" },
  { w: "have", r: "/hæv/", pos: "verb", cefr: "A1", en: "to possess, experience, or form perfect tenses", urRo: "rakhna / paas hona", ur: "رکھنا / پاس ہونا", sd: "رکڻ / وٽ هئڻ" },
  { w: "has", r: "/hæz/", pos: "verb", cefr: "A1", en: "third-person singular present of 'have'", urRo: "rakhta hai / paas hai", ur: "رکھتا ہے / پاس ہے", sd: "وٽ آهي" },
  { w: "had", r: "/hæd/", pos: "verb", cefr: "A1", en: "past tense and past participle of 'have'", urRo: "tha / rakhta tha", ur: "تھا / رکھتا تھا", sd: "وٽ هو" },
  { w: "this", r: "/ðɪs/", pos: "det.", cefr: "A1", en: "referring to a nearby or just-mentioned item", urRo: "yeh", ur: "یہ", sd: "هي" },
  { w: "that", r: "/ðæt/", pos: "det.", cefr: "A1", en: "referring to a specific distant item or clause", urRo: "woh / ke", ur: "وہ / کہ", sd: "اهو / ته" },
  { w: "these", r: "/ðiːz/", pos: "det.", cefr: "A1", en: "plural of 'this'", urRo: "yeh (jama)", ur: "یہ (جمع)", sd: "هي (جمع)" },
  { w: "those", r: "/ðoʊz/", pos: "det.", cefr: "A1", en: "plural of 'that'", urRo: "woh (jama)", ur: "وہ (جمع)", sd: "اهي" },
  { w: "it", r: "/ɪt/", pos: "pron.", cefr: "A1", en: "used to refer to a thing or situation", urRo: "yeh / woh", ur: "یہ / وہ", sd: "اهو" },
  { w: "they", r: "/ðeɪ/", pos: "pron.", cefr: "A1", en: "used to refer to two or more people or things", urRo: "woh log / woh", ur: "وہ لوگ / وہ", sd: "اهي" },
  { w: "their", r: "/ðɛər/", pos: "det.", cefr: "A1", en: "belonging to them", urRo: "unka", ur: "ان کا", sd: "انهن جو" },
  { w: "which", r: "/wɪtʃ/", pos: "pron.", cefr: "A1", en: "introducing a relative clause or asking for selection", urRo: "jo / kaun sa", ur: "جو / کون سا", sd: "جيڪو / ڪهڙو" },
  { w: "who", r: "/huː/", pos: "pron.", cefr: "A1", en: "referring to a person", urRo: "kaun / jo", ur: "کون / جو", sd: "ڪير / جيڪو" },
  { w: "as", r: "/æz/", pos: "prep./conj.", cefr: "A1", en: "in the role of; because; while", urRo: "ke taur par / chunkay", ur: "کے طور پر / چونکہ", sd: "طور / جيئن ته" },
  { w: "not", r: "/nɒt/", pos: "adv.", cefr: "A1", en: "used to express negation", urRo: "nahin", ur: "نہیں", sd: "نه" },
  { w: "more", r: "/mɔːr/", pos: "det./adv.", cefr: "A1", en: "a greater or additional amount", urRo: "zyada", ur: "زیادہ", sd: "وڌيڪ" },
  { w: "than", r: "/ðæn/", pos: "conj.", cefr: "A1", en: "introducing the second element in a comparison", urRo: "se (muwazna)", ur: "سے (موازنہ)", sd: "کان (ڀيٽ ۾)" },
  { w: "can", r: "/kæn/", pos: "modal", cefr: "A1", en: "be able to; be permitted to", urRo: "sakta hai", ur: "سکتا ہے", sd: "سگهي ٿو" },
  { w: "could", r: "/kʊd/", pos: "modal", cefr: "A2", en: "past ability or polite possibility", urRo: "sakta tha / shayad", ur: "سکتا تھا / شاید", sd: "سگهيو ٿي / شايد" },
  { w: "will", r: "/wɪl/", pos: "modal", cefr: "A1", en: "expressing future action or willingness", urRo: "ga / gi / ge", ur: "گا / گی / گے", sd: "ويندو / ڪندو" },
  { w: "would", r: "/wʊd/", pos: "modal", cefr: "A2", en: "expressing conditional outcome or polite request", urRo: "ga / hota", ur: "گا / ہوتا", sd: "ٿئي ها" },
  { w: "should", r: "/ʃʊd/", pos: "modal", cefr: "A2", en: "expressing obligation, advice, or expectation", urRo: "chahiye", ur: "چاہیے", sd: "گهرجي" },
  { w: "may", r: "/meɪ/", pos: "modal", cefr: "A2", en: "expressing possibility or formal permission", urRo: "shayad / ijazat", ur: "شاید / اجازت", sd: "شايد / اجازت" },
  { w: "might", r: "/maɪt/", pos: "modal", cefr: "B1", en: "expressing tentative possibility", urRo: "mumkin hai", ur: "ممکن ہے", sd: "ممڪن آهي" },
  { w: "must", r: "/mʌst/", pos: "modal", cefr: "A2", en: "expressing strong necessity or logical certainty", urRo: "lazmi / zaroor", ur: "لازمی / ضرور", sd: "لازمي / ضرور" },
  { w: "however", r: "/haʊˈɛvər/", pos: "adv.", cefr: "B1", en: "nevertheless; introduces a contrasting point", urRo: "taham / albatta", ur: "تاہم / البتہ", sd: "جڏهن ته / تاهم" },
  { w: "moreover", r: "/mɔːrˈoʊvər/", pos: "adv.", cefr: "B2", en: "as a further matter; besides", urRo: "mazeed bar-aan / is ke ilawa", ur: "مزید برآں", sd: "ان کان علاوه" },
  { w: "therefore", r: "/ˈðɛərfɔːr/", pos: "adv.", cefr: "B1", en: "for that reason; consequently", urRo: "lehaza / is liye", ur: "لہٰذا / اس لیے", sd: "تنهنڪري" },
  { w: "although", r: "/ɔːlˈðoʊ/", pos: "conj.", cefr: "B1", en: "in spite of the fact that; even though", urRo: "agarche / halanke", ur: "اگرچہ / حالانکہ", sd: "جيتوڻيڪ" },
  { w: "despite", r: "/dɪˈspaɪt/", pos: "prep.", cefr: "B1", en: "without being affected by; in spite of", urRo: "ke bawajood", ur: "کے باوجود", sd: "جي باوجود" },
  { w: "consequently", r: "/ˈkɒnsɪkwəntli/", pos: "adv.", cefr: "B2", en: "as a result or effect", urRo: "nateeje ke taur par", ur: "نتیجتاً", sd: "نتيجي طور" },
  { w: "nevertheless", r: "/ˌnɛvərðəˈlɛs/", pos: "adv.", cefr: "B2", en: "in spite of that; nonetheless", urRo: "is ke bawajood", ur: "اس کے باوجود", sd: "تنهن هوندي به" },
  { w: "furthermore", r: "/ˈfɜːrðərmɔːr/", pos: "adv.", cefr: "B2", en: "in addition; besides", urRo: "mazeed yeh ke", ur: "مزید یہ کہ", sd: "وڌيڪ اهو ته" },
  { w: "whereas", r: "/wɛərˈæz/", pos: "conj.", cefr: "B2", en: "in contrast or comparison with the fact that", urRo: "jabke", ur: "جبکہ", sd: "جڏهن ته" },
  { w: "sustainability", r: "/səˌsteɪnəˈbɪləti/", pos: "noun", cefr: "C1", en: "avoidance of resource depletion to maintain ecological balance", urRo: "paa-dari / tawaazun barqarar rakhna", ur: "پائیداری", sd: "پائيداري" },
  { w: "sustainable", r: "/səˈsteɪnəbəl/", pos: "adj.", cefr: "B2", en: "able to be maintained at a certain rate or level", urRo: "paa-dar / der tak chalne wala", ur: "پائیدار", sd: "پائيدار" },
  { w: "biodiversity", r: "/ˌbaɪoʊdaɪˈvɜːrsəti/", pos: "noun", cefr: "C1", en: "the variety of plant and animal life in a habitat", urRo: "hayatiyati tanawwo (mukhtalif janwar o paudhe)", ur: "حیاتیاتی تنوع", sd: "حياتياتي گوناگوني" },
  { w: "urbanization", r: "/ˌɜːrbənaɪˈzeɪʃən/", pos: "noun", cefr: "C1", en: "the process of making an area more urban", urRo: "shehri aabadkari ka badhna", ur: "شہری کاری", sd: "شهري آبادڪاري" },
  { w: "infrastructure", r: "/ˈɪnfrəstrʌktʃər/", pos: "noun", cefr: "C1", en: "basic physical systems and facilities of a society", urRo: "buniyadi dhancha (sadkein, bijli, pul)", ur: "بنیادی ڈھانچہ", sd: "بنيادي ڍانچو" },
  { w: "phenomenon", r: "/fəˈnɒmɪnən/", pos: "noun", cefr: "C1", en: "a remarkable fact or observable occurrence", urRo: "mazhar / hairat-angez waqia", ur: "مظہر / واقعہ", sd: "مظهر / واقعو" },
  { w: "hypothesis", r: "/haɪˈpɒθəsɪs/", pos: "noun", cefr: "C1", en: "a proposed explanation made as a starting point for research", urRo: "mafrooza / shuruati andaza", ur: "مفروضہ", sd: "مفروضو" },
  { w: "methodology", r: "/ˌmɛθəˈdɒlədʒi/", pos: "noun", cefr: "C1", en: "a system of methods used in a particular field of study", urRo: "tareeqa-e-kaar / tehqeeq ka usool", ur: "طریقہ کار", sd: "طريقو" },
  { w: "empirical", r: "/ɪmˈpɪrɪkəl/", pos: "adj.", cefr: "C2", en: "based on observation or experience rather than pure theory", urRo: "tajurbati / mushahide par mabni", ur: "تجرباتی", sd: "تجرباتي" },
  { w: "mitigate", r: "/ˈmɪtɪɡeɪt/", pos: "verb", cefr: "C1", en: "to make something less severe, harmful, or painful", urRo: "shiddat ya nuqsan kam karna", ur: "کم کرنا / تخفیف کرنا", sd: "گهٽائڻ" },
  { w: "exacerbate", r: "/ɪɡˈzæsərbeɪt/", pos: "verb", cefr: "C2", en: "to make a problem, bad situation, or negative feeling worse", urRo: "halat ko mazeed bigadna / shiddat badhana", ur: "بگاڑنا / شدت بڑھانا", sd: "وڌيڪ خراب ڪرڻ" },
  { w: "ubiquitous", r: "/juːˈbɪkwɪtəs/", pos: "adj.", cefr: "C3", en: "present, appearing, or found everywhere", urRo: "har jagah maujood", ur: "ہر جگہ موجود", sd: "هر هنڌ موجود" },
  { w: "paradigm", r: "/ˈpærədaɪm/", pos: "noun", cefr: "C2", en: "a typical example, pattern, or model of something", urRo: "namoona / fikri dhancha", ur: "نمونہ / فکری ڈھانچہ", sd: "نمونو / سرشتو" },
  { w: "cognitive", r: "/ˈkɒɡnɪtɪv/", pos: "adj.", cefr: "C1", en: "relating to mental processes of perception and reasoning", urRo: "zehni / samajhne aur sochne se mutalliq", ur: "ادراکی / ذہنی", sd: "ذهني / ادراڪي" },
  { w: "neuroplasticity", r: "/ˌnjʊəroʊplæˈstɪsəti/", pos: "noun", cefr: "C3", en: "the brain's ability to reorganize neural pathways across life", urRo: "dimagh ki naye hisse aur aadat seekhne ki lachak", ur: "اعصابی لچک", sd: "دماغي لچڪ" },
  { w: "archaeology", r: "/ˌɑːrkiˈɒlədʒi/", pos: "noun", cefr: "B2", en: "the study of human history through excavation of artifacts", urRo: "aasar-e-qadeema ka ilm", ur: "آثارِ قدیمہ", sd: "آثار قديمه" },
  { w: "resilience", r: "/rɪˈzɪliəns/", pos: "noun", cefr: "C1", en: "the capacity to recover quickly from difficulties", urRo: "lachak / mushkilat ke baad sambhalne ki taqat", ur: "لچک / مضبوطی", sd: "سهپ / مضبوطي" },
  { w: "allocate", r: "/ˈæləkeɪt/", pos: "verb", cefr: "C1", en: "to distribute resources or duties for a specific purpose", urRo: "hissa muqarrar ya mukhtas karna", ur: "مختص کرنا", sd: "مختص ڪرڻ" },
  { w: "fluctuate", r: "/ˈflʌktʃueɪt/", pos: "verb", cefr: "B2", en: "to rise and fall irregularly in number or amount", urRo: "utar-chadhao aana / ghatna-badhna", ur: "اتار چڑھاؤ آنا", sd: "گهٽجڻ وڌڻ" },
  { w: "significant", r: "/sɪɡˈnɪfɪkənt/", pos: "adj.", cefr: "B2", en: "sufficiently great or important to be worthy of attention", urRo: "ahem / numayan aur qabil-e-ghaur", ur: "اہم / نمایاں", sd: "اهم / نمايان" },
  { w: "correlation", r: "/ˌkɒrəˈleɪʃən/", pos: "noun", cefr: "C1", en: "a mutual relationship or connection between two variables", urRo: "aapas ka rabt / do cheezon ka talluq", ur: "باہمی ربط", sd: "باھمي تعلق" },
  { w: "unprecedented", r: "/ʌnˈprɛsɪdɛntɪd/", pos: "adj.", cefr: "C1", en: "never done or known before", urRo: "be-misal / jo pehle kabhi na hua ho", ur: "بے مثال", sd: "بي مثال" },
  { w: "incentive", r: "/ɪnˈsɛntɪv/", pos: "noun", cefr: "B2", en: "a thing that motivates or encourages someone to do something", urRo: "targheeb / inaam ya himmat badhane wali wajah", ur: "ترغیب", sd: "ترغيب" },
  { w: "prevalent", r: "/ˈprɛvələnt/", pos: "adj.", cefr: "C1", en: "widespread in a particular area or at a particular time", urRo: "raij / aam taur par phaila hua", ur: "رائج / عام", sd: "عام / رائج" },
  { w: "detrimental", r: "/ˌdɛtrɪˈmɛntəl/", pos: "adj.", cefr: "C1", en: "tending to cause harm or damage", urRo: "nuqsan-deh / muzir", ur: "نقصان دہ", sd: "نقصانڪار" },
  { w: "consensus", r: "/kənˈsɛnsəs/", pos: "noun", cefr: "C1", en: "a general agreement among a group", urRo: "ittifaq-e-rai / sab ki manzoori", ur: "اتفاقِ رائے", sd: "اتفاق راءِ" },
  { w: "proliferate", r: "/prəˈlɪfəreɪt/", pos: "verb", cefr: "C2", en: "to increase rapidly in numbers; multiply", urRo: "tezi se phailna aur badhna", ur: "تیزی سے پھیلنا", sd: "تيزي سان وڌڻ" },
  { w: "ambiguous", r: "/æmˈbɪɡjuəs/", pos: "adj.", cefr: "C1", en: "open to more than one interpretation; unclear", urRo: "mubham / do-maani aur ghair-wazeh", ur: "مبہم", sd: "مبهم / غير واضح" },
  { w: "scrutiny", r: "/ˈskruːtɪni/", pos: "noun", cefr: "C1", en: "critical observation or close examination", urRo: "bareek-beeni se gehri jaanch-partal", ur: "باریک بینی سے جائزہ", sd: "گهري جاچ" },
  { w: "viable", r: "/ˈvaɪəbəl/", pos: "adj.", cefr: "C1", en: "capable of working successfully; feasible", urRo: "qabil-e-amal / kamyab hone ke qabil", ur: "قابلِ عمل", sd: "قابل عمل" },
  { w: "emission", r: "/ɪˈmɪʃən/", pos: "noun", cefr: "B2", en: "the production and discharge of something, especially gas or radiation", urRo: "ikhraj (dhuwan ya gas nikalna)", ur: "اخراج", sd: "خارج ٿيڻ" },
  { w: "emissions", r: "/ɪˈmɪʃənz/", pos: "noun", cefr: "B2", en: "gases and substances discharged into the atmosphere", urRo: "ikhraj (fiza mein nikalne wali gasein)", ur: "اخراج", sd: "خارج ٿيندڙ گيسون" },
  { w: "renewable", r: "/rɪˈnjuːəbəl/", pos: "adj.", cefr: "B2", en: "not depleted when used (such as solar or wind energy)", urRo: "qabil-e-tajdeed (bar-bar milne wali tawanai)", ur: "قابلِ تجدید", sd: "ٻيهر پيدا ٿيندڙ" },
  { w: "transition", r: "/trænˈzɪʃən/", pos: "noun", cefr: "B2", en: "the process or period of changing from one state to another", urRo: "tabdeeli / ek halat se doosri halat mein muntaqili", ur: "منتقلی / تبدیلی", sd: "تبديلي" },
  { w: "curriculum", r: "/kəˈrɪkjələm/", pos: "noun", cefr: "B2", en: "the subjects comprising a course of study in a school or college", urRo: "nisaab / taleemi syllabus", ur: "نصاب", sd: "نصاب" },
  { w: "demographic", r: "/ˌdɛməˈɡræfɪk/", pos: "adj./noun", cefr: "C1", en: "relating to the structure of populations", urRo: "aabadi ke hisab se / aabadiyati", ur: "آبادیاتی", sd: "آباديءَ بابت" },
  { w: "autonomous", r: "/ɔːˈtɒnəməs/", pos: "adj.", cefr: "C1", en: "having the freedom to govern itself or act independently", urRo: "khud-mukhtar / azadana kaam karne wala", ur: "خودمختار", sd: "خودمختيار" },
  { w: "algorithm", r: "/ˈælɡərɪðəm/", pos: "noun", cefr: "B2", en: "a step-by-step procedure or set of rules for calculation", urRo: "hisabi qanoon / computer ke kaam ka tareeqa", ur: "الگورتھم / حسابی طریقہ", sd: "الگورٿم" },
  { w: "diagnostic", r: "/ˌdaɪəɡˈnɒstɪk/", pos: "adj.", cefr: "C1", en: "concerned with the diagnosis of illness or other problems", urRo: "tashkheesi / marz ya kharabi pehchanne wala", ur: "تشخیصی", sd: "تشخيصي" },
  { w: "subsidy", r: "/ˈsʌbsɪdi/", pos: "noun", cefr: "C1", en: "a sum of money granted by the state to support an industry", urRo: "mali imdad / sarkari riyayat", ur: "مالی امداد / سبسڈی", sd: "مالي امداد" },
  { w: "commuter", r: "/kəˈmjuːtər/", pos: "noun", cefr: "B2", en: "a person who travels some distance to work regularly", urRo: "rozana kaam par aane jane wala musafir", ur: "روزانہ سفر کرنے والا مسافر", sd: "روزانو سفر ڪندڙ" },
  { w: "congestion", r: "/kənˈdʒɛstʃən/", pos: "noun", cefr: "B2", en: "excessive crowding or traffic blockage", urRo: "traffic ka rush ya bandish", ur: "ٹریفک کا اژدہام", sd: "ٽريفڪ جي رش" },
  { w: "retention", r: "/rɪˈtɛnʃən/", pos: "noun", cefr: "C1", en: "the continued possession, use, or memory of something", urRo: "barqarar rakhna / yaaddasht mein rakhna", ur: "برقرار رکھنا / یادداشت", sd: "برقرار رکڻ" },
  { w: "chronological", r: "/ˌkrɒnəˈlɒdʒɪkəl/", pos: "adj.", cefr: "B2", en: "arranged in the order in which events occurred", urRo: "zamani tarteeb ke mutabiq", ur: "زمانی ترتیب کے مطابق", sd: "وقتي ترتيب موجب" },
  { w: "comprehensive", r: "/ˌkɒmprɪˈhɛnsɪv/", pos: "adj.", cefr: "B2", en: "complete and including all or nearly all elements", urRo: "jame / mukammal tafseel samet", ur: "جامع / مکمل", sd: "جامع / مڪمل" },
  { w: "criterion", r: "/kraɪˈtɪəriən/", pos: "noun", cefr: "C1", en: "a principle or standard by which something may be judged", urRo: "miyaar / parakhne ka usool", ur: "معیار", sd: "معيار" },
  { w: "criteria", r: "/kraɪˈtɪəriə/", pos: "noun", cefr: "B2", en: "standards or principles used for judgment (plural)", urRo: "miyaarat / parakhne ke usool", ur: "معیارات", sd: "معيار" },
  { w: "implement", r: "/ˈɪmplɪmɛnt/", pos: "verb", cefr: "B2", en: "to put a decision, plan, or agreement into effect", urRo: "naafiz karna / amal mein lana", ur: "نافذ کرنا", sd: "لاڳو ڪرڻ" },
  { w: "policy", r: "/ˈpɒlɪsi/", pos: "noun", cefr: "B1", en: "a course or principle of action adopted by an organization", urRo: "policy / hikmat-e-amli", ur: "پالیسی / حکمتِ عملی", sd: "پاليسي" },
  { w: "research", r: "/rɪˈsɜːrtʃ/", pos: "noun/verb", cefr: "B1", en: "systematic investigation to establish facts and conclusions", urRo: "tehqeeq", ur: "تحقیق", sd: "تحقيق" },
  { w: "evidence", r: "/ˈɛvɪdəns/", pos: "noun", cefr: "B1", en: "the available body of facts indicating whether a belief is true", urRo: "saboot / shawahid", ur: "ثبوت / شواہد", sd: "ثبوت" },
  { w: "environment", r: "/ɪnˈvaɪrənmənt/", pos: "noun", cefr: "B1", en: "the natural world or surroundings in which organisms live", urRo: "mahol", ur: "ماحول", sd: "ماحول" },
  { w: "technology", r: "/tɛkˈnɒlədʒi/", pos: "noun", cefr: "A2", en: "the application of scientific knowledge for practical purposes", urRo: "technology", ur: "ٹیکنالوجی", sd: "ٽيڪنالاجي" },
  { w: "education", r: "/ˌɛdʒʊˈkeɪʃən/", pos: "noun", cefr: "A2", en: "the process of receiving or giving systematic instruction", urRo: "taleem", ur: "تعلیم", sd: "تعليم" },
  { w: "community", r: "/kəˈmjuːnəti/", pos: "noun", cefr: "B1", en: "a group of people living in the same place or sharing characteristics", urRo: "biradari / muashra", ur: "برادری / معاشرہ", sd: "سماج / برادري" },
  { w: "appointment", r: "/əˈpɔɪntmənt/", pos: "noun", cefr: "B1", en: "an arrangement to meet someone at a particular time and place", urRo: "mulaqat ka muqarrar waqt", ur: "ملاقات کا وقت", sd: "ملاقات جو وقت" },
  { w: "library", r: "/ˈlaɪbrəri/", pos: "noun", cefr: "A1", en: "a building or room containing collections of books and media", urRo: "kutub-khana / library", ur: "کتب خانہ / لائبریری", sd: "لائبريري" },
  { w: "station", r: "/ˈsteɪʃən/", pos: "noun", cefr: "A1", en: "a regular stopping place on a public transportation route", urRo: "station", ur: "اسٹیشن", sd: "اسٽيشن" },
  { w: "schedule", r: "/ˈʃɛdjuːl/", pos: "noun/verb", cefr: "B1", en: "a plan for carrying out a process or list of intended events", urRo: "schedule / nizam-ul-auqat", ur: "شیڈول / نظام الاوقات", sd: "شيڊول" },
  { w: "discount", r: "/ˈdɪskaʊnt/", pos: "noun", cefr: "B1", en: "a deduction from the usual cost of something", urRo: "riwayat / chhoot", ur: "رعایت", sd: "رعايت" },
  { w: "receipt", r: "/rɪˈsiːt/", pos: "noun", cefr: "B1", en: "a written acknowledgment of having received goods or payment", urRo: "raseed", ur: "رسید", sd: "رسيد" },
  { w: "accommodation", r: "/əˌkɒməˈdeɪʃən/", pos: "noun", cefr: "B1", en: "a room or building in which someone may live or stay", urRo: "rehaish / theharne ki jagah", ur: "رہائش", sd: "رهائش" },
  { w: "registration", r: "/ˌrɛdʒɪˈstreɪʃən/", pos: "noun", cefr: "B2", en: "the action or process of registering or of being registered", urRo: "indiraj / registration", ur: "اندراج / رجسٹریشن", sd: "رجسٽريشن" },
  { w: "assessment", r: "/əˈsɛsmənt/", pos: "noun", cefr: "B2", en: "the evaluation or estimation of the nature, quality, or ability", urRo: "jaiza / jaanch", ur: "جائزہ / جانچ", sd: "جائزو" },
  { w: "workshop", r: "/ˈwɜːrkʃɒp/", pos: "noun", cefr: "B1", en: "a meeting at which a group engages in intensive discussion or practice", urRo: "workshop / amli nishist", ur: "ورکشاپ / عملی نشست", sd: "ورڪشاپ" },
  { w: "deposit", r: "/dɪˈpɒzɪt/", pos: "noun/verb", cefr: "B1", en: "a sum payable as a first installment or security", urRo: "amanat / peshgi raqam", ur: "امانت / پیشگی رقم", sd: "امانت / پيشگي رقم" },
  { w: "deadline", r: "/ˈdɛdlaɪn/", pos: "noun", cefr: "B2", en: "the latest time or date by which something should be completed", urRo: "aakhri tareekh / muqarrar waqt", ur: "آخری تاریخ / مقررہ وقت", sd: "آخري تاريخ" },
  { w: "brochure", r: "/broʊˈʃʊər/", pos: "noun", cefr: "B1", en: "a small book or magazine containing information about a service", urRo: "maloomati kitabcha", ur: "معلوماتی کتابچہ", sd: "معلوماتي ڪتابڙو" },
  { w: "itinerary", r: "/aɪˈtɪnərəri/", pos: "noun", cefr: "C1", en: "a planned route or journey schedule", urRo: "safar ka mansooba", ur: "سفری منصوبہ", sd: "سفري منصوبو" },
  { w: "questionnaire", r: "/ˌkwɛstʃəˈnɛər/", pos: "noun", cefr: "B2", en: "a set of printed or written questions for a survey", urRo: "sawal-nama", ur: "سوالنامہ", sd: "سوالنامو" },
];

export const DOKKAI_CORE_WORD_INFO: Record<string, CoreWordInfo> = {};

interface ParsedCoreRecord {
  word: string;
  ipa: string;
  pos: string;
  cefr: string;
  meaning: string;
  rank?: number;
  meaningUrRo?: string;
  urduMeaning?: string;
  sindhiMeaning?: string;
}

const ENGLISH_DICT_MAP = new Map<string, ParsedCoreRecord>();

function parseIpaPosCefr(raw: string): {
  ipa: string;
  pos: string;
  cefr: string;
} {
  const parts = String(raw || "")
    .split("·")
    .map((p) => p.trim())
    .filter(Boolean);
  let ipa = "";
  let pos = "";
  let cefr = "";
  for (const part of parts) {
    if (part.startsWith("/") && part.endsWith("/")) {
      ipa = part;
    } else if (/^(A1|A2|B1|B2|C1|C2|C3)$/i.test(part)) {
      cefr = part.toUpperCase();
    } else {
      pos = part;
    }
  }
  return { ipa, pos, cefr };
}

// 1. Index all 5,000 Vocabulary words first
for (const [rank, word, ipaPosCefr, meaning] of CORE_2000_VOCAB) {
  const cleanWord = String(word || "").trim();
  if (!cleanWord) continue;
  const key = cleanWord.toLowerCase();
  const { ipa, pos, cefr } = parseIpaPosCefr(ipaPosCefr);
  const extraUr = DOKKAI_EXTRA_WORD_MEANINGS[cleanWord] || DOKKAI_EXTRA_WORD_MEANINGS[key];
  const extraSd = DOKKAI_SINDHI_MEANINGS[cleanWord] || DOKKAI_SINDHI_MEANINGS[key];

  const rec: ParsedCoreRecord = {
    word: cleanWord,
    ipa: ipa || `/${key}/`,
    pos: pos || "word",
    cefr: cefr || (rank <= 700 ? "A1" : rank <= 1450 ? "A2" : rank <= 2300 ? "B1" : rank <= 3250 ? "B2" : rank <= 4100 ? "C1" : rank <= 4650 ? "C2" : "C3"),
    meaning,
    rank,
    meaningUrRo: VOCAB_ROMAN_URDU_BY_ID[rank] || VOCAB_ROMAN_URDU_BY_WORD[key],
    urduMeaning: extraUr?.ur,
    sindhiMeaning: extraUr?.sd || extraSd,
  };
  if (!ENGLISH_DICT_MAP.has(key)) {
    ENGLISH_DICT_MAP.set(key, rec);
  }
  DOKKAI_CORE_WORD_INFO[cleanWord] = {
    reading: rec.ipa,
    meaning: rec.meaning,
    meaningUrRo: rec.meaningUrRo,
    urduMeaning: rec.urduMeaning,
    sindhiMeaning: rec.sindhiMeaning,
  };
}

// 2. Overlay curated IELTS & B2-C2 lexicon (fills IPA, Roman Urdu, Urdu/Sindhi, and function words)
for (const item of [...IELTS_CORE_LEXICON, ...RARE_C2_C3_LEXICON]) {
  const key = item.w.toLowerCase();
  const existing = ENGLISH_DICT_MAP.get(key);
  const merged: ParsedCoreRecord = {
    word: existing?.word || item.w,
    ipa: item.r || existing?.ipa || `/${key}/`,
    pos: item.pos || existing?.pos || "word",
    cefr: item.cefr || existing?.cefr || "B1",
    meaning: existing?.meaning || item.en,
    rank: existing?.rank,
    meaningUrRo: item.urRo || existing?.meaningUrRo || VOCAB_ROMAN_URDU_BY_WORD[key],
    urduMeaning: item.ur || existing?.urduMeaning,
    sindhiMeaning: item.sd || existing?.sindhiMeaning,
  };
  ENGLISH_DICT_MAP.set(key, merged);
  DOKKAI_CORE_WORD_INFO[merged.word] = {
    reading: merged.ipa,
    meaning: merged.meaning,
    meaningUrRo: merged.meaningUrRo,
    urduMeaning: merged.urduMeaning,
    sindhiMeaning: merged.sindhiMeaning,
  };
}

const IRREGULAR_ENGLISH_LEMMAS: Record<string, string> = {
  am: "be",
  is: "be",
  are: "be",
  was: "be",
  were: "be",
  been: "be",
  being: "be",
  has: "have",
  had: "have",
  having: "have",
  does: "do",
  did: "do",
  done: "do",
  doing: "do",
  goes: "go",
  went: "go",
  gone: "go",
  says: "say",
  said: "say",
  makes: "make",
  made: "make",
  takes: "take",
  took: "take",
  taken: "take",
  comes: "come",
  came: "come",
  sees: "see",
  saw: "see",
  seen: "see",
  knows: "know",
  knew: "know",
  known: "know",
  gets: "get",
  got: "get",
  gotten: "get",
  gives: "give",
  gave: "give",
  given: "give",
  finds: "find",
  found: "find",
  thinks: "think",
  thought: "think",
  tells: "tell",
  told: "tell",
  becomes: "become",
  became: "become",
  shows: "show",
  showed: "show",
  shown: "show",
  leaves: "leave",
  left: "leave",
  feels: "feel",
  felt: "feel",
  brings: "bring",
  brought: "bring",
  begins: "begin",
  began: "begin",
  begun: "begin",
  keeps: "keep",
  kept: "keep",
  holds: "hold",
  held: "hold",
  writes: "write",
  wrote: "write",
  written: "write",
  stands: "stand",
  stood: "stand",
  hears: "hear",
  heard: "hear",
  means: "mean",
  meant: "mean",
  meets: "meet",
  met: "meet",
  runs: "run",
  ran: "run",
  pays: "pay",
  paid: "pay",
  sits: "sit",
  sat: "sit",
  speaks: "speak",
  spoke: "speak",
  spoken: "speak",
  leads: "lead",
  led: "lead",
  grows: "grow",
  grew: "grow",
  grown: "grow",
  loses: "lose",
  lost: "lose",
  falls: "fall",
  fell: "fall",
  fallen: "fall",
  sends: "send",
  sent: "send",
  builds: "build",
  built: "build",
  understands: "understand",
  understood: "understand",
  draws: "draw",
  drew: "draw",
  drawn: "draw",
  breaks: "break",
  broke: "break",
  broken: "break",
  spends: "spend",
  spent: "spend",
  rises: "rise",
  rose: "rise",
  risen: "rise",
  drives: "drive",
  drove: "drive",
  driven: "drive",
  buys: "buy",
  bought: "buy",
  wears: "wear",
  wore: "wear",
  worn: "wear",
  chooses: "choose",
  chose: "choose",
  chosen: "choose",
  teaches: "teach",
  taught: "teach",
  catches: "catch",
  caught: "catch",
  fights: "fight",
  fought: "fight",
  forgets: "forget",
  forgot: "forget",
  forgotten: "forget",
  eats: "eat",
  ate: "eat",
  eaten: "eat",
  drinks: "drink",
  drank: "drink",
  drunk: "drink",
  children: "child",
  people: "person",
  men: "man",
  women: "woman",
  feet: "foot",
  teeth: "tooth",
  mice: "mouse",
  better: "good",
  best: "good",
  worse: "bad",
  worst: "bad",
  analyses: "analysis",
  hypotheses: "hypothesis",
  phenomena: "phenomenon",
  criteria: "criterion",
  crises: "crisis",
  theses: "thesis",
  studies: "study",
  studied: "study",
  studying: "study",
  cities: "city",
  countries: "country",
  families: "family",
  companies: "company",
  universities: "university",
  policies: "policy",
  strategies: "strategy",
  technologies: "technology",
  communities: "community",
  opportunities: "opportunity",
  activities: "activity",
};

export function lemmatizeEnglishCandidates(rawWord: string): string[] {
  const clean = String(rawWord || "")
    .trim()
    .toLowerCase()
    .replace(/^[“"'(\[]+|[”"')\].,!?;:]+$/g, "")
    .replace(/['’]s$/i, "")
    .replace(/['’]$/i, "");

  if (!clean) return [];
  const candidates: string[] = [clean];
  const push = (val: string) => {
    if (val && val.length >= 2 && !candidates.includes(val)) {
      candidates.push(val);
    }
  };

  if (IRREGULAR_ENGLISH_LEMMAS[clean]) {
    push(IRREGULAR_ENGLISH_LEMMAS[clean]);
  }

  if (clean.endsWith("ies") && clean.length > 4) {
    push(`${clean.slice(0, -3)}y`);
  }
  if (clean.endsWith("ied") && clean.length > 4) {
    push(`${clean.slice(0, -3)}y`);
  }
  if (clean.endsWith("es") && clean.length > 3) {
    push(clean.slice(0, -2));
    push(clean.slice(0, -1));
  }
  if (clean.endsWith("s") && clean.length > 3 && !clean.endsWith("ss")) {
    push(clean.slice(0, -1));
  }
  if (clean.endsWith("ing") && clean.length > 5) {
    const stem = clean.slice(0, -3);
    push(stem);
    push(`${stem}e`);
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      push(stem.slice(0, -1));
    }
  }
  if (clean.endsWith("ed") && clean.length > 4) {
    const stem = clean.slice(0, -2);
    push(stem);
    push(`${stem}e`);
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      push(stem.slice(0, -1));
    }
  }
  if (clean.endsWith("ly") && clean.length > 4) {
    const stem = clean.slice(0, -2);
    push(stem);
    if (stem.endsWith("i")) {
      push(`${stem.slice(0, -1)}y`);
    }
    push(`${stem}le`);
  }
  if (clean.endsWith("er") && clean.length > 4) {
    const stem = clean.slice(0, -2);
    push(stem);
    push(`${stem}e`);
  }
  if (clean.endsWith("est") && clean.length > 5) {
    const stem = clean.slice(0, -3);
    push(stem);
    push(`${stem}e`);
  }

  return candidates;
}

export function kanaToRomaji(input: string): string {
  return String(input || "").trim();
}

export function extractKanjiDetails(_word: string): DokkaiKanjiInfo[] {
  return [];
}

function toPassageDictEntry(rec: ParsedCoreRecord, count = 1): PassageDictEntry {
  return {
    word: rec.word,
    reading: rec.ipa,
    romaji: `${rec.pos} · ${rec.cefr}`,
    meaning: rec.meaning,
    meaningUrRo: rec.meaningUrRo,
    urduMeaning: rec.urduMeaning,
    sindhiMeaning: rec.sindhiMeaning,
    scriptType: rec.cefr || "Word",
    partOfSpeech: rec.pos,
    cefr: rec.cefr,
    inCore2000: typeof rec.rank === "number",
    coreId: rec.rank,
    coreRank: rec.rank,
    count,
    kanjiDetails: [],
  };
}

export function lookupBuiltInWord(rawWord: string): PassageDictEntry | null {
  const candidates = lemmatizeEnglishCandidates(rawWord);
  for (const cand of candidates) {
    const rec = ENGLISH_DICT_MAP.get(cand);
    if (rec) {
      return toPassageDictEntry(rec, 1);
    }
  }
  return null;
}

export function searchBuiltInDictionary(
  query: string,
  limit = 16
): PassageDictEntry[] {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];

  const exact: PassageDictEntry[] = [];
  const starts: PassageDictEntry[] = [];
  const contains: PassageDictEntry[] = [];

  for (const rec of ENGLISH_DICT_MAP.values()) {
    const wLow = rec.word.toLowerCase();
    const mLow = rec.meaning.toLowerCase();
    const roLow = (rec.meaningUrRo || "").toLowerCase();
    const uLow = (rec.urduMeaning || "").toLowerCase();
    const sLow = (rec.sindhiMeaning || "").toLowerCase();

    if (wLow === q) {
      exact.push(toPassageDictEntry(rec, 1));
    } else if (wLow.startsWith(q)) {
      starts.push(toPassageDictEntry(rec, 1));
    } else if (
      wLow.includes(q) ||
      mLow.includes(q) ||
      roLow.includes(q) ||
      uLow.includes(q) ||
      sLow.includes(q)
    ) {
      contains.push(toPassageDictEntry(rec, 1));
    }

    if (exact.length + starts.length + contains.length >= limit * 3) break;
  }

  return [...exact, ...starts, ...contains].slice(0, limit);
}

export function buildDictEntryFromCustom(
  custom: PersonalDictWord
): PassageDictEntry {
  const builtIn = lookupBuiltInWord(custom.word);
  return {
    word: custom.word,
    reading: custom.reading || builtIn?.reading || `/${custom.word.toLowerCase()}/`,
    romaji: custom.romaji || builtIn?.romaji || "Custom · Saved",
    meaning: custom.meaning || builtIn?.meaning || "",
    meaningUrRo: custom.meaningUrRo || builtIn?.meaningUrRo,
    urduMeaning: custom.urduMeaning || builtIn?.urduMeaning,
    sindhiMeaning: custom.sindhiMeaning || builtIn?.sindhiMeaning,
    scriptType: builtIn?.cefr || "Word",
    partOfSpeech: builtIn?.partOfSpeech || "Word",
    cefr: builtIn?.cefr,
    inCore2000: builtIn?.inCore2000 ?? false,
    coreId: builtIn?.coreId,
    coreRank: builtIn?.coreRank,
    count: 1,
    kanjiDetails: [],
  };
}

export function extractPassageDictionary(
  sentences: Array<{ jp: string }>,
  vocabNotes: DokkaiVocabNote[] = [],
  personalDictOrLimit: PersonalDictWord[] | number = []
): PassageDictEntry[] {
  const counts = new Map<string, PassageDictEntry>();
  const personalDict = Array.isArray(personalDictOrLimit)
    ? personalDictOrLimit
    : [];
  const personalMap = new Map<string, PersonalDictWord>();
  for (const p of personalDict) {
    personalMap.set(p.word.toLowerCase(), p);
  }

  // 1. Add explicit passage vocabNotes first so highlighted IELTS terms always appear
  for (const note of vocabNotes) {
    const clean = note.word.trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    const builtIn = lookupBuiltInWord(clean);
    const custom = personalMap.get(key);
    counts.set(key, {
      word: clean,
      reading: custom?.reading || note.reading || builtIn?.reading || `/${key}/`,
      romaji: custom?.romaji || builtIn?.romaji || "IELTS Vocab",
      meaning: custom?.meaning || note.meaning || builtIn?.meaning || "",
      meaningUrRo: custom?.meaningUrRo || builtIn?.meaningUrRo,
      urduMeaning: custom?.urduMeaning || builtIn?.urduMeaning,
      sindhiMeaning: custom?.sindhiMeaning || builtIn?.sindhiMeaning,
      scriptType: builtIn?.cefr || "IELTS",
      partOfSpeech: builtIn?.partOfSpeech || "Vocab",
      cefr: builtIn?.cefr,
      inCore2000: builtIn?.inCore2000 ?? false,
      coreId: builtIn?.coreId,
      coreRank: builtIn?.coreRank,
      count: 1,
      kanjiDetails: [],
    });
  }

  // 2. Extract high-value English words from passage sentences
  const stopWords = new Set([
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "of",
    "with", "from", "by", "is", "are", "was", "were", "be", "been", "it", "this",
    "that", "these", "those", "they", "their", "as", "not", "can", "will", "has",
    "have", "had", "we", "you", "he", "she", "his", "her", "its", "our", "all",
  ]);

  for (const sent of sentences) {
    const words = String(sent.jp || "").match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || [];
    for (const rawTok of words) {
      const lower = rawTok.toLowerCase();
      if (stopWords.has(lower) || lower.length < 3) continue;
      const custom = personalMap.get(lower);
      const builtIn = lookupBuiltInWord(rawTok);
      const head = (custom?.word || builtIn?.word || rawTok).toLowerCase();

      const existing = counts.get(head);
      if (existing) {
        existing.count = (existing.count || 1) + 1;
        continue;
      }

      if (custom) {
        counts.set(head, buildDictEntryFromCustom(custom));
      } else if (builtIn) {
        counts.set(head, { ...builtIn, count: 1 });
      }
    }
  }

  const sorted = Array.from(counts.values()).sort((a, b) => {
    const aRank = a.coreRank ?? 99999;
    const bRank = b.coreRank ?? 99999;
    if ((b.count || 0) !== (a.count || 0)) return (b.count || 0) - (a.count || 0);
    return aRank - bRank;
  });

  if (typeof personalDictOrLimit === "number" && personalDictOrLimit > 0) {
    return sorted.slice(0, personalDictOrLimit);
  }
  return sorted;
}
