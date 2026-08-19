// Cambia los emojis del banco de vocabulario (lib/banks/vocab.ts) por fotos reales.
// Reusa las fotos ya resueltas en public/words.json y solo busca las que faltan.
//   node scripts/build-vocab-images.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const FILE = path.join(ROOT, "lib", "banks", "vocab.ts");
const UA = "english6m-wordbank/1.0 (offline learning app)";
const PEXELS = process.env.PEXELS_API_KEY || "";
const sleep = ms => new Promise(r => setTimeout(r, ms));

const known = new Map(
  (fs.existsSync(path.join(ROOT, "public", "words.json"))
    ? JSON.parse(fs.readFileSync(path.join(ROOT, "public", "words.json"), "utf8"))
    : []).filter(r => r.img).map(r => [r.w, r.img]));

async function search(word) {
  if (PEXELS) {
    const r = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(word)}&per_page=1&orientation=square`,
      { headers: { Authorization: PEXELS }, signal: AbortSignal.timeout(15000) });
    if (r.ok) return (await r.json()).photos?.[0]?.src?.medium || "";
    return "";
  }
  const url = `https://en.wikipedia.org/w/api.php?action=query&format=json` +
    `&generator=search&gsrsearch=${encodeURIComponent(word)}&gsrlimit=3` +
    `&prop=pageimages&piprop=thumbnail&pithumbsize=400`;
  let r = null;
  for (let i = 0; i < 4; i++) {
    try { r = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) }); } catch { r = null; }
    if (r && r.status !== 429) break;
    await sleep(1000 * (i + 1));
  }
  if (!r || !r.ok) return "";
  const pages = Object.values((await r.json()).query?.pages || {}).sort((a, b) => a.index - b.index);
  for (const p of pages) {
    if (!p.thumbnail?.source) continue;
    const title = p.title.toLowerCase().replace(/\s*\(.*\)$/, "").trim();
    if (title === word || title === word + "s" || title === word + "es") return p.thumbnail.source.replace(/\?.*$/, "");
  }
  return "";
}

const src = fs.readFileSync(FILE, "utf8");
const lines = src.split(/\r?\n/);
const nl = src.includes("\r\n") ? "\r\n" : "\n";
let found = 0, kept = 0;

for (let i = 0; i < lines.length; i++) {
  const m = /\{ en: "([^"]+)".*?img: "([^"]*)"/.exec(lines[i]);
  if (!m) continue;
  const [, en, img] = m;
  if (img.startsWith("http")) { kept++; continue; }          // ya tiene foto
  const head = en.replace(/^(a|an|the) /, "").trim();
  const url = known.get(head) || await search(head) || "";
  if (url) { found++; lines[i] = lines[i].replace(`img: "${img}"`, `img: "${url}"`); }
  else lines[i] = lines[i].replace(`img: "${img}"`, `img: ""`);
  if (!known.has(head)) await sleep(150);
  process.stderr.write(`${head} -> ${url ? "ok" : "sin foto"}\n`);
}

fs.writeFileSync(FILE, lines.join(nl));
console.error(`listo: ${found} fotos nuevas, ${kept} ya estaban`);
