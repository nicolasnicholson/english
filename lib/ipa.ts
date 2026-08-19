// Transcripción fonética aproximada (RP) para las oraciones generadas.
// ponytail: diccionario + reglas de sufijo en vez de un motor G2P; techo = palabras fuera del banco
// salen sin transcribir. Ampliar LEX si aparece vocabulario nuevo.
import { VERBS } from "./banks/verbs";
import { SUBJECTS, ADJECTIVES } from "./banks/verbs";
import { VOCAB } from "./banks/vocab";

const WORDS: Record<string, string> = {
  // pronombres y determinantes
  i: "aɪ", you: "juː", he: "hiː", she: "ʃiː", it: "ɪt", we: "wiː", they: "ðeɪ",
  me: "miː", him: "hɪm", her: "hɜː", us: "ʌs", them: "ðem",
  my: "maɪ", your: "jɔː", his: "hɪz", its: "ɪts", our: "ˈaʊə", their: "ðeə",
  a: "ə", an: "ən", the: "ðə", this: "ðɪs", that: "ðæt", these: "ðiːz", those: "ðəʊz",
  some: "sʌm", any: "ˈeni", no: "nəʊ", every: "ˈevri", all: "ɔːl", more: "mɔː", most: "məʊst",
  another: "əˈnʌðə", other: "ˈʌðə", much: "mʌtʃ", many: "ˈmeni", few: "fjuː", little: "ˈlɪtəl",
  // auxiliares y modales
  am: "æm", is: "ɪz", are: "ɑː", was: "wəz", were: "wɜː", be: "biː", been: "bɪn", being: "ˈbiːɪŋ",
  do: "duː", does: "dʌz", did: "dɪd", done: "dʌn", doing: "ˈduːɪŋ",
  have: "hæv", has: "hæz", had: "hæd", having: "ˈhævɪŋ",
  will: "wɪl", would: "wʊd", can: "kæn", could: "kʊd", shall: "ʃæl", should: "ʃʊd",
  may: "meɪ", might: "maɪt", must: "mʌst", need: "niːd", going: "ˈɡəʊɪŋ",
  not: "nɒt", "don't": "dəʊnt", "doesn't": "ˈdʌzənt", "didn't": "ˈdɪdənt",
  "isn't": "ˈɪzənt", "aren't": "ɑːnt", "wasn't": "ˈwɒzənt", "weren't": "wɜːnt",
  "won't": "wəʊnt", "can't": "kɑːnt", "haven't": "ˈhævənt", "hasn't": "ˈhæzənt",
  "wouldn't": "ˈwʊdənt", "shouldn't": "ˈʃʊdənt", "mustn't": "ˈmʌsənt", "hadn't": "ˈhædənt",
  // preguntas y conectores
  what: "wɒt", where: "weə", when: "wen", why: "waɪ", who: "huː", how: "haʊ", which: "wɪtʃ",
  and: "ənd", or: "ɔː", but: "bʌt", because: "bɪˈkɒz", so: "səʊ", if: "ɪf", than: "ðən",
  while: "waɪl", although: "ɔːlˈðəʊ", however: "haʊˈevə", despite: "dɪˈspaɪt", unless: "ənˈles",
  // preposiciones
  in: "ɪn", on: "ɒn", at: "ət", to: "tə", for: "fə", from: "frəm", with: "wɪð", without: "wɪˈðaʊt",
  about: "əˈbaʊt", of: "əv", by: "baɪ", near: "nɪə", next: "nekst", between: "bɪˈtwiːn",
  under: "ˈʌndə", over: "ˈəʊvə", behind: "bɪˈhaɪnd", opposite: "ˈɒpəzɪt", into: "ˈɪntuː",
  before: "bɪˈfɔː", after: "ˈɑːftə", during: "ˈdjʊərɪŋ", until: "ənˈtɪl", up: "ʌp", out: "aʊt",
  // tiempo
  now: "naʊ", today: "təˈdeɪ", tomorrow: "təˈmɒrəʊ", yesterday: "ˈjestədeɪ", tonight: "təˈnaɪt",
  always: "ˈɔːlweɪz", never: "ˈnevə", often: "ˈɒfən", sometimes: "ˈsʌmtaɪmz", usually: "ˈjuːʒuəli",
  already: "ɔːlˈredi", yet: "jet", still: "stɪl", ever: "ˈevə", just: "dʒʌst", ago: "əˈɡəʊ",
  since: "sɪns", soon: "suːn", early: "ˈɜːli", late: "leɪt", again: "əˈɡen", then: "ðen",
  day: "deɪ", days: "deɪz", week: "wiːk", weekend: "ˌwiːkˈend", month: "mʌnθ", year: "jɪə", years: "jɪəz",
  morning: "ˈmɔːnɪŋ", afternoon: "ˌɑːftəˈnuːn", evening: "ˈiːvnɪŋ", night: "naɪt", hours: "ˈaʊəz",
  monday: "ˈmʌndeɪ", tuesday: "ˈtjuːzdeɪ", wednesday: "ˈwenzdeɪ", thursday: "ˈθɜːzdeɪ",
  friday: "ˈfraɪdeɪ", saturday: "ˈsætədeɪ", sunday: "ˈsʌndeɪ", sundays: "ˈsʌndeɪz", mondays: "ˈmʌndeɪz",
  last: "lɑːst", moment: "ˈməʊmənt", time: "taɪm", times: "taɪmz", o_clock: "əˈklɒk",
  // números
  one: "wʌn", two: "tuː", three: "θriː", four: "fɔː", five: "faɪv", six: "sɪks",
  seven: "ˈsevən", eight: "eɪt", nine: "naɪn", ten: "ten", eleven: "ɪˈlevən", twelve: "twelv",
  twenty: "ˈtwenti", thirty: "ˈθɜːti", hundred: "ˈhʌndrəd",
  // sustantivos frecuentes de los complementos
  office: "ˈɒfɪs", gym: "dʒɪm", house: "haʊs", home: "həʊm", film: "fɪlm", football: "ˈfʊtbɔːl",
  news: "njuːz", email: "ˈiːmeɪl", languages: "ˈlæŋɡwɪdʒɪz", music: "ˈmjuːzɪk", bread: "bred",
  cars: "kɑːz", work: "wɜːk", park: "pɑːk", report: "rɪˈpɔːt", colleagues: "ˈkɒliːɡz",
  client: "ˈklaɪənt", clients: "ˈklaɪənts", invoice: "ˈɪnvɔɪs", bus: "bʌs", present: "ˈprezənt",
  dinner: "ˈdɪnə", homework: "ˈhəʊmwɜːk", job: "dʒɒb", friends: "frendz", answer: "ˈɑːnsə",
  plan: "plæn", song: "sɒŋ", words: "wɜːdz", maths: "mæθs", window: "ˈwɪndəʊ", door: "dɔː",
  kitchen: "ˈkɪtʃɪn", pasta: "ˈpæstə", bill: "bɪl", station: "ˈsteɪʃən", hotel: "həʊˈtel",
  keys: "kiːz", phone: "fəʊn", match: "mætʃ", houses: "ˈhaʊzɪz", restaurant: "ˈrestrɒnt",
  documents: "ˈdɒkjumənts", question: "ˈkwestʃən", problem: "ˈprɒbləm", price: "praɪs",
  team: "tiːm", staff: "stɑːf", meeting: "ˈmiːtɪŋ", option: "ˈɒpʃən", target: "ˈtɑːɡɪt",
  costs: "kɒsts", software: "ˈsɒftweə", contract: "ˈkɒntrækt", worst: "wɜːst", sea: "siː",
  english: "ˈɪŋɡlɪʃ", pizza: "ˈpiːtsə", coffee: "ˈkɒfi", madrid: "məˈdrɪd", italy: "ˈɪtəli",
  peru: "pəˈruː", london: "ˈlʌndən", school: "skuːl", city: "ˈsɪti", people: "ˈpiːpəl",
  money: "ˈmʌni", children: "ˈtʃɪldrən", family: "ˈfæməli", place: "pleɪs", thing: "θɪŋ",
  things: "θɪŋz", name: "neɪm", number: "ˈnʌmbə", street: "striːt", room: "ruːm", rooms: "ruːmz",
  table: "ˈteɪbəl", something: "ˈsʌmθɪŋ", anything: "ˈeniθɪŋ", nothing: "ˈnʌθɪŋ",
  everything: "ˈevriθɪŋ", somebody: "ˈsʌmbədi", nobody: "ˈnəʊbədi",
  // vocabulario de las definiciones ("¿para qué sirve?")
  air: "eə", along: "əˈlɒŋ", asks: "ɑːsks", barks: "bɑːks", bed: "bed", bite: "baɪt", blue: "bluː",
  body: "ˈbɒdi", boil: "bɔɪl", books: "bʊks", borrow: "ˈbɒrəʊ", brain: "breɪn", breakfast: "ˈbrekfəst",
  burns: "bɜːnz", butter: "ˈbʌtə", care: "keə", carry: "ˈkæri", catches: "ˈkætʃɪz", cities: "ˈsɪtiz",
  climb: "klaɪm", clothes: "kləʊðz", clouds: "klaʊdz", company: "ˈkʌmpəni", country: "ˈkʌntri",
  countryside: "ˈkʌntrisaɪd", cows: "kaʊz", crosses: "ˈkrɒsɪz", cut: "kʌt", dark: "dɑːk",
  defends: "dɪˈfendz", designs: "dɪˈzaɪnz", emails: "ˈiːmeɪlz", enter: "ˈentə", falls: "fɔːlz",
  farm: "fɑːm", feet: "fiːt", flies: "flaɪz", food: "fuːd", fruit: "fruːt", full: "fʊl", grey: "ɡreɪ",
  grill: "ɡrɪl", hair: "heə", heat: "hiːt", helps: "helps", high: "haɪ", hold: "həʊld", ill: "ɪl",
  inside: "ɪnˈsaɪd", keep: "kiːp", law: "lɔː", legs: "leɡz", lessons: "ˈlesənz", lets: "lets",
  light: "laɪt", liquids: "ˈlɪkwɪdz", long: "lɒŋ", look: "lʊk", lunch: "lʌntʃ", machines: "məˈʃiːnz",
  meal: "miːl", mice: "maɪs", moves: "muːvz", patients: "ˈpeɪʃənts", pen: "pen", person: "ˈpɜːsən",
  pet: "pet", photos: "ˈfəʊtəʊz", plant: "plɑːnt", plate: "pleɪt", prepares: "prɪˈpeəz", put: "pʊt",
  questions: "ˈkwestʃənz", quietly: "ˈkwaɪətli", rails: "reɪlz", rains: "reɪnz", red: "red",
  results: "rɪˈzʌlts", ride: "raɪd", river: "ˈrɪvə", road: "rəʊd", salt: "sɔːlt", see: "siː",
  send: "send", show: "ʃəʊ", shows: "ʃəʊz", sit: "sɪt", sky: "skaɪ", somewhere: "ˈsʌmweə",
  students: "ˈstjuːdənts", swims: "swɪmz", talk: "tɔːk", task: "tɑːsk", thirsty: "ˈθɜːsti",
  through: "θruː", trees: "triːz", type: "taɪp", use: "juːz", vehicle: "ˈviːɪkəl", wake: "weɪk",
  wall: "wɔːl", wash: "wɒʃ", way: "weɪ", wear: "weə", white: "waɪt", wings: "wɪŋz",
  winter: "ˈwɪntə", yellow: "ˈjeləʊ",
  // adjetivos y adverbios sueltos
  very: "ˈveri", really: "ˈrɪəli", too: "tuː", enough: "ɪˈnʌf", well: "wel", also: "ˈɔːlsəʊ",
  here: "hɪə", there: "ðeə", please: "pliːz", sorry: "ˈsɒri", thank: "θæŋk", yes: "jes",
  new: "njuː", old: "əʊld", young: "jʌŋ", nice: "naɪs", great: "ɡreɪt", right: "raɪt",
  wrong: "rɒŋ", first: "fɜːst", second: "ˈsekənd", next_: "nekst", own: "əʊn", same: "seɪm",
};

