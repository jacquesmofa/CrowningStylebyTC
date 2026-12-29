import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { WhatsApp } from '../components/Icons';
import ProductArt from '../components/ProductArt';
import ProductCard from '../components/ProductCard';
import Qty from '../components/Qty';
import { useCart } from '../lib/cart';
import { fill, money, useLang } from '../lib/i18n';
import { bySlug, PRODUCTS, txt, wa } from '../lib/shop';
import NotFound from './NotFound';

/** One product from each other step of the ritual: wash, body, face or hands. */
const partners = (slug: string) => {
  const p = bySlug(slug)!;
  const order = ['shower-gel', 'body-lotion', 'face-cream', 'body-butter', 'knuckle-cleanser', 'molato-soap'];
  const out: typeof PRODUCTS = [];
  for (const s of order) {
    const x = bySlug(s)!;
    if (x.slug !== slug && x.category !== p.category && !out.some((o) => o.category === x.category)) out.push(x);
  }
  for (const s of order) if (out.length < 4 && s !== slug && !out.some((o) => o.slug === s)) out.push(bySlug(s)!);
  return out.slice(0, 4);
};

export default function ProductPage() {
  const { slug } = useParams();
  const { t, to, lang } = useLang();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  useEffect(() => setQty(1), [slug]);
  const p = bySlug(slug);
  if (!p) return <NotFound />;
  const d = txt(p, lang);
  const c = t.product;
  return (
    <>
      <div className="wrap pb-16 pt-6 lg:pb-24 lg:pt-10">
        <Link to={to('shop')} className="inline-flex min-h-[44px] items-center text-haze no-underline hover:text-gold">{c.crumb}</Link>
        <div className="mt-2 grid items-start gap-x-[6vw] gap-y-10 lg:grid-cols-[1.05fr_1fr]">
          <div className="alcove flex aspect-[1/1.02] items-end justify-center lg:sticky lg:top-[112px] lg:aspect-auto lg:h-[min(76vh,760px)]">
            <div className="absolute inset-x-0 bottom-0 h-[12%] border-t-2 border-gold bg-cocoa-2" />
            <ProductArt p={p} eager className={`climb relative mb-[6%] max-w-[62%] drop-shadow-[0_26px_24px_rgba(0,0,0,.5)] ${p.shape === 'jar' ? 'h-[56%]' : p.shape === 'dropper' ? 'h-[64%]' : 'h-[78%]'}`} sizes="(min-width:1024px) 380px, 60vw" />
          </div>
          <div>
            <h1 className="font-display" style={{ fontSize: 'clamp(2.8rem, 5.2vw, 5rem)', lineHeight: 1 }}>{p.name}</h1>
            <p className="mt-4 text-[1.1rem] text-haze">{d.kind}, {p.size}</p>
            <p className="mt-6 text-[2rem] font-bold leading-none text-gold-bright">{money(p.price)}</p>
            <p className="mt-6 max-w-[32rem] text-[1.2rem] leading-relaxed">{d.line}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Qty value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} dark />
              <button type="button" onClick={() => add(p.slug, qty)} className="btn-gold flex-1 sm:flex-none sm:px-12">{c.buy}</button>
            </div>
            <ul className="mt-7 list-none space-y-2 border-l border-gold p-0 pl-5 text-haze"><li>{c.pay}</li><li>{c.deliver}</li></ul>
            <div className="mt-10 border-t border-cocoa-line">
              <div className="border-b border-cocoa-line py-7"><h2 className="text-[1.7rem] text-gold">{c.use}</h2><p className="mb-0 mt-3 max-w-[34rem] leading-relaxed">{d.use}</p></div>
              <div className="border-b border-cocoa-line py-7"><h2 className="text-[1.7rem] text-gold">{c.first}</h2><p className="mb-0 mt-3 max-w-[34rem] leading-relaxed">{c.firstText}</p></div>
            </div>
            <div className="mt-7 flex flex-col items-start gap-1">
              <a href={wa(fill(c.ingredientsMsg, { name: p.name }))} target="_blank" rel="noreferrer" className="inline-flex min-h-[46px] items-center gap-3 text-gold no-underline hover:text-silk"><WhatsApp /><span className="underline underline-offset-4">{c.ingredients}</span></a>
              <a href={wa(fill(c.askMsg, { name: p.name }))} target="_blank" rel="noreferrer" className="inline-flex min-h-[46px] items-center gap-3 text-gold no-underline hover:text-silk"><WhatsApp /><span className="underline underline-offset-4">{c.ask}</span></a>
            </div>
            <p className="mb-0 mt-6 text-[0.95rem] text-haze">{c.ref} {p.code}</p>
          </div>
        </div>
      </div>
      <section className="bg-cocoa-1">
        <div className="wrap py-16 lg:py-24">
          <h2 className="h2">{c.with}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-7 lg:grid-cols-4">{partners(p.slug).map((x) => <ProductCard key={x.slug} p={x} />)}</div>
        </div>
      </section>
    </>
  );
}
