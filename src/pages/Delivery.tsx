import Advice from '../components/Advice';
import { Plus } from '../components/Icons';
import { useLang } from '../lib/i18n';

export default function Delivery() {
  const { t } = useLang();
  const d = t.delivery;
  return (
    <>
      <div className="wrap pb-14 pt-14 lg:pt-20"><h1 className="h1">{d.title}</h1><p className="mt-6 text-[1.2rem] text-haze">{d.text}</p></div>
      <ul className="m-0 grid list-none items-end p-0 md:grid-cols-3">
        {(d.pays as [string, string][]).map(([a, b], i) => (
          <li key={a} className="border-t-2 border-gold px-5 pb-10 pt-8 sm:px-8 md:pb-[var(--p)] lg:px-12" style={{ '--p': `${40 + i * 46}px`, background: ['#2B1C19', '#3B2722', '#4E342D'][i] } as React.CSSProperties}>
            <span aria-hidden="true" className="block h-6 w-6 rounded-full" style={{ background: ['#FFCC00', '#FF7900', '#3E8E5A'][i] }} />
            <h2 className="mt-5 text-[2rem] leading-tight">{a}</h2>
            <p className="mb-0 mt-3 max-w-[22rem] leading-relaxed text-haze">{b}</p>
          </li>
        ))}
      </ul>
      <section className="on-silk bg-silk text-wine">
        <div className="wrap grid gap-x-20 gap-y-14 py-20 lg:grid-cols-[1.5fr_1fr] lg:py-28">
          <div className="border-t border-umber/60">
            {(d.faq as [string, string][]).map(([q, a], i) => (
              <details key={q} open={i === 0} className="group border-b border-silk-line">
                <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-[1.6rem] leading-tight [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="shrink-0 transition-transform duration-300 group-open:rotate-45"><Plus /></span></summary>
                <p className="m-0 max-w-[40rem] pb-7 text-[1.08rem] leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
          <div className="self-start bg-night px-8 py-10 text-cream">
            <h2 className="text-[2rem] leading-tight text-gold">{d.safe.title}</h2>
            <ul className="mt-5 list-none space-y-4 p-0 leading-relaxed">{d.safe.items.map((x) => <li key={x} className="border-t border-cocoa-line pt-4">{x}</li>)}</ul>
          </div>
        </div>
      </section>
      <Advice />
    </>
  );
}
