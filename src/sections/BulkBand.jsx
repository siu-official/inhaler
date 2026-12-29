import { ArrowRight, Building2, Package, Truck } from 'lucide-react'
import { PARTNERS } from '../config/site'

// Home-page highlight for trade customers.
export default function BulkBand() {
  return (
    <section id="bulk" className="bg-[#F5F3EB] py-12 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div data-reveal className="grid gap-8 overflow-hidden rounded-[28px] bg-[#1f5a24] p-7 text-white md:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:p-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f3dc8f]">Distribution & bulk orders</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.8vw,3.2rem)] font-extrabold uppercase leading-[1.05]">Grow with INHALE</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 lg:text-lg">Interested in bringing INHALE to your customers? We welcome distributors, wholesalers, retailers, pharmacies, online sellers and business partners — and bulk purchase enquiries for retail, resale and promotional needs.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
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
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#/bulk" className="btn h-12 bg-[#f3dc8f] px-7 font-bold text-[#14501b] hover:bg-[#f8e7a8]">
                Send a bulk enquiry <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#/contact" className="btn h-12 border-2 border-white/70 px-6 font-bold text-white hover:bg-white/10">
                Contact us
              </a>
            </div>
          </div>
          <div className="hidden rounded-[20px] bg-white/10 p-6 sm:block">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#f3dc8f]">We welcome enquiries from</p>
            <ul className="mt-4 space-y-2.5">
              {PARTNERS.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[0.95rem]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f3dc8f]" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
