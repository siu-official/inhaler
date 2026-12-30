import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SocialIcon } from './Art'
import { CONTACT, SOCIALS } from '../config/site'

// Email, phone, WhatsApp and Instagram as tappable rows.
export default function ContactList({ dark = false }) {
  const row = `flex items-center gap-3 ${dark ? 'text-ivory/85 hover:text-[#f3dc8f]' : 'text-[#14321c] hover:text-[#2d7a2c]'}`
  const icon = `grid h-9 w-9 shrink-0 place-items-center rounded-full ${dark ? 'bg-white/10' : 'bg-[#1f5a24]/10 text-[#1f5a24]'}`
  return (
    <ul className="space-y-3 text-[0.95rem]">
      <li>
        <a className={row} href={`mailto:${CONTACT.email}`}>
          <span className={icon}><Mail className="h-4 w-4" /></span> {CONTACT.email}
        </a>
      </li>
      <li>
        <a className={row} href={`tel:+${CONTACT.phoneRaw}`}>
          <span className={icon}><Phone className="h-4 w-4" /></span> {CONTACT.phone}
        </a>
      </li>
      <li>
        <a className={row} href={`https://wa.me/${CONTACT.phoneRaw}`} target="_blank" rel="noreferrer">
          <span className={icon}><MessageCircle className="h-4 w-4" /></span> WhatsApp us
        </a>
      </li>
      {SOCIALS.instagram && (
        <li>
          <a className={row} href={SOCIALS.instagram} target="_blank" rel="noreferrer">
            <span className={icon}><SocialIcon name="instagram" className="h-4 w-4" /></span> {CONTACT.instagramHandle}
          </a>
        </li>
      )}
      <li className={`flex items-center gap-3 ${dark ? 'text-ivory/70' : 'text-[#3a4a3a]'}`}>
        <span className={icon}><MapPin className="h-4 w-4" /></span> {CONTACT.company}, {CONTACT.location}
      </li>
    </ul>
  )
}
