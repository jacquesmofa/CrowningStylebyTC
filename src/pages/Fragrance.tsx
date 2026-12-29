import { useState } from 'react';
import Flacon from '../components/Flacons';
import { WhatsApp } from '../components/Icons';
import { fill, useLang } from '../lib/i18n';
import { wa } from '../lib/shop';
import { photo } from '../lib/photos';
import Photo from '../components/Photo';

export default function Fragrance() {
  const { t } = useLang();
  const f = t.fragrance;
  const q = f.finder.q as [string, string[]][];
  const [a, setA] = useState([0, 0, 0]);
  const msg = fill(f.finder.message, { a: q[0][1][a[0]], b: q[1][1][a[1]], c: q[2][1][a[2]] });
  return (
    <>
      <section className="candle relative overflow-hidden" style={{ '--x': '78%', '--y': '40%' } as React.CSSProperties}>
        <div className="wrap relative grid items-center gap-x-16 gap-y-10 pb-14 pt-14 lg:grid-cols-[1.5fr_1fr] lg:pb-20 lg:pt-20">
          <div>
            <h1 className="font-display" style={{ fontSize: 'clamp(2.9rem, 6vw, 5.6rem)', lineHeight: 1, textWrap: 'balance' }}>{f.title}</h1>
            <p className="mt-8 max-w-[33rem] text-[1.15rem] leading-relaxed text-haze">{f.text}</p>
          </div>
          <Photo p={photo('7702669')} eager sizes="(min-width:1024px) 34vw, 92vw" className="mx-auto aspect-[4/5] max-h-[560px] w-full max-w-[440px] border-b-2 border-gold object-cover object-[50%_60%]" style={{ borderRadius: '999px 999px 0 0' }} />
        </div>
        <ul className="m-0 grid list-none grid-cols-2 items-end p-0 lg:grid-cols-4">
          {(f.families as [string, string][]).map(([n, d], i) => (
            <li key={n} className="stair flex flex-col items-center">
              <Flacon i={i} className="climb -mb-px h-[170px] sm:h-[240px]" />
              <div className="step w-full border-t-2 border-gold px-5 pb-8 pt-6 sm:px-8 lg:pb-[var(--p)]" style={{ '--p': `${40 + i * 44}px`, background: ['#2B1C19', '#33211D', '#3B2722', '#442D27'][i] } as React.CSSProperties}>
                <h2 className="text-[1.6rem] leading-tight sm:text-[2rem]">{n}</h2>
                <p className="mb-0 mt-2 min-h-[4.6em] leading-relaxed text-haze">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="on-silk bg-silk text-wine">
        <div className="wrap grid gap-x-20 gap-y-12 py-20 lg:grid-cols-[1.35fr_1fr] lg:py-28">
          <div>
            <h2 className="h2">{f.finder.title}</h2>
            <p className="mt-5 max-w-[33rem] text-[1.12rem] leading-relaxed">{f.finder.text}</p>
            {q.map(([label, opts], k) => (
              <fieldset key={label} className="m-0 mt-9 border-0 border-t border-silk-line p-0 pt-6">
                <legend className="float-left mb-4 w-full p-0 font-display text-[1.7rem]">{label}</legend>
                <div className="clear-both flex flex-wrap gap-2.5">
                  {opts.map((o, i) => (
                    <button key={o} type="button" aria-pressed={a[k] === i} onClick={() => setA((v) => v.map((x, j) => (j === k ? i : x)))} className={`min-h-[48px] border border-wine px-5 font-medium transition-colors ${a[k] === i ? 'bg-wine text-silk' : 'hover:bg-silk-2'}`}>{o}</button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="self-center">
            <div className="mx-auto max-w-[400px] bg-night px-8 pb-10 pt-24 text-center text-cream" style={{ borderRadius: '999px 999px 0 0' }} aria-live="polite">
              <Flacon i={Math.min(a[2], 3)} className="mx-auto h-[150px]" />
              <p className="mt-7 text-haze">{f.finder.card}</p>
              <p className="m-0 mt-3 font-display text-[1.85rem] leading-[1.2]">{q[0][1][a[0]]}<br />{q[1][1][a[1]]}<br />{q[2][1][a[2]]}</p>
              <a href={wa(msg)} target="_blank" rel="noreferrer" className="btn-gold mt-8 w-full"><WhatsApp />{f.finder.cta}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
