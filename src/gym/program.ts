import type { DayDef, DayId, ExerciseDef, GymExerciseLog, GymSession, GymSet, LiftId, ProgramConfig, SetKind } from './types';

/* ------------------------------------------------------------------ */
/* Rutina (hoja «Rutina» del Excel)                                     */
/* ------------------------------------------------------------------ */

const ex = (d: Omit<ExerciseDef, 'id'> & { id: string }): ExerciseDef => d;

export const DAYS: DayDef[] = [
  {
    id: 'd1',
    name: 'Día 1 – Torso',
    short: 'Torso',
    offset: 0,
    exercises: [
      ex({ id: 'd1-inclinado', name: 'Press inclinado', kind: 'main', sets: 4, repMin: 6, repMax: 8, rir: '1–2', restSec: 150, inc: 2.5, muscles: { pecho: 1, deltAnt: 0.5, triceps: 0.5 } }),
      ex({ id: 'd1-jalon', name: 'Jalón al pecho', kind: 'acc', sets: 4, repMin: 6, repMax: 8, rir: '1–2', restSec: 60, inc: 2.5, superset: 'A', muscles: { dorsal: 1, espaldaAlta: 0.5, biceps: 0.5 } }),
      ex({ id: 'd1-pressmaq', name: 'Press en máquina', kind: 'acc', sets: 3, repMin: 10, repMax: 12, rir: '1–2', restSec: 60, inc: 2.5, superset: 'A', muscles: { pecho: 1, deltAnt: 0.5, triceps: 0.5 } }),
      ex({ id: 'd1-laterales', name: 'Elevaciones laterales', kind: 'acc', sets: 3, repMin: 8, repMax: 10, rir: '0–1', restSec: 60, inc: 1, superset: 'B', muscles: { deltLat: 1 } }),
      ex({ id: 'd1-remoalto', name: 'Remo alto', kind: 'acc', sets: 3, repMin: 6, repMax: 8, rir: '1–2', restSec: 60, inc: 2.5, superset: 'B', muscles: { espaldaAlta: 1, dorsal: 0.5, deltPost: 0.5, biceps: 0.5 } }),
      ex({ id: 'd1-biceps', name: 'Curl de bíceps', kind: 'acc', sets: 3, repMin: 8, repMax: 10, rir: '0–1', restSec: 60, inc: 1, superset: 'C', muscles: { biceps: 1 } }),
      ex({ id: 'd1-triceps', name: 'Extensión de tríceps', kind: 'acc', sets: 3, repMin: 8, repMax: 10, rir: '0–1', restSec: 60, inc: 2.5, superset: 'C', muscles: { triceps: 1 } }),
    ],
  },
  {
    id: 'd2',
    name: 'Día 2 – Pierna',
    short: 'Pierna',
    offset: 2,
    exercises: [
      ex({ id: 'd2-sentadilla', name: 'Patrón de sentadilla', kind: 'main', sets: 4, repMin: 6, repMax: 8, rir: '1–2', restSec: 150, inc: 2.5, barbell: true, muscles: { cuadriceps: 1, gluteo: 0.5, erectores: 0.5 } }),
      ex({ id: 'd2-rumano', name: 'Peso muerto rumano', kind: 'acc', sets: 4, repMin: 6, repMax: 8, rir: '1–2', restSec: 60, inc: 2.5, barbell: true, superset: 'A', muscles: { isquios: 1, erectores: 1, gluteo: 0.5 } }),
      ex({ id: 'd2-gemelos', name: 'Gemelos', kind: 'acc', sets: 4, repMin: 8, repMax: 10, rir: '0–1', restSec: 60, inc: 5, superset: 'A', muscles: { gemelos: 1 } }),
      ex({ id: 'd2-hipthrust', name: 'Hip thrust', kind: 'acc', sets: 3, repMin: 8, repMax: 10, rir: '1–2', restSec: 60, inc: 5, superset: 'B', muscles: { gluteo: 1, isquios: 0.5 } }),
      ex({ id: 'd2-biceps', name: 'Curl de bíceps', kind: 'acc', sets: 3, repMin: 8, repMax: 10, rir: '0–1', restSec: 60, inc: 1, superset: 'B', muscles: { biceps: 1 } }),
      ex({ id: 'd2-extcuad', name: 'Extensiones de cuádriceps', kind: 'acc', sets: 3, repMin: 6, repMax: 8, rir: '0–1', restSec: 60, inc: 2.5, superset: 'C', muscles: { cuadriceps: 1 } }),
      ex({ id: 'd2-femoral', name: 'Curl femoral', kind: 'acc', sets: 3, repMin: 6, repMax: 8, rir: '0–1', restSec: 60, inc: 2.5, superset: 'C', muscles: { isquios: 1 } }),
    ],
  },
  {
    id: 'd3',
    name: 'Día 3 – Full Body',
    short: 'Full Body',
    offset: 4,
    exercises: [
      ex({ id: 'd3-inclinado', name: 'Press inclinado', kind: 'main', sets: 4, repMin: 6, repMax: 8, rir: '1–2', restSec: 150, inc: 2.5, muscles: { pecho: 1, deltAnt: 0.5, triceps: 0.5 } }),
      ex({ id: 'd3-jalon', name: 'Jalón al pecho', kind: 'acc', sets: 4, repMin: 6, repMax: 8, rir: '1–2', restSec: 60, inc: 2.5, superset: 'A', muscles: { dorsal: 1, espaldaAlta: 0.5, biceps: 0.5 } }),
      ex({ id: 'd3-pressmaq', name: 'Press en máquina', kind: 'acc', sets: 3, repMin: 10, repMax: 12, rir: '1–2', restSec: 60, inc: 2.5, superset: 'A', muscles: { pecho: 1, deltAnt: 0.5, triceps: 0.5 } }),
      ex({ id: 'd3-remoalto', name: 'Remo alto', kind: 'acc', sets: 3, repMin: 6, repMax: 8, rir: '1–2', restSec: 60, inc: 2.5, superset: 'B', muscles: { espaldaAlta: 1, dorsal: 0.5, deltPost: 0.5, biceps: 0.5 } }),
      ex({ id: 'd3-triceps', name: 'Extensión de tríceps', kind: 'acc', sets: 3, repMin: 8, repMax: 10, rir: '0–1', restSec: 60, inc: 2.5, superset: 'B', muscles: { triceps: 1 } }),
      ex({ id: 'd3-extcuad', name: 'Extensiones de cuádriceps', kind: 'acc', sets: 3, repMin: 6, repMax: 8, rir: '0–1', restSec: 60, inc: 2.5, superset: 'C', muscles: { cuadriceps: 1 } }),
      ex({ id: 'd3-femoral', name: 'Curl femoral', kind: 'acc', sets: 3, repMin: 6, repMax: 8, rir: '0–1', restSec: 60, inc: 2.5, superset: 'C', muscles: { isquios: 1 } }),
    ],
  },
];

