import { asset, small, type Product } from '../lib/shop';

/** The product on the black and gold marble. "lighten" lets the black of the photo melt into the page. */
export default function Scene({ p, sizes, className = '', eager, alt }: { p: Product; sizes: string; className?: string; eager?: boolean; alt?: string }) {
  return <img src={asset(p.scene!)} srcSet={`${small(p.scene!)} 600w, ${asset(p.scene!)} 1200w`} sizes={sizes} width={1200} height={1500} alt={alt ?? `${p.name} T-Flawless, ${p.size}`} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className={`object-cover ${className}`} />;
}
