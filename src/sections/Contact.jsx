import ContactList from '../components/ContactList'
import EnquiryForm from '../components/EnquiryForm'
import { SectionHead } from '../components/Section'

const FIELDS = [
  { key: 'name', label: 'Name', required: true, auto: 'name' },
  { key: 'email', label: 'Email Address', type: 'email', required: true, auto: 'email' },
  { key: 'phone', label: 'Phone Number', type: 'tel', auto: 'tel' },
  { key: 'subject', label: 'Subject' },
  { key: 'message', label: 'Your Message', type: 'textarea', required: true },
]
const HELP = ['Product information', 'Order and delivery help', 'Returns and refunds', 'Business enquiries', 'Feedback and suggestions']

export default function Contact() {
  return (
    <section id="contact" className="bg-[#E9EEE3] py-14 lg:py-24">
      <div className="mx-auto max-w-[1140px] px-5 lg:px-8">
        <SectionHead dark={false} eyebrow="Contact us" title="We’d love to hear from you" sub="Questions about our products, help with an order, or just want to connect — we’re always happy to hear from you." />
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div data-reveal>
            <ContactList />
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-[#2d7a2c]">How can we help?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {HELP.map((h) => (
                <span key={h} className="rounded-full bg-white px-3 py-1.5 text-sm text-[#14321c]">
                  {h}
                </span>
              ))}
            </div>
          </div>
          <div data-reveal className="rounded-[22px] border border-[#14321c]/10 bg-white p-5 shadow-[0_20px_40px_-30px_rgba(20,50,28,0.5)] lg:p-8">
            <h3 className="text-xl font-extrabold text-[#14321c]">Send us a message</h3>
            <p className="mb-6 mt-1 text-sm text-[#3a4a3a]">Our team will get back to you.</p>
            <EnquiryForm fields={FIELDS} subject="Website enquiry" submitLabel="Submit message" />
          </div>
        </div>
      </div>
    </section>
  )
}
