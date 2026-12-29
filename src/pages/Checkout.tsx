import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { WhatsApp } from '../components/Icons';
import { useCart } from '../lib/cart';
import { money, ROUTES, useLang } from '../lib/i18n';
import { cleanPhone, emailCopy, orderId, orderMessage, payOnline, saveOrder, startPayment, type Customer, type Method } from '../lib/order';
import { SITE, wa } from '../lib/shop';

type Errors = Partial<Record<'name' | 'phone' | 'city' | 'other' | 'area' | 'pay', string>>;
const DOT: Record<Method, string> = { mtn: '#FFCC00', orange: '#FF7900', cash: '#3E8E5A' };

export default function Checkout() {
  const { t, to, lang } = useLang();
  const c = t.checkout;
  const { lines, total, clear } = useCart();
  const go = useNavigate();
  const [f, setF] = useState({ name: '', phone: '', email: '', city: '', other: '', area: '', landmark: '', note: '' });
  const [method, setMethod] = useState<Method>('mtn');
  const [err, setErr] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const on = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((v) => ({ ...v, [k]: e.target.value }));
    setErr((v) => ({ ...v, [k]: undefined }));
  };
  const online = Boolean(payOnline) && method !== 'cash';

  if (!lines.length)
    return (
      <div className="wrap grid min-h-[70vh] place-items-center py-20 text-center">
        <div><h1 className="h2">{t.cart.empty}</h1><Link to={to('shop')} className="btn-gold mt-8">{t.cart.emptyCta}</Link></div>
      </div>
    );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = cleanPhone(f.phone);
    const n: Errors = {};
    if (f.name.trim().length < 2) n.name = c.errors.name;
    if (!phone) n.phone = c.errors.phone;
    if (!f.city) n.city = c.errors.city;
    if (f.city === '*' && !f.other.trim()) n.other = c.errors.other;
    if (!f.area.trim()) n.area = c.errors.area;
    setErr(n);
    const first = Object.keys(n)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    const customer: Customer = { name: f.name.trim(), phone: phone!, email: f.email.trim(), city: f.city === '*' ? f.other.trim() : f.city, area: f.area.trim(), landmark: f.landmark.trim(), note: f.note.trim(), method };
    const id = orderId();
    const message = orderMessage(t, id, customer, lines, total);
    saveOrder({ id, at: new Date().toISOString(), name: customer.name.split(' ')[0], message, total, paid: online });
    if (online) {
      setBusy(true);
      try {
        const link = await startPayment(id, customer, lines, lang, window.location.origin + __BASE_PATH__.replace(/\/$/, '') + ROUTES.thanks[lang]);
        await emailCopy(id, message, customer);
        clear();
        window.location.href = link;
      } catch {
        setBusy(false);
        setErr({ pay: c.errors.pay });
      }
      return;
    }
    // Opened straight from the click, so phones do not block it.
    window.open(wa(message), '_blank', 'noopener');
    void emailCopy(id, message, customer);
    go(to('thanks'));
    clear();
  };

  const input = (k: 'name' | 'phone' | 'email' | 'area' | 'landmark' | 'other', label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-2 block font-medium">{label}</label>
      <input id={`f-${k}`} value={f[k]} onChange={on(k)} className="field" aria-invalid={Boolean(err[k as keyof Errors])} aria-describedby={err[k as keyof Errors] || hint ? `h-${k}` : undefined} {...props} />
      {(err[k as keyof Errors] || hint) && <p id={`h-${k}`} className={`mb-0 mt-2 text-[0.95rem] ${err[k as keyof Errors] ? 'font-medium text-[#A3202F]' : 'text-umber'}`}>{err[k as keyof Errors] ?? hint}</p>}
    </div>
  );
  const legend = 'float-left mb-6 w-full p-0 font-display text-[2.2rem] leading-none';
  return (
    <div className="on-silk bg-silk text-wine">
      <form onSubmit={submit} noValidate className="wrap grid gap-x-20 gap-y-12 pb-20 pt-12 lg:grid-cols-[1.35fr_1fr] lg:pb-28 lg:pt-16">
        <div>
          <h1 className="h1">{c.title}</h1>
          <fieldset className="m-0 mt-12 border-0 p-0">
            <legend className={legend}>{c.you}</legend>
            <div className="clear-both grid gap-6 sm:grid-cols-2">
              {input('name', c.name, { autoComplete: 'name', required: true })}
              {input('phone', c.phone, { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '6 XX XX XX XX', required: true }, c.phoneHint)}
              {input('email', c.email, { type: 'email', autoComplete: 'email' })}
            </div>
          </fieldset>
          <fieldset className="m-0 mt-12 border-0 border-t border-silk-line p-0 pt-10">
            <legend className={legend}>{c.where}</legend>
            <div className="clear-both grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="f-city" className="mb-2 block font-medium">{c.city}</label>
                <select id="f-city" value={f.city} onChange={on('city')} className="field" aria-invalid={Boolean(err.city)} aria-describedby={err.city ? 'h-city' : undefined} required>
                  <option value="">{c.cityPick}</option>
                  {SITE.cities.map((x) => <option key={x}>{x}</option>)}
                  <option value="*">{c.other}</option>
                </select>
                {err.city && <p id="h-city" className="mb-0 mt-2 text-[0.95rem] font-medium text-[#A3202F]">{err.city}</p>}
              </div>
              {f.city === '*' && input('other', c.otherName, { required: true })}
              {input('area', c.area, { autoComplete: 'address-level3', required: true })}
              {input('landmark', c.landmark, {}, c.landmarkHint)}
              <div className="sm:col-span-2">
                <label htmlFor="f-note" className="mb-2 block font-medium">{c.note}</label>
                <textarea id="f-note" rows={3} value={f.note} onChange={on('note')} className="field py-3" />
              </div>
            </div>
          </fieldset>
          <fieldset className="m-0 mt-12 border-0 border-t border-silk-line p-0 pt-10">
            <legend className={legend}>{c.pay}</legend>
            <div className="clear-both border-t border-silk-line">
              {(['mtn', 'orange', 'cash'] as const).map((m) => (
                <label key={m} className={`block cursor-pointer border-b border-silk-line px-4 py-5 transition-colors ${m === method ? 'bg-silk-2' : 'hover:bg-silk-2/60'}`}>
                  <span className="flex items-center gap-4 text-[1.15rem] font-semibold">
                    <input type="radio" name="pay" checked={m === method} onChange={() => setMethod(m)} className="h-5 w-5 accent-[#2A1613]" />
                    <span aria-hidden="true" className="h-5 w-5 rounded-full" style={{ background: DOT[m] }} />{c.methods[m]}
                  </span>
                  {m === method && <span className="mt-3 block pl-9 leading-relaxed">{c.how[m]}{m !== 'cash' && <strong className="mt-2 block font-semibold">{c.secret}</strong>}</span>}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="lg:sticky lg:top-[112px] lg:self-start" aria-label={c.summary}>
          <div className="bg-night px-6 pb-8 pt-8 text-cream sm:px-9">
            <h2 className="text-[2.1rem] leading-none text-gold">{c.summary}</h2>
            <ul className="m-0 mt-5 list-none p-0">
              {lines.map((l) => <li key={l.product.slug} className="flex justify-between gap-5 border-b border-cocoa-line py-3.5"><span>{l.qty} × {l.product.name}</span><span className="whitespace-nowrap font-semibold">{money(l.qty * l.product.price)}</span></li>)}
            </ul>
            <div className="flex justify-between gap-5 py-3.5 text-haze"><span>{c.deliveryFee}</span><span>{c.deliveryTbc}</span></div>
            <div className="flex items-baseline justify-between gap-5 border-t border-gold pt-5"><span>{t.cart.subtotal}</span><span className="price text-[1.9rem] leading-none">{money(total)}</span></div>
            {err.pay && <p role="alert" className="mt-5 border border-silk px-4 py-3 text-silk">{err.pay}</p>}
            <button type="submit" disabled={busy} className="btn-gold mt-7 w-full">{busy ? c.sending : online ? c.payNow : <><WhatsApp />{c.send}</>}</button>
            {!online && <p className="mb-0 mt-4 text-[0.98rem] leading-relaxed text-haze">{c.sendNote}</p>}
          </div>
        </aside>
      </form>
    </div>
  );
}