export const DAY = (id: DayId) => DAYS.find((d) => d.id === id)!;
export const exDef = (exId: string) => DAYS.flatMap((d) => d.exercises).find((e) => e.id === exId);

/** Alternativas para cambiar un ejercicio en plena sesión. bw = con el peso corporal (se apunta el lastre). */
export const ALTS: Record<string, { name: string; bw?: boolean }[]> = {
  'd1-inclinado': [{ name: 'Press inclinado con mancuernas' }, { name: 'Press inclinado en máquina' }, { name: 'Press inclinado en multipower' }],
  'd3-inclinado': [{ name: 'Press inclinado con mancuernas' }, { name: 'Press inclinado en máquina' }, { name: 'Press inclinado en multipower' }],
  'd1-jalon': [{ name: 'Jalón con agarre neutro' }, { name: 'Dominadas', bw: true }, { name: 'Jalón en máquina' }],
  'd3-jalon': [{ name: 'Jalón con agarre neutro' }, { name: 'Dominadas', bw: true }, { name: 'Jalón en máquina' }],
  'd1-pressmaq': [{ name: 'Press plano con mancuernas' }, { name: 'Press banca' }, { name: 'Pec deck' }],
  'd3-pressmaq': [{ name: 'Press plano con mancuernas' }, { name: 'Press banca' }, { name: 'Pec deck' }],
  'd1-laterales': [{ name: 'Elevaciones laterales en polea' }, { name: 'Elevaciones laterales en máquina' }],
  'd1-remoalto': [{ name: 'Remo en T' }, { name: 'Remo en máquina' }, { name: 'Remo con barra' }],
  'd3-remoalto': [{ name: 'Remo en T' }, { name: 'Remo en máquina' }, { name: 'Remo con barra' }],
  'd1-biceps': [{ name: 'Curl con barra' }, { name: 'Curl con mancuernas' }, { name: 'Curl en polea' }],
  'd2-biceps': [{ name: 'Curl con barra' }, { name: 'Curl con mancuernas' }, { name: 'Curl en polea' }],
  'd1-triceps': [{ name: 'Extensión de tríceps en polea' }, { name: 'Press francés' }, { name: 'Extensión por encima de la cabeza' }],
  'd3-triceps': [{ name: 'Extensión de tríceps en polea' }, { name: 'Press francés' }, { name: 'Extensión por encima de la cabeza' }],
  'd2-sentadilla': [{ name: 'Sentadilla en multipower' }, { name: 'Sentadilla hack' }, { name: 'Sentadilla pendular' }, { name: 'Prensa' }],
  'd2-rumano': [{ name: 'Peso muerto rumano con mancuernas' }, { name: 'Peso muerto rumano en multipower' }],
  'd2-gemelos': [{ name: 'Gemelos en prensa' }, { name: 'Gemelos sentado' }, { name: 'Gemelos de pie' }],
  'd2-hipthrust': [{ name: 'Hip thrust en máquina' }, { name: 'Puente de glúteo' }],
  'd2-extcuad': [{ name: 'Prensa' }, { name: 'Sentadilla hack' }],
  'd3-extcuad': [{ name: 'Prensa' }, { name: 'Sentadilla hack' }],
  'd2-femoral': [{ name: 'Curl femoral tumbado' }, { name: 'Curl femoral sentado' }],
  'd3-femoral': [{ name: 'Curl femoral tumbado' }, { name: 'Curl femoral sentado' }],
};

/** Ejercicios que son el mismo en días distintos (comparten notas y récords). */
const SAME_AS: Record<string, string> = {
  'd1-inclinado': 'd3-inclinado',
  'd3-jalon': 'd1-jalon',
  'd3-pressmaq': 'd1-pressmaq',
  'd1-pecdeck': 'd3-aperturas',
  'd3-remoalto': 'd1-remoalto',
  'd1-biceps': 'd3-biceps',
  'd2-biceps': 'd3-biceps',
  'd3-triceps': 'd1-triceps',
  'd3-extcuad': 'd2-extcuad',
  'd3-femoral': 'd2-femoral',
  'd3-laterales': 'd1-laterales',
  'd3-facepull': 'd1-facepull',
  'd3-pecinv': 'd1-pecinv',
};

