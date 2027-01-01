import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import CartDrawer from './components/CartDrawer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Header from './components/Header';
import { CartProvider } from './lib/cart';
import { ROUTES, useLang, type RouteKey } from './lib/i18n';
import { useReveal } from './lib/reveal';
import { usePageSeo } from './lib/seo';
import Home from './pages/Home';

const PAGES: Record<RouteKey, ComponentType> = {
  home: Home,
  shop: lazy(() => import('./pages/Shop')),
  product: lazy(() => import('./pages/ProductPage')),
  fragrance: lazy(() => import('./pages/Fragrance')),
  ritual: lazy(() => import('./pages/Ritual')),
  gallery: lazy(() => import('./pages/Gallery')),
  story: lazy(() => import('./pages/Story')),
  delivery: lazy(() => import('./pages/Delivery')),
  contact: lazy(() => import('./pages/Contact')),
  checkout: lazy(() => import('./pages/Checkout')),
  thanks: lazy(() => import('./pages/Thanks')),
  privacy: lazy(() => import('./pages/Privacy')),
};
const NotFound = lazy(() => import('./pages/NotFound'));

function Shell() {
  const { pathname, hash } = useLocation();
  const { lang, t } = useLang();
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  usePageSeo();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-gold focus:px-4 focus:py-3 focus:font-semibold focus:text-night">{t.meta.skip}</a>
      <Header />
      <main id="main" key={pathname} className="page-in">
        <Suspense fallback={<div className="min-h-[90vh]" />}>
          <Page />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CartDrawer />
    </>
  );
}
function Page() {
  return (
    <Routes>
      {(Object.keys(ROUTES) as RouteKey[]).flatMap((k) => {
        const El = PAGES[k];
        return (['fr', 'en'] as const).map((l) => <Route key={k + l} path={ROUTES[k][l]} element={<Revealed><El /></Revealed>} />);
      })}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
/** Runs once the page's own code is on screen, so nothing marked data-reveal is missed. */
function Revealed({ children }: { children: React.ReactNode }) {
  return <>{children}<Watch /></>;
}
function Watch() {
  useReveal();
  return null;
}

/** VITE_MEMORY=1 builds a copy that runs from any address without touching it (a private preview). */
const Router = ({ children }: { children: React.ReactNode }) =>
  import.meta.env.VITE_MEMORY ? <MemoryRouter>{children}</MemoryRouter> : <BrowserRouter basename={__BASE_PATH__}>{children}</BrowserRouter>;

export default function App() {
  return (
    <Router>
      <CartProvider>
        <Shell />
      </CartProvider>
    </Router>
  );
}
