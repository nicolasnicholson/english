import type { Lesson } from "../types";

export const C: Record<number, Lesson[]> = {
  23: [
    {
      id: "m23l1", title: "Inversión y estructuras enfáticas", titleEn: "Inversion and emphatic structures", ipa: "/ɪnˈvɜːʃən/",
      blocks: [
        { k: "p", es: "Cuando una expresión negativa o restrictiva encabeza la oración, el inglés invierte sujeto y auxiliar, igual que en una pregunta. Es el rasgo más reconocible del registro C1 formal.", en: "A negative adverbial at the start triggers inversion." },
        { k: "table", head: ["Expresión inicial", "Ejemplo"], rows: [
          ["Never (before)", "Never had I seen such a mess."],
          ["Rarely / Seldom", "Rarely does he admit a mistake."],
          ["Not only... but also", "Not only did she apologise, but she also fixed it."],
          ["No sooner... than", "No sooner had we left than it started to rain."],
          ["Hardly... when", "Hardly had I arrived when the phone rang."],
          ["Under no circumstances", "Under no circumstances should you share the password."],
          ["Only after / Only then", "Only then did I understand the problem."],
          ["Little", "Little did they know that the deal had failed."],
        ] },
        { k: "table", title: "Condicionales sin IF (inversión)", head: ["Normal", "Invertido (formal)"], rows: [
          ["If I had known...", "Had I known..."],
          ["If it were not for...", "Were it not for..."],
          ["If you should need help...", "Should you need help, contact us."],
        ] },
        { k: "table", title: "Cleft sentences (enfatizar)", head: ["Estructura", "Ejemplo"], rows: [
          ["It is/was ... that/who", "It was Ana who found the error."],
          ["What ... is/was", "What I need is more time."],
          ["All (that) ... is", "All I want is a clear answer."],
          ["The reason why ... is", "The reason why I left is simple."],
        ] },
      ],
    },
    {
      id: "m23l2", title: "Registro, matices modales y colocaciones", titleEn: "Register, hedging and collocations", ipa: "/ˈredʒɪstə ˈhedʒɪŋ/",
      blocks: [
        { k: "table", title: "Mismo mensaje, tres registros", head: ["Informal", "Neutro", "Formal"], rows: [
          ["I need help.", "Could you help me?", "I would be grateful if you could assist me."],
          ["Sorry, can't.", "I'm afraid I can't.", "Regrettably, I am unable to attend."],
          ["It's a big problem.", "There is a serious problem.", "A significant issue has arisen."],
          ["We'll fix it.", "We will solve it.", "The matter will be addressed shortly."],
        ] },
        { k: "table", title: "Matizar (hedging): sonar profesional, no absoluto", head: ["Expresión", "Uso"], rows: [
          ["It seems / appears that...", "presentar algo como probable, no seguro"],
          ["This tends to suggest...", "conclusión cautelosa"],
          ["To some extent, ...", "acuerdo parcial"],
          ["It could be argued that...", "presentar una postura sin comprometerte"],
          ["There may well be...", "posibilidad con cierta confianza"],
        ] },
        { k: "table", title: "Colocaciones frecuentes (lo que suena nativo)", head: ["Correcto", "Error típico"], rows: [
          ["make a decision", "do a decision (mal)"], ["take a risk", "make a risk (mal)"],
          ["do business", "make business (mal)"], ["meet a deadline", "reach a deadline (mal)"],
          ["heavy rain / strong wind", "strong rain (mal)"], ["highly recommended", "high recommended (mal)"],
          ["deeply concerned", "very concerned (más débil)"], ["a golden opportunity", "a good opportunity (más plano)"],
        ] },
        { k: "warn", es: "En C1 el error ya no es gramatical, es de colocación: elegir la palabra que no acompaña. Aprendé sustantivo + verbo juntos, no palabras sueltas.", en: "At C1, mistakes are about collocation, not grammar." },
      ],
    },
  ],

  24: [
    {
      id: "m24l1", title: "Lenguaje académico y argumentación", titleEn: "Academic language and argument", ipa: "/ˌækəˈdemɪk ˈlæŋɡwɪdʒ/",
      blocks: [
        { k: "table", title: "Estructura de un ensayo o un argumento oral", head: ["Parte", "Lenguaje"], rows: [
          ["Introducir el tema", "The issue of X has attracted considerable attention."],
          ["Presentar tu tesis", "This essay argues that..."],
          ["Primer argumento", "The primary consideration is that..."],
          ["Evidencia", "Research consistently indicates that..."],
          ["Contraargumento", "Admittedly, critics contend that..."],
          ["Refutación", "This objection, however, overlooks the fact that..."],
          ["Conclusión", "On balance, the evidence suggests that..."],
        ] },
        { k: "table", title: "Nominalización (rasgo C2)", head: ["Verbal (más simple)", "Nominalizado (académico)"], rows: [
          ["Prices increased, so demand fell.", "The increase in prices led to a fall in demand."],
          ["They decided quickly and it failed.", "The rapidity of the decision contributed to its failure."],
          ["People use less energy now.", "There has been a reduction in energy consumption."],
        ] },
        { k: "tip", es: "El C2 no es «palabras difíciles»: es densidad de información y control del tono. Una frase nominalizada dice lo mismo en menos espacio y con más autoridad.", en: "C2 is about density and control, not fancy words." },
      ],
    },
    {
      id: "m24l2", title: "Idioms y lenguaje figurado", titleEn: "Idioms and figurative language", ipa: "/ˈɪdiəmz/",
      blocks: [
        { k: "table", head: ["Idiom", "Significado", "Contexto"], rows: [
          ["to be on the same page", "estar de acuerdo / alineados", "reuniones"],
          ["to cut corners", "hacer las cosas mal para ahorrar", "calidad / trabajo"],
          ["to be up in the air", "sin decidir todavía", "planes"],
          ["to touch base", "ponerse en contacto brevemente", "email laboral"],
          ["to bite the bullet", "aguantar y hacer algo desagradable", "decisiones"],
          ["to get the ball rolling", "poner algo en marcha", "proyectos"],
          ["a blessing in disguise", "un mal que resultó bueno", "vida"],
          ["to be swamped", "estar tapado de trabajo", "oficina"],
          ["off the top of my head", "así de memoria, sin comprobar", "conversación"],
          ["to play devil's advocate", "hacer de abogado del diablo", "debate"],
          ["to sit on the fence", "no tomar partido", "opinión"],
          ["to take something with a pinch of salt", "no creérselo del todo", "noticias"],
        ] },
        { k: "warn", es: "Regla de oro con los idioms: usá pocos y bien. Un idiom mal colocado suena peor que no usar ninguno. Reconocerlos al escuchar es más importante que producirlos.", en: "Recognising idioms matters more than using them." },
      ],
    },
    {
      id: "m24l3", title: "Examen final: qué se evalúa", titleEn: "Final exam", ipa: "/ˈfaɪnəl ɪɡˈzæm/",
      blocks: [
        { k: "p", es: "El examen final mezcla todo el recorrido: A1 a C2. Es el control de que el camino de seis meses quedó consolidado y no solo aprobado módulo a módulo.", en: "The final exam mixes everything from A1 to C2." },
        { k: "table", title: "Qué deberías poder hacer al terminar", head: ["Nivel", "Habilidad"], rows: [
          ["A1-A2", "presentarte, rutinas, pasado y futuro básicos, compras, direcciones"],
          ["B1", "contar experiencias, opinar con argumentos, condicionales, perfecto"],
          ["B2 (tu meta)", "entrevista de trabajo completa, emails formales, pasiva, reported speech, debatir"],
          ["C1", "inversión, registro, matices, colocaciones precisas"],
          ["C2", "argumentación académica, nominalización, idioms, control de tono"],
        ] },
        { k: "tip", es: "Después del módulo 24: seguí practicando con el modo Práctica infinita. Los ejercicios se regeneran siempre distintos, así que sirve como mantenimiento diario de 15 minutos.", en: "Keep practising 15 minutes a day after the course." },
      ],
    },
  ],
};
