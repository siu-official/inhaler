<<<<<<< HEAD
# INHALE Veda — website

React 19 + Vite · Tailwind CSS v4 · lucide-react · framer-motion (menu and bag only, loaded on demand).
Designed and developed by [autofyagency](https://autofyagency.in).
=======
# INHALE — Premium 3D Wellness E-commerce Site

React + Vite · Three.js / React Three Fiber / Drei · GSAP ScrollTrigger · Lenis · Framer Motion · Tailwind CSS v4 · Lucide
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c

## Run
```bash
npm install
npm run dev            # local dev server
<<<<<<< HEAD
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
=======
npm run build          # production build → dist/ (3D code-split & lazy-loaded)
npm run build:single   # one self-contained index.html → dist-single/ (for previews)
```

## Configure before launch — `src/config/site.js`
| Setting | What to set |
|---|---|
| `PRODUCTS[0].price` | **Placeholder (₹249).** Replace with the confirmed price. |
| `CHECKOUT_URL` | Payment/checkout URL (Razorpay, Stripe, Shopify…). Empty = Checkout shows a "payment being set up" notice. |
| `SOCIALS` | Profile URLs. Icons only render for entries with a URL. |
| `CONTACT` | Email / phone / address shown in the Contact modal. |
| `POLICIES` | Privacy, Terms, Shipping & Returns text. |
| `MODEL` | Procedural jar proportions/colours. Set `glb` and swap `src/three/Inhaler.jsx` for a `useGLTF` loader when a real Draco-compressed model exists. |

## Experience map — "The Art of Every Breath"
1. **Intro + Hero** (`sections/Hero.jsx`, `HeroScene`) — dark studio, particle spark gathers, light-beam sweep, product emerges; skippable (button, scroll, key). Plays only if 3D is ready within 2 s, otherwise the real hero shows immediately. Add `?intro` to the URL to always wait for it.
2. **Botanical tunnel** (`Tunnel.jsx`, `TunnelScene`) — camera flies through instanced mint/eucalyptus leaves; background + fog morph dark → ivory.
3. **Moments** — seven modes, auto-cycling.
4. **Benefits** — five pinned worlds, circular wipes, per-world 3D (particle wave, mist tunnel, ring alignment, rising camera, streaking leaves).
5. **Ingredient lab** — orbital 3D composition; connector line follows the projected 3D position.
6. **The Film** — 8-scene pinned product commercial (exterior only — no invented internals).
7. **Shop** — real pack pricing, Razorpay checkout, sticky mobile buy bar.

Custom GLSL lives in `src/three/shaders.jsx` (particle field, fbm fog, light beam). Ambient sound is generated with Web Audio in `src/lib/sound.js` (off by default).

## Structure
- `src/sections/*` — Hero, Reveal (pinned exploded-view), Benefits, Ingredients (pinned, scroll/click), Showcase (horizontal pinned on desktop), Herbal, Story, FinalCTA, Footer
- `src/three/*` — one fixed WebGL canvas drawing several `<View>`s that track DOM boxes (single GL context); loaded via dynamic import after first paint
- `src/store/cart.jsx` — cart context + localStorage persistence
- `src/components/Art.jsx` — SVG botanical illustrations (replace with real macro photography when available)

## Performance notes
- First screen is plain HTML + a WebP poster; three.js (~270 KB gz) loads on idle and cross-fades in.
- Mobile: lower DPR, fewer particles/leaves, no pinning on ingredients/showcase.
- `prefers-reduced-motion` disables smooth scroll and auto-rotation.
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
