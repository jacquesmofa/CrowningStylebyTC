import data from '../content/gallery.json';
import { asset, small } from './shop';

export type GalleryPhoto = { src: string; w: number; h: number; alt: { fr: string; en: string } };
export const PHOTOS = data.photos as GalleryPhoto[];

/** One photo by a piece of its file name. */
export const photo = (id: string) => PHOTOS.find((p) => p.src.includes(id))!;

const remote = (s: string) => /^https?:/.test(s);
/** Pictures kept on the site have a small twin; the others are resized by the photo library itself. */
export const photoUrl = (p: GalleryPhoto, w: number) => (remote(p.src) ? `${p.src}?auto=compress&cs=tinysrgb&w=${w}` : w <= 640 ? small(p.src) : asset(p.src));
export const photoSet = (p: GalleryPhoto) => (remote(p.src) ? [400, 700, 1100, 1600] : p.src.includes('/scenes/') ? [600, 1200] : [640, 1400]).map((w) => `${photoUrl(p, w)} ${w}w`).join(', ');
