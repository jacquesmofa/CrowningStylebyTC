import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WhatsApp } from '../components/Icons';
import { Crown } from '../components/Logo';
import { fill, useLang } from '../lib/i18n';
import { lastOrder } from '../lib/order';
import { wa } from '../lib/shop';

export default function Thanks() {
  const { t, to } = useLang();
  const [o] = useState(lastOrder);
  const h = t.thanks;
  return (
    <div className="wrap grid min-h-[78vh] items-center gap-x-20 gap-y-14 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
      <div>
        <Crown className="h-16 w-auto text-gold" />
        <h1 className="h1 mt-7">{o ? fill(h.title, { name: o.name }) : h.titlePlain}</h1>
        <p className="mt-6 max-w-[34rem] text-[1.15rem] leading-relaxed text-haze">{o ? (o.paid ? h.paid : fill(h.text, { id: o.id })) : h.none}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {o && <a href={wa(o.message)} target="_blank" rel="noreferrer" className="btn-gold"><WhatsApp />{h.again}</a>}
          <Link to={to('shop')} className="btn-line">{h.back}</Link>
        </div>
      </div>
      {o && (
        <div>
          <h2 className="text-[2rem] text-gold">{h.next}</h2>
          <ol className="m-0 mt-5 list-none p-0">{h.steps.map((s, i) => <li key={s} className="flex gap-5 border-t border-cocoa-line py-5 leading-relaxed" style={{ paddingLeft: i * 22 }}><span className="font-display text-[1.7rem] leading-none text-gold">{i + 1}</span>{s}</li>)}</ol>
        </div>
      )}
    </div>
  );
}
