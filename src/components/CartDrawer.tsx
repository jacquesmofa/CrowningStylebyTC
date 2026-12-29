import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { money, useLang } from '../lib/i18n';
import { txt } from '../lib/shop';
import { Close } from './Icons';
import { Crown } from './Logo';
import ProductArt from './ProductArt';
import Qty from './Qty';

export default function CartDrawer() {
  const { t, to, lang } = useLang();
  const { lines, total, open, setOpen, set } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const shut = () => setOpen(false);
  return (
    <dialog ref={ref} onClose={shut} onClick={(e) => e.target === ref.current && shut()} aria-label={t.cart.title} className="m-0 ml-auto h-dvh max-h-none w-full max-w-[460px] bg-transparent p-0 backdrop:bg-night/75">
      {open && (
        <div className="on-silk drawer-in flex h-full flex-col bg-silk text-wine">
          <div className="flex items-center justify-between border-b border-silk-line px-6 py-5">
            <h2 className="text-[2.1rem] leading-none">{t.cart.title}</h2>
            <button type="button" onClick={shut} aria-label={t.meta.close} className="-mr-3 grid h-12 w-12 place-items-center"><Close /></button>
          </div>
          {lines.length === 0 ? (
            <div className="grid flex-1 place-items-center px-6 text-center">
              <div>
                <Crown className="mx-auto h-16 text-gold-deep" />
                <p className="mt-6 text-[1.15rem]">{t.cart.empty}</p>
                <Link to={to('shop')} onClick={shut} className="btn-wine mt-6">{t.cart.emptyCta}</Link>
              </div>
            </div>
          ) : (
            <>
              <ul className="m-0 flex-1 list-none overflow-y-auto px-6 py-2">
                {lines.map(({ product: p, qty }) => (
                  <li key={p.slug} className="flex gap-5 border-b border-silk-line py-5">
                    <Link to={to('product', p.slug)} onClick={shut} className="grid h-[118px] w-[88px] shrink-0 place-items-end justify-items-center bg-cocoa-4 pb-2 pt-3" style={{ borderRadius: '99px 99px 0 0' }}>
                      <ProductArt p={p} alt="" className={p.shape === 'jar' ? 'h-[70px]' : 'h-[96px]'} sizes="60px" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link to={to('product', p.slug)} onClick={shut} className="font-display text-[1.45rem] leading-tight text-wine no-underline">{p.name}</Link>
                      <p className="m-0 mt-1 text-[0.95rem] text-umber">{txt(p, lang).kind}, {p.size}</p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <Qty value={qty} onChange={(n) => set(p.slug, n)} />
                        <span className="whitespace-nowrap font-bold">{money(qty * p.price)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-silk-line px-6 pb-7 pt-5">
                <div className="flex items-baseline justify-between"><span>{t.cart.subtotal}</span><span className="price text-[1.7rem] leading-none" aria-live="polite">{money(total)}</span></div>
                <p className="mb-5 mt-2 text-[0.98rem] text-umber">{t.cart.delivery}</p>
                <Link to={to('checkout')} onClick={shut} className="btn-wine w-full">{t.cart.checkout}</Link>
                <button type="button" onClick={shut} className="mt-2 min-h-[46px] w-full font-medium underline underline-offset-4">{t.cart.continue}</button>
              </div>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
