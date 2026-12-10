import { ALL_GRAMMAR_RULES } from "../data/allGrammar";
import {
  tokenizeSentenceWithFurigana,
  type SentenceWordToken,
} from "../data/dokkaiTokenizer";
import type { CefrLevel, EnrichedGrammarRule } from "../types/grammar";
import type { PersonalDictWord } from "./dokkaiStorage";
import { translateFullJapaneseSubtitle } from "./japaneseSentenceTranslator";

export interface SubtitleCueInput {
  id: number;
  start: number;
  end: number;
  text: string;
  rawCueText?: string;
  translation?: string;
  translationUr?: string;
  translationSd?: string;
}

export interface TimedSubtitleWord {
  index: number;
  token: SentenceWordToken;
  start: number;
  end: number;
}

export interface SubtitleLineTranslation {
  en: string;
  ur?: string;
  sd?: string;
  isEmbedded: boolean;
}

export interface SubtitleVocabOccurrence {
  cueId: number;
  start: number;
  text: string;
}

export interface SubtitleVocabItem {
  key: string;
  word: string;
  surfaceSample: string;
  reading: string;
  romaji: string;
  pos: string;
  meaning: string;
  meaningUrRo?: string;
  urduMeaning?: string;
  sindhiMeaning?: string;
  isGrammarPart: boolean;
  count: number;
  occurrences: SubtitleVocabOccurrence[];
  token: SentenceWordToken;
}

export interface GrammarCueMatch {
  cueId: number;
  start: number;
  text: string;
  matchedText: string;
}

export interface DetectedSubtitleGrammar {
  rule: EnrichedGrammarRule;
  matches: GrammarCueMatch[];
}

export interface CueGrammarPattern {
  ruleId: string;
  pattern: string;
  level: CefrLevel | "N5" | "N4" | "N3";
  matchedText: string;
  purpose: string;
  purposeUr?: string;
  purposeSd?: string;
}

export interface AnalyzedSubtitleSession {
  tokenizedByCueId: Map<number, SentenceWordToken[]>;
  timedWordsByCueId: Map<number, TimedSubtitleWord[]>;
  lineTranslationByCueId: Map<number, SubtitleLineTranslation>;
  vocabulary: SubtitleVocabItem[];
  grammarPatterns: DetectedSubtitleGrammar[];
  grammarByCueId: Map<number, CueGrammarPattern[]>;
}

const GRAMMAR_POS_SET = new Set([
  "Article",
  "Determiner",
  "Preposition",
  "Conjunction",
  "Pronoun",
  "Auxiliary",
  "Modal",
  "Particle",
  "Grammar",
]);

const ENGLISH_FUNCTION_WORDS = new Set([
  "a", "an", "the", "am", "is", "are", "was", "were", "be", "been", "being",
  "do", "does", "did", "have", "has", "had", "will", "would", "can", "could",
  "shall", "should", "may", "might", "must", "to", "of", "in", "on", "at",
  "by", "for", "with", "from", "about", "into", "through", "during", "before",
  "after", "above", "below", "between", "under", "and", "or", "but", "if",
  "so", "yet", "nor", "because", "although", "though", "while", "when",
  "where", "that", "which", "who", "whom", "whose", "this", "these", "those",
  "i", "me", "my", "you", "your", "he", "him", "his", "she", "her", "it",
  "its", "we", "us", "our", "they", "them", "their", "not", "there", "here",
]);

function stripBrackets(text: string): string {
  return String(text || "").replace(/\[[^\]]+\]/g, "");
}

function parseInlineTimestampSec(ts: string): number | null {
  const clean = ts.trim().replace(",", ".");
  const parts = clean.split(":");
  if (parts.length === 3) {
    const h = Number(parts[0]);
    const m = Number(parts[1]);
    const s = Number(parts[2]);
    if (Number.isFinite(h) && Number.isFinite(m) && Number.isFinite(s)) {
      return h * 3600 + m * 60 + s;
    }
  } else if (parts.length === 2) {
    const m = Number(parts[0]);
    const s = Number(parts[1]);
    if (Number.isFinite(m) && Number.isFinite(s)) {
      return m * 60 + s;
    }
  }
  return null;
}

