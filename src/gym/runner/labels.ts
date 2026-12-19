import type { GymExerciseLog, GymSet, ProgramConfig } from '../types';
import { effectiveTarget, fmtLoad, platesPerSide } from '../program';
import { fmtKg } from '../../lib/format';

/** «Calentamiento 2/4», «Serie top», «Serie 3 de 4»… */
export function setLabel(e: GymExerciseLog, i: number): string {
  const s = e.sets[i];
  const same = e.sets.filter((x) => x.kind === s.kind);
  const n = same.indexOf(s) + 1;
  switch (s.kind) {
    case 'warmup':
      return `Calentamiento ${n}/${same.length}`;
    case 'approach':
      return `Aproximación ${n}/${same.length}`;
    case 'top':
      return 'Serie top';
    case 'backoff':
      return `Serie extra ${n}/${same.length}`;
    case 'work': {
      const total = e.sets.filter((x) => x.kind === 'work' || x.kind === 'plus').length;
      return `Serie ${n} de ${total}`;
    }
    case 'plus': {
      const total = e.sets.filter((x) => x.kind === 'work' || x.kind === 'plus').length;
      return `Serie ${total} de ${total} · «+»`;
    }
    case 'amrap':
      return 'Serie AMRAP';
    case 'deload':
      return `Serie ${n} de ${same.length} · descarga`;
    case 'acc':
      return `Serie ${n} de ${same.length}`;
  }
}

export function repsText(e: GymExerciseLog, s: GymSet): string {
  if (s.targetRepsMax && s.targetRepsMax !== s.targetReps) return `${s.targetReps}–${s.targetRepsMax} reps`;
  if (s.targetReps == null) return `${e.repMin}–${e.repMax} reps`;
  return `${s.targetReps} reps`;
}

export function loadText(e: GymExerciseLog, s: GymSet, cfg: ProgramConfig): string {
  const t = effectiveTarget(e, s, cfg);
  if (t == null) {
    if (s.kind === 'warmup') return e.bodyweight ? 'A peso corporal o asistida' : 'Peso ligero, ve subiendo';
    if (s.kind === 'top') return e.bodyweight ? 'Busca tu carga' : 'Busca tu peso';
    return e.bodyweight ? 'Elige lastre o asistencia' : 'Elige el peso';
  }
  return fmtLoad(t, e.bodyweight);
}

/** Lo que hay que hacer en esta serie, en una frase. */
export function setHowTo(e: GymExerciseLog, s: GymSet): string {
  switch (s.kind) {
    case 'warmup':
      return e.phase === 'calibracion'
        ? 'Calentamiento: sube el peso en cada serie hasta acercarte al de la serie top. Sin llegar al fallo.'
        : 'Calentamiento con la barra y cargas ligeras. Sin cansarte.';
    case 'approach':
      return 'Serie de aproximación: rápida y limpia, muy lejos del fallo.';
    case 'top':
      return `Busca un peso con el que hagas ${e.repMin}–${e.repMax} reps dejando 2 en reserva (RIR 2). Apunta el peso, las reps y el RIR real: de aquí sale tu 1RM.`;
    case 'backoff':
      return e.bodyweight ? 'Misma carga que la serie top. Apunta las reps.' : 'Con un 10 % menos de peso que la serie top. Apunta las reps.';
    case 'work':
      return s.targetRir != null
        ? `Haz exactamente ${s.targetReps} reps: según tu 1RM te quedarán ${s.targetRir === '5+' ? 'más de 5' : s.targetRir} en reserva (RIR ${s.targetRir}).`
        : `Haz exactamente ${s.targetReps} reps con buena técnica.`;
    case 'plus':
      return `Haz ${s.targetReps} reps: según tu 1RM es lo que te deja 1 en reserva (RIR 1). Apunta las que hagas.`;
    case 'amrap':
      return `Haz ${s.targetReps} reps dejando 1 en reserva (RIR 1), según tu 1RM. Esta serie ajusta tu Training Max: si con buena técnica te salen más, hazlas y apúntalas.`;
    case 'deload':
      return `Semana de descarga: ${s.targetReps} reps ligeras${s.targetRir != null ? ` (te quedarán ${s.targetRir} en reserva)` : ''}, con técnica perfecta.`;
    case 'acc':
      return s.targetRepsMax == null && s.targetWeight != null
        ? `Haz exactamente ${s.targetReps} reps con este peso: según tu 1RM te debe quedar ${s.targetRir} en reserva (RIR ${s.targetRir}). Apunta el RIR real: si te sobran reps, la próxima vez sube.`
        : `Elige un peso con el que hagas ${e.repMin}–${e.repMax} reps dejando ${s.targetRir} en reserva (RIR ${s.targetRir}). La próxima vez te diré el peso y las reps exactas.`;
  }
}

export function platesText(e: GymExerciseLog, kg: number | null, cfg: ProgramConfig): string | null {
  if (!e.barbell || kg == null || kg <= cfg.barWeight) return kg === cfg.barWeight && e.barbell ? 'Solo la barra' : null;
  const { plates, rest } = platesPerSide(kg, cfg.barWeight);
  if (!plates.length) return null;
  return `Por lado: ${plates.map((p) => fmtKg(p)).join(' + ')}${rest > 0 ? ' (aprox.)' : ''}`;
}
