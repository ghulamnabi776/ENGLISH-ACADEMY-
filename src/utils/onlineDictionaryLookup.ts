import {
  lookupBuiltInWord,
  type PassageDictEntry,
} from "../data/dokkaiDictionary";
import {
  VOCAB_ROMAN_URDU_BY_ID,
  VOCAB_ROMAN_URDU_BY_WORD,
} from "../data/vocabRomanUrduMap";
import type { DokkaiKanjiInfo } from "../data/dokkaiKanjiBank";
import { stripFuriganaBrackets } from "./speech";
import {
  readCachedOnlineKanji,
  readCachedOnlineWord,
  writeCachedOnlineKanjiList,
  writeCachedOnlineWords,
} from "./onlineWordCache";

export interface OnlineLookupResult {
  entry: PassageDictEntry;
  fromCache: boolean;
  pos?: string;
  baseWord?: string;
  provider?: string;
}

export type OnlineWordLookupResult = OnlineLookupResult;

export interface ParsedBulkWordRow {
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  urduMeaning?: string;
  sindhiMeaning?: string;
  note?: string;
}

const inflightWords = new Map<string, Promise<OnlineLookupResult | null>>();

function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = 5500
): Promise<Response> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...init, signal: controller.signal }).finally(() =>
    globalThis.clearTimeout(timer)
  );
}

export async function translateTextViaGoogle(
  text: string,
  targetLang: "en" | "ur" | "sd",
  sourceLang: "en" | "auto" = "en"
): Promise<string | undefined> {
  const clean = String(text || "").trim();
  if (!clean) return undefined;
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(
      clean
    )}`;
    const res = await fetchWithTimeout(url, {}, 4800);
    if (!res.ok) return undefined;
    const data = (await res.json()) as unknown[];
    const segments = Array.isArray(data?.[0]) ? (data[0] as unknown[]) : [];
    const translated = segments
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
      .join("")
      .trim();
    return translated && translated.toLowerCase() !== clean.toLowerCase()
      ? translated
      : undefined;
  } catch {
    return undefined;
  }
}

async function queryFreeDictionaryApi(word: string): Promise<{
  word: string;
  reading: string;
  pos: string;
  meaning: string;
} | null> {
  try {
    const res = await fetchWithTimeout(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
        word.toLowerCase()
      )}`,
      {},
      5500
    );
    if (!res.ok) return null;
    const json = (await res.json()) as Array<{
      word?: string;
      phonetic?: string;
      phonetics?: Array<{ text?: string }>;
      meanings?: Array<{
        partOfSpeech?: string;
        definitions?: Array<{ definition?: string }>;
      }>;
    }>;
    const first = Array.isArray(json) ? json[0] : null;
    if (!first || !first.meanings?.length) return null;
    const phonetic =
      first.phonetic ||
      first.phonetics?.find((p) => Boolean(p.text))?.text ||
      `/${word.toLowerCase()}/`;
    const firstMeaning = first.meanings[0];
    const pos = firstMeaning?.partOfSpeech || "word";
    const defs = (firstMeaning?.definitions || [])
      .map((d) => d.definition?.trim())
      .filter((d): d is string => Boolean(d))
      .slice(0, 2);
    if (!defs.length) return null;

    return {
      word: first.word || word,
      reading: phonetic,
      pos,
      meaning: defs.join("; "),
    };
  } catch {
    return null;
  }
}

