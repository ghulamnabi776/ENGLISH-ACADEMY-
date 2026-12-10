import { ALL_GRAMMAR_RULES } from "../data/allGrammar";
import { DOKKAI_PASSAGES } from "../data/dokkaiStories";
import {
  tokenizeSentenceWithFurigana,
  type SentenceWordToken,
} from "../data/dokkaiTokenizer";
import { CHOUKAI_TRACKS } from "../data/studyContent";

export interface FullSentenceTranslation {
  en: string;
  ur?: string;
  sd?: string;
  isEmbedded: boolean;
}

interface CorpusEntry {
  en: string;
  ur?: string;
  sd?: string;
}

function normalizeLookupKey(raw: string): string {
  return String(raw || "")
    .replace(/\[[^\]]+\]/g, "")
    .replace(/[^\w\s'-]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function stripRubyOnly(raw: string): string {
  return String(raw || "").replace(/\[[^\]]+\]/g, "").trim();
}

const COMMON_ENGLISH_CORPUS: Array<[string, CorpusEntry]> = [
  [
    "welcome to the central university orientation session",
    {
      en: "Welcome to the central university orientation session.",
      ur: "سنٹرل یونیورسٹی کے تعارفی سیشن میں خوش آمدید۔",
      sd: "سينٽرل يونيورسٽي جي تعارفي سيشن ۾ خوش آمديد.",
    },
  ],
  [
    "today we will review library access, academic writing support, and seminar schedules",
    {
      en: "Today we will review library access, academic writing support, and seminar schedules.",
      ur: "آج ہم لائبریری تک رسائی، اکیڈمک رائٹنگ کی مدد، اور سیمینار کے اوقات کار کا جائزہ لیں گے۔",
      sd: "اڄ اسان لائبريري تائين رسائي، اڪيڊمڪ لکڻ جي مدد، ۽ سيمينار جي شيڊيول جو جائزو وٺنداسين.",
    },
  ],
  [
    "please check your student portal before friday afternoon if you wish to change workshops",
    {
      en: "Please check your student portal before Friday afternoon if you wish to change workshops.",
      ur: "اگر آپ ورکشاپ تبدیل کرنا چاہتے ہیں تو براہِ کرم جمعہ کی دوپہر سے پہلے اپنا اسٹوڈنٹ پورٹل چیک کر لیں۔",
      sd: "جيڪڏهن اوهان ورڪشاپ تبديل ڪرڻ چاهيو ٿا ته مهرباني ڪري جمعي جي منجهند کان اڳ پنهنجو شاگرد پورٽل چيڪ ڪريو.",
    },
  ],
  [
    "good morning",
    { en: "Good morning.", ur: "صبح بخیر۔", sd: "صبح بخير." },
  ],
  [
    "thank you very much",
    {
      en: "Thank you very much.",
      ur: "آپ کا بہت بہت شکریہ۔",
      sd: "اوهان جي تمام گهڻي مهرباني.",
    },
  ],
  [
    "could you repeat that please",
    {
      en: "Could you repeat that, please?",
      ur: "براہِ کرم کیا آپ وہ بات دہرا سکتے ہیں؟",
      sd: "مهرباني ڪري ڇا اوهان اها ڳالهه ورجائي سگهو ٿا؟",
    },
  ],
];

let cachedCorpusMap: Map<string, CorpusEntry> | null = null;

