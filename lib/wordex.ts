// Ejercicios armados con el banco de 2000 palabras: foto, audio, definición y traducción.
import type { Exercise } from "./types";
import type { Word } from "./words";

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const shuffle = <T,>(a: T[]) => a.map(x => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map(([, x]) => x);

/** Hasta 3 distractores distintos de `w`. */
function others(pool: Word[], w: Word): string[] {
  const out: string[] = [];
  const seen = new Set([w.w]);
  for (let i = 0; i < 80 && out.length < 3; i++) {
    const c = pick(pool);
    if (!c || seen.has(c.w)) continue;
    seen.add(c.w); out.push(c.w);
  }
  return out;
}

export function buildWordExercises(rows: Word[], n = 12): Exercise[] {
  const withImg = rows.filter(r => r.img);
  const withDef = rows.filter(r => r.def);
  const withEs = rows.filter(r => r.es);
  const out: Exercise[] = [];

  for (let i = 0; out.length < n && i < n * 10; i++) {
    switch (i % 4) {
      case 0: {
        if (withImg.length < 5) break;
        const w = pick(withImg);
        const opts = others(withImg, w);
        if (opts.length < 3) break;
        out.push({
          id: `wi-${i}`, kind: "mcq", q: "¿Qué es esto?", qEn: "What is it?",
          image: w.img, audio: w.w, audioEs: w.es, ipa: w.ipa,
          options: shuffle([w.w, ...opts]), answer: w.w,
          explain: `${w.w} = ${w.es || w.def}`, explainEn: w.def || w.w,
        });
        break;
      }
      case 1: {
        if (!withEs.length) break;
        const w = pick(withEs);
        out.push({
          id: `we-${i}`, kind: "fill", q: `Escribilo en inglés: ${w.es}`, qEn: "Write it in English",
          image: w.img || undefined, text: "___", audioEs: w.es, ipa: w.ipa, answer: w.w,
          explain: `${w.w} — ${w.es}`, explainEn: w.def || w.w,
        });
        break;
      }
      case 2: {
        const w = pick(rows);
        if (!w) break;
        out.push({
          id: `wa-${i}`, kind: "fill", q: "Escuchá y escribí la palabra.", qEn: "Listen and write the word.",
          audio: w.w, audioEs: w.es, hideText: true, text: w.w, ipa: w.ipa, answer: w.w,
          explain: `${w.w} — ${w.es || w.def}`, explainEn: w.def || w.w,
        });
        break;
      }
      default: {
        if (withDef.length < 5) break;
        const w = pick(withDef);
        const opts = others(withDef, w);
        if (opts.length < 3) break;
        out.push({
          id: `wd-${i}`, kind: "mcq", q: "Leé la definición en inglés y elegí la palabra.",
          qEn: "Read the definition and choose the word.",
          text: w.def, audio: w.def, audioEs: w.es, ipa: w.ipa,
          options: shuffle([w.w, ...opts]), answer: w.w,
          explain: `${w.w} = ${w.es || w.def}`, explainEn: w.def,
        });
      }
    }
  }
  return out;
}
