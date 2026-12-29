import { useEffect, useRef, useState } from 'react';
import { useLang } from '../lib/i18n';
import type { GalleryPhoto } from '../lib/photos';
import Photo from './Photo';

const Arrow = ({ back }: { back?: boolean }) => <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={back ? 'M15 4 7 12l8 8' : 'm9 4 8 8-8 8'} /></svg>;

/** Full-screen viewer: arrows, swipe, Escape. The native dialog keeps the keyboard inside. */
export default function Viewer({ photos, start = 0, onClose }: { photos: GalleryPhoto[]; start?: number; onClose: () => void }) {
  const { t } = useLang();
  const g = t.gallery;
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [i, setI] = useState(start);
  const go = (d: number) => setI((v) => (v + d + photos.length) % photos.length);
  useEffect(() => {
    ref.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, []);
  const b = 'absolute grid h-14 w-14 place-items-center border border-gold bg-night text-gold transition-colors hover:bg-gold hover:text-night';
  return (
    <dialog ref={ref} aria-label={g.title} onClose={onClose} onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 45) go(d < 0 ? 1 : -1); }}
      className="fade-in m-0 h-[100dvh] max-h-none w-screen max-w-none bg-night p-0 text-cream backdrop:bg-night">
      <div className="pointer-events-none flex h-full items-center justify-center px-4 pb-24 pt-20 sm:px-24 sm:py-8">
        <Photo key={i} p={photos[i]} eager sizes="92vw" className="fade-in pointer-events-auto h-full w-full object-contain" />
      </div>
      <button type="button" onClick={() => ref.current?.close()} aria-label={g.close} className={`${b} right-4 top-4`}><svg viewBox="0 0 24 24" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg></button>
      {photos.length > 1 && <>
      <button type="button" onClick={() => go(-1)} aria-label={g.prev} className={`${b} bottom-4 left-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2`}><Arrow back /></button>
      <button type="button" onClick={() => go(1)} aria-label={g.next} className={`${b} bottom-4 right-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2`}><Arrow /></button>
      <p className="absolute bottom-8 left-1/2 m-0 -translate-x-1/2 text-haze sm:bottom-4 sm:left-8 sm:translate-x-0" aria-live="polite">{i + 1} / {photos.length}</p>
      </>}
    </dialog>
  );
}
