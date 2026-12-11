import type { AnkiCard, AnkiDeckMeta } from "../types/anki";
import { ALL_GRAMMAR_RULES } from "./allGrammar";
import { CORE_2000_VOCAB } from "./core2000Vocab";
import { lookupBuiltInWord } from "./dokkaiDictionary";
import { DOKKAI_PASSAGE_LEXICON } from "./dokkaiPassageLexicon";
import { stripFuriganaBrackets } from "../utils/speech";

export const BUILTIN_ANKI_DECKS: AnkiDeckMeta[] = [
  {
    id: "core-2000",
    name: "Vocabulary 5000",
    description:
      "5,000 essential English & IELTS vocabulary words with IPA phonetics, CEFR levels (A1–C3), and Urdu/Sindhi meanings.",
    newPerDay: 20,
    reviewsPerDay: 200,
  },
  {
    id: "jlpt-n4",
    name: "IELTS Academic Lexicon",
    description:
      "High-value B2–C3 academic collocations, reading terms, and formal Essay & Reading vocabulary.",
    newPerDay: 20,
    reviewsPerDay: 150,
  },
  {
    id: "jlpt-n4-grammar",
    name: "Grammar B1–C3 (IELTS)",
    description:
      "Intermediate to Band 9 IELTS grammar structures with formation formulas, examples, and Urdu/Sindhi notes.",
    newPerDay: 15,
    reviewsPerDay: 120,
  },
  {
    id: "jlpt-n5-grammar",
    name: "Grammar A1–A2 (Foundation)",
    description:
      "Foundational A1–A2 English grammar structures with step-by-step patterns and everyday examples.",
    newPerDay: 15,
    reviewsPerDay: 120,
  },
  {
    id: "n4-vocab",
    name: "IELTS Reading Vocabulary",
    description:
      "Key academic vocabulary curated from English Academy IELTS Reading passages across science, society, and policy.",
    newPerDay: 20,
    reviewsPerDay: 200,
  },
];

let cachedBuiltInByDeck: Record<string, AnkiCard[]> | null = null;
let cachedAllBuiltIn: AnkiCard[] | null = null;

function parseCoreMeta(meta: string): { ipa: string; pos: string; cefr: string } {
  const parts = String(meta || "")
    .split("·")
    .map((p) => p.trim())
    .filter(Boolean);
  const ipa = parts[0] || "";
  const pos = parts[1] || "Word";
  const cefr = parts[2] || "B1";
  return { ipa, pos, cefr };
}

function buildCore2000Cards(): AnkiCard[] {
  return CORE_2000_VOCAB.map(([num, word, meta, meaning]) => {
    const parsed = parseCoreMeta(meta);
    const dictHit = lookupBuiltInWord(word);

    return {
      id: `core2000-${num}`,
      deckId: "core-2000",
      front: word,
      reading: parsed.ipa || meta || word,
      romaji: `${parsed.pos} · ${parsed.cefr}`,
      meaning: meaning || dictHit?.meaning || word,
      romanUrduMeaning: dictHit?.meaningUrRo,
      urduMeaning: dictHit?.urduMeaning,
      sindhiMeaning: dictHit?.sindhiMeaning,
      pos: `${parsed.pos} · #${num}`,
      jlpt: parsed.cefr,
    };
  });
}

function buildAcademicLexiconCards(): AnkiCard[] {
  const seen = new Set<string>();
  const cards: AnkiCard[] = [];

  for (let i = 0; i < CORE_2000_VOCAB.length; i += 1) {
    const [num, word, meta, meaning] = CORE_2000_VOCAB[i];
    const parsed = parseCoreMeta(meta);
    if (!["B2", "C1", "C2", "C3"].includes(parsed.cefr)) continue;
    const key = word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const dictHit = lookupBuiltInWord(word);
    cards.push({
      id: `ielts-acad-${num}`,
      deckId: "jlpt-n4",
      front: word,
      reading: parsed.ipa || meta,
      romaji: `${parsed.pos} · ${parsed.cefr}`,
      meaning,
      romanUrduMeaning: dictHit?.meaningUrRo,
      urduMeaning: dictHit?.urduMeaning,
      sindhiMeaning: dictHit?.sindhiMeaning,
      pos: `${parsed.pos} · ${parsed.cefr}`,
      jlpt: parsed.cefr,
    });
    if (cards.length >= 600) break;
  }

  return cards;
}

