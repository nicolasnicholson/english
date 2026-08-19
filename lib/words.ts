"use client";
// Banco de 2000 palabras (public/words.json). Se baja una sola vez y queda en memoria.
// Se genera con `npm run words` (scripts/build-words.mjs).

export type Word = {
  w: string;      // palabra en inglés
  band: 1 | 2;    // 1 = las 1000 más importantes, 2 = las 1000 siguientes
  ipa: string;    // IPA del banco (se muestra con esPhon)
  es: string;     // traducción
  def: string;    // definición en inglés
  pos: string;    // sustantivo / verbo / adjetivo...
  img: string;    // foto (vacío si no hay una buena)
};

let cache: Word[] | null = null;
let pending: Promise<Word[]> | null = null;

export function loadWords(): Promise<Word[]> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = fetch("/words.json")
      .then(r => r.json())
      .then((rows: Word[]) => { cache = rows; return rows; });
  }
  return pending;
}

export const BAND_LABEL: Record<1 | 2, string> = {
  1: "Las 1000 palabras más importantes",
  2: "Las 1000 palabras que siguen",
};
