import type { Lesson } from "../types";

export const B1: Record<number, Lesson[]> = {
  13: [
    {
      id: "m13l1", title: "Modales: can, could, may, might", titleEn: "Modal verbs of ability and possibility", ipa: "/ˈməʊdəl vɜːbz/",
      blocks: [
        { k: "p", es: "Los modales son verbos auxiliares que expresan capacidad, permiso, obligación o probabilidad. Tienen tres reglas fijas y sin excepciones.", en: "Modals express ability, permission, obligation, probability." },
        { k: "rule", es: "1) Siempre + verbo BASE (sin to). 2) Nunca llevan -s en 3ª persona. 3) Niegan y preguntan solos, sin do/does/did.", en: "Base form, no -s, no auxiliary." },
        { k: "table", head: ["Modal", "Fonética", "Uso", "Ejemplo"], rows: [
          ["can", "/kæn/", "capacidad / permiso informal", "I can drive."],
          ["can't", "/kɑːnt/", "imposibilidad", "It can't be true."],
          ["could", "/kʊd/", "capacidad pasada / pedido cortés", "Could you help me?"],
          ["may", "/meɪ/", "permiso formal / posibilidad", "May I come in?"],
          ["might", "/maɪt/", "posibilidad más baja", "It might rain later."],
          ["be able to", "/ˈeɪbəl tuː/", "capacidad en otros tiempos", "I will be able to help you tomorrow."],
        ] },
        { k: "warn", es: "«I can to swim» (mal) y «He cans» (mal). Son los dos errores automáticos: modal + base, sin más.", en: "No TO and no -s after a modal." },
      ],
    },
    {
      id: "m13l2", title: "Obligación y consejo: must, have to, should", titleEn: "Obligation and advice", ipa: "/ˌɒblɪˈɡeɪʃən ənd ədˈvaɪs/",
      blocks: [
        { k: "table", head: ["Forma", "Significado", "Ejemplo"], rows: [
          ["must", "obligación que siente el hablante", "I must finish this today."],
          ["have to", "obligación externa (regla, jefe, ley)", "I have to wear a uniform."],
          ["mustn't", "prohibición", "You mustn't smoke here."],
          ["don't have to", "NO es obligatorio (¡muy distinto!)", "You don't have to come, it's optional."],
          ["should / shouldn't", "consejo", "You should rest. You shouldn't work so much."],
          ["ought to", "consejo (más formal)", "You ought to see a doctor."],
          ["had better", "consejo urgente con advertencia", "You'd better leave now."],
        ] },
        { k: "warn", es: "La trampa más importante del B1: MUSTN'T = prohibido. DON'T HAVE TO = no hace falta. Son opuestos, no sinónimos.", en: "mustn't = prohibited; don't have to = not necessary." },
        { k: "ex", items: [
          { en: "You don't have to pay now, but you must sign the form.", ipa: "/juː dəʊnt hæv tə peɪ naʊ bət juː mʌst saɪn ðə fɔːm/", es: "No hace falta que pagues ahora, pero tenés que firmar el formulario." },
          { en: "Applicants should send a CV and a cover letter.", ipa: "/ˈæplɪkənts ʃəd send ə ˌsiːˈviː ənd ə ˈkʌvə ˈletə/", es: "Los postulantes deben enviar un CV y una carta de presentación." },
        ] },
      ],
    },
  ],

  14: [
    {
      id: "m14l1", title: "Presente perfecto: forma y uso", titleEn: "Present perfect", ipa: "/ˈprezənt ˈpɜːfɪkt/",
      blocks: [
        { k: "p", es: "Es el tiempo que más cuesta a los hispanohablantes, porque NO equivale exactamente al «he hecho» del español. La idea central: el pasado que todavía importa AHORA. No decís cuándo pasó, porque lo importante es el resultado presente.", en: "The past that still matters now." },
        { k: "rule", es: "Estructura: have / has + PARTICIPIO (3ª columna de los irregulares).", en: "have/has + past participle." },
        { k: "table", head: ["Uso", "Ejemplo", "Traducción"], rows: [
          ["Experiencia de vida (sin fecha)", "I have worked in three countries.", "Trabajé en tres países."],
          ["Acción que sigue hasta hoy (for/since)", "I have lived here since 2019.", "Vivo acá desde 2019."],
          ["Pasado reciente con efecto ahora", "I have lost my keys.", "Perdí las llaves (y sigo sin ellas)."],
          ["Resultado / novedad", "She has finished the report.", "Ya terminó el informe."],
        ] },
        { k: "table", title: "Palabras que lo acompañan", head: ["Palabra", "Posición", "Ejemplo"], rows: [
          ["ever", "en preguntas, antes del participio", "Have you ever been to London?"],
          ["never", "afirmativo con sentido negativo", "I have never eaten sushi."],
          ["just", "hace un momento", "She has just left."],
          ["already", "ya (antes de lo esperado)", "I have already sent it."],
          ["yet", "todavía / ya (al final, en neg. y preg.)", "Have you finished yet? — Not yet."],
          ["for + período", "durante", "for three years"],
          ["since + momento", "desde", "since 2019 / since Monday"],
        ] },
      ],
    },
    {
      id: "m14l2", title: "FOR / SINCE y el perfecto continuo", titleEn: "For, since and perfect continuous", ipa: "/fə sɪns/",
      blocks: [
        { k: "rule", es: "FOR + cuánto tiempo (for two years, for ten minutes). SINCE + desde cuándo (since 2020, since Monday, since I was a child).", en: "FOR + period, SINCE + starting point." },
        { k: "p", es: "El presente perfecto continuo (have been + -ing) insiste en la duración y en que la acción sigue: es el que se usa en entrevistas para describir tu experiencia actual.", en: "have been + -ing stresses duration." },
        { k: "ex", items: [
          { en: "I have been working here for three years.", ipa: "/aɪv bɪn ˈwɜːkɪŋ hɪə fə θriː jɪəz/", es: "Hace tres años que trabajo acá." },
          { en: "How long have you been studying English?", ipa: "/haʊ lɒŋ həv juː bɪn ˈstʌdiɪŋ ˈɪŋɡlɪʃ/", es: "¿Cuánto hace que estudiás inglés?" },
          { en: "She has been looking for a job since March.", ipa: "/ʃiːz bɪn ˈlʊkɪŋ fər ə dʒɒb sɪns mɑːtʃ/", es: "Está buscando trabajo desde marzo." },
        ] },
        { k: "warn", es: "En español decís «trabajo acá hace 3 años» (presente). En inglés eso es SIEMPRE presente perfecto: «I have worked / I have been working here for 3 years». Decir «I work here for 3 years» es error de nivel A2.", en: "Spanish present = English present perfect with for/since." },
      ],
    },
  ],

  15: [
    {
      id: "m15l1", title: "Presente perfecto vs pasado simple", titleEn: "Present perfect vs past simple", ipa: "/ˈpɜːfɪkt ˈvɜːsəs pɑːst/",
      blocks: [
        { k: "table", head: ["Presente perfecto", "Pasado simple"], rows: [
          ["Tiempo NO terminado o sin especificar", "Tiempo terminado y concreto"],
          ["I have seen that film. (alguna vez)", "I saw that film last night. (anoche)"],
          ["today, this week, this year, ever, never, already, yet, so far", "yesterday, last week, in 2019, ago, when I was young"],
          ["Importa el resultado", "Importa cuándo pasó"],
        ] },
        { k: "rule", es: "Regla práctica infalible: si en la oración hay (o se sobreentiende) CUÁNDO pasó, va pasado simple. Si no, presente perfecto.", en: "If you say WHEN, use the past simple." },
        { k: "ex", items: [
          { en: "I have been to Brazil. I went there in 2018.", ipa: "/aɪv bɪn tə brəˈzɪl aɪ went ðeər ɪn ˈtwenti eɪˈtiːn/", es: "Estuve en Brasil. Fui en 2018." },
          { en: "Have you finished? — Yes, I finished an hour ago.", ipa: "/həv juː ˈfɪnɪʃt jes aɪ ˈfɪnɪʃt ən ˈaʊər əˈɡəʊ/", es: "¿Terminaste? — Sí, terminé hace una hora." },
        ] },
        { k: "tip", es: "«I have been to» = fui y volví. «I have gone to» = se fue y todavía está allá. Cuidado en las entrevistas: «She has gone to the bank» significa que no está en la oficina.", en: "been to = went and came back; gone to = still there." },
      ],
    },
    {
      id: "m15l2", title: "Hablar de tu experiencia laboral", titleEn: "Talking about work experience", ipa: "/ˈwɜːk ɪkˈspɪəriəns/",
      blocks: [
        { k: "ex", title: "Frases de entrevista", items: [
          { en: "I have been working in customer service for four years.", ipa: "/aɪv bɪn ˈwɜːkɪŋ ɪn ˈkʌstəmə ˈsɜːvɪs fə fɔː jɪəz/", es: "Hace cuatro años que trabajo en atención al cliente." },
          { en: "In my previous job I was responsible for the monthly reports.", ipa: "/ɪn maɪ ˈpriːviəs dʒɒb aɪ wəz rɪˈspɒnsəbəl fə ðə ˈmʌnθli rɪˈpɔːts/", es: "En mi trabajo anterior era responsable de los informes mensuales." },
          { en: "I am looking for a role where I can grow.", ipa: "/aɪm ˈlʊkɪŋ fər ə rəʊl weər aɪ kən ɡrəʊ/", es: "Busco un puesto donde pueda crecer." },
          { en: "My greatest strength is that I learn quickly.", ipa: "/maɪ ˈɡreɪtɪst streŋθ ɪz ðət aɪ lɜːn ˈkwɪkli/", es: "Mi mayor fortaleza es que aprendo rápido." },
          { en: "I'd say my weakness is that I'm too detail-oriented.", ipa: "/aɪd seɪ maɪ ˈwiːknəs ɪz ðət aɪm tuː ˈdiːteɪl ˈɔːrientɪd/", es: "Diría que mi debilidad es que soy demasiado detallista." },
          { en: "Could you tell me more about the team?", ipa: "/kəd juː tel miː mɔːr əˈbaʊt ðə tiːm/", es: "¿Podrías contarme más sobre el equipo?" },
        ] },
        { k: "tip", es: "Estructura STAR para responder «cuéntame de un problema que resolviste»: Situation, Task, Action, Result. Con presente perfecto para el contexto y pasado simple para los hechos.", en: "Use the STAR structure in interviews." },
      ],
    },
  ],

  16: [
    {
      id: "m16l1", title: "Gerundios e infinitivos", titleEn: "Gerunds and infinitives", ipa: "/ˈdʒerəndz ənd ɪnˈfɪnɪtɪvz/",
      blocks: [
        { k: "p", es: "Cuando un verbo va detrás de otro verbo, hay que saber si lleva -ING o TO. No hay lógica: se aprende por listas, pero las listas son cortas.", en: "Verb + verb: -ing or to." },
        { k: "table", head: ["Categoría", "Verbos", "Ejemplo"], rows: [
          ["+ -ING", "enjoy, avoid, finish, mind, suggest, practise, keep, miss, imagine, recommend, can't stand", "I enjoy reading."],
          ["+ TO", "want, need, decide, hope, plan, promise, offer, refuse, learn, agree, manage, afford", "I decided to leave."],
          ["Ambos, mismo sentido", "start, begin, continue, like, love, hate, prefer", "It started to rain / raining."],
          ["Ambos, sentido distinto", "stop, remember, forget, try", "I stopped smoking (dejé) / I stopped to smoke (paré para fumar)"],
          ["Tras preposición SIEMPRE -ING", "in, on, at, about, of, for, to (preposición)", "I'm good at cooking. / I look forward to hearing from you."],
        ] },
        { k: "warn", es: "«Look forward to» y «be used to» llevan TO como preposición → verbo con -ING: «I look forward to hearing from you» (fórmula estándar para cerrar emails formales).", en: "look forward to / be used to + -ing." },
      ],
    },
    {
      id: "m16l2", title: "Expresar gustos, preferencias y opiniones", titleEn: "Likes, preferences and opinions", ipa: "/laɪks ˈprefrənsɪz/",
      blocks: [
        { k: "ex", items: [
          { en: "I'd rather work from home than commute.", ipa: "/aɪd ˈrɑːðə wɜːk frəm həʊm ðən kəˈmjuːt/", es: "Prefiero trabajar desde casa antes que viajar." },
          { en: "I prefer coffee to tea.", ipa: "/aɪ prɪˈfɜː ˈkɒfi tə tiː/", es: "Prefiero el café al té." },
          { en: "In my opinion, / From my point of view,", ipa: "/ɪn maɪ əˈpɪnjən frəm maɪ pɔɪnt əv vjuː/", es: "En mi opinión, / Desde mi punto de vista," },
          { en: "I completely agree with you.", ipa: "/aɪ kəmˈpliːtli əˈɡriː wɪð juː/", es: "Estoy totalmente de acuerdo." },
          { en: "I see your point, but I'm afraid I disagree.", ipa: "/aɪ siː jɔː pɔɪnt bət aɪm əˈfreɪd aɪ ˌdɪsəˈɡriː/", es: "Entiendo tu punto, pero me temo que no estoy de acuerdo." },
          { en: "It depends on the situation.", ipa: "/ɪt dɪˈpendz ɒn ðə ˌsɪtʃuˈeɪʃən/", es: "Depende de la situación." },
        ] },
        { k: "warn", es: "«I am agree» (mal) es error de A1 que sobrevive hasta B2. AGREE es verbo: «I agree». Y siempre depend ON, nunca depend of.", en: "I agree (no BE). Depend ON." },
      ],
    },
  ],

  17: [
    {
      id: "m17l1", title: "Condicionales 0, 1 y 2", titleEn: "Conditionals", ipa: "/kənˈdɪʃənəlz/",
      blocks: [
        { k: "table", head: ["Tipo", "Estructura", "Uso", "Ejemplo"], rows: [
          ["Cero", "If + presente, presente", "verdades generales", "If you heat water, it boils."],
          ["Primero", "If + presente, will + base", "futuro real y posible", "If it rains, we will stay at home."],
          ["Segundo", "If + pasado simple, would + base", "hipotético / improbable", "If I had time, I would travel more."],
        ] },
        { k: "rule", es: "En la parte del IF NUNCA va will ni would. Es el error más penalizado en los exámenes B1/B2.", en: "Never WILL or WOULD in the if-clause." },
        { k: "tip", es: "En el segundo condicional, con el verbo be se usa WERE para todas las personas en registro formal: «If I were you, I would accept the offer» (el clásico consejo).", en: "If I were you... is the standard advice formula." },
        { k: "ex", items: [
          { en: "If I were you, I would apply for that job.", ipa: "/ɪf aɪ wɜː juː aɪd əˈplaɪ fə ðæt dʒɒb/", es: "Si yo fuera vos, me postularía a ese trabajo." },
          { en: "Unless you practise, you won't improve.", ipa: "/ənˈles juː ˈpræktɪs juː wəʊnt ɪmˈpruːv/", es: "A menos que practiques, no vas a mejorar." },
        ] },
      ],
    },
    {
      id: "m17l2", title: "UNLESS, WHEN, AS SOON AS y otros conectores", titleEn: "Linkers of time and condition", ipa: "/ˈlɪŋkəz/",
      blocks: [
        { k: "table", head: ["Conector", "Significado", "Ejemplo"], rows: [
          ["unless", "a menos que (= if not)", "Unless you leave now, you'll be late."],
          ["as soon as", "en cuanto", "I'll call you as soon as I arrive."],
          ["until / till", "hasta que", "Wait until I come back."],
          ["in case", "por si acaso", "Take an umbrella in case it rains."],
          ["as long as / provided that", "siempre y cuando", "You can come as long as you're quiet."],
          ["so that", "para que", "I left early so that I could catch the train."],
        ] },
        { k: "warn", es: "Después de todos estos conectores va PRESENTE aunque hables del futuro: «as soon as I arrive», no «as soon as I will arrive».", en: "Present tense after these linkers, even for the future." },
      ],
    },
  ],

  18: [
    {
      id: "m18l1", title: "Oraciones relativas", titleEn: "Relative clauses", ipa: "/ˈrelətɪv ˈklɔːzɪz/",
      blocks: [
        { k: "table", head: ["Pronombre", "Se refiere a", "Ejemplo"], rows: [
          ["who", "personas", "The man who called you is my boss."],
          ["which", "cosas y animales", "The book which I bought is great."],
          ["that", "personas o cosas (informal)", "The film that we saw was long."],
          ["whose", "posesión", "That's the woman whose car was stolen."],
          ["where", "lugares", "This is the office where I work."],
          ["when", "momentos", "I remember the day when we met."],
        ] },
        { k: "rule", es: "Si el relativo es el OBJETO de la frase, se puede omitir: «The book (that) I bought». Si es el SUJETO, no: «The man WHO called».", en: "You can omit the relative pronoun when it is the object." },
        { k: "table", title: "Especificativas vs explicativas", head: ["Tipo", "Coma", "Ejemplo"], rows: [
          ["Especificativa (necesaria)", "sin comas", "The students who studied passed. (solo esos)"],
          ["Explicativa (información extra)", "entre comas, nunca THAT", "My brother, who lives in Rome, is a chef."],
        ] },
      ],
    },
    {
      id: "m18l2", title: "Describir personas, lugares y objetos con detalle", titleEn: "Detailed descriptions", ipa: "/ˈdiːteɪld dɪˈskrɪpʃənz/",
      blocks: [
        { k: "ex", title: "Cuando no sabés la palabra exacta (¡clave en el examen oral!)", items: [
          { en: "It's a thing you use to open bottles.", ipa: "/ɪts ə θɪŋ juː juːz tuː ˈəʊpən ˈbɒtəlz/", es: "Es una cosa que se usa para abrir botellas." },
          { en: "It's a kind of tool made of metal.", ipa: "/ɪts ə kaɪnd əv tuːl meɪd əv ˈmetəl/", es: "Es una especie de herramienta hecha de metal." },
          { en: "It's the person who repairs your car.", ipa: "/ɪts ðə ˈpɜːsən huː rɪˈpeəz jɔː kɑː/", es: "Es la persona que arregla tu auto." },
          { en: "It's similar to a chair, but bigger.", ipa: "/ɪts ˈsɪmɪlə tuː ə tʃeə bət ˈbɪɡə/", es: "Es parecido a una silla, pero más grande." },
          { en: "It's used for cutting paper.", ipa: "/ɪts juːzd fə ˈkʌtɪŋ ˈpeɪpə/", es: "Se usa para cortar papel." },
        ] },
        { k: "tip", es: "Esta estrategia se llama «circumlocution» y es lo que separa un B1 de un B2: si no sabés la palabra, la describís y la conversación no se corta nunca.", en: "Circumlocution keeps the conversation going." },
      ],
    },
  ],
};