function buildGrammarCards(tier: "foundation" | "advanced", deckId: string): AnkiCard[] {
  const rules = ALL_GRAMMAR_RULES.filter((rule) =>
    tier === "foundation"
      ? rule.level === "A1" || rule.level === "A2"
      : rule.level === "B1" ||
        rule.level === "B2" ||
        rule.level === "C1" ||
        rule.level === "C2" ||
        rule.level === "C3"
  );

  return rules.map((rule) => {
    const ex = rule.examples[0];
    return {
      id: `grammar-${rule.id}`,
      deckId,
      front: rule.pattern,
      reading: rule.kana,
      romaji: rule.romaji,
      meaning: rule.meaning,
      explanation: [
        rule.meaningUrRo ? `Roman Urdu: ${rule.meaningUrRo}` : "",
        rule.explanation,
        rule.explanationUrRo ? `Rule Explanation (Roman Urdu): ${rule.explanationUrRo}` : "",
        rule.tipUrRo
          ? `Tip (Roman Urdu): ${rule.tipUrRo}`
          : rule.tip
            ? `Note: ${rule.tip}`
            : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
      romanUrduMeaning: rule.meaningUrRo,
      urduMeaning: undefined,
      sindhiMeaning: undefined,
      formation: rule.formation || rule.verbForm,
      exampleJp: ex ? stripFuriganaBrackets(ex.jp) : undefined,
      exampleRomaji: ex?.romaji,
      exampleEn: ex?.en,
      pos: `${rule.level} · ${rule.category}`,
      jlpt: rule.level,
    };
  });
}

function buildReadingVocabCards(): AnkiCard[] {
  const seen = new Set<string>();
  const cards: AnkiCard[] = [];

  for (let i = 0; i < DOKKAI_PASSAGE_LEXICON.length; i += 1) {
    const item = DOKKAI_PASSAGE_LEXICON[i];
    const key = item.w.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const dictHit = lookupBuiltInWord(item.w);
    cards.push({
      id: `reading-vocab-${i}`,
      deckId: "n4-vocab",
      front: item.w,
      reading: item.r,
      romaji: item.pos || "IELTS Reading",
      meaning: item.en,
      romanUrduMeaning: dictHit?.meaningUrRo,
      urduMeaning: item.ur,
      sindhiMeaning: item.sd,
      pos: item.pos || "Vocabulary",
      jlpt: "B2",
    });
  }
  return cards;
}

function ensureBuiltInCache(): Record<string, AnkiCard[]> {
  if (cachedBuiltInByDeck) return cachedBuiltInByDeck;
  cachedBuiltInByDeck = {
    "core-2000": buildCore2000Cards(),
    "jlpt-n4": buildAcademicLexiconCards(),
    "jlpt-n4-grammar": buildGrammarCards("advanced", "jlpt-n4-grammar"),
    "jlpt-n5-grammar": buildGrammarCards("foundation", "jlpt-n5-grammar"),
    "n4-vocab": buildReadingVocabCards(),
  };
  cachedAllBuiltIn = Object.values(cachedBuiltInByDeck).flat();
  return cachedBuiltInByDeck;
}

export function getBuiltInCardsByDeck(deckId: string): AnkiCard[] {
  const map = ensureBuiltInCache();
  return map[deckId] || [];
}

export function getAllBuiltInAnkiCards(): AnkiCard[] {
  ensureBuiltInCache();
  return cachedAllBuiltIn || [];
}
