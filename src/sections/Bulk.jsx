import { Building2, Package, Truck } from 'lucide-react'
import { PARTNERS } from '../config/site'
import EnquiryForm from '../components/EnquiryForm'

const FIELDS = [
  { key: 'name', label: 'Full Name', required: true, auto: 'name' },
  { key: 'company', label: 'Business / Company Name', required: true, auto: 'organization' },
  { key: 'email', label: 'Email Address', type: 'email', required: true, auto: 'email' },
  { key: 'phone', label: 'Mobile / WhatsApp Number', type: 'tel', required: true, auto: 'tel' },
  { key: 'city', label: 'City & State', required: true },
  { key: 'type', label: 'Business Type' },
  { key: 'enquiry', label: 'Enquiry Type', type: 'choice', options: ['Distributor', 'Wholesaler', 'Retailer', 'Bulk Purchase', 'Online Seller', 'Other'] },
  { key: 'qty', label: 'Expected Order Quantity', wide: true },
  { key: 'message', label: 'Additional Message', type: 'textarea' },
]

// Distribution & bulk orders: highlighted band with the enquiry form.
export default function Bulk() {
  return (
    <section id="bulk" className="bg-[#14321c] py-14 text-white lg:py-24">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
        <div data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f3dc8f]">Distribution & bulk orders</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase leading-[1.05]">Grow with INHALE</h2>
          <p className="mt-4 text-base leading-relaxed text-white/85 lg:text-lg">Interested in bringing INHALE to your customers? We welcome distributors, wholesalers, retailers, pharmacies, online sellers and business partners — and bulk purchase enquiries for retail, resale and promotional needs. Our team can discuss order quantities, pricing and availability for your requirements.</p>
          <div className="mt-6 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {[
              [Truck, 'Distribution partners'],
              [Package, 'Bulk & wholesale'],
              [Building2, 'Corporate buyers'],
            ].map(([I, t]) => (
              <div key={t} className="flex items-center gap-2 rounded-[14px] bg-white/10 px-3 py-3 text-sm font-semibold">
                <I className="h-5 w-5 shrink-0 text-[#f3dc8f]" /> {t}
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-[#f3dc8f]">We welcome enquiries from</p>
          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {PARTNERS.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[0.95rem] text-white/90">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f3dc8f]" /> {p}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="rounded-[22px] border-2 border-[#dcbf72] bg-[#fbf7ec] p-5 text-[#14321c] lg:p-8">
          <h3 className="text-xl font-extrabold uppercase lg:text-2xl">Bulk & distribution enquiry</h3>
          <p className="mb-6 mt-1 text-sm text-[#3a4a3a]">Share your business details and our team will connect with you.</p>
          <EnquiryForm fields={FIELDS} subject="Distribution / bulk enquiry" submitLabel="Submit enquiry" />
        </div>
      </div>
    </section>
  )
}
