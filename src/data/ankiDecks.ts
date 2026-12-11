import type { AnkiCard, AnkiDeckMeta } from "../types/anki";
import { CORE_2000_VOCAB } from "./core2000Vocab";
import { lookupBuiltInWord } from "./dokkaiDictionary";
import { VOCAB_EXAMPLES_BY_ID } from "./vocabExamplesMap";
import {
  VOCAB_ROMAN_URDU_BY_ID,
  VOCAB_ROMAN_URDU_BY_WORD,
} from "./vocabRomanUrduMap";

export const BUILTIN_ANKI_DECKS: AnkiDeckMeta[] = [
  {
    id: "core-2000",
    name: "5000 Core",
    description:
      "All 5,000 daily-life & IELTS (A2–C3) vocabulary words with IPA phonetics, example sentences, and Roman Urdu meanings.",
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
    const romanUrdu =
      VOCAB_ROMAN_URDU_BY_ID[num] ||
      VOCAB_ROMAN_URDU_BY_WORD[word.toLowerCase()] ||
      dictHit?.meaningUrRo;

    return {
      id: `core2000-${num}`,
      deckId: "core-2000",
      front: word,
      reading: parsed.ipa || meta || word,
      romaji: `${parsed.pos} · ${parsed.cefr}`,
      meaning: meaning || dictHit?.meaning || word,
      romanUrduMeaning: romanUrdu,
      exampleEn: VOCAB_EXAMPLES_BY_ID[num],
      pos: `${parsed.pos} · #${num}`,
      jlpt: parsed.cefr,
    };
  });
}

function ensureBuiltInCache(): Record<string, AnkiCard[]> {
  if (cachedBuiltInByDeck) return cachedBuiltInByDeck;
  const coreCards = buildCore2000Cards();
  cachedBuiltInByDeck = {
    "core-2000": coreCards,
  };
  cachedAllBuiltIn = coreCards;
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
