import type { DokkaiVocabNote } from "../types/studio";
import type { PersonalDictWord } from "../utils/dokkaiStorage";
import { readCachedOnlineWord } from "../utils/onlineWordCache";
import { stripFuriganaBrackets } from "../utils/speech";
import {
  buildDictEntryFromCustom,
  lookupBuiltInWord,
  type PassageDictEntry,
} from "./dokkaiDictionary";

export interface SentenceWordToken {
  surface: string;
  rawJp: string;
  reading: string;
  romaji: string;
  isKanjiWord: boolean;
  isPunctuation: boolean;
  entry?: PassageDictEntry;
  partOfSpeech?: string;
  matchedBaseWord?: string;
}

const WORD_OR_SEGMENT_RE =
  /([A-Za-z]+(?:['’-][A-Za-z]+)*|\d+(?:[.,]\d+)*|\s+|[^\sA-Za-z0-9]+)/g;
const ENGLISH_WORD_RE = /^[A-Za-z]+(?:['’-][A-Za-z]+)*$/;

export function tokenizeSentenceWithFurigana(
  rawText: string,
  vocabNotes: DokkaiVocabNote[] = [],
  personalDict: PersonalDictWord[] = []
): SentenceWordToken[] {
  const cleanText = stripFuriganaBrackets(rawText);
  if (!cleanText) return [];

  const personalMap = new Map<string, PersonalDictWord>();
  for (const p of personalDict) {
    personalMap.set(p.word.trim().toLowerCase(), p);
  }

  const vocabNoteMap = new Map<string, DokkaiVocabNote>();
  for (const vn of vocabNotes) {
    vocabNoteMap.set(vn.word.trim().toLowerCase(), vn);
  }

  const segments = cleanText.match(WORD_OR_SEGMENT_RE) || [cleanText];
  const tokens: SentenceWordToken[] = [];

  for (const seg of segments) {
    if (!seg) continue;

    if (/^\s+$/.test(seg) || !ENGLISH_WORD_RE.test(seg)) {
      tokens.push({
        surface: seg,
        rawJp: seg,
        reading: "",
        romaji: "",
        isKanjiWord: false,
        isPunctuation: true,
      });
      continue;
    }

    const lower = seg.toLowerCase();
    const custom = personalMap.get(lower);
    const note = vocabNoteMap.get(lower);
    const builtIn = lookupBuiltInWord(seg);
    const cachedOnline =
      !custom && !builtIn ? readCachedOnlineWord(lower) : null;

    let entry: PassageDictEntry | undefined;
    if (custom) {
      entry = buildDictEntryFromCustom(custom);
    } else if (note) {
      entry = {
        word: note.word,
        reading: note.reading || builtIn?.reading || `/${lower}/`,
        romaji: builtIn?.romaji || "IELTS Vocab",
        meaning: note.meaning || builtIn?.meaning || "",
        urduMeaning: builtIn?.urduMeaning,
        sindhiMeaning: builtIn?.sindhiMeaning,
        scriptType: builtIn?.cefr || "IELTS",
        partOfSpeech: builtIn?.partOfSpeech || "Vocab",
        cefr: builtIn?.cefr,
        inCore2000: builtIn?.inCore2000 ?? false,
        coreId: builtIn?.coreId,
        coreRank: builtIn?.coreRank,
        count: 1,
        kanjiDetails: [],
      };
    } else if (builtIn) {
      entry = builtIn;
    } else if (cachedOnline) {
      entry = {
        word: cachedOnline.word,
        reading: cachedOnline.reading,
        romaji: cachedOnline.romaji,
        meaning: cachedOnline.meaning,
        urduMeaning: cachedOnline.urduMeaning,
        sindhiMeaning: cachedOnline.sindhiMeaning,
        scriptType: "Online",
        partOfSpeech: cachedOnline.pos || "Online",
        inCore2000: false,
        count: 1,
        kanjiDetails: [],
      };
    }

    tokens.push({
      surface: seg,
      rawJp: seg,
      reading: entry?.reading || "",
      romaji: entry?.romaji || "",
      isKanjiWord: Boolean(entry),
      isPunctuation: false,
      entry,
      partOfSpeech: entry?.partOfSpeech || "Word",
      matchedBaseWord: entry?.word || lower,
    });
  }

  return tokens;
}
