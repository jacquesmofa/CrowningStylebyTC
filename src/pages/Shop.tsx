import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Advice from '../components/Advice';
import ProductCard from '../components/ProductCard';
import { fill, useLang } from '../lib/i18n';
import { PRODUCTS } from '../lib/shop';

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const CATS = ['tout', 'bain', 'corps', 'visage', 'cible'] as const;

export default function Shop() {
  const { t, to } = useLang();
  const s = t.shop;
  const [params, setParams] = useSearchParams();
  const cat = CATS.find((c) => c === params.get('rayon')) ?? 'tout';
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<'rec' | 'up' | 'down'>('rec');
  const list = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean);
    const l = PRODUCTS.filter((p) => (cat === 'tout' || p.category === cat) && words.every((w) => fold(`${p.name} ${p.fr.kind} ${p.en.kind} ${p.fr.line} ${p.en.line}`).includes(w)));
    return sort === 'rec' ? l : [...l].sort((a, b) => (sort === 'up' ? a.price - b.price : b.price - a.price));
  }, [q, cat, sort]);
  const pick = (c: string) => setParams(c === 'tout' ? {} : { rayon: c }, { replace: true, preventScrollReset: true });
  return (
    <>
      <div className="wrap pb-20 pt-14 lg:pb-28 lg:pt-20">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
          <h1 className="h1">{s.title}</h1>
          <p className="m-0 max-w-[28rem] text-[1.12rem] leading-relaxed text-haze">{s.text}</p>
        </div>
        <div className="z-20 -mx-5 mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-cocoa-line bg-night px-5 py-3 sm:-mx-8 sm:px-8 lg:sticky lg:top-[84px] lg:-mx-12 lg:px-12">
          <div role="group" aria-label={s.title} className="flex gap-6 overflow-x-auto [scrollbar-width:none]">
            {CATS.map((c) => (
              <button key={c} type="button" aria-pressed={c === cat} onClick={() => pick(c)} className={`min-h-[46px] whitespace-nowrap border-b-2 font-medium transition-colors ${c === cat ? 'border-gold text-gold' : 'border-transparent text-haze hover:text-cream'}`}>{s.cats[c]}</button>
            ))}
          </div>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label={s.search} placeholder={s.placeholder} className="min-h-[46px] min-w-0 flex-1 basis-[150px] border border-cocoa-line bg-cocoa-1 px-4 text-cream outline-none placeholder:text-haze/80 focus:border-gold" />
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label={s.sort} className="min-h-[46px] border border-cocoa-line bg-cocoa-1 px-3 text-cream outline-none focus:border-gold">
            {(['rec', 'up', 'down'] as const).map((k) => <option key={k} value={k}>{s.sorts[k]}</option>)}
          </select>
        </div>
        <p className="mb-8 mt-6 text-haze" aria-live="polite">{list.length === 1 ? s.one : fill(s.count, { n: list.length })}</p>
        <h2 className="sr-only">{s.cats[cat]}</h2>
        {list.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-7 lg:grid-cols-4">
            {list.map((p) => <ProductCard key={p.slug} p={p} />)}
            {list.length === PRODUCTS.length && (
              <Link to={to('ritual')} className="group flex flex-col justify-end border-t-2 border-gold bg-cocoa-3 p-5 text-cream no-underline transition-colors hover:bg-cocoa-5 sm:p-8 lg:col-span-3 lg:p-12">
                <span className="font-display text-[clamp(1.7rem,4vw,3.8rem)] leading-[1.02]">{t.ritual.title}</span>
                <span className="mt-4 hidden max-w-[28rem] leading-relaxed text-haze sm:block">{t.ritual.text}</span>
              </Link>
            )}
          </div>
        ) : (
          <div className="py-16"><p className="text-[1.2rem]">{s.none}</p><button type="button" className="btn-line mt-3" onClick={() => { setQ(''); pick('tout'); }}>{s.reset}</button></div>
        )}
      </div>
      <Advice />
    </>
  );
}
