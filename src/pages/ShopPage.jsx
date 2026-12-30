import { PackageCheck, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import Shop from '../sections/Shop'

const INFO = [
  { icon: Truck, title: 'Processed in 1–3 business days', copy: 'Delivery usually 3–7 business days after dispatch.' },
  { icon: PackageCheck, title: 'Tracking shared', copy: 'Tracking details sent to your mobile number or email once dispatched.' },
  { icon: RotateCcw, title: 'Damaged or wrong item?', copy: 'Tell us within 48 hours of delivery and we’ll help.', link: ['Returns policy', '#/returns'] },
  { icon: ShieldCheck, title: 'Secure checkout', copy: 'Payments are processed securely by Razorpay.' },
]

// The Shop page: pack picker + delivery / returns basics.
export default function ShopPage() {
  return (
    <main className="pt-16 lg:pt-[4.5rem]">
      <Shop />
      <section className="bg-[#F5F3EB] py-12 lg:py-16" aria-label="Delivery and returns">
        <div className="mx-auto grid max-w-[1240px] gap-4 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {INFO.map(({ icon: I, title, copy, link }) => (
            <div key={title} data-reveal className="rounded-[18px] border border-[#14321c]/10 bg-white p-5">
              <I className="h-6 w-6 text-[#2d7a2c]" />
              <h3 className="mt-3 font-extrabold text-[#14321c]">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-[#3a4a3a]">
                {copy}{' '}
                {link && (
                  <a href={link[1]} className="font-semibold text-[#1f5a24] underline">
                    {link[0]}
                  </a>
                )}
              </p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-[1240px] px-5 text-center text-sm text-[#3a4a3a] lg:px-8">
          Buying for your shop or business?{' '}
          <a href="#/contact?bulk" className="font-bold text-[#1f5a24] underline">
            Send a bulk enquiry
          </a>
        </p>
      </section>
    </main>
  )
}
