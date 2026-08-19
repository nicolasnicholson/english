"use client";
import { useCallback, useMemo, useState } from "react";
import { buildWordExercises } from "@/lib/wordex";
import type { Word } from "@/lib/words";
import ExerciseCard from "./ExerciseCard";
import Icon from "./Icon";

export default function WordPractice({ rows, onClose }: { rows: Word[]; onClose: () => void }) {
  const [seed, setSeed] = useState(0);
  const [i, setI] = useState(0);
  const [hits, setHits] = useState(0);
  const [locked, setLocked] = useState(true);
  const [done, setDone] = useState(false);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const exercises = useMemo(() => buildWordExercises(rows), [rows, seed]);
  const onResult = useCallback((ok: boolean) => { setHits(h => h + (ok ? 1 : 0)); setLocked(false); }, []);

  function next() {
    if (i + 1 < exercises.length) { setI(i + 1); setLocked(true); return; }
    setDone(true);
  }
  function again() { setSeed(s => s + 1); setI(0); setHits(0); setDone(false); setLocked(true); }

  if (!exercises.length) return <p className="text-[var(--color-muted)]">No hay palabras cargadas todavía.</p>;

  if (done) return (
    <div className="card p-6 space-y-4 text-center pop">
      <Icon n="trophy" size={48} className="mx-auto text-amber-300" />
      <h3 className="text-2xl font-bold">{hits} / {exercises.length}</h3>
      <div className="flex gap-2 justify-center flex-wrap">
        <button className="btn btn-primary" onClick={again}>Otra tanda</button>
        <button className="btn" onClick={onClose}>Volver a la lista</button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-sky-400 to-violet-500 transition-all"
            style={{ width: `${Math.round((i / exercises.length) * 100)}%` }} />
        </div>
        <span className="text-sm text-[var(--color-muted)] tabular-nums flex items-center gap-1">
          <Icon n="check" size={14} /> {hits}
        </span>
      </div>

      <ExerciseCard key={exercises[i].id} ex={exercises[i]} index={i} total={exercises.length} onResult={onResult} />

      <div className="flex justify-between gap-2">
        <button className="btn" onClick={onClose}>Volver a la lista</button>
        <button className="btn btn-primary" disabled={locked} onClick={next}>
          {i + 1 < exercises.length ? <>Siguiente <Icon n="arrowRight" /></> : "Terminar"}
        </button>
      </div>
    </div>
  );
}
