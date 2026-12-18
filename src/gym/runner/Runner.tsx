import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, History, Info, List, Pencil, Repeat, RotateCcw, SkipForward, Trophy } from 'lucide-react';
import { PromptSheet } from '../../ui/PromptSheet';
import { useGym } from '../store';
import { getSettings, useSettings } from '../../state/settings';
import { db } from '../../db/db';
import { ALTS, DAY, effectiveTarget, fmtLoad, recKey, swapExercise, oneRM, trainingMaxes, weekInfo, WAVES } from '../program';
import { lastTimeFor, previousFor, records, setE1RM, setsSummary } from '../history';
import { useGymSessions } from '../store';
import type { GymExerciseLog, GymSession, GymSet, ProgramConfig } from '../types';
import { setLabel, repsText, loadText, setHowTo, platesText } from './labels';
import { BigNumber } from './BigNumber';
import { nextPending, progress } from './cursor';
import { supersetBlocks } from '../program';
import { useNow } from './useNow';
import { armAlarm } from '../../lib/alarm';
import { setKeepAwake } from '../../lib/wakeLock';
import { ask, showActions, toast } from '../../ui/uiStore';
import { fmtKg } from '../../lib/format';
import { OverviewSheet } from './OverviewSheet';
import { FinishView } from './FinishView';
import { NoteBox, PastNotes } from './notes';

const clock = (sec: number) => {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
};

function defOf(e: GymExerciseLog) {
  return DAY(e.exId.slice(0, 2) as 'd1').exercises.find((x) => x.id === e.exId);
}

/** Feedback inmediato al completar series clave (calibración y AMRAP). */
async function feedback(session: GymSession, e: GymExerciseLog, s: GymSet) {
  const cfg = (await getSettings()).program;
  if (!cfg) return;
  const others = (await db.gymSessions.toArray()).filter((x) => x.id !== session.id);
  const all = [...others, session];
  // Récord: supera el mejor 1RM estimado de este ejercicio (sesiones anteriores y series de hoy).
  const v = setE1RM(e, s, cfg);
  const prev = records(others.filter((x) => x.status === 'done'), cfg).get(recKey(e));
  if (v != null && prev) {
    const today = Math.max(0, ...session.exercises.filter((x) => recKey(x) === recKey(e)).flatMap((x) => x.sets.filter((y) => y.id !== s.id).map((y) => setE1RM(x, y, cfg) ?? 0)));
    const before = Math.max(prev.value, today);
    if (v > before + 0.05) {
      toast(`¡Récord en ${e.name.toLowerCase()}! 1RM estimado ${fmtKg(Math.round(v * 10) / 10)} kg (antes ${fmtKg(Math.round(before * 10) / 10)})`, {
        tone: 'accent',
        icon: <Trophy size={18} />,
        duration: 5000,
      });
      useGym.getState().mutate((x) => {
        for (const ex of x.exercises) for (const st of ex.sets) if (st.id === s.id) st.pr = true;
      });
    }
  }
  if (!e.lift || e.swap) return;
  if (s.kind === 'top') {
    const rm = oneRM(e.lift, all, cfg);
    const tm = trainingMaxes(e.lift, all, cfg)[0];
    if (rm && tm) toast(`1RM estimado: ${fmtKg(rm.value)} kg · Training Max: ${fmtKg(tm)} kg`, { tone: 'accent', icon: <Trophy size={18} />, duration: 4500 });
  }
  if (s.kind === 'amrap') {
    const info = weekInfo(session.week);
    const w = info.wave ?? 0;
    const tms = trainingMaxes(e.lift, all, cfg);
    const extra = Math.max(0, Math.min((s.reps ?? 0) - WAVES[w].reps, 10));
    const nextName = w < 3 ? `la ola de ${WAVES[w + 1].reps}s` : 'el siguiente ciclo';
    toast(
      extra > 0
        ? `+${extra} reps sobre el mínimo: Training Max sube a ${fmtKg(tms[w + 1] ?? 0)} kg para ${nextName}`
        : `Training Max se mantiene en ${fmtKg(tms[w + 1] ?? 0)} kg para ${nextName}`,
      { tone: 'accent', icon: <Trophy size={18} />, duration: 5000 },
    );
  }
}

