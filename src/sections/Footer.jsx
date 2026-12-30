<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
import { ArrowRight, MessageCircle } from "lucide-react";
import { BRAND, CONTACT, SLOGAN } from "../config/site";
import { Logo } from "../components/Art";
import ContactList from "../components/ContactList";

const COLS = [
  {
    title: "Shop",
    links: [
<<<<<<< HEAD
      ["Order now", "#/shop"],
      ["Packs & prices", "#/shop"],
      ["How to use", "#how"],
      ["Bulk orders", "#/contact?bulk"],
      ["Become a distributor", "#/contact?bulk"],
=======
      ["Order now", "#shop"],
      ["Packs & prices", "#shop"],
      ["How to use", "#how"],
      ["Bulk orders", "#/bulk"],
      ["Become a distributor", "#/bulk"],
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "#/about"],
<<<<<<< HEAD
      ["Ingredients", "#film"],
=======
      ["The INHALE Journal", "#/journal"],
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
      ["Contact us", "#/contact"],
    ],
  },
  {
    title: "Policies",
    links: [
      ["Privacy Policy", "#/privacy"],
      ["Shipping & Delivery", "#/shipping"],
      ["Returns, Refunds & Cancellation", "#/returns"],
      ["Terms & Conditions", "#/terms"],
    ],
  },
];

export default function Footer({ page }) {
<<<<<<< HEAD
  // bulk invite on Shop, About and policy pages (Contact has the full section)
  const band = page !== "home" && page !== "contact";
=======
  // the home page and the bulk page already have their own trade section
  const band = page !== "home" && page !== "bulk";
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
  return (
    <footer className="bg-forest text-ivory">
      {/* highlighted trade band */}
      {band && (
        <div className="bg-[#f3dc8f] text-[#14321c]">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-5 px-5 py-8 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1f5a24]">
                Distribution & bulk orders
              </p>
              <p className="mt-1 text-2xl font-extrabold leading-tight lg:text-3xl">
                Bring INHALE to your customers.
              </p>
              <p className="mt-1 text-sm text-[#14321c]/80">
                Distributors, wholesalers, retailers, pharmacies, online sellers
                and corporate buyers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
<<<<<<< HEAD
                href="#/contact?bulk"
=======
                href="#/bulk"
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
                className="btn h-12 bg-[#14321c] px-6 font-bold text-white hover:bg-[#1f5a24]"
              >
                Enquire now <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent("Hi INHALE, I am interested in distribution / bulk orders.")}`}
                target="_blank"
                rel="noreferrer"
                className="btn h-12 border-2 border-[#14321c] px-6 font-bold text-[#14321c] hover:bg-[#14321c]/5"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1240px] px-5 pb-32 pt-16 lg:px-8 lg:pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
              {BRAND.tagline} {SLOGAN}
            </p>
            <div className="mt-6">
              <ContactList dark />
            </div>
          </div>
          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f3dc8f]">
                {c.title}
              </p>
              <ul className="mt-5 space-y-3 text-sm">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
<<<<<<< HEAD
                      className={`transition-colors hover:text-[#f3dc8f] ${href === "#/contact?bulk" ? "font-bold text-[#f3dc8f]" : "text-ivory/75"}`}
=======
                      className={`transition-colors hover:text-[#f3dc8f] ${href === "#/bulk" ? "font-bold text-[#f3dc8f]" : "text-ivory/75"}`}
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-14 max-w-3xl text-xs leading-relaxed text-ivory/50">
          INHALE is an aromatic herbal inhaler intended for a refreshing
          experience. Read the product instructions before use and use only as
          directed on the packaging. It is not intended to diagnose, treat, cure
          or prevent any disease.
        </p>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 md:flex-row">
          <p>
            © {BRAND.year} {BRAND.name}. Owned and operated by {CONTACT.company}
            . All rights reserved.
          </p>
          <p>Prices in Indian Rupees (INR). Payments secured by Razorpay.</p>
<<<<<<< HEAD
          <p>
            Designed and developed by{' '}
            <a href="https://autofyagency.in" target="_blank" rel="noopener" className="font-semibold text-[#f3dc8f] hover:underline">
              autofyagency
            </a>
          </p>
=======
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
        </div>
      </div>
    </footer>
  );
<<<<<<< HEAD
=======
=======
import { useCallback, useState } from 'react'
import { BRAND, CONTACT, NAV, POLICIES, SOCIALS } from '../config/site'
import { Logo, SocialIcon } from '../components/Art'
import InfoModal from '../components/InfoModal'
import { scrollToId } from '../lib/scroll'

const PENDING = 'This information is being finalised and will be published here soon.'

export default function Footer() {
  const [modal, setModal] = useState(null)
  const close = useCallback(() => setModal(null), [])

  const contactBody = [CONTACT.email && `Email: ${CONTACT.email}`, CONTACT.phone && `Phone: ${CONTACT.phone}`, CONTACT.address && CONTACT.address].filter(Boolean).join('\n') || 'Contact details will be published here soon.'

  const info = {
    contact: { title: 'Contact', body: contactBody },
    privacy: { title: 'Privacy Policy', body: POLICIES.privacy || PENDING },
    terms: { title: 'Terms & Conditions', body: POLICIES.terms || PENDING },
    shipping: { title: 'Shipping & Returns', body: POLICIES.shipping || PENDING },
  }
  const socials = Object.entries(SOCIALS).filter(([, url]) => url)

  const linkCls = 'text-ivory/70 transition-colors hover:text-lime'
  return (
    <footer data-dark="true" className="relative z-[2] bg-forest text-ivory">
      <div className="mx-auto max-w-[1400px] px-6 pt-20 pb-32 md:px-10 lg:pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">{BRAND.tagline} A Thai-inspired herbal inhaler for a refreshing aromatic experience.</p>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socials.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="grid h-10 w-10 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition hover:border-lime hover:text-lime">
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            )}
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow !text-lime">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={(e) => (e.preventDefault(), scrollToId(n.id))} className={linkCls}>
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <button onClick={() => setModal('contact')} className={linkCls}>
                  Contact
                </button>
              </li>
            </ul>
          </nav>
          <div>
            <p className="eyebrow !text-lime">Policies</p>
            <ul className="mt-5 space-y-3 text-sm">
              {['privacy', 'terms', 'shipping'].map((k) => (
                <li key={k}>
                  <button onClick={() => setModal(k)} className={linkCls}>
                    {info[k].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-16 max-w-3xl text-xs leading-relaxed text-ivory/45">
          INHALE is an aromatic herbal inhaler intended for a refreshing experience. It is not intended to diagnose, treat, cure or prevent any disease.
        </p>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/45 md:flex-row">
          <p>
            © {BRAND.year} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-serif text-sm italic text-ivory/60">Breathe fresh. Feel refreshed.</p>
        </div>
      </div>
      <InfoModal open={!!modal} title={modal ? info[modal].title : ''} onClose={close}>
        {modal ? info[modal].body : ''}
      </InfoModal>
    </footer>
  )
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
}
