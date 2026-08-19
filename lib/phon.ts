// Fonética escrita en español (no en simbolos IPA).
// Los bancos guardan IPA; todo lo que se muestra en pantalla pasa por esPhon().
// ponytail: tabla de simbolos + 4 arreglos ortograficos, sin motor fonológico.
// Techo: es una aproximación, no una transcripción exacta.

// Símbolos de 2+ caracteres primero (el orden importa).
const MAP: [string, string][] = [
  // diptongos
  ["eɪ", "ei"], ["aɪ", "ai"], ["ɔɪ", "oi"], ["ɑɪ", "ai"], ["aʊ", "au"], ["ɑʊ", "au"],
  ["əʊ", "ou"], ["oʊ", "ou"], ["ɪə", "ia"], ["eə", "ea"], ["ɛə", "ea"], ["ʊə", "ua"],
  ["iə", "ia"], ["uə", "ua"],
  // africadas
  ["tʃ", "ch"], ["dʒ", "y"],
  // vocales largas
  ["iː", "i"], ["uː", "u"], ["ɑː", "a"], ["ɔː", "o"], ["ɜː", "er"], ["əː", "er"],
  // vocales
  ["i", "i"], ["ɪ", "i"], ["e", "e"], ["ɛ", "e"], ["æ", "a"], ["a", "a"], ["ɑ", "a"],
  ["ɒ", "o"], ["ɔ", "o"], ["o", "o"], ["ʌ", "a"], ["ə", "a"], ["ɐ", "a"], ["ɜ", "er"],
  ["ɝ", "er"], ["ɚ", "er"], ["ʊ", "u"], ["u", "u"], ["ʉ", "u"], ["y", "i"],
  // consonantes
  ["p", "p"], ["b", "b"], ["t", "t"], ["d", "d"], ["k", "k"], ["ɡ", "g"], ["g", "g"],
  ["f", "f"], ["v", "v"], ["θ", "z"], ["ð", "d"], ["s", "s"], ["z", "s"],
  ["ʃ", "sh"], ["ʒ", "sh"], ["h", "j"], ["m", "m"], ["n", "n"], ["ŋ", "ng"],
  ["l", "l"], ["ɫ", "l"], ["r", "r"], ["ɹ", "r"], ["ɾ", "r"], ["j", "y"], ["w", "u"],
  ["x", "j"], ["ʔ", ""], ["ˑ", ""], ["ː", ""], ["ʲ", ""], ["̩", ""], ["̃", ""],
];

const ACCENT: Record<string, string> = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };
const VOWELS = "aeiou";

/** Una palabra IPA -> escritura española, con tilde en la sílaba tónica. */
function word(ipa: string): string {
  let out = "";
  let stressAt = -1;      // posición en `out` donde arranca la sílaba tónica
  let i = 0;
  while (i < ipa.length) {
    const c = ipa[i];
    if (c === "ˈ") { stressAt = out.length; i++; continue; }
    if (c === "ˌ" || c === "." || c === "-") { i++; continue; }
    const hit = MAP.find(([k]) => ipa.startsWith(k, i));
    if (hit) { out += hit[1]; i += hit[0].length; }
    else { out += c; i++; }
  }

  // la n nasal ya arrastra la consonante: "ingglish" -> "inglish", "zingk" -> "zink"
  out = out.replace(/ng([gk])/g, "n$1");
  // ortografía española: g suena /x/ ante e/i -> gue/gui
  out = out.replace(/g([ei])/g, "gu$1");
  // "y" pegada a consonante lee mejor como "i" (ej. /j/ final)
  out = out.replace(/y(?![aeiouáéíóú])/g, "i");
  // triples repetidas
  out = out.replace(/(.)\1\1+/g, "$1$1");

  // en monosilabos la tilde no aporta nada: "dog" se lee igual que "dóg"
  const groups = (out.match(/[aeiou]+/g) || []).length;
  if (stressAt >= 0 && groups > 1) {
    // la "u" muda de gue/gui no lleva tilde
    for (let k = Math.min(stressAt, out.length - 1); k < out.length; k++) {
      const v = out[k];
      if (!VOWELS.includes(v)) continue;
      if (v === "u" && k > 0 && out[k - 1] === "g" && VOWELS.includes(out[k + 1] || "")) continue;
      // diptongo: la tilde va en la vocal fuerte
      const next = out[k + 1];
      if ((v === "i" || v === "u") && next && "aeo".includes(next)) continue;
      return out.slice(0, k) + (ACCENT[v] || v) + out.slice(k + 1);
    }
  }
  return out;
}

/** IPA (una palabra o una oración entre barras) -> fonética escrita en español. */
export function esPhon(ipa: string | undefined): string {
  if (!ipa) return "";
  const body = ipa.trim().replace(/^\/+|\/+$/g, "").replace(/^\[|\]$/g, "");
  if (!body) return "";
  return body.split(/\s+/).map(word).filter(Boolean).join(" ");
}

/** Leyenda de los sonidos que el español no tiene. */
export const PHON_LEGEND: [string, string][] = [
  ["z", "lengua entre los dientes (think, three)"],
  ["d", "entre dientes y suave en THE, THIS, THAT"],
  ["s", "silbada y con voz en IS, HAS, ZOO"],
  ["sh", "como pedir silencio (she, wash)"],
  ["r", "suave, la lengua no toca el paladar (red)"],
  ["v", "labio de abajo con los dientes de arriba (very)"],
  ["j", "aspirada y suave, no como la jota (house)"],
  ["ng", "la n queda en la nariz (song)"],
];
