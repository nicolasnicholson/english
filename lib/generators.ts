// Generadores de ejercicios: combinan los bancos con azar sembrado.
// Cada módulo declara qué generadores usar; el seed cambia en cada tanda,
// así el alumno casi nunca ve el mismo ejercicio dos veces.
import type { Drill, Exercise } from "./types";
import { rng, pick, sample, shuffle, hash, type Rand } from "./rng";
import { VERBS, SUBJECTS, ADJECTIVES, verbsByTag, type Verb, type Subj, type Adj } from "./banks/verbs";
import { vocabByTag } from "./banks/vocab";
import { errorsByTag } from "./banks/errors";
import { sentencesByTag } from "./banks/sentences";
import { listeningsByTag, readingsByTag } from "./banks/texts";
import { ipaOf } from "./ipa";
import { esPhon } from "./phon";

const PRON = ["i", "you", "he", "she", "it", "we", "they"];
const low = (s: string) => (s === "I" ? "I" : PRON.includes(s.toLowerCase()) || s.includes(" ") ? s[0].toLowerCase() + s.slice(1) : s);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** n valores distintos de `arr`, completando con `fallback` si no alcanzan. */
function distinct<T>(r: Rand, arr: readonly T[], n: number, key: (x: T) => string, fallback: readonly T[] = []): T[] {
  const out: T[] = [], seen = new Set<string>();
  for (const x of [...shuffle(r, arr), ...shuffle(r, fallback)]) {
    const k = key(x);
    if (seen.has(k)) continue;
    seen.add(k); out.push(x);
    if (out.length === n) break;
  }
  return out;
}

const blankOut = (full: string, answer: string) => full.replace(new RegExp(`(^|\\s)${esc(answer)}(?=\\s|[.?,!]|$)`), "$1___");

type Pol = "aff" | "neg" | "q";
type Built = { full: string; answer: string; label: string; explain: string; explainEn: string };

export const TENSE_LABEL: Record<string, string> = {
  tobe: "verbo TO BE (presente)", tobePast: "verbo TO BE (pasado)",
  presentSimple: "presente simple", presentCont: "presente continuo",
  pastSimple: "pasado simple", pastCont: "pasado continuo",
  futureWill: "futuro con WILL", goingTo: "futuro con GOING TO",
  presentPerfect: "presente perfecto", perfectCont: "presente perfecto continuo",
  pastPerfect: "pasado perfecto", canModal: "modal CAN", shouldModal: "modal SHOULD",
};

