import { useState } from 'react';
import ProductArt from '../components/ProductArt';
import { useCart } from '../lib/cart';
import { money, useLang } from '../lib/i18n';
import { bySlug, PRODUCTS, txt } from '../lib/shop';

const POOL = [PRODUCTS.filter((p) => p.category === 'bain'), PRODUCTS.filter((p) => p.category === 'corps'), PRODUCTS.filter((p) => p.category === 'visage' || p.category === 'cible')];

export default function Ritual() {
  const { t, lang } = useLang();
  const r = t.ritual;
  const { add } = useCart();
  const [pick, setPick] = useState<(string | null)[]>(['shower-gel', 'body-lotion', 'face-cream']);
  const chosen = pick.flatMap((s) => bySlug(s ?? undefined) ?? []);
  const total = chosen.reduce((n, p) => n + p.price, 0);
  const choose = (k: number, s: string | null) => setPick((v) => v.map((x, i) => (i === k ? s : x)));
  return (
    <>
      <div className="wrap grid gap-x-16 gap-y-12 pb-20 pt-14 lg:grid-cols-[1.25fr_1fr] lg:pb-28 lg:pt-20">
        <div>
          <h1 className="h1">{r.title}</h1>
          <p className="mt-6 max-w-[32rem] text-[1.15rem] leading-relaxed text-haze">{r.text}</p>
          {(r.steps as [string, string][]).map(([a, b], k) => (
            <fieldset key={a} className="m-0 mt-10 border-0 border-t border-gold p-0 pt-6">
              <legend className="float-left mb-5 flex w-full items-baseline gap-4 p-0"><span className="font-display text-[2.2rem] leading-none">{k + 1}. {a}</span><span className="text-haze">{b}</span></legend>
              <div className="clear-both">
                {POOL[k].map((p) => (
                  <label key={p.slug} className={`flex min-h-[62px] cursor-pointer items-center gap-4 border-b border-cocoa-line px-3 transition-colors ${pick[k] === p.slug ? 'bg-cocoa-3' : 'hover:bg-cocoa-1'}`}>
                    <input type="radio" name={`step-${k}`} checked={pick[k] === p.slug} onChange={() => choose(k, p.slug)} className="h-5 w-5 accent-[#DDAE62]" />
                    <span className="min-w-0 flex-1 py-2"><span className="block font-medium">{p.name}</span><span className="block text-[0.95rem] text-haze">{txt(p, lang).kind}</span></span>
                    <span className="whitespace-nowrap font-semibold text-gold">{money(p.price)}</span>
                  </label>
                ))}
                <label className={`flex min-h-[56px] cursor-pointer items-center gap-4 px-3 text-haze ${pick[k] === null ? 'bg-cocoa-3' : ''}`}>
                  <input type="radio" name={`step-${k}`} checked={pick[k] === null} onChange={() => choose(k, null)} className="h-5 w-5 accent-[#DDAE62]" />{r.none}
                </label>
              </div>
            </fieldset>
          ))}
          {/* Phones: the total stays in reach while choosing. */}
          <div className="sticky bottom-0 z-10 -mx-5 mt-8 flex items-center justify-between gap-4 border-t-2 border-gold bg-cocoa-1 px-5 py-3 sm:-mx-8 sm:px-8 lg:hidden">
            <span className="price text-[1.3rem]">{money(total)}</span>
            <button type="button" disabled={!chosen.length} onClick={() => add(chosen.map((p) => p.slug))} className="btn-gold !min-h-[48px] !px-5 disabled:opacity-50">{r.add}</button>
          </div>
        </div>
        <aside className="lg:sticky lg:top-[112px] lg:self-start" aria-label={r.yours}>
          <div className="alcove flex h-[400px] items-end justify-center gap-[5%] pb-[34px] sm:h-[480px]">
            <span className="absolute inset-x-0 bottom-0 h-[52px] border-t-2 border-gold bg-cocoa-2" />
            {chosen.map((p) => <ProductArt key={p.slug} p={p} className={`climb relative max-w-[29%] ${p.shape === 'jar' ? 'h-[34%]' : p.shape === 'dropper' ? 'h-[42%]' : 'h-[62%]'}`} sizes="180px" />)}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 bg-cocoa-1 px-6 py-6">
            <div aria-live="polite"><span className="block text-haze">{r.yours}</span><span className="price text-[1.9rem] leading-none">{money(total)}</span></div>
            <button type="button" disabled={!chosen.length} onClick={() => add(chosen.map((p) => p.slug))} className="btn-gold disabled:opacity-50">{r.add}</button>
            {!chosen.length && <p className="m-0 w-full text-haze">{r.empty}</p>}
          </div>
        </aside>
      </div>
      <section className="on-silk bg-silk text-wine">
        <div className="wrap py-20 lg:py-24">
          <h2 className="h2 max-w-[12em]">{r.tips}</h2>
          <dl className="m-0 mt-10">
            {(r.tipsList as [string, string][]).map(([a, b]) => <div key={a} className="grid gap-x-16 gap-y-2 border-t border-silk-line py-7 lg:grid-cols-[1fr_1.4fr]"><dt className="font-display text-[1.9rem] leading-tight">{a}</dt><dd className="m-0 max-w-[38rem] text-[1.1rem] leading-relaxed">{b}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
