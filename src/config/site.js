import inhalerImg from '../assets/inhaler.webp'

// ─────────────────────────────────────────────────────────────
// SITE CONFIGURATION
// Everything brand- or product-specific lives here so real data
// (price, payment link, contact, socials, policies, 3D model)
// can be swapped in without touching components.
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: 'INHALE',
  tagline: 'Breathe Naturally. Live Better.',
  year: new Date().getFullYear(),
}

export const CURRENCY = { code: 'INR', locale: 'en-IN' }

// Packs — real pricing. `mrp` is the single-jar price × jars.
export const UNIT_PRICE = 179
const PACK_PRICES = { 1: 179, 2: 350, 3: 500, 4: 600 }
export const PACKS = Object.entries(PACK_PRICES).map(([jars, price]) => {
  const n = Number(jars)
  return {
    id: `pack-${n}`,
    jars: n,
    price,
    mrp: UNIT_PRICE * n,
    perJar: Math.round(price / n),
    name: 'INHALE Herbal Inhaler',
    variant: `${n} jar${n > 1 ? 's' : ''}`,
    image: inhalerImg,
  }
})
// Cart items are packs.
export const PRODUCTS = PACKS
export const PRODUCT_COPY =
  'A pocket-sized herbal inhaler inspired by Thai herbal tradition, crafted with a blend of traditional botanicals for a cool, refreshing aromatic experience.'

// Razorpay Standard Checkout. Add your live/test Key ID to enable.
// orderEndpoint (recommended): your server route that creates a Razorpay
// order — POST { amount (paise), currency, items } → { id } — and later
// verifies the payment signature. Without it, checkout opens amount-only.
export const RAZORPAY = { keyId: '', orderEndpoint: '' }

// Alternative to Razorpay: a hosted checkout URL to redirect to.
export const CHECKOUT_URL = ''

// Add real profile URLs. Icons without a URL are not rendered.
export const SOCIALS = {
  instagram: 'https://www.instagram.com/inhale_in',
  facebook: '',
  youtube: '',
  x: '',
}

// Contact details — leave empty until official details are supplied.
export const CONTACT = {
  company: 'SVS Global Enterprises',
  email: 'inhale@inhaleonline.in',
  phone: '+91 88858 82818',
  phoneRaw: '918885882818', // used for tel: and WhatsApp links
  instagramHandle: '@inhale_in',
  location: 'India',
  address: '', // registered business address — still to be supplied
}

export const SLOGAN = 'A Little Touch of Nature, Wherever You Go.'

// Trade customers welcomed on the Distribution & Bulk Orders page
export const PARTNERS = ['Distributors', 'Wholesalers', 'Retailers and shop owners', 'Pharmacy and wellness stores', 'Supermarkets and convenience stores', 'Online marketplace sellers', 'Corporate and institutional buyers']


// Exact names and percentages as supplied. "about" text is
// descriptive (common/botanical name, aroma) — no therapeutic claims.
export const INGREDIENTS = [
  { key: 'satpodina', name: 'Sat Podina', pct: 30, about: 'Mint crystals drawn from mint oil. Aroma: intensely cool and minty.', aka: 'Mint crystals (menthol)' },
  { key: 'bhimsaini', name: 'Bhimsaini Kapoor', pct: 20, about: 'A traditional crystalline camphor. Aroma: clean, sharp and woody.', aka: 'Borneol camphor' },
  { key: 'eucalyptus', name: 'Eucalyptus Oil', pct: 15, about: 'Essential oil distilled from eucalyptus leaves. Aroma: fresh, airy and green.', aka: 'Eucalyptus globulus' },
  { key: 'camphor', name: 'Camphor', pct: 15, about: 'White aromatic crystals. Aroma: bright, cooling and penetrating.', aka: 'Kapoor' },
  { key: 'lemongrass', name: 'Lemon Grass', pct: 5, about: 'A tall aromatic grass. Aroma: citrusy and lightly herbal.', aka: 'Cymbopogon' },
  { key: 'lavang', name: 'Lavang', pct: 5, about: 'Dried flower buds of the clove tree. Aroma: warm and spicy.', aka: 'Clove' },
  { key: 'coriander', name: 'Coriander Seeds', pct: 5, about: 'The dried seeds of the coriander plant. Aroma: warm, nutty and citrusy.', aka: 'Dhaniya' },
  { key: 'tejpatta', name: 'Tej Patta', pct: 5, about: 'Aromatic leaves of the Indian cassia tree. Aroma: warm, mildly clove-like.', aka: 'Indian bay leaf' },
  { key: 'excipients', name: 'Excipients', pct: null, qs: 'q.s.', about: 'Carrier materials used in the quantity sufficient (q.s.) to complete the formulation.', aka: 'Quantum satis' },
]

