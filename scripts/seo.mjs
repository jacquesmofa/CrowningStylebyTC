#!/usr/bin/env node
/** Writes src/content/seo.json (title, description, share picture and language twin of every page) from products.json. Runs before every build. */
import fs from 'node:fs';
const read = (f) => JSON.parse(fs.readFileSync(new URL(`../src/content/${f}`, import.meta.url)));
const { products } = read('products.json');
const site = read('site.json');
// The free preview has its own address (SITE_URL in the workflow): share pictures must point where the site really is.
if (process.env.SITE_URL) site.url = process.env.SITE_URL.replace(/\/+$/, '');
const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' FCFA';
const P = [
  ['/', '/en', 'CrowningStylebyTC | Parfums et soins T-Flawless, Cameroun', 'Crowning Style by TC: fragrance and T-Flawless skincare', 'Parfums, brumes et 17 soins T-Flawless choisis par Ndoye Terclaire. Commandez en ligne, payez par MTN Mobile Money, Orange Money ou à la livraison.', 'Perfumes, body mists and 17 T-Flawless skincare products chosen by Ndoye Terclaire. Order online, pay with MTN Mobile Money, Orange Money or on delivery.', 'home'],
  ['/soins', '/en/skincare', 'Soins T-Flawless : 17 produits et leurs prix', 'T-Flawless skincare: 17 products and prices', 'Laits, beurre, gels douche, savons, crème et sérum visage T-Flawless, avec leur prix en francs CFA. Commande en ligne, livraison au Cameroun.', 'T-Flawless lotions, body butter, shower gels, soaps, face cream and serum, priced in CFA francs. Order online, delivery in Cameroon.', 'shop'],
  ['/parfums', '/en/fragrance', 'Parfums, brumes, roll-ons et huiles | CrowningStylebyTC', 'Perfumes, mists, roll-ons and oils | CrowningStylebyTC', 'Répondez à trois questions et recevez sur WhatsApp des parfums choisis pour vous : parfums, brumes corporelles, roll-ons et huiles parfumées.', 'Answer three questions and receive scents chosen for you on WhatsApp: perfumes, body mists, roll-ons and perfume oils.', 'fragrance'],
  ['/rituels', '/en/rituals', 'Composez votre rituel de soin | T-Flawless', 'Build your skincare ritual | T-Flawless', 'Laver, hydrater, cibler : choisissez vos trois gestes T-Flawless, voyez le total en francs CFA et ajoutez votre rituel au panier en une fois.', 'Wash, moisturize, target: choose your three T-Flawless steps, see the total in CFA francs and add your ritual to the basket at once.', 'ritual'],
  ['/galerie', '/en/gallery', 'Galerie : peau, parfum et rituels | CrowningStylebyTC', 'Gallery: skin, scent and rituals | CrowningStylebyTC', 'La peau, le parfum et le geste en images : entrez dans l’univers de Crowning Style by TC et des soins T-Flawless, au Cameroun.', 'Skin, scent and ritual in pictures: step into the world of Crowning Style by TC and T-Flawless skincare, made for queens in Cameroon.', 'gallery'],
  ['/notre-histoire', '/en/our-story', 'L’histoire de Ndoye Terclaire | CrowningStylebyTC', 'The story of Ndoye Terclaire | CrowningStylebyTC', 'De l’amour du parfum à la naissance de T-Flawless : Ndoye Terclaire raconte Bamenda, l’accident de 2026 et le chemin vers la confiance retrouvée.', 'From a love of perfume to the birth of T-Flawless: Ndoye Terclaire on Bamenda, the 2026 accident and finding her confidence again.', 'story'],
  ['/livraison-paiement', '/en/delivery-payment', 'Livraison et paiement MTN, Orange | CrowningStylebyTC', 'Delivery and MTN, Orange payment | CrowningStylebyTC', 'Payez par MTN Mobile Money, Orange Money ou en espèces à la livraison. Les frais et le délai sont confirmés avec vous avant de payer.', 'Pay with MTN Mobile Money, Orange Money or cash on delivery. The delivery fee and time are confirmed with you before you pay.', 'delivery'],
  ['/contact', '/en/contact', 'Contact et conseils | CrowningStylebyTC', 'Contact and advice | CrowningStylebyTC', 'Une question sur un soin, un parfum ou une commande ? Écrivez à Terclaire sur WhatsApp au +237 694 33 98 26 ou par e-mail.', 'A question about a product, a scent or an order? Message Terclaire on WhatsApp at +237 694 33 98 26 or by email.', 'contact'],
  ['/confidentialite', '/en/privacy', 'Confidentialité | CrowningStylebyTC', 'Privacy | CrowningStylebyTC', 'Quelles informations CrowningStylebyTC reçoit quand vous commandez, à quoi elles servent et comment demander leur suppression.', 'What information CrowningStylebyTC receives when you order, what it is used for and how to ask for its deletion.', 'home'],
  ['/commande', '/en/checkout', 'Votre commande | CrowningStylebyTC', 'Your order | CrowningStylebyTC', 'Finalisez votre commande CrowningStylebyTC.', 'Complete your CrowningStylebyTC order.', 'home', true],
  ['/merci', '/en/thank-you', 'Merci | CrowningStylebyTC', 'Thank you | CrowningStylebyTC', 'Votre commande est prête.', 'Your order is ready.', 'home', true],
];
for (const p of products)
  P.push([`/soins/${p.slug}`, `/en/skincare/${p.slug}`, `${p.name} ${p.size}, ${money(p.price)} | T-Flawless`, `${p.name} ${p.size}, ${money(p.price)} | T-Flawless`,
    `${p.fr.kind} T-Flawless, ${p.size}, ${money(p.price)}. ${p.fr.line} Paiement MTN, Orange ou à la livraison.`,
    `${p.en.kind} by T-Flawless, ${p.size}, ${money(p.price)}. ${p.en.line} Pay with MTN, Orange or on delivery.`, `p-${p.slug}`, false, p]);
const pages = [];
for (const [fr, en, tf, te, df, de, img, noindex, product] of P)
  for (const [path, other, title, description, lang, locale, alt] of [[fr, en, tf, df, 'fr', 'fr_CM', 'en'], [en, fr, te, de, 'en', 'en_US', 'fr']])
    pages.push({ path, title, description, image: `${site.url}/social/${img}${img.startsWith('p-') ? '' : `-${lang}`}.jpg`, lang, locale, alternate: { lang: alt, path: other }, ...(noindex ? { noindex } : {}), ...(product ? { type: 'product', product: product.slug } : {}) });
fs.writeFileSync(new URL('../src/content/seo.json', import.meta.url), JSON.stringify({ site: { name: site.name, short: site.name, url: site.url, description: P[0][4], image: `${site.url}/social/home-fr.jpg`, imageAlt: 'Crowning Style by TC', locale: 'fr_CM', localeAlternate: 'en_US' }, pages }, null, 1) + '\n');
console.log(`seo: ${pages.length} pages`);
