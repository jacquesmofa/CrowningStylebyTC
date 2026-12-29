import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import { useLang } from '../lib/i18n';
import { PHOTOS } from '../lib/photos';

const Arrow = ({ back }: { back?: boolean }) => <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={back ? 'M15 4 7 12l8 8' : 'm9 4 8 8-8 8'} /></svg>;

/** Full-screen viewer: arrows, swipe, Escape. The native dialog keeps the keyboard inside. */
function Viewer({ start, onClose }: { start: number; onClose: () => void }) {
  const { t } = useLang();
  const g = t.gallery;
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [i, setI] = useState(start);
  const go = (d: number) => setI((v) => (v + d + PHOTOS.length) % PHOTOS.length);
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
        <Photo key={i} p={PHOTOS[i]} eager sizes="92vw" className="fade-in pointer-events-auto h-full w-full object-contain" />
      </div>
      <button type="button" onClick={() => ref.current?.close()} aria-label={g.close} className={`${b} right-4 top-4`}><svg viewBox="0 0 24 24" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg></button>
      <button type="button" onClick={() => go(-1)} aria-label={g.prev} className={`${b} bottom-4 left-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2`}><Arrow back /></button>
      <button type="button" onClick={() => go(1)} aria-label={g.next} className={`${b} bottom-4 right-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2`}><Arrow /></button>
      <p className="absolute bottom-8 left-1/2 m-0 -translate-x-1/2 text-haze sm:bottom-4 sm:left-8 sm:translate-x-0" aria-live="polite">{i + 1} / {PHOTOS.length}</p>
    </dialog>
  );
}

/** The gallery climbs like everything else here: each column starts one step higher than the last. */
export default function Gallery() {
  const { t, to } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const columns = (n: number) => Array.from({ length: n }, (_, c) => PHOTOS.map((p, i) => ({ p, i })).filter(({ i }) => i % n === c));
  const grid = (n: number, step: number, cls: string) => (
    <div className={cls}>
      {columns(n).map((col, c) => (
        <div key={c} className="flex flex-1 flex-col gap-3 lg:gap-5" style={{ paddingTop: (n - 1 - c) * step }}>
          {col.map(({ p, i }) => (
            <button key={i} type="button" onClick={() => setOpen(i)} aria-label={`${t.gallery.open} ${i + 1}`} className="group block w-full cursor-zoom-in overflow-hidden border-0 border-t-2 border-gold bg-cocoa-2 p-0">
              <Photo p={p} sizes={n === 4 ? '25vw' : '50vw'} className="block h-auto w-full transition-transform duration-[1200ms] group-hover:scale-[1.04]" />
            </button>
          ))}
        </div>
      ))}
    </div>
  );
  return (
    <>
      <div className="wrap relative pb-20 pt-14 lg:pb-28 lg:pt-20">
        <div className="relative z-10 lg:-mb-[170px] lg:max-w-[48%]">
          <h1 className="h1">{t.gallery.title}</h1>
          <p className="mb-0 mt-6 max-w-[27rem] text-[1.12rem] leading-relaxed text-haze">{t.gallery.text}</p>
        </div>
        {grid(2, 56, 'mt-6 flex gap-3 lg:hidden')}
        {grid(4, 105, 'hidden gap-5 lg:flex')}
        <div className="mt-14 flex flex-wrap gap-3"><Link to={to('shop')} className="btn-gold">{t.nav.shop}</Link><Link to={to('fragrance')} className="btn-line">{t.nav.fragrance}</Link></div>
      </div>
      {open !== null && <Viewer start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
