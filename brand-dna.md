# CrowningStylebyTC: brand DNA ("Reine", the night palace)

**Who:** Ndoye Terclaire, born in Bamenda, founder of CrowningStylebyTC (2024, fragrance) and its skincare line T-Flawless (2026). T-Flawless is a line of the brand, never the brand itself.
**For:** mostly women in Cameroon, on a phone, paying with MTN Mobile Money, Orange Money or cash. Also family abroad ordering for someone at home.
**What visitors do:** choose, order on WhatsApp, ask Terclaire for advice.
**She is:** regal, honest, warm. **She is not:** clinical, loud.

## Design system (chosen by Jacques on 28 Dec 2026, direction 2 of 3)
- **Night** #17100F ground; five **cocoa** steps #2B1C19 → #4E342D; **gold** #DDAE62 (her crown, her packaging); **rose silk** #F2CFC4 for the light rooms; cream text #F6E7DF.
- **Type:** Italiana (display, never for prices or phone numbers: its old-style figures are hard to read) + Red Hat Text.
- **Shapes:** stairs, arches (alcoves), square buttons, thin gold rules. No rounded cards, no shadows on boxes.
- **Signature:** the staircase. Products climb it on the home page, fragrances on their page, her life story on Our story, payment methods, the phone menu, the order steps. Candle light follows the pointer on the first screen.
- **Product photos:** always the same stage: black, gold-veined marble, amber glow behind, soft reflection (`public/media/scenes`, 1200 x 1500, plus `-sm` 600 wide). Cut-outs in `public/media/produits`. `.melt` makes the black disappear into the page.
- **Family portrait:** all 17 products together on the home page, every bottle is a link (`src/components/Family.tsx`, positions in `src/content/family.json`).
- **Gallery:** `/galerie`, columns that start one step higher each time; four portraits climb on the home page.
- **Second moment:** palace doors that open on the two houses, Fragrance and T-Flawless.
- **Logo:** redrawn as a vector from her shopping bag, in polished gold (bronze #A66E30 → gold #DDA64F → light #F8E0A6), asked for by the client on 28 Dec 2026. Files in `public/brand/`, component `src/components/Logo.tsx`; `<Crown deep>` on light backgrounds.
- **Words:** Terclaire speaks plainly, in the first person on her story, never promising results. Products are cosmetics: no whitening, healing or medical claims beyond the names printed on the packaging.
- **Floating WhatsApp button** (asked for 31 Dec 2026): bottom right on every page except checkout, WhatsApp green inside a gold ring, her number from `site.json`. On a product page the message names the product. File: `src/components/FloatingWhatsApp.tsx`.
