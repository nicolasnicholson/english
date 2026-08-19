import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import VoiceNotice from "@/components/VoiceNotice";

export const metadata: Metadata = {
  title: "English 6M — Inglés de A1 a C2 en 6 meses",
  description: "Curso intensivo de inglés en español: teoría, fonética escrita en español, audio en inglés y español, fotos reales, 2000 palabras clave y miles de ejercicios generados.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main className="max-w-5xl mx-auto px-4 py-6 space-y-4">
          <VoiceNotice />
          {children}
        </main>
        <footer className="max-w-5xl mx-auto px-4 py-10 text-xs text-[var(--color-muted)]">
          El progreso se guarda en este navegador. La voz usa el sintetizador del sistema (Chrome/Edge recomendado).
        </footer>
      </body>
    </html>
  );
}
