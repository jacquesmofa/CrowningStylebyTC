import { useLocation } from 'react-router-dom';
import { fill, ROUTES, useLang } from '../lib/i18n';
import { bySlug, wa } from '../lib/shop';

/**
 * Always in reach, bottom right. On a product page the message already names the product.
 * Not shown at checkout: there, the order itself goes to WhatsApp.
 */
export default function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const { lang, t } = useLang();
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === ROUTES.checkout[lang] || path === ROUTES.thanks[lang]) return null;
  const product = bySlug(path.match(/\/(?:soins|skincare)\/([^/]+)$/)?.[1]);
  const message = product ? fill(t.product.askMsg, { name: product.name }) : t.contact.wa;
  // On phones, the ritual page keeps its total at the bottom of the screen: stay above it.
  const place = path === ROUTES.ritual[lang] ? 'bottom-[92px] lg:bottom-7' : 'bottom-4 sm:bottom-7';
  return (
    <a href={wa(message)} target="_blank" rel="noreferrer" aria-label={t.common.whatsapp} className={`wa-float fixed right-4 z-30 flex h-[60px] items-center rounded-full border-2 border-gold-bright bg-[#0E7F45] text-white no-underline transition-colors duration-300 hover:bg-[#0A6A39] print:hidden sm:right-7 ${place}`}>
      <span aria-hidden="true" className="wa-float-text overflow-hidden whitespace-nowrap font-semibold">{t.common.whatsapp}</span>
      <span className="grid h-[56px] w-[56px] shrink-0 place-items-center">
        <svg viewBox="0 0 24 24" className="h-[32px] w-[32px]" fill="currentColor" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42" />
        </svg>
      </span>
    </a>
  );
}
