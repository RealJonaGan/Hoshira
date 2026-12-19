# Hoshira website

Landing page and contact page for Hoshira (3D statues).
Built with React, Vite and react-three-fiber (three.js) for the 3D scenes.

## Run it on your computer

```bash
npm install     # once
npm run dev     # opens a local preview with live reload
npm run build   # makes the final site in the dist/ folder
```

## Changing texts, photos or the WhatsApp number

Everything you see on the site is in **one file: `src/content.js`**.
Open it, change the words between the quotes, save, and the site updates.

The site is in **English and Dutch**. Every text has both versions side by side,
for example `title: { en: 'The statues', nl: 'De beelden' }`, so you change each
text in one place. The language menu (top right) and its flags are set in the
`languages` list in the same file.

Photos: put the image in `public/images/` (for example `statue-moon.jpg`)
and write `'images/statue-moon.jpg'` at the right `photo:` line in `src/content.js`.

## Where things are

```
src/
  content.js          ALL texts, photos, WhatsApp number and email (edit here)
  App.jsx             Picks the page: home, or contact (#contact)
  i18n/               Remembers the chosen language (English / Dutch)
  pages/              HomePage and ContactPage
  sections/           The parts of the home page (Hero, Statues, About, ...)
  components/         Header, Footer, WhatsApp button, small helpers
  three/              Everything 3D: the statue, stones, star and scenes
                      (3D colours are in three/palette.js)
  services/           contactForm.js – sends the contact form (to connect)
  hooks/              Small reusable React helpers
  styles/global.css   All styling, with the colours at the top
```

## Still to do

- Real WhatsApp number in `src/content.js`
- Connect `src/services/contactForm.js` to an email service so forms reach info@hoshira.nl
- Statue photos, names and sizes in `src/content.js`
- Portrait photo in `src/content.js`

## Copyright

© 2026 Hoshira. All rights reserved.
This code is not open source: see [LICENSE](LICENSE). No part of it may be copied or reused without written permission.
