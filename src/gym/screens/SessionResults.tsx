import { ArrowUpRight, Equal, Target, Trophy } from 'lucide-react';
import type { GymSession, ProgramConfig } from '../types';
import { exDef, lastOneRM, oneRM, trainingMaxes, weekInfo, WAVES, fmtLoad, epley, liftDef } from '../program';
import { fmtKg } from '../../lib/format';

interface Row {
  name: string;
  icon: 'trophy' | 'up' | 'same' | 'target';
  main: string;
  sub?: string;
}

/** Qué ha cambiado tras una sesión: 1RM y TM calibrados, efecto del AMRAP y peso de los accesorios para la próxima vez. */
export function sessionResults(session: GymSession, all: GymSession[], cfg: ProgramConfig): Row[] {
  const rows: Row[] = [];
  const info = weekInfo(session.week);
  const upTo = all.filter((x) => x.id !== session.id).concat(session);
  for (const e of session.exercises) {
    const done = e.sets.filter((s) => s.done);
    if (!done.length) continue;
    if (e.swap) {
      rows.push({ name: e.name, icon: 'same', main: `${done.length} series hechas`, sub: `Sustituye a ${e.swap.from}: no cuenta para la progresión` });
      continue;
    }
    if (e.lift) {
      const top = e.sets.find((s) => s.kind === 'top' && s.done);
      if (top) {
        const rm = oneRM(e.lift, upTo, cfg);
        const tm = trainingMaxes(e.lift, upTo, cfg)[0];
        rows.push({
          name: e.name,
          icon: 'trophy',
          main: `1RM ${fmtKg(rm?.value ?? 0)} kg · TM ${fmtKg(tm ?? 0)} kg`,
          sub: `Serie top: ${fmtLoad(top.weight, e.bodyweight)} × ${top.reps} @ RIR ${top.rir ?? 2}`,
        });
        continue;
      }
      const amrap = e.sets.find((s) => s.kind === 'amrap' && s.done);
      if (amrap && info.wave != null) {
        const w = info.wave;
        const tms = trainingMaxes(e.lift, upTo, cfg);
        const extra = Math.max(0, Math.min((amrap.reps ?? 0) - WAVES[w].reps, 10));
        rows.push({
          name: e.name,
          icon: extra > 0 ? 'up' : 'same',
          main: `AMRAP: ${amrap.reps} reps con ${fmtLoad(amrap.weight, e.bodyweight)}`,
          sub: `Training Max ${fmtKg(tms[w] ?? 0)} → ${fmtKg(tms[w + 1] ?? 0)} kg (${extra > 0 ? `+${fmtKg(extra * liftDef(e.lift).inc)} kg` : 'sin cambio'})`,
        });
        continue;
      }
      const plus = e.sets.find((s) => s.kind === 'plus' && s.done);
      if (plus) {
        const load = (e.bodyweight ? cfg.bodyWeight : 0) + (plus.weight ?? 0);
        rows.push({ name: e.name, icon: 'target', main: `Serie «+»: ${plus.reps} reps con ${fmtLoad(plus.weight, e.bodyweight)}`, sub: `1RM estimado ese día: ${fmtKg(epley(load, plus.reps ?? 0, 1))} kg` });
        continue;
      }
      rows.push({ name: e.name, icon: 'same', main: `${done.length} series hechas` });
    } else {
      // Sobrecarga progresiva: mejor serie y 1RM estimado frente a la vez anterior.
      const def = exDef(e.exId);
      if (!def) continue;
      const before = all.filter((x) => x.id !== session.id && x.startedAt < session.startedAt);
      const now = lastOneRM(def, [session.status === 'done' ? session : { ...session, status: 'done' as const }], cfg);
      const prev = lastOneRM(def, before, cfg);
      const work = done.filter((x) => x.kind !== 'warmup' && x.weight != null && x.reps != null);
      if (!work.length) continue;
      const best = work.reduce((a, x) => ((x.weight ?? 0) * (1 + (x.reps ?? 0) / 30) > (a.weight ?? 0) * (1 + (a.reps ?? 0) / 30) ? x : a));
      const up = now != null && prev != null && now > prev + 0.05;
      rows.push({
        name: e.name,
        icon: info.phase === 'descarga' ? 'same' : up ? 'up' : 'same',
        main: `${fmtLoad(best.weight, e.bodyweight)} × ${best.reps}${best.rir != null ? ` @ RIR ${best.rir}` : ''} · reps ${work.map((x) => x.reps).join(', ')}`,
        sub:
          now == null
            ? undefined
            : `1RM estimado ${fmtKg(Math.round(now * 10) / 10)} kg${prev != null ? ` (antes ${fmtKg(Math.round(prev * 10) / 10)})` : ''}${up ? ': la próxima vez, más peso o más reps' : ''}`,
      });
    }
  }
  return rows;
}

export function ResultsList({ rows }: { rows: Row[] }) {
  return (
    <div className="group results">
      {rows.map((r, i) => (
        <div key={i} className="group__row results__row">
          <span className={`results__icon is-${r.icon}`}>
            {r.icon === 'trophy' ? <Trophy size={16} /> : r.icon === 'up' ? <ArrowUpRight size={16} /> : r.icon === 'target' ? <Target size={16} /> : <Equal size={16} />}
          </span>
          <span className="results__text">
            <b>{r.name}</b>
            <span>{r.main}</span>
            {r.sub && <small className="muted">{r.sub}</small>}
          </span>
        </div>
      ))}
    </div>
  );
}
