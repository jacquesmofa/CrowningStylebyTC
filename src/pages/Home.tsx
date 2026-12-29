import { useState } from 'react';
import { Link } from 'react-router-dom';
import Advice from '../components/Advice';
import CollectionList from '../components/CollectionList';
import Family from '../components/Family';
import Flacon from '../components/Flacons';
import ProductArt from '../components/ProductArt';
import Photo from '../components/Photo';
import Stairs from '../components/Stairs';
import { useCart } from '../lib/cart';
import { money, useLang } from '../lib/i18n';
import { photo } from '../lib/photos';
import { asset, bySlug, small } from '../lib/shop';

function Houses() {
  const { t, to, lang } = useLang();
  const h = t.home.houses;
  const Door = ({ right }: { right?: boolean }) => (
    <span aria-hidden="true" className={`door pointer-events-none absolute inset-y-0 z-20 w-1/2 bg-cocoa-2 ${right ? 'door-r right-0 border-l' : 'left-0 border-r'} border-gold`}>
      <span className="absolute inset-5 border border-gold/50" />
      <span className={`absolute top-1/2 h-14 w-1.5 bg-gold ${right ? 'left-3' : 'right-3'}`} />
    </span>
  );
  return (
    <section className="wrap py-20 lg:py-28">
      <h2 className="h2 max-w-[13em]" data-reveal>{h.title}</h2>
      <div className="mt-12 grid gap-10 md:grid-cols-2 lg:gap-16">
        <Link to={to('fragrance')} className="group block text-cream no-underline">
          <div className="house" data-reveal>
            <div className="relative aspect-[5/6] overflow-hidden bg-cocoa-3" style={{ borderRadius: '999px 999px 0 0' }}>
              <div className="absolute inset-x-0 bottom-0 z-[1] h-[14%] border-t-2 border-gold bg-cocoa-1" />
              <div className="absolute inset-x-[9%] bottom-[14%] z-[2] flex items-end justify-center gap-[5%]">
                {[1, 0, 3, 2].map((i, k) => <Flacon key={i} i={i} className={`transition-transform duration-700 group-hover:-translate-y-2 ${['h-[clamp(150px,20vw,270px)]', 'h-[clamp(120px,15vw,210px)]', 'h-[clamp(130px,17vw,235px)]', 'h-[clamp(105px,13vw,180px)]'][k]}`} />)}
              </div>
              <Door /><Door right />
            </div>
          </div>
          <h3 className="mt-7 text-[2.3rem] leading-none">{h.a.title}</h3>
          <p className="mt-3 max-w-[27rem] leading-relaxed text-haze">{h.a.text}</p>
          <span className="link mt-2 inline-block text-gold group-hover:text-silk">{h.a.cta}</span>
        </Link>
        <Link to={to('shop')} className="group block text-cream no-underline md:mt-24">
          <div className="house" data-reveal>
            <div className="relative aspect-[5/6] overflow-hidden bg-cocoa-3" style={{ borderRadius: '999px 999px 0 0' }}>
              <img src={asset('/media/photos/sourire.webp')} srcSet={`${small('/media/photos/sourire.webp')} 640w, ${asset('/media/photos/sourire.webp')} 1400w`} sizes="(min-width:768px) 45vw, 92vw" loading="lazy" width={1400} height={1364} alt={lang === 'fr' ? 'Femme souriante en serviette blanche, des soins T-Flawless dans les mains' : 'Smiling woman in a white towel holding T-Flawless products'} className="h-full w-full object-cover object-[52%_40%] transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
              <Door /><Door right />
            </div>
          </div>
          <h3 className="mt-7 text-[2.3rem] leading-none">{h.b.title}</h3>
          <p className="mt-3 max-w-[27rem] leading-relaxed text-haze">{h.b.text}</p>
          <span className="link mt-2 inline-block text-gold group-hover:text-silk">{h.b.cta}</span>
        </Link>
      </div>
    </section>
  );
}

