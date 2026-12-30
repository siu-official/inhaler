# INHALE Veda — website

React 19 + Vite · Tailwind CSS v4 · lucide-react · framer-motion (menu and bag only, loaded on demand).
Designed and developed by [autofyagency](https://autofyagency.in).

## Run
```bash
npm install
npm run dev            # local dev server
npm run build          # production build → dist/
npm run preview        # serve dist/ locally
npm run lint           # oxlint
npm run build:single   # one self-contained index.html → dist-single/
```

## Pages (hash routes, so any static host works)
| URL | Page |
|---|---|
| `#` | Home — Hero, The Product, Before & With INHALE, How to Use, Ingredients, Reviews, pack band |
| `#/shop` | Shop — pack picker, bag, Razorpay checkout, delivery info |
| `#/about` | About Us |
| `#/contact` | Contact + Distribution & Bulk Orders (`#/contact?bulk` opens at the bulk form) |
| `#/privacy` `#/shipping` `#/returns` `#/terms` | Policies (footer links; required by Razorpay) |

## Configure before launch — `src/config/site.js`
| Setting | What to set |
|---|---|
| `RAZORPAY.keyId` | Razorpay key id. Empty = checkout shows a "payment being set up" notice. |
| `RAZORPAY.orderEndpoint` | Your server route that creates a Razorpay order (recommended). |
| `CONTACT`, `SOCIALS` | Email, phone/WhatsApp, Instagram, company, address. |
| `REVIEWS.items` | Real customer reviews. Until added, clearly marked sample cards show. |
| `PACKS` / `PACK_PRICES` | 1 jar ₹179 · 2 ₹350 · 3 ₹500 · 4 ₹600. |

Policy texts live in `src/content/*.txt`; fill in the registered address and jurisdiction placeholders.
Forms have no backend: they open the visitor's email app or WhatsApp with the message filled in.

## Structure
- `src/sections/` — page sections (Hero, Features, BeforeAfter, HowTo, Film = ingredients, Reviews, ShopCta, Shop, About, Contact, Bulk, Footer, Ticker)
- `src/pages/` — Shop, About, Contact, Legal pages (lazy-loaded)
- `src/components/` — Header, Menu, MobileNav, CartDrawer, AutoRail (self-scrolling mobile rows), forms, logo
- `src/lib/` — router, scrolling, reveal-on-scroll
- `src/store/` — cart (localStorage `inhale.cart.v2`)
- `src/assets/ing/` — the ingredients artwork split into layers for its animation

## Motion
CSS-only reveals and loops (`src/index.css`); everything is switched off for visitors with reduced motion enabled.
