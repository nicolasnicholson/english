// Chequeo runnable del motor de ejercicios: `npm run selftest`.
// Verifica que todo lo generado sea corregible (la respuesta correcta valida como correcta).
import assert from "node:assert";
import { MODULES } from "./lib/curriculum";
import { buildExercises } from "./lib/generators";
import { isCorrect } from "./lib/check";
import fs from "node:fs";
import type { Exercise } from "./lib/types";
import { esPhon } from "./lib/phon";
import { VOCAB } from "./lib/banks/vocab";
import { SENTENCES } from "./lib/banks/sentences";
import { buildWordExercises } from "./lib/wordex";
import type { Word } from "./lib/words";

function checkOne(ex: Exercise, where: string) {
  assert.ok(ex.q, `${where}: sin consigna (${ex.id})`);
  assert.ok(ex.explain, `${where}: sin explicación (${ex.id})`);

  if (ex.kind === "match") {
    const pairs = ex.pairs || [];
    assert.ok(pairs.length >= 2, `${where}: match sin pares`);
    const map = Object.fromEntries(pairs.map(([l, r]) => [l, r]));
    assert.ok(isCorrect(ex, JSON.stringify(map)), `${where}: match correcto marcado como error`);
    return;
  }

  assert.ok(ex.answer && ex.answer.trim(), `${where}: respuesta vacía (${ex.id} / ${ex.kind})`);
  assert.ok(isCorrect(ex, ex.answer), `${where}: la respuesta correcta no valida → "${ex.answer}" (${ex.id})`);

  if (ex.kind === "mcq") {
    assert.ok((ex.options || []).includes(ex.answer), `${where}: la respuesta no está entre las opciones (${ex.id})`);
    assert.ok(new Set(ex.options).size === (ex.options || []).length, `${where}: opciones repetidas (${ex.id})`);
    assert.ok((ex.options || []).length >= 2, `${where}: menos de 2 opciones (${ex.id})`);
  }
  if (ex.kind === "order") {
    const a = (ex.answer || "").split(" ").slice().sort().join("|");
    const b = (ex.words || []).slice().sort().join("|");
    assert.equal(b, a, `${where}: las fichas no coinciden con la respuesta (${ex.id})`);
  }
  if (ex.kind === "fill" && ex.text && ex.text !== "___" && !ex.hideText) {
    // los de completar con oración deben tener hueco visible o ser traducción
    assert.ok(ex.text.includes("___") || ex.q.startsWith("Traducí") || !!ex.image, `${where}: fill sin hueco (${ex.id}): ${ex.text}`);
  }
}

let n = 0;
for (const seed of [1, 7, 42, 1234, 99999, 2 ** 20]) {
  for (const m of MODULES) {
    const prac = buildExercises(m.drills, seed);
    const exam = buildExercises(m.exam, seed + 1);
    assert.ok(prac.length >= 12, `Módulo ${m.id}: solo ${prac.length} ejercicios de práctica`);
    assert.ok(exam.length >= 18, `Módulo ${m.id}: examen de solo ${exam.length} ejercicios`);
    for (const ex of prac) checkOne(ex, `M${m.id} práctica seed${seed}`);
    for (const ex of exam) checkOne(ex, `M${m.id} examen seed${seed}`);
    n += prac.length + exam.length;
  }
}

// Tandas distintas con seeds distintos
const a = buildExercises(MODULES[2].drills, 1).map(e => e.text || e.answer).join("|");
const b = buildExercises(MODULES[2].drills, 2).map(e => e.text || e.answer).join("|");
assert.notEqual(a, b, "Dos seeds distintos generaron la misma tanda");

// Todos los módulos tienen teoría
for (const m of MODULES) assert.ok(m.lessons.length > 0, `Módulo ${m.id} sin lecciones`);


// ---- fonetica escrita en espanol ----
for (const [ipa, want] of [
  ["/ˈæpəɫ/", "ápal"],
  ["/ˈdɔɡ/", "dog"],
  ["/ˈhaʊs/", "jaus"],
  ["/ˈɪŋɡlɪʃ/", "ínglish"],
  ["/ˈθɪŋk/", "zink"],
] as [string, string][]) {
  assert.equal(esPhon(ipa), want, `fonetica de ${ipa}`);
}
// nunca queda un simbolo IPA suelto en pantalla
for (const v of VOCAB) {
  const out = esPhon(v.ipa);
  assert.ok(out, `sin fonetica: ${v.en}`);
  assert.ok(!/[ɐ-ʯˈˌ]/.test(out), `quedo IPA sin traducir en "${v.en}": ${out}`);
}
for (const st of SENTENCES) {
  const out = esPhon(st.ipa);
  assert.ok(!/[ɐ-ʯˈˌ]/.test(out), `quedo IPA sin traducir en "${st.en}": ${out}`);
}

// ---- ejercicios del banco de 2000 palabras ----
const words = JSON.parse(fs.readFileSync("public/words.json", "utf8")) as Word[];
assert.equal(words.length, 2000, "el banco no tiene 2000 palabras");
assert.equal(words.filter(w => w.band === 1).length, 1000, "la primera tanda no tiene 1000");
assert.equal(words.filter(w => w.band === 2).length, 1000, "la segunda tanda no tiene 1000");
assert.ok(words.every(w => w.ipa), "hay palabras sin fonetica");
for (let k = 0; k < 20; k++) {
  const exs = buildWordExercises(words, 12);
  assert.equal(exs.length, 12, "la tanda de palabras salio corta");
  for (const ex of exs) checkOne(ex, "palabras");
}

console.log(`OK — ${n} ejercicios de módulos + fonética + banco de ${words.length} palabras.`);