interface TimedTextSpan {
  text: string;
  start: number;
  end: number;
}

function extractInlineTimedSpans(
  rawCueText: string | undefined,
  cueStart: number,
  cueEnd: number
): TimedTextSpan[] | null {
  if (!rawCueText || !/<\d{1,2}:\d{2}/.test(rawCueText)) return null;

  const tagRe = /<([^>]+)>/g;
  const spans: TimedTextSpan[] = [];
  let cursor = 0;
  let currentStart = cueStart;
  let foundTimestamp = false;
  let buffer = "";

  let match: RegExpExecArray | null;
  while ((match = tagRe.exec(rawCueText)) !== null) {
    buffer += rawCueText.slice(cursor, match.index);
    cursor = match.index + match[0].length;

    const inner = match[1].trim();
    if (/^(?:\d{1,2}:)?\d{2}:\d{2}[.,]\d{1,3}$/.test(inner)) {
      const ts = parseInlineTimestampSec(inner);
      if (ts !== null) {
        foundTimestamp = true;
        const clampedTs = Math.max(currentStart, Math.min(cueEnd, ts));
        if (buffer) {
          spans.push({
            text: buffer,
            start: currentStart,
            end: Math.max(currentStart + 0.05, clampedTs),
          });
          buffer = "";
        }
        currentStart = clampedTs;
      }
    }
  }

  if (!foundTimestamp) return null;
  buffer += rawCueText.slice(cursor);
  if (buffer) {
    spans.push({
      text: buffer,
      start: currentStart,
      end: Math.max(currentStart + 0.05, cueEnd),
    });
  }

  return spans.length ? spans : null;
}

function computeWordTimingsForCue(
  cue: SubtitleCueInput,
  tokens: SentenceWordToken[]
): TimedSubtitleWord[] {
  const totalDur = Math.max(0.4, cue.end - cue.start);
  const wordIndices: number[] = [];
  const wordWeights: number[] = [];

  tokens.forEach((tok, idx) => {
    if (tok.isPunctuation) return;
    wordIndices.push(idx);
    const len = Math.max(1, tok.surface.length);
    wordWeights.push(Math.max(1, len));
  });

  if (!wordIndices.length) return [];

  const timedSpans = extractInlineTimedSpans(cue.rawCueText, cue.start, cue.end);
  if (timedSpans && timedSpans.length > 0) {
    const cleanWordSpans: Array<{ text: string; start: number; end: number }> = [];
    for (const sp of timedSpans) {
      const cleanSeg = sp.text.replace(/\[[^\]]+\]/g, "").replace(/\s+/g, "");
      if (!cleanSeg) continue;
      cleanWordSpans.push({ text: cleanSeg, start: sp.start, end: sp.end });
    }

    if (cleanWordSpans.length > 0) {
      const result: TimedSubtitleWord[] = [];
      let spanIdx = 0;
      for (let i = 0; i < wordIndices.length; i += 1) {
        const idx = wordIndices[i];
        const sp =
          cleanWordSpans[Math.min(spanIdx, cleanWordSpans.length - 1)];
        const ratioStart =
          cue.start + (i / wordIndices.length) * totalDur;
        const ratioEnd =
          cue.start + ((i + 1) / wordIndices.length) * totalDur;
        result.push({
          index: idx,
          token: tokens[idx],
          start: sp ? sp.start : ratioStart,
          end: sp ? sp.end : ratioEnd,
        });
        if (spanIdx < cleanWordSpans.length - 1) spanIdx += 1;
      }
      return result;
    }
  }

  const sumWeights = wordWeights.reduce((acc, w) => acc + w, 0) || 1;
  let cursor = cue.start;
  return wordIndices.map((idx, pos) => {
    const share = (wordWeights[pos] / sumWeights) * totalDur;
    const start = cursor;
    const end =
      pos === wordIndices.length - 1
        ? cue.end
        : Math.min(cue.end, start + share);
    cursor = end;
    return {
      index: idx,
      token: tokens[idx],
      start,
      end,
    };
  });
}

