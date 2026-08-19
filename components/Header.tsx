"use client";
import Link from "next/link";
import { useProgress, PASS_MARK } from "@/lib/progress";
import { MODULES } from "@/lib/curriculum";
import Icon from "./Icon";

export default function Header() {
  const { p, ready, setSound, reset } = useProgress();
  const passed = MODULES.filter(m => (p.passed[m.id] || 0) >= PASS_MARK).length;

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-[rgba(7,11,20,0.72)] border-b border-[var(--color-line)]">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center gap-3">
        <Link href="/" className="font-bold tracking-tight">
          English<span className="text-sky-400">6M</span>
        </Link>
        <Link href="/palabras" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-fg)] flex items-center gap-1.5">
          <Icon n="words" size={16} /> <span className="hidden sm:inline">Palabras</span>
        </Link>
        <div className="flex-1" />
        {ready && (
          <>
            <span className="text-xs text-[var(--color-muted)] flex items-center gap-1" title="Días seguidos practicando">
              <Icon n="flame" size={14} /> {p.streak}d
            </span>
            <span className="text-xs text-[var(--color-muted)] flex items-center gap-1" title="Módulos aprobados">
              <Icon n="check" size={14} /> {passed}/{MODULES.length}
            </span>
            <button className="btn text-xs px-2 py-1" onClick={() => setSound(!p.soundOn)} title="Sonidos de acierto y error">
              <Icon n={p.soundOn ? "volume" : "volumeOff"} size={16} />
            </button>
            <button className="btn text-xs px-2 py-1" title="Borrar progreso"
              onClick={() => { if (confirm("¿Borrar todo el progreso?")) reset(); }}>
              <Icon n="refresh" size={16} />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
