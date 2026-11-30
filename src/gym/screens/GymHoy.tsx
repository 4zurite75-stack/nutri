import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { CalendarClock, CheckCircle2, ChevronRight, Moon, Play, RotateCcw } from 'lucide-react';
import { Page } from '../../ui/Page';
import { setSetting, useSettings } from '../../state/settings';
import { db } from '../../db/db';
import { useGym, useGymSessions } from '../store';
import { DAY, DAYS, MAX_MOVE, TOTAL_WEEKS, baseDate, buildSession, scheduledOn, sessionDate, sessionsOn, trainingMaxes, LIFTS, weekInfo, weekOn, withMove } from '../program';
import type { DayId, GymSession, ProgramConfig } from '../types';
import { addDays, dayLabel, fmtDateLong, fmtKg, isoDate, isoToTs } from '../../lib/format';
import { ProgramSetup } from './ProgramSetup';
import { StepsCard } from './StepsCard';
import { weightTrend } from '../../lib/adaptive';
import { confirm, showActions, toast } from '../../ui/uiStore';
import { push } from '../../nav/nav';
import { SessionDetail } from './GymHistory';
import { CycleReport } from './CycleReport';

const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const dfWd = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric' });
/** «lunes 30» */
const wd = (iso: string) => dfWd.format(new Date(iso + 'T12:00:00'));

export const doneFor = (sessions: GymSession[], week: number, day: DayId) =>
  sessions.find((s) => s.status === 'done' && s.week === week && s.dayId === day);

async function startSession(week: number, day: DayId) {
  const st = useGym.getState();
  if (st.session) {
    if (st.session.week === week && st.session.dayId === day) return st.setExpanded(true);
    const ok = await confirm({ title: 'Tienes otra sesión a medias', message: 'Termínala o descártala antes de empezar otra.', confirmText: 'Ver sesión' });
    if (ok) st.setExpanded(true);
    return;
  }
  await st.start(week, day);
}

/** Cambia una sesión de día: elige entre los próximos días (hasta 6 días respecto a su día original). */
export function moveSession(cfg: ProgramConfig, week: number, day: DayId) {
  const today = isoDate();
  const base = baseDate(cfg, week, day);
  const cur = sessionDate(cfg, week, day);
  const opts: string[] = [];
  for (let i = -MAX_MOVE; i <= MAX_MOVE && opts.length < 7; i++) {
    const d = addDays(base, i);
    if (d >= today && d !== cur) opts.push(d);
  }
  const name = DAY(day).name;
  const label = (d: string) => {
    const others = sessionsOn(cfg, d).filter((x) => !(x.week === week && x.day === day));
    const lab = dayLabel(d);
    return `${lab}${d === base ? ' (su día)' : ''}${others.length ? ` · junto con ${DAY(others[0].day).short}` : ''}`;
  };
  showActions({
    title: `¿A qué día pasas ${name}?`,
    message: `Semana ${week}. ${cur === base ? 'Ahora está' : 'Ahora la tienes'} el ${wd(cur)}. El resto del programa no cambia.`,
    actions: opts.map((d) => ({
      label: label(d),
      icon: <CalendarClock size={18} />,
      onSelect: async () => {
        await setSetting('program', withMove(cfg, week, day, d));
        toast(`${name} pasa a ${dayLabel(d).toLowerCase()}`, { tone: 'success' });
      },
    })),
  });
}