/** Ejercicios de fuerza que se siguen en Hoy, Programa, Progreso y el informe (clave de exKey). */
export const KEY_EXERCISES: { key: string; name: string; short: string }[] = [
  { key: 'd3-inclinado', name: 'Press inclinado', short: 'P. inclinado' },
  { key: 'd2-sentadilla', name: 'Patrón de sentadilla', short: 'Sentadilla' },
  { key: 'd1-jalon', name: 'Jalón al pecho', short: 'Jalón' },
  { key: 'd2-rumano', name: 'Peso muerto rumano', short: 'P. rumano' },
  { key: 'd2-hipthrust', name: 'Hip thrust', short: 'Hip thrust' },
  { key: 'd1-remoalto', name: 'Remo alto', short: 'Remo alto' },
];
export const exKey = (exId: string) => SAME_AS[exId] ?? exId;
/** Clave para notas, récords y «la última vez»: un ejercicio sustituido va por su propio nombre. */
export const recKey = (e: { exId: string; name: string; swap?: unknown }) => (e.swap ? `alt:${e.name}` : exKey(e.exId));

/** Cambia el ejercicio `e` por `name` (o lo devuelve al original). Las series ya hechas no se tocan. */
export function swapExercise(e: GymExerciseLog, name: string, bw?: boolean) {
  if (e.swap) {
    // Primero se deshace el cambio anterior.
    const prev = e.swap;
    e.name = prev.from;
    e.bodyweight = prev.bodyweight;
    e.barbell = prev.barbell;
    e.sets.forEach((st, i) => {
      if (!st.done && !st.skipped) st.targetWeight = prev.targets[i] ?? st.targetWeight;
    });
    delete e.swap;
  }
  if (name === e.name) return;
  const targets = e.sets.map((st) => st.targetWeight);
  e.swap = { from: e.name, bodyweight: e.bodyweight, barbell: e.barbell, targets };
  e.name = name;
  const nextBw = !!bw;
  const changedKind = !!e.bodyweight !== nextBw;
  e.bodyweight = nextBw || undefined;
  e.barbell = /barra|multipower/i.test(name) && !/mancuern/i.test(name) ? e.barbell : false;
  for (const st of e.sets) {
    if (st.done || st.skipped) continue;
    // Con otro ejercicio la carga calculada es solo orientativa: se apunta la que uses.
    if (st.kind !== 'warmup' && st.kind !== 'deload') st.ask = { ...st.ask, weight: true };
    if (changedKind || /mancuern|máquina|polea|prensa|hack|pendular|jalón|hiperext/i.test(name)) st.targetWeight = null;
  }
}

/** Pone a las sesiones guardadas los nombres actuales de los ejercicios. Devuelve true si cambió algo. */
export function syncNames(s: GymSession): boolean {
  let changed = false;
  for (const e of s.exercises) {
    const d = exDef(e.exId);
    if (d && d.name !== e.name) {
      e.name = d.name;
      changed = true;
    }
  }
  return changed;
}
export const LIFTS: { id: LiftId; name: string; short: string }[] = [
  { id: 'banca', name: 'Press banca', short: 'Banca' },
  { id: 'jalon', name: 'Jalón al pecho', short: 'Jalón' },
  { id: 'militar', name: 'Press militar', short: 'Militar' },
  { id: 'remoT', name: 'Remo en T', short: 'Remo T' },
  { id: 'sentadilla', name: 'Sentadilla', short: 'Sentadilla' },
  { id: 'rumano', name: 'Peso muerto rumano', short: 'P. rumano' },
];
/** Ejercicios principales del programa anterior por olas (semanas 1–4): se mantienen para leer el historial. */
const LEGACY_LIFTS: Record<LiftId, { id: string; inc: number; bodyweight?: boolean }> = {
  banca: { id: 'd1-banca', inc: 1 },
  dominadas: { id: 'd1-dominadas', inc: 1, bodyweight: true },
  jalon: { id: 'd1-jalon', inc: 1 },
  militar: { id: 'd1-militar', inc: 1 },
  remoT: { id: 'd1-remoT', inc: 1 },
  sentadilla: { id: 'd2-sentadilla', inc: 2 },
  rumano: { id: 'd2-rumano', inc: 2 },
};
export const liftDef = (lift: LiftId) => LEGACY_LIFTS[lift];

/* ------------------------------------------------------------------ */
/* Periodización por olas (hoja «Sesiones»)                             */
/* ------------------------------------------------------------------ */

export const TOTAL_WEEKS = 17;

export type Phase = 'calibracion' | 'acumulacion' | 'intensificacion' | 'realizacion' | 'descarga' | 'progresion';
export const PHASE_LABEL: Record<Phase, string> = {
  calibracion: 'Calibración',
  acumulacion: 'Acumulación',
  intensificacion: 'Intensificación',
  realizacion: 'Realización (AMRAP)',
  descarga: 'Descarga',
  progresion: 'Sobrecarga progresiva',
};

type Step = [reps: number, pct: number];
interface Wave {
  reps: number;
  acc: { n: number; pct: number };
  int: { approach: Step[]; n: number; pct: number };
  real: { ramp: Step[]; pct: number };
}

