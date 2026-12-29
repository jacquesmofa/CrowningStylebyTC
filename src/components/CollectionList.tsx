import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { fill, money, useLang } from '../lib/i18n';
import { PRODUCTS, type Product } from '../lib/shop';
import { Plus } from './Icons';
import ProductArt from './ProductArt';
import Scene from './Scene';

/** The whole price list. With a mouse, the product you point at appears beside the pointer. */
export default function CollectionList() {
  const { t, to } = useLang();
  const { add } = useCart();
  const [hover, setHover] = useState<Product | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !box.current) return;
    box.current.style.transform = `translate(${Math.min(e.clientX + 26, window.innerWidth - 240)}px, ${Math.min(Math.max(e.clientY - 150, 90), window.innerHeight - 290)}px)`;
  };
  return (
    <div onPointerMove={move} onPointerLeave={() => setHover(null)}>
      <ul className="m-0 grid list-none gap-x-[4.5rem] border-t border-umber/60 p-0 lg:grid-cols-2">
        {PRODUCTS.map((p) => (
          <li key={p.slug} onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(p)} className="group flex min-h-[70px] items-center gap-3 border-b border-silk-line sm:gap-4">
            <Link to={to('product', p.slug)} className="min-w-0 flex-1 py-3 font-display text-[1.4rem] leading-[1.12] text-wine no-underline transition-transform duration-300 group-hover:translate-x-2 sm:text-[1.6rem]">{p.name}</Link>
            <span className="hidden whitespace-nowrap text-[0.95rem] text-umber sm:block">{p.size}</span>
            <span className="w-[104px] whitespace-nowrap text-right font-bold sm:w-[124px]">{money(p.price)}</span>
            <button type="button" onClick={() => add(p.slug)} aria-label={fill(t.common.addAria, { name: p.name })} className="grid h-12 w-12 shrink-0 place-items-center border border-wine transition-colors hover:bg-wine hover:text-silk"><Plus /></button>
          </li>
        ))}
      </ul>
      <div ref={box} aria-hidden="true" className={`pointer-events-none fixed left-0 top-0 z-30 hidden h-[270px] w-[210px] items-end justify-center overflow-hidden border-2 border-gold bg-black shadow-2xl transition-opacity duration-200 lg:flex ${hover ? 'opacity-100' : 'opacity-0'}`} style={{ borderRadius: '99px 99px 0 0' }}>
        {hover?.scene && <Scene key={hover.slug} p={hover} alt="" className="fade-in absolute inset-0 h-full w-full" sizes="210px" />}
        {hover && !hover.scene && <ProductArt key={hover.slug} p={hover} alt="" className={`fade-in relative ${hover.shape === 'jar' ? 'h-[140px]' : 'h-[210px]'}`} sizes="120px" />}
      </div>
    </div>
  );
}
