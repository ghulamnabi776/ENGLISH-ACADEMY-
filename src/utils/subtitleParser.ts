export interface ParsedSubtitleCue {
  id: number;
  start: number;
  end: number;
  text: string;
  rawCueText?: string;
  translation?: string;
  translationUr?: string;
  translationSd?: string;
}

export interface ParsedTranslationCue {
  id: number;
  start: number;
  end: number;
  translation?: string;
  translationUr?: string;
  translationSd?: string;
}

// Exported for compatibility with components checking non-Latin vs Latin script cues
export const JP_CHAR_RE = /[\u3040-\u309f\u30a0-\u30ff\u3400-\u9faf]/;
const LATIN_WORD_RE = /[A-Za-z]/;
const ARABIC_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const SINDHI_UNIQUE_RE = /[ٽٺٿٻڀڄڃڇڊڌڍڏڙڦڪڳڱڻ۽۾]/;
const SINDHI_WORD_RE =
  /(?:^|\s)(?:آهي|آهيان|آهن|ٿو|ٿي|ٿا|جڏهن|تنهنڪري|ڇو ته|سڀاڻي|گڏجي|سنڌي)(?:\s|[۔.!؟?]|$)/;

const JP_PREFIX_RE = /^(?:JP|JA|JPN|JAPANESE|日本語)\s*[:：]\s*(.+)$/i;
const EN_PREFIX_RE = /^(?:EN|ENG|ENGLISH)\s*[:：]\s*(.+)$/i;
const UR_PREFIX_RE = /^(?:UR|URDU|اردو)\s*[:：]\s*(.+)$/i;
const SD_PREFIX_RE = /^(?:SD|SINDHI|سنڌي)\s*[:：]\s*(.+)$/i;
const TR_PREFIX_RE = /^(?:TR|TRANS|TRANSLATION|MEANING|GLOSS|NOTE)\s*[:：]\s*(.+)$/i;

const DELIMITER_SPLIT_RE = /\s*(?:\t+|\||｜|\/\/|::|=>|->)\s*/;

export function parseSubtitleTimestamp(ts: string): number {
  const parts = ts.trim().replace(",", ".").split(":");
  if (parts.length === 3) {
    return (
      Number(parts[0]) * 3600 + Number(parts[1]) * 60 + Number(parts[2] || 0)
    );
  }
  if (parts.length === 2) {
    return Number(parts[0]) * 60 + Number(parts[1] || 0);
  }
  return 0;
}

export function stripSubtitleTags(raw: string): string {
  return String(raw || "")
    .replace(/\{\\[^}]+\}/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isLikelySindhiText(text: string): boolean {
  return SINDHI_UNIQUE_RE.test(text) || SINDHI_WORD_RE.test(text);
}

interface CleanRawPair {
  raw: string;
  clean: string;
}

function expandDelimitedLine(pair: CleanRawPair): CleanRawPair[] {
  const clean = pair.clean;
  if (!clean) return [];
  if (!DELIMITER_SPLIT_RE.test(clean)) return [pair];

  const cleanParts = clean
    .split(DELIMITER_SPLIT_RE)
    .map((p) => p.trim())
    .filter(Boolean);
  if (cleanParts.length <= 1) return [pair];

  const hasEnglishPart = cleanParts.some(
    (p) => LATIN_WORD_RE.test(p) || EN_PREFIX_RE.test(p)
  );
  const hasTranslationPart = cleanParts.some(
    (p) =>
      ARABIC_SCRIPT_RE.test(p) ||
      UR_PREFIX_RE.test(p) ||
      SD_PREFIX_RE.test(p) ||
      TR_PREFIX_RE.test(p)
  );
  const hasExplicitTag = cleanParts.some(
    (p) =>
      JP_PREFIX_RE.test(p) ||
      EN_PREFIX_RE.test(p) ||
      UR_PREFIX_RE.test(p) ||
      SD_PREFIX_RE.test(p) ||
      TR_PREFIX_RE.test(p)
  );

  if (!((hasEnglishPart && hasTranslationPart) || hasExplicitTag || cleanParts.length >= 2)) {
    return [pair];
  }

  const rawParts =
    stripSubtitleTags(pair.raw) === pair.clean && pair.raw.includes("<")
      ? pair.raw.split(DELIMITER_SPLIT_RE).map((p) => p.trim())
      : cleanParts;

  return cleanParts.map((partClean, idx) => ({
    raw: rawParts[idx] || partClean,
    clean: partClean,
  }));
}

function appendUniqueLines(parts: string[]): string | undefined {
  const cleaned: string[] = [];
  const seen = new Set<string>();
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    cleaned.push(trimmed);
  }
  return cleaned.length ? cleaned.join(" ") : undefined;
}

