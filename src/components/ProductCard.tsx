import { Link } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { fill, money, useLang } from '../lib/i18n';
import { txt, type Product } from '../lib/shop';
import { Plus } from './Icons';
import ProductArt from './ProductArt';
import Scene from './Scene';

/** A product on its marble, under an arch edged with gold. */
export default function ProductCard({ p }: { p: Product }) {
  const { t, to, lang } = useLang();
  const { add } = useCart();
  return (
    <article className="group flex flex-col">
      <Link to={to('product', p.slug)} className="text-cream no-underline">
        {p.scene ? (
          <div className="relative aspect-[4/5] overflow-hidden border-b-2 border-gold bg-black" style={{ borderRadius: '999px 999px 0 0' }}>
            <Scene p={p} className={`h-full w-full origin-[50%_86%] transition-transform duration-[1100ms] ease-out ${p.shape === 'jar' ? 'scale-[1.22] group-hover:scale-[1.3]' : p.shape === 'dropper' ? 'scale-[1.14] group-hover:scale-[1.21]' : 'group-hover:scale-[1.05]'}`} sizes="(min-width:1024px) 300px, 46vw" />
            <span aria-hidden="true" className="absolute inset-0 border border-b-0 border-gold/45 transition-colors duration-500 group-hover:border-gold" style={{ borderRadius: 'inherit' }} />
          </div>
        ) : (
          <div className="alcove flex aspect-[4/5] items-end justify-center transition-colors duration-500 group-hover:bg-cocoa-5">
            <div className="absolute inset-x-0 bottom-0 h-[13%] border-t-2 border-gold bg-cocoa-2" />
            <ProductArt p={p} className={`relative mb-[7%] max-w-[64%] drop-shadow-[0_14px_14px_rgba(0,0,0,.45)] transition-transform duration-700 group-hover:-translate-y-2 ${p.shape === 'jar' ? 'h-[44%]' : p.shape === 'dropper' ? 'h-[56%]' : 'h-[70%]'}`} sizes="(min-width:1024px) 180px, 40vw" />
          </div>
        )}
        <h3 className="mt-5 text-[1.5rem] leading-[1.12] sm:text-[1.7rem]">{p.name}</h3>
      </Link>
      <p className="m-0 mt-1.5 text-[0.98rem] text-haze">{txt(p, lang).kind}, {p.size}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <span className="whitespace-nowrap text-[1.05rem] font-bold text-gold">{money(p.price)}</span>
        <button type="button" onClick={() => add(p.slug)} aria-label={fill(t.common.addAria, { name: p.name })} className="grid h-12 w-12 shrink-0 place-items-center border border-gold text-gold transition-colors hover:bg-gold hover:text-night"><Plus /></button>
      </div>
    </article>
  );
}
