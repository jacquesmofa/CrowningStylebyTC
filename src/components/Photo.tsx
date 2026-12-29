import type { CSSProperties } from 'react';
import { useLang } from '../lib/i18n';
import { photoSet, photoUrl, type GalleryPhoto } from '../lib/photos';

export default function Photo({ p, sizes, className, style, eager }: { p: GalleryPhoto; sizes: string; className?: string; style?: CSSProperties; eager?: boolean }) {
  const { lang } = useLang();
  return <img src={photoUrl(p, 1100)} srcSet={photoSet(p)} sizes={sizes} width={p.w} height={p.h} alt={p.alt[lang]} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} style={style} />;
}
