#!/usr/bin/env node
/**
 * Share pictures (WhatsApp, Facebook, LinkedIn, X) and app icons, in the site's own look.
 * public/social/<page>-fr.jpg and -en.jpg, one per product, plus the icons. Run after changing a title or a price: npm run cards
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = path.resolve(import.meta.dirname, '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, 'src/content', f), 'utf8'));
const b64 = (f, t) => `data:${t};base64,${fs.readFileSync(path.join(root, f)).toString('base64')}`;
const { products } = read('products.json');
const T = { fr: read('i18n/fr.json'), en: read('i18n/en.json') };
const logo = fs.readFileSync(path.join(root, 'public/brand/logo-line.svg'), 'utf8');
const crown = fs.readFileSync(path.join(root, 'public/brand/crown.svg'), 'utf8');
const css = `@font-face{font-family:I;src:url(${b64('node_modules/@fontsource/italiana/files/italiana-latin-400-normal.woff2', 'font/woff2')})}@font-face{font-family:R;font-weight:600;src:url(${b64('node_modules/@fontsource/red-hat-text/files/red-hat-text-latin-600-normal.woff2', 'font/woff2')})}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:#17100F;color:#F6E7DF;font-family:R;position:relative}.logo{position:absolute;left:64px;top:52px;width:430px}.logo svg{display:block;width:100%}
h1{font:400 84px/1 I;position:absolute;left:64px;top:190px;width:620px}p{position:absolute;left:64px;bottom:58px;font-size:27px;color:#EBC588;width:560px;line-height:1.35}
.st{position:absolute;bottom:0;width:118px;border-top:3px solid #DDAE62}.st img{position:absolute;bottom:100%;left:50%;transform:translateX(-50%)}
.al{position:absolute;right:70px;bottom:0;width:420px;height:570px;border-radius:220px 220px 0 0;background:#442D27;overflow:hidden}.al i{position:absolute;left:0;right:0;bottom:0;height:66px;background:#33211D;border-top:3px solid #DDAE62}.al img,.al svg{position:absolute;bottom:34px;left:50%;transform:translateX(-50%)}`;
const img = (p, h) => `<img src="${b64('public' + p.image, 'image/webp')}" style="height:${h}px">`;
const by = (s) => products.find((p) => p.slug === s);
const stairs = [['molato-soap', 118, 90, '#2B1C19'], ['face-serum', 150, 150, '#33211D'], ['glow-oil', 180, 215, '#3B2722'], ['body-lotion', 205, 285, '#442D27'], ['face-cream', 138, 355, '#4E342D']]
  .map(([s, h, b, c], i) => `<div class="st" style="left:${610 + i * 118}px;height:${b}px;background:${c}">${img(by(s), h)}</div>`).join('');
const family = `<img src="${b64('public/media/scenes/famille.webp', 'image/webp')}" style="position:absolute;left:0;top:92px;width:1200px;mix-blend-mode:lighten">`;
const TITLES = { home: (t) => [t.home.title, t.home.houses.title], shop: (t) => [t.shop.title, t.shop.text], fragrance: (t) => [t.fragrance.finder.title, t.fragrance.title], ritual: (t) => [t.ritual.title, t.ritual.text], gallery: (t) => [t.gallery.title, t.gallery.text], story: (t) => [t.nav.story, t.story.title], delivery: (t) => [t.delivery.title, t.delivery.text], contact: (t) => [t.contact.title, t.contact.text] };

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const out = path.join(root, 'public/social');
fs.mkdirSync(out, { recursive: true });
const shot = async (body, file, centre) => {
  await page.setContent(`<html><head><style>${css}</style></head><body><div class="logo"${centre ? ' style="left:420px;top:34px;width:360px"' : ''}>${logo}</div>${body}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  fs.writeFileSync(path.join(out, file), await page.screenshot({ type: 'jpeg', quality: 84 }));
};
for (const lang of ['fr', 'en'])
  for (const [k, f] of Object.entries(TITLES)) {
    const [a, b] = f(T[lang]);
    // The home and shop cards show the whole family.
    if (k === 'home' || k === 'shop') {
      await shot(`${family}<h1 style="left:0;width:1200px;text-align:center;top:128px;font-size:62px">${a}</h1>`, `${k}-${lang}.jpg`, true);
      continue;
    }
    const w = 540;
    await shot(`<h1 style="width:${w}px;font-size:${a.length > 24 ? 70 : 84}px">${a}</h1><p style="width:500px">${b}</p>${stairs}`, `${k}-${lang}.jpg`);
  }
for (const p of products) {
  if (p.scene) {
    await shot(`<img src="${b64('public' + p.scene, 'image/webp')}" style="position:absolute;right:0;top:${p.shape === 'jar' ? -108 : p.shape === 'dropper' ? -85 : -6}px;width:${p.shape === 'jar' ? 640 : p.shape === 'dropper' ? 624 : 552}px;mix-blend-mode:lighten;-webkit-mask-image:linear-gradient(90deg,transparent,#000 24%)"><h1 style="width:560px;font-size:${p.name.length > 20 ? 66 : 82}px">${p.name}</h1><p>T-Flawless, ${p.size}<br><span style="font-size:44px;color:#F6E7DF">${String(p.price).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA</span></p>`, `p-${p.slug}.jpg`);
    continue;
  }
  const pic = p.image ? img(p, p.shape === 'jar' ? 330 : p.shape === 'dropper' ? 390 : 470) : `<div style="position:absolute;inset:130px 40px 120px;display:grid;place-items:center;text-align:center;font:400 52px/1.05 I;color:#EBC588"><span>${p.name}</span></div>`;
  await shot(`<h1>${p.name}</h1><p>T-Flawless, ${p.size}<br><span style="font-size:44px;color:#F6E7DF">${String(p.price).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA</span></p><div class="al"><i></i>${pic}</div>`, `p-${p.slug}.jpg`);
}
// Icons
const icon = async (size, pad, bg) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg}"><div style="width:${size * (1 - pad * 2)}px;line-height:0">${crown}</div></body>`);
  return page.screenshot({ type: 'png' });
};
const put = (f, b) => fs.writeFileSync(path.join(root, 'public', f), b);
put('apple-touch-icon.png', await icon(180, 0.14, '#17100F'));
put('icon-192.png', await icon(192, 0.16, '#17100F'));
put('icon-512.png', await icon(512, 0.16, '#17100F'));
put('icon-maskable-512.png', await icon(512, 0.25, '#17100F'));
const small = await Promise.resolve(icon(32, 0.03, '#17100F'));
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(small.length, 14); head.writeUInt32LE(22, 18);
put('favicon.ico', Buffer.concat([head, small]));
await browser.close();
console.log('share pictures and icons written');
