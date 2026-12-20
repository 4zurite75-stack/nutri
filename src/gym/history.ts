import type { GymExerciseLog, GymSession, GymSet, ProgramConfig } from './types';
import { epley, recKey, weekInfo, WAVES } from './program';

const SHORT = { acumulacion: 'acumulación', intensificacion: 'intensificación', realizacion: 'AMRAP', descarga: 'descarga', calibracion: 'calibración', progresion: 'sobrecarga progresiva' } as const;
/** «AMRAP · ola de 10s». */
export function phaseText(week: number) {
  const i = weekInfo(week);
  return i.wave == null ? SHORT[i.phase] : `${SHORT[i.phase]} · ola de ${WAVES[i.wave].reps}s`;
}

/* ------------------------------------------------------------------ */
/* «La última vez»: la semana equivalente anterior                       */
/* ------------------------------------------------------------------ */

const hasDone = (e: GymExerciseLog | undefined) => !!e && e.sets.some((x) => x.done && x.kind !== 'warmup');
const findEx = (s: GymSession, e: GymExerciseLog) =>
  s.exercises.find((x) => x.exId === e.exId && recKey(x) === recKey(e)) ?? s.exercises.find((x) => recKey(x) === recKey(e));

export interface PrevRef {
  session: GymSession;
  exercise: GymExerciseLog;
  /** true = semana equivalente (misma fase); false = simplemente la última vez que lo hiciste. */
  exact: boolean;
  label: string;
}

/**
 * Lo que hiciste en este ejercicio la semana equivalente anterior: misma fase de la ola anterior
 * (AMRAP con AMRAP, acumulación con acumulación…). Si no hay (p. ej. en la primera ola), la última vez que lo hiciste.
 */
export function previousFor(sessions: GymSession[], cur: GymSession, ei: number): PrevRef | null {
  const e = cur.exercises[ei];
  if (!e) return null;
  const done = sessions.filter((x) => x.status === 'done' && x.id !== cur.id && x.week <= cur.week);
  const ci = weekInfo(cur.week);
  const at = (w: number) => done.find((x) => x.week === w && x.dayId === cur.dayId && hasDone(findEx(x, e)));
  const ref = (s: GymSession, exact: boolean): PrevRef => ({ session: s, exercise: findEx(s, e)!, exact, label: phaseText(s.week) });
  if (ci.phase !== 'calibracion') {
    // 1) misma fase (y misma semana de acumulación) en una ola anterior
    for (let w = cur.week - 1; w >= 2; w--) {
      const wi = weekInfo(w);
      if (wi.phase === ci.phase && (wi.round ?? 1) === (ci.round ?? 1) && wi.wave !== ci.wave && at(w)) return ref(at(w)!, true);
    }
    // 2) misma fase, la más reciente
    for (let w = cur.week - 1; w >= 2; w--) if (weekInfo(w).phase === ci.phase && at(w)) return ref(at(w)!, true);
  }
  // 3) la última vez que hiciste este ejercicio
  const last = done.filter((x) => hasDone(findEx(x, e))).sort((a, b) => b.startedAt - a.startedAt)[0];
  return last ? ref(last, false) : null;
}

const n = (x: number) => (Math.round(x * 100) / 100).toString().replace('.', ',');
const loadOf = (w: number | null, bw?: boolean) => (w == null ? '—' : !bw ? `${n(w)} kg` : w > 0 ? `+${n(w)} kg` : w === 0 ? 'peso corporal' : `asistida ${n(-w)} kg`);

/** Resumen de las series hechas: «55 kg × 10, 10, 10, 10, 12 · 60 kg × 8». */
export function setsSummary(e: GymExerciseLog): string {
  const groups: { w: number | null; reps: string[] }[] = [];
  for (const st of e.sets) {
    if (!st.done || st.kind === 'warmup' || st.reps == null) continue;
    const r = `${st.reps}${st.kind === 'amrap' || st.kind === 'plus' ? '+' : ''}`;
    const last = groups[groups.length - 1];
    if (last && last.w === st.weight) last.reps.push(r);
    else groups.push({ w: st.weight, reps: [r] });
  }
  return groups.map((g) => `${loadOf(g.w, e.bodyweight)} × ${g.reps.join(', ')}`).join(' · ');
}

export interface LastTime {
  week: number;
  date: number;
  label: string;
  exact: boolean;
  weight: number | null;
  reps: number;
  rir: number | null;
}

