"use client";
import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import type { Drill } from "@/lib/types";
import { buildExercises } from "@/lib/generators";
import { useProgress, PASS_MARK } from "@/lib/progress";
import { sfx } from "@/lib/audio";
import Icon from "./Icon";
import ExerciseCard from "./ExerciseCard";

type Props = { moduleId: number; drills: Drill[]; mode: "practice" | "exam"; nextModuleTitle?: string };

export default function Session({ moduleId, drills, mode, nextModuleTitle }: Props) {
  const { p, recordPractice, recordExam } = useProgress();
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9));
  const [i, setI] = useState(0);
  const [hits, setHits] = useState(0);
  const [done, setDone] = useState(false);
  const [locked, setLocked] = useState(true);

  const exercises = useMemo(() => buildExercises(drills, seed), [drills, seed]);
  const total = exercises.length;

  const onResult = useCallback((okAnswer: boolean) => {
    setHits(h => h + (okAnswer ? 1 : 0));
    setLocked(false);
    if (mode === "practice") recordPractice(moduleId, okAnswer);
  }, [mode, moduleId, recordPractice]);

  function next() {
    if (i + 1 < total) { setI(i + 1); setLocked(true); return; }
    const score = Math.round((hits / total) * 100);
    if (mode === "exam") {
      recordExam(moduleId, score);
      if (p.soundOn) score >= PASS_MARK ? sfx.levelUp() : sfx.fail();
    }
    setDone(true);
  }

  function restart() {
    setSeed(Math.floor(Math.random() * 1e9));
    setI(0); setHits(0); setDone(false); setLocked(true);
  }

  if (!total) return <p className="text-[var(--color-muted)]">No hay ejercicios configurados para este módulo.</p>;

  if (done) {
    const score = Math.round((hits / total) * 100);
    const passed = score >= PASS_MARK;
    return (
      <div className="card p-6 space-y-4 text-center pop">
        <Icon n={passed ? "trophy" : "target"} size={56} className={passed ? "mx-auto text-amber-300" : "mx-auto text-sky-300"} />
        <h3 className="text-2xl font-bold">{hits} / {total} — {score}%</h3>
        {mode === "exam" ? (
          passed ? (
            <>
              <p className="text-emerald-300 font-semibold">¡Módulo aprobado! Se desbloqueó el siguiente.</p>
              {nextModuleTitle && <p className="text-sm text-[var(--color-muted)]">Siguiente: {nextModuleTitle}</p>}
              <div className="flex gap-2 justify-center flex-wrap">
                <Link href={`/modulo/${moduleId + 1}`} className="btn btn-primary">Ir al módulo {moduleId + 1}</Link>
                <Link href="/" className="btn">Ver el plan</Link>
              </div>
            </>
          ) : (
            <>
              <p className="text-rose-300 font-semibold">Necesitás {PASS_MARK}% para pasar al siguiente módulo.</p>
              <p className="text-sm text-[var(--color-muted)]">Volvé a la teoría y practicá: los ejercicios se generan distintos cada vez.</p>
              <div className="flex gap-2 justify-center flex-wrap">
                <button onClick={restart} className="btn btn-primary">Repetir examen (ejercicios nuevos)</button>
                <Link href={`/modulo/${moduleId}`} className="btn">Volver a la teoría</Link>
              </div>
            </>
          )
        ) : (
          <div className="flex gap-2 justify-center flex-wrap">
            <button onClick={restart} className="btn btn-primary">Otra tanda distinta</button>
            <Link href={`/examen/${moduleId}`} className="btn">Rendir el examen</Link>
          </div>
        )}
      </div>
    );
  }

  const pct = Math.round((i / total) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-sky-400 to-violet-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm text-[var(--color-muted)] tabular-nums flex items-center gap-1"><Icon n="check" size={14} /> {hits}</span>
      </div>

      <ExerciseCard key={exercises[i].id} ex={exercises[i]} index={i} total={total} onResult={onResult} />

      <div className="flex justify-between gap-2">
        <button className="btn" onClick={restart}><Icon n="refresh" /> <span className="ml-1.5">Nueva tanda</span></button>
        <button className="btn btn-primary" disabled={locked} onClick={next}>{i + 1 < total ? <>Siguiente <Icon n="arrowRight" /></> : "Terminar"}</button>
      </div>
      <p className="text-xs text-[var(--color-muted)]">
        Podés pasar al siguiente ejercicio después de comprobar. {mode === "exam" ? `Necesitás ${PASS_MARK}% para aprobar.` : "Practicá todo lo que quieras: cada tanda es distinta."}
      </p>
    </div>
  );
}
