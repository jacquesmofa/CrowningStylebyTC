import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { SITE, wa } from '../lib/shop';
import { LogoFull } from './Logo';

export default function Footer() {
  const { t, to } = useLang();
  const a = 'text-haze no-underline transition-colors hover:text-gold';
  return (
    <footer className="border-t-2 border-gold bg-cocoa-1">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-11 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1">
          <LogoFull label={SITE.name} className="h-auto w-[210px]" />
          <p className="mt-6 max-w-[19rem] leading-relaxed text-haze">{t.footer.text}</p>
        </div>
        <div>
          <h2 className="text-[1.6rem] text-gold">{t.footer.shop}</h2>
          <ul className="mt-4 list-none space-y-3 p-0">
            {(['shop', 'fragrance', 'ritual', 'gallery', 'story'] as const).map((k) => (
              <li key={k}>
                <Link to={to(k)} className={a}>{t.nav[k]}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[1.6rem] text-gold">{t.footer.help}</h2>
          <ul className="mt-4 list-none space-y-3 p-0">
            <li><Link to={to('delivery')} className={a}>{t.nav.delivery}</Link></li>
            <li><Link to={to('contact')} className={a}>{t.nav.contact}</Link></li>
            <li><Link to={to('privacy')} className={a}>{t.footer.privacy}</Link></li>
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h2 className="text-[1.6rem] text-gold">{t.nav.contact}</h2>
          <ul className="mt-4 list-none space-y-3 p-0">
            <li><a href={wa(t.contact.wa)} target="_blank" rel="noreferrer" className={a}>WhatsApp {SITE.contact.phone}</a></li>
            <li><a href={`mailto:${SITE.contact.email}`} className={a}>{SITE.contact.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap"><p className="m-0 border-t border-cocoa-line pb-24 pt-6 text-[0.95rem] sm:pb-10 sm:pr-24 text-haze">© {new Date().getFullYear()} {SITE.name}. {t.footer.rights}</p></div>
    </footer>
  );
}
