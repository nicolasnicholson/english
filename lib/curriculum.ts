import type { Module, Drill } from "./types";
import { A1 } from "./content/a1";
import { A2 } from "./content/a2";
import { B1 } from "./content/b1";
import { B2 } from "./content/b2";
import { C } from "./content/c";

const LESSONS = { ...A1, ...A2, ...B1, ...B2, ...C };

// Atajos para armar tandas
const d = (gen: Drill["gen"], n: number, tag?: string, args?: Record<string, unknown>): Drill => ({ gen, n, tag, args });
const T = (tenses: string[], pols: string[] = ["aff", "neg", "q"]) => ({ tenses, pols });

type Def = Omit<Module, "lessons"> & { lessons?: never };

const DEFS: Def[] = [
  {
    id: 1, level: "A1", week: "Mes 1 · Semana 1", title: "El verbo TO BE y presentarse", titleEn: "The verb TO BE",
    goal: "Presentarte, decir de dónde sos, tu edad y tu profesión.", goalEn: "Introduce yourself and give personal details.",
    drills: [
      d("conj", 6, "a1", T(["tobe"])), d("errorFix", 4, "tobe"), d("vocabImage", 3, "jobs"),
      d("wordOrder", 3, "intro"), d("listening", 3, "a1"), d("matching", 1, "objects"),
      d("translate", 2, "intro"), d("textFix", 2, "tobe"),
    ],
    exam: [
      d("conj", 7, "a1", T(["tobe"])), d("errorFix", 4, "tobe"), d("wordOrder", 3, "intro"),
      d("listening", 3, "a1"), d("vocabImage", 2, "jobs"), d("translate", 1, "intro"),
    ],
  },
  {
    id: 2, level: "A1", week: "Mes 1 · Semana 2", title: "Artículos, plurales y THERE IS/ARE", titleEn: "Articles, plurals, there is",
    goal: "Describir qué hay en un lugar y usar bien a/an/the y los plurales.", goalEn: "Say what there is in a place.",
    drills: [
      d("errorFix", 5, "articles"), d("errorFix", 3, "thereis"), d("vocabImage", 4, "house"),
      d("vocabWrite", 3, "house"), d("wordOrder", 3, "thereis"), d("listening", 2, "a1"),
      d("matching", 1, "house"), d("errorFix", 2, "plural"),
    ],
    exam: [
      d("errorFix", 6, "articles"), d("errorFix", 4, "thereis"), d("errorFix", 2, "plural"),
      d("vocabImage", 4, "house"), d("wordOrder", 2, "thereis"), d("listening", 2, "a1"),
    ],
  },
  {
    id: 3, level: "A1", week: "Mes 1 · Semana 3", title: "Presente simple y rutina diaria", titleEn: "Present simple",
    goal: "Hablar de tu rutina, negar y preguntar con do/does.", goalEn: "Talk about your daily routine.",
    drills: [
      d("conj", 8, "daily", T(["presentSimple"])), d("errorFix", 4, "presentsimple"),
      d("wordOrder", 3, "routine"), d("gapFill", 3, "routine"), d("listening", 3, "a1"),
      d("errorFix", 2, "adverbs"), d("translate", 2, "routine"),
    ],
    exam: [
      d("conj", 8, "daily", T(["presentSimple"])), d("errorFix", 5, "presentsimple"),
      d("wordOrder", 2, "routine"), d("listening", 3, "a1"), d("gapFill", 2, "routine"),
    ],
  },
  {
    id: 4, level: "A1", week: "Mes 1 · Semana 4", title: "Posesivos, familia y la hora", titleEn: "Possessives, family and time",
    goal: "Hablar de tu familia, de lo que tenés y decir la hora y las fechas.", goalEn: "Talk about family, possessions and time.",
    drills: [
      d("errorFix", 5, "possessive"), d("errorFix", 3, "prepositions"), d("vocabImage", 3, "objects"),
      d("matching", 2, "objects"), d("wordOrder", 3, "a1"), d("listening", 3, "a1"),
      d("spelling", 2, "a1"), d("translate", 2, "a1"),
    ],
    exam: [
      d("errorFix", 6, "possessive"), d("errorFix", 3, "prepositions"), d("vocabImage", 3, "objects"),
      d("wordOrder", 3, "a1"), d("listening", 3, "a1"), d("spelling", 2, "a1"),
    ],
  },
  {
    id: 5, level: "A1", week: "Mes 2 · Semana 5", title: "Presente continuo y describir imágenes", titleEn: "Present continuous",
    goal: "Decir qué está pasando ahora y describir una foto.", goalEn: "Say what is happening now.",
    drills: [
      d("conj", 8, "daily", T(["presentCont"])), d("errorFix", 4, "continuous"),
      d("vocabImage", 4, "clothes"), d("vocabImage", 3, "weather"), d("wordOrder", 3, "continuous"),
      d("listening", 2, "a2"), d("gapFill", 2, "a2"),
    ],
    exam: [
      d("conj", 8, "daily", T(["presentCont", "presentSimple"])), d("errorFix", 5, "continuous"),
      d("vocabImage", 3, "clothes"), d("wordOrder", 2, "continuous"), d("listening", 2, "a2"),
    ],
  },
  {
    id: 6, level: "A1", week: "Mes 2 · Semana 6", title: "Preposiciones, la ciudad y direcciones", titleEn: "Prepositions and directions",
    goal: "Ubicar objetos y lugares, pedir y dar direcciones. Cierre del nivel A1.", goalEn: "Locate things and give directions.",
    drills: [
      d("errorFix", 5, "prepositions"), d("vocabImage", 4, "city"), d("vocabWrite", 3, "city"),
      d("wordOrder", 3, "city"), d("listening", 3, "a2"), d("matching", 2, "city"),
      d("reading", 2, "a1"), d("translate", 2, "a1"),
    ],
    exam: [
      d("errorFix", 4, "prepositions"), d("vocabImage", 3, "city"), d("conj", 4, "a1", T(["tobe", "presentSimple", "presentCont"])),
      d("wordOrder", 2, "city"), d("listening", 3, "a2"), d("reading", 2, "a1"), d("errorFix", 2, "articles"),
    ],
  },
  {
    id: 7, level: "A2", week: "Mes 2 · Semana 7", title: "Pasado de TO BE y verbos regulares", titleEn: "Past of BE and regular verbs",
    goal: "Contar qué hiciste y dónde estuviste con was/were y verbos en -ed.", goalEn: "Talk about the past with was/were and -ed.",
    drills: [
      d("conj", 6, "daily", T(["tobePast"])), d("conj", 4, "daily", T(["pastSimple"], ["aff"])),
      d("errorFix", 4, "past"), d("wordOrder", 3, "past"), d("listening", 3, "a2"),
      d("spelling", 2, "a2"), d("gapFill", 2, "past"),
    ],
    exam: [
      d("conj", 8, "daily", T(["tobePast", "pastSimple"])), d("errorFix", 5, "past"),
      d("wordOrder", 2, "past"), d("listening", 3, "a2"), d("gapFill", 2, "past"),
    ],
  },
  {
    id: 8, level: "A2", week: "Mes 2 · Semana 8", title: "Irregulares, negativo y preguntas con DID", titleEn: "Irregular verbs and DID",
    goal: "Dominar el pasado completo: irregulares, didn't y preguntas.", goalEn: "Master the past simple.",
    drills: [
      d("conj", 9, "daily", T(["pastSimple"])), d("errorFix", 5, "past"),
      d("textFix", 2, "past"), d("listening", 3, "a2"), d("translate", 3, "past"), d("reading", 2, "a2"),
    ],
    exam: [
      d("conj", 9, "daily", T(["pastSimple"])), d("errorFix", 4, "past"), d("textFix", 2, "past"),
      d("listening", 3, "a2"), d("reading", 2, "a2"),
    ],
  },
  {
    id: 9, level: "A2", week: "Mes 3 · Semana 9", title: "Pasado continuo y narrar historias", titleEn: "Past continuous and stories",
    goal: "Contar una anécdota combinando los dos pasados.", goalEn: "Tell a story with both past tenses.",
    drills: [
      d("conj", 7, "daily", T(["pastCont"])), d("conj", 3, "daily", T(["pastSimple"], ["aff"])),
      d("errorFix", 4, "pastcont"), d("wordOrder", 3, "pastcont"), d("reading", 3, "a2"),
      d("listening", 2, "a2"), d("translate", 2, "a2"),
    ],
    exam: [
      d("conj", 8, "daily", T(["pastCont", "pastSimple"])), d("errorFix", 4, "pastcont"),
      d("wordOrder", 2, "pastcont"), d("reading", 3, "a2"), d("listening", 3, "a2"),
    ],
  },
  {
    id: 10, level: "A2", week: "Mes 3 · Semana 10", title: "Futuro: will, going to y planes", titleEn: "Future forms",
    goal: "Hablar de planes, predicciones y decisiones futuras.", goalEn: "Talk about plans and predictions.",
    drills: [
      d("conj", 5, "work", T(["futureWill"])), d("conj", 5, "work", T(["goingTo"])),
      d("errorFix", 4, "future"), d("wordOrder", 3, "future"), d("listening", 3, "b1"),
      d("gapFill", 2, "future"), d("translate", 2, "future"),
    ],
    exam: [
      d("conj", 9, "work", T(["futureWill", "goingTo"])), d("errorFix", 4, "future"),
      d("wordOrder", 2, "future"), d("listening", 3, "b1"), d("gapFill", 2, "future"),
    ],
  },
  {
    id: 11, level: "A2", week: "Mes 3 · Semana 11", title: "Cuantificadores, compras y comida", titleEn: "Quantifiers and shopping",
    goal: "Comprar, pedir en un restaurante y usar much/many/some/any.", goalEn: "Go shopping and order food.",
    drills: [
      d("errorFix", 5, "quantifiers"), d("errorFix", 3, "countable"), d("vocabImage", 4, "food"),
      d("vocabWrite", 3, "food"), d("wordOrder", 3, "shopping"), d("listening", 3, "a2"),
      d("matching", 2, "food"),
    ],
    exam: [
      d("errorFix", 5, "quantifiers"), d("errorFix", 3, "countable"), d("vocabImage", 4, "food"),
      d("wordOrder", 3, "shopping"), d("listening", 3, "a2"), d("translate", 2, "shopping"),
    ],
  },
  {
    id: 12, level: "A2", week: "Mes 3 · Semana 12", title: "Comparativos y superlativos", titleEn: "Comparatives and superlatives",
    goal: "Comparar personas, lugares y opciones. Cierre del nivel A2.", goalEn: "Compare people and things.",
    drills: [
      d("errorFix", 6, "comparative"), d("wordOrder", 3, "comparative"), d("gapFill", 3, "comparative"),
      d("vocabImage", 3, "nature"), d("listening", 2, "b1"), d("reading", 2, "b1"), d("translate", 2, "comparative"),
    ],
    exam: [
      d("errorFix", 5, "comparative"), d("conj", 4, "daily", T(["pastSimple", "futureWill", "presentSimple"])),
      d("wordOrder", 3, "comparative"), d("listening", 3, "a2"), d("reading", 3, "b1"), d("errorFix", 2, "quantifiers"),
    ],
  },
  {
    id: 13, level: "B1", week: "Mes 4 · Semana 13", title: "Modales: capacidad, obligación y consejo", titleEn: "Modal verbs",
    goal: "Dar consejos, expresar obligación y hacer pedidos corteses.", goalEn: "Give advice and express obligation.",
    drills: [
      d("conj", 5, "work", T(["canModal"], ["aff", "neg"])), d("conj", 4, "work", T(["shouldModal"], ["aff"])),
      d("errorFix", 5, "modals"), d("wordOrder", 3, "modals"), d("listening", 3, "b1"),
      d("translate", 2, "modals"), d("gapFill", 2, "b1"),
    ],
    exam: [
      d("conj", 8, "work", T(["canModal", "shouldModal"], ["aff", "neg"])), d("errorFix", 5, "modals"),
      d("wordOrder", 2, "modals"), d("listening", 3, "b1"), d("gapFill", 2, "b1"),
    ],
  },
  {
    id: 14, level: "B1", week: "Mes 4 · Semana 14", title: "Presente perfecto: experiencia y resultados", titleEn: "Present perfect",
    goal: "Hablar de experiencias, novedades y de lo que llevás tiempo haciendo.", goalEn: "Talk about experience and results.",
    drills: [
      d("conj", 8, "work", T(["presentPerfect"])), d("errorFix", 5, "perfect"),
      d("wordOrder", 3, "perfect"), d("listening", 3, "b1"), d("translate", 2, "perfect"), d("gapFill", 2, "perfect"),
    ],
    exam: [
      d("conj", 9, "work", T(["presentPerfect"])), d("errorFix", 5, "perfect"),
      d("wordOrder", 2, "perfect"), d("listening", 3, "b1"), d("gapFill", 1, "perfect"),
    ],
  },
  {
    id: 15, level: "B1", week: "Mes 4 · Semana 15", title: "Perfecto vs pasado y experiencia laboral", titleEn: "Perfect vs past at work",
    goal: "Elegir bien entre los dos tiempos y contar tu trayectoria laboral.", goalEn: "Choose the right past tense at work.",
    drills: [
      d("conj", 6, "work", T(["presentPerfect", "pastSimple"])), d("conj", 3, "work", T(["perfectCont"], ["aff", "q"])),
      d("errorFix", 5, "perfect"), d("reading", 3, "b1"), d("listening", 3, "b1"), d("translate", 2, "work"),
    ],
    exam: [
      d("conj", 8, "work", T(["presentPerfect", "pastSimple", "perfectCont"])), d("errorFix", 4, "perfect"),
      d("reading", 3, "b1"), d("listening", 3, "b1"), d("translate", 2, "work"),
    ],
  },
  {
    id: 16, level: "B1", week: "Mes 4 · Semana 16", title: "Gerundios, infinitivos y opiniones", titleEn: "Gerunds, infinitives, opinions",
    goal: "Usar bien -ing / to y expresar gustos y opiniones con argumentos.", goalEn: "Express likes and opinions.",
    drills: [
      d("errorFix", 6, "gerund"), d("wordOrder", 3, "opinion"), d("gapFill", 3, "opinion"),
      d("listening", 3, "b2"), d("reading", 2, "b1"), d("translate", 2, "opinion"), d("textFix", 2, "gerund"),
    ],
    exam: [
      d("errorFix", 6, "gerund"), d("wordOrder", 3, "opinion"), d("gapFill", 2, "opinion"),
      d("listening", 3, "b1"), d("reading", 3, "b1"), d("textFix", 2, "gerund"),
    ],
  },
  {
    id: 17, level: "B1", week: "Mes 5 · Semana 17", title: "Condicionales 0, 1 y 2", titleEn: "Conditionals 0, 1, 2",
    goal: "Hablar de posibilidades reales e hipotéticas.", goalEn: "Talk about real and hypothetical situations.",
    drills: [
      d("errorFix", 6, "conditional"), d("wordOrder", 3, "conditional"), d("gapFill", 3, "conditional"),
      d("translate", 3, "conditional"), d("listening", 3, "b1"), d("textFix", 2, "conditional"),
    ],
    exam: [
      d("errorFix", 6, "conditional"), d("wordOrder", 3, "conditional"), d("gapFill", 3, "conditional"),
      d("translate", 2, "conditional"), d("listening", 3, "b1"), d("reading", 2, "b1"), d("textFix", 1, "conditional"),
    ],
  },
  {
    id: 18, level: "B1", week: "Mes 5 · Semana 18", title: "Relativas y describir con detalle", titleEn: "Relative clauses",
    goal: "Unir ideas con who/which/that y describir cosas que no sabés nombrar.", goalEn: "Join ideas and describe things.",
    drills: [
      d("errorFix", 5, "relative"), d("vocabImage", 5, "objects"), d("vocabWrite", 3, "work"),
      d("reading", 3, "b1"), d("listening", 2, "b2"), d("matching", 2, "work"), d("translate", 2, "b1"),
    ],
    exam: [
      d("errorFix", 5, "relative"), d("vocabImage", 4, "objects"), d("reading", 3, "b1"),
      d("listening", 3, "b1"), d("conj", 3, "work", T(["presentPerfect", "pastSimple"])), d("translate", 2, "b1"),
    ],
  },
  {
    id: 19, level: "B2", week: "Mes 5 · Semana 19", title: "Voz pasiva y lenguaje de informes", titleEn: "The passive voice",
    goal: "Escribir y entender informes, noticias y procesos en pasiva.", goalEn: "Use the passive in reports.",
    drills: [
      d("errorFix", 6, "passive"), d("wordOrder", 3, "passive"), d("gapFill", 3, "passive"),
      d("reading", 3, "b2"), d("listening", 3, "b2"), d("translate", 2, "passive"),
    ],
    exam: [
      d("errorFix", 6, "passive"), d("wordOrder", 3, "passive"), d("gapFill", 3, "passive"),
      d("reading", 3, "b2"), d("listening", 3, "b2"), d("translate", 2, "passive"),
    ],
  },
  {
    id: 20, level: "B2", week: "Mes 5 · Semana 20", title: "Estilo indirecto y preguntas indirectas", titleEn: "Reported speech",
    goal: "Contar lo que otro dijo y preguntar con cortesía profesional.", goalEn: "Report what people said.",
    drills: [
      d("errorFix", 6, "reported"), d("wordOrder", 3, "reported"), d("translate", 3, "reported"),
      d("listening", 3, "b2"), d("reading", 2, "b2"), d("textFix", 2, "reported"),
    ],
    exam: [
      d("errorFix", 6, "reported"), d("wordOrder", 3, "reported"), d("translate", 2, "reported"),
      d("listening", 3, "b2"), d("reading", 3, "b2"), d("errorFix", 3, "passive"),
    ],
  },
  {
    id: 21, level: "B2", week: "Mes 6 · Semana 21", title: "Pasado perfecto, narración y conectores", titleEn: "Past perfect and linkers",
    goal: "Narrar hechos complejos y conectar ideas como un hablante avanzado.", goalEn: "Narrate and link ideas.",
    drills: [
      d("conj", 6, "work", T(["pastPerfect"], ["aff"])), d("errorFix", 5, "linkers"),
      d("reading", 3, "b2"), d("gapFill", 3, "b2"), d("listening", 2, "b2"), d("translate", 2, "linkers"),
    ],
    exam: [
      d("conj", 6, "work", T(["pastPerfect", "presentPerfect", "pastSimple"])), d("errorFix", 5, "linkers"),
      d("reading", 3, "b2"), d("gapFill", 3, "b2"), d("listening", 3, "b2"),
    ],
  },
  {
    id: 22, level: "B2", week: "Mes 6 · Semana 22", title: "Condicional 3, wish, phrasal verbs y entrevista", titleEn: "Third conditional and work English",
    goal: "Meta B2: sostener una entrevista completa y escribir emails formales.", goalEn: "Handle a full job interview in English.",
    drills: [
      d("errorFix", 5, "conditional"), d("vocabImage", 3, "work"), d("vocabWrite", 3, "work"),
      d("reading", 3, "b2"), d("listening", 3, "b2"), d("translate", 3, "work"), d("wordOrder", 2, "b2"),
    ],
    exam: [
      d("errorFix", 5, "conditional"), d("errorFix", 3, "gerund"), d("reading", 3, "b2"),
      d("listening", 3, "b2"), d("translate", 3, "work"), d("wordOrder", 3, "b2"),
    ],
  },
  {
    id: 23, level: "C1", week: "Mes 6 · Semana 23", title: "Inversión, énfasis y registro", titleEn: "Inversion and register",
    goal: "Escribir y hablar con estructuras formales y matices precisos.", goalEn: "Use formal and emphatic structures.",
    drills: [
      d("wordOrder", 4, "inversion"), d("errorFix", 4, "falsefriends"), d("errorFix", 3, "linkers"),
      d("reading", 3, "c1"), d("listening", 3, "c1"), d("translate", 3, "c1"),
    ],
    exam: [
      d("wordOrder", 4, "inversion"), d("errorFix", 4, "falsefriends"), d("errorFix", 3, "linkers"),
      d("reading", 3, "c1"), d("listening", 3, "c1"), d("translate", 3, "c1"),
    ],
  },
  {
    id: 24, level: "C2", week: "Mes 6 · Semana 24", title: "Lenguaje académico, idioms y examen final", titleEn: "Academic language and final exam",
    goal: "Argumentar con precisión y cerrar los seis meses con el examen general.", goalEn: "Argue precisely and take the final exam.",
    drills: [
      d("wordOrder", 3, "c2"), d("translate", 3, "c2"), d("reading", 3, "c1"),
      d("listening", 3, "c1"), d("errorFix", 4, "b2"), d("gapFill", 3, "b2"),
    ],
    exam: [
      d("conj", 4, undefined, T(["presentPerfect", "pastPerfect", "goingTo", "presentSimple", "pastSimple"])),
      d("errorFix", 5), d("wordOrder", 3, "c2"), d("translate", 2, "c2"),
      d("reading", 3, "c1"), d("listening", 3, "c1"),
    ],
  },
];

