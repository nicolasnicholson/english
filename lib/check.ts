// Corrección tolerante: ignora mayúsculas, puntuación y contracciones.
import type { Exercise } from "./types";

const EXPAND: [RegExp, string][] = [
  [/\bi'm\b/g, "i am"], [/\bdon't\b/g, "do not"], [/\bdoesn't\b/g, "does not"],
  [/\bdidn't\b/g, "did not"], [/\bisn't\b/g, "is not"], [/\baren't\b/g, "are not"],
  [/\bwasn't\b/g, "was not"], [/\bweren't\b/g, "were not"], [/\bcan't\b/g, "cannot"],
  [/\bcannot\b/g, "can not"], [/\bwon't\b/g, "will not"], [/\bwouldn't\b/g, "would not"],
  [/\bshouldn't\b/g, "should not"], [/\bmustn't\b/g, "must not"], [/\bhaven't\b/g, "have not"],
  [/\bhasn't\b/g, "has not"], [/\bhadn't\b/g, "had not"], [/\bit's\b/g, "it is"],
  [/\bhe's\b/g, "he is"], [/\bshe's\b/g, "she is"], [/\bthat's\b/g, "that is"],
  [/\bthere's\b/g, "there is"], [/\bwe're\b/g, "we are"], [/\bthey're\b/g, "they are"],
  [/\byou're\b/g, "you are"], [/\bi've\b/g, "i have"], [/\bwe've\b/g, "we have"],
  [/\bthey've\b/g, "they have"], [/\byou've\b/g, "you have"], [/\bi'll\b/g, "i will"],
  [/\bwe'll\b/g, "we will"], [/\bhe'll\b/g, "he will"], [/\bshe'll\b/g, "she will"],
  [/\bthey'll\b/g, "they will"], [/\byou'll\b/g, "you will"], [/\bi'd\b/g, "i would"],
];

export function norm(s: string): string {
  let x = " " + s.toLowerCase().replace(/[’´`]/g, "'").trim() + " ";
  for (const [re, to] of EXPAND) x = x.replace(re, to);
  return x.replace(/[.,!?;:"“”()]/g, " ").replace(/\s+/g, " ").trim();
}

export function isCorrect(ex: Exercise, input: string): boolean {
  const got = norm(input);
  if (!got) return false;
  if (ex.kind === "match") {
    try {
      const map = JSON.parse(input) as Record<string, string>;
      return (ex.pairs || []).every(([l, r]) => norm(map[l] || "") === norm(r));
    } catch { return false; }
  }
  const oks = [ex.answer, ...(ex.alts || [])].map(norm);
  return oks.includes(got);
}

/** Diferencia palabra a palabra para mostrar dónde falló (ejercicios de corregir/ordenar). */
export function diffWords(answer: string, input: string): { w: string; ok: boolean }[] {
  const a = norm(answer).split(" ");
  const b = norm(input).split(" ");
  return b.map((w, i) => ({ w, ok: a[i] === w }));
}