// Home hero copy (from the INHALE Veda campaign creative).
// NOTE: "100% Organic" is a regulated claim — keep it only if the product is certified organic.
export const HERO = {
  line1: 'Your go-to\ninhaler,',
  line2: 'now with',
  line3: 'More herbal & botanicals',
  highlight: '100% Organic',
  cta: 'Order now',
}

// Second section — client's feature callouts (from the reference creative).
// Copy is the client's; see notes about claims before going live.
export const FEATURES = {
  title: 'INHALE Herbal Inhaler',
  subtitle: 'Natural relief inspired by Thai herbal tradition',
  ribbon: ['More than 10+ botanicals', '100% natural & herbal'],
  items: [
    { key: 'mint', title: 'Eucalyptus\n& Mint', copy: 'Clears stuffy nose & refreshes', side: 'left' },
    { key: 'botanicals', title: '10+ Thai\nBotanicals', copy: 'Boosts alertness & reduces fatigue', side: 'right' },
    { key: 'clove', title: 'Clove &\nGinger', copy: 'Eases dizziness & nausea', side: 'left' },
    { key: 'organic', title: '100% Organic\nHerbal', copy: 'Soothing natural relief', side: 'right' },
  ],
}

// Exploded "inside the jar" callouts (client copy — see notes on claims).
export const ANATOMY = [
  { title: 'Airtight Ribbed Cap', copy: 'Locks in herbal freshness' },
  { title: 'Breathable\nAroma Filter', copy: 'Optimal mist diffusion\n& zero spills' },
  { title: '10+ Whole\nOrganic Botanicals', copy: 'Eucalyptus, mint, cloves,\nginger & Thai herbs' },
  { title: 'Pocket-Sized\nReusable Jar', copy: 'Durable, travel-ready casing' },
]

// "How to use" steps (client reference copy; step 3 softened from "instant relief").
export const HOWTO = {
  title: 'How to use',
  subtitle: 'Simple 3-step ritual',
  ribbon: '100% Organic – More than 10+ botanicals inside',
  steps: [
    { title: 'Twist & Open', copy: 'Unscrew the green cap to release the fresh herbal aroma' },
    { title: 'Hold & Inhale', copy: 'Hold close to one nostril and breathe in deeply' },
    { title: 'Refresh & Close', copy: 'Feel refreshed, then close the cap tightly to preserve freshness' },
  ],
}

// Before / after comparison (client reference; "with" lines softened from medical claims).
export const BEFORE_AFTER = {
  before: { label: 'Before INHALE', items: [
    { icon: 'nose', title: 'Stuffy &\nBlocked Nose' },
    { icon: 'fog', title: 'Midday Fatigue\n& Brain Fog' },
    { icon: 'dizzy', title: 'Tension &\nDizziness' },
  ] },
  after: { label: ['With INHALE', 'Herbal Inhaler'], items: [
    { icon: 'breath', title: 'Cool, Clear\nBreathing Feel' },
    { icon: 'leaves', title: '10+ Botanicals\nFresh Lift' },
    { icon: 'organic', title: '100% Organic\nHerbal Aroma' },
  ] },
  ribbon: '100% Organic – Inspired by Thai herbal tradition',
}

// Customer reviews — add REAL reviews only (with the customer's permission).
// Each: { name: 'Tanvi', text: '...', rating: 5, verified: true, photo: optional real photo URL }
// Set verified: true only if the review is tied to an actual order.
// The average rating and count in the heading are calculated from this list.
// While the list is empty, the section shows clearly-marked sample cards.
export const REVIEWS = {
  title: 'What customers say',
  seal: ['Inspired by', 'Thai herbal', 'tradition'],
  ribbon: '100% Organic • More than 10+ botanicals inside',
  items: [],
}

// Header links: home-page sections (id) and pages (page)
export const NAV = [
  { id: 'experience', label: 'Product' },
  { id: 'how', label: 'How to Use' },
  { id: 'reviews', label: 'Reviews' },
  { page: 'about', label: 'About' },
  { page: 'contact', label: 'Contact' },
]

// Full-screen menu
export const MENU = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Product' },
  { id: 'film', label: 'Inside the Jar' },
  { id: 'how', label: 'How to Use' },
  { id: 'compare', label: 'Before & After' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'shop', label: 'Shop' },
]

// Mobile bottom navigation (icons from lucide-react)
// Extra pages (hash routes, e.g. #/about)
export const PAGES = {
  about: 'About Us',
  journal: 'The INHALE Journal',
  contact: 'Contact Us',
  bulk: 'Distribution & Bulk Orders',
  privacy: 'Privacy Policy',
  shipping: 'Shipping & Delivery Policy',
  returns: 'Returns, Refunds & Cancellation',
  terms: 'Terms & Conditions',
}

export const MOBILE_NAV = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'shop', label: 'Shop', icon: 'Store' },
]

export const formatPrice = (v) =>
  new Intl.NumberFormat(CURRENCY.locale, { style: 'currency', currency: CURRENCY.code, maximumFractionDigits: 0 }).format(v)
