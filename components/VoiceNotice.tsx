"use client";
import { useEffect, useState } from "react";
import { voiceFor } from "@/lib/audio";
import Icon from "./Icon";

/** Avisa si el sistema no tiene voz inglesa instalada (el audio saldría con acento español). */
export default function VoiceNotice() {
  const [missing, setMissing] = useState<null | "en" | "es">(null);

  useEffect(() => {
    const check = () => {
      if (typeof window === "undefined" || !window.speechSynthesis) return;
      if (!window.speechSynthesis.getVoices().length) return;   // todavía no cargaron
      setMissing(!voiceFor("en") ? "en" : !voiceFor("es") ? "es" : null);
    };
    check();
    const t = setTimeout(check, 800);
    window.speechSynthesis?.addEventListener?.("voiceschanged", check);
    return () => { clearTimeout(t); window.speechSynthesis?.removeEventListener?.("voiceschanged", check); };
  }, []);

  if (!missing) return null;

  return (
    <div className="card p-3 text-sm flex items-start gap-2 border-l-4 border-l-amber-400">
      <Icon n="warning" size={18} className="text-amber-300 mt-0.5" />
      <p className="leading-relaxed">
        {missing === "en"
          ? "Este navegador no tiene una voz en inglés instalada: el audio en inglés va a sonar con acento español. "
          : "Este navegador no tiene una voz en español instalada: el audio en español puede sonar raro. "}
        En Windows se agrega en <strong>Configuración → Hora e idioma → Voz → Agregar voces</strong>. Microsoft Edge
        también trae voces propias.
      </p>
    </div>
  );
}