export const WAVES: Wave[] = [
  { reps: 10, acc: { n: 4, pct: 0.6 }, int: { approach: [[5, 0.55], [5, 0.625]], n: 2, pct: 0.675 }, real: { ramp: [[5, 0.5], [3, 0.6], [1, 0.7]], pct: 0.75 } },
  { reps: 8, acc: { n: 4, pct: 0.65 }, int: { approach: [[3, 0.6], [3, 0.675]], n: 2, pct: 0.725 }, real: { ramp: [[5, 0.5], [3, 0.6], [2, 0.7], [1, 0.75]], pct: 0.8 } },
  // Siempre entre 6 y 12 reps: las olas de 5s y 3s pasan a 7s y 6s (misma intensidad, más reps).
  { reps: 7, acc: { n: 4, pct: 0.7 }, int: { approach: [[3, 0.65], [3, 0.725]], n: 3, pct: 0.775 }, real: { ramp: [[5, 0.5], [3, 0.6], [2, 0.7], [1, 0.8]], pct: 0.85 } },
  { reps: 6, acc: { n: 5, pct: 0.75 }, int: { approach: [[2, 0.7], [2, 0.775]], n: 3, pct: 0.825 }, real: { ramp: [[5, 0.5], [3, 0.6], [2, 0.7], [1, 0.8], [1, 0.85]], pct: 0.9 } },
];

/** Rango de repeticiones de todas las series de trabajo. */
export const MIN_REPS = 6;
export const MAX_REPS = 12;

export interface WeekInfo {
  week: number;
  wave: number | null; // 0..3
  phase: Phase;
  /** 2 = segunda semana de acumulación de la ola. */
  round?: number;
  label: string; // "Ola 10s · Acumulación"
}

type Slot = [wave: number | null, phase: Phase, round?: number];
/**
 * Calendario del ciclo (semana 1 = calibración). Semanas 2–4: ola de 10s del programa anterior (ya hechas).
 * Desde la 5: mismos ejercicios cada semana con sobrecarga progresiva y descarga en las semanas 9 y 17.
 */
const SCHEDULE: Slot[] = [
  [0, 'acumulacion'], [0, 'intensificacion'], [0, 'realizacion'], // 2–4
  [null, 'progresion'], [null, 'progresion'], [null, 'progresion'], [null, 'progresion'], // 5–8
  [null, 'descarga'], // 9
  [null, 'progresion'], [null, 'progresion'], [null, 'progresion'], [null, 'progresion'], [null, 'progresion'], [null, 'progresion'], [null, 'progresion'], // 10–16
  [null, 'descarga'], // 17
];

export function weekInfo(week: number): WeekInfo {
  if (week <= 1) return { week: 1, wave: null, phase: 'calibracion', label: 'Calibración' };
  const [wave, phase, round] = SCHEDULE[Math.min(SCHEDULE.length, week - 1) - 1];
  const label =
    phase === 'descarga' ? 'Semana de descarga' : phase === 'progresion' ? 'Sobrecarga progresiva' : `Ola de ${WAVES[wave!].reps}s · ${PHASE_LABEL[phase]}${round ? ` ${round}` : ''}`;
  return { week, wave, phase, round, label };
}

/** Semana de realización (AMRAP) de cada ola: 4, 8, 12 y 16. */
export const realizationWeek = (wave: number) => SCHEDULE.findIndex(([w, p]) => w === wave && p === 'realizacion') + 2;

/* ------------------------------------------------------------------ */
/* Calendario fijo (lunes, miércoles y viernes)                         */
/* ------------------------------------------------------------------ */

