/**
 * Online payment (MTN Mobile Money + Orange Money) through Fapshi, on a free Cloudflare Worker.
 * The keys stay here as secrets; the website never sees them. The amount is always worked out here, from the
 * shop's own price list, so nobody can change a price in their browser.
 *
 *   POST /pay     { id, items: [{ slug, qty }], returnTo, email? }  →  { link }   (Fapshi's secure payment page)
 *   GET  /status?t=<transaction>                                    →  { status, amount, order }
 *
 * Secrets: FAPSHI_USER, FAPSHI_KEY.  Variables: SITE_ORIGIN (e.g. https://crowningstylebytc.com), FAPSHI_URL.
 * Set-up steps: docs/PAIEMENTS.md
 */
import catalog from '../src/content/products.json';

const PRICES = new Map(catalog.products.filter((p) => p.available).map((p) => [p.slug, p.price]));

export function amountOf(items) {
  if (!Array.isArray(items) || !items.length || items.length > PRICES.size) return null;
  let total = 0;
  for (const i of items) {
    const price = PRICES.get(i?.slug);
    if (!price || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 99) return null;
    total += price * i.qty;
  }
  return total;
}

export default {
  async fetch(req, env) {
    const allowed = (env.SITE_ORIGIN || '').split(',').map((s) => s.trim()).filter(Boolean);
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0] || 'null', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' };
    const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...cors } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (!env.FAPSHI_USER || !env.FAPSHI_KEY) return json({ error: 'not configured' }, 503);
    const api = env.FAPSHI_URL || 'https://live.fapshi.com';
    const headers = { apiuser: env.FAPSHI_USER, apikey: env.FAPSHI_KEY, 'Content-Type': 'application/json' };
    const url = new URL(req.url);

    if (req.method === 'POST' && url.pathname === '/pay') {
      if (!allowed.includes(origin)) return json({ error: 'origin' }, 403);
      let b;
      try {
        b = await req.json();
      } catch {
        return json({ error: 'bad request' }, 400);
      }
      const amount = amountOf(b.items);
      if (!amount || !/^CS-\d{6}-[A-Z2-9]{4}$/.test(b.id || '')) return json({ error: 'bad order' }, 400);
      if (typeof b.returnTo !== 'string' || !allowed.some((a) => b.returnTo.startsWith(a + '/'))) return json({ error: 'bad return address' }, 400);
      const email = typeof b.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) ? { email: b.email } : {};
      const r = await fetch(`${api}/initiate-pay`, { method: 'POST', headers, body: JSON.stringify({ amount, externalId: b.id, redirectUrl: b.returnTo, message: `CrowningStylebyTC ${b.id}`, ...email }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.link) return json({ error: 'payment service' }, 502);
      return json({ link: d.link, transaction: d.transId });
    }

    if (req.method === 'GET' && url.pathname === '/status') {
      const t = url.searchParams.get('t') || '';
      if (!/^[A-Za-z0-9]{6,20}$/.test(t)) return json({ error: 'bad request' }, 400);
      const r = await fetch(`${api}/payment-status/${t}`, { headers });
      const d = await r.json().catch(() => ({}));
      return r.ok ? json({ status: d.status, amount: d.amount, order: d.externalId }) : json({ error: 'not found' }, 404);
    }
    return json({ error: 'not found' }, 404);
  },
};