const B: Record<string, (s: Subj, v: Verb, a: Adj, p: Pol) => Built> = {
  tobe: (s, _v, a, p) => p === "aff"
    ? { full: `${s.s} ${s.be} ${a.en}.`, answer: s.be, label: "tobe", explain: `Con ${s.s} el verbo be es "${s.be}". ${a.en} = ${a.es}.`, explainEn: `${s.s} takes "${s.be}".` }
    : p === "neg"
      ? { full: `${s.s} ${s.be} not ${a.en}.`, answer: `${s.be} not`, label: "tobe", explain: `Negación del verbo be: se agrega NOT después de ${s.be}.`, explainEn: `Add NOT after ${s.be}.` }
      : { full: `${s.be[0].toUpperCase() + s.be.slice(1)} ${low(s.s)} ${a.en}?`, answer: s.be[0].toUpperCase() + s.be.slice(1), label: "tobe", explain: `En preguntas con be, el verbo va primero: ${s.be} + sujeto.`, explainEn: `In questions BE comes first.` },
  tobePast: (s, _v, a, p) => p === "aff"
    ? { full: `${s.s} ${s.bePast} ${a.en} yesterday.`, answer: s.bePast, label: "tobePast", explain: `Pasado de be con ${s.s}: ${s.bePast}.`, explainEn: `Past of BE: ${s.bePast}.` }
    : p === "neg"
      ? { full: `${s.s} ${s.bePast} not ${a.en} yesterday.`, answer: `${s.bePast} not`, label: "tobePast", explain: `Negación en pasado: ${s.bePast} + not.`, explainEn: `${s.bePast} + not.` }
      : { full: `${s.bePast[0].toUpperCase() + s.bePast.slice(1)} ${low(s.s)} ${a.en} yesterday?`, answer: s.bePast[0].toUpperCase() + s.bePast.slice(1), label: "tobePast", explain: `Pregunta en pasado: ${s.bePast} + sujeto.`, explainEn: `Question: ${s.bePast} + subject.` },
  presentSimple: (s, v, _a, p) => {
    const f = s.third ? v.s : v.b;
    if (p === "aff") return { full: `${s.s} ${f} ${v.obj}.`, answer: f, label: "presentSimple", explain: s.third ? `He/She/It agregan -s: ${v.b} → ${v.s}.` : `Con ${s.s} el verbo va en forma base: ${v.b}.`, explainEn: s.third ? `Third person adds -s.` : `Base form.` };
    const aux = s.third ? "does not" : "do not";
    if (p === "neg") return { full: `${s.s} ${aux} ${v.b} ${v.obj}.`, answer: `${aux} ${v.b}`, label: "presentSimple", explain: `Negación: ${aux} + verbo en BASE (${v.b}), nunca con -s.`, explainEn: `${aux} + base form.` };
    const A = s.third ? "Does" : "Do";
    return { full: `${A} ${low(s.s)} ${v.b} ${v.obj}?`, answer: A, label: "presentSimple", explain: `Pregunta: ${A} + sujeto + verbo en base.`, explainEn: `${A} + subject + base form.` };
  },
  presentCont: (s, v, _a, p) => p === "aff"
    ? { full: `${s.s} ${s.be} ${v.ing} ${v.obj} now.`, answer: `${s.be} ${v.ing}`, label: "presentCont", explain: `Presente continuo = be (${s.be}) + verbo-ING (${v.ing}).`, explainEn: `BE + -ing.` }
    : p === "neg"
      ? { full: `${s.s} ${s.be} not ${v.ing} ${v.obj} now.`, answer: `${s.be} not ${v.ing}`, label: "presentCont", explain: `Negación: ${s.be} + not + ${v.ing}.`, explainEn: `${s.be} + not + -ing.` }
      : { full: `${s.be[0].toUpperCase() + s.be.slice(1)} ${low(s.s)} ${v.ing} ${v.obj} now?`, answer: s.be[0].toUpperCase() + s.be.slice(1), label: "presentCont", explain: `Pregunta: ${s.be} adelante + sujeto + ${v.ing}.`, explainEn: `BE first.` },
  pastSimple: (s, v, _a, p) => p === "aff"
    ? { full: `${s.s} ${v.past} ${v.obj} yesterday.`, answer: v.past, label: "pastSimple", explain: v.irr ? `${v.b} es irregular: pasado = ${v.past}.` : `Pasado regular: ${v.b} + -ed = ${v.past}.`, explainEn: v.irr ? `Irregular past.` : `Regular -ed past.` }
    : p === "neg"
      ? { full: `${s.s} did not ${v.b} ${v.obj} yesterday.`, answer: `did not ${v.b}`, label: "pastSimple", explain: `Negación en pasado: did not + BASE (${v.b}), no ${v.past}.`, explainEn: `did not + base form.` }
      : { full: `Did ${low(s.s)} ${v.b} ${v.obj} yesterday?`, answer: "Did", label: "pastSimple", explain: `Pregunta en pasado: Did + sujeto + verbo base.`, explainEn: `Did + subject + base form.` },
  pastCont: (s, v, _a, p) => p === "aff"
    ? { full: `${s.s} ${s.bePast} ${v.ing} ${v.obj} at eight o'clock.`, answer: `${s.bePast} ${v.ing}`, label: "pastCont", explain: `Pasado continuo = ${s.bePast} + ${v.ing}.`, explainEn: `was/were + -ing.` }
    : p === "neg"
      ? { full: `${s.s} ${s.bePast} not ${v.ing} ${v.obj} at eight o'clock.`, answer: `${s.bePast} not ${v.ing}`, label: "pastCont", explain: `Negación: ${s.bePast} + not + ${v.ing}.`, explainEn: `${s.bePast} + not + -ing.` }
      : { full: `${s.bePast[0].toUpperCase() + s.bePast.slice(1)} ${low(s.s)} ${v.ing} ${v.obj}?`, answer: s.bePast[0].toUpperCase() + s.bePast.slice(1), label: "pastCont", explain: `Pregunta: ${s.bePast} + sujeto + ${v.ing}.`, explainEn: `was/were first.` },
  futureWill: (s, v, _a, p) => p === "aff"
    ? { full: `${s.s} will ${v.b} ${v.obj} tomorrow.`, answer: `will ${v.b}`, label: "futureWill", explain: `WILL + verbo base, sin TO y sin -s.`, explainEn: `will + base form.` }
    : p === "neg"
      ? { full: `${s.s} will not ${v.b} ${v.obj} tomorrow.`, answer: `will not ${v.b}`, label: "futureWill", explain: `Negación: will not (won't) + base.`, explainEn: `will not + base.` }
      : { full: `Will ${low(s.s)} ${v.b} ${v.obj} tomorrow?`, answer: "Will", label: "futureWill", explain: `Pregunta: Will + sujeto + base.`, explainEn: `Will + subject + base.` },
  goingTo: (s, v, _a, p) => p === "aff"
    ? { full: `${s.s} ${s.be} going to ${v.b} ${v.obj} next week.`, answer: `${s.be} going to ${v.b}`, label: "goingTo", explain: `Planes: be (${s.be}) + going to + verbo base.`, explainEn: `be going to + base.` }
    : p === "neg"
      ? { full: `${s.s} ${s.be} not going to ${v.b} ${v.obj} next week.`, answer: `${s.be} not going to ${v.b}`, label: "goingTo", explain: `Negación: ${s.be} + not + going to.`, explainEn: `${s.be} not going to.` }
      : { full: `${s.be[0].toUpperCase() + s.be.slice(1)} ${low(s.s)} going to ${v.b} ${v.obj}?`, answer: s.be[0].toUpperCase() + s.be.slice(1), label: "goingTo", explain: `Pregunta: ${s.be} + sujeto + going to.`, explainEn: `BE first.` },
  presentPerfect: (s, v, _a, p) => {
    const h = s.third ? "has" : "have";
    if (p === "aff") return { full: `${s.s} ${h} already ${v.pp} ${v.obj}.`, answer: `${h} already ${v.pp}`, label: "presentPerfect", explain: `Presente perfecto = ${h} + participio (${v.pp}). ALREADY va en el medio.`, explainEn: `${h} + past participle.` };
    if (p === "neg") return { full: `${s.s} ${h} not ${v.pp} ${v.obj} yet.`, answer: `${h} not ${v.pp}`, label: "presentPerfect", explain: `Negación: ${h} + not + participio. YET va al final.`, explainEn: `${h} not + participle, YET at the end.` };
    const H = s.third ? "Has" : "Have";
    return { full: `${H} ${low(s.s)} ${v.pp} ${v.obj} yet?`, answer: H, label: "presentPerfect", explain: `Pregunta: ${H} + sujeto + participio.`, explainEn: `${H} + subject + participle.` };
  },
  perfectCont: (s, v, _a, p) => {
    const h = s.third ? "has" : "have";
    if (p === "q") return { full: `How long ${h === "has" ? "has" : "have"} ${low(s.s)} been ${v.ing} ${v.obj}?`, answer: h, label: "perfectCont", explain: `How long + ${h} + sujeto + been + -ing (duración hasta ahora).`, explainEn: `How long + have/has + been + -ing.` };
    return { full: `${s.s} ${h} been ${v.ing} ${v.obj} for two hours.`, answer: `${h} been ${v.ing}`, label: "perfectCont", explain: `Acción que empezó antes y sigue: ${h} been + ${v.ing} + FOR/SINCE.`, explainEn: `${h} been + -ing + for/since.` };
  },
  pastPerfect: (s, v, _a, _p) => ({ full: `${s.s} had ${v.pp} ${v.obj} before the meeting started.`, answer: `had ${v.pp}`, label: "pastPerfect", explain: `Pasado anterior a otro pasado: had + participio (${v.pp}).`, explainEn: `had + past participle.` }),
  canModal: (s, v, _a, p) => p === "neg"
    ? { full: `${s.s} cannot ${v.b} ${v.obj}.`, answer: `cannot ${v.b}`, label: "canModal", explain: `can + not = cannot / can't, siempre con verbo base.`, explainEn: `cannot + base form.` }
    : { full: `${s.s} can ${v.b} ${v.obj}.`, answer: `can ${v.b}`, label: "canModal", explain: `CAN nunca lleva -s ni TO: can + ${v.b}.`, explainEn: `can + base form, no TO.` },
  shouldModal: (s, v, _a, _p) => ({ full: `${s.s} should ${v.b} ${v.obj}.`, answer: `should ${v.b}`, label: "shouldModal", explain: `Consejo: should + verbo base, sin TO.`, explainEn: `should + base form.` }),
};

