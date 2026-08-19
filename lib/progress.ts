"use client";
import { useCallback, useEffect, useState } from "react";

export type Progress = {
  passed: Record<number, number>;    // moduleId -> mejor nota del examen (0-100)
  practice: Record<number, number>;  // moduleId -> ejercicios de práctica acertados
  seen: Record<number, number>;      // moduleId -> ejercicios totales hechos
  streak: number;
  lastDay: string;
  startedAt: string;
  soundOn: boolean;
};

const KEY = "english6m.v1";
const EMPTY: Progress = { passed: {}, practice: {}, seen: {}, streak: 0, lastDay: "", startedAt: "", soundOn: true };
export const PASS_MARK = 80;

function read(): Progress {
  if (typeof window === "undefined") return EMPTY;
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return EMPTY; }
}
function write(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new Event("progress-change"));
}

const today = () => new Date().toISOString().slice(0, 10);

export function useProgress() {
  const [p, setP] = useState<Progress>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setP(read());
    sync(); setReady(true);
    window.addEventListener("progress-change", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("progress-change", sync); window.removeEventListener("storage", sync); };
  }, []);

  const update = useCallback((fn: (cur: Progress) => Progress) => {
    const cur = read();
    const next = fn(cur);
    const d = today();
    if (next.lastDay !== d) {
      const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      next.streak = next.lastDay === y ? next.streak + 1 : 1;
      next.lastDay = d;
    }
    if (!next.startedAt) next.startedAt = d;
    write(next);
  }, []);

  const recordPractice = useCallback((moduleId: number, ok: boolean) => {
    update(c => ({ ...c,
      practice: { ...c.practice, [moduleId]: (c.practice[moduleId] || 0) + (ok ? 1 : 0) },
      seen: { ...c.seen, [moduleId]: (c.seen[moduleId] || 0) + 1 } }));
  }, [update]);

  const recordExam = useCallback((moduleId: number, score: number) => {
    update(c => ({ ...c, passed: { ...c.passed, [moduleId]: Math.max(c.passed[moduleId] || 0, score) } }));
  }, [update]);

  const setSound = useCallback((on: boolean) => update(c => ({ ...c, soundOn: on })), [update]);
  const reset = useCallback(() => { localStorage.removeItem(KEY); window.dispatchEvent(new Event("progress-change")); }, []);

  const isUnlocked = useCallback((id: number) => id === 1 || (p.passed[id - 1] || 0) >= PASS_MARK, [p]);

  return { p, ready, recordPractice, recordExam, setSound, reset, isUnlocked };
}