function getCorpusMap(): Map<string, CorpusEntry> {
  if (cachedCorpusMap) return cachedCorpusMap;
  const map = new Map<string, CorpusEntry>();

  for (const [text, entry] of COMMON_ENGLISH_CORPUS) {
    const key = normalizeLookupKey(text);
    if (key) map.set(key, entry);
  }

  for (const track of CHOUKAI_TRACKS) {
    const key = normalizeLookupKey(track.transcriptJp);
    if (key) {
      map.set(key, {
        en: track.en || track.transcriptJp,
        ur: track.ur,
        sd: track.sd,
      });
    }
  }

  for (const passage of DOKKAI_PASSAGES) {
    const allSentences = [
      ...(passage.sentences || []),
      ...(passage.pages ? passage.pages.flatMap((p) => p.sentences) : []),
    ];
    for (const sent of allSentences) {
      const key = normalizeLookupKey(sent.jp);
      if (key && (sent.en || sent.ur || sent.sd)) {
        map.set(key, {
          en: sent.en || sent.jp,
          ur: sent.ur,
          sd: sent.sd,
        });
      }
    }
  }

  for (const rule of ALL_GRAMMAR_RULES) {
    for (const ex of rule.examples) {
      const key = normalizeLookupKey(ex.jp);
      if (key && (ex.en || ex.ur || ex.sd)) {
        map.set(key, {
          en: ex.en || ex.jp,
          ur: ex.ur,
          sd: ex.sd,
        });
      }
    }
  }

  cachedCorpusMap = map;
  return map;
}

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "am", "be", "been", "being",
  "to", "of", "in", "on", "at", "by", "for", "with", "from", "and", "or",
  "but", "if", "so", "that", "this", "these", "those", "it", "its", "i",
  "you", "we", "they", "he", "she", "do", "does", "did", "have", "has",
  "had", "will", "would", "can", "could", "should", "may", "might", "as",
  "into", "not", "no", "yes", "up", "out", "about", "before", "after",
]);

function buildLexicalGlossFallback(
  cleanText: string,
  preTokens?: SentenceWordToken[]
): { en: string; ur?: string; sd?: string } {
  const tokens =
    preTokens && preTokens.length > 0
      ? preTokens
      : tokenizeSentenceWithFurigana(cleanText);

  const keyNotesEn: string[] = [];
  const keyNotesUr: string[] = [];
  const keyNotesSd: string[] = [];
  const seen = new Set<string>();

  for (const tok of tokens) {
    if (tok.isPunctuation) continue;
    const lower = tok.surface.toLowerCase();
    if (STOP_WORDS.has(lower) || seen.has(lower)) continue;
    seen.add(lower);

    const entry = tok.entry;
    if (!entry) continue;

    if (entry.meaning && keyNotesEn.length < 4) {
      keyNotesEn.push(`${entry.word} (${entry.meaning})`);
    }
    if (entry.urduMeaning && keyNotesUr.length < 4) {
      keyNotesUr.push(`${entry.word}: ${entry.urduMeaning}`);
    }
    if (entry.sindhiMeaning && keyNotesSd.length < 4) {
      keyNotesSd.push(`${entry.word}: ${entry.sindhiMeaning}`);
    }
  }

  return {
    en: keyNotesEn.length ? `Key vocab: ${keyNotesEn.join(" · ")}` : cleanText,
    ur: keyNotesUr.length ? keyNotesUr.join(" · ") : undefined,
    sd: keyNotesSd.length ? keyNotesSd.join(" · ") : undefined,
  };
}

/**
 * Generates contextual glosses & Urdu/Sindhi translations for an English listening cue.
 * Function name kept for compatibility with subtitleAnalyzer.
 */
export function translateFullJapaneseSubtitle(
  englishCueText: string,
  preTokens?: SentenceWordToken[],
  embedded?: { en?: string; ur?: string; sd?: string }
): FullSentenceTranslation {
  const cleanFull = stripRubyOnly(englishCueText);
  const embeddedEn = embedded?.en?.trim();
  const embeddedUr = embedded?.ur?.trim();
  const embeddedSd = embedded?.sd?.trim();
  const hasAnyEmbedded = Boolean(embeddedEn || embeddedUr || embeddedSd);

  if (embeddedEn && embeddedUr && embeddedSd) {
    return {
      en: embeddedEn,
      ur: embeddedUr,
      sd: embeddedSd,
      isEmbedded: true,
    };
  }

  if (!cleanFull) {
    return {
      en: embeddedEn || "",
      ur: embeddedUr || undefined,
      sd: embeddedSd || undefined,
      isEmbedded: hasAnyEmbedded,
    };
  }

  const corpus = getCorpusMap();
  const fullKey = normalizeLookupKey(cleanFull);
  const exactHit = corpus.get(fullKey);

  if (exactHit) {
    return {
      en: embeddedEn || exactHit.en,
      ur: embeddedUr || exactHit.ur,
      sd: embeddedSd || exactHit.sd,
      isEmbedded: hasAnyEmbedded,
    };
  }

  const gloss = buildLexicalGlossFallback(cleanFull, preTokens);
  return {
    en: embeddedEn || gloss.en,
    ur: embeddedUr || gloss.ur,
    sd: embeddedSd || gloss.sd,
    isEmbedded: hasAnyEmbedded,
  };
}
