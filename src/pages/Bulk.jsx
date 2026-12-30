import { Check, Package, Store, Truck } from 'lucide-react'
import { PARTNERS, SLOGAN } from '../config/site'
import ContactList from '../components/ContactList'
import EnquiryForm from '../components/EnquiryForm'
import PageShell from './PageShell'

const WHY = ['Nature-inspired product concept', 'Convenient and compact product format', 'Attractive retail-friendly packaging', 'Opportunities for bulk purchasing', 'Business partnership opportunities', 'Dedicated assistance for trade enquiries']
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

export default function Bulk() {
  return (
    <PageShell page="bulk" wide eyebrow="Grow with INHALE" intro="Interested in bringing INHALE to your customers? We are always happy to connect with distributors, wholesalers, retailers, pharmacies, online sellers and business partners who share our interest in nature-inspired products.">
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-[22px] bg-[#1f5a24] p-7 text-white">
          <Truck className="h-8 w-8 text-[#f3dc8f]" />
          <h2 className="mt-4 text-2xl font-extrabold">Become a distribution partner</h2>
          <p className="mt-2 leading-relaxed text-white/85">Partner with INHALE and explore opportunities to introduce our herbal inhaler to customers across India.</p>
        </section>
        <section className="rounded-[22px] bg-[#f3dc8f] p-7 text-[#14321c]">
          <Package className="h-8 w-8 text-[#1f5a24]" />
          <h2 className="mt-4 text-2xl font-extrabold">Bulk orders & wholesale</h2>
          <p className="mt-2 leading-relaxed text-[#14321c]/85">We welcome bulk purchase enquiries for retail businesses, resellers, promotional requirements and other commercial purposes. Our team can discuss suitable order quantities, pricing and availability based on your requirements.</p>
        </section>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#14321c]">
            <Store className="h-5 w-5 text-[#2d7a2c]" /> We welcome enquiries from
          </h2>
          <ul className="mt-4 space-y-2">
            {PARTNERS.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[#2f3a30]">
                <Check className="h-4 w-4 text-[#2d7a2c]" /> {p}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#14321c]">Why partner with INHALE?</h2>
          <ul className="mt-4 space-y-2">
            {WHY.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[#2f3a30]">
                <Check className="h-4 w-4 text-[#2d7a2c]" /> {p}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div id="bulk-form" className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <section className="rounded-[22px] border-2 border-[#dcbf72] bg-white p-6 lg:p-8">
          <h2 className="text-2xl font-extrabold uppercase text-[#14321c]">Distribution & bulk enquiry form</h2>
          <p className="mb-6 mt-1 text-sm text-[#3a4a3a]">Share your business details with us, and our team will connect with you.</p>
          <EnquiryForm fields={FIELDS} subject="Distribution / bulk enquiry" submitLabel="Submit enquiry" />
        </section>
        <aside>
          <h2 className="text-xl font-extrabold text-[#14321c]">Get in touch today</h2>
          <p className="mb-5 mt-1 text-sm text-[#3a4a3a]">For distribution opportunities, wholesale pricing, bulk orders and business partnerships.</p>
          <ContactList />
        </aside>
      </div>
      <p className="mt-14 text-center text-sm font-semibold text-[#2d7a2c]">Let’s grow together. Let’s bring freshness closer to everyone. {SLOGAN}</p>
    </PageShell>
  )
}
