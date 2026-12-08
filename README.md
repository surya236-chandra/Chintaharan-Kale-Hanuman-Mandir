# Shri Chintaharan Kale Hanuman Ji Mandir

Official static website for **Shri Chintaharan Kale Hanuman Ji Mandir**, Prajapati Vihar Colony, Opposite Patel Marg, New Sanganer Road, Mansarovar, Jaipur, Rajasthan.

## Structure
- `index.html` & `home.html` — Home page with divided Hanuman Ji Darshan hero, temple heritage overview, 7-week Sankalp highlight, Mahamandaleshwar Manohar Das Ji preview, darshan & jhada/samadhan timings, online video call info, gallery lightbox, and YouTube section.
- `about.html` — Sacred 300-year history & lineage (Narnaul → Kaladera → Tripolia Bazar → Mansarovar → Gaya Kasauti Stone Vigraha → Triveni Dham Pran Pratishtha → Akhand Ramcharitmanas Paath) and Mahamandaleshwar Manohar Das Ji profile.
- `contact.html` — Temple address, Google Maps embed, `+91 9610666669` phone/WhatsApp links, language-aware WhatsApp booking form, social channels, and FAQs.
- `css/style.css` — Pure CSS theme (light & dark mode, responsive mobile-first layouts).
- `js/main.js` — Bilingual Hindi (`हिन्दी`) ↔ English (`EN`) switcher, theme persistence, mobile navigation, FAQ accordion, lightbox, and language-aware WhatsApp redirect (`+91 9610666669`).
- `images/` — Web-optimized temple and Maharaj Ji portraits.
- `vercel.json` — Static Vercel deployment configuration (`framework: null`, `cleanUrls: true`, security and cache headers).

## Deploying on Vercel
1. Import the GitHub repository in [Vercel](https://vercel.com/new).
2. Keep **Framework Preset** as `Other` (automatically matched by `vercel.json`), **Root Directory** as `./`, and leave **Build Command** and **Output Directory** empty.
3. Click **Deploy**.