function SetView({ session, cfg }: { session: GymSession; cfg: ProgramConfig }) {
  const { ex: ei, set: si } = session.cursor;
  const e = session.exercises[ei];
  const s = e.sets[si];
  const def = defOf(e);
  const target = effectiveTarget(e, s, cfg);
  // Apuntas el peso de todas las series (salvo calentamientos): viene puesto el objetivo, cámbialo si usaste otro.
  const askWeight = s.ask.weight || s.kind !== 'warmup';
  const prevWeight = [...e.sets.slice(0, si)].reverse().find((x) => x.weight != null)?.weight ?? null;
  const [weight, setWeight] = useState<number | null>(null);
  const [reps, setReps] = useState<number | null>(null);
  const [rir, setRir] = useState<number | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [otherWeight, setOtherWeight] = useState(false);
  const [customSwap, setCustomSwap] = useState(false);
  const sessions = useGymSessions();
  const last = useMemo(() => (sessions ? lastTimeFor(sessions, session, ei, si) : null), [sessions, session, ei, si]);
  const prevEx = useMemo(() => (sessions ? previousFor(sessions, session, ei) : null), [sessions, session, ei]);

  useEffect(() => {
    setWeight(s.weight ?? target ?? (askWeight ? prevWeight : null));
    setReps(s.reps ?? s.targetReps);
    setRir(s.rir ?? (s.kind === 'top' ? 2 : null));
    setShowInfo(false);
    setOtherWeight(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.id]);

  const firstOfExercise = si === 0 || e.sets.slice(0, si).every((x) => !x.done && !x.skipped);
  // Superserie: ejercicios del bloque (se alternan serie a serie).
  const block = e.superset ? supersetBlocks(session.exercises).find((b) => b.includes(ei)) : undefined;
  const weightStep = e.kind === 'acc' && def ? Math.max(def.inc, 1) : cfg.rounding;
  const plates = platesText(e, askWeight ? weight : target, cfg);
  const total = session.exercises.length;

  const complete = () => {
    armAlarm();
    const askW = askWeight || otherWeight;
    if (askW && weight == null) return toast(e.bodyweight ? 'Escribe el lastre (0 si es sin lastre)' : 'Escribe el peso que has usado');
    if (s.ask.reps && (reps == null || reps < 0)) return toast('Escribe las repeticiones');
    const now = Date.now();
    let done!: GymSession;
    useGym.getState().mutate((x) => {
      const set = x.exercises[ei].sets[si];
      set.weight = askW ? weight : target;
      set.reps = s.ask.reps ? reps : s.targetReps;
      set.rir = s.ask.rir ? rir : null;
      set.done = true;
      set.skipped = false;
      set.doneAt = now;
      const nxt = nextPending(x, { ex: ei, set: si });
      if (nxt) {
        x.cursor = nxt;
        x.rest = set.restSec > 0 ? { endsAt: now + set.restSec * 1000, duration: set.restSec } : null;
      } else {
        x.cursor = { ex: x.exercises.length, set: 0 };
        x.rest = null;
      }
      done = x;
    });
    void feedback(done, done.exercises[ei], done.exercises[ei].sets[si]);
  };

  const doSwap = (name: string, bw?: boolean) => {
    useGym.getState().mutate((x) => swapExercise(x.exercises[ei], name, bw));
    const back = e.swap && name === e.swap.from;
    toast(back ? `Vuelves a ${name.toLowerCase()}` : `Cambiado por ${name.toLowerCase()}`, { tone: 'success' });
  };
  const openSwap = () => {
    const orig = e.swap?.from ?? e.name;
    const alts = (ALTS[e.exId] ?? []).filter((a) => a.name !== e.name && a.name !== orig);
    showActions({
      title: `Cambiar ${orig.toLowerCase()}`,
      message:
        e.kind === 'main'
          ? 'Úsalo si la máquina o la barra están ocupadas. Apunta el peso que uses: esta vez no cuenta para tu Training Max.'
          : 'Úsalo si la máquina está ocupada. Apunta el peso que uses: la progresión de este ejercicio sigue donde la dejaste.',
      actions: [
        ...(e.swap ? [{ label: `Volver a ${orig}`, icon: <RotateCcw size={18} />, onSelect: () => doSwap(orig) }] : []),
        ...alts.map((a) => ({ label: a.name, icon: <Repeat size={18} />, onSelect: () => doSwap(a.name, a.bw) })),
        { label: 'Otro ejercicio…', icon: <Pencil size={18} />, onSelect: () => setCustomSwap(true) },
      ],
    });
  };

  const skip = () =>
    useGym.getState().mutate((x) => {
      x.exercises[ei].sets[si].skipped = true;
      const nxt = nextPending(x, { ex: ei, set: si });
      x.cursor = nxt ?? { ex: x.exercises.length, set: 0 };
      x.rest = null;
    });

  return (
    <div className="rset" key={s.id}>
      <div className="rset__ex">
        <span className="rset__count">
          Ejercicio {ei + 1} de {total}
          <button className="rset__swap" onClick={openSwap}>
            <Repeat size={14} /> Cambiar ejercicio
          </button>
        </span>
        <h2 className="rset__name">{e.name}</h2>
        {block && (
          <span className="rset__ss">
            <b>Superserie</b>
            {block.map((i) => (
              <span key={i} className={i === ei ? 'is-on' : ''}>
                {session.exercises[i].name}
              </span>
            ))}
          </span>
        )}
        {e.swap ? (
          <span className="rset__note rset__note--swap">
            Sustituye a {e.swap.from}
            {e.kind === 'main' ? ' · las cargas son orientativas' : ''}
          </span>
        ) : (
          def?.note && <span className="rset__note">{def.note}</span>
        )}
      </div>
      {(firstOfExercise || showInfo) && (
        <div className="rset__what">
          <span className="rset__what-k">Qué hacer</span>
          <p>{e.instructions}</p>
          {prevEx && (
            <div className="rset__prev">
              <span className="rset__prev-k">
                <History size={14} /> {prevEx.exact ? 'Lo que apuntaste la semana equivalente' : 'Lo que apuntaste la última vez'} · sem. {prevEx.session.week}, {prevEx.label}
              </span>
              <b>{setsSummary(prevEx.exercise)}</b>
            </div>
          )}
        </div>
      )}
      {(firstOfExercise || showInfo) && <PastNotes recKey={recKey(e)} currentId={session.id} />}
      {e.note?.trim() && !firstOfExercise && (
        <div className="pnotes pnotes--today">
          <span className="pnotes__k">Tu nota de hoy</span>
          <p>{e.note}</p>
        </div>
      )}
      <div className={`rset__card rset__card--${s.kind}`}>
        <div className="rset__label">
          <span>{setLabel(e, si)}</span>
          {!firstOfExercise && (
            <button className="icon-btn icon-btn--muted" onClick={() => setShowInfo((v) => !v)} aria-label="Ver qué hacer">
              <Info size={18} />
            </button>
          )}
        </div>
        <div className="rset__target">
          <b>{loadText(e, s, cfg)}</b>
          <span>× {repsText(e, s)}</span>
          {s.targetRir && s.kind !== 'amrap' && s.kind !== 'plus' && <small>RIR {s.targetRir}</small>}
        </div>
        {plates && <div className="rset__plates">{plates}</div>}
        <p className="rset__how">{setHowTo(e, s, e.kind === 'acc' && e.phase !== 'descarga' ? def?.inc : undefined)}</p>
        {last && (
          <div className="rset__last">
            <History size={15} />
            <span>
              {last.exact ? 'Semana equivalente' : 'La última vez'} <small>· sem. {last.week}, {last.label}</small>
            </span>
            <b>
              {fmtLoad(last.weight, e.bodyweight) || '—'} × {last.reps}
              {last.rir != null ? ` @${last.rir}` : ''}
            </b>
          </div>
        )}
      </div>

      {(askWeight || s.ask.reps || s.ask.rir || otherWeight) && (
        <div className="rset__inputs">
          {(askWeight || otherWeight) && (
            <BigNumber
              label={e.bodyweight ? 'Lastre (kg) · negativo = asistida' : 'Peso (kg)'}
              value={weight}
              onChange={setWeight}
              step={weightStep}
              min={e.bodyweight ? -200 : 0}
            />
          )}
          {s.ask.reps && <BigNumber label="Repeticiones" value={reps} onChange={setReps} decimal={false} />}
          {s.ask.rir && <BigNumber label="RIR (reps en reserva)" value={rir} onChange={setRir} step={1} />}
        </div>
      )}

      <div className="rset__actions">
        <button className="btn btn--primary btn--block btn--lg" onClick={complete}>
          Serie hecha
        </button>
        {!askWeight && !otherWeight && target != null && (
          <button className="link-btn rset__other" onClick={() => setOtherWeight(true)}>
            He usado otro peso
          </button>
        )}
        <button className="btn btn--danger-plain rset__skip" onClick={skip}>
          <SkipForward size={16} /> Saltar esta serie
        </button>
      </div>
      <PromptSheet
        open={customSwap}
        title="¿Qué ejercicio haces?"
        placeholder="Press con mancuernas"
        onClose={() => setCustomSwap(false)}
        onSubmit={(v) => {
          const n = v.trim();
          if (n) doSwap(n.charAt(0).toUpperCase() + n.slice(1));
        }}
      />
    </div>
  );
}

function RestView({ session, cfg }: { session: GymSession; cfg: ProgramConfig }) {
  const rest = session.rest!;
  const now = useNow(true, 250);
  const left = Math.max(0, (rest.endsAt - now) / 1000);
  const pct = Math.min(1, 1 - left / rest.duration);
  const { ex: ei, set: si } = session.cursor;
  const e = session.exercises[ei];
  const s = e?.sets[si];
  // Ejercicio de la última serie hecha: si cambia, se avisa de que empieza otro ejercicio.
  let lastEx = -1;
  let lastAt = 0;
  session.exercises.forEach((x, i) => x.sets.forEach((y) => {
    if ((y.doneAt ?? 0) > lastAt) {
      lastAt = y.doneAt!;
      lastEx = i;
    }
  }));
  const sameBlock = !!e?.superset && session.exercises[lastEx]?.superset === e.superset;
  const newExercise = lastEx !== -1 && lastEx !== ei && !sameBlock;
  const R = 108;
  const C = 2 * Math.PI * R;
  const adjust = (d: number) =>
    useGym.getState().mutate((x) => {
      if (!x.rest) return;
      x.rest.endsAt += d * 1000;
      x.rest.duration = Math.max(1, x.rest.duration + d);
      if (x.rest.endsAt <= Date.now()) x.rest = null;
    });
  return (
    <div className="rrest">
      <span className="rrest__k">Descanso</span>
      <div className="rrest__ring">
        <svg width={250} height={250} viewBox="0 0 250 250">
          <circle cx={125} cy={125} r={R} className="rrest__track" />
          <circle cx={125} cy={125} r={R} className="rrest__fill" strokeDasharray={C} strokeDashoffset={C * pct} transform="rotate(-90 125 125)" />
        </svg>
        <span className="rrest__time">{clock(Math.ceil(left))}</span>
      </div>
      <div className="rrest__btns">
        <button className="rrest__btn" onClick={() => adjust(-15)}>
          −15 s
        </button>
        <button className="rrest__btn rrest__btn--skip" onClick={() => useGym.getState().mutate((x) => void (x.rest = null))}>
          Saltar descanso
        </button>
        <button className="rrest__btn" onClick={() => adjust(15)}>
          +15 s
        </button>
      </div>
      {lastEx >= 0 && <NoteBox exIndex={lastEx} />}
      {lastEx >= 0 && newExercise && <PastNotes recKey={session.exercises[ei] ? recKey(session.exercises[ei]) : ''} currentId={session.id} />}
      {e && s && (
        <div className="rrest__next">
          <span className="rrest__next-k">{newExercise ? 'Siguiente ejercicio' : 'A continuación'}</span>
          <b>{e.name}</b>
          <span>
            {setLabel(e, si)} · {loadText(e, s, cfg)} × {repsText(e, s)}
          </span>
          {newExercise && <p>{e.instructions}</p>}
        </div>
      )}
    </div>
  );
}

export function Runner() {
  const session = useGym((x) => x.session);
  const expanded = useGym((x) => x.expanded);
  const s0 = useSettings();
  const now = useNow(!!session && expanded, 1000);
  const [overview, setOverview] = useState(false);

  useEffect(() => {
    setKeepAwake(!!session);
  }, [session]);

  // Cuando acaba el descanso, se pasa solo a la siguiente serie.
  const resting = !!session?.rest && session.rest.endsAt > now;
  const finished = useMemo(() => !!session && nextPending(session, null) === null, [session]);

  if (!session || !s0.program) return <div className="runner" aria-hidden />;
  const p = progress(session);
  const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
  const curEx = session.exercises[session.cursor.ex];
  const curSet = curEx?.sets[session.cursor.set];

  const close = async () => {
    const r = await ask({
      title: '¿Descartar la sesión?',
      message: 'Se borrará lo registrado en esta sesión.',
      confirmText: 'Descartar',
      destructive: true,
    });
    if (r === 'confirm') await useGym.getState().discard();
  };

  return (
    <div className={`runner ${expanded ? 'is-open' : ''}`} aria-hidden={!expanded}>
      <header className="runner__head">
        <button className="icon-btn" onClick={() => useGym.getState().setExpanded(false)} aria-label="Minimizar">
          <ChevronDown size={28} />
        </button>
        <div className="runner__title">
          <b>
            {DAY(session.dayId).name} · {clock((now - session.startedAt) / 1000)}
          </b>
          <span>
            {curEx && curSet ? `${curEx.name} · ${setLabel(curEx, session.cursor.set)} · ` : finished ? 'Sesión completada · ' : ''}
            <strong className="runner__pct">{pct} %</strong>
          </span>
        </div>
        <button className="icon-btn" onClick={() => setOverview(true)} aria-label="Ver toda la sesión">
          <List size={24} />
        </button>
      </header>
      <div className="runner__bar">
        <span style={{ transform: `scaleX(${p.total ? p.done / p.total : 0})` }} />
      </div>
      <div className="runner__body">
        {finished ? <FinishView session={session} /> : resting ? <RestView session={session} cfg={s0.program} /> : <SetView session={session} cfg={s0.program} />}
      </div>
      <OverviewSheet open={overview} session={session} onClose={() => setOverview(false)} onDiscard={() => void close()} />
    </div>
  );
}

