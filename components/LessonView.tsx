"use client";
import type { Block, Lesson } from "@/lib/types";
import { Phrase, Phon, SpeakBoth } from "./Phon";
import { esPhon } from "@/lib/phon";
import Icon from "./Icon";

/** Cualquier /fonética/ dentro de un texto se muestra escrita en español. */
function Rich({ t }: { t: string }) {
  const IPA = /(\/[^/\s](?:[^/\n]*[^/\s])?\/)/g;
  const parts = t.split(IPA);
  return (
    <>
      {parts.map((p, i) =>
        /^\/[^/\s]/.test(p) && p.endsWith("/") && !p.includes(" /")
          ? <span key={i} className="ipa">{esPhon(p)}</span>
          : <span key={i}>{p}</span>
      )}
    </>
  );
}

function BlockView({ b }: { b: Block }) {
  if (b.k === "p")
    return (
      <div className="space-y-1">
        <p className="leading-relaxed"><Rich t={b.es} /></p>
        {b.en && <p className="text-sm text-[var(--color-muted)] italic">EN · {b.en}</p>}
      </div>
    );

  if (b.k === "rule")
    return (
      <div className="card p-4 border-l-4 border-l-sky-400">
        <p className="text-xs uppercase tracking-wider text-sky-300 mb-1 flex items-center gap-1.5">
          <Icon n="book" size={14} /> Regla · Rule
        </p>
        <p className="font-medium leading-relaxed"><Rich t={b.es} /></p>
        <div className="text-sm text-[var(--color-muted)] mt-1 flex items-center gap-2 flex-wrap">
          <SpeakBoth en={b.en} es={b.es} /> <span className="italic">{b.en}</span>
        </div>
        <Phon ipa={b.ipa} className="text-sm block" />
      </div>
    );

  if (b.k === "warn")
    return (
      <div className="card p-4 border-l-4 border-l-rose-400">
        <p className="text-xs uppercase tracking-wider text-rose-300 mb-1 flex items-center gap-1.5">
          <Icon n="warning" size={14} /> Error típico · Common mistake
        </p>
        <p className="leading-relaxed"><Rich t={b.es} /></p>
        <p className="text-sm text-[var(--color-muted)] italic mt-1">{b.en}</p>
      </div>
    );

  if (b.k === "tip")
    return (
      <div className="card p-4 border-l-4 border-l-amber-400">
        <p className="text-xs uppercase tracking-wider text-amber-300 mb-1 flex items-center gap-1.5">
          <Icon n="bulb" size={14} /> Truco · Tip
        </p>
        <p className="leading-relaxed"><Rich t={b.es} /></p>
        <p className="text-sm text-[var(--color-muted)] italic mt-1">{b.en}</p>
      </div>
    );

  if (b.k === "table")
    return (
      <div className="space-y-2">
        {b.title && <p className="font-semibold text-sm text-[var(--color-muted)]">{b.title}</p>}
        <div className="overflow-x-auto card p-1">
          <table className="gt">
            <thead>
              <tr>{b.head.map((h, i) => <th key={i}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => <td key={j}><Rich t={c} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );

  // ejemplos
  return (
    <div className="card p-4 space-y-1">
      <p className="text-xs uppercase tracking-wider text-emerald-300 mb-1">{b.title || "Ejemplos · Examples"}</p>
      {b.items.map((it, i) => <Phrase key={i} {...it} />)}
    </div>
  );
}

export default function LessonView({ lesson }: { lesson: Lesson }) {
  return (
    <article className="space-y-4">
      <header className="space-y-1">
        <h3 className="text-xl font-bold">{lesson.title}</h3>
        <div className="text-sm text-[var(--color-muted)] flex items-center gap-2 flex-wrap">
          <SpeakBoth en={lesson.titleEn} es={lesson.title} /> {lesson.titleEn} <Phon ipa={lesson.ipa} />
        </div>
      </header>
      {lesson.blocks.map((b, i) => <BlockView key={i} b={b} />)}
    </article>
  );
}
