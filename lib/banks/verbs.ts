// Banco de verbos: base, 3ª persona, pasado, participio, gerundio + complemento natural.
export type Verb = {
  b: string;    // base form
  ipa: string;
  es: string;
  s: string;    // he/she/it
  past: string;
  pp: string;   // past participle
  ing: string;
  obj: string;  // complemento para armar oraciones naturales ("" = intransitivo)
  irr?: boolean;
  t: string[];
};

export const VERBS: Verb[] = [
  { b: "work", ipa: "/wɜːk/", es: "trabajar", s: "works", past: "worked", pp: "worked", ing: "working", obj: "in an office", t: ["a1", "work"] },
  { b: "live", ipa: "/lɪv/", es: "vivir", s: "lives", past: "lived", pp: "lived", ing: "living", obj: "in Madrid", t: ["a1", "daily"] },
  { b: "study", ipa: "/ˈstʌdi/", es: "estudiar", s: "studies", past: "studied", pp: "studied", ing: "studying", obj: "English", t: ["a1", "daily"] },
  { b: "eat", ipa: "/iːt/", es: "comer", s: "eats", past: "ate", pp: "eaten", ing: "eating", obj: "pizza", irr: true, t: ["a1", "food"] },
  { b: "drink", ipa: "/drɪŋk/", es: "beber", s: "drinks", past: "drank", pp: "drunk", ing: "drinking", obj: "coffee", irr: true, t: ["a1", "food"] },
  { b: "go", ipa: "/ɡəʊ/", es: "ir", s: "goes", past: "went", pp: "gone", ing: "going", obj: "to the gym", irr: true, t: ["a1", "daily"] },
  { b: "come", ipa: "/kʌm/", es: "venir", s: "comes", past: "came", pp: "come", ing: "coming", obj: "to my house", irr: true, t: ["a1", "daily"] },
  { b: "watch", ipa: "/wɒtʃ/", es: "mirar", s: "watches", past: "watched", pp: "watched", ing: "watching", obj: "a film", t: ["a1", "daily"] },
  { b: "play", ipa: "/pleɪ/", es: "jugar / tocar", s: "plays", past: "played", pp: "played", ing: "playing", obj: "football", t: ["a1", "free"] },
  { b: "read", ipa: "/riːd/", es: "leer", s: "reads", past: "read", pp: "read", ing: "reading", obj: "the news", irr: true, t: ["a1", "daily"] },
  { b: "write", ipa: "/raɪt/", es: "escribir", s: "writes", past: "wrote", pp: "written", ing: "writing", obj: "an email", irr: true, t: ["a1", "work"] },
  { b: "speak", ipa: "/spiːk/", es: "hablar", s: "speaks", past: "spoke", pp: "spoken", ing: "speaking", obj: "three languages", irr: true, t: ["a1", "daily"] },
  { b: "listen", ipa: "/ˈlɪsən/", es: "escuchar", s: "listens", past: "listened", pp: "listened", ing: "listening", obj: "to music", t: ["a1", "free"] },
  { b: "buy", ipa: "/baɪ/", es: "comprar", s: "buys", past: "bought", pp: "bought", ing: "buying", obj: "bread", irr: true, t: ["a1", "shopping"] },
  { b: "sell", ipa: "/sel/", es: "vender", s: "sells", past: "sold", pp: "sold", ing: "selling", obj: "cars", irr: true, t: ["a2", "shopping"] },
  { b: "drive", ipa: "/draɪv/", es: "manejar", s: "drives", past: "drove", pp: "driven", ing: "driving", obj: "to work", irr: true, t: ["a1", "transport"] },
  { b: "walk", ipa: "/wɔːk/", es: "caminar", s: "walks", past: "walked", pp: "walked", ing: "walking", obj: "to the park", t: ["a1", "daily"] },
  { b: "run", ipa: "/rʌn/", es: "correr", s: "runs", past: "ran", pp: "run", ing: "running", obj: "in the morning", irr: true, t: ["a1", "free"] },
  { b: "sleep", ipa: "/sliːp/", es: "dormir", s: "sleeps", past: "slept", pp: "slept", ing: "sleeping", obj: "eight hours", irr: true, t: ["a1", "daily"] },
  { b: "wake up", ipa: "/weɪk ʌp/", es: "despertarse", s: "wakes up", past: "woke up", pp: "woken up", ing: "waking up", obj: "at seven", irr: true, t: ["a1", "daily"] },
  { b: "start", ipa: "/stɑːt/", es: "empezar", s: "starts", past: "started", pp: "started", ing: "starting", obj: "at nine", t: ["a1", "work"] },
  { b: "finish", ipa: "/ˈfɪnɪʃ/", es: "terminar", s: "finishes", past: "finished", pp: "finished", ing: "finishing", obj: "the report", t: ["a1", "work"] },
  { b: "help", ipa: "/help/", es: "ayudar", s: "helps", past: "helped", pp: "helped", ing: "helping", obj: "my colleagues", t: ["a1", "work"] },
  { b: "call", ipa: "/kɔːl/", es: "llamar", s: "calls", past: "called", pp: "called", ing: "calling", obj: "the client", t: ["a1", "work"] },
  { b: "send", ipa: "/send/", es: "enviar", s: "sends", past: "sent", pp: "sent", ing: "sending", obj: "the invoice", irr: true, t: ["a2", "work"] },
  { b: "take", ipa: "/teɪk/", es: "tomar / llevar", s: "takes", past: "took", pp: "taken", ing: "taking", obj: "the bus", irr: true, t: ["a1", "transport"] },
  { b: "give", ipa: "/ɡɪv/", es: "dar", s: "gives", past: "gave", pp: "given", ing: "giving", obj: "a present", irr: true, t: ["a1", "daily"] },
  { b: "make", ipa: "/meɪk/", es: "hacer (fabricar)", s: "makes", past: "made", pp: "made", ing: "making", obj: "dinner", irr: true, t: ["a1", "daily"] },
  { b: "do", ipa: "/duː/", es: "hacer", s: "does", past: "did", pp: "done", ing: "doing", obj: "the homework", irr: true, t: ["a1", "daily"] },
  { b: "get", ipa: "/ɡet/", es: "conseguir", s: "gets", past: "got", pp: "got", ing: "getting", obj: "a new job", irr: true, t: ["a2", "work"] },
  { b: "meet", ipa: "/miːt/", es: "encontrarse con", s: "meets", past: "met", pp: "met", ing: "meeting", obj: "my friends", irr: true, t: ["a1", "social"] },
  { b: "know", ipa: "/nəʊ/", es: "saber / conocer", s: "knows", past: "knew", pp: "known", ing: "knowing", obj: "the answer", irr: true, t: ["a2", "daily"] },
  { b: "think", ipa: "/θɪŋk/", es: "pensar", s: "thinks", past: "thought", pp: "thought", ing: "thinking", obj: "about the plan", irr: true, t: ["a2", "daily"] },
  { b: "want", ipa: "/wɒnt/", es: "querer", s: "wants", past: "wanted", pp: "wanted", ing: "wanting", obj: "a coffee", t: ["a1", "daily"] },
  { b: "need", ipa: "/niːd/", es: "necesitar", s: "needs", past: "needed", pp: "needed", ing: "needing", obj: "more time", t: ["a1", "daily"] },
  { b: "like", ipa: "/laɪk/", es: "gustar", s: "likes", past: "liked", pp: "liked", ing: "liking", obj: "this song", t: ["a1", "free"] },
  { b: "love", ipa: "/lʌv/", es: "amar / encantar", s: "loves", past: "loved", pp: "loved", ing: "loving", obj: "the sea", t: ["a1", "free"] },
  { b: "learn", ipa: "/lɜːn/", es: "aprender", s: "learns", past: "learned", pp: "learned", ing: "learning", obj: "new words", t: ["a1", "study"] },
  { b: "teach", ipa: "/tiːtʃ/", es: "enseñar", s: "teaches", past: "taught", pp: "taught", ing: "teaching", obj: "maths", irr: true, t: ["a2", "study"] },
  { b: "open", ipa: "/ˈəʊpən/", es: "abrir", s: "opens", past: "opened", pp: "opened", ing: "opening", obj: "the window", t: ["a1", "daily"] },
  { b: "close", ipa: "/kləʊz/", es: "cerrar", s: "closes", past: "closed", pp: "closed", ing: "closing", obj: "the door", t: ["a1", "daily"] },
  { b: "clean", ipa: "/kliːn/", es: "limpiar", s: "cleans", past: "cleaned", pp: "cleaned", ing: "cleaning", obj: "the kitchen", t: ["a1", "house"] },
  { b: "cook", ipa: "/kʊk/", es: "cocinar", s: "cooks", past: "cooked", pp: "cooked", ing: "cooking", obj: "pasta", t: ["a1", "house"] },
  { b: "pay", ipa: "/peɪ/", es: "pagar", s: "pays", past: "paid", pp: "paid", ing: "paying", obj: "the bill", irr: true, t: ["a2", "shopping"] },
  { b: "travel", ipa: "/ˈtrævəl/", es: "viajar", s: "travels", past: "travelled", pp: "travelled", ing: "travelling", obj: "to Italy", t: ["a2", "travel"] },
  { b: "arrive", ipa: "/əˈraɪv/", es: "llegar", s: "arrives", past: "arrived", pp: "arrived", ing: "arriving", obj: "at the station", t: ["a2", "travel"] },
  { b: "leave", ipa: "/liːv/", es: "irse / dejar", s: "leaves", past: "left", pp: "left", ing: "leaving", obj: "the office", irr: true, t: ["a2", "travel"] },
  { b: "stay", ipa: "/steɪ/", es: "quedarse", s: "stays", past: "stayed", pp: "stayed", ing: "staying", obj: "at a hotel", t: ["a2", "travel"] },
  { b: "wait", ipa: "/weɪt/", es: "esperar", s: "waits", past: "waited", pp: "waited", ing: "waiting", obj: "for the bus", t: ["a2", "daily"] },
  { b: "find", ipa: "/faɪnd/", es: "encontrar", s: "finds", past: "found", pp: "found", ing: "finding", obj: "my keys", irr: true, t: ["a2", "daily"] },
  { b: "lose", ipa: "/luːz/", es: "perder", s: "loses", past: "lost", pp: "lost", ing: "losing", obj: "my phone", irr: true, t: ["a2", "daily"] },
  { b: "win", ipa: "/wɪn/", es: "ganar", s: "wins", past: "won", pp: "won", ing: "winning", obj: "the match", irr: true, t: ["a2", "free"] },
  { b: "build", ipa: "/bɪld/", es: "construir", s: "builds", past: "built", pp: "built", ing: "building", obj: "houses", irr: true, t: ["b1", "work"] },
  { b: "choose", ipa: "/tʃuːz/", es: "elegir", s: "chooses", past: "chose", pp: "chosen", ing: "choosing", obj: "a restaurant", irr: true, t: ["b1", "daily"] },
  { b: "bring", ipa: "/brɪŋ/", es: "traer", s: "brings", past: "brought", pp: "brought", ing: "bringing", obj: "the documents", irr: true, t: ["b1", "work"] },
  { b: "understand", ipa: "/ˌʌndəˈstænd/", es: "entender", s: "understands", past: "understood", pp: "understood", ing: "understanding", obj: "the question", irr: true, t: ["b1", "study"] },
  { b: "explain", ipa: "/ɪkˈspleɪn/", es: "explicar", s: "explains", past: "explained", pp: "explained", ing: "explaining", obj: "the problem", t: ["b1", "work"] },
  { b: "decide", ipa: "/dɪˈsaɪd/", es: "decidir", s: "decides", past: "decided", pp: "decided", ing: "deciding", obj: "the price", t: ["b1", "work"] },
  { b: "improve", ipa: "/ɪmˈpruːv/", es: "mejorar", s: "improves", past: "improved", pp: "improved", ing: "improving", obj: "my English", t: ["b1", "study"] },
  { b: "manage", ipa: "/ˈmænɪdʒ/", es: "gestionar", s: "manages", past: "managed", pp: "managed", ing: "managing", obj: "a small team", t: ["b1", "work"] },
  { b: "hire", ipa: "/ˈhaɪə/", es: "contratar", s: "hires", past: "hired", pp: "hired", ing: "hiring", obj: "new staff", t: ["b1", "work"] },
  { b: "apply", ipa: "/əˈplaɪ/", es: "postularse", s: "applies", past: "applied", pp: "applied", ing: "applying", obj: "for the job", t: ["b1", "work"] },
  { b: "attend", ipa: "/əˈtend/", es: "asistir a", s: "attends", past: "attended", pp: "attended", ing: "attending", obj: "the meeting", t: ["b1", "work"] },
  { b: "suggest", ipa: "/səˈdʒest/", es: "sugerir", s: "suggests", past: "suggested", pp: "suggested", ing: "suggesting", obj: "another option", t: ["b1", "work"] },
  { b: "achieve", ipa: "/əˈtʃiːv/", es: "lograr", s: "achieves", past: "achieved", pp: "achieved", ing: "achieving", obj: "the target", t: ["b2", "work"] },
  { b: "reduce", ipa: "/rɪˈdjuːs/", es: "reducir", s: "reduces", past: "reduced", pp: "reduced", ing: "reducing", obj: "the costs", t: ["b2", "work"] },
  { b: "develop", ipa: "/dɪˈveləp/", es: "desarrollar", s: "develops", past: "developed", pp: "developed", ing: "developing", obj: "new software", t: ["b2", "work"] },
  { b: "handle", ipa: "/ˈhændəl/", es: "manejar (situaciones)", s: "handles", past: "handled", pp: "handled", ing: "handling", obj: "difficult clients", t: ["b2", "work"] },
  { b: "negotiate", ipa: "/nɪˈɡəʊʃieɪt/", es: "negociar", s: "negotiates", past: "negotiated", pp: "negotiated", ing: "negotiating", obj: "the contract", t: ["b2", "work"] },
  { b: "assume", ipa: "/əˈsjuːm/", es: "suponer", s: "assumes", past: "assumed", pp: "assumed", ing: "assuming", obj: "the worst", t: ["b2", "daily"] },
];