export function summarizeBriefPurpose(raw: string): string {
  const clean = String(raw || "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const firstSentence = clean.split(/(?<=[.!?؟۔])\s+/)[0] || clean;
  if (firstSentence.length <= 135) return firstSentence;
  return `${firstSentence.slice(0, 132).trimEnd()}...`;
}

function formatCompactGrammarPattern(rule: EnrichedGrammarRule): string {
  return rule.pattern.trim();
}

function buildLineTranslation(
  cue: SubtitleCueInput,
  tokens: SentenceWordToken[]
): SubtitleLineTranslation {
  const res = translateFullJapaneseSubtitle(cue.text, tokens, {
    en: cue.translation,
    ur: cue.translationUr,
    sd: cue.translationSd,
  });

  return {
    en: res.en,
    ur: res.ur,
    sd: res.sd,
    isEmbedded: res.isEmbedded,
  };
}

interface GrammarPatternMatcher {
  ruleId: string;
  tier?: "rich" | "core" | "particle";
  patterns: RegExp[];
  excludeMatch?: (match: string, before: string) => boolean;
}

const GRAMMAR_MATCHERS: GrammarPatternMatcher[] = [
  // C3
  {
    ruleId: "c3-01-were-it-not-for",
    tier: "rich",
    patterns: [/\b(?:Were|Had) it not (?:been )?for\b/i, /\bBut for [A-Za-z]/],
  },
  {
    ruleId: "c3-02-thematic-progression-fronting",
    tier: "rich",
    patterns: [/\b(?:Central|Paramount|Crucial|Equally concerning) (?:to|among) [^\.,;]+\b/i],
  },
  {
    ruleId: "c3-03-double-passive-complex-raising",
    tier: "rich",
    patterns: [/\b(?:is|are|was|were) (?:thought|deemed|believed|estimated|appears|seems) to (?:have been|have|be [a-z]+ing)\b/i],
  },
  {
    ruleId: "c3-04-precision-hedging-concessive-pairs",
    tier: "rich",
    patterns: [/\b(?:Granted that|Be that as it may|Inasmuch as|however stringently)\b/i],
  },

  // C2
  {
    ruleId: "c2-01-literary-emphatic-inversion",
    tier: "rich",
    patterns: [/\bNo sooner had\b/i, /\b(?:Hardly|Scarcely|Barely) had\b/i, /\bSo [a-z]+ (?:was|were|have|has|is|are)\b/i],
  },
  {
    ruleId: "c2-02-mandative-subjunctive",
    tier: "rich",
    patterns: [/\b(?:imperative|vital|essential|crucial|recommended|urged) that\b/i, /\blest\b/i],
  },
  {
    ruleId: "c2-03-discourse-markers-nuance",
    tier: "rich",
    patterns: [/\b(?:albeit|notwithstanding|conversely)\b/i],
  },

  // C1
  {
    ruleId: "c1-01-negative-inversion",
    tier: "rich",
    patterns: [/\b(?:Not only (?:do|does|did|have|has|is|are)|Rarely (?:have|has|do|did)|Seldom (?:have|has|do)|Never (?:have|has|did)|Under no circumstances)\b/i],
  },
  {
    ruleId: "c1-02-inverted-conditionals",
    tier: "rich",
    patterns: [/\b(?:Should any|Should you|Were [a-z]+ to|Had [a-z]+ (?:not )?been)\b/i],
  },
  {
    ruleId: "c1-03-nominalization",
    tier: "rich",
    patterns: [/\bThe (?:rapid |steady |widespread )?(?:expansion|consumption|implementation|adoption|failure|growth|decline) of\b/i],
  },
  {
    ruleId: "c1-04-prepositional-relatives",
    tier: "rich",
    patterns: [/\b(?:in|by|at|through|to|under|from) (?:which|whom)\b/i],
  },
  {
    ruleId: "c1-05-ellipsis-substitution",
    tier: "rich",
    patterns: [/\b(?:than that of|than those of|surpassed those in|do so|did so)\b/i],
  },

  // B2
  {
    ruleId: "b2-01-third-mixed-conditionals",
    tier: "rich",
    patterns: [/\bwould have [a-z]+(?:ed|en)\b/i, /\bif [A-Za-z]+ had\b/i],
  },
  {
    ruleId: "b2-02-concession-clauses",
    tier: "rich",
    patterns: [/\b(?:although|even though|despite|in spite of|whereas|rather than)\b/i],
  },
  {
    ruleId: "b2-03-participle-clauses",
    tier: "rich",
    patterns: [/\bHaving [a-z]+(?:ed|en)\b/i, /^(?:Driven|Faced|Equipped|Located) by\b/i],
  },
  {
    ruleId: "b2-04-modal-perfects",
    tier: "rich",
    patterns: [/\b(?:must|might|may|could|should|cannot) have [a-z]+\b/i],
  },
  {
    ruleId: "b2-05-cleft-sentences",
    tier: "rich",
    patterns: [/\bIt (?:is|was) [^.]{2,35} (?:that|who)\b/i, /\bWhat [^.]{2,35} (?:is|was)\b/i],
  },
  {
    ruleId: "b2-06-passive-reporting",
    tier: "rich",
    patterns: [/\bIt is (?:widely )?(?:believed|estimated|thought|reported|known) that\b/i],
  },

  // B1
  {
    ruleId: "b1-01-present-perfect-continuous",
    tier: "rich",
    patterns: [/\b(?:have|has|'ve|'s) been [a-z]+ing\b/i],
  },
  {
    ruleId: "b1-02-past-perfect",
    tier: "rich",
    patterns: [/\bhad [a-z]+(?:ed|en)\b/i],
  },
  {
    ruleId: "b1-03-second-conditional",
    tier: "rich",
    patterns: [/\bif [A-Za-z]+ (?:were|had|lived|studied)\b/i, /\bwould [a-z]+\b/i],
  },
  {
    ruleId: "b1-04-passive-voice",
    tier: "core",
    patterns: [/\b(?:is|are|was|were|been|be) (?:billed|included|delayed|removed|read|held|built|created|made|designed|published|sent|conducted)\b/i],
  },
  {
    ruleId: "b1-05-reported-speech",
    tier: "core",
    patterns: [/\b(?:said|told|explained|mentioned|noted|reported) that\b/i],
  },
  {
    ruleId: "b1-06-defining-nondefining-relative",
    tier: "core",
    patterns: [/\b(?:which|who|that|where) [a-z]+\b/i],
  },
  {
    ruleId: "b1-07-modal-deduction",
    tier: "core",
    patterns: [/\b(?:may|might|could|must) (?:be|borrow|assist|compare)\b/i],
  },
  {
    ruleId: "b1-08-causative-have-get",
    tier: "core",
    patterns: [/\b(?:have|has|had|get|got) [a-z]+ [a-z]+(?:ed|en)\b/i],
  },

  // A2
  {
    ruleId: "a2-01-present-perfect-basics",
    tier: "core",
    patterns: [/\b(?:have|has|'ve) (?:had|narrowed|shifted|become|pushed|seen|done|been|worked|visited)\b/i],
  },
  {
    ruleId: "a2-02-past-continuous-vs-simple",
    tier: "core",
    patterns: [/\b(?:was|were) [a-z]+ing\b/i],
  },
  {
    ruleId: "a2-03-zero-first-conditionals",
    tier: "core",
    patterns: [/\bif you [a-z]+\b/i, /\bunless [a-z]+\b/i],
  },
  {
    ruleId: "a2-04-modal-obligation",
    tier: "core",
    patterns: [/\b(?:must|have to|has to|should|cannot|can't)\b/i],
  },
  {
    ruleId: "a2-05-gerunds-vs-infinitives",
    tier: "core",
    patterns: [/\b(?:wish|want|need|plan|hope|decide|seem|like|would like) to [a-z]+\b/i],
  },
  {
    ruleId: "a2-06-used-to",
    tier: "core",
    patterns: [/\bused to [a-z]+\b/i],
  },
  {
    ruleId: "a2-08-too-enough-so-such",
    tier: "core",
    patterns: [/\b(?:too [a-z]+ to|enough to|so [a-z]+ that|such a)\b/i],
  },

  // A1
  {
    ruleId: "a1-03-present-continuous",
    tier: "core",
    patterns: [/\b(?:am|is|are|'m|'re|'s) [a-z]+ing\b/i],
  },
  {
    ruleId: "a1-08-comparatives-superlatives",
    tier: "core",
    patterns: [/\b(?:more [a-z]+ than|faster than|better|higher|largest|most [a-z]+)\b/i],
  },
  {
    ruleId: "a1-09-can-going-to",
    tier: "core",
    patterns: [/\b(?:can|could you|will|going to)\b/i],
  },
  {
    ruleId: "a1-06-prepositions-time-place",
    tier: "particle",
    patterns: [/\b(?:on|in|at|from|before|since|for) (?:Monday|Tuesday|Wednesday|Thursday|Friday|Platform \d+|[0-9]{1,2}:[0-9]{2}|the [a-z]+)\b/i],
  },
  {
    ruleId: "a1-01-be-verb",
    tier: "particle",
    patterns: [/\b(?:am|is|are|'m|'re)\b/i],
  },
  {
    ruleId: "a1-04-articles",
    tier: "particle",
    patterns: [/\b(?:the|an|a) [a-z]{3,}\b/i],
  },
];

const RULES_BY_ID = new Map<string, EnrichedGrammarRule>(
  ALL_GRAMMAR_RULES.map((rule) => [rule.id, rule])
);

function findGrammarSnippet(
  cleanText: string,
  matcher: GrammarPatternMatcher
): string | null {
  for (const re of matcher.patterns) {
    if (!matcher.excludeMatch) {
      const m = cleanText.match(re);
      if (m && m[0]) return m[0].trim();
      continue;
    }
    const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
    const globalRe = new RegExp(re.source, flags);
    let m: RegExpExecArray | null;
    while ((m = globalRe.exec(cleanText)) !== null) {
      if (!m[0]) {
        globalRe.lastIndex += 1;
        continue;
      }
      const before = cleanText.slice(0, m.index);
      if (!matcher.excludeMatch(m[0], before)) {
        return m[0].trim();
      }
    }
  }
  return null;
}

export function analyzeSubtitleSession(
  cues: SubtitleCueInput[],
  personalDict: PersonalDictWord[] = []
): AnalyzedSubtitleSession {
  const tokenizedByCueId = new Map<number, SentenceWordToken[]>();
  const timedWordsByCueId = new Map<number, TimedSubtitleWord[]>();
  const lineTranslationByCueId = new Map<number, SubtitleLineTranslation>();
  const vocabMap = new Map<string, SubtitleVocabItem>();
  const grammarMatchesByRuleId = new Map<string, GrammarCueMatch[]>();
  const grammarByCueId = new Map<number, CueGrammarPattern[]>();

  for (const cue of cues) {
    const cleanText = stripBrackets(cue.text).trim();
    if (!cleanText) {
      tokenizedByCueId.set(cue.id, []);
      timedWordsByCueId.set(cue.id, []);
      grammarByCueId.set(cue.id, []);
      lineTranslationByCueId.set(cue.id, {
        en: cue.translation?.trim() || "",
        ur: cue.translationUr?.trim() || undefined,
        sd: cue.translationSd?.trim() || undefined,
        isEmbedded: Boolean(
          cue.translation?.trim() ||
            cue.translationUr?.trim() ||
            cue.translationSd?.trim()
        ),
      });
      continue;
    }

    const tokens = tokenizeSentenceWithFurigana(cue.text, [], personalDict);
    tokenizedByCueId.set(cue.id, tokens);
    timedWordsByCueId.set(cue.id, computeWordTimingsForCue(cue, tokens));
    lineTranslationByCueId.set(cue.id, buildLineTranslation(cue, tokens));

    for (const tok of tokens) {
      if (tok.isPunctuation) continue;
      const baseWord = (
        tok.entry?.word ||
        tok.matchedBaseWord ||
        tok.surface
      ).trim();
      if (!baseWord) continue;

      const pos =
        tok.partOfSpeech ||
        (tok.entry ? tok.entry.scriptType : "Word");
      const isGrammarPart =
        GRAMMAR_POS_SET.has(pos) ||
        ENGLISH_FUNCTION_WORDS.has(baseWord.toLowerCase());

      const existing = vocabMap.get(baseWord.toLowerCase());
      if (existing) {
        existing.count += 1;
        if (
          existing.occurrences.length < 5 &&
          !existing.occurrences.some((occ) => occ.cueId === cue.id)
        ) {
          existing.occurrences.push({
            cueId: cue.id,
            start: cue.start,
            text: cleanText,
          });
        }
      } else {
        vocabMap.set(baseWord.toLowerCase(), {
          key: baseWord.toLowerCase(),
          word: baseWord,
          surfaceSample: tok.surface,
          reading: tok.entry?.reading || tok.reading || tok.surface,
          romaji: tok.entry?.romaji || tok.romaji || "",
          pos,
          meaning: tok.entry?.meaning || "",
          meaningUrRo: tok.entry?.meaningUrRo,
          urduMeaning: tok.entry?.urduMeaning,
          sindhiMeaning: tok.entry?.sindhiMeaning,
          isGrammarPart,
          count: 1,
          occurrences: [
            {
              cueId: cue.id,
              start: cue.start,
              text: cleanText,
            },
          ],
          token: tok,
        });
      }
    }

    const cueRichMatches: CueGrammarPattern[] = [];
    const cueCoreMatches: CueGrammarPattern[] = [];
    const cueParticleMatches: CueGrammarPattern[] = [];
    const seenPatternLabels = new Set<string>();

    for (const matcher of GRAMMAR_MATCHERS) {
      const rule = RULES_BY_ID.get(matcher.ruleId);
      if (!rule) continue;
      const patternLabel = formatCompactGrammarPattern(rule);
      if (!patternLabel) continue;

      const matchedSnippet = findGrammarSnippet(cleanText, matcher);
      if (!matchedSnippet) continue;

      const tier = matcher.tier || "rich";
      if (tier !== "particle") {
        const list = grammarMatchesByRuleId.get(rule.id) || [];
        if (!list.some((item) => item.cueId === cue.id)) {
          list.push({
            cueId: cue.id,
            start: cue.start,
            text: cleanText,
            matchedText: matchedSnippet,
          });
          grammarMatchesByRuleId.set(rule.id, list);
        }
      }

      if (!seenPatternLabels.has(patternLabel)) {
        seenPatternLabels.add(patternLabel);
        const rawPurpose = rule.explanation || rule.meaning || patternLabel;
        const rawPurposeUr = rule.explanationUr || rule.meaningUr || undefined;
        const rawPurposeSd = rule.explanationSd || rule.meaningSd || undefined;
        const cueItem: CueGrammarPattern = {
          ruleId: matcher.ruleId,
          pattern: patternLabel,
          level: rule.level || "A2",
          matchedText: matchedSnippet,
          purpose: summarizeBriefPurpose(rawPurpose),
          purposeUr: rawPurposeUr ? summarizeBriefPurpose(rawPurposeUr) : undefined,
          purposeSd: rawPurposeSd ? summarizeBriefPurpose(rawPurposeSd) : undefined,
        };
        if (tier === "rich") cueRichMatches.push(cueItem);
        else if (tier === "core") cueCoreMatches.push(cueItem);
        else cueParticleMatches.push(cueItem);
      }
    }

    const cueCombined =
      cueRichMatches.length > 0
        ? [...cueRichMatches, ...cueCoreMatches].slice(0, 4)
        : cueCoreMatches.length > 0
        ? [...cueCoreMatches, ...cueParticleMatches].slice(0, 3)
        : cueParticleMatches.slice(0, 2);
    grammarByCueId.set(cue.id, cueCombined);
  }

  const vocabulary = Array.from(vocabMap.values()).sort((a, b) => {
    if (a.isGrammarPart !== b.isGrammarPart) {
      return a.isGrammarPart ? 1 : -1;
    }
    if (b.count !== a.count) return b.count - a.count;
    return 0;
  });

  const grammarPatterns: DetectedSubtitleGrammar[] = [];
  for (const [ruleId, matches] of grammarMatchesByRuleId.entries()) {
    const rule = RULES_BY_ID.get(ruleId);
    if (!rule) continue;
    grammarPatterns.push({ rule, matches });
  }
  grammarPatterns.sort((a, b) => b.matches.length - a.matches.length);

  return {
    tokenizedByCueId,
    timedWordsByCueId,
    lineTranslationByCueId,
    vocabulary,
    grammarPatterns,
    grammarByCueId,
  };
}
