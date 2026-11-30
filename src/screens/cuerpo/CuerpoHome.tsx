import { useState } from 'react';
import { Camera, Columns2, Plus, Ruler } from 'lucide-react';
import { Page } from '../../ui/Page';
import { Chip } from '../../ui/controls';
import { LineChart } from '../../charts/LineChart';
import { fmtDateShort, fmtKg, isoToTs } from '../../lib/format';
import { push } from '../../nav/nav';
import { Thumb } from './Thumb';
import { PhotoAdd } from './PhotoAdd';
import { PhotoViewer } from './PhotoViewer';
import { Compare } from './Compare';
import { MeasureSheet } from './MeasureSheet';
import { MEASURES, byDate, fmtCm, useMeasures, usePhotos, useWeights, weightOn, type MeasureKey } from './data';

/** Apartado «Cuerpo»: fotos del físico y medidas. `back` cuando se abre desde otro apartado. */
export function CuerpoHome({ back }: { back?: boolean }) {
  const photos = usePhotos();
  const measures = useMeasures();
  const weights = useWeights();
  const [adding, setAdding] = useState(false);
  const [measuring, setMeasuring] = useState(false);
  const [viewing, setViewing] = useState<string | null>(null);
  const [metric, setMetric] = useState<MeasureKey>('waist');
  const groups = byDate(photos);
  const dates = groups.length;
  const last = measures[measures.length - 1];
  const withMetric = measures.filter((m) => m[metric] != null);
  const first = (k: MeasureKey) => measures.find((m) => m[k] != null);

  return (
    <Page title="Cuerpo" large={!back} back={back}>
      <div className="section-head">
        <h2>Fotos</h2>
        {dates >= 2 && (
          <button className="link-btn" onClick={() => push(() => <Compare />)}>
            <Columns2 size={16} /> Comparar
          </button>
        )}
      </div>
      {photos.length === 0 ? (
        <div className="card pempty">
          <Camera size={34} />
          <b>Empieza tu registro</b>
          <p className="muted">Haz fotos de frente, perfil y espalda cada 2–4 semanas. Con el tiempo podrás comparar el antes y el después.</p>
          <button className="btn btn--primary" onClick={() => setAdding(true)}>
            <Camera size={18} /> Hacer las primeras fotos
          </button>
        </div>
      ) : (
        <>
          <div className="section">
            <button className="btn btn--tinted btn--block pbtn" onClick={() => setAdding(true)}>
              <Plus size={18} /> Añadir fotos
            </button>
          </div>
          {groups.map((g) => {
            const kg = weightOn(weights, g.date);
            return (
              <div key={g.date} className="pgroup">
                <div className="pgroup__head">
                  <b>{fmtDateShort(isoToTs(g.date))}</b>
                  {kg && <span className="muted"> · {fmtKg(kg)} kg</span>}
                </div>
                <div className="pgrid">
                  {g.photos.map((p) => (
                    <Thumb key={p.id} photo={p} onClick={() => setViewing(p.id)} />
                  ))}
                </div>
              </div>
            );
          })}
        </>
      )}
      <p className="hint group-hint">Consejo: misma luz, mismo sitio y misma hora (mejor por la mañana). Las fotos no salen de tu móvil.</p>

      <div className="section-head">
        <h2>Medidas</h2>
        <button className="link-btn" onClick={() => setMeasuring(true)}>
          <Plus size={16} /> Añadir
        </button>
      </div>
      {measures.length === 0 ? (
        <div className="card pempty">
          <Ruler size={34} />
          <b>Mide tu cuerpo</b>
          <p className="muted">La báscula no lo cuenta todo: si la cintura baja y el brazo sube, vas bien aunque el peso no se mueva. Mide cada 2 semanas.</p>
          <button className="btn btn--primary" onClick={() => setMeasuring(true)}>
            <Ruler size={18} /> Apuntar medidas
          </button>
        </div>
      ) : (
        <>
          <div className="group">
            {MEASURES.filter((m) => measures.some((x) => x[m.key] != null)).map((m) => {
              const lastV = [...measures].reverse().find((x) => x[m.key] != null)!;
              const f = first(m.key)!;
              const d = lastV[m.key]! - f[m.key]!;
              return (
                <button key={m.key} className={`group__row mrow ${metric === m.key ? 'is-on' : ''}`} onClick={() => setMetric(m.key)}>
                  <span>{m.label}</span>
                  <span className="mrow__v">
                    <span>
                      <b>{fmtCm(lastV[m.key]!)}</b> cm
                    </span>
                    {f !== lastV && (
                      <small className={`mrow__d ${d < 0 ? 'is-down' : d > 0 ? 'is-up' : ''}`}>
                        {d >= 0 ? '+' : '−'}
                        {fmtCm(Math.abs(d))} desde {fmtDateShort(isoToTs(f.date))}
                      </small>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="section">
            <div className="chips-scroll">
              {MEASURES.filter((m) => measures.some((x) => x[m.key] != null)).map((m) => (
                <Chip key={m.key} active={metric === m.key} onClick={() => setMetric(m.key)}>
                  {m.label}
                </Chip>
              ))}
            </div>
          </div>
          <div className="chart-card" style={{ marginTop: 10 }}>
            {withMetric.length > 0 ? (
              <LineChart
                series={[{ name: MEASURES.find((m) => m.key === metric)!.label, points: withMetric.map((m) => ({ x: isoToTs(m.date), y: m[metric]! })) }]}
                unit="cm"
                fmtY={fmtCm}
              />
            ) : (
              <p className="muted" style={{ padding: 20, textAlign: 'center' }}>
                Sin datos de esta medida.
              </p>
            )}
          </div>
        </>
      )}

      <PhotoAdd open={adding} onClose={() => setAdding(false)} />
      <MeasureSheet open={measuring} onClose={() => setMeasuring(false)} last={last} />
      <PhotoViewer photos={photos} id={viewing} weights={weights} onChange={setViewing} onClose={() => setViewing(null)} />
    </Page>
  );
}
