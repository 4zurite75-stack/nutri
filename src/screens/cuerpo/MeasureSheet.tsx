import { useState } from 'react';
import { Sheet, SheetHeader } from '../../ui/Sheet';
import { NumField, parseNum } from '../../ui/fields';
import { db } from '../../db/db';
import type { Measure } from '../../db/types';
import { isoDate } from '../../lib/format';
import { toast } from '../../ui/uiStore';
import { MEASURES, fmtCm, type MeasureKey } from './data';

export function MeasureSheet({ open, onClose, last }: { open: boolean; onClose: () => void; last?: Measure }) {
  const [date, setDate] = useState(isoDate());
  const [vals, setVals] = useState<Partial<Record<MeasureKey, string>>>({});
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  // Al abrir (o cambiar la fecha) se cargan las medidas que ya hubiera ese día.
  const key = open ? date : null;
  if (key !== loadedFor) {
    setLoadedFor(key);
    if (key)
      void db.measures.get(key).then((m) =>
        setVals(Object.fromEntries(MEASURES.map((x) => [x.key, m?.[x.key] != null ? fmtCm(m[x.key]!) : '']))),
      );
  }
  const any = MEASURES.some((m) => parseNum(vals[m.key] ?? '') != null);
  const close = () => {
    setDate(isoDate());
    onClose();
  };
  const save = async () => {
    const row: Measure = { date, createdAt: Date.now() };
    for (const m of MEASURES) {
      const n = parseNum(vals[m.key] ?? '');
      if (n != null && n > 0) row[m.key] = n;
    }
    await db.measures.put(row);
    toast('Medidas guardadas', { tone: 'success' });
    close();
  };
  return (
    <Sheet open={open} onClose={close}>
      <SheetHeader
        title="Medidas"
        left={
          <button className="link-btn" onClick={close}>
            Cancelar
          </button>
        }
        right={
          <button className="link-btn is-bold" disabled={!any} onClick={() => void save()}>
            Guardar
          </button>
        }
      />
      <div className="form" style={{ paddingBottom: 24 }}>
        <label className="field">
          <span className="field__label">Fecha</span>
          <input className="input" type="date" value={date} max={isoDate()} onChange={(e) => e.target.value && setDate(e.target.value)} />
        </label>
        <div className="numfield-grid">
          {MEASURES.map((m) => (
            <NumField
              key={m.key}
              label={m.label}
              unit="cm"
              value={vals[m.key] ?? ''}
              placeholder={last?.[m.key] != null ? fmtCm(last[m.key]!) : '—'}
              onChange={(v) => setVals({ ...vals, [m.key]: v })}
            />
          ))}
        </div>
        <div className="group steps">
          {MEASURES.map((m) => (
            <div key={m.key} className="group__row">
              <span>
                <b>{m.label}:</b> {m.hint}.
              </span>
            </div>
          ))}
        </div>
        <p className="hint">Mide siempre igual: por la mañana, en ayunas y antes de entrenar. No hace falta rellenarlas todas.</p>
      </div>
    </Sheet>
  );
}