const AM = ['shower-gel', 'body-moisturizer', 'knuckle-cleanser'];
const PM = ['molato-soap', 'body-butter', 'face-cream'];
const TALL: Record<string, string> = { 'shower-gel': 'h-[78%]', 'body-moisturizer': 'h-[84%]', 'knuckle-cleanser': 'h-[50%]', 'molato-soap': 'h-[48%]', 'body-butter': 'h-[46%]', 'face-cream': 'h-[46%]' };
function DayNight() {
  const { t, to } = useLang();
  const { add } = useCart();
  const [pm, setPm] = useState(false);
  const r = t.home.ritual;
  const list = pm ? PM : AM;
  const total = list.reduce((n, s) => n + bySlug(s)!.price, 0);
  const tab = (on: boolean) => `min-h-[52px] px-8 font-semibold transition-colors ${on ? 'bg-gold text-night' : 'text-gold hover:bg-cocoa-2'}`;
  return (
    <section className={`transition-colors duration-1000 ${pm ? 'bg-night' : 'bg-cocoa-3'}`}>
      <div className="wrap grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-[1fr_1.35fr] lg:py-28">
        <div>
          <h2 className="h2 min-h-[2.06em]">{pm ? r.pmTitle : r.amTitle}</h2>
          <p className="mt-6 min-h-[5.2em] max-w-[27rem] text-[1.1rem] leading-relaxed text-haze">{pm ? r.pmText : r.amText}</p>
          <div role="group" aria-label={r.aria} className="mt-6 inline-flex border border-gold">
            <button type="button" aria-pressed={!pm} onClick={() => setPm(false)} className={tab(!pm)}>{r.am}</button>
            <button type="button" aria-pressed={pm} onClick={() => setPm(true)} className={tab(pm)}>{r.pm}</button>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={() => add(list)} className="btn-gold">{r.addAll}</button>
            <span className="price text-[1.6rem]">{money(total)}</span>
          </div>
        </div>
        <div className="flex h-[330px] items-end justify-center gap-[clamp(14px,4vw,56px)] border-b-2 border-gold sm:h-[460px]">
          {list.map((s, i) => (
            <Link key={s} to={to('product', s)} className="climb flex h-full items-end" style={{ '--i': i } as React.CSSProperties}>
              <ProductArt p={bySlug(s)!} className={`${TALL[s]} max-w-[29vw]`} sizes="220px" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Four portraits climbing like the products on the first screen. */
function GalleryStairs() {
  const { t, to } = useLang();
  return (
    <section className="overflow-hidden pt-20 lg:pt-28">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-5"><h2 className="h2 max-w-[11em]" data-reveal>{t.gallery.home}</h2><Link to={to('gallery')} className="link text-gold hover:text-silk">{t.gallery.cta}</Link></div>
      <Link to={to('gallery')} aria-label={t.gallery.cta} className="mt-12 grid grid-cols-2 items-end sm:grid-cols-4">
        {['34524680', '9832103', '28656264', '33170460'].map((k, i) => (
          <span key={k} className={`group block overflow-hidden border-t-2 border-gold ${['h-[230px] sm:h-[250px] lg:h-[330px]', 'h-[290px] sm:h-[310px] lg:h-[410px]', 'h-[230px] sm:h-[370px] lg:h-[490px]', 'h-[290px] sm:h-[430px] lg:h-[570px]'][i]}`}>
            <Photo p={photo(k)} sizes="(min-width:640px) 25vw, 50vw" className="h-full w-full object-cover object-[50%_25%] transition-transform duration-[1200ms] group-hover:scale-[1.04]" />
          </span>
        ))}
      </Link>
    </section>
  );
}

export default function Home() {
  const { t, to, lang } = useLang();
  const s = t.home.story;
  return (
    <>
      <Stairs />
      <ul className="m-0 grid list-none bg-cocoa-1 p-0 md:grid-cols-3">
        {t.home.facts.map((f, i) => <li key={i} className="border-b border-cocoa-line px-5 py-5 leading-snug text-haze sm:px-8 md:border-b-0 md:border-r md:py-7 md:last:border-r-0 lg:px-12">{f}</li>)}
      </ul>
      <Houses />
      <Family />
      <section className="on-silk bg-silk text-wine">
        <div className="wrap py-20 lg:py-28">
          <div className="mb-11 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
            <h2 className="h2">{t.home.collection.title}</h2>
            <p className="m-0 text-[1.1rem]">{t.home.collection.text}</p>
          </div>
          <CollectionList />
        </div>
      </section>
      <DayNight />
      <section className="on-silk bg-silk-2 text-wine">
        <div className="wrap grid items-end gap-x-[7vw] gap-y-9 py-20 lg:grid-cols-[1.35fr_1fr] lg:py-32" data-reveal>
          <blockquote className="m-0 font-display" style={{ fontSize: 'clamp(3rem, 7.4vw, 7.2rem)', lineHeight: 0.99 }}>{s.quote}</blockquote>
          <div>
            <p className="m-0 max-w-[32rem] text-[1.12rem] leading-relaxed">{s.text}</p>
            <Link to={to('story')} className="btn-wine mt-8">{s.cta}</Link>
          </div>
        </div>
      </section>
      <section className="overflow-hidden">
        <div className="grid items-stretch bg-cocoa-1 lg:grid-cols-2">
          <img src={asset('/media/photos/bain.webp')} srcSet={`${small('/media/photos/bain.webp')} 640w, ${asset('/media/photos/bain.webp')} 1400w`} sizes="(min-width:1024px) 50vw, 100vw" loading="lazy" width={1400} height={1688} alt={lang === 'fr' ? 'Femme en serviette blanche assise, des soins T-Flawless contre elle' : 'Woman in a white towel, seated, holding T-Flawless products'} className="h-full max-h-[760px] w-full object-cover object-[60%_22%]" />
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-[6vw]">
            <h2 className="h2">{t.home.steps.title}</h2>
            <Link to={to('shop')} className="btn-gold mt-9 self-start">{t.common.all}</Link>
          </div>
        </div>
        <ol className="m-0 grid list-none items-end p-0 md:grid-cols-4">
          {t.home.steps.items.map(([a, b], i) => (
            <li key={a} className="h-auto border-t-2 border-gold px-5 pb-10 pt-6 sm:px-8 md:h-[var(--h)] lg:px-12" style={{ '--h': `${210 + (3 - i) * 62}px`, background: ['#4E342D', '#442D27', '#3B2722', '#2B1C19'][i] } as React.CSSProperties}>
              <span className="font-display text-[1.5rem] text-gold">{i + 1}</span>
              <h3 className="mt-1 text-[2rem] leading-none">{a}</h3>
              <p className="mb-0 mt-3 leading-relaxed text-haze">{b}</p>
            </li>
          ))}
        </ol>
      </section>
      <GalleryStairs />
      <Advice />
    </>
  );
}