function classifyCueSegments(segments: CleanRawPair[]): {
  primaryItems: CleanRawPair[];
  trList: string[];
  urList: string[];
  sdList: string[];
  fallbackItems: CleanRawPair[];
} {
  const primaryItems: CleanRawPair[] = [];
  const trList: string[] = [];
  const urList: string[] = [];
  const sdList: string[] = [];
  const fallbackItems: CleanRawPair[] = [];

  for (const seg of segments) {
    const clean = seg.clean;
    if (!clean) continue;

    const urMatch = clean.match(UR_PREFIX_RE);
    if (urMatch) {
      const stripped = urMatch[1].trim();
      if (stripped) urList.push(stripped);
      continue;
    }

    const sdMatch = clean.match(SD_PREFIX_RE);
    if (sdMatch) {
      const stripped = sdMatch[1].trim();
      if (stripped) sdList.push(stripped);
      continue;
    }

    const trMatch = clean.match(TR_PREFIX_RE);
    if (trMatch) {
      const stripped = trMatch[1].trim();
      if (stripped) {
        if (ARABIC_SCRIPT_RE.test(stripped)) {
          if (isLikelySindhiText(stripped)) sdList.push(stripped);
          else urList.push(stripped);
        } else {
          trList.push(stripped);
        }
      }
      continue;
    }

    const enMatch = clean.match(EN_PREFIX_RE);
    if (enMatch) {
      const stripped = enMatch[1].trim();
      if (stripped) {
        primaryItems.push({
          raw: seg.raw.replace(EN_PREFIX_RE, "$1").trim() || stripped,
          clean: stripped,
        });
      }
      continue;
    }

    const jpMatch = clean.match(JP_PREFIX_RE);
    if (jpMatch) {
      const stripped = jpMatch[1].trim();
      if (stripped) trList.push(stripped);
      continue;
    }

    if (ARABIC_SCRIPT_RE.test(clean)) {
      if (isLikelySindhiText(clean)) sdList.push(clean);
      else urList.push(clean);
      fallbackItems.push(seg);
    } else if (LATIN_WORD_RE.test(clean)) {
      primaryItems.push(seg);
      fallbackItems.push(seg);
    } else {
      fallbackItems.push(seg);
    }
  }

  return { primaryItems, trList, urList, sdList, fallbackItems };
}

