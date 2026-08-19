"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Exercise } from "@/lib/types";
import { isCorrect } from "@/lib/check";
import { sfx, speak } from "@/lib/audio";
import { useProgress } from "@/lib/progress";
import Icon from "./Icon";
import { Phon } from "./Phon";

type Props = { ex: Exercise; onResult: (ok: boolean) => void; index: number; total: number };

const KIND: Record<string, { label: string; icon: "grid" | "pencil" | "cross" | "words" | "target" }> = {
  mcq: { label: "Opción múltiple", icon: "grid" },
  fill: { label: "Completar", icon: "pencil" },
  correct: { label: "Corregir el error", icon: "cross" },
  order: { label: "Ordenar (arrastrá)", icon: "words" },
  match: { label: "Unir (arrastrá)", icon: "target" },
};

export default function ExerciseCard({ ex, onResult, index, total }: Props) {
  const { p } = useProgress();
  const sound = p.soundOn;
  const [input, setInput] = useState("");
  const [choice, setChoice] = useState<string | null>(null);
  const [line, setLine] = useState<string[]>([]);
  const [bank, setBank] = useState<string[]>(ex.words || []);
  const [map, setMap] = useState<Record<string, string>>({});
  const [answered, setAnswered] = useState(false);
  const [ok, setOk] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInput(""); setChoice(null); setAnswered(false); setOk(false);
    setLine([]); setBank(ex.words || []); setMap({});
    if (ex.kind === "fill" || ex.kind === "correct") setTimeout(() => inputRef.current?.focus(), 60);
    if (ex.audio && ex.hideText) setTimeout(() => speak(ex.audio!, "en", 0.92), 250);
  }, [ex]);

  const rightPool = useMemo(() => {
    if (ex.kind !== "match") return [];
    const used = new Set(Object.values(map));
    return (ex.pairs || []).map(([, r]) => r).filter(r => !used.has(r));
  }, [ex, map]);

  const value = () => {
    if (ex.kind === "mcq") return choice || "";
    if (ex.kind === "order") return line.join(" ");
    if (ex.kind === "match") return JSON.stringify(map);
    return input;
  };

  const ready = () => {
    if (ex.kind === "mcq") return !!choice;
    if (ex.kind === "order") return line.length > 0;
    if (ex.kind === "match") return Object.keys(map).length === (ex.pairs || []).length;
    return input.trim().length > 0;
  };

  function check() {
    if (answered || !ready()) return;
    const good = isCorrect(ex, value());
    setOk(good); setAnswered(true);
    if (sound) good ? sfx.correct() : sfx.wrong();
    onResult(good);
  }

  // ---- drag & drop ----
  const drag = (e: React.DragEvent, payload: object) => {
    e.dataTransfer.setData("text/plain", JSON.stringify(payload));
    e.dataTransfer.effectAllowed = "move";
  };
  const allow = (e: React.DragEvent) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; };
  const read = (e: React.DragEvent) => { try { return JSON.parse(e.dataTransfer.getData("text/plain")); } catch { return null; } };

  function dropOnLine(e: React.DragEvent, at?: number) {
    e.preventDefault(); e.stopPropagation();
    const d = read(e); if (!d || answered) return;
    if (sound) sfx.drop();
    if (d.from === "bank") {
      const w = bank[d.i]; if (w === undefined) return;
      setBank(b => b.filter((_, i) => i !== d.i));
      setLine(l => { const n = l.slice(); n.splice(at ?? n.length, 0, w); return n; });
    } else {
      setLine(l => {
        const n = l.slice(); const [w] = n.splice(d.i, 1);
        n.splice(at !== undefined && at > d.i ? at - 1 : at ?? n.length, 0, w); return n;
      });
    }
  }
  function dropOnBank(e: React.DragEvent) {
    e.preventDefault();
    const d = read(e); if (!d || d.from !== "line" || answered) return;
    if (sound) sfx.drop();
    setLine(l => { const n = l.slice(); const [w] = n.splice(d.i, 1); setBank(b => [...b, w]); return n; });
  }
  function dropOnSlot(e: React.DragEvent, left: string) {
    e.preventDefault();
    const d = read(e); if (!d || answered) return;
    if (sound) sfx.drop();
    setMap(m => {
      const n: Record<string, string> = {};
      for (const [k, v] of Object.entries(m)) if (v !== d.text) n[k] = v;
      n[left] = d.text; return n;
    });
  }

  const wordToLine = (i: number) => {
    if (answered) return;
    if (sound) sfx.click();
    const w = bank[i];
    setBank(b => b.filter((_, n) => n !== i));
    setLine(l => [...l, w]);
  };
  const wordToBank = (i: number) => {
    if (answered) return;
    if (sound) sfx.click();
    const w = line[i];
    setLine(l => l.filter((_, n) => n !== i));
    setBank(b => [...b, w]);
  };

  const showText = ex.text && (!ex.hideText || answered);
  const kind = KIND[ex.kind];

  return (
    <div className="card p-5 space-y-4 pop">
      <div className="flex items-center justify-between gap-3 text-xs text-[var(--color-muted)]">
        <span className="uppercase tracking-wider flex items-center gap-1.5"><Icon n={kind.icon} size={15} />{kind.label}</span>
        <span>{index + 1} / {total}</span>
      </div>

      <div className="space-y-1">
        <p className="font-semibold text-lg leading-snug">{ex.q}</p>
        {ex.qEn && <p className="text-sm text-[var(--color-muted)] italic">{ex.qEn}</p>}
      </div>

      {ex.image && (
        <figure className="flex justify-center py-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ex.image} alt="" loading="lazy"
            className="w-56 h-56 object-cover rounded-2xl border border-[var(--color-line)] bg-white/5"
          />
        </figure>
      )}

      <div className="flex flex-wrap gap-2">
        {ex.audio && (
          <>
            <button className="btn btn-primary" onClick={() => speak(ex.audio!, "en", 0.92)}>
              <Icon n="volume" /> <span className="ml-1.5">Escuchar en inglés</span>
            </button>
            <button className="btn" onClick={() => speak(ex.audio!, "en", 0.6)}>
              <Icon n="slow" /> <span className="ml-1.5">Más lento</span>
            </button>
          </>
        )}
        <button className="btn" onClick={() => speak(ex.audioEs || ex.q, "es")} title="Escuchar la consigna en español">
          <Icon n="translate" /> <span className="ml-1.5">Escuchar en español</span>
        </button>
        {ex.audio && ex.hideText && !answered && (
          <span className="text-xs text-[var(--color-muted)] self-center">El texto aparece al corregir</span>
        )}
      </div>

      {showText && (
        <pre className="whitespace-pre-wrap font-sans text-[1.05rem] leading-relaxed bg-black/25 border border-[var(--color-line)] rounded-xl p-4">
          {ex.text}
        </pre>
      )}

      {/* ---- MCQ ---- */}
      {ex.kind === "mcq" && (
        <div className="grid gap-2">
          {(ex.options || []).map(o => {
            const state = answered ? (o === ex.answer ? "ok" : o === choice ? "bad" : "") : choice === o ? "border-sky-400" : "";
            return (
              <button
                key={o} disabled={answered}
                onClick={() => { setChoice(o); if (sound) sfx.click(); }}
                className={`btn text-left ${state} ${choice === o && !answered ? "bg-white/10" : ""}`}
              >
                {o}
              </button>
            );
          })}
        </div>
      )}

      {/* ---- FILL / CORRECT ---- */}
      {(ex.kind === "fill" || ex.kind === "correct") && (
        <input
          ref={inputRef} className={`inp ${answered ? (ok ? "ok" : "bad") : ""}`}
          value={input} disabled={answered}
          placeholder={ex.kind === "correct" ? "Escribí la oración corregida en inglés..." : "Tu respuesta en inglés..."}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") check(); }}
        />
      )}

      {/* ---- ORDER (drag & drop) ---- */}
      {ex.kind === "order" && (
        <div className="space-y-3">
          <div
            onDragOver={allow} onDrop={e => dropOnLine(e)}
            className={`slot p-2 flex flex-wrap gap-2 ${answered ? (ok ? "ok" : "bad") : ""}`}
          >
            {line.length === 0 && <span className="text-sm text-[var(--color-muted)] px-2 py-1">Arrastrá o tocá las palabras para armar la oración...</span>}
            {line.map((w, i) => (
              <span key={`${w}-${i}`} draggable={!answered}
                onDragStart={e => drag(e, { from: "line", i })}
                onDragOver={allow} onDrop={e => dropOnLine(e, i)}
                onClick={() => wordToBank(i)} className="chip">
                {w}
              </span>
            ))}
          </div>
          <div onDragOver={allow} onDrop={dropOnBank} className="flex flex-wrap gap-2 min-h-[2.5rem]">
            {bank.map((w, i) => (
              <span key={`${w}-${i}`} draggable={!answered}
                onDragStart={e => drag(e, { from: "bank", i })}
                onClick={() => wordToLine(i)} className="chip">
                {w}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ---- MATCH (drag & drop) ---- */}
      {ex.kind === "match" && (
        <div className="space-y-3">
          <div className="grid gap-2">
            {(ex.pairs || []).map(([l, r]) => {
              const got = map[l];
              const state = answered ? (got === r ? "ok" : "bad") : "";
              return (
                <div key={l} className="flex items-center gap-2">
                  <span className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-[var(--color-line)]">{l}</span>
                  <Icon n="arrowRight" className="text-[var(--color-muted)]" />
                  <div onDragOver={allow} onDrop={e => dropOnSlot(e, l)}
                    onClick={() => { if (!answered && got) setMap(m => { const n = { ...m }; delete n[l]; return n; }); }}
                    className={`slot flex-1 px-3 py-2 ${state}`}>
                    {got || <span className="text-sm text-[var(--color-muted)]">soltá acá</span>}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            {rightPool.map(r => (
              <span key={r} draggable={!answered} onDragStart={e => drag(e, { from: "pool", text: r })}
                onClick={() => {
                  if (answered) return;
                  const free = (ex.pairs || []).map(([l]) => l).find(l => !map[l]);
                  if (free) { setMap(m => ({ ...m, [free]: r })); if (sound) sfx.click(); }
                }}
                className="chip">{r}</span>
            ))}
          </div>
        </div>
      )}

      {/* ---- acciones y corrección ---- */}
      {!answered ? (
        <button className="btn btn-primary w-full" disabled={!ready()} onClick={check}>Comprobar</button>
      ) : (
        <div className={`rounded-xl p-4 space-y-2 border ${ok ? "border-emerald-500/50 bg-emerald-500/10" : "border-rose-500/50 bg-rose-500/10"}`}>
          <p className="font-bold flex items-center gap-2">
            <Icon n={ok ? "check" : "cross"} size={20} className={ok ? "text-emerald-300" : "text-rose-300"} />
            {ok ? "Correcto" : "Incorrecto"}
          </p>
          {ex.kind !== "match" && (
            <p className="text-sm flex flex-wrap items-center gap-2">
              <span>Respuesta: <strong>{ex.answer}</strong></span>
              {ex.answer && (
                <button className="btn text-xs px-2 py-0.5" onClick={() => speak(ex.answer, "en")} aria-label="Escuchar la respuesta">
                  <Icon n="volume" size={14} /><span className="ml-1">EN</span>
                </button>
              )}
            </p>
          )}
          <Phon ipa={ex.ipa} className="text-sm block" />
          <p className="text-sm leading-relaxed flex items-start gap-2">
            <button className="btn text-xs px-2 py-0.5 mt-0.5" onClick={() => speak(ex.explain, "es")} aria-label="Escuchar la explicación en español">
              <Icon n="translate" size={14} />
            </button>
            <span>{ex.explain}</span>
          </p>
          {ex.explainEn && <p className="text-sm text-[var(--color-muted)] italic">{ex.explainEn}</p>}
        </div>
      )}
    </div>
  );
}
