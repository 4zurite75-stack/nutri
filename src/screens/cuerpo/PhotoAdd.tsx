import { useRef, useState } from 'react';
import { Camera, X } from 'lucide-react';
import { Sheet, SheetHeader } from '../../ui/Sheet';
import { db } from '../../db/db';
import type { Pose } from '../../db/types';
import { compressPhoto } from '../../lib/image';
import { uid } from '../../lib/id';
import { isoDate } from '../../lib/format';
import { toast } from '../../ui/uiStore';
import { useObjectURL } from '../../ui/useObjectURL';
import { POSES } from './data';

function Slot({ label, file, onFile }: { label: string; file: File | null; onFile: (f: File | null) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const url = useObjectURL(file);
  return (
    <div className={`pslot ${file ? 'has-file' : ''}`}>
      <button className="pslot__btn" onClick={() => ref.current?.click()}>
        {url ? <img src={url} alt={label} /> : <Camera size={28} />}
        <span>{label}</span>
      </button>
      {file && (
        <button className="pslot__x" onClick={() => onFile(null)} aria-label={`Quitar ${label}`}>
          <X size={14} />
        </button>
      )}
      <input
        ref={ref}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          onFile(e.target.files?.[0] ?? null);
          e.target.value = '';
        }}
      />
    </div>
  );
}

export function PhotoAdd({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [date, setDate] = useState(isoDate());
  const [files, setFiles] = useState<Partial<Record<Pose, File | null>>>({});
  const [busy, setBusy] = useState(false);
  const count = Object.values(files).filter(Boolean).length;
  const close = () => {
    setFiles({});
    setDate(isoDate());
    onClose();
  };
  const save = async () => {
    setBusy(true);
    try {
      for (const p of POSES) {
        const f = files[p.value];
        if (!f) continue;
        const c = await compressPhoto(f);
        await db.photos.add({ id: uid(), date, pose: p.value, blob: c.blob, thumb: c.thumb, width: c.width, height: c.height, createdAt: Date.now() });
      }
      toast(count === 1 ? 'Foto guardada' : `${count} fotos guardadas`, { tone: 'success' });
      close();
    } catch {
      toast('No se pudo guardar alguna foto. Prueba con otra.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <Sheet open={open} onClose={close}>
      <SheetHeader
        title="Nuevas fotos"
        left={
          <button className="link-btn" onClick={close}>
            Cancelar
          </button>
        }
        right={
          <button className="link-btn is-bold" disabled={!count || busy} onClick={() => void save()}>
            {busy ? 'Guardando…' : 'Guardar'}
          </button>
        }
      />
      <div className="form" style={{ paddingBottom: 24 }}>
        <label className="field">
          <span className="field__label">Fecha</span>
          <input className="input" type="date" value={date} max={isoDate()} onChange={(e) => e.target.value && setDate(e.target.value)} />
        </label>
        <div className="pslots">
          {POSES.map((p) => (
            <Slot key={p.value} label={p.label} file={files[p.value] ?? null} onFile={(f) => setFiles({ ...files, [p.value]: f })} />
          ))}
        </div>
        <p className="hint">
          Toca cada recuadro para hacer la foto o elegirla de tu carrete. No hace falta rellenar las tres. Las fotos solo se guardan en este móvil (y en tus copias de seguridad).
        </p>
      </div>
    </Sheet>
  );
}