export function splitBilingualCueLines(rawLines: string[]): {
  rawCueText: string;
  text: string;
  translation?: string;
  translationUr?: string;
  translationSd?: string;
} {
  const expanded = rawLines
    .map((line) => ({
      raw: line,
      clean: stripSubtitleTags(line),
    }))
    .filter((item) => Boolean(item.clean))
    .flatMap((item) => expandDelimitedLine(item));

  if (!expanded.length) {
    return { rawCueText: "", text: "" };
  }

  const { primaryItems, trList, urList, sdList, fallbackItems } =
    classifyCueSegments(expanded);

  // If a single English cue was split by `|` into [English phrase, English explanation/gloss],
  // keep the first segment as primary subtitle text and treat additional untagged Latin segments as gloss when trList is empty
  if (primaryItems.length > 1 && trList.length === 0 && rawLines.length === 1 && DELIMITER_SPLIT_RE.test(rawLines[0])) {
    const [firstPrimary, ...restPrimary] = primaryItems;
    const extraTr = restPrimary.map((i) => i.clean);
    return {
      rawCueText: firstPrimary.raw,
      text: firstPrimary.clean.trim(),
      translation: appendUniqueLines(extraTr),
      translationUr: appendUniqueLines(urList),
      translationSd: appendUniqueLines(sdList),
    };
  }

  if (primaryItems.length > 0) {
    return {
      rawCueText: primaryItems.map((i) => i.raw).join(" "),
      text: primaryItems.map((i) => i.clean).join(" ").trim(),
      translation: appendUniqueLines(trList),
      translationUr: appendUniqueLines(urList),
      translationSd: appendUniqueLines(sdList),
    };
  }

  const chosen = fallbackItems.length ? fallbackItems : expanded;
  return {
    rawCueText: chosen.map((i) => i.raw).join(" "),
    text: chosen.map((i) => i.clean).join(" ").trim(),
    translation: appendUniqueLines(trList),
    translationUr: appendUniqueLines(urList),
    translationSd: appendUniqueLines(sdList),
  };
}

function parsePlainBilingualText(normalized: string): ParsedSubtitleCue[] {
  const blocks = normalized
    .split(/\n\n+/)
    .map((b) =>
      b
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
    )
    .filter((lines) => lines.length > 0);

  const cues: ParsedSubtitleCue[] = [];
  const pushCue = (
    text: string,
    rawCueText: string,
    translation?: string,
    translationUr?: string,
    translationSd?: string
  ) => {
    const start = cues.length * 4.5;
    cues.push({
      id: cues.length,
      start,
      end: start + 4.5,
      text,
      rawCueText,
      translation,
      translationUr,
      translationSd,
    });
  };

  for (const blockLines of blocks) {
    const lineAnalyses = blockLines.map((line) => {
      const clean = stripSubtitleTags(line);
      const expanded = expandDelimitedLine({ raw: line, clean });
      const isTranslationOnly =
        ARABIC_SCRIPT_RE.test(clean) ||
        UR_PREFIX_RE.test(clean) ||
        SD_PREFIX_RE.test(clean) ||
        TR_PREFIX_RE.test(clean);
      return {
        raw: line,
        clean,
        expanded,
        isPrimaryEnglish:
          !isTranslationOnly &&
          (LATIN_WORD_RE.test(clean) || EN_PREFIX_RE.test(clean)),
        isTranslationOnly,
        hasMultipleParts: expanded.length > 1,
      };
    });

    const primaryCount = lineAnalyses.filter((l) => l.isPrimaryEnglish).length;
    const transCount = lineAnalyses.filter((l) => l.isTranslationOnly).length;

    if (blocks.length > 1 && primaryCount === 1 && transCount > 0) {
      const split = splitBilingualCueLines(blockLines);
      if (split.text) {
        pushCue(
          split.text,
          split.rawCueText,
          split.translation,
          split.translationUr,
          split.translationSd
        );
      }
      continue;
    }

    let i = 0;
    while (i < lineAnalyses.length) {
      const current = lineAnalyses[i];
      if (!current.clean) {
        i += 1;
        continue;
      }

      if (current.hasMultipleParts || !current.isPrimaryEnglish) {
        const split = splitBilingualCueLines([current.raw]);
        if (split.text) {
          pushCue(
            split.text,
            split.rawCueText,
            split.translation,
            split.translationUr,
            split.translationSd
          );
        }
        i += 1;
        continue;
      }

      // Group English primary line with trailing UR/SD/TR translation lines
      const groupedRawLines = [current.raw];
      let j = i + 1;
      while (
        j < lineAnalyses.length &&
        lineAnalyses[j].isTranslationOnly &&
        !lineAnalyses[j].hasMultipleParts
      ) {
        groupedRawLines.push(lineAnalyses[j].raw);
        j += 1;
      }

      const split = splitBilingualCueLines(groupedRawLines);
      if (split.text) {
        pushCue(
          split.text,
          split.rawCueText,
          split.translation,
          split.translationUr,
          split.translationSd
        );
      }
      i = j;
    }
  }

  return cues;
}

