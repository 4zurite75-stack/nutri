import { useState } from 'react';
import { Page } from '../../ui/Page';
import { Segmented } from '../../ui/controls';
import type { Pose } from '../../db/types';
import { fmtDateShort, fmtKg, isoToTs } from '../../lib/format';
import { FullPhoto } from './Thumb';
import { MEASURES, POSES, fmtCm, useMeasures, usePhotos, useWeights, weightOn } from './data';

/** Antes y después: dos fotos de la misma pose lado a lado, con el peso y las medidas de cada día. */
export function Compare() {
  const photos = usePhotos();
  const weights = useWeights();
  const measures = useMeasures();
  const [pose, setPose] = useState<Pose>('frente');
  const list = photos.filter((p) => p.pose === pose);
  const dates = [...new Set(list.map((p) => p.date))].sort();
  const [aSel, setA] = useState<string | null>(null);
  const [bSel, setB] = useState<string | null>(null);
  const a = aSel && dates.includes(aSel) ? aSel : dates[0];
  const b = bSel && dates.includes(bSel) ? bSel : dates[dates.length - 1];
  const pa = list.find((p) => p.date === a);
  const pb = [...list].reverse().find((p) => p.date === b);
  const ka = a ? weightOn(weights, a) : null;
  const kb = b ? weightOn(weights, b) : null;
  const days = a && b ? Math.round((isoToTs(b) - isoToTs(a)) / 86400000) : 0;
  // Medida más cercana (hasta 7 días) a cada fecha.
  const near = (date: string) =>
    measures.reduce<(typeof measures)[number] | null>((best, m) => {
      const d = Math.abs(isoToTs(m.date) - isoToTs(date)) / 86400000;
      if (d > 7) return best;
      return !best || d < Math.abs(isoToTs(best.date) - isoToTs(date)) / 86400000 ? m : best;
    }, null);
  const ma = a ? near(a) : null;
  const mb = b ? near(b) : null;
  const diffs = MEASURES.filter((m) => ma?.[m.key] != null && mb?.[m.key] != null && ma !== mb).map((m) => ({ ...m, d: mb![m.key]! - ma![m.key]! }));

  const select = (value: string | undefined, onChange: (v: string) => void) => (
    <select className="input pcmp__sel" value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
      {dates.map((d) => (
        <option key={d} value={d}>
          {fmtDateShort(isoToTs(d))}
        </option>
      ))}
    </select>
  );

  return (
    <Page title="Comparar" back>
      <div className="section" style={{ paddingTop: 12 }}>
        <Segmented value={pose} options={POSES} onChange={setPose} />
      </div>
      {dates.length < 2 ? (
        <p className="hint group-hint">Necesitas fotos de {POSES.find((p) => p.value === pose)!.label.toLowerCase()} de al menos dos días distintos.</p>
      ) : (
        <>
          <div className="pcmp">
            {[
              { d: a, p: pa, k: ka, set: setA, label: 'Antes' },
              { d: b, p: pb, k: kb, set: setB, label: 'Después' },
            ].map((c) => (
              <div key={c.label} className="pcmp__col">
                <span className="pcmp__k">{c.label}</span>
                {c.p && <FullPhoto photo={c.p} />}
                {select(c.d, c.set)}
                <span className="pcmp__kg">{c.k ? `${fmtKg(c.k)} kg` : 'sin peso'}</span>
              </div>
            ))}
          </div>
          <div className="group" style={{ marginTop: 14 }}>
            <div className="group__row">
              <span>Tiempo</span>
              <span className="group__value">{days >= 14 ? `${Math.round(days / 7)} semanas` : `${days} días`}</span>
            </div>
            {ka != null && kb != null && (
              <div className="group__row">
                <span>Peso</span>
                <span className="group__value">
                  {kb - ka >= 0 ? '+' : '−'}
                  {fmtKg(Math.abs(Math.round((kb - ka) * 10) / 10))} kg
                </span>
              </div>
            )}
            {diffs.map((m) => (
              <div key={m.key} className="group__row">
                <span>{m.label}</span>
                <span className="group__value">
                  {m.d >= 0 ? '+' : '−'}
                  {fmtCm(Math.abs(m.d))} cm
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </Page>
  );
}
