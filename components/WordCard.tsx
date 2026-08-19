"use client";
import { useState } from "react";
import type { Word } from "@/lib/words";
import { speak } from "@/lib/audio";
import { Phon } from "./Phon";
import Icon from "./Icon";

/** Una palabra: foto + palabra + cómo se pronuncia. La traducción se muestra solo si la pedís. */
export default function WordCard({ word, showEs }: { word: Word; showEs: boolean }) {
  const [open, setOpen] = useState(false);
  const es = showEs || open;

  return (
    <div className="card p-3 space-y-2">
      <div className="aspect-square rounded-xl overflow-hidden bg-white/5 border border-[var(--color-line)] grid place-items-center">
        {word.img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={word.img} alt={word.w} loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <Icon n="words" size={28} className="text-[var(--color-muted)]" />
        )}
      </div>

      <div>
        <p className="font-bold text-lg leading-tight">{word.w}</p>
        <Phon ipa={word.ipa} className="text-sm block" />
      </div>

      <div className="flex gap-1.5">
        <button className="btn text-xs px-2 py-1" onClick={() => speak(word.w, "en")} title="Escuchar en inglés">
          <Icon n="volume" size={14} /><span className="ml-1 font-bold">EN</span>
        </button>
        <button className="btn text-xs px-2 py-1" onClick={() => speak(word.es || word.w, "es")} title="Escuchar en español">
          <Icon n="translate" size={14} /><span className="ml-1 font-bold">ES</span>
        </button>
        {!showEs && (
          <button className="btn text-xs px-2 py-1 ml-auto" onClick={() => setOpen(o => !o)} title="Ver la traducción">
            <Icon n="eye" size={14} />
          </button>
        )}
      </div>

      {word.def && <p className="text-xs text-[var(--color-muted)] leading-snug line-clamp-3">{word.def}</p>}
      {es && word.es && <p className="text-sm text-emerald-300 leading-snug">{word.es}</p>}
      {word.pos && <p className="text-[0.68rem] uppercase tracking-wider text-[var(--color-muted)]">{word.pos}</p>}
    </div>
  );
}
