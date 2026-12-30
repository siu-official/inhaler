import inhalerImg from '../assets/inhaler.webp'
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
import labelImg from '../assets/label.jpg'
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c

// ─────────────────────────────────────────────────────────────
// SITE CONFIGURATION
// Everything brand- or product-specific lives here so real data
// (price, payment link, contact, socials, policies, 3D model)
// can be swapped in without touching components.
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: 'INHALE',
<<<<<<< HEAD
  tagline: 'Breathe Naturally. Live Better.',
  year: new Date().getFullYear(),
}

const CURRENCY = { code: 'INR', locale: 'en-IN' }

// Packs — real pricing. `mrp` is the single-jar price × jars.
const UNIT_PRICE = 179
=======
<<<<<<< HEAD
  tagline: 'Breathe Naturally. Live Better.',
=======
  tagline: 'Herbal Wellness, Reimagined.',
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
  year: new Date().getFullYear(),
}

export const CURRENCY = { code: 'INR', locale: 'en-IN' }

// Packs — real pricing. `mrp` is the single-jar price × jars.
export const UNIT_PRICE = 179
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
    label: labelImg,
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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
<<<<<<< HEAD
  instagram: 'https://www.instagram.com/inhale_in',
=======
<<<<<<< HEAD
  instagram: 'https://www.instagram.com/inhale_in',
=======
  instagram: '',
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  facebook: '',
  youtube: '',
  x: '',
}

// Contact details — leave empty until official details are supplied.
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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

<<<<<<< HEAD
=======
=======
export const CONTACT = { email: '', phone: '', address: '' }

// Policy text — supply the brand's approved copy.
export const POLICIES = {
  privacy: '',
  terms: '',
  shipping: '',
}

// 3D model: set to a .glb path (Draco-compressed recommended) to
// replace the procedural inhaler. Proportions below drive the
// procedural model.
export const MODEL = {
  glb: '',
  bodyRadius: 1,
  bodyHeight: 2.6,
  capRadius: 0.95,
  capHeight: 0.82,
  bodyColor: '#2f9e3a',
  capColor: '#8fd11c',
}

// Intended aromatic experiences — not treatment or cure claims.
export const BENEFITS = [
  {
    n: '01',
    title: 'Headache & Dizziness',
    icon: 'Brain',
    headline: 'Find your moment of freshness.',
    copy: 'An aromatic wellness experience designed for moments when you feel uncomfortable.',
  },
  {
    n: '02',
    title: 'Nasal Congestion',
    icon: 'Wind',
    headline: 'Breathe in a fresher feeling.',
    copy: 'Experience a refreshing aromatic sensation when dealing with nasal congestion.',
  },
  {
    n: '03',
    title: 'Focus & Alertness',
    icon: 'Target',
    headline: 'Reset your moment.',
    copy: 'A refreshing aromatic companion during study, work and concentration.',
  },
  {
    n: '04',
    title: 'Fatigue & Tiredness',
    icon: 'BatteryCharging',
    headline: 'When the day feels long.',
    copy: 'Enjoy a refreshing aromatic experience during tiring days and long working hours.',
  },
  {
    n: '05',
    title: 'Travel & Nausea Discomfort',
    icon: 'Plane',
    headline: 'Freshness, wherever you go.',
    copy: 'A convenient aromatic companion during travel and moments of discomfort.',
  },
]
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c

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

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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

<<<<<<< HEAD
=======
// Exploded "inside the jar" callouts (client copy — see notes on claims).
export const ANATOMY = [
  { title: 'Airtight Ribbed Cap', copy: 'Locks in herbal freshness' },
  { title: 'Breathable\nAroma Filter', copy: 'Optimal mist diffusion\n& zero spills' },
  { title: '10+ Whole\nOrganic Botanicals', copy: 'Eucalyptus, mint, cloves,\nginger & Thai herbs' },
  { title: 'Pocket-Sized\nReusable Jar', copy: 'Durable, travel-ready casing' },
]

