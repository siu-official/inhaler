import { CONTACT, SLOGAN } from '../config/site'
import ContactList from '../components/ContactList'
import EnquiryForm from '../components/EnquiryForm'
import PageShell from './PageShell'

const HELP = ['Product information and enquiries', 'Order and delivery assistance', 'Returns and refunds', 'Business and distribution enquiries', 'Retail and partnership opportunities', 'General feedback and suggestions']
const FIELDS = [
  { key: 'name', label: 'Name', required: true, auto: 'name' },
  { key: 'email', label: 'Email Address', type: 'email', required: true, auto: 'email' },
  { key: 'phone', label: 'Phone Number', type: 'tel', auto: 'tel' },
  { key: 'subject', label: 'Subject' },
  { key: 'message', label: 'Your Message', type: 'textarea', required: true },
]

export default function Contact() {
  return (
    <PageShell page="contact" wide eyebrow="We’d love to hear from you!" intro="At INHALE, your experience matters to us. Whether you have a question about our products, need assistance with an order, or simply want to connect with our team, we’re always happy to hear from you.">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-extrabold text-[#14321c]">Get in touch</h2>
            <p className="mt-1 text-sm text-[#3a4a3a]">Brand: INHALE · Company: {CONTACT.company}</p>
            <div className="mt-5">
              <ContactList />
            </div>
          </section>
          <section>
            <h2 className="text-xl font-extrabold text-[#14321c]">How can we help?</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#2f3a30] marker:text-[#2d7a2c]">
              {HELP.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-[18px] bg-[#1f5a24] p-6 text-white">
            <h2 className="text-lg font-extrabold">Business enquiries</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">Interested in partnering with INHALE or bringing our products to your business? We’d love to explore opportunities together.</p>
            <a href="#/bulk" className="btn mt-4 h-11 bg-[#f3dc8f] px-5 text-sm font-bold text-[#14501b]">
              Distribution & bulk orders
            </a>
          </section>
        </div>
        <section className="rounded-[22px] border border-[#14321c]/10 bg-white p-6 shadow-[0_20px_40px_-30px_rgba(20,50,28,0.5)] lg:p-8">
          <h2 className="text-xl font-extrabold text-[#14321c]">Send us a message</h2>
          <p className="mb-6 mt-1 text-sm text-[#3a4a3a]">Have something to share? Fill out the form and our team will get back to you.</p>
          <EnquiryForm fields={FIELDS} subject="Website enquiry" submitLabel="Submit message" />
        </section>
      </div>
      <p className="mt-14 text-center text-sm font-semibold text-[#2d7a2c]">Follow us on Instagram for product updates and announcements. INHALE – {SLOGAN}</p>
    </PageShell>
  )
}