export async function lookupWordOnline(
  rawWord: string,
  options: {
    includeUrdu?: boolean;
    includeSindhi?: boolean;
    forceRetry?: boolean;
    fallbackReading?: string;
  } = {}
): Promise<OnlineLookupResult | null> {
  const clean = stripFuriganaBrackets(rawWord).trim();
  if (!clean) return null;

  const builtIn = lookupBuiltInWord(clean);
  if (builtIn && (!options.includeUrdu || builtIn.urduMeaning)) {
    return {
      entry: builtIn,
      fromCache: true,
      pos: builtIn.partOfSpeech,
      baseWord: builtIn.word,
      provider: "Built-in",
    };
  }

  const key = clean.toLowerCase();
  if (!options.forceRetry) {
    const cached = readCachedOnlineWord(key);
    if (cached) {
      return {
        entry: {
          word: cached.word,
          reading: cached.reading,
          romaji: cached.romaji,
          meaning: cached.meaning,
          meaningUrRo:
            builtIn?.meaningUrRo ||
            (typeof builtIn?.coreId === "number"
              ? VOCAB_ROMAN_URDU_BY_ID[builtIn.coreId]
              : undefined) ||
            VOCAB_ROMAN_URDU_BY_WORD[cached.word.toLowerCase()],
          urduMeaning: cached.urduMeaning,
          sindhiMeaning: cached.sindhiMeaning,
          scriptType: builtIn?.cefr || "Online",
          partOfSpeech: cached.pos || builtIn?.partOfSpeech || "word",
          cefr: builtIn?.cefr,
          inCore2000: Boolean(builtIn?.inCore2000),
          coreId: builtIn?.coreId,
          coreRank: builtIn?.coreRank,
          count: 1,
          kanjiDetails: [],
        },
        fromCache: true,
        pos: cached.pos,
        baseWord: cached.baseWord,
        provider: "Cache",
      };
    }
  }

  const existingInflight = inflightWords.get(key);
  if (existingInflight) return existingInflight;

  const task = (async (): Promise<OnlineLookupResult | null> => {
    try {
      const dictData = await queryFreeDictionaryApi(clean);
      const wordOut = dictData?.word || builtIn?.word || clean;
      const ipaOut =
        dictData?.reading ||
        builtIn?.reading ||
        options.fallbackReading ||
        `/${key}/`;
      const posOut = dictData?.pos || builtIn?.partOfSpeech || "word";
      const meaningOut = dictData?.meaning || builtIn?.meaning || "";

      const [urduMeaning, sindhiMeaning] = await Promise.all([
        options.includeUrdu !== false
          ? builtIn?.urduMeaning
            ? Promise.resolve(builtIn.urduMeaning)
            : translateTextViaGoogle(wordOut, "ur", "en")
          : Promise.resolve(undefined),
        options.includeSindhi !== false
          ? builtIn?.sindhiMeaning
            ? Promise.resolve(builtIn.sindhiMeaning)
            : translateTextViaGoogle(wordOut, "sd", "en")
          : Promise.resolve(undefined),
      ]);

      if (!meaningOut && !urduMeaning && !sindhiMeaning) {
        return null;
      }

      const finalMeaning = meaningOut || urduMeaning || wordOut;
      const romajiLabel = builtIn?.cefr
        ? `${posOut} · ${builtIn.cefr}`
        : posOut;

      writeCachedOnlineWords([
        {
          key,
          value: {
            word: wordOut,
            baseWord: wordOut,
            reading: ipaOut,
            romaji: romajiLabel,
            meaning: finalMeaning,
            pos: posOut,
            urduMeaning,
            sindhiMeaning,
            cachedAt: Date.now(),
          },
        },
      ]);

      return {
        entry: {
          word: wordOut,
          reading: ipaOut,
          romaji: romajiLabel,
          meaning: finalMeaning,
          meaningUrRo:
            builtIn?.meaningUrRo ||
            (typeof builtIn?.coreId === "number"
              ? VOCAB_ROMAN_URDU_BY_ID[builtIn.coreId]
              : undefined) ||
            VOCAB_ROMAN_URDU_BY_WORD[wordOut.toLowerCase()],
          urduMeaning,
          sindhiMeaning,
          scriptType: builtIn?.cefr || "Online",
          partOfSpeech: posOut,
          cefr: builtIn?.cefr,
          inCore2000: Boolean(builtIn?.inCore2000),
          coreId: builtIn?.coreId,
          coreRank: builtIn?.coreRank,
          count: 1,
          kanjiDetails: [],
        },
        fromCache: false,
        pos: posOut,
        baseWord: wordOut,
        provider: dictData ? "DictionaryAPI" : "Translate",
      };
    } finally {
      inflightWords.delete(key);
    }
  })();

  inflightWords.set(key, task);
  return task;
}