export function parseSubtitleText(raw: string): ParsedSubtitleCue[] {
  const normalized = String(raw || "")
    .replace(/\uFEFF/g, "")
    .replace(/\r/g, "")
    .replace(/^WEBVTT[^\n]*\n+/i, "")
    .trim();
  if (!normalized) return [];

  const blocks = normalized.split(/\n\n+/);
  const cues: ParsedSubtitleCue[] = [];
  for (const block of blocks) {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length || /^NOTE\b/i.test(lines[0]) || /^STYLE\b/i.test(lines[0])) {
      continue;
    }
    const arrowIdx = lines.findIndex((l) => l.includes("-->"));
    if (arrowIdx === -1) continue;
    const [startRaw, endRaw] = lines[arrowIdx].split("-->");
    if (!startRaw || !endRaw) continue;
    const start = parseSubtitleTimestamp(startRaw);
    const end = parseSubtitleTimestamp(endRaw.trim().split(/\s+/)[0] || "0");
    const split = splitBilingualCueLines(lines.slice(arrowIdx + 1));
    if (!split.text) continue;
    cues.push({
      id: cues.length,
      start,
      end: Math.max(start + 0.5, end),
      text: split.text,
      rawCueText: split.rawCueText,
      translation: split.translation,
      translationUr: split.translationUr,
      translationSd: split.translationSd,
    });
  }

  if (cues.length === 0 && !normalized.includes("-->")) {
    return parsePlainBilingualText(normalized);
  }

  return cues;
}

function extractTranslationFieldsFromLines(rawLines: string[]): {
  translation?: string;
  translationUr?: string;
  translationSd?: string;
} {
  const expanded = rawLines
    .map((line) => ({
      raw: line,
      clean: stripSubtitleTags(line),
    }))
    .filter((item) => Boolean(item.clean))
    .flatMap((item) => expandDelimitedLine(item));

  if (!expanded.length) return {};

  const { primaryItems, trList, urList, sdList } = classifyCueSegments(expanded);
  const combinedEn = [...trList, ...primaryItems.map((i) => i.clean)];
  return {
    translation: appendUniqueLines(combinedEn),
    translationUr: appendUniqueLines(urList),
    translationSd: appendUniqueLines(sdList),
  };
}

export function parseTranslationSubtitleText(raw: string): ParsedTranslationCue[] {
  const normalized = String(raw || "")
    .replace(/\uFEFF/g, "")
    .replace(/\r/g, "")
    .replace(/^WEBVTT[^\n]*\n+/i, "")
    .trim();
  if (!normalized) return [];

  const blocks = normalized.split(/\n\n+/);
  const transCues: ParsedTranslationCue[] = [];

  for (const block of blocks) {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length || /^NOTE\b/i.test(lines[0]) || /^STYLE\b/i.test(lines[0])) {
      continue;
    }
    const arrowIdx = lines.findIndex((l) => l.includes("-->"));
    if (arrowIdx === -1) continue;
    const [startRaw, endRaw] = lines[arrowIdx].split("-->");
    if (!startRaw || !endRaw) continue;
    const start = parseSubtitleTimestamp(startRaw);
    const end = parseSubtitleTimestamp(endRaw.trim().split(/\s+/)[0] || "0");
    const fields = extractTranslationFieldsFromLines(lines.slice(arrowIdx + 1));
    if (!fields.translation && !fields.translationUr && !fields.translationSd) {
      continue;
    }
    transCues.push({
      id: transCues.length,
      start,
      end: Math.max(start + 0.5, end),
      ...fields,
    });
  }

  if (transCues.length === 0 && !normalized.includes("-->")) {
    if (blocks.length > 1) {
      blocks.forEach((block, idx) => {
        const lines = block
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean);
        const fields = extractTranslationFieldsFromLines(lines);
        if (fields.translation || fields.translationUr || fields.translationSd) {
          const start = idx * 4.5;
          transCues.push({
            id: transCues.length,
            start,
            end: start + 4.5,
            ...fields,
          });
        }
      });
    } else {
      const plainLines = normalized
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      plainLines.forEach((line, idx) => {
        const fields = extractTranslationFieldsFromLines([line]);
        if (fields.translation || fields.translationUr || fields.translationSd) {
          const start = idx * 4.5;
          transCues.push({
            id: transCues.length,
            start,
            end: start + 4.5,
            ...fields,
          });
        }
      });
    }
  }

  return transCues;
}

