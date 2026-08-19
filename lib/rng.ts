// PRNG con semilla: mismo seed = misma tanda; seed nuevo = ejercicios nuevos.
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export type Rand = () => number;

export const pick = <T,>(r: Rand, arr: readonly T[]): T => arr[Math.floor(r() * arr.length) % arr.length];

export function shuffle<T>(r: Rand, arr: readonly T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Toma n elementos distintos; si n > arr.length repite ciclando barajado. */
export function sample<T>(r: Rand, arr: readonly T[], n: number): T[] {
  if (!arr.length) return [];
  const out: T[] = [];
  while (out.length < n) out.push(...shuffle(r, arr).slice(0, Math.min(n - out.length, arr.length)));
  return out;
}
