// Tipos centrales / Core types

export type Phrase = { en: string; ipa: string; es: string };

export type Block =
  | { k: "p"; es: string; en?: string }
  | { k: "rule"; es: string; en: string; ipa?: string }
  | { k: "table"; title?: string; head: string[]; rows: string[][] }
  | { k: "ex"; title?: string; items: Phrase[] }
  | { k: "warn"; es: string; en: string }
  | { k: "tip"; es: string; en: string };

export type Lesson = {
  id: string;
  title: string;    // español
  titleEn: string;  // inglés
  ipa: string;      // fonética del título inglés
  blocks: Block[];
};

export type ExKind = "mcq" | "fill" | "correct" | "order" | "match";

export type Exercise = {
  id: string;
  kind: ExKind;
  q: string;          // consigna en español
  qEn?: string;       // consigna en inglés
  text?: string;      // oración / texto (usa ___ para huecos)
  ipa?: string;       // fonética que se revela al corregir
  image?: string;     // URL de una foto real
  audio?: string;     // texto que se pronuncia en inglés (listening)
  audioEs?: string;   // lo mismo en español (todo audio va en los dos idiomas)
  hideText?: boolean; // listening: el texto no se muestra hasta corregir
  options?: string[];
  words?: string[];   // drag & drop de palabras
  pairs?: [string, string][]; // matching
  answer: string;
  alts?: string[];
  explain: string;
  explainEn?: string;
};

export type GenName =
  | "conj" | "errorFix" | "wordOrder" | "vocabImage" | "vocabWrite"
  | "listening" | "gapFill" | "matching" | "reading" | "translate" | "spelling" | "textFix";

export type Drill = { gen: GenName; n: number; tag?: string; args?: Record<string, unknown> };

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type Module = {
  id: number;
  level: Level;
  week: string;      // semana del plan de 6 meses
  title: string;
  titleEn: string;
  goal: string;      // objetivo can-do
  goalEn: string;
  lessons: Lesson[];
  drills: Drill[];
  exam: Drill[];
};