export async function lookupKanjiOnline(
  char: string
): Promise<DokkaiKanjiInfo | null> {
  const clean = String(char || "").trim();
  if (!clean) return null;
  const cached = readCachedOnlineKanji(clean);
  if (cached) return cached;

  const online = await lookupWordOnline(clean, {
    includeUrdu: true,
    includeSindhi: true,
  });
  if (!online) return null;

  const validJlpt: "N5" | "N4" | "N3" | "N2+" =
    online.entry.cefr === "A1" || online.entry.cefr === "A2"
      ? "N5"
      : online.entry.cefr === "B1"
      ? "N4"
      : online.entry.cefr === "B2"
      ? "N3"
      : "N2+";

  const info: DokkaiKanjiInfo = {
    kanji: online.entry.word,
    onyomi: online.entry.reading,
    kunyomi: online.entry.romaji,
    englishMeaning: online.entry.meaning,
    urduMeaning: online.entry.urduMeaning || "",
    sindhiMeaning: online.entry.sindhiMeaning || "",
    jlpt: validJlpt,
    wordCount: online.entry.count || 1,
  };
  writeCachedOnlineKanjiList([info]);
  return info;
}

export async function batchLookupMissingWords(
  words: string[],
  options: {
    includeUrdu?: boolean;
    includeSindhi?: boolean;
    onProgress?: (done: number, total: number) => void;
  } = {}
): Promise<{ foundCount: number; total: number }> {
  const unique = Array.from(
    new Set(words.map((w) => String(w || "").trim()).filter(Boolean))
  );
  const total = unique.length;
  let foundCount = 0;

  for (let i = 0; i < unique.length; i += 1) {
    try {
      const res = await lookupWordOnline(unique[i], {
        includeUrdu: options.includeUrdu,
        includeSindhi: options.includeSindhi,
      });
      if (res) foundCount += 1;
    } catch {
      // ignore individual lookup errors
    }
    options.onProgress?.(i + 1, total);
  }

  return { foundCount, total };
}

export function parseBulkWordListText(rawText: string): ParsedBulkWordRow[] {
  const text = String(rawText || "").trim();
  if (!text) return [];

  if (text.startsWith("[")) {
    try {
      const arr = JSON.parse(text) as Array<Record<string, unknown>>;
      if (Array.isArray(arr)) {
        return arr
          .map((item) => {
            const w = String(item.word || item.front || "").trim();
            if (!w) return null;
            return {
              word: w,
              reading: String(
                item.reading || item.ipa || `/${w.toLowerCase()}/`
              ).trim(),
              romaji: String(item.romaji || item.pos || "").trim(),
              meaning: String(item.meaning || item.en || "").trim(),
              urduMeaning: item.urduMeaning
                ? String(item.urduMeaning).trim()
                : undefined,
              sindhiMeaning: item.sindhiMeaning
                ? String(item.sindhiMeaning).trim()
                : undefined,
              note: item.note ? String(item.note).trim() : undefined,
            } as ParsedBulkWordRow;
          })
          .filter((r): r is ParsedBulkWordRow => Boolean(r));
      }
    } catch {
      // Fallback to line parser
    }
  }

  const rows: ParsedBulkWordRow[] = [];
  const seen = new Set<string>();
  const lines = text.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const parts = line.includes("\t")
      ? line.split("\t")
      : line.includes("|")
      ? line.split("|")
      : line.includes(",")
      ? line.split(",")
      : [line];

    const cleaned = parts.map((p) => p.trim());
    const word = stripFuriganaBrackets(cleaned[0] || "").trim();
    if (!word) continue;
    const key = word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    if (cleaned.length === 1) {
      rows.push({
        word,
        reading: `/${key}/`,
        romaji: "",
        meaning: "",
      });
      continue;
    }

    if (cleaned.length === 2) {
      rows.push({
        word,
        reading: `/${key}/`,
        romaji: "",
        meaning: cleaned[1],
      });
      continue;
    }

    rows.push({
      word,
      reading: cleaned[1] || `/${key}/`,
      romaji: "",
      meaning: cleaned[2] || "",
      urduMeaning: cleaned[3] || undefined,
      sindhiMeaning: cleaned[4] || undefined,
    });
  }

  return rows;
}