function conjExercises(r: Rand, d: Drill, id: string): Exercise[] {
  const tenses = (d.args?.tenses as string[] | undefined) || ["presentSimple"];
  const pols = (d.args?.pols as Pol[] | undefined) || ["aff", "neg", "q"];
  const verbs = verbsByTag(d.tag);
  const out: Exercise[] = [];
  for (let i = 0; i < d.n; i++) {
    const t = pick(r, tenses), s = pick(r, SUBJECTS), v = pick(r, verbs), a = pick(r, ADJECTIVES), p = pick(r, pols);
    const b = B[t] ? B[t](s, v, a, p) : B.presentSimple(s, v, a, p);
    const text = blankOut(b.full, b.answer);
    const base = {
      id: `${id}-${i}`, ipa: ipaOf(b.full), explain: `${b.explain}  →  ${b.full}`,
      explainEn: b.explainEn, answer: b.answer,
    };
    if (r() < 0.5) {
      const cands = [v.b, v.s, v.past, v.pp, v.ing, `${s.be} ${v.ing}`, `will ${v.b}`, `${s.third ? "do not" : "does not"} ${v.b}`, `has ${v.pp}`]
        .filter(w => w.toLowerCase() !== b.answer.toLowerCase());
      const wrong = distinct(r, cands, 3, w => w.toLowerCase());
      out.push({ ...base, kind: "mcq", q: `Elegí la forma correcta (${TENSE_LABEL[b.label]})`, qEn: `Choose the correct form`, text, options: shuffle(r, [b.answer, ...wrong]) });
    } else {
      out.push({ ...base, kind: "fill", q: `Completá con ${TENSE_LABEL[b.label]}. Verbo: ${v.b} (${v.es})`, qEn: `Complete the sentence`, text });
    }
  }
  return out;
}

