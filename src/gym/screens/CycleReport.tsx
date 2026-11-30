import { useLiveQuery } from 'dexie-react-hooks';
import { ClipboardCopy, Trophy } from 'lucide-react';
import { Page } from '../../ui/Page';
import { useSettings } from '../../state/settings';
import { useGymSessions } from '../store';
import { db } from '../../db/db';
import { intakeByDate } from '../../db/actions';
import { DAYS, LIFTS, TOTAL_WEEKS, amrapReps, liftDef, oneRM, sessionDate, trainingMaxes, weekInfo, weekOn, exKey } from '../program';
import { records } from '../history';
import { FEEL_ROWS } from '../runner/Feel';
import { weightTrend } from '../../lib/adaptive';
import { addDays, fmtDateShort, fmtK, fmtKg, isoDate, isoToTs } from '../../lib/format';
import { toast } from '../../ui/uiStore';
import { MEASURES, fmtCm, useMeasures, usePhotos } from '../../screens/cuerpo/data';
import { Thumb } from '../../screens/cuerpo/Thumb';
import { push } from '../../nav/nav';
import { Compare } from '../../screens/cuerpo/Compare';
import type { GymSession } from '../types';
import type { PetData } from '../../screens/gato/usePet';

const sign = (n: number, f: (x: number) => string = fmtKg) => `${n >= 0 ? '+' : '−'}${f(Math.abs(Math.round(n * 10) / 10))}`;
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, x) => a + x, 0) / xs.length : null);
const one = (n: number) => n.toFixed(1).replace('.', ',');