export const verbsByTag = (tag?: string) => {
  const f = tag ? VERBS.filter(v => v.t.includes(tag)) : VERBS;
  return f.length ? f : VERBS;
};

// Sujetos para conjugar
export type Subj = { s: string; ipa: string; es: string; third: boolean; plural: boolean; be: string; bePast: string };
export const SUBJECTS: Subj[] = [
  { s: "I", ipa: "/aɪ/", es: "yo", third: false, plural: false, be: "am", bePast: "was" },
  { s: "You", ipa: "/juː/", es: "vos / ustedes", third: false, plural: true, be: "are", bePast: "were" },
  { s: "He", ipa: "/hiː/", es: "él", third: true, plural: false, be: "is", bePast: "was" },
  { s: "She", ipa: "/ʃiː/", es: "ella", third: true, plural: false, be: "is", bePast: "was" },
  { s: "It", ipa: "/ɪt/", es: "eso", third: true, plural: false, be: "is", bePast: "was" },
  { s: "We", ipa: "/wiː/", es: "nosotros", third: false, plural: true, be: "are", bePast: "were" },
  { s: "They", ipa: "/ðeɪ/", es: "ellos", third: false, plural: true, be: "are", bePast: "were" },
  { s: "My brother", ipa: "/maɪ ˈbrʌðə/", es: "mi hermano", third: true, plural: false, be: "is", bePast: "was" },
  { s: "Anna", ipa: "/ˈænə/", es: "Anna", third: true, plural: false, be: "is", bePast: "was" },
  { s: "My parents", ipa: "/maɪ ˈpeərənts/", es: "mis padres", third: false, plural: true, be: "are", bePast: "were" },
  { s: "The manager", ipa: "/ðə ˈmænɪdʒə/", es: "el jefe", third: true, plural: false, be: "is", bePast: "was" },
  { s: "The students", ipa: "/ðə ˈstjuːdənts/", es: "los alumnos", third: false, plural: true, be: "are", bePast: "were" },
];

