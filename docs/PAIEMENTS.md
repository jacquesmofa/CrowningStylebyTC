# Switching on online payment (MTN Mobile Money + Orange Money)

Today, orders arrive on WhatsApp and Terclaire collects the payment herself. When she wants customers to pay on the site:

1. **Terclaire** creates a merchant account at **fapshi.com**, with her ID and the phone number that will receive her money (the business number, +237 650 07 62 79, not her personal one). Fapshi takes a commission on each payment; there is no monthly fee to our knowledge (check on their site).
2. In her Fapshi dashboard she creates a **service** and gets two codes: *API user* and *API key*. She never sends the key by message or email.
3. Free Cloudflare account → **Workers & Pages** → create a Worker from this repository, configuration file `server/wrangler.jsonc`.
4. In the Worker: **Settings → Variables and Secrets → Add**, type **Secret**: `FAPSHI_USER` and `FAPSHI_KEY`. Paste the two codes there, nowhere else.
5. Set the variable `SITE_ORIGIN` to the shop's final address.
6. Put the Worker's address in `src/content/site.json` → `payments.endpoint`, build, publish.
7. Test first with Fapshi's sandbox codes and `FAPSHI_URL` = `https://sandbox.fapshi.com`, then with one real 100 FCFA payment.

The site charges the products only. The delivery fee is agreed on WhatsApp, or can become a fixed price per city once Terclaire gives her rates.
