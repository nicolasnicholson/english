// Arma public/words.json: 1000 + 1000 palabras con fonetica, traduccion, definicion e imagen real.
//
//   node scripts/build-words.mjs            -> todo (usa cache en scripts/.cache)
//   node scripts/build-words.mjs --no-img   -> saltea las imagenes
//
// Fuentes (libres, sin clave):
//   - ipa-dict (open-dict-data)      -> IPA
//   - FreeDict eng-spa (TEI)         -> traduccion al espanol + definicion en ingles + categoria
//   - Wikipedia pageimages           -> foto real
// Si existe PEXELS_API_KEY en el entorno, las fotos salen de Pexels (mejor calidad para aprender).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const CACHE = path.join(ROOT, "scripts", ".cache");
const OUT = path.join(ROOT, "public", "words.json");
const UA = "english6m-wordbank/1.0 (offline learning app)";
const NO_IMG = process.argv.includes("--no-img");
const PEXELS = process.env.PEXELS_API_KEY || "";

fs.mkdirSync(CACHE, { recursive: true });

// ---------- utilidades ----------
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function download(url, file) {
  const dest = path.join(CACHE, file);
  if (fs.existsSync(dest)) return dest;
  process.stderr.write(`bajando ${file}...\n`);
  const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  return dest;
}

/** n tareas en paralelo sobre una lista. */
async function pool(items, n, fn) {
  let i = 0;
  const workers = Array.from({ length: n }, async () => {
    while (i < items.length) {
      const k = i++;
      try { await fn(items[k], k); } catch { /* una palabra sin datos no rompe la corrida */ }
      if (k % 100 === 0) process.stderr.write(`  ${k}/${items.length}\n`);
    }
  });
  await Promise.all(workers);
}

// ---------- lista de palabras ----------
function readList(file) {
  return fs.readFileSync(path.join(ROOT, "scripts", file), "utf8")
    .split(/\r?\n/).filter(l => l.trim() && !l.startsWith("#"))
    .flatMap(l => l.split(",").map(s => s.trim().toLowerCase()).filter(Boolean));
}

/** wordlist2 tiene dos pasadas: la comun y una reserva mas rara (separadas por un "#"). */
function readTwoPasses(file) {
  const lines = fs.readFileSync(path.join(ROOT, "scripts", file), "utf8").split(/\r?\n/);
  const cut = lines.findIndex((l, i) => i > 0 && l.startsWith("#"));
  const words = ls => ls.filter(l => l.trim() && !l.startsWith("#"))
    .flatMap(l => l.split(",").map(x => x.trim().toLowerCase()).filter(Boolean));
  return cut < 0 ? [words(lines), []] : [words(lines.slice(0, cut)), words(lines.slice(cut))];
}

/** n palabras repartidas parejo (no las primeras n: eso cortaria el alfabeto a la mitad). */
const spread = (arr, n) => arr.length <= n ? arr : Array.from({ length: n }, (_, i) => arr[Math.floor(i * arr.length / n)]);

const seen = new Set();
const fresh = list => list.filter(w => { if (seen.has(w)) return false; seen.add(w); return true; });

const BAND1 = fresh(readList("wordlist.txt")).slice(0, 1000);
seen.clear(); BAND1.forEach(w => seen.add(w));
const [comunes, reserva] = readTwoPasses("wordlist2.txt");
const resto = fresh([...comunes]);
const BAND2 = spread(resto, 1000).concat(fresh(reserva)).slice(0, 1000);
const WORDS = [...BAND1, ...BAND2];

// ---------- IPA ----------
async function loadIpa() {
  const f = await download("https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/en_US.txt", "en_US.txt");
  const map = new Map();
  for (const line of fs.readFileSync(f, "utf8").split("\n")) {
    const [w, ipas] = line.split("\t");
    if (!w || !ipas) continue;
    const first = ipas.split(",")[0].trim();
    if (first) map.set(w.toLowerCase(), first);
  }
  return map;
}