// Reglas de sufijo para formas verbales no listadas
function suffix(base: string, form: "s" | "ed" | "ing", ipa: string): string {
  const core = ipa.replace(/^\/|\/$/g, "");
  const last = base.slice(-1);
  if (form === "s") {
    if (/(s|x|z|ch|sh)$/.test(base)) return core + "ɪz";
    return /[ptkfθ]$/.test(core) ? core + "s" : core + "z";
  }
  if (form === "ed") {
    if (/[td]$/.test(base)) return core + "ɪd";
    return /[ptkfsʃtʃθ]$/.test(core) ? core + "t" : core + "d";
  }
  return core.replace(/[eə]$/, "") + "ɪŋ";
}

// Léxico completo: bancos + diccionario
const LEX: Record<string, string> = {};
const put = (w: string, ipa: string) => {
  const k = w.toLowerCase().trim();
  if (k && !LEX[k]) LEX[k] = ipa.replace(/^\/|\/$/g, "");
};

for (const [w, v] of Object.entries(WORDS)) put(w.replace("_", ""), v);
for (const s of SUBJECTS) { const w = s.s.toLowerCase(); if (!w.includes(" ")) put(w, s.ipa); }
for (const a of ADJECTIVES) put(a.en, a.ipa);
for (const v of VERBS) {
  put(v.b, v.ipa);
  put(v.s, v.s.endsWith("s") && !LEX[v.s.toLowerCase()] ? suffix(v.b, "s", v.ipa) : v.ipa);
  put(v.past, suffix(v.b, "ed", v.ipa));
  put(v.pp, suffix(v.b, "ed", v.ipa));
  put(v.ing, suffix(v.b, "ing", v.ipa));
}
for (const n of VOCAB) {
  const words = n.en.split(" ");
  const ipas = n.ipa.replace(/^\/|\/$/g, "").split(" ");
  if (words.length === ipas.length) words.forEach((w, i) => put(w, ipas[i]));
}

/** Fonética aproximada de una oración completa. Palabras desconocidas se dejan como están. */
export function ipaOf(sentence: string): string {
  const parts = sentence
    .replace(/[.,!?;:"“”]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map(w => {
      const k = w.toLowerCase().replace(/[’']/g, "'");
      return LEX[k] || LEX[k.replace(/'/g, "")] || w.toLowerCase();
    });
  return "/" + parts.join(" ") + "/";
}

export const ipaWord = (w: string) => ipaOf(w);