// Adjetivos (para to be, comparativos, etc.)
export type Adj = { en: string; ipa: string; es: string; comp: string; sup: string };
export const ADJECTIVES: Adj[] = [
  { en: "tall", ipa: "/tɔːl/", es: "alto", comp: "taller", sup: "the tallest" },
  { en: "short", ipa: "/ʃɔːt/", es: "bajo / corto", comp: "shorter", sup: "the shortest" },
  { en: "big", ipa: "/bɪɡ/", es: "grande", comp: "bigger", sup: "the biggest" },
  { en: "small", ipa: "/smɔːl/", es: "pequeño", comp: "smaller", sup: "the smallest" },
  { en: "happy", ipa: "/ˈhæpi/", es: "feliz", comp: "happier", sup: "the happiest" },
  { en: "sad", ipa: "/sæd/", es: "triste", comp: "sadder", sup: "the saddest" },
  { en: "tired", ipa: "/ˈtaɪəd/", es: "cansado", comp: "more tired", sup: "the most tired" },
  { en: "hungry", ipa: "/ˈhʌŋɡri/", es: "hambriento", comp: "hungrier", sup: "the hungriest" },
  { en: "cold", ipa: "/kəʊld/", es: "frío", comp: "colder", sup: "the coldest" },
  { en: "hot", ipa: "/hɒt/", es: "caluroso", comp: "hotter", sup: "the hottest" },
  { en: "expensive", ipa: "/ɪkˈspensɪv/", es: "caro", comp: "more expensive", sup: "the most expensive" },
  { en: "cheap", ipa: "/tʃiːp/", es: "barato", comp: "cheaper", sup: "the cheapest" },
  { en: "difficult", ipa: "/ˈdɪfɪkəlt/", es: "difícil", comp: "more difficult", sup: "the most difficult" },
  { en: "easy", ipa: "/ˈiːzi/", es: "fácil", comp: "easier", sup: "the easiest" },
  { en: "interesting", ipa: "/ˈɪntrəstɪŋ/", es: "interesante", comp: "more interesting", sup: "the most interesting" },
  { en: "boring", ipa: "/ˈbɔːrɪŋ/", es: "aburrido", comp: "more boring", sup: "the most boring" },
  { en: "good", ipa: "/ɡʊd/", es: "bueno", comp: "better", sup: "the best" },
  { en: "bad", ipa: "/bæd/", es: "malo", comp: "worse", sup: "the worst" },
  { en: "busy", ipa: "/ˈbɪzi/", es: "ocupado", comp: "busier", sup: "the busiest" },
  { en: "friendly", ipa: "/ˈfrendli/", es: "amable", comp: "friendlier", sup: "the friendliest" },
  { en: "nervous", ipa: "/ˈnɜːvəs/", es: "nervioso", comp: "more nervous", sup: "the most nervous" },
  { en: "ready", ipa: "/ˈredi/", es: "listo", comp: "readier", sup: "the readiest" },
];
