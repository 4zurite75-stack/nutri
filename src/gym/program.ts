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
      ex({ id: 'd1-banca', name: 'Press banca con barra', kind: 'main', lift: 'banca', sets: 4, repMin: 6, repMax: 10, rir: '1–2', restSec: 180, inc: 1, barbell: true, superset: 'A', muscles: { pecho: 1, deltAnt: 0.5, triceps: 0.5 } }),
      ex({ id: 'd1-remoT', name: 'Remo en T', kind: 'main', lift: 'remoT', sets: 3, repMin: 6, repMax: 10, rir: '1–2', restSec: 120, inc: 1, superset: 'A', muscles: { espaldaAlta: 1, dorsal: 0.5, deltPost: 0.5, biceps: 0.5 } }),
      ex({ id: 'd1-militar', name: 'Press militar sentado', kind: 'main', lift: 'militar', sets: 3, repMin: 6, repMax: 10, rir: '1–2', restSec: 150, inc: 1, barbell: true, superset: 'B', muscles: { deltAnt: 1, deltLat: 0.5, triceps: 0.5 } }),
      ex({ id: 'd1-jalon', name: 'Jalón al pecho', kind: 'main', lift: 'jalon', sets: 4, repMin: 6, repMax: 10, rir: '1–2', restSec: 150, inc: 1, superset: 'B', muscles: { dorsal: 1, espaldaAlta: 0.5, biceps: 0.5 } }),
      ex({ id: 'd1-laterales', name: 'Elevaciones laterales', kind: 'acc', sets: 4, repMin: 10, repMax: 12, rir: '0–1', restSec: 60, inc: 1, superset: 'C', muscles: { deltLat: 1 } }),
      ex({ id: 'd1-pecinv', name: 'Pec deck inverso', kind: 'acc', sets: 4, repMin: 10, repMax: 12, rir: '0–1', restSec: 60, inc: 2.5, superset: 'C', muscles: { deltPost: 1, espaldaAlta: 0.5 } }),
      ex({ id: 'd1-triceps', name: 'Extensión de tríceps', kind: 'acc', sets: 3, repMin: 8, repMax: 12, rir: '0–1', restSec: 60, inc: 2.5, superset: 'D', muscles: { triceps: 1 } }),
      ex({ id: 'd1-biceps', name: 'Curl de bíceps', kind: 'acc', sets: 3, repMin: 8, repMax: 12, rir: '0–1', restSec: 60, inc: 1, superset: 'D', muscles: { biceps: 1 } }),
    ],
  },
  {
    id: 'd2',
    name: 'Día 2 – Pierna',
    short: 'Pierna',
    offset: 2,
    exercises: [
      ex({ id: 'd2-sentadilla', name: 'Patrón de sentadilla', kind: 'main', lift: 'sentadilla', sets: 4, repMin: 6, repMax: 10, rir: '1–2', restSec: 180, inc: 2, barbell: true, superset: 'A', muscles: { cuadriceps: 1, gluteo: 0.5, erectores: 0.5 } }),
      ex({ id: 'd2-rumano', name: 'Peso muerto rumano', kind: 'main', lift: 'rumano', sets: 3, repMin: 6, repMax: 10, rir: '1–2', restSec: 150, inc: 2, barbell: true, superset: 'A', muscles: { isquios: 1, gluteo: 0.5, erectores: 0.5 } }),
      ex({ id: 'd2-extcuad', name: 'Extensiones de cuádriceps', kind: 'acc', sets: 4, repMin: 8, repMax: 12, rir: '1–2', restSec: 60, inc: 2.5, superset: 'B', muscles: { cuadriceps: 1 } }),
      ex({ id: 'd2-femoral', name: 'Curl femoral sentado', kind: 'acc', sets: 4, repMin: 8, repMax: 12, rir: '0–1', restSec: 60, inc: 2.5, superset: 'B', muscles: { isquios: 1 } }),
      ex({ id: 'd2-gemelos', name: 'Gemelos', kind: 'acc', sets: 6, repMin: 8, repMax: 12, rir: '0–1', restSec: 60, inc: 5, superset: 'C', muscles: { gemelos: 1 } }),
      ex({ id: 'd2-abdomen', name: 'Abdomen', kind: 'acc', sets: 4, repMin: 8, repMax: 12, rir: '0–1', restSec: 60, inc: 2.5, superset: 'C', muscles: { abdomen: 1 } }),
    ],
  },
  {
    id: 'd3',
    name: 'Día 3 – Full Body',
    short: 'Full Body',
    offset: 4,
    exercises: [
      ex({ id: 'd3-inclinado', name: 'Press inclinado', kind: 'acc', sets: 4, repMin: 6, repMax: 10, rir: '1–2', restSec: 60, inc: 2.5, superset: 'A', muscles: { pecho: 1, deltAnt: 0.5, triceps: 0.5 } }),
      ex({ id: 'd3-jalon', name: 'Jalón al pecho', kind: 'acc', sets: 4, repMin: 6, repMax: 10, rir: '1–2', restSec: 60, inc: 2.5, superset: 'A', muscles: { dorsal: 1, espaldaAlta: 0.5, biceps: 0.5 } }),
      ex({ id: 'd3-aperturas', name: 'Aperturas en máquina', kind: 'acc', sets: 4, repMin: 8, repMax: 12, rir: '0–1', restSec: 60, inc: 2.5, superset: 'B', muscles: { pecho: 1 } }),
      ex({ id: 'd3-remo', name: 'Remo en máquina', kind: 'acc', sets: 4, repMin: 8, repMax: 12, rir: '1–2', restSec: 60, inc: 2.5, superset: 'B', muscles: { espaldaAlta: 1, dorsal: 0.5, deltPost: 0.5, biceps: 0.5 } }),
      ex({ id: 'd3-extcuad', name: 'Extensiones de cuádriceps', kind: 'acc', sets: 4, repMin: 8, repMax: 12, rir: '1–2', restSec: 60, inc: 2.5, superset: 'C', muscles: { cuadriceps: 1 } }),
      ex({ id: 'd3-femoral', name: 'Curl femoral', kind: 'acc', sets: 4, repMin: 8, repMax: 12, rir: '0–1', restSec: 60, inc: 2.5, superset: 'C', muscles: { isquios: 1 } }),
      ex({ id: 'd3-biceps', name: 'Curl de bíceps', kind: 'acc', sets: 3, repMin: 8, repMax: 12, rir: '0–1', restSec: 60, inc: 1, superset: 'D', muscles: { biceps: 1 } }),
      ex({ id: 'd3-triceps', name: 'Extensión de tríceps en polea', kind: 'acc', sets: 3, repMin: 10, repMax: 12, rir: '0–1', restSec: 60, inc: 2.5, superset: 'D', muscles: { triceps: 1 } }),
      ex({ id: 'd3-laterales', name: 'Elevaciones laterales', kind: 'acc', sets: 4, repMin: 10, repMax: 12, rir: '0–1', restSec: 60, inc: 1, superset: 'E', muscles: { deltLat: 1 } }),
      ex({ id: 'd3-pecinv', name: 'Pec deck inverso', kind: 'acc', sets: 3, repMin: 10, repMax: 12, rir: '0–1', restSec: 60, inc: 2.5, superset: 'E', muscles: { deltPost: 1, espaldaAlta: 0.5 } }),
    ],
  },
];

