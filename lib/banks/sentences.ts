// Oraciones modelo: sirven para drag & drop (orden), traducción, dictado y huecos.
export type Sent = { en: string; ipa: string; es: string; t: string[] };

export const SENTENCES: Sent[] = [
  // A1 - presentaciones y datos personales
  { en: "My name is Carlos and I am from Argentina.", ipa: "/maɪ neɪm ɪz ˈkɑːlɒs ənd aɪm frəm ˌɑːdʒənˈtiːnə/", es: "Me llamo Carlos y soy de Argentina.", t: ["a1", "intro", "tobe"] },
  { en: "I am twenty-eight years old.", ipa: "/aɪm ˈtwenti eɪt jɪəz əʊld/", es: "Tengo veintiocho años.", t: ["a1", "intro", "tobe"] },
  { en: "This is my sister and she is a nurse.", ipa: "/ðɪs ɪz maɪ ˈsɪstə ənd ʃiːz ə nɜːs/", es: "Esta es mi hermana y es enfermera.", t: ["a1", "intro", "tobe"] },
  { en: "Where are you from?", ipa: "/weər ə juː frɒm/", es: "¿De dónde sos?", t: ["a1", "intro", "tobe"] },
  { en: "Nice to meet you, I am the new employee.", ipa: "/naɪs tə miːt juː aɪm ðə njuː ɪmˈplɔɪiː/", es: "Encantado de conocerte, soy el nuevo empleado.", t: ["a1", "intro", "work"] },
  { en: "My phone number is four five six.", ipa: "/maɪ fəʊn ˈnʌmbər ɪz fɔː faɪv sɪks/", es: "Mi número de teléfono es cuatro cinco seis.", t: ["a1", "intro"] },
  { en: "They are not at home today.", ipa: "/ðeə nɒt ət həʊm təˈdeɪ/", es: "Ellos no están en casa hoy.", t: ["a1", "tobe"] },
  { en: "Is she your teacher?", ipa: "/ɪz ʃiː jɔː ˈtiːtʃə/", es: "¿Ella es tu maestra?", t: ["a1", "tobe"] },

  // A1 - rutina
  { en: "I wake up at seven o'clock every morning.", ipa: "/aɪ weɪk ʌp ət ˈsevən əˈklɒk ˈevri ˈmɔːnɪŋ/", es: "Me despierto a las siete todas las mañanas.", t: ["a1", "routine", "presentsimple"] },
  { en: "She works in a hospital near my house.", ipa: "/ʃiː wɜːks ɪn ə ˈhɒspɪtəl nɪə maɪ haʊs/", es: "Ella trabaja en un hospital cerca de mi casa.", t: ["a1", "routine", "presentsimple"] },
  { en: "We do not work on Sundays.", ipa: "/wiː duː nɒt wɜːk ɒn ˈsʌndeɪz/", es: "No trabajamos los domingos.", t: ["a1", "routine", "presentsimple"] },
  { en: "He always drinks coffee before work.", ipa: "/hiː ˈɔːlweɪz drɪŋks ˈkɒfi bɪˈfɔː wɜːk/", es: "Él siempre toma café antes del trabajo.", t: ["a1", "routine", "adverbs"] },
  { en: "Do you take the bus to the office?", ipa: "/duː juː teɪk ðə bʌs tə ði ˈɒfɪs/", es: "¿Tomás el colectivo a la oficina?", t: ["a1", "routine", "presentsimple"] },
  { en: "My brother never eats breakfast.", ipa: "/maɪ ˈbrʌðə ˈnevər iːts ˈbrekfəst/", es: "Mi hermano nunca desayuna.", t: ["a1", "routine", "adverbs"] },
  { en: "The shop opens at nine and closes at eight.", ipa: "/ðə ʃɒp ˈəʊpənz ət naɪn ənd ˈkləʊzɪz ət eɪt/", es: "La tienda abre a las nueve y cierra a las ocho.", t: ["a1", "routine", "presentsimple"] },

  // A1 - casa y lugares
  { en: "There is a big table in the kitchen.", ipa: "/ðeər ɪz ə bɪɡ ˈteɪbəl ɪn ðə ˈkɪtʃɪn/", es: "Hay una mesa grande en la cocina.", t: ["a1", "house", "thereis"] },
  { en: "There are two windows in my bedroom.", ipa: "/ðeər ɑː tuː ˈwɪndəʊz ɪn maɪ ˈbedruːm/", es: "Hay dos ventanas en mi habitación.", t: ["a1", "house", "thereis"] },
  { en: "The keys are on the table next to the lamp.", ipa: "/ðə kiːz ər ɒn ðə ˈteɪbəl nekst tə ðə læmp/", es: "Las llaves están sobre la mesa al lado de la lámpara.", t: ["a1", "house", "prepositions"] },
  { en: "Is there a supermarket near here?", ipa: "/ɪz ðeər ə ˈsuːpəmɑːkɪt nɪə hɪə/", es: "¿Hay un supermercado cerca de acá?", t: ["a1", "city", "thereis"] },
  { en: "The bank is between the pharmacy and the park.", ipa: "/ðə bæŋk ɪz bɪˈtwiːn ðə ˈfɑːməsi ənd ðə pɑːk/", es: "El banco está entre la farmacia y el parque.", t: ["a1", "city", "prepositions"] },

  // A1/A2 - compras y restaurante
  { en: "How much does this jacket cost?", ipa: "/haʊ mʌtʃ dʌz ðɪs ˈdʒækɪt kɒst/", es: "¿Cuánto cuesta esta campera?", t: ["a2", "shopping"] },
  { en: "Can I have a coffee and a sandwich, please?", ipa: "/kən aɪ hæv ə ˈkɒfi ənd ə ˈsænwɪdʒ pliːz/", es: "¿Me das un café y un sándwich, por favor?", t: ["a2", "shopping", "modals"] },
  { en: "I would like to book a table for two.", ipa: "/aɪd laɪk tə bʊk ə ˈteɪbəl fə tuː/", es: "Quisiera reservar una mesa para dos.", t: ["a2", "shopping"] },
  { en: "Could you bring the bill, please?", ipa: "/kəd juː brɪŋ ðə bɪl pliːz/", es: "¿Podrías traer la cuenta, por favor?", t: ["a2", "shopping", "modals"] },
  { en: "It is too expensive for me.", ipa: "/ɪts tuː ɪkˈspensɪv fə miː/", es: "Es demasiado caro para mí.", t: ["a2", "shopping"] },

  // A2 - continuo y pasado
  { en: "I am waiting for the bus right now.", ipa: "/aɪm ˈweɪtɪŋ fə ðə bʌs raɪt naʊ/", es: "Estoy esperando el colectivo ahora mismo.", t: ["a2", "continuous"] },
  { en: "She is not working today because she is ill.", ipa: "/ʃiːz nɒt ˈwɜːkɪŋ təˈdeɪ bɪˈkɒz ʃiːz ɪl/", es: "Ella no está trabajando hoy porque está enferma.", t: ["a2", "continuous"] },
  { en: "What are the children doing in the garden?", ipa: "/wɒt ə ðə ˈtʃɪldrən ˈduːɪŋ ɪn ðə ˈɡɑːdən/", es: "¿Qué están haciendo los chicos en el jardín?", t: ["a2", "continuous"] },
  { en: "Last weekend we went to the mountains.", ipa: "/lɑːst ˌwiːkˈend wiː went tə ðə ˈmaʊntɪnz/", es: "El fin de semana pasado fuimos a las montañas.", t: ["a2", "past"] },
  { en: "He did not call me yesterday.", ipa: "/hiː dɪd nɒt kɔːl miː ˈjestədeɪ/", es: "Él no me llamó ayer.", t: ["a2", "past"] },
  { en: "Did you finish the report on time?", ipa: "/dɪd juː ˈfɪnɪʃ ðə rɪˈpɔːt ɒn taɪm/", es: "¿Terminaste el informe a tiempo?", t: ["a2", "past", "work"] },
  { en: "I was cooking when the phone rang.", ipa: "/aɪ wəz ˈkʊkɪŋ wen ðə fəʊn ræŋ/", es: "Estaba cocinando cuando sonó el teléfono.", t: ["a2", "pastcont"] },
  { en: "While she was studying, her brother was watching TV.", ipa: "/waɪl ʃiː wəz ˈstʌdiɪŋ hɜː ˈbrʌðə wəz ˈwɒtʃɪŋ ˌtiːˈviː/", es: "Mientras ella estudiaba, su hermano miraba tele.", t: ["a2", "pastcont"] },

  // A2 - futuro y planes
  { en: "I am going to look for a new job next year.", ipa: "/aɪm ˈɡəʊɪŋ tə lʊk fər ə njuː dʒɒb nekst jɪə/", es: "Voy a buscar un trabajo nuevo el año que viene.", t: ["a2", "future", "work"] },
  { en: "We will send you the contract tomorrow.", ipa: "/wiːl send juː ðə ˈkɒntrækt təˈmɒrəʊ/", es: "Te enviaremos el contrato mañana.", t: ["a2", "future", "work"] },
  { en: "She is meeting the client at four.", ipa: "/ʃiːz ˈmiːtɪŋ ðə ˈklaɪənt ət fɔː/", es: "Ella se reúne con el cliente a las cuatro.", t: ["b1", "future", "work"] },
  { en: "If it rains, we will stay at home.", ipa: "/ɪf ɪt reɪnz wiːl steɪ ət həʊm/", es: "Si llueve, nos quedaremos en casa.", t: ["b1", "conditional"] },

  // B1 - trabajo y entrevistas
  { en: "I have worked in customer service for three years.", ipa: "/aɪv wɜːkt ɪn ˈkʌstəmə ˈsɜːvɪs fə θriː jɪəz/", es: "Trabajé en atención al cliente durante tres años.", t: ["b1", "work", "perfect"] },
  { en: "I am applying for the position of junior developer.", ipa: "/aɪm əˈplaɪɪŋ fə ðə pəˈzɪʃən əv ˈdʒuːniə dɪˈveləpə/", es: "Me estoy postulando para el puesto de desarrollador junior.", t: ["b1", "work"] },
  { en: "My main strength is that I learn very quickly.", ipa: "/maɪ meɪn streŋθ ɪz ðət aɪ lɜːn ˈveri ˈkwɪkli/", es: "Mi principal fortaleza es que aprendo muy rápido.", t: ["b1", "work"] },
  { en: "Could you tell me more about the team?", ipa: "/kəd juː tel miː mɔːr əˈbaʊt ðə tiːm/", es: "¿Podrías contarme más sobre el equipo?", t: ["b1", "work", "modals"] },
  { en: "I have already sent the documents to the manager.", ipa: "/aɪv ɔːlˈredi sent ðə ˈdɒkjumənts tə ðə ˈmænɪdʒə/", es: "Ya le envié los documentos al jefe.", t: ["b1", "perfect", "work"] },
  { en: "We have not received your invoice yet.", ipa: "/wiː həvənt rɪˈsiːvd jɔːr ˈɪnvɔɪs jet/", es: "Todavía no recibimos tu factura.", t: ["b1", "perfect", "work"] },
  { en: "How long have you been working here?", ipa: "/haʊ lɒŋ həv juː bɪn ˈwɜːkɪŋ hɪə/", es: "¿Cuánto hace que trabajás acá?", t: ["b1", "perfect", "work"] },
  { en: "I would appreciate a reply before Friday.", ipa: "/aɪd əˈpriːʃieɪt ə rɪˈplaɪ bɪˈfɔː ˈfraɪdeɪ/", es: "Agradecería una respuesta antes del viernes.", t: ["b2", "work"] },

  // B1 - opinión y vida cotidiana
  { en: "In my opinion, learning a language takes time and patience.", ipa: "/ɪn maɪ əˈpɪnjən ˈlɜːnɪŋ ə ˈlæŋɡwɪdʒ teɪks taɪm ənd ˈpeɪʃəns/", es: "En mi opinión, aprender un idioma lleva tiempo y paciencia.", t: ["b1", "opinion"] },
  { en: "I do not agree with that idea because it is too expensive.", ipa: "/aɪ dəʊnt əˈɡriː wɪð ðət aɪˈdɪə bɪˈkɒz ɪts tuː ɪkˈspensɪv/", es: "No estoy de acuerdo con esa idea porque es demasiado cara.", t: ["b1", "opinion"] },
  { en: "The film was more interesting than I expected.", ipa: "/ðə fɪlm wəz mɔːr ˈɪntrəstɪŋ ðən aɪ ɪkˈspektɪd/", es: "La película fue más interesante de lo que esperaba.", t: ["b1", "comparative"] },
  { en: "This is the best restaurant in the city.", ipa: "/ðɪs ɪz ðə best ˈrestrɒnt ɪn ðə ˈsɪti/", es: "Este es el mejor restaurante de la ciudad.", t: ["a2", "comparative"] },
  { en: "If I had more money, I would buy a house near the sea.", ipa: "/ɪf aɪ hæd mɔː ˈmʌni aɪd baɪ ə haʊs nɪə ðə siː/", es: "Si tuviera más plata, compraría una casa cerca del mar.", t: ["b1", "conditional"] },
  { en: "You should take an umbrella because it is going to rain.", ipa: "/juː ʃəd teɪk ən ʌmˈbrelə bɪˈkɒz ɪts ˈɡəʊɪŋ tə reɪn/", es: "Deberías llevar paraguas porque va a llover.", t: ["a2", "modals", "weather"] },

  // B2 - avanzado
  { en: "The project was delayed because of a technical problem.", ipa: "/ðə ˈprɒdʒekt wəz dɪˈleɪd bɪˈkɒz əv ə ˈteknɪkəl ˈprɒbləm/", es: "El proyecto se retrasó por un problema técnico.", t: ["b2", "passive", "work"] },
  { en: "The results will be announced at the end of the month.", ipa: "/ðə rɪˈzʌlts wɪl biː əˈnaʊnst ət ði end əv ðə mʌnθ/", es: "Los resultados se anunciarán a fin de mes.", t: ["b2", "passive", "work"] },
  { en: "She told me that she had already spoken to the client.", ipa: "/ʃiː təʊld miː ðət ʃiː həd ɔːlˈredi ˈspəʊkən tə ðə ˈklaɪənt/", es: "Me dijo que ya había hablado con el cliente.", t: ["b2", "reported", "work"] },
  { en: "If we had planned it better, we would have saved money.", ipa: "/ɪf wiː həd plænd ɪt ˈbetə wiː wəd həv seɪvd ˈmʌni/", es: "Si lo hubiéramos planeado mejor, habríamos ahorrado plata.", t: ["b2", "conditional"] },
  { en: "Despite the delay, the client was satisfied with the result.", ipa: "/dɪˈspaɪt ðə dɪˈleɪ ðə ˈklaɪənt wəz ˈsætɪsfaɪd wɪð ðə rɪˈzʌlt/", es: "A pesar de la demora, el cliente quedó satisfecho con el resultado.", t: ["b2", "linkers", "work"] },
  { en: "I am used to working under pressure.", ipa: "/aɪm juːst tə ˈwɜːkɪŋ ˈʌndə ˈpreʃə/", es: "Estoy acostumbrado a trabajar bajo presión.", t: ["b2", "gerund", "work"] },
  { en: "Not only did he arrive late, but he also forgot the files.", ipa: "/nɒt ˈəʊnli dɪd hiː əˈraɪv leɪt bət hiː ˈɔːlsəʊ fəˈɡɒt ðə faɪlz/", es: "No solo llegó tarde, sino que además olvidó los archivos.", t: ["c1", "inversion"] },
  { en: "Had I known about the meeting, I would have prepared a report.", ipa: "/həd aɪ nəʊn əˈbaʊt ðə ˈmiːtɪŋ aɪ wəd həv prɪˈpeəd ə rɪˈpɔːt/", es: "De haber sabido de la reunión, habría preparado un informe.", t: ["c1", "inversion", "conditional"] },
  { en: "The proposal is likely to be approved by the board.", ipa: "/ðə prəˈpəʊzəl ɪz ˈlaɪkli tə biː əˈpruːvd baɪ ðə bɔːd/", es: "Es probable que la propuesta sea aprobada por la junta.", t: ["c1", "passive", "work"] },
  { en: "Were it not for the funding, the project would have collapsed.", ipa: "/wɜːr ɪt nɒt fə ðə ˈfʌndɪŋ ðə ˈprɒdʒekt wəd həv kəˈlæpst/", es: "De no ser por el financiamiento, el proyecto se habría derrumbado.", t: ["c2", "inversion"] },
  { en: "The argument, however compelling, lacks empirical evidence.", ipa: "/ði ˈɑːɡjumənt haʊˈevə kəmˈpelɪŋ læks ɪmˈpɪrɪkəl ˈevɪdəns/", es: "El argumento, por convincente que sea, carece de evidencia empírica.", t: ["c2", "academic"] },
];

export const sentencesByTag = (tag?: string) => {
  const f = tag ? SENTENCES.filter(s => s.t.includes(tag)) : SENTENCES;
  return f.length ? f : SENTENCES;
};
