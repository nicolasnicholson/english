"use client";

// Sonidos sin archivos: WebAudio para efectos, SpeechSynthesis para el inglés hablado.
// ponytail: sin mp3s externos — TTS del navegador da listening ilimitado y offline.

let ctx: AudioContext | null = null;
function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function beep(freq: number, dur: number, when = 0, type: OscillatorType = "sine", vol = 0.16) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  const t = a.currentTime + when;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(a.destination);
  o.start(t); o.stop(t + dur + 0.02);
}

export const sfx = {
  correct() { beep(660, 0.12, 0); beep(880, 0.18, 0.09); beep(1320, 0.25, 0.18, "sine", 0.1); },
  wrong() { beep(220, 0.18, 0, "square", 0.09); beep(160, 0.28, 0.12, "square", 0.09); },
  click() { beep(520, 0.05, 0, "triangle", 0.06); },
  drop() { beep(380, 0.07, 0, "triangle", 0.08); },
  levelUp() { [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.3, i * 0.11, "sine", 0.12)); },
  fail() { [400, 340, 280].forEach((f, i) => beep(f, 0.3, i * 0.14, "sawtooth", 0.07)); },
};

// Voces del navegador: una en inglés y otra en español (el audio va en los dos idiomas).
type Lang = "en" | "es";
const voices: Record<Lang, SpeechSynthesisVoice | null> = { en: null, es: null };

function pickVoice(lang: Lang): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  if (voices[lang]) return voices[lang];
  const vs = window.speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(lang));
  voices[lang] = lang === "en"
    ? vs.find(v => /en-GB/i.test(v.lang) && /female|zira|hazel|libby/i.test(v.name))
      || vs.find(v => /en-US/i.test(v.lang)) || vs[0] || null
    : vs.find(v => /es-(AR|MX|US|419)/i.test(v.lang)) || vs[0] || null;
  return voices[lang];
}

if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => { voices.en = null; voices.es = null; pickVoice("en"); pickVoice("es"); };
}

/** Lee un texto en voz alta. `lang` elige la voz: inglesa o española. */
export function speak(text: string, lang: Lang = "en", rate?: number, onEnd?: () => void) {
  if (typeof window === "undefined" || !window.speechSynthesis) { onEnd?.(); return; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice(lang);
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lang === "en" ? "en-US" : "es-ES";
  u.rate = rate ?? (lang === "en" ? 0.95 : 1);
  u.pitch = 1;
  if (onEnd) u.onend = onEnd;
  window.speechSynthesis.speak(u);
}

export const stopSpeak = () => { if (typeof window !== "undefined") window.speechSynthesis?.cancel(); };
export const ttsAvailable = () => typeof window !== "undefined" && !!window.speechSynthesis;
export const voiceFor = (lang: Lang) => pickVoice(lang);
