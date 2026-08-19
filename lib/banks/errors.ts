// Errores típicos de hispanohablantes: oración mal escrita -> corregida.
// Se usan para los ejercicios de "corregí el error" y para los textos con errores.
export type ErrItem = { bad: string; good: string; ipa: string; why: string; whyEn: string; t: string[] };

export const ERRORS: ErrItem[] = [
  // --- verbo TO BE ---
  { bad: "I have 25 years old.", good: "I am 25 years old.", ipa: "/aɪ æm ˈtwenti faɪv jɪəz əʊld/", why: "La edad va con TO BE, no con HAVE. En inglés uno ES 25, no TIENE 25.", whyEn: "Age uses BE, not HAVE.", t: ["tobe", "a1"] },
  { bad: "I am agree with you.", good: "I agree with you.", ipa: "/aɪ əˈɡriː wɪð juː/", why: "AGREE ya es un verbo: no lleva am/is/are delante.", whyEn: "AGREE is a verb, so no BE before it.", t: ["tobe", "a2"] },
  { bad: "She have 30 years.", good: "She is 30 years old.", ipa: "/ʃiː ɪz ˈθɜːti jɪəz əʊld/", why: "Edad = BE + número + years old.", whyEn: "Age = BE + number + years old.", t: ["tobe", "a1"] },
  { bad: "He no is my friend.", good: "He is not my friend.", ipa: "/hiː ɪz nɒt maɪ frend/", why: "La negación va DESPUÉS del verbo be: is not / isn't.", whyEn: "Negation goes after BE.", t: ["tobe", "a1"] },
  { bad: "Is very cold today.", good: "It is very cold today.", ipa: "/ɪt ɪz ˈveri kəʊld təˈdeɪ/", why: "El inglés siempre necesita sujeto: IT.", whyEn: "English always needs a subject: IT.", t: ["tobe", "a1"] },
  { bad: "I am hungry? No, I am not.", good: "Are you hungry? No, I am not.", ipa: "/ɑː juː ˈhʌŋɡri/", why: "En la pregunta el verbo be va primero: Are you...?", whyEn: "In questions BE comes first.", t: ["tobe", "a1"] },
  { bad: "They is my brothers.", good: "They are my brothers.", ipa: "/ðeɪ ɑː maɪ ˈbrʌðəz/", why: "They lleva ARE, no IS.", whyEn: "THEY takes ARE.", t: ["tobe", "a1"] },
  { bad: "I have cold.", good: "I am cold.", ipa: "/aɪ æm kəʊld/", why: "Sensaciones (frío, calor, sed, hambre) van con BE.", whyEn: "Sensations use BE.", t: ["tobe", "a1"] },
  { bad: "I have hungry.", good: "I am hungry.", ipa: "/aɪ æm ˈhʌŋɡri/", why: "Tengo hambre = I AM hungry.", whyEn: "Use BE for hungry.", t: ["tobe", "a1"] },
  { bad: "You are teacher.", good: "You are a teacher.", ipa: "/juː ɑːr ə ˈtiːtʃə/", why: "Las profesiones en singular llevan A/AN.", whyEn: "Jobs in singular need A/AN.", t: ["articles", "a1"] },

  // --- artículos ---
  { bad: "I am a engineer.", good: "I am an engineer.", ipa: "/aɪ æm ən ˌendʒɪˈnɪə/", why: "AN antes de sonido vocálico (e-n-gineer).", whyEn: "AN before a vowel sound.", t: ["articles", "a1"] },
  { bad: "She is an teacher.", good: "She is a teacher.", ipa: "/ʃiː ɪz ə ˈtiːtʃə/", why: "A antes de sonido consonántico.", whyEn: "A before a consonant sound.", t: ["articles", "a1"] },
  { bad: "I like the dogs.", good: "I like dogs.", ipa: "/aɪ laɪk dɒɡz/", why: "Para hablar en general NO se usa THE.", whyEn: "No THE for things in general.", t: ["articles", "a2"] },
  { bad: "The life is hard.", good: "Life is hard.", ipa: "/laɪf ɪz hɑːd/", why: "Conceptos abstractos generales van sin THE.", whyEn: "Abstract general nouns take no THE.", t: ["articles", "a2"] },
  { bad: "I go to the work by bus.", good: "I go to work by bus.", ipa: "/aɪ ɡəʊ tə wɜːk baɪ bʌs/", why: "to work / to school / to bed van sin THE.", whyEn: "No THE with work, school, bed.", t: ["articles", "a2"] },
  { bad: "He plays the football.", good: "He plays football.", ipa: "/hiː pleɪz ˈfʊtbɔːl/", why: "Deportes sin THE (instrumentos SÍ llevan: play the guitar).", whyEn: "No THE with sports.", t: ["articles", "a2"] },
  { bad: "I have a homework.", good: "I have homework.", ipa: "/aɪ hæv ˈhəʊmwɜːk/", why: "Homework es incontable: no lleva A ni plural.", whyEn: "Homework is uncountable.", t: ["articles", "a2"] },
  { bad: "I need an advice.", good: "I need some advice.", ipa: "/aɪ niːd səm ədˈvaɪs/", why: "ADVICE es incontable: some advice / a piece of advice.", whyEn: "ADVICE is uncountable.", t: ["countable", "b1"] },
  { bad: "She gave me a good information.", good: "She gave me good information.", ipa: "/ʃiː ɡeɪv miː ɡʊd ˌɪnfəˈmeɪʃən/", why: "INFORMATION es incontable, nunca 'an information'.", whyEn: "INFORMATION is uncountable.", t: ["countable", "b1"] },

  // --- presente simple ---
  { bad: "He work in a bank.", good: "He works in a bank.", ipa: "/hiː wɜːks ɪn ə bæŋk/", why: "He/She/It agregan -S en presente simple.", whyEn: "Third person adds -S.", t: ["presentsimple", "a1"] },
  { bad: "She go to the gym every day.", good: "She goes to the gym every day.", ipa: "/ʃiː ɡəʊz tə ðə dʒɪm ˈevri deɪ/", why: "go -> goes en tercera persona.", whyEn: "go -> goes.", t: ["presentsimple", "a1"] },
  { bad: "My brother study English.", good: "My brother studies English.", ipa: "/maɪ ˈbrʌðə ˈstʌdiz ˈɪŋɡlɪʃ/", why: "Consonante + y -> -ies.", whyEn: "Consonant + y -> -ies.", t: ["presentsimple", "a1"] },
  { bad: "He doesn't works here.", good: "He doesn't work here.", ipa: "/hiː ˈdʌzənt wɜːk hɪə/", why: "Después de DOESN'T el verbo va en base, sin -s.", whyEn: "After DOESN'T use the base form.", t: ["presentsimple", "a1"] },
  { bad: "Do she like coffee?", good: "Does she like coffee?", ipa: "/dʌz ʃiː laɪk ˈkɒfi/", why: "He/She/It usan DOES en preguntas.", whyEn: "Third person uses DOES.", t: ["presentsimple", "a1"] },
  { bad: "Does he works on Mondays?", good: "Does he work on Mondays?", ipa: "/dʌz hiː wɜːk ɒn ˈmʌndeɪz/", why: "El -s ya está en DOES; el verbo va en base.", whyEn: "The -s is in DOES.", t: ["presentsimple", "a1"] },
  { bad: "I no like fish.", good: "I don't like fish.", ipa: "/aɪ dəʊnt laɪk fɪʃ/", why: "La negación en presente simple usa DON'T/DOESN'T.", whyEn: "Use DON'T/DOESN'T.", t: ["presentsimple", "a1"] },
  { bad: "What means this word?", good: "What does this word mean?", ipa: "/wɒt dʌz ðɪs wɜːd miːn/", why: "Las preguntas necesitan el auxiliar DO/DOES.", whyEn: "Questions need DO/DOES.", t: ["presentsimple", "a2"] },
  { bad: "Where you live?", good: "Where do you live?", ipa: "/weə duː juː lɪv/", why: "Falta el auxiliar DO.", whyEn: "Missing auxiliary DO.", t: ["presentsimple", "a1"] },
  { bad: "She always is late.", good: "She is always late.", ipa: "/ʃiː ɪz ˈɔːlweɪz leɪt/", why: "Los adverbios de frecuencia van DESPUÉS de be.", whyEn: "Frequency adverbs go after BE.", t: ["adverbs", "a2"] },
  { bad: "I go always to the gym.", good: "I always go to the gym.", ipa: "/aɪ ˈɔːlweɪz ɡəʊ tə ðə dʒɪm/", why: "Con otros verbos, el adverbio va ANTES del verbo.", whyEn: "Frequency adverbs go before other verbs.", t: ["adverbs", "a2"] },

  // --- plurales y sustantivos ---
  { bad: "I have two childs.", good: "I have two children.", ipa: "/aɪ hæv tuː ˈtʃɪldrən/", why: "child -> children (plural irregular).", whyEn: "Irregular plural.", t: ["plural", "a1"] },
  { bad: "There are many persons here.", good: "There are many people here.", ipa: "/ðeər ɑː ˈmeni ˈpiːpəl hɪə/", why: "El plural natural de person es PEOPLE.", whyEn: "Use PEOPLE.", t: ["plural", "a2"] },
  { bad: "My foots hurt.", good: "My feet hurt.", ipa: "/maɪ fiːt hɜːt/", why: "foot -> feet.", whyEn: "foot -> feet.", t: ["plural", "a2"] },
  { bad: "She has three womans in her team.", good: "She has three women in her team.", ipa: "/ʃiː hæz θriː ˈwɪmɪn ɪn hɜː tiːm/", why: "woman -> women.", whyEn: "woman -> women.", t: ["plural", "a2"] },
  { bad: "The peoples are waiting.", good: "The people are waiting.", ipa: "/ðə ˈpiːpəl ɑː ˈweɪtɪŋ/", why: "PEOPLE ya es plural.", whyEn: "PEOPLE is already plural.", t: ["plural", "a2"] },
  { bad: "I bought two breads.", good: "I bought two loaves of bread.", ipa: "/aɪ bɔːt tuː ləʊvz əv bred/", why: "BREAD es incontable: se cuenta con 'loaves of'.", whyEn: "BREAD is uncountable.", t: ["countable", "a2"] },

  // --- posesivos ---
  { bad: "The car of my father is red.", good: "My father's car is red.", ipa: "/maɪ ˈfɑːðəz kɑː ɪz red/", why: "Con personas se usa el genitivo 's, no 'of'.", whyEn: "Use 's with people.", t: ["possessive", "a1"] },
  { bad: "Is my sister book.", good: "It is my sister's book.", ipa: "/ɪts maɪ ˈsɪstəz bʊk/", why: "Falta el sujeto IT y el apóstrofo del posesivo.", whyEn: "Missing subject and possessive 's.", t: ["possessive", "a1"] },
  { bad: "This is her's.", good: "This is hers.", ipa: "/ðɪs ɪz hɜːz/", why: "Los pronombres posesivos no llevan apóstrofo: hers, ours, theirs.", whyEn: "No apostrophe in possessive pronouns.", t: ["possessive", "a2"] },
  { bad: "The dog eat it's food.", good: "The dog eats its food.", ipa: "/ðə dɒɡ iːts ɪts fuːd/", why: "ITS = posesivo; IT'S = it is.", whyEn: "ITS is possessive, IT'S = it is.", t: ["possessive", "a2"] },

  // --- there is / there are ---
  { bad: "There is three rooms.", good: "There are three rooms.", ipa: "/ðeər ɑː θriː ruːmz/", why: "Plural -> THERE ARE.", whyEn: "Plural takes THERE ARE.", t: ["thereis", "a1"] },
  { bad: "Have a problem with the door.", good: "There is a problem with the door.", ipa: "/ðeər ɪz ə ˈprɒbləm wɪð ðə dɔː/", why: "'Hay' se dice THERE IS / THERE ARE, no HAVE.", whyEn: "Use THERE IS for 'hay'.", t: ["thereis", "a1"] },
  { bad: "There are not milk.", good: "There is no milk.", ipa: "/ðeər ɪz nəʊ mɪlk/", why: "Milk es incontable: THERE IS.", whyEn: "Uncountable takes THERE IS.", t: ["thereis", "a2"] },
  { bad: "In the fridge there is many eggs.", good: "In the fridge there are many eggs.", ipa: "/ɪn ðə frɪdʒ ðeər ɑː ˈmeni eɡz/", why: "many eggs es plural -> there are.", whyEn: "Plural -> there are.", t: ["thereis", "a1"] },

  // --- preposiciones ---
  { bad: "I arrive to Madrid at 6.", good: "I arrive in Madrid at 6.", ipa: "/aɪ əˈraɪv ɪn məˈdrɪd ət sɪks/", why: "arrive IN (ciudad/país), arrive AT (lugar puntual).", whyEn: "arrive IN a city, AT a place.", t: ["prepositions", "a2"] },
  { bad: "I depend of my parents.", good: "I depend on my parents.", ipa: "/aɪ dɪˈpend ɒn maɪ ˈpeərənts/", why: "depend ON, siempre.", whyEn: "depend ON.", t: ["prepositions", "b1"] },
  { bad: "I am interested of music.", good: "I am interested in music.", ipa: "/aɪm ˈɪntrəstɪd ɪn ˈmjuːzɪk/", why: "interested IN.", whyEn: "interested IN.", t: ["prepositions", "b1"] },
  { bad: "We arrived at Monday.", good: "We arrived on Monday.", ipa: "/wiː əˈraɪvd ɒn ˈmʌndeɪ/", why: "ON con días, IN con meses/años, AT con horas.", whyEn: "ON days, IN months, AT times.", t: ["prepositions", "a2"] },
  { bad: "The meeting is in 5 o'clock.", good: "The meeting is at 5 o'clock.", ipa: "/ðə ˈmiːtɪŋ ɪz ət faɪv əˈklɒk/", why: "AT con horas exactas.", whyEn: "AT with clock times.", t: ["prepositions", "a2"] },
  { bad: "I was born in 12 March.", good: "I was born on 12 March.", ipa: "/aɪ wəz bɔːn ɒn ðə twelfθ əv mɑːtʃ/", why: "ON con fechas completas.", whyEn: "ON with full dates.", t: ["prepositions", "a2"] },
  { bad: "She is good in maths.", good: "She is good at maths.", ipa: "/ʃiːz ɡʊd ət mæθs/", why: "good AT something.", whyEn: "good AT.", t: ["prepositions", "b1"] },
  { bad: "I listen music every night.", good: "I listen to music every night.", ipa: "/aɪ ˈlɪsən tə ˈmjuːzɪk ˈevri naɪt/", why: "listen TO siempre lleva TO.", whyEn: "listen TO.", t: ["prepositions", "a1"] },
  { bad: "Wait me here.", good: "Wait for me here.", ipa: "/weɪt fə miː hɪə/", why: "wait FOR someone.", whyEn: "wait FOR.", t: ["prepositions", "a2"] },
  { bad: "I will explain you the plan.", good: "I will explain the plan to you.", ipa: "/aɪl ɪkˈspleɪn ðə plæn tə juː/", why: "explain something TO someone.", whyEn: "explain sth TO sb.", t: ["prepositions", "b1"] },

  // --- presente continuo ---
  { bad: "I am work now.", good: "I am working now.", ipa: "/aɪm ˈwɜːkɪŋ naʊ/", why: "Presente continuo = be + verbo-ING.", whyEn: "Continuous = BE + -ing.", t: ["continuous", "a1"] },
  { bad: "She working right now.", good: "She is working right now.", ipa: "/ʃiːz ˈwɜːkɪŋ raɪt naʊ/", why: "Falta el verbo BE.", whyEn: "Missing BE.", t: ["continuous", "a1"] },
  { bad: "I am knowing the answer.", good: "I know the answer.", ipa: "/aɪ nəʊ ði ˈɑːnsə/", why: "Verbos de estado (know, like, want) no van en continuo.", whyEn: "State verbs are not used in continuous.", t: ["continuous", "a2"] },
  { bad: "What you are doing?", good: "What are you doing?", ipa: "/wɒt ə juː ˈduːɪŋ/", why: "En preguntas se invierte: are you.", whyEn: "Invert in questions.", t: ["continuous", "a1"] },
  { bad: "He is eat a sandwich.", good: "He is eating a sandwich.", ipa: "/hiːz ˈiːtɪŋ ə ˈsænwɪdʒ/", why: "Falta -ING.", whyEn: "Missing -ING.", t: ["continuous", "a1"] },

  // --- pasado simple ---
  { bad: "Yesterday I go to the cinema.", good: "Yesterday I went to the cinema.", ipa: "/ˈjestədeɪ aɪ went tə ðə ˈsɪnəmə/", why: "Con 'yesterday' se usa pasado: go -> went.", whyEn: "Past time -> past tense.", t: ["past", "a1"] },
  { bad: "I didn't went to the party.", good: "I didn't go to the party.", ipa: "/aɪ ˈdɪdənt ɡəʊ tə ðə ˈpɑːti/", why: "Después de DIDN'T el verbo va en base.", whyEn: "After DIDN'T use the base form.", t: ["past", "a1"] },
  { bad: "Did you saw the email?", good: "Did you see the email?", ipa: "/dɪd juː siː ði ˈiːmeɪl/", why: "DID ya marca el pasado.", whyEn: "DID already marks past.", t: ["past", "a1"] },
  { bad: "She buyed a new phone.", good: "She bought a new phone.", ipa: "/ʃiː bɔːt ə njuː fəʊn/", why: "buy es irregular: bought.", whyEn: "buy -> bought.", t: ["past", "a1"] },
  { bad: "We was at home.", good: "We were at home.", ipa: "/wiː wɜːr ət həʊm/", why: "we/you/they -> WERE.", whyEn: "we/you/they -> WERE.", t: ["past", "a1"] },
  { bad: "He teached me the song.", good: "He taught me the song.", ipa: "/hiː tɔːt miː ðə sɒŋ/", why: "teach -> taught.", whyEn: "teach -> taught.", t: ["past", "a2"] },
  { bad: "I was study when he called.", good: "I was studying when he called.", ipa: "/aɪ wəz ˈstʌdiɪŋ wen hiː kɔːld/", why: "Pasado continuo = was/were + -ing.", whyEn: "Past continuous = was/were + -ing.", t: ["pastcont", "a2"] },
  { bad: "When I arrived she cooked dinner.", good: "When I arrived she was cooking dinner.", ipa: "/wen aɪ əˈraɪvd ʃiː wəz ˈkʊkɪŋ ˈdɪnə/", why: "La acción larga de fondo va en pasado continuo.", whyEn: "Background action -> past continuous.", t: ["pastcont", "b1"] },

  // --- futuro ---
  { bad: "I will to call you tomorrow.", good: "I will call you tomorrow.", ipa: "/aɪl kɔːl juː təˈmɒrəʊ/", why: "Después de WILL nunca va TO.", whyEn: "No TO after WILL.", t: ["future", "a2"] },
  { bad: "She is going to travels to Peru.", good: "She is going to travel to Peru.", ipa: "/ʃiːz ˈɡəʊɪŋ tə ˈtrævəl tə pəˈruː/", why: "going TO + verbo en base.", whyEn: "going to + base form.", t: ["future", "a2"] },
  { bad: "Tomorrow I go to the dentist at 9.", good: "Tomorrow I am going to the dentist at 9.", ipa: "/təˈmɒrəʊ aɪm ˈɡəʊɪŋ tə ðə ˈdentɪst/", why: "Planes con cita -> presente continuo con valor de futuro.", whyEn: "Arrangements use present continuous.", t: ["future", "b1"] },
  { bad: "I think it will rain, look at those clouds.", good: "Look at those clouds, it is going to rain.", ipa: "/ɪts ˈɡəʊɪŋ tə reɪn/", why: "Con evidencia visible se usa GOING TO.", whyEn: "Evidence -> going to.", t: ["future", "b1"] },
  { bad: "When I will arrive, I will call you.", good: "When I arrive, I will call you.", ipa: "/wen aɪ əˈraɪv aɪl kɔːl juː/", why: "Después de WHEN/IF no se usa WILL: va presente.", whyEn: "No WILL after when/if.", t: ["conditional", "b1"] },

  // --- modales ---
  { bad: "I can to swim.", good: "I can swim.", ipa: "/aɪ kən swɪm/", why: "Los modales van con verbo base sin TO.", whyEn: "Modals take the bare infinitive.", t: ["modals", "a2"] },
  { bad: "He cans drive.", good: "He can drive.", ipa: "/hiː kən draɪv/", why: "Los modales nunca llevan -s.", whyEn: "Modals never take -s.", t: ["modals", "a2"] },
  { bad: "You should to rest.", good: "You should rest.", ipa: "/juː ʃəd rest/", why: "should + base.", whyEn: "should + base form.", t: ["modals", "a2"] },
  { bad: "Must I to bring my passport?", good: "Must I bring my passport?", ipa: "/mʌst aɪ brɪŋ maɪ ˈpɑːspɔːt/", why: "must + base.", whyEn: "must + base form.", t: ["modals", "b1"] },
  { bad: "You don't must smoke here.", good: "You mustn't smoke here.", ipa: "/juː ˈmʌsənt sməʊk hɪə/", why: "Los modales niegan con NOT directamente.", whyEn: "Modals negate with NOT.", t: ["modals", "b1"] },
  { bad: "I must to go now, sorry.", good: "I have to go now, sorry.", ipa: "/aɪ hæv tə ɡəʊ naʊ/", why: "have TO sí lleva to; must no.", whyEn: "have TO keeps to.", t: ["modals", "b1"] },

  // --- presente perfecto ---
  { bad: "I live here since 2019.", good: "I have lived here since 2019.", ipa: "/aɪv lɪvd hɪə sɪns ˈtwenti naɪnˈtiːn/", why: "Con SINCE/FOR y acción que continúa: present perfect.", whyEn: "since/for -> present perfect.", t: ["perfect", "b1"] },
  { bad: "I have seen him yesterday.", good: "I saw him yesterday.", ipa: "/aɪ sɔː hɪm ˈjestədeɪ/", why: "Con tiempo terminado (yesterday) va pasado simple.", whyEn: "Finished time -> past simple.", t: ["perfect", "b1"] },
  { bad: "She has went to London.", good: "She has gone to London.", ipa: "/ʃiːz ɡɒn tə ˈlʌndən/", why: "Present perfect usa participio: gone.", whyEn: "Use the past participle.", t: ["perfect", "b1"] },
  { bad: "How long do you know her?", good: "How long have you known her?", ipa: "/haʊ lɒŋ həv juː nəʊn hɜː/", why: "Duración hasta ahora -> present perfect.", whyEn: "Duration up to now -> present perfect.", t: ["perfect", "b1"] },
  { bad: "I have finished the report since two hours.", good: "I finished the report two hours ago.", ipa: "/aɪ ˈfɪnɪʃt ðə rɪˈpɔːt tuː ˈaʊəz əˈɡəʊ/", why: "'hace 2 horas' = two hours AGO + pasado simple.", whyEn: "'ago' takes past simple.", t: ["perfect", "b1"] },
  { bad: "I already have eaten.", good: "I have already eaten.", ipa: "/aɪv ɔːlˈredi ˈiːtən/", why: "ALREADY va entre have y el participio.", whyEn: "ALREADY goes between have and the participle.", t: ["perfect", "b1"] },

  // --- comparativos ---
  { bad: "She is more tall than me.", good: "She is taller than me.", ipa: "/ʃiːz ˈtɔːlə ðən miː/", why: "Adjetivos cortos: -ER, no MORE.", whyEn: "Short adjectives take -ER.", t: ["comparative", "a2"] },
  { bad: "This is the most cheap option.", good: "This is the cheapest option.", ipa: "/ðɪs ɪz ðə ˈtʃiːpɪst ˈɒpʃən/", why: "Superlativo corto: -EST.", whyEn: "Short superlative: -EST.", t: ["comparative", "a2"] },
  { bad: "My car is more good than yours.", good: "My car is better than yours.", ipa: "/maɪ kɑːz ˈbetə ðən jɔːz/", why: "good -> better (irregular).", whyEn: "good -> better.", t: ["comparative", "a2"] },
  { bad: "He is as taller as his father.", good: "He is as tall as his father.", ipa: "/hiːz əz tɔːl əz hɪz ˈfɑːðə/", why: "as + adjetivo BASE + as.", whyEn: "as + base adjective + as.", t: ["comparative", "b1"] },

  // --- condicionales ---
  { bad: "If I will have time, I will help you.", good: "If I have time, I will help you.", ipa: "/ɪf aɪ hæv taɪm aɪl help juː/", why: "En el IF va presente, en la otra parte WILL.", whyEn: "Present in the if-clause.", t: ["conditional", "b1"] },
  { bad: "If I would have money, I would travel.", good: "If I had money, I would travel.", ipa: "/ɪf aɪ hæd ˈmʌni aɪd ˈtrævəl/", why: "Segundo condicional: If + pasado simple.", whyEn: "Second conditional: if + past simple.", t: ["conditional", "b1"] },
  { bad: "If she would have studied, she would have passed.", good: "If she had studied, she would have passed.", ipa: "/ɪf ʃiː həd ˈstʌdid ʃiː wəd həv pɑːst/", why: "Tercer condicional: If + had + participio.", whyEn: "Third conditional: if + had + participle.", t: ["conditional", "b2"] },
  { bad: "I wish I have more time.", good: "I wish I had more time.", ipa: "/aɪ wɪʃ aɪ hæd mɔː taɪm/", why: "wish + pasado para deseos presentes.", whyEn: "wish + past simple.", t: ["conditional", "b2"] },

  // --- pasiva / reported / relativas ---
  { bad: "The report was wrote by Ana.", good: "The report was written by Ana.", ipa: "/ðə rɪˈpɔːt wəz ˈrɪtən baɪ ˈɑːnə/", why: "Pasiva = be + participio (written).", whyEn: "Passive = be + past participle.", t: ["passive", "b2"] },
  { bad: "The house is build in 1920.", good: "The house was built in 1920.", ipa: "/ðə haʊs wəz bɪlt ɪn ˌnaɪnˈtiːn ˈtwenti/", why: "Pasado + participio: was built.", whyEn: "was + built.", t: ["passive", "b2"] },
  { bad: "He said me that he was tired.", good: "He told me that he was tired.", ipa: "/hiː təʊld miː ðət hiː wəz ˈtaɪəd/", why: "TELL lleva objeto (tell me), SAY no.", whyEn: "TELL takes an object, SAY doesn't.", t: ["reported", "b2"] },
  { bad: "She asked me where do I live.", good: "She asked me where I live.", ipa: "/ʃiː ɑːskt miː weər aɪ lɪv/", why: "En preguntas indirectas no se invierte ni se usa DO.", whyEn: "No inversion in indirect questions.", t: ["reported", "b2"] },
  { bad: "The man which called you is my boss.", good: "The man who called you is my boss.", ipa: "/ðə mæn huː kɔːld juː ɪz maɪ bɒs/", why: "WHO para personas, WHICH para cosas.", whyEn: "WHO for people.", t: ["relative", "b1"] },
  { bad: "This is the house where I was born in it.", good: "This is the house where I was born.", ipa: "/ðɪs ɪz ðə haʊs weər aɪ wəz bɔːn/", why: "WHERE ya incluye 'in which': no se repite.", whyEn: "WHERE already means 'in which'.", t: ["relative", "b2"] },

  // --- gerundios e infinitivos ---
  { bad: "I enjoy to read books.", good: "I enjoy reading books.", ipa: "/aɪ ɪnˈdʒɔɪ ˈriːdɪŋ bʊks/", why: "enjoy + verbo-ING.", whyEn: "enjoy + -ing.", t: ["gerund", "b1"] },
  { bad: "I want going home.", good: "I want to go home.", ipa: "/aɪ wɒnt tə ɡəʊ həʊm/", why: "want + TO + base.", whyEn: "want + to + base.", t: ["gerund", "b1"] },
  { bad: "I look forward to hear from you.", good: "I look forward to hearing from you.", ipa: "/aɪ lʊk ˈfɔːwəd tə ˈhɪərɪŋ frəm juː/", why: "Este TO es preposición: pide -ING.", whyEn: "That TO is a preposition: use -ing.", t: ["gerund", "b2"] },
  { bad: "He avoided to answer the question.", good: "He avoided answering the question.", ipa: "/hiː əˈvɔɪdɪd ˈɑːnsərɪŋ ðə ˈkwestʃən/", why: "avoid + -ING.", whyEn: "avoid + -ing.", t: ["gerund", "b2"] },
  { bad: "I am used to work late.", good: "I am used to working late.", ipa: "/aɪm juːst tə ˈwɜːkɪŋ leɪt/", why: "be used TO + -ING (estar acostumbrado).", whyEn: "be used to + -ing.", t: ["gerund", "b2"] },

  // --- orden de palabras y varios ---
  { bad: "I like very much this film.", good: "I like this film very much.", ipa: "/aɪ laɪk ðɪs fɪlm ˈveri mʌtʃ/", why: "'very much' va al final.", whyEn: "'very much' goes at the end.", t: ["wordorder", "b1"] },
  { bad: "She speaks very well English.", good: "She speaks English very well.", ipa: "/ʃiː spiːks ˈɪŋɡlɪʃ ˈveri wel/", why: "El objeto va pegado al verbo; el adverbio al final.", whyEn: "Object first, then the adverb.", t: ["wordorder", "b1"] },
  { bad: "I have a car red.", good: "I have a red car.", ipa: "/aɪ hæv ə red kɑː/", why: "En inglés el adjetivo va ANTES del sustantivo.", whyEn: "Adjective before noun.", t: ["wordorder", "a1"] },
  { bad: "Is a beautiful day.", good: "It is a beautiful day.", ipa: "/ɪts ə ˈbjuːtɪfəl deɪ/", why: "Siempre hace falta el sujeto.", whyEn: "A subject is always needed.", t: ["wordorder", "a1"] },
  { bad: "I no have money.", good: "I don't have any money.", ipa: "/aɪ dəʊnt hæv ˈeni ˈmʌni/", why: "Negación con DON'T y ANY en frases negativas.", whyEn: "Use DON'T + ANY.", t: ["quantifiers", "a2"] },
  { bad: "How many money do you need?", good: "How much money do you need?", ipa: "/haʊ mʌtʃ ˈmʌni də juː niːd/", why: "MUCH con incontables, MANY con contables.", whyEn: "MUCH with uncountable.", t: ["quantifiers", "a2"] },
  { bad: "There isn't nothing in the box.", good: "There isn't anything in the box.", ipa: "/ðeər ˈɪzənt ˈeniθɪŋ ɪn ðə bɒks/", why: "El inglés no admite doble negación.", whyEn: "No double negatives in English.", t: ["quantifiers", "b1"] },
  { bad: "I have few friends here, I feel alone.", good: "I have few friends here, I feel lonely.", ipa: "/aɪ fiːl ˈləʊnli/", why: "alone = solo (sin compañía); lonely = que se siente solo.", whyEn: "alone vs lonely.", t: ["vocab", "b2"] },
  { bad: "I am boring in this class.", good: "I am bored in this class.", ipa: "/aɪm bɔːd ɪn ðɪs klɑːs/", why: "-ED describe cómo te sentís; -ING describe la cosa.", whyEn: "-ed for feelings, -ing for things.", t: ["adjectives", "b1"] },
  { bad: "The film was very bored.", good: "The film was very boring.", ipa: "/ðə fɪlm wəz ˈveri ˈbɔːrɪŋ/", why: "La película causa el aburrimiento: -ING.", whyEn: "The thing gets -ing.", t: ["adjectives", "b1"] },
  { bad: "Actually I live in Rome.", good: "Currently I live in Rome.", ipa: "/ˈkʌrəntli aɪ lɪv ɪn rəʊm/", why: "'actually' = en realidad, no 'actualmente'.", whyEn: "False friend: actually = in fact.", t: ["falsefriends", "b1"] },
  { bad: "I am constipated, I have a cold.", good: "I have a blocked nose, I have a cold.", ipa: "/aɪ hæv ə blɒkt nəʊz/", why: "'constipated' = estreñido. Falso amigo clásico.", whyEn: "False friend.", t: ["falsefriends", "b1"] },
  { bad: "I assist to the meetings every week.", good: "I attend the meetings every week.", ipa: "/aɪ əˈtend ðə ˈmiːtɪŋz/", why: "assist = ayudar. Asistir a = ATTEND.", whyEn: "assist = help; attend = go to.", t: ["falsefriends", "b1"] },
  { bad: "My English is not enough good.", good: "My English is not good enough.", ipa: "/maɪ ˈɪŋɡlɪʃ ɪz nɒt ɡʊd ɪˈnʌf/", why: "ENOUGH va después del adjetivo.", whyEn: "ENOUGH goes after the adjective.", t: ["wordorder", "b1"] },
  { bad: "I have 3 years working here.", good: "I have been working here for 3 years.", ipa: "/aɪv bɪn ˈwɜːkɪŋ hɪə fə θriː jɪəz/", why: "Duración hasta hoy: present perfect continuous + FOR.", whyEn: "Use present perfect continuous + for.", t: ["perfect", "b2"] },
  { bad: "Despite of the rain, we went out.", good: "Despite the rain, we went out.", ipa: "/dɪˈspaɪt ðə reɪn wiː went aʊt/", why: "DESPITE nunca lleva OF (in spite OF sí).", whyEn: "despite + noun, no OF.", t: ["linkers", "b2"] },
  { bad: "Although the traffic, I arrived on time.", good: "Although there was traffic, I arrived on time.", ipa: "/ɔːlˈðəʊ ðeə wəz ˈtræfɪk/", why: "ALTHOUGH necesita sujeto + verbo.", whyEn: "ALTHOUGH needs a clause.", t: ["linkers", "b2"] },
  { bad: "He explained me the reason because he left.", good: "He explained to me the reason why he left.", ipa: "/ðə ˈriːzən waɪ hiː left/", why: "the reason WHY; because introduce causa, no sustantivo.", whyEn: "the reason WHY.", t: ["linkers", "b2"] },
];

export const errorsByTag = (tag?: string) => {
  const f = tag ? ERRORS.filter(e => e.t.includes(tag)) : ERRORS;
  return f.length ? f : ERRORS;
};
