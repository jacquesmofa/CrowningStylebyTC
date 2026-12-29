import type { Dict, Lang } from './i18n';
import { money } from './i18n';
import { SITE } from './shop';
import type { Product } from './shop';

export type Method = 'mtn' | 'orange' | 'cash';
export type Customer = { name: string; phone: string; email: string; city: string; area: string; landmark: string; note: string; method: Method };
export type Order = { id: string; at: string; name: string; message: string; total: number; paid?: boolean };
const KEY = 'csbtc-order';

/** Short reference the client and the shop can both read out: CS-281226-7K4M */
export function orderId(now = new Date()) {
  const d = [now.getDate(), now.getMonth() + 1, now.getFullYear() % 100].map((n) => String(n).padStart(2, '0')).join('');
  const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const r = crypto.getRandomValues(new Uint32Array(4));
  return `CS-${d}-${[...r].map((n) => abc[n % abc.length]).join('')}`;
}

/** Cameroon mobiles are 9 digits starting with 6; numbers from abroad are accepted with their country code. */
export function cleanPhone(v: string): string | null {
  const d = v.replace(/[^\d+]/g, '').replace(/^00/, '+');
  if (/^6\d{8}$/.test(d)) return `+237${d}`;
  if (/^\+?2376\d{8}$/.test(d)) return `+${d.replace('+', '')}`;
  return /^\+\d{8,15}$/.test(d) && !d.startsWith('+237') ? d : null;
}

export function orderMessage(t: Dict, id: string, c: Customer, lines: { product: Product; qty: number }[], total: number) {
  const w = t.checkout.wa;
  return [
    `${w.hello} ${id}`,
    '',
    ...lines.map((l) => `• ${l.qty} × ${l.product.name} (${l.product.size}) : ${money(l.qty * l.product.price)}`),
    `${w.total} : ${money(total)}`,
    '',
    `${w.name} : ${c.name}`,
    `${w.phone} : ${c.phone}`,
    `${w.place} : ${c.area}, ${c.city}`,
    c.landmark && `${w.landmark} : ${c.landmark}`,
    `${w.pay} : ${t.checkout.methods[c.method]}`,
    c.note && `${w.note} : ${c.note}`,
    '',
    w.end,
  ]
    .filter((l) => l !== '')
    .map((l) => (l as string).replace(/\u00a0/g, ' '))
    .join('\n');
}

export const saveOrder = (o: Order) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch {
    /* nothing to do */
  }
};
export const lastOrder = (): Order | null => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch {
    return null;
  }
};

/** A copy of the order in the shop's inbox, once a Web3Forms key is set in site.json. */
export async function emailCopy(id: string, message: string, c: Customer) {
  const key = SITE.forms.web3formsKey.trim();
  if (!key) return;
  await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: key, subject: `Commande ${id}`, from_name: SITE.name, name: c.name, phone: c.phone, ...(c.email ? { email: c.email } : {}), message }),
    keepalive: true,
  }).catch(() => undefined);
}

/** Online payment is on once server/payments-worker.js is deployed and its address is in site.json. */
export const payOnline = SITE.payments.endpoint.trim().replace(/\/$/, '');
export async function startPayment(id: string, c: Customer, lines: { product: Product; qty: number }[], lang: Lang, returnTo: string): Promise<string> {
  const res = await fetch(`${payOnline}/pay`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, lang, returnTo, email: c.email || undefined, items: lines.map((l) => ({ slug: l.product.slug, qty: l.qty })) }),
  });
  const json = await res.json();
  if (!res.ok || !/^https:\/\//.test(json.link ?? '')) throw new Error(json.error || 'payment');
  return json.link;
}
