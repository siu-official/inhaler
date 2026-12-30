import { ArrowRight, Building2, Package, Truck } from 'lucide-react'
import { PARTNERS } from '../config/site'

const HIGHLIGHTS = [
  [Truck, 'Distribution partners'],
  [Package, 'Bulk & wholesale'],
  [Building2, 'Corporate buyers'],
]

// Home-page Distribution & bulk orders invitation.
export default function ShopCta() {
  return (
    <section className="bg-[#F5F3EB] py-14 lg:py-20">
      <div data-reveal className="mx-5 grid max-w-[1140px] items-center gap-8 overflow-hidden rounded-[28px] bg-[#1f5a24] px-6 py-8 text-white sm:px-10 lg:mx-auto lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-14 lg:py-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f3dc8f]">Distribution &amp; bulk orders</p>
          <h2 className="mt-2 text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold uppercase leading-[1.05]">Grow with INHALE</h2>
          <p className="mt-3 text-white/85 leading-relaxed">
            Interested in bringing INHALE to your customers? We welcome distributors, wholesalers, retailers, pharmacies, online sellers and business partners — and bulk purchase enquiries for retail, resale and promotional needs.
          </p>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
            {HIGHLIGHTS.map(([Icon, label]) => (
              <div key={label} className="flex items-center gap-2 rounded-[14px] bg-white/10 px-3 py-2.5 text-sm font-semibold">
                <Icon className="h-4 w-4 shrink-0 text-[#f3dc8f]" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#/bulk" className="btn h-12 bg-[#f3dc8f] px-6 font-bold text-[#14321c] hover:bg-[#f8e7a8]">
              Send a bulk enquiry <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#/contact" className="btn h-12 border-2 border-white/80 px-6 font-bold text-white hover:bg-white/10">
              Contact us
            </a>
          </div>
        </div>

        <div className="rounded-[22px] border border-[#dcbf72]/70 bg-[#14321c]/65 p-6 backdrop-blur-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f3dc8f]">We welcome enquiries from</p>
          <ul className="mt-4 space-y-2.5">
            {PARTNERS.map((partner) => (
              <li key={partner} className="flex items-center gap-2.5 text-[0.95rem] font-medium text-white/95">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#f3dc8f]" />
                <span>{partner}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