export const MODULES: Module[] = DEFS.map(m => ({ ...m, lessons: LESSONS[m.id] || [] }));

export const getModule = (id: number) => MODULES.find(m => m.id === id);

export const LEVEL_COLOR: Record<string, string> = {
  A1: "from-emerald-500 to-teal-500", A2: "from-teal-500 to-cyan-500",
  B1: "from-sky-500 to-blue-600", B2: "from-indigo-500 to-violet-600",
  C1: "from-fuchsia-500 to-pink-600", C2: "from-amber-500 to-orange-600",
};

export const MONTHS = [
  { n: 1, title: "Mes 1 — Bases del A1", detail: "TO BE, artículos, presente simple, posesivos y la hora.", mods: [1, 2, 3, 4] },
  { n: 2, title: "Mes 2 — Cierre A1 y arranque A2", detail: "Presente continuo, preposiciones, ciudad y primer pasado.", mods: [5, 6, 7, 8] },
  { n: 3, title: "Mes 3 — A2 completo", detail: "Narración en pasado, futuro, compras y comparativos.", mods: [9, 10, 11, 12] },
  { n: 4, title: "Mes 4 — Entrada al B1", detail: "Modales, presente perfecto y experiencia laboral.", mods: [13, 14, 15, 16] },
  { n: 5, title: "Mes 5 — B1 alto y B2", detail: "Condicionales, relativas, pasiva y estilo indirecto.", mods: [17, 18, 19, 20] },
  { n: 6, title: "Mes 6 — Meta B2 y más allá", detail: "Narración avanzada, entrevista de trabajo, C1 y C2.", mods: [21, 22, 23, 24] },
];
