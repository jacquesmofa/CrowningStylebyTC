import { useState } from 'react';
import { fill, useLang } from '../lib/i18n';
import { wa } from '../lib/shop';
import { WhatsApp } from './Icons';

/** "Ask Terclaire": the visitor picks a concern and the WhatsApp message is written for her. */
export default function Advice() {
  const { t } = useLang();
  const a = t.home.advice;
  const [i, setI] = useState(0);
  return (
    <section className="bg-gold text-night">
      <div className="wrap grid items-center gap-x-20 gap-y-9 py-16 lg:grid-cols-[1fr_1.1fr] lg:py-20">
        <div>
          <h2 className="h2">{a.title}</h2>
          <p className="mt-5 max-w-[30rem] text-[1.12rem] leading-relaxed">{a.text}</p>
        </div>
        <div>
          <div role="group" aria-label={a.title} className="flex flex-wrap gap-2.5">
            {a.needs.map((n, k) => (
              <button key={n} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-[48px] border border-night px-5 font-medium transition-colors ${k === i ? 'bg-night text-gold-bright' : 'hover:bg-night/10'}`}>{n}</button>
            ))}
          </div>
          <a href={wa(fill(a.message, { need: a.needs[i].toLowerCase() }))} target="_blank" rel="noreferrer" className="btn mt-7 bg-night text-gold-bright hover:bg-cocoa-3"><WhatsApp />{t.common.whatsapp}</a>
          <p className="mb-0 mt-5 max-w-[34rem] text-[0.98rem] leading-relaxed">{a.note}</p>
        </div>
      </div>
    </section>
  );
}
