import type { AnkiNoteType } from "../types/anki";

export const DEFAULT_ANKI_CARD_CSS = `.card {
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 20px;
  text-align: center;
  color: #f3f4f6;
  background-color: #0b0d11;
}
.cloze {
  font-weight: 700;
  color: #4fa3e3;
}`;

export const BUILTIN_NOTE_TYPES: AnkiNoteType[] = [
  {
    id: "model-core2000",
    name: "Vocabulary 5000",
    kind: "japanese",
    isBuiltIn: true,
    fields: [
      "Optimized-Voc-Index",
      "Vocabulary-Kanji",
      "Vocabulary-Furigana",
      "Vocabulary-Kana",
      "Vocabulary-English",
      "Vocabulary-Audio",
      "Vocabulary-Pos",
      "Caution",
      "Expression",
      "Reading",
      "Sentence-Kana",
      "Sentence-English",
      "Sentence-Clozed",
      "Sentence-Audio",
      "Notes",
      "Core-Index",
      "Optimized-Sent-Index",
      "Frequency",
    ],
    templates: [
      {
        id: "tpl-core2000-recog",
        name: "Recognition",
        qfmt: `<div class="word" style="font-size:48px;font-weight:700;">{{Vocabulary-Kanji}}</div>

<div style="font-size: 16px;opacity:0.8;">{{Vocabulary-Pos}}</div>
<br/><br/>
<div id="example-sentence" style="font-size:26px;">{{Expression}}</div>`,
        afmt: `{{FrontSide}}

<hr id=answer>

<div style="font-size: 26px;"><b>{{Vocabulary-English}}</b></div>
<br/>
<div style="font-size:20px;color:#93c5fd;">{{Vocabulary-Kana}}</div>
<div style="font-size: 18px;margin-top:6px;">{{Sentence-English}}</div>`,
      },
    ],
    css: `.card {
  font-family: "Plus Jakarta Sans", Arial, sans-serif;
  font-size: 20px;
  text-align: center;
  color: white;
  background-color: black;
}`,
  },
  {
    id: "model-japanese",
    name: "English Vocabulary & Grammar",
    kind: "japanese",
    isBuiltIn: true,
    fields: [
      "Front",
      "Reading",
      "Back",
      "Urdu",
      "Sindhi",
      "Example",
      "ExampleTranslation",
    ],
    templates: [
      {
        id: "tpl-jp-recog",
        name: "Card 1 (Recognition)",
        qfmt: "{{Front}}",
        afmt: "{{FrontSide}}\n<hr id=answer>\n{{#Reading}}<div class='reading'>{{Reading}}</div>{{/Reading}}\n<div>{{Back}}</div>\n{{#Urdu}}<div class='ur'>{{Urdu}}</div>{{/Urdu}}\n{{#Example}}<div class='ex'>{{Example}}</div>{{/Example}}",
      },
    ],
    css: DEFAULT_ANKI_CARD_CSS,
  },
  {
    id: "model-basic",
    name: "Basic",
    kind: "basic",
    isBuiltIn: true,
    fields: ["Front", "Back"],
    templates: [
      {
        id: "tpl-basic-1",
        name: "Card 1",
        qfmt: "{{Front}}",
        afmt: "{{FrontSide}}\n<hr id=answer>\n{{Back}}",
      },
    ],
    css: DEFAULT_ANKI_CARD_CSS,
  },
  {
    id: "model-basic-reversed",
    name: "Basic (and reversed card)",
    kind: "basic-reversed",
    isBuiltIn: true,
    fields: ["Front", "Back"],
    templates: [
      {
        id: "tpl-rev-1",
        name: "Card 1 (Front → Back)",
        qfmt: "{{Front}}",
        afmt: "{{FrontSide}}\n<hr id=answer>\n{{Back}}",
      },
      {
        id: "tpl-rev-2",
        name: "Card 2 (Back → Front)",
        qfmt: "{{Back}}",
        afmt: "{{FrontSide}}\n<hr id=answer>\n{{Front}}",
      },
    ],
    css: DEFAULT_ANKI_CARD_CSS,
  },
  {
    id: "model-basic-type",
    name: "Basic (type in the answer)",
    kind: "basic-type",
    isBuiltIn: true,
    fields: ["Front", "Back"],
    templates: [
      {
        id: "tpl-type-1",
        name: "Card 1 (Type Answer)",
        qfmt: "{{Front}}\n{{type:Back}}",
        afmt: "{{FrontSide}}\n<hr id=answer>\n{{Back}}",
      },
    ],
    css: DEFAULT_ANKI_CARD_CSS,
  },
  {
    id: "model-cloze",
    name: "Cloze",
    kind: "cloze",
    isBuiltIn: true,
    fields: ["Text", "Back Extra"],
    templates: [
      {
        id: "tpl-cloze-1",
        name: "Cloze",
        qfmt: "{{cloze:Text}}",
        afmt: "{{cloze:Text}}<br>\n{{#Back Extra}}<div class='extra'>{{Back Extra}}</div>{{/Back Extra}}",
      },
    ],
    css: DEFAULT_ANKI_CARD_CSS,
  },
];
