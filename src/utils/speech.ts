let preferredSpeechRate = 0.92;

export function setGlobalSpeechRate(rate: number): void {
  if (Number.isFinite(rate) && rate > 0) {
    preferredSpeechRate = rate;
  }
}

export function getGlobalSpeechRate(): number {
  return preferredSpeechRate;
}

export function stripFuriganaBrackets(text: string): string {
  return String(text || "").replace(/\[[^\]]+\]/g, "");
}

export function formatCleanPattern(pattern: string): string {
  return stripFuriganaBrackets(pattern).trim();
}

export function stopEnglishSpeech(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis cleanup errors in restricted environments
  }
}

export function speakEnglish(
  text: string,
  rate?: number,
  onDone?: () => void
): void {
  const finalRate =
    typeof rate === "number" && Number.isFinite(rate)
      ? rate
      : preferredSpeechRate;

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (onDone) {
      globalThis.setTimeout(onDone, 900);
    }
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const clean = stripFuriganaBrackets(text).trim();
    if (!clean) {
      if (onDone) onDone();
      return;
    }
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-US";
    utter.rate = finalRate;

    const voices = window.speechSynthesis.getVoices();
    const enVoice =
      voices.find(
        (v) => v.lang && v.lang.toLowerCase().startsWith("en-gb")
      ) ||
      voices.find(
        (v) => v.lang && v.lang.toLowerCase().startsWith("en-us")
      ) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
    if (enVoice) {
      utter.voice = enVoice;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (onDone) onDone();
    };

    utter.onend = finish;
    utter.onerror = finish;
    window.speechSynthesis.speak(utter);
  } catch {
    if (onDone) onDone();
  }
}

// Backward-compatible aliases so existing components keep working seamlessly
export const stopJapaneseSpeech = stopEnglishSpeech;
export const speakJapanese = speakEnglish;