// ---------- FreeDict eng-spa ----------
const unesc = s => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const POS_ES = {
  n: "sustantivo", v: "verbo", adj: "adjetivo", adv: "adverbio", prep: "preposición",
  pron: "pronombre", conj: "conjunción", num: "número", int: "interjección", art: "artículo",
  noun: "sustantivo", verb: "verbo", adjective: "adjetivo", adverb: "adverbio",
  preposition: "preposición", pronoun: "pronombre", conjunction: "conjunción", interjection: "interjección",
  particle: "partícula", determiner: "determinante", pn: "nombre propio", suffix: "sufijo", numeral: "número", article: "artículo",
};

// Los cognados (quality -> calidad) casi siempre son la traduccion util, pero el
// diccionario los deja terceros. Se ordenan por parecido con la palabra inglesa.
function dice(a, b) {
  const grams = x => { const g = new Set(); for (let i = 0; i < x.length - 1; i++) g.add(x.slice(i, i + 2)); return g; };
  const A = grams(a), B = grams(b);
  if (!A.size || !B.size) return 0;
  let hit = 0;
  for (const g of A) if (B.has(g)) hit++;
  return (2 * hit) / (A.size + B.size);
}

function bestTrans(word, list) {
  const clean = list.filter(t => !list.some(o => o !== t && t.includes(o) && o.length > 3));
  return clean
    .map((t, i) => ({ t, i, sim: dice(word, t.toLowerCase()) }))
    .sort((a, b) => (b.sim > 0.3 ? b.sim : 0) - (a.sim > 0.3 ? a.sim : 0) || a.i - b.i)
    .slice(0, 3).map(x => x.t);
}

async function loadDict() {
  const tar = await download(
    "https://download.freedict.org/dictionaries/eng-spa/2025.11.23/freedict-eng-spa-2025.11.23.src.tar.xz",
    "eng-spa.tar.xz");
  const tei = path.join(CACHE, "eng-spa", "eng-spa.tei");
  if (!fs.existsSync(tei)) execFileSync("tar", ["--force-local", "-xf", path.basename(tar), "-C", "."], { cwd: CACHE });

  const xml = fs.readFileSync(tei, "utf8");
  const map = new Map();
  for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const e = m[1];
    const orth = /<orth>([\s\S]*?)<\/orth>/.exec(e)?.[1];
    if (!orth) continue;
    const key = unesc(orth).toLowerCase().trim();
    if (map.has(key)) continue;
    const trans = [...e.matchAll(/<cit type="trans"[^>]*>([\s\S]*?)<\/cit>/g)]
      .flatMap(c => [...c[1].matchAll(/<quote>([\s\S]*?)<\/quote>/g)].map(q => unesc(q[1]).trim()))
      // fuera nombres propios y siglas: el diccionario mete cosas como "OMS" o "Niza"
      .filter(t => t && t.toLowerCase() !== key && !t.includes(".") && t[0] === t[0].toLowerCase());
    const def = unesc(/<def>([\s\S]*?)<\/def>/.exec(e)?.[1] || "").replace(/<[^>]+>/g, "").trim();
    const pos = (/<pos>([\s\S]*?)<\/pos>/.exec(e)?.[1] || "").trim().toLowerCase();
    map.set(key, { es: bestTrans(key, [...new Set(trans)]), def, pos });
  }
  return map;
}

// ---------- imagenes ----------
// Solo sustantivos, verbos y adjetivos: en el resto la foto no ensena nada.
const IMAGE_POS = new Set(["sustantivo", "verbo", "adjetivo"]);

