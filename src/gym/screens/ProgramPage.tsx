import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Settings2 } from 'lucide-react';
import { Page } from '../../ui/Page';
import { setSetting, useSettings } from '../../state/settings';
import { useGymSessions } from '../store';
import { DAYS, KEY_EXERCISES, TOTAL_WEEKS, buildSession, sessionDate, weekInfo, weekOn, weeklySets, type Phase } from '../program';
import { e1rmSeries } from '../history';
import { fmtDateShort, fmtKg, fmt1, isoDate, isoToTs } from '../../lib/format';
import { push, pop } from '../../nav/nav';
import { doneFor } from './GymHoy';
import { ProgramFields } from './ProgramSetup';
import { NumField, parseNum } from '../../ui/fields';
import type { ProgramConfig } from '../types';
import { confirm, toast } from '../../ui/uiStore';
import { db } from '../../db/db';

const PHASE_SHORT: Record<Phase, string> = { calibracion: 'Cal', acumulacion: 'Acu', intensificacion: 'Int', realizacion: 'AMRAP', descarga: 'Desc', progresion: 'Sobrecarga' };
const MUSCLE_LABEL: Record<string, string> = {
  pecho: 'Pecho',
  dorsal: 'Dorsal ancho',
  espaldaAlta: 'Espalda alta',
  deltAnt: 'Deltoides anterior',
  deltLat: 'Deltoides lateral',
  deltPost: 'Deltoides posterior',
  biceps: 'Bíceps',
  triceps: 'Tríceps',
  cuadriceps: 'Cuádriceps',
  isquios: 'Isquios',
  gluteo: 'Glúteo',
  erectores: 'Erectores / lumbar',
  gemelos: 'Gemelos',
  abdomen: 'Abdomen',
};

export function ProgramPage() {
  const s = useSettings();
  const sessions = useGymSessions() ?? [];
  const cfg = s.program;
  const [volSel, setVolWeek] = useState<number | null>(null);
  if (!cfg) return <Page title="Programa" large><p className="muted" style={{ padding: 24 }}>Activa el programa en la pestaña Hoy.</p></Page>;
  const today = isoDate();
  const current = Math.max(1, Math.min(TOTAL_WEEKS, weekOn(cfg, today)));
  const info = weekInfo(current);
  const volWeek = volSel ?? current;
  const vol = weeklySets(volWeek);
  const volMax = Math.max(10, ...Object.values(vol));

  return (
    <Page
      title="Programa"
      large
      right={
        <button className="icon-btn" onClick={() => push(() => <ProgramSettings />)} aria-label="Ajustes del programa">
          <Settings2 size={22} />
        </button>
      }
    >
      <section className="ptl">
        <div className="ptl__head">
          <b>Semana {current} de {TOTAL_WEEKS}</b>
          <span className="muted">{info.label}</span>
        </div>
        <div className="ptl__bar">
          {Array.from({ length: TOTAL_WEEKS }, (_, i) => {
            const w = i + 1;
            const wi = weekInfo(w);
            return (
              <span key={w} className={`ptl__seg ph-${wi.phase} ${w === current ? 'is-current' : ''} ${w < current ? 'is-past' : ''}`} title={`Semana ${w}`}>
                {w}
              </span>
            );
          })}
        </div>
        <div className="ptl__legend">
          {(['acumulacion', 'intensificacion', 'realizacion', 'progresion', 'descarga'] as Phase[]).map((p) => (
            <span key={p}>
              <i className={`ph-${p}`} /> {PHASE_SHORT[p]}
            </span>
          ))}
        </div>
      </section>

      <div className="section-head">
        <h2>1RM estimados</h2>
      </div>
      <div className="group">
        {KEY_EXERCISES.map((k) => {
          const ser = e1rmSeries(sessions, k.key, cfg);
          const last = ser[ser.length - 1];
          const first = ser[0];
          return (
            <div key={k.key} className="group__row rep-row">
              <span className="rep-row__name">
                {k.name}
                <small className="muted">{last ? `Última vez: ${last.desc} (sem. ${last.week})` : 'Aún sin datos'}</small>
              </span>
              <span className="rep-row__v">
                <b>{last ? fmtKg(Math.round(last.value)) : '—'}</b> kg
                {first && last && first !== last && (
                  <small className={last.value >= first.value ? 'rep-up' : 'muted'}>
                    {last.value >= first.value ? '+' : '−'}
                    {fmtKg(Math.abs(Math.round(last.value - first.value)))} kg
                  </small>
                )}
              </span>
            </div>
          );
        })}
      </div>
      <p className="hint group-hint">
        Mismos ejercicios todas las semanas. Cada sesión la app apunta a un 1RM un 1 % mayor: te pide más reps o, al pasar del rango, más peso. Descarga en las semanas 9 y 17.
      </p>

      <div className="section-head">
        <h2>Semanas</h2>
      </div>
      <div className="group">
        {Array.from({ length: TOTAL_WEEKS }, (_, i) => {
          const w = i + 1;
          const wi = weekInfo(w);
          return (
            <button key={w} className={`group__row group__row--link wkrow ${w === current ? 'is-current' : ''}`} onClick={() => push(() => <WeekDetail week={w} />)}>
              <span className={`wkrow__n ph-${wi.phase}`}>{w}</span>
              <span className="wkrow__text">
                <b>{wi.label}</b>
                <small className="muted">
                  {fmtDateShort(isoToTs(sessionDate(cfg, w, 'd1')))} – {fmtDateShort(isoToTs(sessionDate(cfg, w, 'd3')))}
                </small>
              </span>
              <span className="wkrow__dots">
                {DAYS.map((d) => {
                  const done = doneFor(sessions, w, d.id);
                  const past = sessionDate(cfg, w, d.id) < today;
                  return <i key={d.id} className={done ? 'is-done' : past ? 'is-missed' : ''} />;
                })}
              </span>
              <ChevronRight size={16} className="muted" />
            </button>
          );
        })}
      </div>

      <div className="section-head">
        <h2>Series por músculo</h2>
        <span className="volnav">
          <button className="icon-btn" disabled={volWeek <= 1} onClick={() => setVolWeek(volWeek - 1)} aria-label="Semana anterior">
            <ChevronLeft size={20} />
          </button>
          <span className="muted">sem. {volWeek}</span>
          <button className="icon-btn" disabled={volWeek >= TOTAL_WEEKS} onClick={() => setVolWeek(volWeek + 1)} aria-label="Semana siguiente">
            <ChevronRight size={20} />
          </button>
        </span>
      </div>
      <p className="hint group-hint" style={{ marginTop: -4 }}>
        {weekInfo(volWeek).label}
      </p>
      <div className="chart-card">
        <div className="mbars">
          {Object.entries(vol)
            .sort((a, b) => b[1] - a[1])
            .map(([m, v]) => (
              <div key={m} className="mbar">
                <span className="mbar__label">{MUSCLE_LABEL[m]}</span>
                <span className="mbar__track">
                  <span className="mbar__fill" style={{ width: `${(v / volMax) * 100}%` }} />
                </span>
                <span className="mbar__val">{fmt1(v)}</span>
              </div>
            ))}
        </div>
        <p className="hint" style={{ padding: '0 4px' }}>
          Series efectivas de esa semana (sin calentamientos ni aproximaciones). Serie directa = 1, indirecta = 0,5.
        </p>
      </div>
    </Page>
  );
}

