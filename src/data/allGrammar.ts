import type { EnrichedGrammarRule } from "../types/grammar";
import { ENGLISH_GRAMMAR_A1_A2 } from "./englishGrammarA1A2";
import { ENGLISH_GRAMMAR_A1_A2_EXTRA } from "./englishGrammarA1A2Extra";
import { ENGLISH_GRAMMAR_B1_B2 } from "./englishGrammarB1B2";
import { ENGLISH_GRAMMAR_B1_B2_EXTRA } from "./englishGrammarB1B2Extra";
import { ENGLISH_GRAMMAR_C1_C3 } from "./englishGrammarC1C3";
import { ENGLISH_GRAMMAR_C1_C3_EXTRA } from "./englishGrammarC1C3Extra";
import { ENGLISH_GRAMMAR_COMPENDIUM } from "./englishGrammarCompendium";
import { ENGLISH_GRAMMAR_COMPLETE_PART1 } from "./englishGrammarCompletePart1";
import { ENGLISH_GRAMMAR_COMPLETE_PART2 } from "./englishGrammarCompletePart2";
import { ENGLISH_GRAMMAR_COMPLETE_PART3 } from "./englishGrammarCompletePart3";
import { GRAMMAR_ROMAN_URDU_PART1 } from "./grammarRomanUrduPart1";
import { GRAMMAR_ROMAN_URDU_PART2 } from "./grammarRomanUrduPart2";

const GRAMMAR_ROMAN_URDU = {
  ...GRAMMAR_ROMAN_URDU_PART1,
  ...GRAMMAR_ROMAN_URDU_PART2,
};

const LEVEL_RANK: Record<string, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
  C3: 7,
};

const COMBINED_RAW: EnrichedGrammarRule[] = [
  ...ENGLISH_GRAMMAR_A1_A2,
  ...ENGLISH_GRAMMAR_A1_A2_EXTRA,
  ...ENGLISH_GRAMMAR_B1_B2,
  ...ENGLISH_GRAMMAR_B1_B2_EXTRA,
  ...ENGLISH_GRAMMAR_C1_C3,
  ...ENGLISH_GRAMMAR_C1_C3_EXTRA,
  ...ENGLISH_GRAMMAR_COMPENDIUM,
  ...ENGLISH_GRAMMAR_COMPLETE_PART1,
  ...ENGLISH_GRAMMAR_COMPLETE_PART2,
  ...ENGLISH_GRAMMAR_COMPLETE_PART3,
].sort((a, b) => {
  const ra = LEVEL_RANK[a.level] ?? 99;
  const rb = LEVEL_RANK[b.level] ?? 99;
  if (ra !== rb) return ra - rb;
  return a.lessonNumber - b.lessonNumber;
});

// Re-number sequentially 1..N per sorted CEFR order and enrich with Roman Urdu
export const ALL_GRAMMAR_RULES: EnrichedGrammarRule[] = COMBINED_RAW.map(
  (rule, idx) => {
    const ro = GRAMMAR_ROMAN_URDU[rule.id];
    return {
      ...rule,
      lessonNumber: idx + 1,
      meaningUrRo: rule.meaningUrRo || ro?.meaningUrRo,
      explanationUrRo: rule.explanationUrRo || ro?.explanationUrRo,
      tipUrRo: rule.tipUrRo || ro?.tipUrRo,
    };
  }
);

// Backward-compatible level slice exports for Anki decks and secondary consumers
export const ENRICHED_N5_RULES: EnrichedGrammarRule[] =
  ALL_GRAMMAR_RULES.filter((r) => r.level === "A1" || r.level === "A2");

export const ENRICHED_N4_RULES: EnrichedGrammarRule[] =
  ALL_GRAMMAR_RULES.filter((r) => r.level !== "A1" && r.level !== "A2");

export const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "C3"] as const;

export const GRAMMAR_CATEGORIES: string[] = [
  "Tenses & Aspect",
  "Nouns & Determiners",
  "Pronouns & Agreement",
  "Prepositions & Connectors",
  "Adjectives & Modifiers",
  "Conditionals",
  "Modals & Politeness",
  "Verb Patterns",
  "Voice (Passive & Causative)",
  "Clauses & Complex Syntax",
  "Reported Speech & Mood",
  "Questions & Punctuation",
  "Focus & Inversion",
  "Academic Style & Cohesion",
];

