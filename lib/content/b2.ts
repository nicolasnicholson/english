import type { Lesson } from "../types";

export const B2: Record<number, Lesson[]> = {
  19: [
    {
      id: "m19l1", title: "Voz pasiva", titleEn: "The passive voice", ipa: "/ðə ˈpæsɪv vɔɪs/",
      blocks: [
        { k: "p", es: "La pasiva se usa cuando lo importante es la ACCIÓN o el resultado, no quién lo hizo. Es dominante en informes, noticias, procesos y correos formales de trabajo: por eso es obligatoria en B2.", en: "Use the passive when the action matters more than the agent." },
        { k: "rule", es: "Estructura: be (en el tiempo que corresponda) + PARTICIPIO. El objeto de la activa pasa a ser sujeto.", en: "BE + past participle." },
        { k: "table", head: ["Tiempo", "Activa", "Pasiva"], rows: [
          ["Presente simple", "They make the cars in Japan.", "The cars are made in Japan."],
          ["Pasado simple", "Someone stole my bike.", "My bike was stolen."],
          ["Presente perfecto", "They have sent the invoice.", "The invoice has been sent."],
          ["Futuro", "We will announce the results.", "The results will be announced."],
          ["Modal", "You must sign the form.", "The form must be signed."],
          ["Continuo", "They are repairing the road.", "The road is being repaired."],
        ] },
        { k: "tip", es: "BY + agente solo si aporta información: «The report was written by our legal team» (útil) vs «My bike was stolen» (no hace falta decir por quién).", en: "Add BY only when the agent matters." },
        { k: "ex", items: [
          { en: "The meeting has been postponed until Friday.", ipa: "/ðə ˈmiːtɪŋ həz bɪn pəʊstˈpəʊnd ənˈtɪl ˈfraɪdeɪ/", es: "La reunión se pospuso hasta el viernes." },
          { en: "You will be contacted by our HR department.", ipa: "/juː wɪl biː ˈkɒntæktɪd baɪ ˈaʊər eɪtʃ ɑː dɪˈpɑːtmənt/", es: "Recursos Humanos se va a contactar con vos." },
        ] },
      ],
    },
    {
      id: "m19l2", title: "Pasiva impersonal y estructuras causativas", titleEn: "Impersonal passive and causative", ipa: "/ɪmˈpɜːsənəl ˈpæsɪv/",
      blocks: [
        { k: "table", head: ["Estructura", "Uso", "Ejemplo"], rows: [
          ["It is said / believed / thought that...", "informar sin nombrar la fuente", "It is believed that the company will close."],
          ["He is said to be...", "misma idea, sujeto personal", "He is said to be the best in his field."],
          ["have something done", "que otro lo haga por vos", "I had my car repaired. (me lo arreglaron)"],
          ["get something done", "versión informal", "I need to get my hair cut."],
        ] },
        { k: "warn", es: "«I cut my hair» = te lo cortaste vos. «I had my hair cut» = fuiste a la peluquería. Esta diferencia aparece siempre en los exámenes B2.", en: "have something done = someone else does it for you." },
      ],
    },
  ],

  20: [
    {
      id: "m20l1", title: "Estilo indirecto (reported speech)", titleEn: "Reported speech", ipa: "/rɪˈpɔːtɪd spiːtʃ/",
      blocks: [
        { k: "p", es: "Cuando contás lo que otro dijo, los tiempos verbales «retroceden» un paso al pasado, y cambian los pronombres y las referencias de tiempo y lugar.", en: "Tenses shift one step back into the past." },
        { k: "table", title: "Cambio de tiempos", head: ["Estilo directo", "Estilo indirecto"], rows: [
          ["present simple → ", "past simple: \"I work here\" → He said he worked there."],
          ["present continuous → ", "past continuous: \"I am working\" → She said she was working."],
          ["past simple → ", "past perfect: \"I saw him\" → He said he had seen him."],
          ["present perfect → ", "past perfect: \"I have finished\" → She said she had finished."],
          ["will → ", "would: \"I will call\" → He said he would call."],
          ["can → ", "could · must → had to · may → might"],
        ] },
        { k: "table", title: "Otros cambios", head: ["Directo", "Indirecto"], rows: [
          ["now", "then"], ["today", "that day"], ["yesterday", "the day before"],
          ["tomorrow", "the next day"], ["here", "there"], ["this", "that"], ["ago", "before"],
        ] },
        { k: "warn", es: "SAY vs TELL: «say (to someone) something» pero «tell SOMEONE something». «He said me» (mal) → «He told me» (bien) o «He said to me» (bien).", en: "TELL needs a person object; SAY does not." },
      ],
    },
    {
      id: "m20l2", title: "Preguntas indirectas y verbos de reporte", titleEn: "Indirect questions", ipa: "/ˌɪndəˈrekt ˈkwestʃənz/",
      blocks: [
        { k: "rule", es: "En las preguntas indirectas NO se invierte el orden y NO se usa do/does/did: el orden vuelve a ser sujeto + verbo.", en: "No inversion, no auxiliary in indirect questions." },
        { k: "table", head: ["Directa", "Indirecta"], rows: [
          ["Where is the station?", "Could you tell me where the station is?"],
          ["What time does it start?", "Do you know what time it starts?"],
          ["Did he call?", "She asked if / whether he had called."],
          ["Are you coming?", "He asked me whether I was coming."],
        ] },
        { k: "table", title: "Verbos de reporte (más precisos que 'said')", head: ["Verbo", "Estructura", "Ejemplo"], rows: [
          ["admit", "+ -ing / that", "He admitted making a mistake."],
          ["offer", "+ to", "She offered to help."],
          ["refuse", "+ to", "They refused to pay."],
          ["suggest", "+ -ing / that + base", "He suggested waiting."],
          ["warn", "+ someone + not to", "She warned me not to be late."],
          ["apologise", "+ for + -ing", "He apologised for arriving late."],
        ] },
        { k: "tip", es: "Las preguntas indirectas son la forma cortés estándar en el trabajo: «Could you tell me when the deadline is?» suena mucho mejor que «When is the deadline?».", en: "Indirect questions sound more polite at work." },
      ],
    },
  ],

  21: [
    {
      id: "m21l1", title: "Pasado perfecto y narración compleja", titleEn: "Past perfect and narrative", ipa: "/pɑːst ˈpɜːfɪkt/",
      blocks: [
        { k: "rule", es: "had + participio: el pasado ANTERIOR a otro pasado. Sirve para ordenar dos hechos pasados cuando no los contás en orden.", en: "had + participle: the earlier of two past actions." },
        { k: "ex", items: [
          { en: "When I arrived, the meeting had already started.", ipa: "/wen aɪ əˈraɪvd ðə ˈmiːtɪŋ həd ɔːlˈredi ˈstɑːtɪd/", es: "Cuando llegué, la reunión ya había empezado." },
          { en: "She was tired because she had been working all night.", ipa: "/ʃiː wəz ˈtaɪəd bɪˈkɒz ʃiː həd bɪn ˈwɜːkɪŋ ɔːl naɪt/", es: "Estaba cansada porque había estado trabajando toda la noche." },
        ] },
        { k: "table", title: "Los cuatro pasados juntos", head: ["Tiempo", "Función en el relato"], rows: [
          ["past perfect", "lo que ya había pasado antes"],
          ["past continuous", "el fondo, la escena"],
          ["past simple", "los hechos principales, en orden"],
          ["would / was going to", "el futuro visto desde el pasado"],
        ] },
      ],
    },
    {
      id: "m21l2", title: "Conectores del discurso (linkers)", titleEn: "Discourse linkers", ipa: "/ˈdɪskɔːs ˈlɪŋkəz/",
      blocks: [
        { k: "table", head: ["Función", "Conectores", "Ejemplo"], rows: [
          ["Contraste", "however, nevertheless, although, even though, whereas, on the other hand", "Although it was expensive, we bought it."],
          ["Adición", "moreover, furthermore, in addition, besides", "Moreover, the deadline is very tight."],
          ["Causa", "because, since, as, due to + sustantivo, owing to", "The flight was cancelled due to the storm."],
          ["Consecuencia", "therefore, consequently, as a result, so", "Sales fell; therefore, we changed strategy."],
          ["Propósito", "in order to, so as to, so that", "I called in order to confirm the details."],
          ["Ejemplo", "for instance, such as, namely", "Soft skills, such as teamwork, matter."],
        ] },
        { k: "warn", es: "DESPITE / IN SPITE OF + sustantivo o -ing («despite the rain», «despite being tired»). ALTHOUGH + sujeto + verbo («although it was raining»). Confundirlos es el error B2 más común.", en: "despite + noun/-ing; although + clause." },
        { k: "tip", es: "Para escribir un email o un texto de examen: un conector de contraste + uno de consecuencia por párrafo ya eleva el nivel percibido de tu inglés.", en: "One contrast and one result linker per paragraph." },
      ],
    },
  ],

  22: [
    {
      id: "m22l1", title: "Tercer condicional, WISH y arrepentimientos", titleEn: "Third conditional and wish", ipa: "/θɜːd kənˈdɪʃənəl/",
      blocks: [
        { k: "rule", es: "Tercer condicional: If + had + participio, would have + participio. Habla del pasado que NO pasó (arrepentimiento o hipótesis imposible).", en: "If + had + participle, would have + participle." },
        { k: "ex", items: [
          { en: "If I had studied more, I would have passed the exam.", ipa: "/ɪf aɪ həd ˈstʌdid mɔː aɪ wəd həv pɑːst ði ɪɡˈzæm/", es: "Si hubiera estudiado más, habría aprobado el examen." },
          { en: "I wish I had applied for that job.", ipa: "/aɪ wɪʃ aɪ həd əˈplaɪd fə ðæt dʒɒb/", es: "Ojalá me hubiera postulado a ese trabajo." },
          { en: "I wish I had more free time.", ipa: "/aɪ wɪʃ aɪ hæd mɔː friː taɪm/", es: "Ojalá tuviera más tiempo libre." },
          { en: "I should have called you earlier.", ipa: "/aɪ ʃəd həv kɔːld juː ˈɜːliə/", es: "Debería haberte llamado antes." },
        ] },
        { k: "table", title: "WISH", head: ["Forma", "Se refiere a", "Ejemplo"], rows: [
          ["wish + pasado simple", "presente imposible", "I wish I spoke Japanese."],
          ["wish + had + participio", "pasado, arrepentimiento", "I wish I hadn't said that."],
          ["wish + would", "queja sobre algo molesto de otro", "I wish you would listen to me."],
        ] },
        { k: "tip", es: "Condicionales mixtos: «If I had studied medicine (pasado), I would be a doctor now (presente).» Aparecen en el examen B2 y suenan muy avanzados.", en: "Mixed conditionals combine past cause and present result." },
      ],
    },
    {
      id: "m22l2", title: "Phrasal verbs imprescindibles", titleEn: "Essential phrasal verbs", ipa: "/ˈfreɪzəl vɜːbz/",
      blocks: [
        { k: "p", es: "Un phrasal verb es verbo + partícula, y el significado casi nunca es la suma de las partes. Son lo que más separa el inglés de manual del inglés real.", en: "Verb + particle with a new meaning." },
        { k: "table", head: ["Phrasal verb", "Fonética", "Significado", "Ejemplo"], rows: [
          ["look for", "/lʊk fɔː/", "buscar", "I'm looking for a new job."],
          ["look after", "/lʊk ˈɑːftə/", "cuidar", "She looks after her parents."],
          ["look forward to", "/lʊk ˈfɔːwəd tuː/", "esperar con ganas", "I look forward to hearing from you."],
          ["find out", "/faɪnd aʊt/", "averiguar", "I need to find out the price."],
          ["carry out", "/ˈkæri aʊt/", "llevar a cabo", "We carried out a survey."],
          ["deal with", "/diːl wɪð/", "lidiar con", "I deal with difficult clients."],
          ["set up", "/set ʌp/", "montar, establecer", "They set up a new company."],
          ["turn down", "/tɜːn daʊn/", "rechazar / bajar volumen", "He turned down the offer."],
          ["put off", "/pʊt ɒf/", "posponer", "We put off the meeting."],
          ["give up", "/ɡɪv ʌp/", "rendirse, dejar", "Don't give up."],
          ["get on with", "/ɡet ɒn wɪð/", "llevarse bien con", "I get on well with my colleagues."],
          ["come up with", "/kʌm ʌp wɪð/", "ocurrírsele", "She came up with a great idea."],
          ["run out of", "/rʌn aʊt əv/", "quedarse sin", "We ran out of time."],
          ["take on", "/teɪk ɒn/", "asumir (trabajo, gente)", "The company took on ten people."],
          ["point out", "/pɔɪnt aʊt/", "señalar", "He pointed out a mistake."],
        ] },
        { k: "tip", es: "Con pronombre, los separables van en el medio: «turn it down» (bien), «turn down it» (mal).", en: "Separable phrasal verbs: pronoun goes in the middle." },
      ],
    },
    {
      id: "m22l3", title: "Inglés profesional: emails y entrevista B2", titleEn: "Professional English", ipa: "/prəˈfeʃənəl ˈɪŋɡlɪʃ/",
      blocks: [
        { k: "table", title: "Email formal", head: ["Parte", "Fórmula"], rows: [
          ["Saludo", "Dear Mr Smith, / Dear Sir or Madam, / Hi Anna, (informal)"],
          ["Motivo", "I am writing to enquire about... / with regard to..."],
          ["Pedido", "I would be grateful if you could... / Could you please..."],
          ["Adjuntos", "Please find attached my CV."],
          ["Cierre", "I look forward to hearing from you."],
          ["Firma", "Kind regards, / Best regards, (Yours sincerely si sabés el nombre; Yours faithfully si no)"],
        ] },
        { k: "ex", title: "Entrevista: respuestas modelo", items: [
          { en: "Tell me about yourself. — I'm a systems technician with five years of experience in support.", ipa: "/tel miː əˈbaʊt jɔːˈself/", es: "Hábleme de usted. — Soy técnico de sistemas con cinco años de experiencia en soporte." },
          { en: "Why do you want to work here? — I admire how your company handles innovation.", ipa: "/waɪ duː juː wɒnt tə wɜːk hɪə/", es: "¿Por qué querés trabajar acá? — Admiro cómo su empresa maneja la innovación." },
          { en: "Where do you see yourself in five years? — Leading a small technical team.", ipa: "/weə duː juː siː jɔːˈself ɪn faɪv jɪəz/", es: "¿Dónde te ves en cinco años? — Liderando un equipo técnico chico." },
          { en: "What are your salary expectations? — I'd expect a range between X and Y, depending on the responsibilities.", ipa: "/wɒt ə jɔː ˈsæləri ˌekspekˈteɪʃənz/", es: "¿Qué expectativa salarial tenés? — Esperaría un rango entre X e Y, según las responsabilidades." },
          { en: "Do you have any questions for us? — Yes, how do you measure success in this role?", ipa: "/duː juː hæv ˈeni ˈkwestʃənz fər ʌs/", es: "¿Tenés preguntas? — Sí, ¿cómo miden el éxito en este puesto?" },
        ] },
        { k: "tip", es: "Meta B2 alcanzada: podés sostener una entrevista completa, escribir emails formales y discutir opiniones con argumentos. A partir de acá, C1 y C2 son pulido y precisión.", en: "At B2 you can handle a full interview in English." },
      ],
    },
  ],
};