function errorFixExercises(r: Rand, d: Drill, id: string): Exercise[] {
  return sample(r, errorsByTag(d.tag), d.n).map((e, i) => ({
    id: `${id}-${i}`, kind: "correct" as const,
    q: "Esta oración tiene un error. Escribila correctamente.",
    qEn: "This sentence has a mistake. Rewrite it correctly.",
    text: e.bad, answer: e.good, ipa: e.ipa,
    explain: `${e.why}  →  ${e.good}`, explainEn: e.whyEn,
  }));
}

function textFixExercises(r: Rand, d: Drill, id: string): Exercise[] {
  const errs = sample(r, errorsByTag(d.tag), d.n);
  const good = sentencesByTag(d.tag);
  return errs.map((e, i) => {
    const fillers = distinct(r, good, 3, s => s.en, sentencesByTag()).map(s => s.en).filter(x => x !== e.bad);
    const opts = shuffle(r, [e.bad, ...fillers]);
    return {
      id: `${id}-${i}`, kind: "mcq" as const,
      q: "Leé el texto y marcá la oración MAL escrita.",
      qEn: "Read the text and choose the sentence that is wrong.",
      text: opts.map((o, n) => `${n + 1}. ${o}`).join("\n"),
      options: opts, answer: e.bad, ipa: e.ipa,
      explain: `Correcta: "${e.good}". ${e.why}`, explainEn: e.whyEn,
    };
  });
}

function wordOrderExercises(r: Rand, d: Drill, id: string): Exercise[] {
  return sample(r, sentencesByTag(d.tag), d.n).map((s, i) => {
    const words = s.en.replace(/[.?!]$/, "").split(" ");
    return {
      id: `${id}-${i}`, kind: "order" as const,
      q: `Ordená las palabras: "${s.es}"`, qEn: "Put the words in order",
      words: shuffle(r, words), answer: s.en.replace(/[.?!]$/, ""),
      alts: [s.en], ipa: s.ipa, audio: s.en, audioEs: s.es,
      explain: `Orden correcto: ${s.en}`, explainEn: "Subject + verb + object is the usual English order.",
    };
  });
}

