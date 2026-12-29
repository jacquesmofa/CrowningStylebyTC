import { useState } from 'react';
import { Link } from 'react-router-dom';
import boxes from '../content/family.json';
import { money, useLang } from '../lib/i18n';
import { asset, bySlug } from '../lib/shop';

type Box = { slug: string; x: number; y: number; w: number; h: number };

/** The seventeen products together on the marble. Every bottle is a link: point at it and its name and price appear. */
export default function Family() {
  const { t, to } = useLang();
  const f = t.home.family;
  const [on, setOn] = useState<string | null>(null);
  const spots = (list: Box[], cls: string) => (
    <div className={`absolute inset-0 ${cls}`}>
      {list.map((b) => {
        const p = bySlug(b.slug);
        if (!p) return null;
        const mid = b.x + b.w / 2;
        return (
          <Link key={b.slug} to={to('product', b.slug)} aria-label={`${p.name}, ${money(p.price)}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(b.slug)} onPointerLeave={() => setOn(null)} onFocus={() => setOn(b.slug)} onBlur={() => setOn(null)} className="absolute block" style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}>
            {on === b.slug && (
              <span className={`fade-in pointer-events-none absolute bottom-full z-10 mb-3 whitespace-nowrap border border-gold bg-night px-4 py-2.5 text-center ${mid < 14 ? 'left-0' : mid > 86 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                <span className="block font-display text-[1.35rem] leading-tight text-cream">{p.name}</span>
                <span className="block font-semibold text-gold-bright">{money(p.price)}</span>
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
  return (
    <section className="relative overflow-hidden bg-night">
      <div className="wrap relative z-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 pt-20 lg:pt-28" data-reveal>
        <h2 className="h2 max-w-[11em]">{f.title}</h2>
        <p className="m-0 max-w-[25rem] text-[1.1rem] leading-relaxed text-haze">{f.text}</p>
      </div>
      <div className="relative mx-auto bg-night -mt-8 max-w-[2000px] md:-mt-[5vw]" data-reveal>
        <picture>
          <source media="(max-width: 767px)" srcSet={asset('/media/scenes/famille-m.webp')} width={1080} height={1458} />
          <img src={asset('/media/scenes/famille.webp')} srcSet={`${asset('/media/scenes/famille-sm.webp')} 1300w, ${asset('/media/scenes/famille.webp')} 2600w`} sizes="100vw" width={2600} height={1300} alt={f.alt} loading="lazy" decoding="async" className="melt block h-auto w-full" />
        </picture>
        {spots(boxes.wide, 'hidden md:block')}
        {spots(boxes.tall, 'md:hidden')}
      </div>
    </section>
  );
}
