import data from '../content/products.json';
import site from '../content/site.json';
import type { Lang } from './i18n';
import { nbsp } from './nbsp';

export type Product = {
  slug: string;
  code: string;
  name: string;
  size: string;
  price: number;
  category: 'bain' | 'corps' | 'visage' | 'cible';
  shape: 'pump' | 'bottle' | 'jar' | 'dropper';
  /** Cut-out on a transparent background. */
  image: string;
  /** The same product standing on the marble. */
  scene?: string;
  available: boolean;
  fr: { kind: string; line: string; use: string };
  en: { kind: string; line: string; use: string };
};
export const PRODUCTS = nbsp(data.products) as Product[];
export const bySlug = (slug: string | undefined) => PRODUCTS.find((p) => p.slug === slug);
export const txt = (p: Product, lang: Lang) => p[lang];

const BASE = __BASE_PATH__.replace(/\/$/, '');
export const asset = (url: string) => `${BASE}${url}`;
export const small = (url: string) => asset(url.replace(/\.webp$/, '-sm.webp'));

export const SITE = site;
/** Opens WhatsApp with the message already written. */
export const wa = (message: string) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message.replace(/\u2060/g, ''))}`;
