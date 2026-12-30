# Hoshira website

Website for Hoshira (3D statues): landing page, shop, shopping cart,
delivery and returns page, and contact page.
Built with React, Vite and react-three-fiber (three.js) for the 3D scenes.

## Run it on your computer

```bash
npm install     # once
npm run dev     # opens a local preview with live reload
npm run build   # makes the final site in the dist/ folder
```

## Changing texts, photos or the WhatsApp number

Everything you see on the site is in **one file: `src/content.js`**.
Only the company details (name, address, KvK, VAT) have their own file: `src/aboutCompany.js`.
Open it, change the words between the quotes, save, and the site updates.

The site is in **English and Dutch**. Every text has both versions side by side,
for example `title: { en: 'The statues', nl: 'De beelden' }`, so you change each
text in one place. The language menu (top right) and its flags are set in the
`languages` list in the same file.

Photos: put the image in `public/images/` (for example `statue-moon.jpg`)
and write `'images/statue-moon.jpg'` at the right `photo:` line in `src/content.js`.

## Shop and cart

- Products, prices, delivery options and discount codes are near the top of `src/content.js`.
- The delivery drop-down menu in the cart shows `delivery.options`: each option has its
  own name, cost and delivery time.
- Delivery is free from the amount in `delivery.freeFrom`, counted after the discount.
- A price or delivery cost that is still `null` shows as a marked `€ 00,00`. Customers
  can fill the cart, but can only send an order when both are filled in.
- An order arrives by email, like the contact form. No online payment yet. To add it,
  start in `worker/` and `src/services/checkout.js`.
- The server looks up prices and discounts itself, so a visitor can't change them.
  Visitors can find the discount codes in the website code, though.

## Withdrawals (herroepingsknop)

Dutch webshops must have a withdrawal button since 19 June 2026: the link in the
footer and the page `#withdraw`. The customer gets the confirmation by email right
away, and you get a copy.

## Hosting and email

The site runs on Cloudflare. After the setup in `docs/cloudflare-setup.md`, every push
to `main` puts the new version online. The forms go to the small server in `worker/`,
which sends the emails through Resend.

`npm run dev` shows the pages only; the forms give an error there. `npm run preview`
runs the site together with the server. To really send emails from your computer, make
a file `.dev.vars` with `RESEND_API_KEY=...`. Never put that key in the code: this
repository is public.

## Where things are

```
worker/               The small server on Cloudflare: checks forms, sends emails
wrangler.jsonc        Settings for Cloudflare
src/
  content.js          ALL texts, photos, WhatsApp number and email (edit here)
  aboutCompany.js     Company details (edit here)
  formLimits.js       The most characters for each form field (edit here)
  App.jsx             Picks the page: home, #shop, #product/..., #cart, #returns,
                      #withdraw, #privacy, #about-company, #contact
  i18n/               Remembers the chosen language (English / Dutch)
  pages/              One file per page
  shop/               The cart: remembers products, counts totals and discount
  sections/           The parts of the home page (Hero, Statues, About, ...)
  components/         Header, Footer, WhatsApp button, small helpers
  three/              Everything 3D: the statue, stones, star and scenes
                      (3D colours are in three/palette.js)
  services/           Sends the contact form (contactForm.js), orders (checkout.js)
                      and withdrawals (withdrawalForm.js)
  hooks/              Small reusable React helpers
  styles/             global.css: colours and general styling, shop.css: shop and cart
```

## Still to do

- Everything that is still `null` in `src/content.js`: prices, cost and time of
  the delivery options, how long you keep messages, material and description of each product
- Names, sizes and photos of the other statues in `src/content.js`
- The company details in `src/aboutCompany.js`

## Copyright

© 2026 Hoshira. All rights reserved.
This code is not open source: see [LICENSE](LICENSE). No part of it may be copied or reused without written permission.