export function mergeTranslationCues<T extends ParsedSubtitleCue>(
  baseCues: T[],
  transCues: ParsedTranslationCue[]
): {
  merged: T[];
  matchedCount: number;
} {
  if (!baseCues.length || !transCues.length) {
    return { merged: baseCues, matchedCount: 0 };
  }

  let matchedCount = 0;
  const mergedByTime: T[] = baseCues.map((cue) => {
    const overlapping: Array<{ t: ParsedTranslationCue; overlap: number }> = [];

    for (const t of transCues) {
      const overlap = Math.min(cue.end, t.end) - Math.max(cue.start, t.start);
      if (overlap > 0.05) {
        overlapping.push({ t, overlap });
      }
    }

    let chosen: ParsedTranslationCue[] = [];
    if (overlapping.length > 0) {
      const insideCue = overlapping.filter(({ t, overlap }) => {
        const tDur = Math.max(0.2, t.end - t.start);
        return overlap / tDur >= 0.4;
      });
      if (insideCue.length > 0) {
        chosen = insideCue.map((item) => item.t);
      } else {
        overlapping.sort((a, b) => b.overlap - a.overlap);
        chosen = [overlapping[0].t];
      }
    } else {
      let bestDist = Infinity;
      let bestT: ParsedTranslationCue | null = null;
      const cueMid = (cue.start + cue.end) / 2;
      for (const t of transCues) {
        const tMid = (t.start + t.end) / 2;
        const gap =
          tMid < cue.start
            ? cue.start - tMid
            : tMid > cue.end
            ? tMid - cue.end
            : 0;
        if (gap <= 0.65) {
          const dist = Math.abs(cueMid - tMid);
          if (dist < bestDist) {
            bestDist = dist;
            bestT = t;
          }
        }
      }
      if (bestT) chosen = [bestT];
    }

    if (!chosen.length) return cue;

    matchedCount += 1;
    const mergedEn = appendUniqueLines(
      chosen.map((c) => c.translation || "").filter(Boolean)
    );
    const mergedUr = appendUniqueLines(
      chosen.map((c) => c.translationUr || "").filter(Boolean)
    );
    const mergedSd = appendUniqueLines(
      chosen.map((c) => c.translationSd || "").filter(Boolean)
    );

    return {
      ...cue,
      translation: mergedEn || cue.translation,
      translationUr: mergedUr || cue.translationUr,
      translationSd: mergedSd || cue.translationSd,
    };
  });

  if (matchedCount > 0) {
    return { merged: mergedByTime, matchedCount };
  }

  if (transCues.length === baseCues.length) {
    const mergedByIndex: T[] = baseCues.map((cue, idx) => {
      const t = transCues[idx];
      return {
        ...cue,
        translation: t.translation || cue.translation,
        translationUr: t.translationUr || cue.translationUr,
        translationSd: t.translationSd || cue.translationSd,
      };
    });
    return { merged: mergedByIndex, matchedCount: baseCues.length };
  }

  return { merged: baseCues, matchedCount: 0 };
}