export const DAY = (id: DayId) => DAYS.find((d) => d.id === id)!;
export const exDef = (exId: string) => DAYS.flatMap((d) => d.exercises).find((e) => e.id === exId);

/** Alternativas para cambiar un ejercicio en plena sesión. bw = con el peso corporal (se apunta el lastre). */
export const ALTS: Record<string, { name: string; bw?: boolean }[]> = {
  'd1-banca': [{ name: 'Press banca con mancuernas' }, { name: 'Press banca en multipower' }, { name: 'Press de pecho en máquina' }],
  'd1-jalon': [{ name: 'Jalón con agarre neutro' }, { name: 'Dominadas', bw: true }, { name: 'Jalón en máquina' }],
  'd1-militar': [{ name: 'Press militar con mancuernas' }, { name: 'Press de hombro en máquina' }, { name: 'Press militar en multipower' }],
  'd1-remoT': [{ name: 'Remo con barra' }, { name: 'Remo en máquina' }, { name: 'Remo con mancuerna' }, { name: 'Remo en polea baja' }],
  'd1-laterales': [{ name: 'Elevaciones laterales en polea' }, { name: 'Elevaciones laterales en máquina' }],
  'd1-pecinv': [{ name: 'Face pull' }, { name: 'Pájaros con mancuernas' }],
  'd1-biceps': [{ name: 'Curl con barra' }, { name: 'Curl con mancuernas' }, { name: 'Curl en polea' }],
  'd3-remo': [{ name: 'Remo en polea baja' }, { name: 'Remo con mancuerna' }, { name: 'Remo con barra' }],
  'd3-triceps': [{ name: 'Press francés' }, { name: 'Extensión de tríceps por encima de la cabeza' }, { name: 'Fondos', bw: true }],
  'd3-pecinv': [{ name: 'Face pull' }, { name: 'Pájaros con mancuernas' }],
  'd1-triceps': [{ name: 'Extensión de tríceps en polea' }, { name: 'Press francés' }, { name: 'Extensión de tríceps por encima de la cabeza' }],
  'd2-sentadilla': [{ name: 'Sentadilla en multipower' }, { name: 'Sentadilla hack' }, { name: 'Sentadilla pendular' }, { name: 'Prensa' }],
  'd2-rumano': [{ name: 'Peso muerto rumano con mancuernas' }, { name: 'Peso muerto rumano en multipower' }, { name: 'Hiperextensiones' }],
  'd2-extcuad': [{ name: 'Prensa' }, { name: 'Sentadilla hack' }, { name: 'Sentadilla búlgara' }],
  'd2-femoral': [{ name: 'Curl femoral tumbado' }, { name: 'Curl femoral de pie' }],
  'd2-gemelos': [{ name: 'Gemelos en prensa' }, { name: 'Gemelos sentado' }, { name: 'Gemelos de pie' }],
  'd2-abdomen': [{ name: 'Crunch en polea' }, { name: 'Rueda abdominal' }, { name: 'Elevaciones de piernas colgado', bw: true }],
  'd3-inclinado': [{ name: 'Press inclinado con mancuernas' }, { name: 'Press inclinado en máquina' }, { name: 'Press inclinado en multipower' }],
  'd3-jalon': [{ name: 'Jalón con agarre neutro' }, { name: 'Dominadas', bw: true }, { name: 'Jalón en máquina' }],
  'd3-extcuad': [{ name: 'Prensa' }, { name: 'Sentadilla hack' }, { name: 'Sentadilla pendular' }],
  'd3-aperturas': [{ name: 'Aperturas con mancuernas' }, { name: 'Cruce de poleas' }, { name: 'Press plano en máquina' }],
  'd3-femoral': [{ name: 'Curl femoral tumbado' }, { name: 'Curl femoral sentado' }],
  'd3-laterales': [{ name: 'Elevaciones laterales en polea' }, { name: 'Elevaciones laterales en máquina' }],
  'd3-biceps': [{ name: 'Curl con barra' }, { name: 'Curl con mancuernas' }, { name: 'Curl en polea' }],
};

