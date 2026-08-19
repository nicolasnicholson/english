import type { Lesson } from "../types";

export const A2: Record<number, Lesson[]> = {
  7: [
    {
      id: "m7l1", title: "Pasado del verbo TO BE: WAS / WERE", titleEn: "Past of TO BE", ipa: "/pɑːst əv tə biː/",
      blocks: [
        { k: "p", es: "El pasado de be tiene solo dos formas: WAS y WERE. Sirve para «era, estaba, fue, estuvo».", en: "The past of BE has only two forms." },
        { k: "table", head: ["Sujeto", "Forma", "Negativo", "Pregunta"], rows: [
          ["I / he / she / it", "was /wəz/", "wasn't /ˈwɒzənt/", "Was I...?"],
          ["you / we / they", "were /wɜː/", "weren't /wɜːnt/", "Were you...?"],
        ] },
        { k: "ex", items: [
          { en: "I was at home yesterday.", ipa: "/aɪ wəz ət həʊm ˈjestədeɪ/", es: "Ayer estuve en casa." },
          { en: "They weren't at the meeting.", ipa: "/ðeɪ wɜːnt ət ðə ˈmiːtɪŋ/", es: "No estuvieron en la reunión." },
          { en: "Where were you last night?", ipa: "/weə wɜː juː lɑːst naɪt/", es: "¿Dónde estuviste anoche?" },
        ] },
        { k: "tip", es: "There was / There were = «había». There was a problem. There were many people.", en: "There was/were = 'había'." },
      ],
    },
    {
      id: "m7l2", title: "Pasado simple: verbos regulares", titleEn: "Past simple: regular verbs", ipa: "/pɑːst ˈsɪmpəl ˈreɡjulə vɜːbz/",
      blocks: [
        { k: "rule", es: "Verbos regulares: se agrega -ED y la forma es IGUAL para todas las personas. No hay -s ni cambios: I worked, he worked, they worked.", en: "Regular verbs: add -ED for every person." },
        { k: "table", title: "Ortografía del -ed", head: ["Regla", "Ejemplo"], rows: [
          ["general: + ed", "work → worked /wɜːkt/"],
          ["termina en -e: + d", "live → lived /lɪvd/"],
          ["consonante + y → ied", "study → studied /ˈstʌdid/"],
          ["1 vocal + 1 consonante acentuada: se dobla", "stop → stopped, plan → planned"],
        ] },
        { k: "table", title: "Los 3 sonidos del -ed (clave para el listening)", head: ["Suena", "Cuándo", "Ejemplo"], rows: [
          ["/t/", "tras sonido sordo: p, k, f, s, sh, ch", "worked /wɜːkt/, watched /wɒtʃt/"],
          ["/d/", "tras sonido sonoro: b, g, v, l, n, r, vocales", "lived /lɪvd/, played /pleɪd/"],
          ["/ɪd/", "tras t o d", "wanted /ˈwɒntɪd/, needed /ˈniːdɪd/"],
        ] },
        { k: "warn", es: "Muy importante: -ed casi nunca suena «ed». Si pronunciás «work-ed» te van a entender igual, pero no vas a reconocerlo cuando lo escuches en un audio.", en: "-ed is rarely pronounced as a full syllable." },
      ],
    },
    {
      id: "m7l3", title: "Marcadores de tiempo pasado", titleEn: "Past time markers", ipa: "/pɑːst taɪm ˈmɑːkəz/",
      blocks: [
        { k: "table", head: ["Marcador", "Fonética", "Español"], rows: [
          ["yesterday", "/ˈjestədeɪ/", "ayer"], ["last night / week / year", "/lɑːst/", "anoche / la semana pasada / el año pasado"],
          ["two days ago", "/əˈɡəʊ/", "hace dos días"], ["in 2019", "/ɪn/", "en 2019"],
          ["when I was a child", "/wen aɪ wəz ə tʃaɪld/", "cuando era chico"], ["then", "/ðen/", "entonces"],
        ] },
        { k: "rule", es: "AGO va SIEMPRE después del período: «two hours ago», nunca «ago two hours». Y siempre con pasado simple, nunca con presente perfecto.", en: "AGO goes after the time period and needs the past simple." },
        { k: "ex", items: [
          { en: "I finished the report two hours ago.", ipa: "/aɪ ˈfɪnɪʃt ðə rɪˈpɔːt tuː ˈaʊəz əˈɡəʊ/", es: "Terminé el informe hace dos horas." },
          { en: "We moved to this city in 2020.", ipa: "/wiː muːvd tə ðɪs ˈsɪti ɪn ˈtwenti ˈtwenti/", es: "Nos mudamos a esta ciudad en 2020." },
        ] },
      ],
    },
  ],

  8: [
    {
      id: "m8l1", title: "Verbos irregulares en pasado", titleEn: "Irregular past verbs", ipa: "/ɪˈreɡjulə pɑːst vɜːbz/",
      blocks: [
        { k: "p", es: "Unos 100 verbos no siguen la regla del -ed. No hay atajo: hay que memorizarlos. La buena noticia es que los 30 más frecuentes cubren el 80% del uso real.", en: "About 100 verbs are irregular. Learn the most frequent ones first." },
        { k: "table", title: "Los imprescindibles", head: ["Base", "Pasado", "Participio", "Español"], rows: [
          ["be", "was / were", "been", "ser / estar"], ["have", "had", "had", "tener"],
          ["do", "did", "done", "hacer"], ["go", "went", "gone", "ir"],
          ["get", "got", "got", "conseguir"], ["make", "made", "made", "hacer/fabricar"],
          ["say", "said /sed/", "said", "decir"], ["see", "saw /sɔː/", "seen", "ver"],
          ["come", "came", "come", "venir"], ["take", "took", "taken", "tomar"],
          ["know", "knew /njuː/", "known", "saber"], ["give", "gave", "given", "dar"],
          ["find", "found", "found", "encontrar"], ["think", "thought /θɔːt/", "thought", "pensar"],
          ["tell", "told", "told", "contar"], ["become", "became", "become", "convertirse"],
          ["leave", "left", "left", "irse/dejar"], ["feel", "felt", "felt", "sentir"],
          ["put", "put", "put", "poner"], ["bring", "brought /brɔːt/", "brought", "traer"],
          ["begin", "began", "begun", "empezar"], ["buy", "bought /bɔːt/", "bought", "comprar"],
          ["write", "wrote", "written", "escribir"], ["read", "read /red/", "read /red/", "leer"],
          ["speak", "spoke", "spoken", "hablar"], ["eat", "ate", "eaten", "comer"],
          ["drink", "drank", "drunk", "beber"], ["run", "ran", "run", "correr"],
          ["pay", "paid", "paid", "pagar"], ["sleep", "slept", "slept", "dormir"],
        ] },
        { k: "tip", es: "Truco: READ se escribe igual en presente y pasado, pero se pronuncia /riːd/ en presente y /red/ en pasado. Solo el contexto (o el audio) lo revela.", en: "READ: /riːd/ present, /red/ past." },
      ],
    },
    {
      id: "m8l2", title: "Pasado: negativo y preguntas con DID", titleEn: "Past negatives and questions", ipa: "/pɑːst ˈneɡətɪvz/",
      blocks: [
        { k: "rule", es: "En negativo y pregunta se usa DID (para TODAS las personas) y el verbo vuelve a su FORMA BASE. El pasado ya está marcado en did.", en: "DID + base form. Never two past marks." },
        { k: "table", head: ["Tipo", "Estructura", "Ejemplo"], rows: [
          ["Afirmativo", "sujeto + pasado", "She went to Paris."],
          ["Negativo", "sujeto + didn't + BASE", "She didn't go to Paris. /ˈdɪdənt ɡəʊ/"],
          ["Pregunta", "Did + sujeto + BASE?", "Did she go to Paris? /dɪd ʃiː ɡəʊ/"],
          ["Respuesta corta", "Yes, she did. / No, she didn't.", "/jes ʃiː dɪd/"],
        ] },
        { k: "warn", es: "«I didn't went» (mal) es el error más repetido. Correcto: «I didn't GO». Igual que con does: la marca aparece UNA sola vez.", en: "Never 'didn't went'. Use 'didn't go'." },
        { k: "ex", items: [
          { en: "Did you see the email I sent yesterday?", ipa: "/dɪd juː siː ði ˈiːmeɪl aɪ sent ˈjestədeɪ/", es: "¿Viste el mail que mandé ayer?" },
          { en: "He didn't tell me the truth.", ipa: "/hiː ˈdɪdənt tel miː ðə truːθ/", es: "No me dijo la verdad." },
        ] },
      ],
    },
  ],

  9: [
    {
      id: "m9l1", title: "Pasado continuo", titleEn: "Past continuous", ipa: "/pɑːst kənˈtɪnjuəs/",
      blocks: [
        { k: "rule", es: "Estructura: was / were + verbo-ING. Describe una acción EN PROGRESO en un momento del pasado.", en: "was/were + -ing: an action in progress in the past." },
        { k: "ex", items: [
          { en: "At eight o'clock I was having dinner.", ipa: "/ət eɪt əˈklɒk aɪ wəz ˈhævɪŋ ˈdɪnə/", es: "A las ocho estaba cenando." },
          { en: "They were working when the manager arrived.", ipa: "/ðeɪ wɜː ˈwɜːkɪŋ wen ðə ˈmænɪdʒər əˈraɪvd/", es: "Estaban trabajando cuando llegó el jefe." },
        ] },
      ],
    },
    {
      id: "m9l2", title: "Pasado simple vs pasado continuo: contar una historia", titleEn: "Telling a story", ipa: "/ˈtelɪŋ ə ˈstɔːri/",
      blocks: [
        { k: "p", es: "La combinación de los dos pasados es la base de cualquier narración. El continuo pone el «decorado» (la acción larga de fondo) y el simple mete la acción corta que interrumpe.", en: "Continuous = background, simple = interruption." },
        { k: "table", head: ["Uso", "Tiempo", "Ejemplo"], rows: [
          ["Acción larga de fondo", "pasado continuo", "I was cooking..."],
          ["Acción corta que interrumpe", "pasado simple", "...when the phone rang."],
          ["Dos acciones a la vez", "while + continuo + continuo", "While she was studying, he was watching TV."],
          ["Acciones en secuencia", "simple + simple", "I opened the door and saw the dog."],
        ] },
        { k: "ex", items: [
          { en: "While I was walking home, it started to rain.", ipa: "/waɪl aɪ wəz ˈwɔːkɪŋ həʊm ɪt ˈstɑːtɪd tə reɪn/", es: "Mientras caminaba a casa, empezó a llover." },
          { en: "What were you doing when I called you?", ipa: "/wɒt wɜː juː ˈduːɪŋ wen aɪ kɔːld juː/", es: "¿Qué estabas haciendo cuando te llamé?" },
        ] },
        { k: "tip", es: "Conectores para narrar: first /fɜːst/, then /ðen/, after that /ˈɑːftə ðæt/, suddenly /ˈsʌdənli/, finally /ˈfaɪnəli/, in the end /ɪn ði end/.", en: "Sequencing linkers for stories." },
      ],
    },
  ],

  10: [
    {
      id: "m10l1", title: "Futuro con WILL", titleEn: "Future with WILL", ipa: "/ˈfjuːtʃə wɪð wɪl/",
      blocks: [
        { k: "rule", es: "WILL + verbo BASE, igual para todas las personas. Nunca «will to» ni «wills».", en: "WILL + base form, never 'will to'." },
        { k: "table", head: ["Uso de WILL", "Ejemplo"], rows: [
          ["Decisión en el momento", "The phone is ringing — I'll answer it."],
          ["Predicción / opinión", "I think he will get the job."],
          ["Promesa u ofrecimiento", "I will help you with the report."],
          ["Hechos futuros seguros", "She will be 30 next month."],
        ] },
        { k: "ex", items: [
          { en: "I'll call you when I arrive.", ipa: "/aɪl kɔːl juː wen aɪ əˈraɪv/", es: "Te llamo cuando llegue." },
          { en: "They won't accept that price.", ipa: "/ðeɪ wəʊnt əkˈsept ðæt praɪs/", es: "No van a aceptar ese precio." },
        ] },
        { k: "warn", es: "Después de WHEN, IF, AS SOON AS, UNTIL, BEFORE, AFTER nunca va will: va PRESENTE. «When I arrive, I will call you.»", en: "No WILL after when/if: use the present." },
      ],
    },
    {
      id: "m10l2", title: "GOING TO y el presente continuo con valor de futuro", titleEn: "Going to and arrangements", ipa: "/ˈɡəʊɪŋ tuː/",
      blocks: [
        { k: "table", head: ["Forma", "Se usa para", "Ejemplo"], rows: [
          ["will", "decisiones del momento, predicciones sin pruebas", "I think it will rain."],
          ["be going to", "planes ya decididos + predicciones CON evidencia", "I'm going to look for a new job. / Look at those clouds — it's going to rain."],
          ["presente continuo", "citas y arreglos con fecha y hora", "I'm meeting the client at four."],
        ] },
        { k: "ex", items: [
          { en: "I am going to study English every day this year.", ipa: "/aɪm ˈɡəʊɪŋ tə ˈstʌdi ˈɪŋɡlɪʃ ˈevri deɪ ðɪs jɪə/", es: "Voy a estudiar inglés todos los días este año." },
          { en: "We are flying to Madrid on Friday.", ipa: "/wɪə ˈflaɪɪŋ tə məˈdrɪd ɒn ˈfraɪdeɪ/", es: "Volamos a Madrid el viernes." },
        ] },
        { k: "tip", es: "En una entrevista de trabajo, los planes profesionales van con GOING TO («I'm going to specialise in...»), no con will. Suena más concreto y decidido.", en: "Use GOING TO for career plans." },
      ],
    },
  ],

  11: [
    {
      id: "m11l1", title: "Contables e incontables + some / any", titleEn: "Countable and uncountable", ipa: "/ˈkaʊntəbəl ənd ʌnˈkaʊntəbəl/",
      blocks: [
        { k: "p", es: "Contables: se pueden contar (one apple, two apples). Incontables: no tienen plural ni llevan a/an (water, money, information, advice, bread, time, work, news).", en: "Uncountable nouns have no plural and no a/an." },
        { k: "table", head: ["", "Contable", "Incontable"], rows: [
          ["Afirmativo", "some apples", "some water"],
          ["Negativo / pregunta", "any apples", "any water"],
          ["Cantidad grande", "many apples / a lot of", "much water / a lot of"],
          ["Cantidad pequeña", "a few apples", "a little water"],
          ["¿Cuánto?", "How many apples?", "How much water?"],
        ] },
        { k: "warn", es: "Incontables trampa (en español son contables): information, advice, news, furniture, luggage, homework, money, bread. «An advice» (mal) → «a piece of advice» (bien).", en: "Watch out for these uncountable nouns." },
        { k: "ex", items: [
          { en: "How much does it cost?", ipa: "/haʊ mʌtʃ dʌz ɪt kɒst/", es: "¿Cuánto cuesta?" },
          { en: "There isn't any milk, but there are a few eggs.", ipa: "/ðeər ˈɪzənt ˈeni mɪlk bət ðeər ɑːr ə fjuː eɡz/", es: "No hay leche, pero hay algunos huevos." },
        ] },
      ],
    },
    {
      id: "m11l2", title: "En la tienda y en el restaurante", titleEn: "Shopping and eating out", ipa: "/ˈʃɒpɪŋ ənd ˈiːtɪŋ aʊt/",
      blocks: [
        { k: "ex", title: "Comprar / Shopping", items: [
          { en: "How much is this?", ipa: "/haʊ mʌtʃ ɪz ðɪs/", es: "¿Cuánto cuesta esto?" },
          { en: "Can I try it on?", ipa: "/kən aɪ traɪ ɪt ɒn/", es: "¿Me lo puedo probar?" },
          { en: "Do you have this in a larger size?", ipa: "/duː juː hæv ðɪs ɪn ə ˈlɑːdʒə saɪz/", es: "¿Lo tienen en un talle más grande?" },
          { en: "I'm just looking, thanks.", ipa: "/aɪm dʒʌst ˈlʊkɪŋ θæŋks/", es: "Solo estoy mirando, gracias." },
          { en: "Can I pay by card?", ipa: "/kən aɪ peɪ baɪ kɑːd/", es: "¿Puedo pagar con tarjeta?" },
        ] },
        { k: "ex", title: "Restaurante / Restaurant", items: [
          { en: "A table for two, please.", ipa: "/ə ˈteɪbəl fə tuː pliːz/", es: "Una mesa para dos, por favor." },
          { en: "I'd like the chicken, please.", ipa: "/aɪd laɪk ðə ˈtʃɪkɪn pliːz/", es: "Quisiera el pollo, por favor." },
          { en: "Could we have the bill, please?", ipa: "/kəd wiː hæv ðə bɪl pliːz/", es: "¿Nos trae la cuenta, por favor?" },
          { en: "Is service included?", ipa: "/ɪz ˈsɜːvɪs ɪnˈkluːdɪd/", es: "¿Está incluido el servicio?" },
        ] },
        { k: "tip", es: "«I want» suena brusco en inglés. Usá «I'd like» /aɪd laɪk/ (would like) o «Could I have...?». Es la diferencia entre sonar maleducado y sonar normal.", en: "Prefer I'd like to I want: it sounds polite." },
      ],
    },
  ],

  12: [
    {
      id: "m12l1", title: "Comparativos", titleEn: "Comparatives", ipa: "/kəmˈpærətɪvz/",
      blocks: [
        { k: "table", head: ["Tipo de adjetivo", "Comparativo", "Ejemplo"], rows: [
          ["1 sílaba", "+ er + than", "tall → taller than /ˈtɔːlə ðən/"],
          ["1 sílaba con 1 vocal + 1 consonante", "doble consonante + er", "big → bigger than"],
          ["2 sílabas terminado en -y", "y → ier", "happy → happier, easy → easier"],
          ["2 o más sílabas", "more + adj + than", "expensive → more expensive than"],
          ["Irregulares", "—", "good → better, bad → worse, far → further"],
        ] },
        { k: "rule", es: "Nunca se combinan: «more taller» (mal). O -er o more, jamás los dos.", en: "Never use MORE with an -er form." },
        { k: "table", title: "Otras comparaciones", head: ["Estructura", "Significado", "Ejemplo"], rows: [
          ["as + adj + as", "tan... como", "She is as tall as me."],
          ["not as + adj + as", "no tan... como", "This isn't as expensive as that."],
          ["less + adj + than", "menos... que", "It is less difficult than I thought."],
          ["the + comparativo, the + comparativo", "cuanto más..., más...", "The more you practise, the better you speak."],
        ] },
      ],
    },
    {
      id: "m12l2", title: "Superlativos y descripciones", titleEn: "Superlatives", ipa: "/suːˈpɜːlətɪvz/",
      blocks: [
        { k: "table", head: ["Adjetivo", "Superlativo", "Ejemplo"], rows: [
          ["corto", "the + est", "the tallest building /ðə ˈtɔːlɪst/"],
          ["largo", "the most + adj", "the most interesting film"],
          ["irregular", "—", "the best, the worst, the furthest"],
        ] },
        { k: "rule", es: "El superlativo SIEMPRE lleva THE. Y se usa IN con lugares: «the best restaurant IN the city» (no «of the city»).", en: "Superlatives take THE, and IN for places." },
        { k: "ex", items: [
          { en: "It's the cheapest option in the market.", ipa: "/ɪts ðə ˈtʃiːpɪst ˈɒpʃən ɪn ðə ˈmɑːkɪt/", es: "Es la opción más barata del mercado." },
          { en: "That was the worst day of my life.", ipa: "/ðæt wəz ðə wɜːst deɪ əv maɪ laɪf/", es: "Fue el peor día de mi vida." },
        ] },
        { k: "table", title: "Orden de los adjetivos (si hay varios)", head: ["Orden", "Ejemplo"], rows: [
          ["opinión → tamaño → edad → forma → color → origen → material → sustantivo", "a lovely small old round black Italian leather bag"],
        ] },
        { k: "warn", es: "En inglés el adjetivo va SIEMPRE antes del sustantivo y nunca lleva plural: «two red cars», no «two reds cars».", en: "Adjectives go before the noun and never take -s." },
      ],
    },
  ],
};
