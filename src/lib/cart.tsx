import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { bySlug, type Product } from './shop';

type Lines = Record<string, number>;
type Cart = {
  lines: { product: Product; qty: number }[];
  count: number;
  total: number;
  add: (slug: string | string[], qty?: number) => void;
  set: (slug: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
};
const Ctx = createContext<Cart | null>(null);
const KEY = 'csbtc-cart';

const read = (): Lines => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '{}');
    return Object.fromEntries(Object.entries(v).filter(([s, q]) => bySlug(s)?.available && Number(q) > 0).map(([s, q]) => [s, Math.min(99, Math.floor(Number(q)))]));
  } catch {
    return {};
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Lines>(read);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* private browsing: the basket lives until the tab closes */
    }
  }, [items]);
  const value = useMemo<Cart>(() => {
    const lines = Object.entries(items).flatMap(([slug, qty]) => {
      const product = bySlug(slug);
      return product ? [{ product, qty }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      add: (slug, qty = 1) => {
        setItems((o) => {
          const n = { ...o };
          for (const s of [slug].flat()) n[s] = Math.min(99, (n[s] ?? 0) + qty);
          return n;
        });
        setOpen(true);
      },
      set: (slug, qty) =>
        setItems((o) => {
          const n = { ...o };
          if (qty > 0) n[slug] = Math.min(99, qty);
          else delete n[slug];
          return n;
        }),
      clear: () => setItems({}),
      open,
      setOpen,
    };
  }, [items, open]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart outside CartProvider');
  return c;
};