/** Ejercicios que son el mismo en días distintos (comparten notas y récords). */
const SAME_AS: Record<string, string> = {
  'd3-laterales': 'd1-laterales',
  'd3-facepull': 'd1-facepull',
  'd1-biceps': 'd3-biceps',
  'd3-pecinv': 'd1-pecinv',
  'd3-jalon': 'd1-jalon',
  'd3-extcuad': 'd2-extcuad',
};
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
export const liftDef = (lift: LiftId) => DAYS.flatMap((d) => d.exercises).find((e) => e.lift === lift)!;

/* ------------------------------------------------------------------ */
/* Periodización por olas (hoja «Sesiones»)                             */
/* ------------------------------------------------------------------ */

export const TOTAL_WEEKS = 17;

export type Phase = 'calibracion' | 'acumulacion' | 'intensificacion' | 'realizacion' | 'descarga';
export const PHASE_LABEL: Record<Phase, string> = {
  calibracion: 'Calibración',
  acumulacion: 'Acumulación',
  intensificacion: 'Intensificación',
  realizacion: 'Realización (AMRAP)',
  descarga: 'Descarga',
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
const DELOAD: Step[] = [
  [6, 0.4],
  [6, 0.5],
  [6, 0.6],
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

type Slot = [wave: number, phase: Phase, round?: number];
/**
 * Calendario del ciclo (semana 1 = calibración). Descarga cada 8 semanas (semanas 9 y 17):
 * las olas de 8s y de 3s tienen dos semanas de acumulación.
 */
const SCHEDULE: Slot[] = [
  [0, 'acumulacion'], [0, 'intensificacion'], [0, 'realizacion'], // 2–4 · 10s
  [1, 'acumulacion'], [1, 'acumulacion', 2], [1, 'intensificacion'], [1, 'realizacion'], // 5–8 · 8s
  [1, 'descarga'], // 9
  [2, 'acumulacion'], [2, 'intensificacion'], [2, 'realizacion'], // 10–12 · 5s
  [3, 'acumulacion'], [3, 'acumulacion', 2], [3, 'intensificacion'], [3, 'realizacion'], // 13–16 · 3s
  [3, 'descarga'], // 17
];

export function weekInfo(week: number): WeekInfo {
  if (week <= 1) return { week: 1, wave: null, phase: 'calibracion', label: 'Calibración' };
  const [wave, phase, round] = SCHEDULE[Math.min(SCHEDULE.length, week - 1) - 1];
  const label = phase === 'descarga' ? 'Semana de descarga' : `Ola de ${WAVES[wave].reps}s · ${PHASE_LABEL[phase]}${round ? ` ${round}` : ''}`;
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

/** Doble progresión de accesorios: mismo peso, o + incremento si en la última sesión llegaste al tope del rango en todas las series. */
export function accessoryTarget(def: ExerciseDef, week: number, sessions: GymSession[]): { weight: number; reason: 'sube' | 'mantiene'; lastReps: number[] } | null {
  const prev = doneSessions(sessions)
    .filter((s) => s.week < week && weekInfo(s.week).phase !== 'descarga')
    .sort((a, b) => b.week - a.week || b.startedAt - a.startedAt);
  for (const s of prev) {
    // Mismo ejercicio aunque sea otro día (p. ej. extensiones del miércoles y del viernes).
    const e = s.exercises.find((x) => exKey(x.exId) === exKey(def.id) && !x.swap && x.sets.some((y) => y.kind === 'acc' && y.done));
    const sets = e?.sets.filter((x) => x.kind === 'acc' && x.done && x.weight != null && x.reps != null) ?? [];
    if (!sets.length) continue;
    const weight = Math.max(...sets.map((x) => x.weight!));
    const allTop = sets.length >= def.sets && sets.every((x) => (x.reps ?? 0) >= def.repMax);
    return { weight: allTop ? Math.round((weight + def.inc) * 100) / 100 : weight, reason: allTop ? 'sube' : 'mantiene', lastReps: sets.map((x) => x.reps!) };
  }
  return null;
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

/** Semana de AMRAP: series de volumen después de la AMRAP, a un 10 % menos del TM. */
export const VOLUME_SETS = 2;
const VOLUME_DROP = 0.1;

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

function mainExercise(def: ExerciseDef, week: number, sessions: GymSession[], cfg: ProgramConfig): GymExerciseLog {
  const lift = def.lift!;
  const info = weekInfo(week);
  const tms = trainingMaxes(lift, sessions, cfg);
  const base = { exId: def.id, name: def.name, kind: 'main' as const, lift, bodyweight: def.bodyweight, barbell: def.barbell, repMin: def.repMin, repMax: def.repMax };
  const L = (x: number) => loadPhrase(x, def.bodyweight);

  // Semana 1, o sin 1RM todavía: calibración.
  if (info.phase === 'calibracion' || tms[0] == null) {
    const bw = def.bodyweight;
    return {
      ...base,
      phase: 'calibracion',
      instructions: bw
        ? `Calienta. Haz 1 serie top de ${def.repMin}–${def.repMax} reps dejando 2 en reserva (RIR 2): si sin lastre haces más de ${def.repMax}, añade lastre; si no llegas a ${def.repMin}, usa asistencia. Después 2 series más con la misma carga.`
        : `Calienta con 3 series (10, 5 y 3 reps) subiendo de peso. Haz 1 serie top de ${def.repMin}–${def.repMax} reps dejando 2 en reserva (RIR 2). Después 2 series más con un 10 % menos de peso.`,
      sets: [
        ...(bw
          ? [mk('warmup', { targetWeight: null, targetReps: 5, restSec: 90 })]
          : [mk('warmup', { targetReps: 10, restSec: 60 }), mk('warmup', { targetReps: 5, restSec: 75 }), mk('warmup', { targetReps: 3, restSec: 90 })]),
        mk('top', { targetReps: def.repMin, targetRepsMax: def.repMax, targetRir: '2', restSec: def.restSec }),
        mk('backoff', { derive: bw ? 'top100' : 'top90', targetReps: def.repMin, targetRepsMax: def.repMax, restSec: def.restSec }),
        mk('backoff', { derive: bw ? 'top100' : 'top90', targetReps: def.repMin, targetRepsMax: def.repMax, restSec: def.restSec }),
      ],
    };
  }

  const wave = info.wave!;
  const W = WAVES[wave];
  const tm = tms[wave]!;
  const at = (pct: number) => loadFor(lift, tm, pct, cfg);
  // 1RM estimado de ahora (TM = 90 % del 1RM) y reps posibles con cada carga.
  const rm = tm / cfg.tmPct;
  const total = (w: number) => (def.bodyweight ? cfg.bodyWeight : 0) + w;
  // Más de 5 en reserva se muestra como «5+» (lejos del fallo; la fórmula pierde precisión con tantas reps).
  // Con cargas lejos del 1RM Epley se pasa: se usa la estimación más prudente (Epley o Brzycki).
  const canDo = (w: number) => Math.min(maxReps(rm, total(w)), maxRepsBrzycki(rm, total(w)));
  const rirAt = (w: number, reps: number) => {
    const r = Math.max(0, canDo(w) - reps);
    return r > 5 ? '5+' : String(r);
  };
  /** Serie «+» o AMRAP: reps que te dejan 1 en reserva, sin pasar de 12 (si saldrían más, sube el peso). */
  const top = (w: number) => {
    let load = w;
    for (let i = 0; i < 20 && canDo(load) - 1 > MAX_REPS; i++) load = roundTo(load + cfg.rounding, cfg.rounding);
    return { load, reps: Math.max(W.reps, Math.min(MAX_REPS, canDo(load) - 1)) };
  };
  const work = (w: number, n: number) => Array.from({ length: n }, () => mk('work', { targetWeight: w, targetReps: W.reps, targetRir: rirAt(w, W.reps), restSec: def.restSec }));

  if (info.phase === 'acumulacion') {
    // Segunda semana de acumulación: un 2,5 % más de carga.
    const w = at(W.acc.pct + (info.round === 2 ? 0.025 : 0));
    const plus = top(w);
    const sets = [...warmups(def, w, cfg), ...work(w, W.acc.n), mk('plus', { targetWeight: plus.load, targetReps: plus.reps, targetRir: '1', restSec: def.restSec })];
    return { ...base, phase: 'acumulacion', instructions: `${W.acc.n}×${W.reps} (RIR ${rirAt(w, W.reps)}) ${L(w)} + 1×${plus.reps} (RIR 1) ${L(plus.load)}.`, sets };
  }
  if (info.phase === 'intensificacion') {
    const w = at(W.int.pct);
    const plus = top(w);
    const approach = W.int.approach.map(([r, p]) => mk('approach', { targetWeight: at(p), targetReps: r, restSec: 90 }));
    const sets = [
      ...warmups(def, at(W.int.approach[0][1]), cfg),
      ...approach,
      ...work(w, W.int.n),
      mk('plus', { targetWeight: plus.load, targetReps: plus.reps, targetRir: '1', restSec: def.restSec }),
    ];
    const txt = W.int.approach.map(([r, p]) => `1×${r} ${L(at(p))}`).join(' · ');
    return { ...base, phase: 'intensificacion', instructions: `${txt} · ${W.int.n}×${W.reps} (RIR ${rirAt(w, W.reps)}) ${L(w)} + 1×${plus.reps} (RIR 1) ${L(plus.load)}.`, sets };
  }
  if (info.phase === 'realizacion') {
    const ramp = W.real.ramp.map(([r, p]) => mk('approach', { targetWeight: at(p), targetReps: r, restSec: p >= 0.75 ? 120 : 90 }));
    const goal = top(at(W.real.pct));
    const w = goal.load;
    const vol = at(W.real.pct - VOLUME_DROP);
    const sets = [
      ...warmups(def, at(W.real.ramp[0][1]), cfg),
      ...ramp,
      mk('amrap', { targetWeight: w, targetReps: goal.reps, targetRir: '1', restSec: def.restSec }),
      ...Array.from({ length: VOLUME_SETS }, () => mk('work', { targetWeight: vol, targetReps: W.reps, targetRir: rirAt(vol, W.reps), restSec: def.restSec })),
    ];
    const txt = W.real.ramp.map(([r, p]) => `1×${r} ${L(at(p))}`).join(' · ');
    return {
      ...base,
      phase: 'realizacion',
      instructions: `${txt} · AMRAP: ${goal.reps} reps (RIR 1) ${L(w)} · ${VOLUME_SETS}×${W.reps} (RIR ${rirAt(vol, W.reps)}) ${L(vol)}. Las primeras series son de aproximación.`,
      sets,
    };
  }
  // Descarga
  const sets = DELOAD.map(([r, p]) => mk('deload', { targetWeight: at(p), targetReps: r, targetRir: rirAt(at(p), r), restSec: 90, ask: { weight: true, reps: false, rir: false } }));
  return { ...base, phase: 'descarga', instructions: `${DELOAD.map(([r, p]) => `1×${r} ${L(at(p))}`).join(' · ')}. Semana de descarga.`, sets };
}

/** Reps máximas posibles con una carga según el 1RM (Epley al revés). */
export const maxReps = (oneRM: number, load: number) => (load <= 0 ? 99 : Math.max(0, Math.floor(30 * (oneRM / load - 1) + 1e-9)));

/** Reps máximas según Brzycki (más prudente que Epley con muchas reps). */
export const maxRepsBrzycki = (oneRM: number, load: number) => (load <= 0 ? 99 : Math.max(0, Math.floor(37 - (36 * load) / oneRM + 1e-9)));

/** RIR único de un accesorio: aislamiento 1, multiarticulares 2 (el número alto del rango del Excel). */
export const accRir = (def: ExerciseDef) => parseInt(def.rir.split(/[–-]/).pop()!, 10) || 1;

/** 1RM estimado de un accesorio con la última sesión en que lo hiciste (sin contar cambios de ejercicio). */
export function accOneRM(def: ExerciseDef, week: number, sessions: GymSession[], cfg: ProgramConfig): number | null {
  const prev = doneSessions(sessions)
    .filter((s) => s.week < week)
    .sort((a, b) => b.week - a.week || b.startedAt - a.startedAt);
  for (const s of prev) {
    // Mismo ejercicio aunque sea otro día (p. ej. extensiones del miércoles y del viernes).
    const e = s.exercises.find((x) => exKey(x.exId) === exKey(def.id) && !x.swap && x.sets.some((y) => y.kind === 'acc' && y.done));
    const sets = e?.sets.filter((x) => x.kind === 'acc' && x.done && x.weight != null && (x.reps ?? 0) > 0) ?? [];
    if (!sets.length) continue;
    const bw = def.bodyweight ? cfg.bodyWeight : 0;
    // Sin redondear, para que hacer justo lo pedido mantenga el mismo 1RM.
    return Math.max(...sets.map((x) => (bw + x.weight!) * (1 + (x.reps! + (x.rir ?? (parseInt(String(x.targetRir ?? '1'), 10) || 0))) / 30)));
  }
  return null;
}

/** Peso y reps exactas para un RIR: parte del peso previsto y lo ajusta para quedar dentro del rango de reps. */
export function prescribe(rm: number, start: number, inc: number, min: number, max: number, rir: number, minLoad: number) {
  let load = start;
  let reps = maxReps(rm, load) - rir;
  for (let i = 0; i < 30 && reps > max; i++) reps = maxReps(rm, (load += inc)) - rir;
  for (let i = 0; i < 30 && reps < min && load - inc >= minLoad; i++) reps = maxReps(rm, (load -= inc)) - rir;
  return { load: Math.round(load * 100) / 100, reps: Math.max(1, reps) };
}

function accExercise(def: ExerciseDef, week: number, sessions: GymSession[], cfg: ProgramConfig): GymExerciseLog {
  const info = weekInfo(week);
  const deload = info.phase === 'descarga';
  const target = accessoryTarget(def, week, sessions);
  const rm = accOneRM(def, week, sessions, cfg);
  const n = deload ? Math.ceil(def.sets / 2) : def.sets;
  const rir = deload ? 3 : accRir(def);
  const bw = def.bodyweight ? cfg.bodyWeight : 0;
  let weight: number | null = target?.weight ?? null;
  let reps: number | null = null;
  if (rm != null && weight != null) {
    // Con el 1RM estimado: peso y reps exactas para ese RIR (en descarga, mismo peso y 3 en reserva).
    const p = prescribe(rm, bw + weight, def.inc, def.repMin, def.repMax, accRir(def), bw - 40);
    weight = Math.round((p.load - bw) * 100) / 100;
    reps = deload ? Math.max(1, maxReps(rm, p.load) - rir) : p.reps;
  }
  const L = weight != null ? loadPhrase(weight, def.bodyweight) : '';
  const instructions =
    reps == null
      ? `Elige un peso con el que hagas ${n} series de ${def.repMin}–${def.repMax} reps dejando ${rir} en reserva (RIR ${rir}). Con lo que apuntes, la próxima vez te diré el peso y las reps exactas.`
      : `${deload ? 'Descarga: ' : ''}${n}×${reps} ${L} · RIR ${rir} en cada serie (1RM estimado: ${fmtLoad(Math.round(rm!))}).`;
  return {
    exId: def.id,
    name: def.name,
    kind: 'acc',
    bodyweight: def.bodyweight,
    barbell: def.barbell,
    phase: deload ? 'descarga' : 'accesorio',
    repMin: def.repMin,
    repMax: def.repMax,
    instructions,
    sets: Array.from({ length: n }, () =>
      mk('acc', {
        targetWeight: weight,
        targetReps: reps ?? def.repMin,
        targetRepsMax: reps == null ? def.repMax : undefined,
        targetRir: String(rir),
        restSec: def.restSec,
        // Se apunta el RIR real: si te sobraron reps, la próxima vez sube el peso o las reps.
        ask: { weight: true, reps: true, rir: true },
      }),
    ),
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
    exercises: applySupersets(d.exercises.map((def) => (def.kind === 'main' ? mainExercise(def, week, sessions, cfg) : accExercise(def, week, sessions, cfg)))),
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
  const info = weekInfo(week);
  const out: Record<string, number> = {};
  for (const d of DAYS)
    for (const e of d.exercises) {
      let n = e.sets;
      if (e.kind === 'main') {
        // Series efectivas reales según la fase (sin calentamientos ni aproximaciones).
        const W = info.wave == null ? null : WAVES[info.wave];
        n =
          info.phase === 'calibracion' || !W
            ? 3
            : info.phase === 'acumulacion'
              ? W.acc.n + 1
              : info.phase === 'intensificacion'
                ? W.int.n + 1
                : info.phase === 'realizacion'
                  ? 1 + VOLUME_SETS
                  : DELOAD.length;
      } else if (info.phase === 'descarga') n = Math.ceil(e.sets / 2);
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