export function WeekDetail({ week }: { week: number }) {
  const s = useSettings();
  const sessions = useGymSessions() ?? [];
  const cfg = s.program;
  const wi = weekInfo(week);
  if (!cfg) return <Page title={`Semana ${week}`} back="Programa" />;
  return (
    <Page title={`Semana ${week}`} back="Programa">
      <div className="wd-head">
        <h2>Semana {week}</h2>
        <p className="muted">{wi.label}</p>
      </div>
      {DAYS.map((d) => {
        const done = doneFor(sessions, week, d.id);
        const plan = done ?? buildSession(week, d.id, sessions, cfg, 'preview');
        return (
          <div key={d.id} className="wd-ex">
            <div className="wd-ex__head">
              <span className="wd-ex__name">
                {d.name} · {fmtDateShort(isoToTs(sessionDate(cfg, week, d.id)))}
              </span>
              {done && <span className="pr-badge">Hecha</span>}
            </div>
            <div className="wd-sets">
              {plan.exercises.map((e) => (
                <div key={e.exId} className="wk-ex">
                  <b>{e.name}</b>
                  <span className="muted">{e.instructions}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <p className="hint group-hint">Las cargas de semanas futuras se recalculan con tus resultados (calibración, AMRAP y accesorios).</p>
    </Page>
  );
}

export function ProgramSettings() {
  const s = useSettings();
  const [cfg, setCfg] = useState<ProgramConfig | null>(s.program);
  useEffect(() => {
    if (!cfg && s.program) setCfg(s.program);
  }, [s.program, cfg]);
  if (!cfg) return <Page title="Ajustes del programa" back />;
  const setManual = (l: string, v: string) => setCfg({ ...cfg, manual1RM: { ...cfg.manual1RM, [l]: parseNum(v) ?? undefined } });
  return (
    <Page
      title="Ajustes del programa"
      back="Programa"
      right={
        <button
          className="link-btn is-bold"
          onClick={async () => {
            await setSetting('program', cfg);
            toast('Programa actualizado', { tone: 'success' });
            pop();
          }}
        >
          Guardar
        </button>
      }
    >
      <ProgramFields cfg={cfg} onChange={setCfg} />
      <div className="group-title">1RM manual (opcional)</div>
      <div className="form">
        <div className="numfield-grid">
          {KEY_EXERCISES.map((k) => (
            <NumField key={k.key} label={k.short} value={cfg.manual1RM[k.key] ? fmtKg(cfg.manual1RM[k.key]!) : ''} placeholder="Auto" unit="kg" onChange={(v) => setManual(k.key, v)} />
          ))}
        </div>
        <p className="hint" style={{ marginTop: -8 }}>
          Solo se usa mientras ese ejercicio no tenga datos: después manda lo que apuntas.
        </p>
      </div>
      <button
        className="btn btn--danger-plain"
        onClick={async () => {
          if (!(await confirm({ title: '¿Reiniciar el programa?', message: 'Se borrarán todas las sesiones del gym. La nutrición no se toca.', confirmText: 'Reiniciar', destructive: true }))) return;
          await db.gymSessions.clear();
          await setSetting('program', null);
          toast('Programa reiniciado');
          pop();
        }}
      >
        Reiniciar programa
      </button>
      <p className="hint group-hint">Redondeo de discos: {fmtKg(cfg.rounding)} kg.</p>
    </Page>
  );
}