export function GymHoy() {
  const s = useSettings();
  const sessions = useGymSessions() ?? [];
  const active = useGym((x) => x.session);
  const weights = useLiveQuery(() => db.weights.toArray(), [], []);
  const cfg = s.program;
  const today = isoDate();

  const todayList = cfg ? sessionsOn(cfg, today) : [];
  const todays = todayList.find((x) => !doneFor(sessions, x.week, x.day)) ?? todayList[0] ?? null;
  const alsoToday = todayList.filter((x) => x !== todays && !doneFor(sessions, x.week, x.day));
  const week = cfg ? Math.max(1, Math.min(TOTAL_WEEKS, weekOn(cfg, today))) : 1;
  const info = weekInfo(week);
  const preview = useMemo(() => (cfg && todays ? buildSession(todays.week, todays.day, sessions, cfg, 'preview') : null), [cfg, todays?.week, todays?.day, sessions]);

  if (s.loading) return <Page title="Gym" large />;
  if (!cfg) {
    const t = weightTrend(weights);
    return (
      <Page title="Gym" large>
        <ProgramSetup suggestedWeight={t.length ? t[t.length - 1].trend : s.profile?.startWeightKg} />
      </Page>
    );
  }

  const started = today >= cfg.startDate;
  const finished = weekOn(cfg, today) > TOTAL_WEEKS;
  const todayDone = todays ? doneFor(sessions, todays.week, todays.day) : undefined;
  const isActiveToday = active && todays && active.week === todays.week && active.dayId === todays.day;
  // Sesiones de esta semana que ya pasaron y no se hicieron.
  const missed = DAYS.filter((d) => {
    const date = sessionDate(cfg, week, d.id);
    return date < today && !doneFor(sessions, week, d.id) && !(active && active.week === week && active.dayId === d.id);
  });
  const next = (() => {
    for (let i = 1; i <= 14; i++) {
      const d = addDays(today, i);
      const sc = scheduledOn(cfg, d);
      if (sc) return { date: d, ...sc };
    }
    return null;
  })();
  const calibrated = LIFTS.filter((l) => trainingMaxes(l.id, sessions, cfg)[0] != null).length;
  const monday = addDays(cfg.startDate, (week - 1) * 7);

  return (
    <Page title="Gym" large>
      {!started ? (
        <section className="ghero ghero--rest">
          <span className="ghero__kicker">El programa empieza el {fmtDateLong(isoToTs(cfg.startDate)).toLowerCase()}</span>
          <h2 className="ghero__title">Aún no ha empezado</h2>
        </section>
      ) : finished ? (
        <section className="ghero">
          <span className="ghero__kicker">17 semanas completadas</span>
          <h2 className="ghero__title">¡Ciclo terminado!</h2>
          <p className="ghero__text">Mira tu informe final y pégalo en el chat para preparar el siguiente ciclo.</p>
          <button className="btn btn--block btn--lg ghero__btn" onClick={() => push(() => <CycleReport />)}>
            Ver informe del ciclo
          </button>
        </section>
      ) : todays ? (
        <section className={`ghero ${todayDone ? 'ghero--done' : ''}`}>
          <div className="ghero__top">
            <span className="ghero__kicker">
              Semana {todays.week} de {TOTAL_WEEKS} · {weekInfo(todays.week).label}
            </span>
          </div>
          <h2 className="ghero__title">{DAY(todays.day).name}</h2>
          <p className="ghero__date">
            {fmtDateLong(isoToTs(today))}
            {baseDate(cfg, todays.week, todays.day) !== today && ` · movida desde el ${wd(baseDate(cfg, todays.week, todays.day))}`}
          </p>
          {preview && !todayDone && (
            <ol className="ghero__list">
              {preview.exercises.map((e) => (
                <li key={e.exId}>
                  <b>{e.name}</b>
                  <span>{e.instructions.split('. ')[0]}</span>
                </li>
              ))}
            </ol>
          )}
          {todayDone ? (
            <button className="btn btn--block ghero__btn ghero__btn--ghost" onClick={() => push(() => <SessionDetail id={todayDone.id} />)}>
              <CheckCircle2 size={20} /> Sesión completada · ver resumen
            </button>
          ) : (
            <button className="btn btn--block btn--lg ghero__btn" onClick={() => void startSession(todays.week, todays.day)}>
              <Play size={20} fill="currentColor" /> {isActiveToday ? 'Continuar sesión' : 'Empezar sesión'}
            </button>
          )}
          {!todayDone && !isActiveToday && (
            <button className="ghero__move" onClick={() => moveSession(cfg, todays.week, todays.day)}>
              <CalendarClock size={17} /> Cambiar de día
            </button>
          )}
        </section>
      ) : (
        <section className="ghero ghero--rest">
          <span className="ghero__kicker">
            Semana {week} · {info.label}
          </span>
          <h2 className="ghero__title">
            <Moon size={26} /> Hoy descansas
          </h2>
          {next && (
            <p className="ghero__text">
              Próxima sesión: <b>{DAY(next.day).name}</b> · {dayLabel(next.date).toLowerCase()}
            </p>
          )}
        </section>
      )}

      {active && !isActiveToday && (
        <button className="gpending gpending--active" onClick={() => useGym.getState().setExpanded(true)}>
          <span className="gpending__dot" />
          <span>
            <b>Sesión a medias:</b> {DAY(active.dayId).name} (semana {active.week})
          </span>
          <ChevronRight size={18} />
        </button>
      )}
      {alsoToday.map((x) => (
        <button key={`${x.week}-${x.day}`} className="gpending" onClick={() => void startSession(x.week, x.day)}>
          <Play size={18} />
          <span>
            <b>También hoy:</b> {DAY(x.day).name}. Tócalo para hacerla.
          </span>
          <ChevronRight size={18} />
        </button>
      ))}
      {started && !finished &&
        missed.map((d) => (
          <button key={d.id} className="gpending" onClick={() => void startSession(week, d.id)}>
            <RotateCcw size={18} />
            <span>
              <b>Pendiente:</b> {d.name} ({dayLabel(sessionDate(cfg, week, d.id)).toLowerCase()}). Tócalo para hacerla ahora.
            </span>
            <ChevronRight size={18} />
          </button>
        ))}

      {started && !finished && (
        <>
          <div className="section-head">
            <h2>Semana {week}</h2>
            <span className="muted">{info.label}</span>
          </div>
          <div className="gweek">
            {WEEKDAYS.map((l, i) => {
              const date = addDays(monday, i);
              const sc = sessionsOn(cfg, date)[0];
              const done = sc && doneFor(sessions, sc.week, sc.day);
              const state = !sc ? 'rest' : done ? 'done' : date < today ? 'missed' : date === today ? 'today' : 'next';
              const movable = sc && !done && date >= today;
              const moved = sc && baseDate(cfg, sc.week, sc.day) !== date;
              return (
                <button
                  key={i}
                  className={`gweek__day is-${state} ${moved ? 'is-moved' : ''}`}
                  disabled={!movable}
                  onClick={() => sc && moveSession(cfg, sc.week, sc.day)}
                  aria-label={sc ? `${DAY(sc.day).name}: cambiar de día` : undefined}
                >
                  <span className="gweek__l">{l}</span>
                  <span className="gweek__dot">{sc ? (done ? '✓' : DAY(sc.day).short.charAt(0)) : ''}</span>
                  <span className="gweek__n">{new Date(isoToTs(date)).getDate()}</span>
                </button>
              );
            })}
          </div>
          <p className="hint group-hint">Toca un día con sesión para cambiarla de día.</p>
        </>
      )}

      <div className="section-head">
        <h2>Training Max</h2>
        <span className="muted">{calibrated}/6 calibrados</span>
      </div>
      <div className="tmchips">
        {LIFTS.map((l) => {
          const tms = trainingMaxes(l.id, sessions, cfg);
          const w = info.wave ?? 0;
          const tm = tms[w];
          return (
            <div key={l.id} className={`tmchip ${tm == null ? 'is-pending' : ''}`}>
              <span>{l.short}</span>
              <b>{tm == null ? 'Calibrar' : `${fmtKg(tm)} kg`}</b>
            </div>
          );
        })}
      </div>
      {calibrated < 6 && (
        <p className="hint group-hint">El Training Max (90 % de tu 1RM) sale de la serie top de calibración de la semana 1.</p>
      )}

      <div className="hoy__cards">
        <StepsCard />
      </div>
    </Page>
  );
}