const ordinal = (e: GymExerciseLog, si: number) => e.sets.slice(0, si).filter((x) => x.kind === e.sets[si].kind).length;

export function lastTimeFor(sessions: GymSession[], cur: GymSession, ei: number, si: number): LastTime | null {
  const prev = previousFor(sessions, cur, ei);
  if (!prev) return null;
  const e = cur.exercises[ei];
  const kind = e.sets[si].kind;
  // En la semana equivalente se compara serie con serie del mismo tipo; si no, con la mejor serie de trabajo.
  const same = prev.exercise.sets.filter((x) => x.kind === kind && x.done && x.reps != null);
  const work = prev.exercise.sets.filter((x) => x.kind !== 'warmup' && x.done && x.reps != null);
  const pick = same[ordinal(e, si)] ?? same[same.length - 1] ?? (kind === 'warmup' ? undefined : work[Math.min(ordinal(e, si), work.length - 1)]);
  if (!pick) return null;
  return { week: prev.session.week, date: prev.session.startedAt, label: prev.label, exact: prev.exact, weight: pick.weight, reps: pick.reps!, rir: pick.rir };
}

/* ------------------------------------------------------------------ */
/* Récords: mejor 1RM estimado por ejercicio                            */
/* ------------------------------------------------------------------ */

const COUNTS = new Set(['top', 'plus', 'amrap', 'backoff', 'work', 'acc']);

/** 1RM estimado de una serie (Epley con reps + reserva). null si la serie no sirve para estimarlo. */
export function setE1RM(e: GymExerciseLog, st: GymSet, cfg: ProgramConfig): number | null {
  if (!st.done || st.reps == null || st.reps <= 0 || st.weight == null || !COUNTS.has(st.kind)) return null;
  const load = (e.bodyweight ? cfg.bodyWeight : 0) + st.weight;
  if (load <= 0) return null;
  const rir =
    st.rir ?? (st.kind === 'top' ? 2 : st.kind === 'amrap' || st.kind === 'plus' ? 1 : parseInt(String(st.targetRir ?? '2'), 10) || 2);
  return epley(load, st.reps, rir);
}

export interface PR {
  key: string;
  name: string;
  value: number;
  weight: number;
  reps: number;
  bodyweight: boolean;
  date: number;
  week: number;
}

/** Mejor marca de cada ejercicio (clave: exKey) en las sesiones dadas. */
export function records(sessions: GymSession[], cfg: ProgramConfig, skipId?: string): Map<string, PR> {
  const best = new Map<string, PR>();
  for (const s of sessions) {
    if (s.id === skipId) continue;
    for (const e of s.exercises)
      for (const st of e.sets) {
        const v = setE1RM(e, st, cfg);
        if (v == null) continue;
        const key = recKey(e);
        const cur = best.get(key);
        if (!cur || v > cur.value)
          best.set(key, { key, name: e.name, value: v, weight: st.weight!, reps: st.reps!, bodyweight: !!e.bodyweight, date: st.doneAt ?? s.startedAt, week: s.week });
      }
  }
  return best;
}

/** Mejor 1RM estimado de cada sesión para un ejercicio (por su clave), de la más antigua a la más reciente. */
export function e1rmSeries(sessions: GymSession[], key: string, cfg: ProgramConfig): { t: number; week: number; value: number; desc: string }[] {
  const out: { t: number; week: number; value: number; desc: string }[] = [];
  for (const s of sessions.filter((x) => x.status === 'done').sort((a, b) => a.startedAt - b.startedAt)) {
    let best: { value: number; desc: string } | null = null;
    for (const e of s.exercises) {
      if (recKey(e) !== key) continue;
      for (const st of e.sets) {
        const v = setE1RM(e, st, cfg);
        if (v != null && (!best || v > best.value)) best = { value: v, desc: `${st.weight} kg × ${st.reps}`.replace('.', ',') };
      }
    }
    if (best) out.push({ t: s.startedAt, week: s.week, ...best });
  }
  return out;
}

/** 1RM estimado más reciente de un ejercicio (o el manual, si aún no hay datos). */
export function latestE1RM(sessions: GymSession[], key: string, cfg: ProgramConfig): number | null {
  const ser = e1rmSeries(sessions, key, cfg);
  if (ser.length) return ser[ser.length - 1].value;
  const m = cfg.manual1RM?.[key];
  return m && m > 0 ? m : null;
}