/** Informe del ciclo de 17 semanas (o de lo que llevas): fuerza, cuerpo, nutrición y sensaciones. */
export function CycleReport() {
  const s = useSettings();
  const cfg = s.program;
  const sessions = useGymSessions() ?? [];
  const measures = useMeasures();
  const photos = usePhotos();
  const data = useLiveQuery(async () => {
    const [weights, days, intake, petRow] = await Promise.all([db.weights.toArray(), db.days.toArray(), intakeByDate(), db.settings.get('pet')]);
    return { weights, days, intake, pet: petRow?.value as PetData | undefined };
  }, []);
  if (!cfg || !data) return <Page title="Informe del ciclo" back />;

  const today = isoDate();
  const end = addDays(cfg.startDate, TOTAL_WEEKS * 7 - 1);
  const until = today < end ? today : end;
  const curWeek = Math.max(1, Math.min(TOTAL_WEEKS, weekOn(cfg, today)));
  const finished = today > end;
  const done = sessions.filter((x) => x.status === 'done' && x.date >= cfg.startDate && x.date <= end);

  // Sesiones
  let scheduled = 0;
  for (let w = 1; w <= TOTAL_WEEKS; w++) for (const d of DAYS) if (sessionDate(cfg, w, d.id) <= until) scheduled++;
  const doneCount = new Set(done.map((x) => `${x.week}-${x.dayId}`)).size;
  const prSets = done.flatMap((x) => x.exercises.flatMap((e) => e.sets.filter((st) => st.pr && st.done)));
  const recs = records(done, cfg);

  // Fuerza
  const wave = weekInfo(curWeek).wave ?? 0;
  const lifts = LIFTS.map((l) => {
    const rm = oneRM(l.id, sessions, cfg);
    const tms = trainingMaxes(l.id, sessions, cfg);
    // TM vigente: el de la ola actual, o el de la siguiente si ya hiciste el AMRAP de esta.
    const idx = finished ? 4 : weekInfo(curWeek).wave == null ? 0 : amrapReps(l.id, sessions, wave) != null ? wave + 1 : wave;
    const tmNow = tms[idx];
    const best = recs.get(exKey(liftDef(l.id).id));
    return { ...l, rm: rm?.value ?? null, tm0: tms[0], tmNow, best: best?.value ?? null };
  });

  // Accesorios: primer y último peso usado.
  const accs = DAYS.flatMap((d) => d.exercises.filter((e) => e.kind === 'acc' && e.id !== 'd3-laterales')).map((def) => {
    const uses = done
      .slice()
      .sort((a, b) => a.startedAt - b.startedAt)
      .flatMap((x: GymSession) => x.exercises.filter((e) => exKey(e.exId) === exKey(def.id) && !e.swap))
      .map((e) => Math.max(0, ...e.sets.filter((st) => st.done && st.weight != null).map((st) => st.weight!)))
      .filter((w) => w > 0);
    return { name: def.name, bw: def.bodyweight, first: uses[0], last: uses[uses.length - 1] };
  }).filter((a) => a.first != null);

  // Peso (tendencia)
  const trend = weightTrend(data.weights, until).filter((p) => p.date >= cfg.startDate);
  const w0 = trend[0]?.trend;
  const w1 = trend[trend.length - 1]?.trend;
  const weeks = Math.max(1, (isoToTs(until) - isoToTs(cfg.startDate)) / (7 * 86400000));

  // Medidas
  const inCycle = measures.filter((m) => m.date >= cfg.startDate && m.date <= until);
  const mDiffs = MEASURES.map((m) => {
    const list = inCycle.filter((x) => x[m.key] != null);
    return list.length >= 2 ? { ...m, a: list[0][m.key]!, b: list[list.length - 1][m.key]! } : null;
  }).filter((x): x is NonNullable<typeof x> => !!x);

  // Nutrición
  const dates: string[] = [];
  for (let d = cfg.startDate; d <= until && d < today; d = addDays(d, 1)) dates.push(d);
  const logged = dates.filter((d) => (data.intake.get(d)?.kcal ?? 0) > 0);
  const t = s.targets;
  const inRange = t ? logged.filter((d) => Math.abs(data.intake.get(d)!.kcal - t.kcal) / t.kcal <= 0.1).length : 0;
  const kcalAvg = avg(logged.map((d) => data.intake.get(d)!.kcal));
  const protAvg = avg(logged.map((d) => data.intake.get(d)!.protein));
  const stepsList = data.days.filter((d) => d.date >= cfg.startDate && d.date <= until && (d.steps ?? 0) > 0).map((d) => d.steps!);
  const stepsAvg = avg(stepsList);
  const petGood = data.pet ? dates.filter((d) => (data.pet!.scores[d] ?? 0) >= 70).length : 0;

  // Sensaciones
  const feels = FEEL_ROWS.map((r) => ({ ...r, v: avg(done.map((x) => x.feel?.[r.key]).filter((v): v is number => v != null)) }));

  // Fotos: primera y última de frente
  const front = photos.filter((p) => p.pose === 'frente' && p.date >= cfg.startDate);
  const pFirst = front[0];
  const pLast = front[front.length - 1];

  const summary = [
    `INFORME FÍSICO · ${finished ? 'ciclo de 17 semanas completado' : `semana ${curWeek} de ${TOTAL_WEEKS}`} (${fmtDateShort(isoToTs(cfg.startDate))} – ${fmtDateShort(isoToTs(until))})`,
    `Sesiones: ${doneCount}/${scheduled} hechas · ${prSets.length} récords`,
    '',
    'FUERZA (1RM calibración → mejor 1RM estimado · Training Max inicial → actual)',
    ...lifts.map((l) => `- ${l.name}: ${l.rm ? fmtKg(l.rm) : '—'} → ${l.best ? fmtKg(l.best) : '—'} kg · TM ${l.tm0 != null ? fmtKg(l.tm0) : '—'} → ${l.tmNow != null ? fmtKg(l.tmNow) : '—'} kg`),
    ...(accs.length ? ['', 'ACCESORIOS (primer peso → último)', ...accs.map((a) => `- ${a.name}: ${fmtKg(a.first!)} → ${fmtKg(a.last!)} kg`)] : []),
    '',
    'CUERPO',
    w0 != null && w1 != null ? `- Peso (tendencia): ${fmtKg(Math.round(w0 * 10) / 10)} → ${fmtKg(Math.round(w1 * 10) / 10)} kg (${sign(w1 - w0)} kg, ${sign((w1 - w0) / weeks)} kg/semana)` : '- Peso: sin datos',
    ...mDiffs.map((m) => `- ${m.label}: ${fmtCm(m.a)} → ${fmtCm(m.b)} cm (${sign(m.b - m.a, fmtCm)})`),
    '',
    'NUTRICIÓN Y ACTIVIDAD',
    `- Días registrados: ${logged.length}/${dates.length}`,
    t && kcalAvg != null ? `- Calorías: media ${fmtK(kcalAvg)} kcal (objetivo ${fmtK(t.kcal)}) · ${inRange} días dentro de ±10 %` : '- Calorías: sin datos',
    t && protAvg != null ? `- Proteína: media ${fmtK(protAvg)} g (objetivo ${t.protein} g)` : '',
    stepsAvg != null ? `- Pasos: media ${fmtK(stepsAvg)} al día (${stepsList.length} días apuntados)` : '- Pasos: sin datos',
    data.pet ? `- Michi: ${petGood} días cumplidos` : '',
    '',
    'SENSACIONES (media 1–5)',
    ...feels.map((f) => `- ${f.label}: ${f.v != null ? one(f.v) : '—'}`),
  ]
    .filter((x) => x !== '')
    .join('\n')
    .replace(/\n(?=[A-ZÁÉÍÓÚ]{4})/g, '\n\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      toast('Resumen copiado: pégalo en el chat para analizarlo', { tone: 'success', duration: 3500 });
    } catch {
      toast('No se pudo copiar');
    }
  };

  return (
    <Page title="Informe del ciclo" back>
      <div className="rep-hero">
        <span className="rep-hero__k">{finished ? 'Ciclo completado' : `Semana ${curWeek} de ${TOTAL_WEEKS}`}</span>
        <h2>{finished ? '¡17 semanas!' : 'Tu ciclo hasta hoy'}</h2>
        <div className="rep-hero__stats">
          <span>
            <b>
              {doneCount}/{scheduled}
            </b>
            sesiones
          </span>
          <span>
            <b>{prSets.length}</b>
            récords
          </span>
          <span>
            <b>{w0 != null && w1 != null ? sign(w1 - w0) : '—'}</b>
            kg
          </span>
        </div>
      </div>

      <div className="section-head">
        <h2>Fuerza</h2>
      </div>
      <div className="group">
        {lifts.map((l) => (
          <div key={l.id} className="group__row rep-row">
            <span className="rep-row__name">
              {l.name}
              <small className="muted">
                TM {l.tm0 != null ? fmtKg(l.tm0) : '—'} → {l.tmNow != null ? fmtKg(l.tmNow) : '—'} kg
              </small>
            </span>
            <span className="rep-row__v">
              {l.rm ? `${fmtKg(Math.round(l.rm))} → ` : ''}
              <b>{l.best ? fmtKg(Math.round(l.best)) : '—'}</b> kg
              {l.rm && l.best && l.best > l.rm && <small className="rep-up">+{Math.round(((l.best - l.rm) / l.rm) * 100)} %</small>}
            </span>
          </div>
        ))}
      </div>
      <p className="hint group-hint">1RM de la calibración → mejor 1RM estimado del ciclo. Debajo, el Training Max inicial y el actual.</p>

      {accs.length > 0 && (
        <>
          <div className="section-head">
            <h2>Accesorios</h2>
          </div>
          <div className="group">
            {accs.map((a) => (
              <div key={a.name} className="group__row rep-row">
                <span className="rep-row__name">{a.name}</span>
                <span className="rep-row__v">
                  {fmtKg(a.first!)} → <b>{fmtKg(a.last!)}</b> kg
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="section-head">
        <h2>Cuerpo</h2>
      </div>
      <div className="group">
        <div className="group__row rep-row">
          <span className="rep-row__name">
            Peso (tendencia)
            {w0 != null && w1 != null && <small className="muted">{sign((w1 - w0) / weeks)} kg por semana</small>}
          </span>
          <span className="rep-row__v">{w0 != null && w1 != null ? <>{fmtKg(Math.round(w0 * 10) / 10)} → <b>{fmtKg(Math.round(w1 * 10) / 10)}</b> kg</> : 'Sin datos'}</span>
        </div>
        {mDiffs.map((m) => (
          <div key={m.key} className="group__row rep-row">
            <span className="rep-row__name">{m.label}</span>
            <span className="rep-row__v">
              {fmtCm(m.a)} → <b>{fmtCm(m.b)}</b> cm <small className="muted">({sign(m.b - m.a, fmtCm)})</small>
            </span>
          </div>
        ))}
      </div>
      {pFirst && pLast && pFirst !== pLast && (
        <button className="rep-photos" onClick={() => push(() => <Compare />)}>
          <Thumb photo={pFirst} label={false} />
          <Thumb photo={pLast} label={false} />
          <span>
            {fmtDateShort(isoToTs(pFirst.date))} → {fmtDateShort(isoToTs(pLast.date))} · ver comparación
          </span>
        </button>
      )}

      <div className="section-head">
        <h2>Nutrición y actividad</h2>
      </div>
      <div className="group">
        <div className="group__row rep-row">
          <span className="rep-row__name">Días registrados</span>
          <span className="rep-row__v">
            <b>{logged.length}</b> de {dates.length}
          </span>
        </div>
        {t && kcalAvg != null && (
          <div className="group__row rep-row">
            <span className="rep-row__name">
              Calorías
              <small className="muted">{inRange} días dentro de ±10 %</small>
            </span>
            <span className="rep-row__v">
              <b>{fmtK(kcalAvg)}</b> / {fmtK(t.kcal)} kcal
            </span>
          </div>
        )}
        {t && protAvg != null && (
          <div className="group__row rep-row">
            <span className="rep-row__name">Proteína media</span>
            <span className="rep-row__v">
              <b>{fmtK(protAvg)}</b> / {t.protein} g
            </span>
          </div>
        )}
        <div className="group__row rep-row">
          <span className="rep-row__name">Pasos al día</span>
          <span className="rep-row__v">
            <b>{stepsAvg != null ? fmtK(stepsAvg) : '—'}</b>
          </span>
        </div>
        {data.pet && (
          <div className="group__row rep-row">
            <span className="rep-row__name">Días cumplidos (Michi)</span>
            <span className="rep-row__v">
              <b>{petGood}</b>
            </span>
          </div>
        )}
      </div>

      <div className="section-head">
        <h2>Sensaciones</h2>
      </div>
      <div className="kpis">
        {feels.map((f) => (
          <div key={f.key} className="kpi">
            <span className="kpi__label">
              {f.emoji} {f.label.split(' ')[0]}
            </span>
            <span className="kpi__value">{f.v != null ? one(f.v) : '—'}</span>
            <span className="delta delta--same">media</span>
          </div>
        ))}
      </div>

      <div className="form" style={{ marginTop: 18 }}>
        <button className="btn btn--primary btn--block btn--lg rep-copy" onClick={() => void copy()}>
          <ClipboardCopy size={18} /> Copiar resumen
        </button>
        <p className="hint" style={{ textAlign: 'center' }}>
          <Trophy size={13} /> Pega el resumen en el chat con Claude para analizar el ciclo y preparar el siguiente.
        </p>
      </div>
    </Page>
  );
}
