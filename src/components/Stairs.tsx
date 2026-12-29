import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { fill, money, useLang } from '../lib/i18n';
import { bySlug } from '../lib/shop';
import ProductArt from './ProductArt';

/** Lowest step first. h = product height, s = step height (desktop). */
const STEPS = [
  { slug: 'molato-soap', h: 168, s: 176, bg: '#2B1C19' },
  { slug: 'body-butter', h: 176, s: 232, bg: '#33211D' },
  { slug: 'shower-gel', h: 262, s: 300, bg: '#3B2722' },
  { slug: 'body-lotion', h: 282, s: 372, bg: '#442D27' },
  { slug: 'face-cream', h: 196, s: 452, bg: '#4E342D' },
];

/** The signature of the site: five products climbing a staircase to the throne. */
export default function Stairs() {
  const { t, to } = useLang();
  const { add } = useCart();
  const ref = useRef<HTMLElement>(null);
  const light = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current!.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <section ref={ref} onPointerMove={light} className="candle relative overflow-hidden">
      <div className="pointer-events-none relative z-10 px-5 pt-12 sm:px-8 lg:px-14 lg:pt-14">
        <h1 className="max-w-[7.6em] font-display text-cream" style={{ fontSize: 'clamp(3.3rem, 7.7vw, 7.4rem)', lineHeight: 0.98 }}>{t.home.title}</h1>
        <p className="mt-6 max-w-[25rem] text-[1.15rem] leading-relaxed text-haze">{t.home.intro}</p>
      </div>
      {/* Phones: the staircase scrolls sideways, one step at a time. */}
      <div className="relative -mt-6 snap-x sm:-mt-16 snap-mandatory overflow-x-auto [scrollbar-width:none] lg:mt-[calc((100vw-860px)*-0.36)] min-[1700px]:!mt-[-300px]">
        <div className="grid w-[820px] grid-cols-5 items-end sm:w-[940px] lg:w-full">
          {STEPS.map((s, i) => {
            const p = bySlug(s.slug)!;
            return (
              <div key={s.slug} className="stair group flex snap-start flex-col items-center">
                <Link to={to('product', p.slug)} aria-label={`${p.name}, ${money(p.price)}`} className="climb -mb-0.5 block" style={{ '--i': i } as React.CSSProperties}>
                  <ProductArt p={p} alt="" eager className="block" sizes="220px" />
                  <style>{`.stair:nth-child(${i + 1}) img{height:${s.h}px}@media(max-width:1023px){.stair:nth-child(${i + 1}) img{height:${Math.round(s.h * 0.82)}px}}`}</style>
                </Link>
                <div className="step flex w-full flex-col items-start gap-1.5 border-t-2 border-gold px-5 pt-5 lg:px-6" style={{ height: `clamp(${Math.round(s.s * 0.82)}px, ${s.s / 14.4}vw, ${Math.round(s.s * 1.18)}px)`, background: s.bg }}>
                  <h2 className="text-[1.5rem] leading-tight">{p.name}</h2>
                  <span className="whitespace-nowrap font-semibold text-gold-bright">{money(p.price)}</span>
                  <button type="button" onClick={() => add(p.slug)} aria-label={fill(t.common.addAria, { name: p.name })} className="link mt-1 min-h-[44px] text-silk hover:text-gold">{t.common.add}</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
