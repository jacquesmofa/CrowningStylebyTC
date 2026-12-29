import { useLang } from '../lib/i18n';

export default function Privacy() {
  const { t } = useLang();
  const p = t.privacy;
  return (
    <div className="wrap max-w-[56rem] pb-24 pt-14 lg:pt-20">
      <h1 className="h1">{p.title}</h1>
      <p className="mt-4 text-haze">{p.updated}</p>
      {(p.body as [string, string][]).map(([a, b]) => <section key={a} className="mt-9 border-t border-cocoa-line pt-7"><h2 className="text-[1.8rem] text-gold">{a}</h2><p className="mb-0 mt-3 max-w-[42rem] text-[1.08rem] leading-relaxed">{b}</p></section>)}
    </div>
  );
}