async function pexelsImage(word) {
  const r = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(word)}&per_page=1&orientation=square`,
    { headers: { Authorization: PEXELS }, signal: AbortSignal.timeout(15000) });
  if (!r || !r.ok) return null;
  const j = await r.json();
  return j.photos?.[0]?.src?.medium || null;
}

async function wikiImage(word) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&format=json` +
    `&generator=search&gsrsearch=${encodeURIComponent(word)}&gsrlimit=3` +
    `&prop=pageimages&piprop=thumbnail&pithumbsize=400`;
  // wikipedia tira 429 con facilidad: reintento con espera creciente
  let r = null;
  for (let try_ = 0; try_ < 4; try_++) {
    try { r = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) }); } catch { r = null; }
    if (r && r.status !== 429) break;
    await sleep(1000 * (try_ + 1));
  }
  if (!r || !r.ok) return null;
  const j = await r.json();
  const pages = Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index);
  for (const p of pages) {
    if (!p.thumbnail?.source) continue;
    // solo si el articulo es realmente sobre la palabra (evita fotos sin relacion)
    const title = p.title.toLowerCase().replace(/\s*\(.*\)$/, "").trim();
    if (title === word || title === word + "s" || title === word + "es") {
      return p.thumbnail.source.replace(/\?.*$/, "");
    }
  }
  return null;
}

// ---------- main ----------
const ipa = await loadIpa();
const dict = await loadDict();
process.stderr.write(`ipa ${ipa.size} · dict ${dict.size} · palabras ${WORDS.length}\n`);

// Ortografia britanica de la lista vs. diccionarios en ortografia americana.
const US = { flavour: "flavor", jewellery: "jewelry", offence: "offense", organise: "organize",
  colour: "color", favourite: "favorite", neighbour: "neighbor", practise: "practice",
  apologise: "apologize", recognise: "recognize", realise: "realize", theatre: "theater",
  centre: "center", metre: "meter", litre: "liter", grey: "gray", tyre: "tire", plough: "plow" };
// El diccionario trae sentidos raros: solo sirven las definiciones que describen la cosa.
const goodDef = (t) => (/^(A|An|The|To) /.test(t) && t.length > 20 && t.length < 170 ? t.replace(/:$/, ".") : "");

const OVERRIDE = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "overrides.json"), "utf8"));

const rows = WORDS.map((w, i) => {
  const alt = US[w] || w;
  const d = dict.get(w) || dict.get(alt) || { es: [], def: "", pos: "" };
  return {
    w,
    band: i < 1000 ? 1 : 2,
    ipa: ipa.get(w) || ipa.get(alt) || "",
    es: OVERRIDE[w] || d.es.join(", "),
    def: goodDef(d.def),
    pos: POS_ES[d.pos] || d.pos || "",
    img: "",
  };
});

const missing = rows.filter(r => !r.ipa).map(r => r.w);
const noEs = rows.filter(r => !r.es).map(r => r.w);
process.stderr.write(`sin ipa: ${missing.length} · sin traduccion: ${noEs.length}\n`);
if (missing.length) fs.writeFileSync(path.join(CACHE, "sin-ipa.txt"), missing.join("\n"));
if (noEs.length) fs.writeFileSync(path.join(CACHE, "sin-es.txt"), noEs.join("\n"));

if (!NO_IMG) {
  const CACHE_IMG = path.join(CACHE, "images.json");
  const prev = new Map(fs.existsSync(CACHE_IMG) ? Object.entries(JSON.parse(fs.readFileSync(CACHE_IMG, "utf8"))) : []);
  if (fs.existsSync(OUT)) for (const r of JSON.parse(fs.readFileSync(OUT, "utf8"))) if (r.img) prev.set(r.w, r.img);
  const todo = rows.filter(r => IMAGE_POS.has(r.pos));
  process.stderr.write(`imagenes: ${todo.length} candidatas (${PEXELS ? "pexels" : "wikipedia"})\n`);
  await pool(todo, 3, async r => {
    if (prev.has(r.w)) { r.img = prev.get(r.w); return; }
    r.img = (PEXELS ? await pexelsImage(r.w) : await wikiImage(r.w)) || "";
    prev.set(r.w, r.img);
    await sleep(120);
  });
  fs.writeFileSync(CACHE_IMG, JSON.stringify(Object.fromEntries(prev)));
  process.stderr.write(`con imagen: ${rows.filter(r => r.img).length}\n`);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(rows));
process.stderr.write(`OK -> public/words.json (${rows.length} palabras, ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB)\n`);
