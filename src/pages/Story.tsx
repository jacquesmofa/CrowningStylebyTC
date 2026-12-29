import { Link } from 'react-router-dom';
import { Crown } from '../components/Logo';
import { useLang } from '../lib/i18n';
import Flacon from '../components/Flacons';
import ProductArt from '../components/ProductArt';
import { bySlug } from '../lib/shop';

const BG = ['#2B1C19', '#33211D', '#17100F', '#3B2722', '#4E342D'];

/** Her story in five steps, in her own words. The accident is the one step that goes down. */
export default function Story() {
  const { t, to } = useLang();
  const s = t.story;
  return (
    <>
      <div className="wrap grid items-end gap-x-16 gap-y-10 pb-16 pt-14 lg:grid-cols-[1.5fr_1fr] lg:pb-24 lg:pt-20">
        <h1 className="font-display" style={{ fontSize: 'clamp(2.7rem, 5.6vw, 5.4rem)', lineHeight: 1.03 }}>{s.title}</h1>
        <p className="m-0 border-l border-gold pl-5 text-[1.12rem] text-haze">{s.by}</p>
      </div>
      <ol className="m-0 list-none p-0">
        {(s.chapters as [string, string, string[]][]).map(([when, title, paras], i) => (
          <li key={when} className="border-t-2 border-gold" style={{ background: BG[i] }}>
            <div className="wrap grid gap-x-16 gap-y-6 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:py-20" data-reveal>
              <div style={{ paddingLeft: `calc(${[0, 1, 0, 2, 3][i]} * clamp(0px, 3vw, 44px))` }}>
                <p className="m-0 font-display text-[clamp(3rem,6vw,5.6rem)] leading-none text-gold">{when}</p>
                <h2 className="mt-3 text-[1.8rem] leading-tight">{title}</h2>
              </div>
              <div className="max-w-[40rem] space-y-5 text-[1.16rem] leading-[1.75]">{paras.map((p, k) => <p key={k} className={`m-0 ${i === 2 && k === 0 ? 'font-display text-[2.1rem] leading-tight' : ''}`}>{p}</p>)}</div>
            </div>
          </li>
        ))}
      </ol>
      <section className="on-silk bg-silk text-wine">
        <div className="grid items-stretch lg:grid-cols-2">
          <div className="order-2 flex flex-col justify-center px-5 py-16 sm:px-8 lg:order-1 lg:px-[6vw] lg:py-28">
            <Crown className="h-14 w-auto self-start text-gold-deep" />
            <p className="mt-8 font-display" style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4.2rem)', lineHeight: 1.05 }}>{s.end}</p>
            <p className="mt-6 text-[1.15rem]">{s.sign}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to={to('fragrance')} className="btn-wine">{t.nav.fragrance}</Link><Link to={to('shop')} className="btn-wine-line">{t.nav.shop}</Link></div>
            <p className="mb-0 mt-10 text-[0.95rem] text-umber">{s.note}</p>
          </div>
          <div className="relative order-1 flex min-h-[420px] items-end justify-center gap-[5%] overflow-hidden bg-cocoa-4 px-[6%] pb-10 lg:order-2">
            <span className="absolute inset-x-0 bottom-0 h-[88px] border-t-2 border-gold bg-cocoa-2" />
            <Flacon i={0} className="relative h-[200px] lg:h-[270px]" />
            <ProductArt p={bySlug('body-lotion')!} alt="" className="relative h-[330px] lg:h-[470px]" sizes="200px" />
            <ProductArt p={bySlug('face-cream')!} alt="" className="relative h-[165px] lg:h-[235px]" sizes="180px" />
          </div>
        </div>
      </section>
    </>
  );
}
