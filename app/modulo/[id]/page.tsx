"use client";
import { use, useState } from "react";
import Link from "next/link";
import { getModule, LEVEL_COLOR } from "@/lib/curriculum";
import { useProgress, PASS_MARK } from "@/lib/progress";
import LessonView from "@/components/LessonView";
import Session from "@/components/Session";
import { SpeakBoth } from "@/components/Phon";
import Icon from "@/components/Icon";

export default function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const moduleId = Number(id);
  const m = getModule(moduleId);
  const { p, ready, isUnlocked } = useProgress();
  const [tab, setTab] = useState<"teoria" | "practica">("teoria");

  if (!m) return <p>Módulo no encontrado. <Link href="/" className="underline">Volver</Link></p>;

  const score = p.passed[moduleId] || 0;
  const locked = ready && !isUnlocked(moduleId);

  if (locked) {
    return (
      <div className="card p-6 space-y-3 text-center">
        <Icon n="lock" size={44} className="mx-auto text-[var(--color-muted)]" />
        <h1 className="text-xl font-bold">Módulo {moduleId} bloqueado</h1>
        <p className="text-[var(--color-muted)]">
          Necesitás aprobar el examen del módulo {moduleId - 1} con {PASS_MARK}% para entrar acá.
        </p>
        <div className="flex gap-2 justify-center">
          <Link href={`/modulo/${moduleId - 1}`} className="btn btn-primary">Ir al módulo {moduleId - 1}</Link>
          <Link href="/" className="btn">Ver el plan</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Link href="/" className="text-sm text-[var(--color-muted)] hover:underline">← Plan</Link>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-md bg-gradient-to-r ${LEVEL_COLOR[m.level]} text-white`}>{m.level}</span>
          <span className="text-xs text-[var(--color-muted)]">{m.week}</span>
          {score > 0 && <span className="text-xs">{score >= PASS_MARK ? `aprobado ${score}%` : `mejor intento: ${score}%`}</span>}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold leading-tight">{m.id}. {m.title}</h1>
        <p className="text-sm text-[var(--color-muted)] flex items-center gap-2">
          <SpeakBoth en={m.titleEn} es={m.title} /> {m.titleEn}
        </p>
        <p className="leading-relaxed flex items-start gap-2"><Icon n="target" size={18} className="mt-1 text-sky-300" /> {m.goal}</p>
        <p className="text-sm text-[var(--color-muted)] italic">{m.goalEn}</p>
      </header>

      <div className="flex gap-2">
        <button className={`btn ${tab === "teoria" ? "btn-primary" : ""}`} onClick={() => setTab("teoria")}><Icon n="book" /> <span className="ml-1.5">Teoría</span></button>
        <button className={`btn ${tab === "practica" ? "btn-primary" : ""}`} onClick={() => setTab("practica")}><Icon n="pencil" /> <span className="ml-1.5">Práctica</span></button>
        <Link href={`/examen/${moduleId}`} className="btn"><Icon n="cap" /> <span className="ml-1.5">Examen</span></Link>
      </div>

      {tab === "teoria" ? (
        <div className="space-y-10">
          {m.lessons.length ? (
            m.lessons.map(l => <LessonView key={l.id} lesson={l} />)
          ) : (
            <p className="text-[var(--color-muted)]">Este módulo todavía no tiene teoría escrita; usá la práctica.</p>
          )}
          <button className="btn btn-primary" onClick={() => { setTab("practica"); window.scrollTo({ top: 0 }); }}>
            Practicar lo que acabo de leer
          </button>
        </div>
      ) : (
        <Session moduleId={moduleId} drills={m.drills} mode="practice" />
      )}
    </div>
  );
}