function vocabImageExercises(r: Rand, d: Drill, id: string): Exercise[] {
  const pool = vocabByTag(d.tag);
  return sample(r, pool, d.n).map((v, i) => {
    const mode = i % 3;
    if (mode === 0) {
      const opts = shuffle(r, [v.en, ...distinct(r, pool.filter(x => x.en !== v.en), 3, x => x.en, vocabByTag().filter(x => x.en !== v.en)).map(x => x.en)]);
      return { id: `${id}-${i}`, kind: "mcq" as const, q: v.img ? "¿Qué es esto?" : "¿De qué palabra habla?", qEn: v.img ? "What is it?" : "Which word is it?", image: v.img || undefined, text: v.img ? undefined : v.use, options: opts, answer: v.en, ipa: v.ipa, audio: v.en, audioEs: v.es, explain: `${v.en} = ${v.es}`, explainEn: v.use };
    }
    if (mode === 1) {
      const opts = shuffle(r, [v.use, ...distinct(r, pool.filter(x => x.use !== v.use), 3, x => x.use, vocabByTag().filter(x => x.use !== v.use)).map(x => x.use)]);
      return { id: `${id}-${i}`, kind: "mcq" as const, q: `¿Para qué sirve? (${v.en})`, qEn: "What is it for?", image: v.img || undefined, options: opts, answer: v.use, ipa: ipaOf(v.use), audio: v.use, audioEs: v.useEs, explain: `${v.use} — ${v.useEs}`, explainEn: v.use };
    }
    return {
      id: `${id}-${i}`, kind: "fill" as const, q: `Escribí una oración con "${v.en}" usando THIS IS.`,
      qEn: `Write a sentence with "${v.en}".`, image: v.img || undefined, audioEs: v.es, text: `___`,
      answer: `This is ${v.en}`, alts: [`This is ${v.en}.`, `It is ${v.en}`, `It's ${v.en}`],
      ipa: ipaOf(`This is ${v.en}`), explain: `Modelo: "This is ${v.en}." (${v.es}). También: "It is ${v.en}."`, explainEn: v.use,
    };
  });
}

function vocabWriteExercises(r: Rand, d: Drill, id: string): Exercise[] {
  return sample(r, vocabByTag(d.tag), d.n).map((v, i) => ({
    id: `${id}-${i}`, kind: "fill" as const,
    q: v.img ? `Escribí en inglés lo que ves (${v.es})` : `Escribí en inglés: ${v.es}`, qEn: "Write it in English",
    image: v.img || undefined, text: v.img ? "___" : v.use, answer: v.en, alts: [v.en.replace(/^(a|an|the) /, "")],
    ipa: v.ipa, audio: v.en, audioEs: v.es, explain: `${v.en} — se dice "${esPhon(v.ipa)}" — ${v.es}`, explainEn: v.use,
  }));
}

function listeningExercises(r: Rand, d: Drill, id: string): Exercise[] {
  const pool = listeningsByTag(d.tag);
  const out: Exercise[] = [];
  let i = 0;
  while (out.length < d.n) {
    const l = pick(r, pool);
    const script = l.lines.map(x => x.text).join(" ");
    for (const q of shuffle(r, l.qs)) {
      if (out.length >= d.n) break;
      out.push({
        id: `${id}-${i++}`, kind: "mcq", q: q.qEs, qEn: q.q,
        audio: script, hideText: true,
        text: l.lines.map(x => `${x.who}: ${x.text}`).join("\n"),
        options: shuffle(r, q.options), answer: q.options[q.a],
        explain: `Audio: "${l.title}" (${l.titleEs}). Respuesta: ${q.options[q.a]}.`,
        explainEn: `Listen again and read the transcript.`,
      });
    }
  }
  return out;
}

function readingExercises(r: Rand, d: Drill, id: string): Exercise[] {
  const pool = readingsByTag(d.tag);
  const out: Exercise[] = [];
  let i = 0;
  while (out.length < d.n) {
    const t = pick(r, pool);
    for (const q of shuffle(r, t.qs)) {
      if (out.length >= d.n) break;
      out.push({
        id: `${id}-${i++}`, kind: "mcq", q: q.qEs, qEn: q.q,
        text: t.text.join("\n\n"), audio: t.text.join(" "),
        options: shuffle(r, q.options), answer: q.options[q.a],
        explain: `Texto: "${t.title}" (${t.titleEs}).`, explainEn: "Read the text again to check.",
      });
    }
  }
  return out;
}

