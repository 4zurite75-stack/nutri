import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/db';
import type { BodyPhoto, Measure, Pose, WeightEntry } from '../../db/types';

export const POSES: { value: Pose; label: string }[] = [
  { value: 'frente', label: 'Frente' },
  { value: 'perfil', label: 'Perfil' },
  { value: 'espalda', label: 'Espalda' },
];
export const POSE_LABEL: Record<Pose, string> = { frente: 'Frente', perfil: 'Perfil', espalda: 'Espalda' };

export type MeasureKey = 'waist' | 'hips' | 'chest' | 'arm' | 'thigh' | 'neck';
export const MEASURES: { key: MeasureKey; label: string; hint: string }[] = [
  { key: 'waist', label: 'Cintura', hint: 'a la altura del ombligo, sin apretar la cinta' },
  { key: 'hips', label: 'Cadera', hint: 'por la parte más ancha del glúteo' },
  { key: 'chest', label: 'Pecho', hint: 'a la altura de los pezones, en reposo' },
  { key: 'arm', label: 'Brazo', hint: 'bíceps relajado, por la parte más ancha' },
  { key: 'thigh', label: 'Muslo', hint: 'por la parte más ancha' },
  { key: 'neck', label: 'Cuello', hint: 'justo debajo de la nuez' },
];

export const usePhotos = () => useLiveQuery(() => db.photos.orderBy('date').toArray(), [], [] as BodyPhoto[]);
export const useMeasures = () => useLiveQuery(() => db.measures.orderBy('date').toArray(), [], [] as Measure[]);
export const useWeights = () => useLiveQuery(() => db.weights.orderBy('date').toArray(), [], [] as WeightEntry[]);

/** Peso de ese día o, si no hay, el último anterior (hasta 7 días antes). */
export function weightOn(weights: WeightEntry[], date: string): number | null {
  let best: WeightEntry | null = null;
  for (const w of weights) if (w.date <= date && (!best || w.date > best.date)) best = w;
  if (!best) return null;
  const days = (new Date(date + 'T12:00:00').getTime() - new Date(best.date + 'T12:00:00').getTime()) / 86400000;
  return days <= 7 ? best.kg : null;
}

/** Fotos agrupadas por fecha (más recientes primero). */
export function byDate(photos: BodyPhoto[]): { date: string; photos: BodyPhoto[] }[] {
  const map = new Map<string, BodyPhoto[]>();
  for (const p of photos) map.set(p.date, [...(map.get(p.date) ?? []), p]);
  const order: Record<Pose, number> = { frente: 0, perfil: 1, espalda: 2 };
  return [...map.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, list]) => ({ date, photos: list.sort((a, b) => order[a.pose] - order[b.pose] || a.createdAt - b.createdAt) }));
}

export const fmtCm = (n: number) => `${(Math.round(n * 10) / 10).toString().replace('.', ',')}`;
