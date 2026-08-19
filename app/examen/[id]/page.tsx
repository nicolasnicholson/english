"use client";
import { use } from "react";
import Link from "next/link";
import { getModule } from "@/lib/curriculum";
import { useProgress, PASS_MARK } from "@/lib/progress";
import Session from "@/components/Session";
import Icon from "@/components/Icon";

export default function ExamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const moduleId = Number(id);
  const m = getModule(moduleId);
  const next = getModule(moduleId + 1);
  const { ready, isUnlocked } = useProgress();

  if (!m) return <p>Módulo no encontrado. <Link href="/" className="underline">Volver</Link></p>;

  if (ready && !isUnlocked(moduleId)) {
    return (
      <div className="card p-6 text-center space-y-3">
        <Icon n="lock" size={44} className="mx-auto text-[var(--color-muted)]" />
        <p>Primero tenés que aprobar el módulo {moduleId - 1}.</p>
        <Link href={`/modulo/${moduleId - 1}`} className="btn btn-primary">Ir allá</Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <Link href={`/modulo/${moduleId}`} className="text-sm text-[var(--color-muted)] hover:underline">← Módulo {moduleId}</Link>
        <h1 className="text-2xl font-bold flex items-center gap-2"><Icon n="cap" size={24} /> Examen · {m.title}</h1>
        <p className="text-[var(--color-muted)] text-sm">
          Mezcla gramática, listening, vocabulario con imágenes, corrección de errores y traducción.
          Se aprueba con {PASS_MARK}%. Si no llegás, podés repetirlo con ejercicios nuevos las veces que quieras.
        </p>
      </header>
      <Session moduleId={moduleId} drills={m.exam} mode="exam" nextModuleTitle={next?.title} />
    </div>
  );
}
