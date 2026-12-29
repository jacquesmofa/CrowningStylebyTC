import { useLocation } from 'react-router-dom';
import frRaw from '../content/i18n/fr.json';
import enRaw from '../content/i18n/en.json';
import { glue, nbsp } from './nbsp';

export type Lang = 'fr' | 'en';
export type Dict = typeof frRaw;

const DICTS: Record<Lang, Dict> = { fr: glue(nbsp(frRaw)), en: glue(enRaw) as Dict };

/** Every page, in both languages. French is the main language: no prefix. English lives under /en. */
export const ROUTES = {
  home: { fr: '/', en: '/en' },
  shop: { fr: '/soins', en: '/en/skincare' },
  product: { fr: '/soins/:slug', en: '/en/skincare/:slug' },
  fragrance: { fr: '/parfums', en: '/en/fragrance' },
  ritual: { fr: '/rituels', en: '/en/rituals' },
  gallery: { fr: '/galerie', en: '/en/gallery' },
  story: { fr: '/notre-histoire', en: '/en/our-story' },
  delivery: { fr: '/livraison-paiement', en: '/en/delivery-payment' },
  contact: { fr: '/contact', en: '/en/contact' },
  checkout: { fr: '/commande', en: '/en/checkout' },
  thanks: { fr: '/merci', en: '/en/thank-you' },
  privacy: { fr: '/confidentialite', en: '/en/privacy' },
} as const;
export type RouteKey = keyof typeof ROUTES;

export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'fr');
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
export const money = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0FCFA`;

export function useLang() {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const other: Lang = lang === 'fr' ? 'en' : 'fr';
  const to = (key: RouteKey, slug = '') => ROUTES[key][lang].replace(':slug', slug);
  const clean = pathname.replace(/\/+$/, '') || '/';
  let switchTo: string = ROUTES.home[other];
  const m = clean.match(/\/(?:soins|skincare)\/([^/]+)$/);
  if (m) switchTo = ROUTES.product[other].replace(':slug', m[1]);
  else {
    const key = (Object.keys(ROUTES) as RouteKey[]).find((k) => ROUTES[k][lang] === clean);
    if (key) switchTo = ROUTES[key][other];
  }
  return { lang, t: DICTS[lang], to, other, switchTo };
}
