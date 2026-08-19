"use client";
import { useEffect, useMemo, useState } from "react";
import { loadWords, BAND_LABEL, type Word } from "@/lib/words";
import { PHON_LEGEND } from "@/lib/phon";
import WordCard from "@/components/WordCard";
import WordPractice from "@/components/WordPractice";
import Icon from "@/components/Icon";

const PAGE = 60;

export default function WordsPage() {
  const [rows, setRows] = useState<Word[] | null>(null);
  const [band, setBand] = useState<1 | 2>(1);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [showEs, setShowEs] = useState(false);
  const [practising, setPractising] = useState(false);

  useEffect(() => { loadWords().then(setRows); }, []);
  useEffect(() => { setPage(0); }, [band, q]);

  const list = useMemo(() => {
    if (!rows) return [];
    const t = q.trim().toLowerCase();
    return rows.filter(r => r.band === band && (!t || r.w.includes(t) || r.es.toLowerCase().includes(t)));
  }, [rows, band, q]);

  const slice = list.slice(page * PAGE, page * PAGE + PAGE);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));

  if (!rows) return <p className="text-[var(--color-muted)]">Cargando las palabras...</p>;

  if (practising) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-bold">Práctica · {BAND_LABEL[band]}</h1>
        <WordPractice rows={list.length > 20 ? list : rows.filter(r => r.band === band)} onClose={() => setPractising(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold leading-tight">Palabras</h1>
        <p className="text-[var(--color-muted)] leading-relaxed max-w-2xl">
          Foto, palabra en inglés y cómo se pronuncia escrito en español. Mirá la imagen y decí la palabra:
          la traducción está tapada a propósito para que el cerebro no traduzca. El audio va en inglés y en español.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {([1, 2] as const).map(b => (
          <button key={b} className={`btn ${band === b ? "btn-primary" : ""}`} onClick={() => setBand(b)}>
            {b === 1 ? "Primeras 1000" : "Segundas 1000"}
          </button>
        ))}
        <button className="btn" onClick={() => setShowEs(v => !v)} title="Mostrar u ocultar las traducciones">
          <Icon n="eye" /> <span className="ml-1.5">{showEs ? "Ocultar traducción" : "Ver traducción"}</span>
        </button>
        <button className="btn btn-primary" onClick={() => setPractising(true)}>
          <Icon n="pencil" /> <span className="ml-1.5">Practicar estas palabras</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[var(--color-muted)]"><Icon n="search" /></span>
        <input className="inp" placeholder="Buscar una palabra (en inglés o en español)..." value={q} onChange={e => setQ(e.target.value)} />
      </div>

      <p className="text-sm text-[var(--color-muted)]">
        {BAND_LABEL[band]} · {list.length} palabras · página {page + 1} de {pages}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {slice.map(w => <WordCard key={w.w} word={w} showEs={showEs} />)}
      </div>

      <div className="flex justify-between gap-2">
        <button className="btn" disabled={page === 0} onClick={() => { setPage(p => p - 1); window.scrollTo({ top: 0 }); }}>
          <Icon n="arrowLeft" /> <span className="ml-1.5">Anterior</span>
        </button>
        <button className="btn" disabled={page + 1 >= pages} onClick={() => { setPage(p => p + 1); window.scrollTo({ top: 0 }); }}>
          <span className="mr-1.5">Siguiente</span> <Icon n="arrowRight" />
        </button>
      </div>

      <section className="card p-4 space-y-2">
        <h2 className="font-semibold flex items-center gap-2"><Icon n="mouth" size={18} /> Cómo leer la fonética</h2>
        <p className="text-sm text-[var(--color-muted)]">
          Está escrita como se lee en español. Estos son los sonidos que el español no tiene:
        </p>
        <ul className="grid sm:grid-cols-2 gap-1 text-sm">
          {PHON_LEGEND.map(([k, v]) => (
            <li key={k} className="flex gap-2">
              <span className="ipa font-bold w-8 shrink-0">{k}</span>
              <span className="text-[var(--color-muted)]">{v}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
