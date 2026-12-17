import type { GymSession } from '../types';
import { supersetBlocks } from '../program';

type Pos = { ex: number; set: number };

/** Orden en que se hacen las series: en orden, salvo las superseries, que alternan sus ejercicios vuelta a vuelta. */
export function setOrder(s: GymSession): Pos[] {
  const blocks = supersetBlocks(s.exercises);
  const out: Pos[] = [];
  for (let e = 0; e < s.exercises.length; e++) {
    const block = blocks.find((b) => b[0] === e);
    if (block) {
      // Primero los calentamientos de cada ejercicio; después se alternan las demás series.
      const idx = (i: number, warm: boolean) => s.exercises[i].sets.map((x, k) => ((x.kind === 'warmup') === warm ? k : -1)).filter((k) => k >= 0);
      for (const i of block) for (const k of idx(i, true)) out.push({ ex: i, set: k });
      const work = block.map((i) => idx(i, false));
      const rounds = Math.max(...work.map((w) => w.length));
      for (let r = 0; r < rounds; r++) block.forEach((i, b) => r < work[b].length && out.push({ ex: i, set: work[b][r] }));
      e = block[block.length - 1];
      continue;
    }
    s.exercises[e].sets.forEach((_, i) => out.push({ ex: e, set: i }));
  }
  return out;
}

const pending = (s: GymSession, p: Pos) => {
  const x = s.exercises[p.ex]?.sets[p.set];
  return !!x && !x.done && !x.skipped;
};

/** Siguiente serie pendiente después de `after` (o la primera, si es null). Si quedó algo atrás sin hacer, se ofrece al final. */
export function nextPending(s: GymSession, after: Pos | null): Pos | null {
  const order = setOrder(s);
  const idx = after ? order.findIndex((p) => p.ex === after.ex && p.set === after.set) : -1;
  for (let i = idx + 1; i < order.length; i++) if (pending(s, order[i])) return order[i];
  for (let i = 0; i <= idx && i < order.length; i++) if (pending(s, order[i])) return order[i];
  return null;
}

export function progress(s: GymSession) {
  const all = s.exercises.flatMap((e) => e.sets);
  return { done: all.filter((x) => x.done || x.skipped).length, total: all.length };
}
