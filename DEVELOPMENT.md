# Development notes

React 19 + Vite + Tailwind. French at `/`, English at `/en`. Every page is written as HTML at build time (search engines, WhatsApp previews).

```
npm ci
npm run build      # seo.json → site → share previews → prerender. Output: out/
npm run typecheck
npm run cards      # after changing a price, a title or a product photo: redraws public/social/ and the icons
```

- **Products and prices:** `src/content/products.json` (one entry per product). A price changes the site, the checkout, Google's product card and the payment service. Photos: `public/media/produits/<name>.webp` (1100 px high, cut out) + `<name>-sm.webp` (520 px). No photo → a drawing of the container (`shape`: pump, bottle, jar, dropper). `available: false` hides a product from the basket.
- **Texts:** `src/content/i18n/fr.json` and `en.json`, same structure.
- **Contacts, cities, payment switch:** `src/content/site.json`.
- **Orders:** basket in the visitor's browser → checkout → WhatsApp message to Terclaire, with an order number. With a Web3Forms key, a copy also goes to her inbox. With a payment address, MTN and Orange open Fapshi's payment page (`server/payments-worker.js` works out the amount itself).
- **Search data:** `scripts/seo.mjs` writes `src/content/seo.json`. Do not edit that file by hand.
- **Publishing:** `.github/workflows/preview-pages.yml` (free preview) and `deploy.yml` (client hosting, once the FTP secrets exist).
- Read `brand-dna.md` before changing the look. Photo captions: none.
