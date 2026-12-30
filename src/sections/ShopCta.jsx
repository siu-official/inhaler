import { ArrowRight } from 'lucide-react'
import { PACKS, formatPrice } from '../config/site'
import { scrollToId } from '../lib/scroll'

// Home-page invitation to the Shop page.
export default function ShopCta() {
  return (
    <section className="bg-[#F5F3EB] py-14 lg:py-20">
      <div data-reveal className="mx-auto grid max-w-[1140px] items-center gap-8 overflow-hidden rounded-[28px] bg-[#1f5a24] px-6 py-8 text-white sm:px-10 md:grid-cols-[0.7fr_1.3fr] lg:px-14 lg:py-12 mx-5 lg:mx-auto">
        <div className="relative mx-auto w-[min(50vw,13rem)]">
          <img src={PACKS[1].image} alt="" className="float relative z-10 w-[70%] translate-x-[8%] drop-shadow-[0_22px_20px_rgba(0,0,0,0.4)]" loading="lazy" />
          <img src={PACKS[1].image} alt="" className="absolute bottom-0 right-0 w-[60%] drop-shadow-[0_22px_20px_rgba(0,0,0,0.4)]" loading="lazy" />
        </div>
        <div className="text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f3dc8f]">Shop</p>
          <h2 className="mt-2 text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold uppercase leading-[1.05]">Ready to try INHALE?</h2>
          <p className="mt-3 text-white/85">Choose 1 to 4 jars — the more you pick, the less you pay per jar. Secure payment via Razorpay.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            {PACKS.map((p) => (
              <span key={p.id} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold">
                {p.variant} · <span className="text-[#f3dc8f]">{formatPrice(p.price)}</span>
              </span>
            ))}
          </div>
          <button onClick={() => scrollToId('shop')} className="btn mt-6 h-12 bg-[#f3dc8f] px-7 font-bold text-[#14321c] hover:bg-[#f8e7a8]">
            Go to shop <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
