"use client";
import Link from "next/link";
import { MODULES, MONTHS, LEVEL_COLOR } from "@/lib/curriculum";
import { bankSize } from "@/lib/generators";
import { useProgress, PASS_MARK } from "@/lib/progress";
import Icon from "@/components/Icon";

export default function Home() {
  const { p, ready, isUnlocked } = useProgress();
  const passed = MODULES.filter(m => (p.passed[m.id] || 0) >= PASS_MARK).length;
  const current = MODULES.find(m => (p.passed[m.id] || 0) < PASS_MARK) || MODULES[MODULES.length - 1];
  const done = Object.values(p.seen).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-8">
      <section className="card p-6 space-y-4">
        <div className="space-y-1">
          <p className="text-sm text-sky-300 uppercase tracking-wider">Plan intensivo · 6 meses · 24 módulos</p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">De cero a B2 (y hasta C2)</h1>
          <p className="text-[var(--color-muted)] leading-relaxed max-w-2xl">
            Todo explicado en español y en inglés, con la <span className="ipa">fonética</span> de cada frase.
            Gramática, listening con audio, imágenes, textos con errores para corregir, arrastrar palabras y
            traducción. Para desbloquear el módulo siguiente hay que aprobar el examen con {PASS_MARK}%.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { k: "Módulos aprobados", v: ready ? `${passed} / 24` : "—" },
            { k: "Ejercicios hechos", v: ready ? String(done) : "—" },
            { k: "Racha", v: ready ? `${p.streak} días` : "—" },
            { k: "Banco de ejercicios", v: `${bankSize().toLocaleString("es-AR")}+` },
          ].map(s => (
            <div key={s.k} className="rounded-xl bg-white/5 border border-[var(--color-line)] p-3">
              <p className="text-xs text-[var(--color-muted)]">{s.k}</p>
              <p className="text-lg font-bold">{s.v}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
        {ready && (
          <Link href={`/modulo/${current.id}`} className="btn btn-primary inline-block">
            Continuar: Módulo {current.id} — {current.title}
          </Link>
        )}
        <Link href="/palabras" className="btn inline-flex items-center gap-2">
          <Icon n="words" /> Las 2000 palabras con foto y fonética
        </Link>
        </div>
      </section>

      {MONTHS.map(month => (
        <section key={month.n} className="space-y-3">
          <div>
            <h2 className="text-xl font-bold">{month.title}</h2>
            <p className="text-sm text-[var(--color-muted)]">{month.detail}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {month.mods.map(id => {
              const m = MODULES.find(x => x.id === id)!;
              const score = p.passed[m.id] || 0;
              const unlocked = !ready || isUnlocked(m.id);
              const isDone = score >= PASS_MARK;
              return (
                <Link
                  key={m.id}
                  href={unlocked ? `/modulo/${m.id}` : "#"}
                  className={`card p-4 block space-y-2 transition ${unlocked ? "hover:border-sky-400/50" : "opacity-50 cursor-not-allowed"}`}
                  onClick={e => { if (!unlocked) e.preventDefault(); }}
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-md bg-gradient-to-r ${LEVEL_COLOR[m.level]} text-white`}>
                      {m.level}
                    </span>
                    <span className="text-xs text-[var(--color-muted)]">{m.week}</span>
                    <span className="flex-1" />
                    <span className="text-sm flex items-center gap-1">{isDone ? <><Icon n="check" size={15} className="text-emerald-300" /> {score}%</> : unlocked ? <Icon n="play" size={15} /> : <Icon n="lock" size={15} />}</span>
                  </div>
                  <p className="font-semibold leading-snug">{m.id}. {m.title}</p>
                  <p className="text-sm text-[var(--color-muted)] leading-snug">{m.goal}</p>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
