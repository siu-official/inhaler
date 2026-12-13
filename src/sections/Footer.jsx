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
}