>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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
<<<<<<< HEAD
  { id: 'home', label: 'Home' },
  { page: 'shop', label: 'Shop' },
  { page: 'about', label: 'About Us' },
  { page: 'contact', label: 'Contact' },
=======
  { id: 'experience', label: 'Product' },
  { id: 'how', label: 'How to Use' },
  { id: 'reviews', label: 'Reviews' },
  { page: 'about', label: 'About' },
  { page: 'contact', label: 'Contact' },
=======
export const MOMENTS = [
  { key: 'work', title: 'Work mode', copy: 'For long tabs, longer calls and a quick brain reboot.', icon: 'Laptop', bg: ['#eef4ea', '#cfe3c0'] },
  { key: 'study', title: 'Study mode', copy: 'Keep it by your notes for a breath before the next chapter.', icon: 'BookOpen', bg: ['#f6f0df', '#e6d6aa'] },
  { key: 'commute', title: 'Commute mode', copy: 'Crowded ride, long route, one pocket ritual.', icon: 'TrainFront', bg: ['#e7eef0', '#b9d0d4'] },
  { key: 'travel', title: 'Travel mode', copy: 'Airports, road trips and train platforms.', icon: 'Plane', bg: ['#e3eef7', '#b7d2e6'] },
  { key: 'gym', title: 'Gym mode', copy: 'One inhale before the next set.', icon: 'Dumbbell', bg: ['#eaf3d7', '#DCE6D6'] },
  { key: 'night', title: 'Late-night mode', copy: 'When the day stretches and you need one small reset.', icon: 'Moon', bg: ['#2b4a3a', '#14261c'], dark: true },
  { key: 'social', title: 'Social mode', copy: 'Before the plan, after the plan, always in the bag.', icon: 'Users', bg: ['#f7e9df', '#efc9b0'] },
]

export const NAV = [
  { id: 'experience', label: 'Experience' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'ingredients', label: 'Ingredients' },
  { id: 'shop', label: 'Shop' },
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
]

// Full-screen menu
export const MENU = [
<<<<<<< HEAD
  { id: 'home', label: 'Home' },
  { page: 'shop', label: 'Shop' },
  { page: 'about', label: 'About Us' },
  { page: 'contact', label: 'Contact' },
]

// Extra pages (hash routes, e.g. #/about)
export const PAGES = {
  shop: 'Shop', about: 'About Us', contact: 'Contact Us',
=======
<<<<<<< HEAD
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
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  privacy: 'Privacy Policy',
  shipping: 'Shipping & Delivery Policy',
  returns: 'Returns, Refunds & Cancellation',
  terms: 'Terms & Conditions',
}

<<<<<<< HEAD
=======
export const MOBILE_NAV = [
  { id: 'home', label: 'Home', icon: 'Home' },
=======
  { id: 'home', label: 'Home', hint: 'One breath' },
  { id: 'experience', label: 'Experience', hint: 'Enter the botanical world' },
  { id: 'moments', label: 'Moments', hint: 'Find yours' },
  { id: 'benefits', label: 'Benefits', hint: 'Five worlds' },
  { id: 'ingredients', label: 'Ingredients', hint: 'The botanical lab' },
  { id: 'film', label: 'The Film', hint: 'Small in size' },
  { id: 'shop', label: 'Shop', hint: 'Pick your pack' },
]

// Mobile bottom navigation (icons from lucide-react)
export const MOBILE_NAV = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'benefits', label: 'Benefits', icon: 'Sparkles' },
  { id: 'moments', label: 'Moments', icon: 'Clock3' },
  { id: 'ingredients', label: 'Ingredients', icon: 'Leaf' },
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
  { id: 'shop', label: 'Shop', icon: 'Store' },
]
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c

export const formatPrice = (v) =>
  new Intl.NumberFormat(CURRENCY.locale, { style: 'currency', currency: CURRENCY.code, maximumFractionDigits: 0 }).format(v)
