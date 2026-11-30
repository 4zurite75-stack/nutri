import { useObjectURL } from '../../ui/useObjectURL';
import type { BodyPhoto } from '../../db/types';
import { POSE_LABEL } from './data';

export function Thumb({ photo, onClick, label = true }: { photo: BodyPhoto; onClick?: () => void; label?: boolean }) {
  const url = useObjectURL(photo.thumb);
  const inner = (
    <>
      {url && <img src={url} alt={POSE_LABEL[photo.pose]} />}
      {label && <span className="pthumb__pose">{POSE_LABEL[photo.pose]}</span>}
    </>
  );
  // Sin onClick se pinta como <span> (p. ej. dentro de otro botón).
  return onClick ? (
    <button className="pthumb" onClick={onClick}>
      {inner}
    </button>
  ) : (
    <span className="pthumb">{inner}</span>
  );
}

export function FullPhoto({ photo }: { photo: BodyPhoto }) {
  const url = useObjectURL(photo.blob);
  return url ? <img className="pfull" src={url} alt={POSE_LABEL[photo.pose]} /> : <div className="pfull" />;
}
