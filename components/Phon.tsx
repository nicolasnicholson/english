"use client";
import { speak } from "@/lib/audio";
import { esPhon } from "@/lib/phon";
import Icon from "./Icon";

/** Botón de audio en inglés. */
export function Speak({ text, rate, className = "" }: { text: string; rate?: number; className?: string }) {
  return (
    <button
      type="button" onClick={() => speak(text, "en", rate)}
      title={`Escuchar en inglés: ${text}`} aria-label="Escuchar en inglés"
      className={`btn text-sm px-2 py-1 shrink-0 ${className}`}
    >
      <Icon n="volume" /><span className="ml-1 text-[0.7rem] font-bold tracking-wide">EN</span>
    </button>
  );
}

/** Botón de audio en español. */
export function SpeakEs({ text, className = "" }: { text: string; className?: string }) {
  return (
    <button
      type="button" onClick={() => speak(text, "es")}
      title={`Escuchar en español: ${text}`} aria-label="Escuchar en español"
      className={`btn text-sm px-2 py-1 shrink-0 ${className}`}
    >
      <Icon n="translate" /><span className="ml-1 text-[0.7rem] font-bold tracking-wide">ES</span>
    </button>
  );
}

/** Los dos botones juntos: inglés y español. */
export function SpeakBoth({ en, es, className = "" }: { en: string; es?: string; className?: string }) {
  return (
    <span className={`inline-flex gap-1 ${className}`}>
      <Speak text={en} />
      {es && <SpeakEs text={es} />}
    </span>
  );
}

/** Fonética escrita en español. */
export function Phon({ ipa, className = "" }: { ipa?: string; className?: string }) {
  const t = esPhon(ipa);
  if (!t) return null;
  return <span className={`ipa ${className}`} title="Se pronuncia así (escrito en español)">{t}</span>;
}

/** Frase: inglés, cómo se pronuncia y traducción, con audio en los dos idiomas. */
export function Phrase({ en, ipa, es }: { en: string; ipa: string; es?: string }) {
  return (
    <div className="flex items-start gap-2 py-1.5">
      <SpeakBoth en={en} es={es} className="pt-0.5" />
      <div className="min-w-0">
        <p className="font-medium leading-snug">{en}</p>
        <Phon ipa={ipa} className="text-sm leading-snug block" />
        {es && <p className="text-[var(--color-muted)] text-sm leading-snug">{es}</p>}
      </div>
    </div>
  );
}
