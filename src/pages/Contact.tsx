import { useState } from 'react';
import { WhatsApp } from '../components/Icons';
import { useLang } from '../lib/i18n';
import { SITE, wa } from '../lib/shop';

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [msg, setMsg] = useState('');
  return (
    <div className="grid lg:min-h-[76vh] lg:grid-cols-2">
      <div className="px-5 py-14 sm:px-8 lg:py-20 lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))] lg:pr-16">
        <h1 className="h1">{c.title}</h1>
        <p className="mt-6 max-w-[28rem] text-[1.15rem] leading-relaxed text-haze">{c.text}</p>
        <dl className="mt-10">
          <div className="border-t border-cocoa-line py-6"><dt className="text-haze">{c.phone}</dt><dd className="m-0 mt-1"><a href={`tel:${SITE.contact.phone.replace(/\s/g, '')}`} className="text-[1.6rem] font-medium text-gold no-underline hover:text-silk">{SITE.contact.phone}</a></dd></div>
          <div className="border-y border-cocoa-line py-6"><dt className="text-haze">{c.email}</dt><dd className="m-0 mt-1"><a href={`mailto:${SITE.contact.email}`} className="break-words text-[1.35rem] font-medium sm:text-[1.6rem] text-gold no-underline hover:text-silk">{SITE.contact.email}</a></dd></div>
        </dl>
      </div>
      <form className="on-silk flex flex-col justify-center bg-silk px-5 py-14 text-wine sm:px-8 lg:px-16" onSubmit={(e) => { e.preventDefault(); window.open(wa(c.wa + msg), '_blank', 'noopener'); }}>
        <h2 className="text-[2.4rem] leading-none">{c.form}</h2>
        <label htmlFor="msg" className="mb-2 mt-7 block font-medium">{c.subject}</label>
        <textarea id="msg" rows={7} required value={msg} onChange={(e) => setMsg(e.target.value)} className="field py-4" />
        <button type="submit" className="btn-wine mt-5 self-start"><WhatsApp />{c.send}</button>
      </form>
    </div>
  );
}