const toTs = (iso: string) => new Date(iso + 'T12:00:00').getTime();
export function addDaysIso(iso: string, n: number): string {
  const d = new Date(iso + 'T12:00:00');
  d.setDate(d.getDate() + n);
  const p = (x: number) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Máximo de días que se puede mover una sesión respecto a su día original. */
export const MAX_MOVE = 6;
export const moveKey = (week: number, day: DayId) => `${week}-${day}`;

/** Fecha original de la sesión en el calendario fijo. */
export const baseDate = (cfg: ProgramConfig, week: number, day: DayId) => addDaysIso(cfg.startDate, (week - 1) * 7 + DAY(day).offset);

/** Fecha de la sesión, teniendo en cuenta si la has cambiado de día. */
export const sessionDate = (cfg: ProgramConfig, week: number, day: DayId) => cfg.moved?.[moveKey(week, day)] ?? baseDate(cfg, week, day);

/** Sesiones que tocan una fecha (puede haber más de una si has juntado dos). */
export function sessionsOn(cfg: ProgramConfig, date: string): { week: number; day: DayId }[] {
  const w0 = weekOn(cfg, date);
  const out: { week: number; day: DayId }[] = [];
  for (let w = w0 - 1; w <= w0 + 1; w++) {
    if (w < 1 || w > TOTAL_WEEKS) continue;
    for (const d of DAYS) if (sessionDate(cfg, w, d.id) === date) out.push({ week: w, day: d.id });
  }
  return out;
}

/** Qué sesión toca una fecha (null si es día de descanso o fuera del programa). */
export const scheduledOn = (cfg: ProgramConfig, date: string) => sessionsOn(cfg, date)[0] ?? null;

/** Devuelve la configuración con la sesión movida a `date` (o a su día original). */
export function withMove(cfg: ProgramConfig, week: number, day: DayId, date: string): ProgramConfig {
  const moved = { ...(cfg.moved ?? {}) };
  if (date === baseDate(cfg, week, day)) delete moved[moveKey(week, day)];
  else moved[moveKey(week, day)] = date;
  return { ...cfg, moved };
}

/** Semana del programa en una fecha (1..17), aunque sea día de descanso. */
export function weekOn(cfg: ProgramConfig, date: string): number {
  const diff = Math.floor((toTs(date) - toTs(cfg.startDate)) / 86400000);
  return Math.floor(diff / 7) + 1;
}

/** Lunes de la semana de una fecha. */
export function mondayOf(iso: string): string {
  const d = new Date(iso + 'T12:00:00');
  return addDaysIso(iso, -((d.getDay() + 6) % 7));
}

/* ------------------------------------------------------------------ */
/* Cálculos (hoja «Progresión»)                                          */
/* ------------------------------------------------------------------ */

export const roundTo = (n: number, step: number) => Math.round(n / step) * step;

/** 1RM estimado con Epley usando reps + reps en reserva. */
export const epley = (load: number, reps: number, rir: number) => Math.round(load * (1 + (reps + rir) / 30) * 10) / 10;

const doneSessions = (sessions: GymSession[]) => sessions.filter((s) => s.status === 'done' || s.status === 'active');

function findSet(sessions: GymSession[], lift: LiftId, kind: SetKind, week?: number): { s: GymSet; session: GymSession } | null {
  const list = doneSessions(sessions)
    .filter((s) => week == null || s.week === week)
    .sort((a, b) => a.week - b.week || a.startedAt - b.startedAt);
  for (const session of list) {
    for (const e of session.exercises) {
      if (e.lift !== lift || e.swap) continue;
      const s = e.sets.find((x) => x.kind === kind && x.done && x.reps != null && x.weight != null);
      if (s) return { s, session };
    }
  }
  return null;
}

export interface OneRM {
  value: number;
  source: 'manual' | 'calibracion';
  /** Serie con la que se calculó. */
  from?: { weight: number; reps: number; rir: number; week: number };
}

export function oneRM(lift: LiftId, sessions: GymSession[], cfg: ProgramConfig): OneRM | null {
  const manual = cfg.manual1RM[lift];
  if (manual && manual > 0) return { value: manual, source: 'manual' };
  const top = findSet(sessions, lift, 'top');
  if (!top) return null;
  const { weight, reps, rir } = top.s;
  const load = (liftDef(lift).bodyweight ? cfg.bodyWeight : 0) + (weight ?? 0);
  return { value: epley(load, reps ?? 0, rir ?? 2), source: 'calibracion', from: { weight: weight ?? 0, reps: reps ?? 0, rir: rir ?? 2, week: top.session.week } };
}

export const amrapReps = (lift: LiftId, sessions: GymSession[], wave: number): number | null =>
  findSet(sessions, lift, 'amrap', realizationWeek(wave))?.s.reps ?? null;

/**
 * Reps del AMRAP pasadas a la carga estándar de la ola (si se hizo con otro peso, p. ej. para no pasar de 12 reps):
 * mismo 1RM estimado → reps equivalentes. Con la carga estándar son las reps tal cual.
 */
function amrapEquivalent(lift: LiftId, sessions: GymSession[], wave: number, tm: number, cfg: ProgramConfig): number | null {
  const f = findSet(sessions, lift, 'amrap', realizationWeek(wave));
  if (!f || f.s.reps == null) return null;
  const std = loadFor(lift, tm, WAVES[wave].real.pct, cfg);
  if (f.s.weight == null || Math.abs(f.s.weight - std) < 0.01) return f.s.reps;
  const bw = liftDef(lift).bodyweight ? cfg.bodyWeight : 0;
  const e1 = (bw + f.s.weight) * (1 + (f.s.reps + 1) / 30);
  return maxReps(e1, bw + std) - 1;
}

/** Training Max de cada ola: 90 % del 1RM y, tras cada AMRAP, + reps extra × incremento (máx. 10). */
export function trainingMaxes(lift: LiftId, sessions: GymSession[], cfg: ProgramConfig): (number | null)[] {
  const rm = oneRM(lift, sessions, cfg);
  if (!rm) return [null, null, null, null, null];
  const inc = liftDef(lift).inc;
  const out: number[] = [roundTo(rm.value * cfg.tmPct, cfg.rounding)];
  for (let w = 0; w < 4; w++) {
    const reps = amrapEquivalent(lift, sessions, w, out[w], cfg);
    const extra = reps == null ? 0 : Math.max(0, Math.min(reps - WAVES[w].reps, 10));
    out.push(Math.round((out[w] + extra * inc) * 10) / 10);
  }
  return out; // [ola 10s, ola 8s, ola 5s, ola 3s, siguiente ciclo]
}

/** Carga a poner en la barra (o lastre en dominadas) para un % del TM. */
export function loadFor(lift: LiftId, tm: number, pct: number, cfg: ProgramConfig): number {
  if (liftDef(lift).bodyweight) return roundTo(pct * tm - cfg.bodyWeight, cfg.rounding);
  return roundTo(pct * tm, cfg.rounding);
}

/** Series de trabajo de las que se puede sacar peso y 1RM (sin calentamientos ni aproximaciones). */
const WORKING = new Set<SetKind>(['acc', 'work', 'plus', 'amrap', 'top', 'backoff']);
/** RIR con el que se hizo una serie: el apuntado o, si no, el que se pedía. null si no es fiable («5+»). */
function setRir(x: GymSet): number | null {
  if (x.rir != null) return x.rir;
  if (x.kind === 'top') return 2;
  if (x.kind === 'amrap' || x.kind === 'plus') return 1;
  const t = String(x.targetRir ?? '');
  if (!t || t.includes('+')) return null;
  const n = parseInt(t.split(/[–-]/)[0], 10);
  return Number.isNaN(n) ? null : n;
}

/** Última vez que hiciste este ejercicio (cualquier día con la misma clave), sin contar descargas ni cambios de ejercicio. */
function lastDone(def: ExerciseDef, sessions: GymSession[]): GymExerciseLog | null {
  const prev = sessions
    .filter((s) => s.status === 'done' && weekInfo(s.week).phase !== 'descarga')
    .sort((a, b) => b.startedAt - a.startedAt);
  for (const s of prev) {
    const e = s.exercises.find((x) => exKey(x.exId) === exKey(def.id) && !x.swap && x.sets.some((y) => WORKING.has(y.kind) && y.done && y.weight != null && (y.reps ?? 0) > 0));
    if (e) return e;
  }
  return null;
}

/** Peso de partida: el más alto que usaste la última vez en sus series de trabajo. */
export function accessoryTarget(def: ExerciseDef, _week: number, sessions: GymSession[]): { weight: number } | null {
  const e = lastDone(def, sessions);
  if (!e) return null;
  const ws = e.sets.filter((x) => WORKING.has(x.kind) && x.done && x.weight != null).map((x) => x.weight!);
  return ws.length ? { weight: Math.max(...ws) } : null;
}

/* ------------------------------------------------------------------ */
/* Construcción de la sesión                                            */
/* ------------------------------------------------------------------ */

let seq = 0;
const sid = () => `s${Date.now().toString(36)}${(seq++).toString(36)}`;

function mk(kind: SetKind, p: Partial<GymSet> & { restSec: number }): GymSet {
  const ask = p.ask ?? {
    weight: kind !== 'warmup',
    reps: kind !== 'warmup' && kind !== 'approach' && kind !== 'deload',
    rir: kind === 'top',
  };
  return {
    id: sid(),
    kind,
    targetWeight: p.targetWeight ?? null,
    targetReps: p.targetReps ?? null,
    targetRepsMax: p.targetRepsMax,
    targetRir: p.targetRir,
    ask,
    derive: p.derive,
    weight: null,
    reps: null,
    rir: null,
    done: false,
    restSec: p.restSec,
  };
}

export function fmtLoad(kg: number | null, bodyweight?: boolean): string {
  if (kg == null) return '';
  const n = (x: number) => (Math.round(x * 100) / 100).toString().replace('.', ',');
  if (!bodyweight) return `${n(kg)} kg`;
  if (kg > 0) return `+${n(kg)} kg de lastre`;
  if (kg === 0) return 'peso corporal';
  return `asistida ${n(-kg)} kg`;
}

/** «a 60 kg», «con +5 kg de lastre», «a peso corporal», «asistidas con 10 kg». */
export function loadPhrase(kg: number, bodyweight?: boolean): string {
  const n = (x: number) => (Math.round(x * 100) / 100).toString().replace('.', ',');
  if (!bodyweight) return `a ${n(kg)} kg`;
  if (kg > 0) return `con +${n(kg)} kg de lastre`;
  if (kg === 0) return 'a peso corporal';
  return `asistidas con ${n(-kg)} kg`;
}

/** Calentamiento con la barra antes de las series de trabajo (solo ejercicios con barra). */
function warmups(def: ExerciseDef, first: number, cfg: ProgramConfig): GymSet[] {
  if (!def.barbell || first < cfg.barWeight + 15) return [];
  const out: GymSet[] = [];
  const steps: [number, number][] = [
    [0, 10],
    [0.5, 5],
    [0.75, 3],
  ];
  let last = -1;
  for (const [pct, reps] of steps) {
    const w = pct === 0 ? cfg.barWeight : Math.max(cfg.barWeight, roundTo(first * pct, cfg.rounding));
    if (w <= last || w >= first) continue;
    out.push(mk('warmup', { targetWeight: w, targetReps: reps, restSec: 60 }));
    last = w;
  }
  return out;
}

/** Reps máximas posibles con una carga según el 1RM (Epley al revés). */
export const maxReps = (oneRM: number, load: number) => (load <= 0 ? 99 : Math.max(0, Math.floor(30 * (oneRM / load - 1) + 1e-9)));

/** Reps máximas según Brzycki (más prudente que Epley con muchas reps). */
export const maxRepsBrzycki = (oneRM: number, load: number) => (load <= 0 ? 99 : Math.max(0, Math.floor(37 - (36 * load) / oneRM + 1e-9)));

/** RIR único de un accesorio: aislamiento 1, multiarticulares 2 (el número alto del rango del Excel). */
export const accRir = (def: ExerciseDef) => parseInt(def.rir.split(/[–-]/).pop()!, 10) || 1;

/** 1RM estimado con la última sesión en que hiciste el ejercicio (la mejor serie, sin redondear). */
export function lastOneRM(def: ExerciseDef, sessions: GymSession[], cfg: ProgramConfig): number | null {
  const e = lastDone(def, sessions);
  if (!e) return null;
  const bw = def.bodyweight ? cfg.bodyWeight : 0;
  const vals = e.sets
    .filter((x) => WORKING.has(x.kind) && x.done && x.weight != null && (x.reps ?? 0) > 0)
    .map((x) => {
      const r = setRir(x);
      return r == null ? null : (bw + x.weight!) * (1 + (x.reps! + r) / 30);
    })
    .filter((v): v is number => v != null);
  return vals.length ? Math.max(...vals) : null;
}

/** Peso y reps exactas para un RIR: parte del peso previsto y lo ajusta para quedar dentro del rango de reps. */
export function prescribe(rm: number, start: number, inc: number, min: number, max: number, rir: number, minLoad: number) {
  let load = start;
  let reps = maxReps(rm, load) - rir;
  for (let i = 0; i < 30 && reps > max; i++) reps = maxReps(rm, (load += inc)) - rir;
  for (let i = 0; i < 30 && reps < min && load - inc >= minLoad; i++) reps = maxReps(rm, (load -= inc)) - rir;
  return { load: Math.round(load * 100) / 100, reps: Math.max(1, reps) };
}

/**
 * Doble progresión: si la última vez hiciste todas las reps pedidas con el RIR pedido (o más reserva),
 * hoy +1 rep; si ya estabas en el tope del rango, +1 salto de peso y vuelves al mínimo del rango.
 * Si no llegaste, se repite (ok = false).
 */
function doubleProgression(def: ExerciseDef, e: GymExerciseLog | null, bw: number, step: number, rir: number): { load: number; reps: number; ok: boolean } | null {
  const work = e?.sets.filter((x) => x.kind === 'acc' && x.done && x.weight != null && (x.reps ?? 0) > 0 && x.targetRepsMax == null && x.targetReps != null) ?? [];
  if (!work.length) return null;
  const W = Math.max(...work.map((x) => x.weight!));
  const atW = work.filter((x) => x.weight === W);
  const target = Math.min(def.repMax, Math.max(def.repMin, Math.max(...atW.map((x) => x.targetReps!))));
  const ok = atW.every((x) => x.reps! >= target && (x.rir == null || x.rir >= rir));
  if (!ok) return { load: bw + W, reps: target, ok };
  return target < def.repMax ? { load: bw + W, reps: target + 1, ok } : { load: bw + W + step, reps: def.repMin, ok };
}

/** Calentamiento del ejercicio principal: con la barra si es de barra; si no, 50 % × 8 y 75 % × 4. */
function mainWarmups(def: ExerciseDef, load: number | null, step: number, cfg: ProgramConfig): GymSet[] {
  if (load == null) return [mk('warmup', { targetReps: 10, restSec: 60 }), mk('warmup', { targetReps: 5, restSec: 75 }), mk('warmup', { targetReps: 3, restSec: 90 })];
  if (def.barbell) return warmups(def, load, cfg);
  const out: GymSet[] = [];
  for (const [pct, reps] of [[0.5, 8], [0.75, 4]] as const) {
    const w = roundTo(load * pct, step);
    if (w > 0 && w < load) out.push(mk('warmup', { targetWeight: w, targetReps: reps, restSec: 60 }));
  }
  return out;
}

/** Mismos ejercicios todas las semanas: peso y reps exactas según tu 1RM estimado, con sobrecarga progresiva. */
function exerciseFor(def: ExerciseDef, week: number, sessions: GymSession[], cfg: ProgramConfig): GymExerciseLog {
  const deload = weekInfo(week).phase === 'descarga';
  const n = deload ? Math.ceil(def.sets / 2) : def.sets;
  const baseRir = accRir(def);
  const bw = def.bodyweight ? cfg.bodyWeight : 0;
  const step = def.barbell ? cfg.rounding : def.inc;
  const last = lastOneRM(def, sessions, cfg);
  const manual = cfg.manual1RM?.[exKey(def.id)];
  const rm = last ?? (manual && manual > 0 ? manual : null);
  let weight: number | null = null;
  let reps: number | null = null;
  let rirTxt = String(baseRir);
  let progressed = false;
  if (rm != null) {
    const prev = accessoryTarget(def, week, sessions);
    const start = prev ? bw + prev.weight : roundTo(rm / (1 + (def.repMax + baseRir) / 30), step);
    // B: lo que da tu 1RM estimado para ese RIR.
    let pick = prescribe(rm, start, step, def.repMin, def.repMax, baseRir, Math.max(step, bw - 40));
    // A: doble progresión sobre lo que hiciste la última vez (si cumpliste: +1 rep o, en el tope del rango, +peso).
    const ded = doubleProgression(def, lastDone(def, sessions), bw, step, baseRir);
    if (ded) {
      const score = (x: { load: number; reps: number }) => x.load * (1 + x.reps / 30);
      // Si cumpliste, manda la progresión (salvo que tu 1RM pida claramente más: >2 %). Si no, lo más prudente.
      if (ded.ok) pick = score(pick) > score(ded) * 1.02 ? pick : ded;
      else pick = score(pick) < score(ded) ? pick : ded;
      progressed = ded.ok;
    }
    reps = pick.reps;
    let load = pick.load;
    if (deload) {
      // Descarga: mismas reps con un 15 % menos de peso.
      load = Math.max(step, roundTo(load * 0.85, step));
      const r = maxReps(rm, load) - reps;
      rirTxt = r > 5 ? '5+' : String(Math.max(0, r));
    }
    weight = Math.round((load - bw) * 100) / 100;
  }
  const L = weight != null ? loadPhrase(weight, def.bodyweight) : '';
  const instructions =
    reps == null
      ? `Elige un peso con el que hagas ${n} series de ${def.repMin}–${def.repMax} reps dejando ${baseRir} en reserva (RIR ${baseRir}). Con lo que apuntes, la próxima vez te diré el peso y las reps exactas.`
      : deload
        ? `Descarga: ${n}×${reps} ${L} (más ligero) · RIR ${rirTxt}.`
        : `${n}×${reps} ${L} · RIR ${baseRir} en cada serie (1RM estimado: ${fmtLoad(Math.round(rm!))}${progressed ? '; la última vez cumpliste, así que hoy toca más' : ''}).`;
  const work = Array.from({ length: n }, () =>
    mk('acc', {
      targetWeight: weight,
      targetReps: reps ?? def.repMin,
      targetRepsMax: reps == null ? def.repMax : undefined,
      targetRir: rirTxt,
      restSec: def.restSec,
      // Se apunta el RIR real: si te sobran reps, la próxima vez sube el peso o las reps.
      ask: { weight: true, reps: true, rir: true },
    }),
  );
  return {
    exId: def.id,
    name: def.name,
    kind: def.kind,
    bodyweight: def.bodyweight,
    barbell: def.barbell,
    phase: deload ? 'descarga' : 'accesorio',
    repMin: def.repMin,
    repMax: def.repMax,
    instructions,
    sets: [...(def.kind === 'main' && !deload ? mainWarmups(def, weight, step, cfg) : []), ...work],
  };
}

/** Descanso después de cada serie de una superserie. */
export const SUPERSET_REST = 60;

/** Bloques consecutivos de una misma superserie (índices de ejercicio). */
export function supersetBlocks(exercises: { superset?: string }[]): number[][] {
  const out: number[][] = [];
  exercises.forEach((e, i) => {
    const last = out[out.length - 1];
    if (e.superset && last && exercises[last[0]].superset === e.superset && last[last.length - 1] === i - 1) last.push(i);
    else if (e.superset) out.push([i]);
  });
  return out.filter((b) => b.length > 1);
}

/** Superseries antagonistas: se alternan las series de los ejercicios del bloque con 1 min de descanso después de cada serie. */
function applySupersets(list: GymExerciseLog[]): GymExerciseLog[] {
  const defs = DAYS.flatMap((d) => d.exercises);
  for (const e of list) e.superset = defs.find((d) => d.id === e.exId)?.superset;
  for (const block of supersetBlocks(list)) {
    // Los calentamientos se hacen antes, cada uno con su descanso; el resto, alternando con 1 min.
    for (const i of block) for (const st of list[i].sets) if (st.kind !== 'warmup') st.restSec = SUPERSET_REST;
    const names = block.map((i) => list[i].name);
    for (const i of block) {
      const others = names.filter((n) => n !== list[i].name);
      const with_ = others.length === 1 ? others[0] : `${others.slice(0, -1).join(', ')} y ${others[others.length - 1]}`;
      list[i].instructions = `Superserie con ${with_}: alterna una serie de cada uno, descansando 1 min después de cada serie${list[i].sets.some((x) => x.kind === 'warmup') ? ' (los calentamientos, antes)' : ''}. ${list[i].instructions}`;
    }
  }
  return list;
}

export function buildSession(week: number, day: DayId, sessions: GymSession[], cfg: ProgramConfig, id: string): GymSession {
  const d = DAY(day);
  return {
    id,
    week,
    dayId: day,
    date: sessionDate(cfg, week, day),
    status: 'active',
    startedAt: Date.now(),
    exercises: applySupersets(d.exercises.map((def) => exerciseFor(def, week, sessions, cfg))),
    cursor: { ex: 0, set: 0 },
    rest: null,
  };
}

/** Carga objetivo efectiva de una serie (resuelve las que dependen de la serie top). */
export function effectiveTarget(e: GymExerciseLog, s: GymSet, cfg: ProgramConfig): number | null {
  if (s.derive) {
    const top = e.sets.find((x) => x.kind === 'top');
    if (top?.weight == null) return null;
    return s.derive === 'top90' ? roundTo(top.weight * 0.9, cfg.rounding) : top.weight;
  }
  return s.targetWeight;
}

/** Series semanales por músculo (directa = 1, indirecta = 0,5) de una semana del programa. */
export function weeklySets(week: number): Record<string, number> {
  const deload = weekInfo(week).phase === 'descarga';
  const out: Record<string, number> = {};
  for (const d of DAYS)
    for (const e of d.exercises) {
      const n = deload ? Math.ceil(e.sets / 2) : e.sets;
      for (const [m, f] of Object.entries(e.muscles)) out[m] = (out[m] ?? 0) + n * (f ?? 0);
    }
  return out;
}

/** Discos por lado para cargar una barra. */
export function platesPerSide(total: number, bar: number, plates = [25, 20, 15, 10, 5, 2.5, 1.25]): { plates: number[]; rest: number } {
  let side = (total - bar) / 2;
  const out: number[] = [];
  if (side <= 0) return { plates: [], rest: 0 };
  for (const p of plates) {
    while (side >= p - 1e-9) {
      out.push(p);
      side -= p;
    }
  }
  return { plates: out, rest: Math.round(side * 100) / 100 };
}
