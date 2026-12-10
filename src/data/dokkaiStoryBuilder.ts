import type {
  DokkaiMcq,
  DokkaiPage,
  DokkaiPassage,
  DokkaiSentence,
  DokkaiVocabNote,
} from "../types/studio";

export const DOKKAI_GENRES = [
  "Academic",
  "Environment",
  "Technology",
  "Society",
  "Education",
  "Health",
  "Economy",
  "History",
  "Work",
  "Daily Life",
] as const;

export type StoryInput = Omit<DokkaiPassage, "sentences" | "pages"> & {
  pages: Array<Omit<DokkaiPage, "pageNumber">>;
};

const VOCAB_DISTRACTOR_POOL = [
  "temporary scheduling delay",
  "financial audit report",
  "residential parking permit",
  "laboratory safety inspection",
  "renewable solar installation",
  "public transport timetable",
  "employee orientation handbook",
  "agricultural water irrigation",
  "coastal erosion measurement",
  "digital archive subscription",
  "long-term memory retention",
  "international trade tariff",
];

function hashStoryId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

function sharesMeaningToken(a: string, b: string): boolean {
  const tokA = a
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((w) => w.length >= 3);
  const tokB = new Set(
    b
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length >= 3)
  );
  return tokA.some((t) => tokB.has(t));
}

function pickVocabDistractors(
  targetMeaning: string,
  forbiddenMeanings: string[],
  seedHash: number,
  count = 3
): string[] {
  const picked: string[] = [];
  const len = VOCAB_DISTRACTOR_POOL.length;
  for (let i = 0; i < len && picked.length < count; i += 1) {
    const candidate = VOCAB_DISTRACTOR_POOL[(seedHash + i * 5) % len];
    if (
      sharesMeaningToken(candidate, targetMeaning) ||
      forbiddenMeanings.some((m) => sharesMeaningToken(candidate, m))
    ) {
      continue;
    }
    if (!picked.includes(candidate)) {
      picked.push(candidate);
    }
  }
  return picked;
}

function rotateWithAnswer(
  correct: string,
  distractors: string[],
  slotSeed: number
): { options: string[]; answerIndex: number } {
  const all = [correct, ...distractors];
  const answerIndex = Math.abs(slotSeed) % all.length;
  const options = [...distractors];
  options.splice(answerIndex, 0, correct);
  return { options, answerIndex };
}

function buildHandcraftedMcqs(
  input: StoryInput,
  sentences: DokkaiSentence[],
  pages: DokkaiPage[]
): DokkaiMcq[] {
  const h = hashStoryId(input.id);
  const mcqs: DokkaiMcq[] = [
    {
      id: `${input.id}-q1`,
      question: input.question,
      options: input.options,
      answerIndex: input.answerIndex,
      explanationRomaji: sentences[0]
        ? `Evidence: "${sentences[0].jp}"`
        : "Review the passage details carefully.",
      explanationEn: sentences[0]?.en,
    },
  ];

  const allVocab = pages.flatMap((p) => p.vocabNotes || []);
  const uniqueVocab: DokkaiVocabNote[] = [];
  for (const v of allVocab) {
    if (
      !uniqueVocab.some(
        (u) => u.word === v.word || sharesMeaningToken(u.meaning, v.meaning)
      )
    ) {
      uniqueVocab.push(v);
    }
  }

  const forbidden = uniqueVocab.map((v) => v.meaning);
  if (uniqueVocab[0]) {
    const v0 = uniqueVocab[0];
    const dist0 = pickVocabDistractors(v0.meaning, forbidden, h + 1, 3);
    const rot0 = rotateWithAnswer(v0.meaning, dist0, h + 1);
    mcqs.push({
      id: `${input.id}-q2`,
      question: `In the passage, what does "${v0.word}" (${v0.reading}) mean?`,
      options: rot0.options,
      answerIndex: rot0.answerIndex,
      explanationRomaji: `"${v0.word}" (${v0.reading}) means "${v0.meaning}".`,
    });
  }

  if (uniqueVocab[1]) {
    const v1 = uniqueVocab[1];
    const dist1 = pickVocabDistractors(v1.meaning, forbidden, h + 7, 3);
    const rot1 = rotateWithAnswer(v1.meaning, dist1, h + 2);
    mcqs.push({
      id: `${input.id}-q3`,
      question: `According to the text, what is the closest meaning of "${v1.word}" (${v1.reading})?`,
      options: rot1.options,
      answerIndex: rot1.answerIndex,
      explanationRomaji: `"${v1.word}" (${v1.reading}) means "${v1.meaning}".`,
    });
  }

  return mcqs;
}

export interface LangTerm {
  jp: string;
  ro: string;
  en: string;
  ur: string;
  sd: string;
}

export interface CompactStorySeed {
  id: string;
  titleJp: string;
  titleEn: string;
  description: string;
  genres: [string, string];
  theme: DokkaiPassage["animeTheme"];
  arc: 0 | 1 | 2 | 3;
  time: LangTerm;
  hero: LangTerm;
  place: LangTerm;
  focus: LangTerm;
  action: LangTerm;
  quote: LangTerm;
  closing: LangTerm;
  vocab: [string, string, string][];
  question: string;
  correct: string;
  wrongA: string;
  wrongB: string;
}

export function buildStoriesFromSeeds(
  level: "N5" | "N4" | "N3",
  seeds: CompactStorySeed[]
): DokkaiPassage[] {
  return seeds.map((s) =>
    createStory({
      id: s.id,
      level,
      titleJp: s.titleJp,
      titleEn: s.titleEn,
      description: s.description,
      genres: s.genres,
      animeTheme: s.theme,
      image: "",
      pages: [
        {
          sentences: [
            { jp: s.time.jp, romaji: s.time.ro, en: s.time.en, ur: s.time.ur, sd: s.time.sd },
            { jp: s.hero.jp, romaji: s.hero.ro, en: s.hero.en, ur: s.hero.ur, sd: s.hero.sd },
            { jp: s.place.jp, romaji: s.place.ro, en: s.place.en, ur: s.place.ur, sd: s.place.sd },
            { jp: s.focus.jp, romaji: s.focus.ro, en: s.focus.en, ur: s.focus.ur, sd: s.focus.sd },
            { jp: s.action.jp, romaji: s.action.ro, en: s.action.en, ur: s.action.ur, sd: s.action.sd },
            { jp: s.quote.jp, romaji: s.quote.ro, en: s.quote.en, ur: s.quote.ur, sd: s.quote.sd },
            { jp: s.closing.jp, romaji: s.closing.ro, en: s.closing.en, ur: s.closing.ur, sd: s.closing.sd },
          ],
          vocabNotes: s.vocab.map(([word, reading, meaning]) => ({ word, reading, meaning })),
        },
      ],
      question: s.question,
      options: [s.correct, s.wrongA, s.wrongB],
      answerIndex: 0,
    })
  );
}

export function createStory(input: StoryInput): DokkaiPassage {
  const pages: DokkaiPage[] = input.pages.map((page, idx) => ({
    ...page,
    pageNumber: idx + 1,
  }));
  const sentences = pages.flatMap((p) => p.sentences);
  const mcqs =
    input.mcqs && input.mcqs.length > 0
      ? input.mcqs
      : buildHandcraftedMcqs(input, sentences, pages);

  return {
    ...input,
    pages,
    sentences,
    mcqs,
  };
}
