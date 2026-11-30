import { ChevronLeft, ChevronRight, Trash2, X } from 'lucide-react';
import type { BodyPhoto } from '../../db/types';
import { db } from '../../db/db';
import { confirm } from '../../ui/uiStore';
import { fmtDateLong, fmtKg, isoToTs } from '../../lib/format';
import { FullPhoto } from './Thumb';
import { POSE_LABEL, weightOn } from './data';
import type { WeightEntry } from '../../db/types';

/** Visor a pantalla completa: pasa entre las fotos de la misma pose. */
export function PhotoViewer({ photos, id, weights, onChange, onClose }: { photos: BodyPhoto[]; id: string | null; weights: WeightEntry[]; onChange: (id: string) => void; onClose: () => void }) {
  const cur = photos.find((p) => p.id === id);
  if (!cur) return null;
  const same = photos.filter((p) => p.pose === cur.pose).sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt);
  const i = same.findIndex((p) => p.id === cur.id);
  const kg = weightOn(weights, cur.date);
  return (
    <div className="pviewer" role="dialog">
      <header className="pviewer__head">
        <button className="icon-btn" onClick={onClose} aria-label="Cerrar">
          <X size={26} />
        </button>
        <div className="pviewer__title">
          <b>{POSE_LABEL[cur.pose]}</b>
          <span>
            {fmtDateLong(isoToTs(cur.date))}
            {kg ? ` · ${fmtKg(kg)} kg` : ''}
          </span>
        </div>
        <button
          className="icon-btn"
          aria-label="Eliminar foto"
          onClick={async () => {
            if (!(await confirm({ title: '¿Eliminar esta foto?', confirmText: 'Eliminar', destructive: true }))) return;
            const next = same[i + 1] ?? same[i - 1];
            await db.photos.delete(cur.id);
            if (next) onChange(next.id);
            else onClose();
          }}
        >
          <Trash2 size={22} />
        </button>
      </header>
      <div className="pviewer__body">
        <FullPhoto photo={cur} />
      </div>
      <footer className="pviewer__foot">
        <button className="icon-btn" disabled={i <= 0} onClick={() => onChange(same[i - 1].id)} aria-label="Anterior">
          <ChevronLeft size={28} />
        </button>
        <span>
          {i + 1} de {same.length}
        </span>
        <button className="icon-btn" disabled={i >= same.length - 1} onClick={() => onChange(same[i + 1].id)} aria-label="Siguiente">
          <ChevronRight size={28} />
        </button>
      </footer>
    </div>
  );
}
