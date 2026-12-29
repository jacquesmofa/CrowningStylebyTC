import type { Product } from '../lib/shop';
import sizes_ from '../content/photo-sizes.json';
import { asset, small } from '../lib/shop';

const SIZES = sizes_ as unknown as Record<string, [number, number, number]>;

/**
 * The product cut out on a transparent background. A product added later without a photo
 * gets a gold line drawing of its container instead.
 * Set the height with className; the width follows.
 */
export default function ProductArt({ p, className = '', sizes = '200px', eager = false, alt }: { p: Product; className?: string; sizes?: string; eager?: boolean; alt?: string }) {
  if (p.image) {
    const [w, h, sw] = SIZES[p.slug] ?? [360, 1100, 170];
    return (
      <img
        src={asset(p.image)}
        srcSet={`${small(p.image)} ${sw}w, ${asset(p.image)} ${w}w`}
        sizes={sizes}
        alt={alt ?? `${p.name} T-Flawless, ${p.size}`}
        width={w}
        height={h}
        loading={eager ? 'eager' : 'lazy'}
        className={`w-auto object-contain ${className}`}
      />
    );
  }
  const words = p.name.replace(/^Medicated /, 'Medicated|').split('|').flatMap((w) => (w === 'Medicated' ? [w] : w.length > 13 ? w.split(' ') : [w]));
  const jar = p.shape === 'jar';
  const w = jar ? 240 : 150;
  const h = jar ? 300 : p.shape === 'dropper' ? 400 : 440;
  const top = jar ? 70 : p.shape === 'bottle' ? 66 : p.shape === 'dropper' ? 150 : 110;
  const c = w / 2;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={alt ?? `${p.name}, ${p.size}`} className={`art w-auto ${className}`} fill="none" stroke="#DDAE62" strokeWidth="2.2" strokeLinejoin="round">
      {jar && <path d={`M10 14q0-8 8-8h${w - 36}q8 0 8 8v44q0 8-8 8H18q-8 0-8-8zM10 30h${w - 20}`} fill="#DDAE62" fillOpacity=".16" />}
      {p.shape === 'pump' && <path d="M22 22q30-14 62-12h14v30H74v22h22v46H54V62h22V40H64V28Q42 26 22 30z" fill="#DDAE62" fillOpacity=".16" />}
      {p.shape === 'bottle' && <path d={`M${c - 28} 6h56v58h-56z`} fill="#DDAE62" fillOpacity=".16" />}
      {p.shape === 'dropper' && <path d={`M${c - 13} 62V22q0-18 13-18t13 18v40M${c - 28} 62h56v48h-56zM${c - 20} 110h40v26h-40z`} fill="#DDAE62" fillOpacity=".16" />}
      <rect x="6" y={top} width={w - 12} height={h - top - 6} rx={jar ? 20 : 14} fill="#17100F" fillOpacity=".55" />
      <rect x="20" y={top + 22} width={w - 40} height={h - top - 56} rx="8" strokeOpacity=".7" strokeWidth="1.4" />
      <g aria-hidden="true" fill="#EBC588" stroke="none" textAnchor="middle" fontFamily="Italiana, Georgia, serif">
        <text x={c} y={top + 66} fontSize={jar ? 25 : 18.5}>
          T-Flawless
        </text>
        {words.map((t, i) => (
          <text key={i} x={c} y={top + (jar ? 104 : 116) + i * 21} fontSize={jar ? 20 : 16.5}>
            {t}
          </text>
        ))}
        <text x={c} y={h - 54} fontSize="15">
          {p.size}
        </text>
      </g>
    </svg>
  );
}
