import type { Lesson } from "../types";

export const A1: Record<number, Lesson[]> = {
  1: [
    {
      id: "m1l1", title: "Los pronombres y el verbo TO BE", titleEn: "Pronouns and the verb TO BE", ipa: "/ˈprəʊnaʊnz ənd ðə vɜːb tə biː/",
      blocks: [
        { k: "p", es: "En inglés, a diferencia del español, el sujeto NUNCA se puede omitir. En español decimos «soy médico»; en inglés hay que decir «I am a doctor». Si sacás el «I», la oración deja de existir.", en: "English always needs a subject pronoun. You cannot drop it." },
        { k: "table", title: "Pronombres personales / Subject pronouns", head: ["Inglés", "Fonética", "Español"], rows: [["I", "/aɪ/", "yo (SIEMPRE con mayúscula)"], ["you", "/juː/", "vos / usted / ustedes"], ["he", "/hiː/", "él"], ["she", "/ʃiː/", "ella"], ["it", "/ɪt/", "eso (cosas y animales)"], ["we", "/wiː/", "nosotros"], ["they", "/ðeɪ/", "ellos / ellas"]] },
        { k: "p", es: "El verbo TO BE es «ser» y «estar» a la vez. El inglés no distingue: «I am tired» puede ser «estoy cansado» y «I am Argentine» es «soy argentino». El contexto decide.", en: "TO BE means both 'ser' and 'estar'." },
        { k: "table", title: "Presente de TO BE", head: ["Afirmativo", "Contracción", "Negativo", "Pregunta"], rows: [["I am /aɪ æm/", "I'm /aɪm/", "I am not / I'm not", "Am I?"], ["You are /juː ɑː/", "You're /jɔː/", "You are not / aren't", "Are you?"], ["He is /hiː ɪz/", "He's /hiːz/", "He is not / isn't", "Is he?"], ["She is", "She's", "She isn't", "Is she?"], ["It is", "It's /ɪts/", "It isn't", "Is it?"], ["We are", "We're /wɪə/", "We aren't", "Are we?"], ["They are", "They're /ðeə/", "They aren't", "Are they?"]] },
        { k: "rule", es: "Para negar: se agrega NOT DESPUÉS del verbo be. Para preguntar: el verbo be pasa ADELANTE del sujeto.", en: "Negative: BE + not. Question: BE + subject?", ipa: "/biː plʌs nɒt/" },
        { k: "ex", title: "Ejemplos", items: [
          { en: "I am a student.", ipa: "/aɪ æm ə ˈstjuːdənt/", es: "Soy estudiante." },
          { en: "She is not at home.", ipa: "/ʃiː ɪz nɒt ət həʊm/", es: "Ella no está en casa." },
          { en: "Are you from Argentina?", ipa: "/ɑː juː frəm ˌɑːdʒənˈtiːnə/", es: "¿Sos de Argentina?" },
          { en: "It is cold today.", ipa: "/ɪt ɪz kəʊld təˈdeɪ/", es: "Hace frío hoy." },
        ] },
        { k: "warn", es: "Error clásico n.º 1: «I have 25 years». La edad va con TO BE → I AM 25 years old. Lo mismo con frío, calor, hambre, sed, miedo: I am cold / I am hungry.", en: "Age and sensations use BE, not HAVE." },
        { k: "warn", es: "Error n.º 2: «Is cold today». Falta el sujeto. En inglés siempre: IT is cold today.", en: "Never drop the subject: IT is cold." },
      ],
    },
    {
      id: "m1l2", title: "Presentarse: saludos, países y profesiones", titleEn: "Introducing yourself", ipa: "/ˌɪntrəˈdjuːsɪŋ jɔːˈself/",
      blocks: [
        { k: "p", es: "Con lo que ya sabés (TO BE + pronombres) ya podés presentarte por completo. Esta es la base de cualquier entrevista o conversación nueva.", en: "With BE you can already introduce yourself." },
        { k: "ex", title: "Fórmulas fijas / Set phrases", items: [
          { en: "Hello, my name is Nicolás.", ipa: "/həˈləʊ maɪ neɪm ɪz/", es: "Hola, me llamo Nicolás." },
          { en: "I am from Argentina.", ipa: "/aɪm frəm ˌɑːdʒənˈtiːnə/", es: "Soy de Argentina." },
          { en: "I am twenty-five years old.", ipa: "/aɪm ˈtwenti faɪv jɪəz əʊld/", es: "Tengo veinticinco años." },
          { en: "I am a software developer.", ipa: "/aɪm ə ˈsɒftweə dɪˈveləpə/", es: "Soy desarrollador de software." },
          { en: "Nice to meet you.", ipa: "/naɪs tə miːt juː/", es: "Encantado de conocerte." },
          { en: "How are you? — I'm fine, thanks.", ipa: "/haʊ ɑː juː aɪm faɪn θæŋks/", es: "¿Cómo estás? — Bien, gracias." },
        ] },
        { k: "rule", es: "Las profesiones en singular SIEMPRE llevan a/an: I am a teacher (no «I am teacher»).", en: "Jobs need a/an in the singular.", ipa: "/aɪ æm ə ˈtiːtʃə/" },
        { k: "table", title: "Países, nacionalidades e idiomas", head: ["Country", "Nationality", "Fonética"], rows: [["Argentina", "Argentinian", "/ˌɑːdʒənˈtɪniən/"], ["Spain", "Spanish", "/ˈspænɪʃ/"], ["England", "English", "/ˈɪŋɡlɪʃ/"], ["The United States", "American", "/əˈmerɪkən/"], ["Brazil", "Brazilian", "/brəˈzɪliən/"], ["Italy", "Italian", "/ɪˈtæliən/"], ["Germany", "German", "/ˈdʒɜːmən/"], ["France", "French", "/frentʃ/"]] },
        { k: "tip", es: "Los países, nacionalidades, idiomas, días y meses SIEMPRE van con mayúscula en inglés, aunque estén en medio de la oración.", en: "Countries, languages, days and months are always capitalised." },
      ],
    },
    {
      id: "m1l3", title: "Cómo leer la fonética", titleEn: "How to read phonetics", ipa: "/haʊ tə riːd fəˈnetɪks/",
      blocks: [
        { k: "p", es: "En inglés se escribe de una forma y se pronuncia de otra. Por eso en todo el curso vas a ver la fonética en itálica al lado de cada frase. No hace falta memorizar el alfabeto fonético entero: alcanza con reconocer estos sonidos que en español no existen.", en: "English spelling and pronunciation are different. Use the phonetics." },
        { k: "table", title: "Sonidos clave", head: ["Símbolo", "Suena como", "Ejemplo"], rows: [
          ["/ə/", "una 'e' muy floja, casi muda (schwa). Es el sonido MÁS común del inglés", "about /əˈbaʊt/"],
          ["/iː/", "i larga", "see /siː/"], ["/ɪ/", "i corta, entre i y e", "sit /sɪt/"],
          ["/æ/", "entre a y e, boca ancha", "cat /kæt/"], ["/ʌ/", "a corta y seca", "cup /kʌp/"],
          ["/θ/", "z española (lengua entre los dientes)", "think /θɪŋk/"], ["/ð/", "d suave vibrada", "the /ðə/"],
          ["/ʃ/", "sh, como pedir silencio", "she /ʃiː/"], ["/ʒ/", "ll rioplatense", "vision /ˈvɪʒən/"],
          ["/ŋ/", "n nasal de -ing", "working /ˈwɜːkɪŋ/"], ["/ɜː/", "e larga con la boca relajada", "work /wɜːk/"],
          ["ˈ", "la sílaba que sigue va acentuada", "hotel /həʊˈtel/"],
        ] },
        { k: "warn", es: "El español no tiene /ɪ/ ni /iː/ separados: por eso «ship» /ʃɪp/ y «sheep» /ʃiːp/ suenan iguales al principio. Practicá con el botón de audio de cada ejercicio: escuchá primero, repetí en voz alta, después escribí.", en: "Practise the difference between /ɪ/ and /iː/." },
        { k: "tip", es: "Regla de oro del curso: nunca leas una palabra nueva sin escucharla al menos una vez. Todos los ejercicios tienen audio.", en: "Never learn a new word without hearing it." },
      ],
    },
  ],

  2: [
    {
      id: "m2l1", title: "Artículos A / AN / THE y plurales", titleEn: "Articles and plurals", ipa: "/ˈɑːtɪkəlz ənd ˈplʊərəlz/",
      blocks: [
        { k: "p", es: "A/AN = «un/una» (algo indefinido, la primera vez que lo mencionás). THE = «el/la/los/las» (algo que ya se sabe cuál es).", en: "A/AN = one of many. THE = the specific one." },
        { k: "rule", es: "A antes de sonido consonante (a car), AN antes de sonido vocal (an apple). Lo que manda es el SONIDO, no la letra: an hour /ən ˈaʊə/ (la h no suena), a university /ə ˌjuːnɪˈvɜːsəti/ (suena 'yu').", en: "A before consonant sounds, AN before vowel sounds." },
        { k: "table", title: "Formación del plural", head: ["Regla", "Ejemplo", "Fonética"], rows: [
          ["+ s (general)", "book → books", "/bʊks/"],
          ["+ es tras s, x, z, ch, sh", "watch → watches", "/ˈwɒtʃɪz/"],
          ["consonante + y → ies", "city → cities", "/ˈsɪtiz/"],
          ["f/fe → ves", "knife → knives", "/naɪvz/"],
          ["Irregulares", "man → men, woman → women, child → children, foot → feet, tooth → teeth, person → people", "/men, ˈwɪmɪn, ˈtʃɪldrən, fiːt, tiːθ, ˈpiːpəl/"],
        ] },
        { k: "warn", es: "Cuando hablás en general, NO se usa THE: «I like dogs» (me gustan los perros), no «I like the dogs». THE solo si son unos perros concretos.", en: "No THE for general statements." },
        { k: "ex", items: [
          { en: "I have a dog. The dog is very big.", ipa: "/aɪ hæv ə dɒɡ ðə dɒɡ ɪz ˈveri bɪɡ/", es: "Tengo un perro. El perro es muy grande." },
          { en: "There are three children in the park.", ipa: "/ðeər ɑː θriː ˈtʃɪldrən ɪn ðə pɑːk/", es: "Hay tres chicos en el parque." },
        ] },
      ],
    },
    {
      id: "m2l2", title: "THERE IS / THERE ARE — «hay»", titleEn: "There is / There are", ipa: "/ðeər ɪz ðeər ɑː/",
      blocks: [
        { k: "p", es: "«Hay» se dice THERE IS (singular) o THERE ARE (plural). Nunca se traduce con HAVE: «Have a problem» está mal.", en: "'Hay' = there is / there are, never HAVE." },
        { k: "table", head: ["Forma", "Singular", "Plural"], rows: [
          ["Afirmativo", "There is a table. /ðeər ɪz/", "There are two tables. /ðeər ɑː/"],
          ["Negativo", "There is not (isn't) a table.", "There are not (aren't) any tables."],
          ["Pregunta", "Is there a table?", "Are there any tables?"],
          ["Respuesta corta", "Yes, there is. / No, there isn't.", "Yes, there are. / No, there aren't."],
        ] },
        { k: "rule", es: "Con incontables (water, milk, money, bread) siempre THERE IS: There is milk in the fridge.", en: "Uncountable nouns take THERE IS." },
        { k: "ex", items: [
          { en: "There is a supermarket near my house.", ipa: "/ðeər ɪz ə ˈsuːpəmɑːkɪt nɪə maɪ haʊs/", es: "Hay un supermercado cerca de mi casa." },
          { en: "Are there any restaurants in this street?", ipa: "/ɑː ðeər ˈeni ˈrestrɒnts ɪn ðɪs striːt/", es: "¿Hay restaurantes en esta calle?" },
        ] },
        { k: "tip", es: "En preguntas y negaciones con plural se usa ANY: Are there ANY chairs? / There aren't ANY chairs.", en: "Use ANY in questions and negatives." },
      ],
    },
    {
      id: "m2l3", title: "This / That / These / Those y los números", titleEn: "Demonstratives and numbers", ipa: "/dɪˈmɒnstrətɪvz ənd ˈnʌmbəz/",
      blocks: [
        { k: "table", head: ["Inglés", "Fonética", "Uso"], rows: [
          ["this", "/ðɪs/", "este/esta — cerca, singular"], ["that", "/ðæt/", "ese/aquel — lejos, singular"],
          ["these", "/ðiːz/", "estos/estas — cerca, plural"], ["those", "/ðəʊz/", "esos/aquellos — lejos, plural"],
        ] },
        { k: "ex", items: [
          { en: "This is my phone and that is your phone.", ipa: "/ðɪs ɪz maɪ fəʊn ənd ðæt ɪz jɔː fəʊn/", es: "Este es mi teléfono y ese es el tuyo." },
          { en: "These shoes are new.", ipa: "/ðiːz ʃuːz ə njuː/", es: "Estos zapatos son nuevos." },
        ] },
        { k: "table", title: "Números / Numbers", head: ["0-10", "11-20", "Decenas"], rows: [
          ["zero /ˈzɪərəʊ/, one /wʌn/, two /tuː/, three /θriː/, four /fɔː/, five /faɪv/", "eleven /ɪˈlevən/, twelve /twelv/, thirteen /ˌθɜːˈtiːn/", "twenty /ˈtwenti/, thirty /ˈθɜːti/"],
          ["six /sɪks/, seven /ˈsevən/, eight /eɪt/, nine /naɪn/, ten /ten/", "fourteen, fifteen /ˌfɪfˈtiːn/, sixteen, seventeen, eighteen, nineteen, twenty", "forty /ˈfɔːti/, fifty, sixty, seventy, eighty, ninety, one hundred /ˈhʌndrəd/"],
        ] },
        { k: "warn", es: "Cuidado con thirteen /ˌθɜːˈtiːn/ (13) vs thirty /ˈθɜːti/ (30): la diferencia está en el acento y en la -n final. Muy importante para precios, horarios y números de teléfono.", en: "13 vs 30: watch the stress and the final -n." },
      ],
    },
  ],

  3: [
    {
      id: "m3l1", title: "Presente simple: afirmativo", titleEn: "Present simple: affirmative", ipa: "/ˈprezənt ˈsɪmpəl/",
      blocks: [
        { k: "p", es: "El presente simple se usa para rutinas, hábitos, horarios y verdades generales. Es el tiempo más usado del idioma. En español: «trabajo / trabajás / trabaja».", en: "Present simple = routines, habits, general truths." },
        { k: "rule", es: "El verbo NO cambia... excepto con he / she / it, que agregan -S. Esa -s es el error más frecuente de todos los hispanohablantes.", en: "Add -S only with he/she/it." },
        { k: "table", head: ["Sujeto", "Verbo", "Ejemplo"], rows: [
          ["I / you / we / they", "forma base", "I work in an office. /aɪ wɜːk/"],
          ["he / she / it", "+ s", "He works in an office. /hiː wɜːks/"],
        ] },
        { k: "table", title: "Cómo se agrega la -s", head: ["Regla", "Ejemplo", "Fonética"], rows: [
          ["general: + s", "work → works", "/wɜːks/"],
          ["s, x, z, ch, sh, o: + es", "watch → watches, go → goes, do → does", "/ˈwɒtʃɪz, ɡəʊz, dʌz/"],
          ["consonante + y → ies", "study → studies, fly → flies", "/ˈstʌdiz, flaɪz/"],
          ["have → has (irregular)", "She has a car.", "/ʃiː hæz/"],
        ] },
        { k: "ex", items: [
          { en: "My sister studies medicine.", ipa: "/maɪ ˈsɪstə ˈstʌdiz ˈmedsən/", es: "Mi hermana estudia medicina." },
          { en: "The shop opens at nine.", ipa: "/ðə ʃɒp ˈəʊpənz ət naɪn/", es: "La tienda abre a las nueve." },
        ] },
      ],
    },
    {
      id: "m3l2", title: "Presente simple: negativo y preguntas (DO / DOES)", titleEn: "Negatives and questions", ipa: "/ˈneɡətɪvz ənd ˈkwestʃənz/",
      blocks: [
        { k: "p", es: "Para negar y preguntar en presente simple hace falta un auxiliar: DO (I, you, we, they) o DOES (he, she, it). El auxiliar no significa nada por sí solo: es solo una herramienta gramatical.", en: "Use the auxiliary DO/DOES." },
        { k: "table", head: ["Tipo", "Estructura", "Ejemplo"], rows: [
          ["Negativo", "sujeto + do/does + not + verbo BASE", "I don't work on Sundays. /aɪ dəʊnt wɜːk/"],
          ["Negativo 3ª", "does not (doesn't) + BASE", "She doesn't work here. /ʃiː ˈdʌzənt wɜːk/"],
          ["Pregunta", "Do/Does + sujeto + verbo BASE?", "Do you speak English? /duː juː spiːk/"],
          ["Pregunta 3ª", "Does + sujeto + BASE?", "Does he live here? /dʌz hiː lɪv/"],
          ["Respuesta corta", "Yes, I do. / No, he doesn't.", "/jes aɪ duː · nəʊ hiː ˈdʌzənt/"],
        ] },
        { k: "warn", es: "REGLA DE ORO: la -s aparece UNA sola vez. Si está en DOES, el verbo va sin -s. «Does he works?» (mal) → «Does he work?» (bien). Lo mismo: «He doesn't works» (mal) → «He doesn't work» (bien).", en: "The -s is either on DOES or on the verb, never on both." },
        { k: "table", title: "Palabras interrogativas / Question words", head: ["Palabra", "Fonética", "Significado"], rows: [
          ["What", "/wɒt/", "qué"], ["Where", "/weə/", "dónde"], ["When", "/wen/", "cuándo"],
          ["Who", "/huː/", "quién"], ["Why", "/waɪ/", "por qué"], ["How", "/haʊ/", "cómo"],
          ["How much", "/haʊ mʌtʃ/", "cuánto (incontable)"], ["How many", "/haʊ ˈmeni/", "cuántos (contable)"],
          ["How often", "/haʊ ˈɒfən/", "con qué frecuencia"],
        ] },
        { k: "ex", items: [
          { en: "Where do you work?", ipa: "/weə duː juː wɜːk/", es: "¿Dónde trabajás?" },
          { en: "Why does she study at night?", ipa: "/waɪ dʌz ʃiː ˈstʌdi ət naɪt/", es: "¿Por qué estudia de noche?" },
        ] },
      ],
    },
    {
      id: "m3l3", title: "Adverbios de frecuencia y rutina diaria", titleEn: "Frequency adverbs and daily routine", ipa: "/ˈfriːkwənsi ˈædvɜːbz/",
      blocks: [
        { k: "table", head: ["Adverbio", "Fonética", "%"], rows: [
          ["always", "/ˈɔːlweɪz/", "100% siempre"], ["usually", "/ˈjuːʒuəli/", "90% normalmente"],
          ["often", "/ˈɒfən/", "70% a menudo"], ["sometimes", "/ˈsʌmtaɪmz/", "50% a veces"],
          ["hardly ever", "/ˈhɑːdli ˈevə/", "10% casi nunca"], ["never", "/ˈnevə/", "0% nunca"],
        ] },
        { k: "rule", es: "Posición: ANTES del verbo principal, pero DESPUÉS del verbo be. I always work / I am always late.", en: "Before the main verb, after BE." },
        { k: "ex", title: "Rutina / Daily routine", items: [
          { en: "I wake up at seven and have a shower.", ipa: "/aɪ weɪk ʌp ət ˈsevən ənd hæv ə ˈʃaʊə/", es: "Me despierto a las siete y me ducho." },
          { en: "I usually have breakfast at home.", ipa: "/aɪ ˈjuːʒuəli hæv ˈbrekfəst ət həʊm/", es: "Normalmente desayuno en casa." },
          { en: "She never goes to bed before midnight.", ipa: "/ʃiː ˈnevə ɡəʊz tə bed bɪˈfɔː ˈmɪdnaɪt/", es: "Ella nunca se acuesta antes de medianoche." },
          { en: "How often do you go to the gym?", ipa: "/haʊ ˈɒfən duː juː ɡəʊ tə ðə dʒɪm/", es: "¿Cada cuánto vas al gimnasio?" },
        ] },
        { k: "warn", es: "NEVER ya es negativo: no se dice «I don't never go». Se dice «I never go».", en: "NEVER is already negative: no double negative." },
      ],
    },
  ],

  4: [
    {
      id: "m4l1", title: "HAVE / HAVE GOT y la familia", titleEn: "Have got and family", ipa: "/hæv ɡɒt ənd ˈfæməli/",
      blocks: [
        { k: "p", es: "Para posesión hay dos formas equivalentes: HAVE (más internacional, se usa con do/does) y HAVE GOT (más británico, se usa como auxiliar).", en: "HAVE and HAVE GOT both express possession." },
        { k: "table", head: ["", "HAVE", "HAVE GOT"], rows: [
          ["Afirmativo", "I have a car.", "I have got (I've got) a car."],
          ["3ª persona", "She has a car.", "She has got (she's got) a car."],
          ["Negativo", "I don't have a car.", "I haven't got a car."],
          ["Pregunta", "Do you have a car?", "Have you got a car?"],
        ] },
        { k: "table", title: "La familia / Family", head: ["Inglés", "Fonética", "Español"], rows: [
          ["mother / mum", "/ˈmʌðə/", "madre / mamá"], ["father / dad", "/ˈfɑːðə/", "padre / papá"],
          ["brother", "/ˈbrʌðə/", "hermano"], ["sister", "/ˈsɪstə/", "hermana"],
          ["son", "/sʌn/", "hijo"], ["daughter", "/ˈdɔːtə/", "hija"],
          ["wife / husband", "/waɪf, ˈhʌzbənd/", "esposa / esposo"], ["grandparents", "/ˈɡrænpeərənts/", "abuelos"],
          ["uncle / aunt", "/ˈʌŋkəl, ɑːnt/", "tío / tía"], ["cousin", "/ˈkʌzən/", "primo/a"],
        ] },
      ],
    },
    {
      id: "m4l2", title: "Posesivos y el genitivo 's", titleEn: "Possessives and the Saxon genitive", ipa: "/pəˈzesɪvz/",
      blocks: [
        { k: "table", head: ["Pronombre", "Adjetivo posesivo", "Pronombre posesivo"], rows: [
          ["I", "my /maɪ/ (mi)", "mine /maɪn/ (el mío)"], ["you", "your /jɔː/", "yours /jɔːz/"],
          ["he", "his /hɪz/", "his"], ["she", "her /hɜː/", "hers /hɜːz/"],
          ["it", "its /ɪts/", "—"], ["we", "our /ˈaʊə/", "ours /ˈaʊəz/"], ["they", "their /ðeə/", "theirs /ðeəz/"],
        ] },
        { k: "rule", es: "Con personas se usa 's, no «of»: «el auto de mi padre» = my father's car, NO «the car of my father».", en: "Use 's with people, not 'of'." },
        { k: "table", title: "Genitivo", head: ["Caso", "Forma", "Ejemplo"], rows: [
          ["Singular", "+ 's", "Ana's book /ˈɑːnəz bʊk/"],
          ["Plural terminado en s", "+ '", "my parents' house /ˈpeərənts haʊs/"],
          ["Plural irregular", "+ 's", "the children's room"],
        ] },
        { k: "warn", es: "ITS (sin apóstrofo) = su (de eso). IT'S (con apóstrofo) = it is. Es el error de escritura más común incluso entre nativos.", en: "ITS = possessive, IT'S = it is." },
      ],
    },
    {
      id: "m4l3", title: "La hora, los días y las fechas", titleEn: "Telling the time and dates", ipa: "/ˈtelɪŋ ðə taɪm/",
      blocks: [
        { k: "table", title: "La hora", head: ["Reloj", "Forma habitual", "Fonética"], rows: [
          ["3:00", "It's three o'clock.", "/ɪts θriː əˈklɒk/"],
          ["3:15", "It's quarter past three.", "/ˈkwɔːtə pɑːst θriː/"],
          ["3:30", "It's half past three.", "/hɑːf pɑːst θriː/"],
          ["3:45", "It's quarter to four.", "/ˈkwɔːtə tə fɔː/"],
          ["3:20", "It's twenty past three.", "/ˈtwenti pɑːst θriː/"],
          ["3:50", "It's ten to four.", "/ten tə fɔː/"],
        ] },
        { k: "rule", es: "PAST = pasadas (hasta y media). TO = para (de y media en adelante, mirando la hora siguiente).", en: "PAST up to :30, TO after :30." },
        { k: "table", title: "Preposiciones de tiempo", head: ["Prep.", "Se usa con", "Ejemplo"], rows: [
          ["at", "horas, night", "at 7 o'clock, at night"],
          ["on", "días y fechas", "on Monday, on 5 May"],
          ["in", "meses, años, estaciones, partes del día", "in July, in 2025, in the morning"],
        ] },
        { k: "ex", items: [
          { en: "The meeting is on Monday at half past nine.", ipa: "/ðə ˈmiːtɪŋ ɪz ɒn ˈmʌndeɪ ət hɑːf pɑːst naɪn/", es: "La reunión es el lunes a las nueve y media." },
          { en: "I was born in March.", ipa: "/aɪ wəz bɔːn ɪn mɑːtʃ/", es: "Nací en marzo." },
        ] },
      ],
    },
  ],

  5: [
    {
      id: "m5l1", title: "Presente continuo: lo que pasa ahora", titleEn: "Present continuous", ipa: "/ˈprezənt kənˈtɪnjuəs/",
      blocks: [
        { k: "p", es: "El presente continuo describe algo que está pasando en este momento o en un período actual. En español: «estoy trabajando».", en: "Something happening now or around now." },
        { k: "rule", es: "Estructura: sujeto + am/is/are + verbo-ING. Las DOS partes son obligatorias.", en: "BE + verb-ING. Both parts are compulsory.", ipa: "/biː plʌs vɜːb ɪŋ/" },
        { k: "table", title: "Reglas del -ING", head: ["Regla", "Ejemplo"], rows: [
          ["general: + ing", "work → working /ˈwɜːkɪŋ/"],
          ["-e muda: se cae", "write → writing /ˈraɪtɪŋ/"],
          ["1 vocal + 1 consonante final acentuada: se dobla", "run → running, sit → sitting, get → getting"],
          ["-ie → ying", "lie → lying"],
        ] },
        { k: "ex", items: [
          { en: "I am writing an email right now.", ipa: "/aɪm ˈraɪtɪŋ ən ˈiːmeɪl raɪt naʊ/", es: "Estoy escribiendo un correo ahora mismo." },
          { en: "They aren't listening to me.", ipa: "/ðeɪ ɑːnt ˈlɪsənɪŋ tə miː/", es: "No me están escuchando." },
          { en: "What are you doing?", ipa: "/wɒt ə juː ˈduːɪŋ/", es: "¿Qué estás haciendo?" },
        ] },
      ],
    },
    {
      id: "m5l2", title: "Presente simple vs presente continuo", titleEn: "Simple vs continuous", ipa: "/ˈsɪmpəl ˈvɜːsəs kənˈtɪnjuəs/",
      blocks: [
        { k: "table", head: ["Presente simple", "Presente continuo"], rows: [
          ["Rutina, siempre: I work in a bank.", "Ahora, temporal: I am working from home this week."],
          ["Verdades generales: Water boils at 100°.", "Cambios: The weather is getting worse."],
          ["Marcadores: always, every day, usually, on Mondays", "Marcadores: now, right now, at the moment, today, this week"],
        ] },
        { k: "warn", es: "Verbos de ESTADO no van en continuo: know, like, love, hate, want, need, understand, believe, prefer, remember, seem, belong. Se dice «I know», nunca «I am knowing».", en: "State verbs are not used in the continuous form." },
        { k: "ex", items: [
          { en: "She usually takes the bus, but today she is driving.", ipa: "/ʃiː ˈjuːʒuəli teɪks ðə bʌs bət təˈdeɪ ʃiːz ˈdraɪvɪŋ/", es: "Normalmente toma el colectivo, pero hoy está manejando." },
          { en: "I want a coffee.", ipa: "/aɪ wɒnt ə ˈkɒfi/", es: "Quiero un café. (want = estado, nunca 'wanting')" },
        ] },
      ],
    },
    {
      id: "m5l3", title: "Ropa, clima y describir lo que ves", titleEn: "Clothes, weather and describing", ipa: "/kləʊðz ˈweðər ənd dɪˈskraɪbɪŋ/",
      blocks: [
        { k: "table", title: "El clima / The weather", head: ["Inglés", "Fonética", "Español"], rows: [
          ["It's sunny.", "/ɪts ˈsʌni/", "Está soleado."], ["It's raining.", "/ɪts ˈreɪnɪŋ/", "Está lloviendo."],
          ["It's cloudy.", "/ɪts ˈklaʊdi/", "Está nublado."], ["It's windy.", "/ɪts ˈwɪndi/", "Hay viento."],
          ["It's snowing.", "/ɪts ˈsnəʊɪŋ/", "Está nevando."], ["It's hot / cold.", "/hɒt, kəʊld/", "Hace calor / frío."],
        ] },
        { k: "rule", es: "Para describir una imagen usá: There is / There are + presente continuo. «There is a man. He is running in the park.»", en: "Describe pictures with THERE IS + present continuous." },
        { k: "ex", title: "Describir una foto", items: [
          { en: "In this picture there are two people.", ipa: "/ɪn ðɪs ˈpɪktʃə ðeər ɑː tuː ˈpiːpəl/", es: "En esta foto hay dos personas." },
          { en: "The woman is wearing a red jacket.", ipa: "/ðə ˈwʊmən ɪz ˈweərɪŋ ə red ˈdʒækɪt/", es: "La mujer lleva puesta una campera roja." },
          { en: "It looks like a cold day.", ipa: "/ɪt lʊks laɪk ə kəʊld deɪ/", es: "Parece un día frío." },
        ] },
        { k: "tip", es: "En el examen B2 te pueden pedir describir una imagen durante un minuto. Practicá desde ahora: objeto + color + qué está pasando + para qué sirve.", en: "Practise describing pictures out loud." },
      ],
    },
  ],

  6: [
    {
      id: "m6l1", title: "Preposiciones de lugar", titleEn: "Prepositions of place", ipa: "/ˌprepəˈzɪʃənz əv pleɪs/",
      blocks: [
        { k: "table", head: ["Inglés", "Fonética", "Español"], rows: [
          ["in", "/ɪn/", "dentro de / en (ciudades, países)"], ["on", "/ɒn/", "sobre una superficie"],
          ["at", "/ət/", "en un punto (at home, at work, at the bus stop)"],
          ["under", "/ˈʌndə/", "debajo de"], ["next to", "/nekst tuː/", "al lado de"],
          ["between", "/bɪˈtwiːn/", "entre dos"], ["behind", "/bɪˈhaɪnd/", "detrás de"],
          ["in front of", "/ɪn frʌnt əv/", "delante de"], ["opposite", "/ˈɒpəzɪt/", "enfrente de"],
          ["near", "/nɪə/", "cerca de"], ["above / below", "/əˈbʌv, bɪˈləʊ/", "encima / debajo (sin tocar)"],
        ] },
        { k: "ex", items: [
          { en: "The keys are on the table, next to the lamp.", ipa: "/ðə kiːz ər ɒn ðə ˈteɪbəl nekst tə ðə læmp/", es: "Las llaves están sobre la mesa, al lado de la lámpara." },
          { en: "The bank is between the pharmacy and the park.", ipa: "/ðə bæŋk ɪz bɪˈtwiːn ðə ˈfɑːməsi ənd ðə pɑːk/", es: "El banco está entre la farmacia y el parque." },
        ] },
        { k: "warn", es: "in the car / on the bus. Con transporte público se usa ON (on the bus, on the train, on the plane) pero IN con auto y taxi.", en: "ON public transport, IN a car." },
      ],
    },
    {
      id: "m6l2", title: "Pedir y dar direcciones", titleEn: "Asking for directions", ipa: "/ˈɑːskɪŋ fə dɪˈrekʃənz/",
      blocks: [
        { k: "ex", title: "Frases clave", items: [
          { en: "Excuse me, how do I get to the station?", ipa: "/ɪkˈskjuːz miː haʊ duː aɪ ɡet tə ðə ˈsteɪʃən/", es: "Disculpe, ¿cómo llego a la estación?" },
          { en: "Is there a chemist near here?", ipa: "/ɪz ðeər ə ˈkemɪst nɪə hɪə/", es: "¿Hay una farmacia cerca?" },
          { en: "Go straight on and turn left at the traffic lights.", ipa: "/ɡəʊ streɪt ɒn ənd tɜːn left ət ðə ˈtræfɪk laɪts/", es: "Seguí derecho y doblá a la izquierda en el semáforo." },
          { en: "Take the second street on the right.", ipa: "/teɪk ðə ˈsekənd striːt ɒn ðə raɪt/", es: "Tomá la segunda calle a la derecha." },
          { en: "It's about five minutes on foot.", ipa: "/ɪts əˈbaʊt faɪv ˈmɪnɪts ɒn fʊt/", es: "Son unos cinco minutos a pie." },
          { en: "Sorry, I'm not from here.", ipa: "/ˈsɒri aɪm nɒt frəm hɪə/", es: "Perdón, no soy de acá." },
        ] },
        { k: "tip", es: "El imperativo en inglés es simplemente el verbo base: Go / Turn / Take / Don't worry. No hay conjugación.", en: "The imperative is just the base verb." },
      ],
    },
    {
      id: "m6l3", title: "Repaso A1: todo lo que ya podés hacer", titleEn: "A1 review", ipa: "/eɪ wʌn rɪˈvjuː/",
      blocks: [
        { k: "p", es: "Con los módulos 1 a 6 ya tenés el nivel A1 completo. Antes del examen, chequeá que podés hacer todo esto sin dudar.", en: "Check you can do all of this before the exam." },
        { k: "table", title: "Checklist A1", head: ["Puedo...", "Estructura"], rows: [
          ["Presentarme y dar mis datos", "I am / My name is / I'm from"],
          ["Describir personas y cosas", "be + adjetivo, this/that"],
          ["Decir qué hay en un lugar", "there is / there are"],
          ["Hablar de mi rutina", "presente simple + adverbios de frecuencia"],
          ["Negar y preguntar", "do / does / am / is / are"],
          ["Decir qué está pasando ahora", "am/is/are + -ing"],
          ["Decir la hora y las fechas", "at / on / in"],
          ["Ubicar objetos y pedir direcciones", "preposiciones de lugar + imperativo"],
        ] },
        { k: "warn", es: "Para pasar al módulo 7 necesitás 80% en el examen. Si no llegás, repetí la práctica: los ejercicios se regeneran distintos cada vez.", en: "You need 80% to unlock the next module." },
      ],
    },
  ],
};
