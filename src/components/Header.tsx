import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { useLang, type RouteKey } from '../lib/i18n';
import { LogoLine } from './Logo';

const NAV: { key: RouteKey; label: 'shop' | 'fragrance' | 'ritual' | 'gallery' | 'story' | 'delivery' }[] = [
  { key: 'shop', label: 'shop' },
  { key: 'fragrance', label: 'fragrance' },
  { key: 'ritual', label: 'ritual' },
  { key: 'gallery', label: 'gallery' },
  { key: 'story', label: 'story' },
  { key: 'delivery', label: 'delivery' },
];

export default function Header() {
  const { t, to, switchTo, other } = useLang();
  const { count, setOpen } = useCart();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('keydown', esc);
      document.documentElement.style.overflow = '';
    };
  }, [menu]);
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-cocoa-3 bg-night">
        <div className="wrap flex h-[76px] items-center gap-3 sm:gap-6 lg:h-[84px]">
          <Link to={to('home')} aria-label={t.meta.home} className="mr-auto shrink-0 text-gold">
            <LogoLine className="h-[27px] w-auto min-[420px]:h-[32px] sm:h-[42px]" />
          </Link>
          <nav aria-label="Menu" className="hidden gap-7 min-[1380px]:flex">
            {NAV.map((n) => (
              <NavLink key={n.key} to={to(n.key)} className={({ isActive }) => `whitespace-nowrap border-b py-2 text-[1rem] no-underline transition-colors hover:text-gold ${isActive ? 'border-gold text-gold' : 'border-transparent text-cream'}`}>
                {t.nav[n.label]}
              </NavLink>
            ))}
          </nav>
          <Link to={switchTo} lang={other} hrefLang={other} aria-label={t.meta.switchAria} className="hidden text-[1rem] text-haze no-underline hover:text-gold sm:block">
            {t.meta.switch}
          </Link>
          <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-[46px] items-center whitespace-nowrap border border-gold px-3 text-[0.95rem] font-medium text-gold transition-colors hover:bg-gold hover:text-night sm:px-5 sm:text-[1rem]">
            {t.nav.cart} ({count})
          </button>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu" aria-label={menu ? t.meta.close : t.meta.menu} className="-mr-2 grid h-12 w-11 place-items-center text-gold min-[1380px]:hidden">
            <svg viewBox="0 0 28 20" className="h-5 w-7" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {menu ? <path d="M5 2l18 16M23 2L5 18" /> : <path d="M1 3h26M7 10h20M13 17h14" />}
            </svg>
          </button>
        </div>
      </header>
      {/* The phone menu is a staircase too: each line starts one step further. */}
      <div id="menu" inert={!menu} className={`fixed inset-x-0 bottom-0 top-[76px] z-[39] overflow-y-auto bg-night transition-opacity duration-300 lg:top-[84px] min-[1380px]:hidden ${menu ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <ul className="m-0 list-none p-0">
          {[...NAV, { key: 'contact' as const, label: 'contact' as const }].map((n, i) => (
            <li key={n.key} className="border-t border-gold/70 first:border-t-0" style={{ background: ['#17100F', '#2B1C19', '#33211D', '#3B2722', '#442D27', '#4E342D', '#5D4038'][i] }}>
              <Link to={to(n.key)} className="block py-4 pr-5 font-display text-[2rem] leading-tight text-cream no-underline" style={{ paddingLeft: `${20 + i * 14}px` }}>
                {t.nav[n.label]}
              </Link>
            </li>
          ))}
        </ul>
        <Link to={switchTo} lang={other} hrefLang={other} aria-label={t.meta.switchAria} className="block px-5 py-6 text-[1.1rem] text-gold">
          {t.meta.switch}
        </Link>
      </div>
    </>
  );
}
