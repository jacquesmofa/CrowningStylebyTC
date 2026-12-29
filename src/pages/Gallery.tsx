import { useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import Viewer from '../components/Viewer';
import { useLang } from '../lib/i18n';
import { PHOTOS } from '../lib/photos';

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
      {open !== null && <Viewer photos={PHOTOS} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
