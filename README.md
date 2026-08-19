# English 6M — inglés de A1 a C2 en 6 meses

App Next.js + Tailwind. Todo en español + inglés. La fonética está escrita **como se lee en español**
(no en símbolos IPA) y cada audio se puede escuchar en inglés y en español.

```bash
npm run dev        # http://localhost:3000
npm run selftest   # valida los ~6.000 ejercicios generados (24 módulos × 6 semillas)
npm run words      # rearma public/words.json (fonética, traducción y fotos de las 2000 palabras)
npm run build
```

## Cómo está armado

| Carpeta | Qué hay |
|---|---|
| `lib/banks/` | Los datos: vocabulario con foto real, verbos, errores típicos de hispanohablantes, oraciones, audios y textos de lectura |
| `lib/generators.ts` | Convierte esos bancos en ejercicios con azar sembrado (`seed`). Cambiar el seed = tanda nueva |
| `lib/curriculum.ts` | Los 24 módulos: nivel, objetivo, qué generadores usa la práctica y qué usa el examen |
| `lib/content/` | La teoría de cada módulo (explicación ES + EN + tablas + errores típicos) |
| `lib/ipa.ts` | IPA aproximada (RP) de las oraciones generadas |
| `lib/phon.ts` | Pasa esa IPA a fonética escrita en español (`ápal`, `uóter`, `jáus`) |
| `lib/wordex.ts` | Ejercicios armados con las 2000 palabras (foto, audio, definición, traducción) |
| `scripts/` | Armado del banco de palabras: lista, traducciones a mano, descarga de fonética y fotos |
| `components/Icon.tsx` | Los íconos SVG (la app no usa emojis) |
| `components/` | Motor de ejercicios (5 tipos), lecciones, sesión de práctica/examen |

## Tipos de ejercicio

`mcq` opción múltiple · `fill` completar/escribir · `correct` corregir la oración mal escrita ·
`order` arrastrar palabras · `match` unir con arrastre.
Encima de eso, cada ejercicio puede llevar **imagen** (foto real), **audio** (voz del navegador) y
**texto oculto hasta corregir** (listening y dictado).

## Reglas del sistema

- Para desbloquear el módulo N hay que aprobar el examen del N-1 con **80%**.
- El progreso se guarda en `localStorage` (botón ⟳ en el header lo borra).
- El audio usa `speechSynthesis` del navegador: sin archivos, sin internet. Chrome o Edge dan la mejor voz.
- Los sonidos de acierto/error se generan con WebAudio (se apagan con el botón de sonido del header).

## Las 2000 palabras (`/palabras`)

Dos tandas de 1000: las más importantes y las que siguen. Cada palabra muestra **foto + palabra en
inglés + cómo se pronuncia**, con la traducción tapada a propósito para no traducir mentalmente.
El banco vive en `public/words.json` y se arma con `npm run words`:

| Dato | De dónde sale |
|---|---|
| Lista de palabras | `scripts/wordlist.txt` (tanda 1) y `scripts/wordlist2.txt` (tanda 2) |
| Fonética | [ipa-dict](https://github.com/open-dict-data/ipa-dict), pasada a español por `lib/phon.ts` |
| Traducción y definición | FreeDict eng-spa, con `scripts/overrides.json` a mano para las palabras núcleo |
| Fotos | Wikipedia. Con `PEXELS_API_KEY` en el entorno las baja de Pexels (mejor calidad) |

## Ampliar contenido

Agregar entradas a los archivos de `lib/banks/` multiplica los ejercicios sin tocar código:
cada verbo nuevo genera decenas de conjugaciones, cada error típico genera ejercicios de corrección
y de "encontrá la oración mal escrita". Si aparece vocabulario nuevo, sumá sus palabras al
diccionario de `lib/ipa.ts` para que la fonética generada lo cubra.