function gapFillExercises(r: Rand, d: Drill, id: string): Exercise[] {
  const skip = new Set(["the", "a", "an", "is", "am", "are", "i", "my", "to"]);
  return sample(r, sentencesByTag(d.tag), d.n).map((s, i) => {
    const words = s.en.replace(/[.?!]$/, "").split(" ");
    const idxs = words.map((w, n) => n).filter(n => words[n].length > 2 && !skip.has(words[n].toLowerCase()));
    const k = idxs.length ? pick(r, idxs) : 1;
    const answer = words[k].replace(/[.,?!]/g, "");
    const text = words.map((w, n) => (n === k ? "___" : w)).join(" ") + ".";
    return {
      id: `${id}-${i}`, kind: "fill" as const,
      q: `Completá el hueco. Significado: "${s.es}"`, qEn: "Fill in the gap",
      text, answer, ipa: s.ipa, audio: s.en, audioEs: s.es,
      explain: `Oración completa: ${s.en}`, explainEn: s.en,
    };
  });
}

function matchingExercises(r: Rand, d: Drill, id: string): Exercise[] {
  const pool = vocabByTag(d.tag);
  const out: Exercise[] = [];
  for (let i = 0; i < d.n; i++) {
    const items = distinct(r, pool, 4, v => v.en, vocabByTag());
    out.push({
      id: `${id}-${i}`, kind: "match",
      q: "Arrastrá cada palabra a su traducción.", qEn: "Match the words with their meaning.",
      pairs: items.map(v => [v.en, v.es] as [string, string]),
      answer: "", ipa: items.map(v => v.ipa).join("  "),
      explain: items.map(v => `${v.en} ${v.ipa} = ${v.es}`).join(" · "),
      explainEn: items.map(v => `${v.en}: ${v.use}`).join(" "),
    });
  }
  return out;
}

function translateExercises(r: Rand, d: Drill, id: string): Exercise[] {
  return sample(r, sentencesByTag(d.tag), d.n).map((s, i) => ({
    id: `${id}-${i}`, kind: "fill" as const,
    q: "Traducí al inglés:", qEn: "Translate into English:",
    text: s.es, answer: s.en, alts: [s.en.replace(/[.?!]$/, "")],
    ipa: s.ipa, audio: s.en, audioEs: s.es,
    explain: `${s.en} — se dice "${esPhon(s.ipa)}"`, explainEn: s.en,
  }));
}

function spellingExercises(r: Rand, d: Drill, id: string): Exercise[] {
  return sample(r, sentencesByTag(d.tag), d.n).map((s, i) => ({
    id: `${id}-${i}`, kind: "fill" as const,
    q: "Dictado: escuchá y escribí exactamente lo que oís.",
    qEn: "Dictation: listen and write what you hear.",
    audio: s.en, audioEs: s.es, hideText: true, text: s.en, answer: s.en, alts: [s.en.replace(/[.?!]$/, "")],
    ipa: s.ipa, explain: `${s.en}  —  ${s.es}`, explainEn: s.en,
  }));
}

const GENS = {
  conj: conjExercises, errorFix: errorFixExercises, textFix: textFixExercises,
  wordOrder: wordOrderExercises, vocabImage: vocabImageExercises, vocabWrite: vocabWriteExercises,
  listening: listeningExercises, reading: readingExercises, gapFill: gapFillExercises,
  matching: matchingExercises, translate: translateExercises, spelling: spellingExercises,
};

/** Construye una tanda de ejercicios para un módulo. Cambiar `seed` = tanda nueva. */
export function buildExercises(drills: Drill[], seed: number, shuffled = true): Exercise[] {
  const r = rng(seed || 1);
  const out: Exercise[] = [];
  drills.forEach((d, n) => {
    const fn = GENS[d.gen];
    if (fn) out.push(...fn(rng(hash(`${seed}-${d.gen}-${d.tag}-${n}`)), d, `${d.gen}${n}`));
  });
  return shuffled ? shuffle(r, out) : out;
}

/** Tamaño aproximado del banco: cuántos ejercicios distintos puede producir el sistema. */
export function bankSize(): number {
  const tenses = Object.keys(B).length, pols = 3;
  const conj = VERBS.length * SUBJECTS.length * tenses * pols;
  return conj + errorsByTag().length * 2 + sentencesByTag().length * 4 + vocabByTag().length * 4;
}
