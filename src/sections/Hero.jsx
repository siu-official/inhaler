import { ArrowRight } from 'lucide-react'
import heroBg from '../assets/hero-bg.webp'
import heroLogo from '../assets/hero-logo.webp'
import { HERO } from '../config/site'
import { scrollToId } from '../lib/scroll'

// Campaign hero. Desktop: text over the photo. Phones: photo on top, text on a green panel below.
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#173f1f] pt-16 text-white lg:min-h-[100svh] lg:pt-[4.5rem]">
      <div className="relative h-[52svh] min-h-[300px] overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
        <img src={heroBg} alt="A woman enjoying the aroma of the INHALE Veda herbal inhaler in a sunlit garden" fetchPriority="high" className="hero-bg absolute inset-0 h-full w-full object-cover object-[72%_35%] lg:object-[70%_50%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#173f1f] lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(10,34,17,0.78)_0%,rgba(10,34,17,0.45)_36%,rgba(10,34,17,0)_58%)] lg:block" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-5 pb-12 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center lg:px-8 lg:pb-12">
        <div className="hero-in -mt-10 max-w-[34rem] lg:mt-0">
          <img src={heroLogo} alt="INHALE Veda Herbal Inhaler" width="320" height="276" className="mb-5 hidden w-[min(230px,24svh)] lg:block" />
          <h1 className="text-[clamp(2.1rem,8.5vw,4.8rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] lg:text-[clamp(2.2rem,min(5.2vw,8svh),4.8rem)]">
            {HERO.line1.split('\n').map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-3 text-[clamp(1.05rem,1.8vw,1.6rem)] font-semibold leading-tight">{HERO.line2}</p>
          <p className="text-[clamp(1.05rem,2vw,1.9rem)] font-extrabold uppercase leading-tight">{HERO.line3}</p>
          <p className="mt-1 -rotate-2 font-[family-name:var(--font-script)] text-[clamp(2rem,min(4vw,6.5svh),3.8rem)] leading-[1.2] text-[#F7D94C] max-lg:text-[2.2rem]">{HERO.highlight}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:mt-7">
            <button onClick={() => scrollToId('shop')} className="btn h-13 bg-white px-6 text-base font-bold text-[#1d4a22] hover:bg-[#F5F3EB] lg:h-14 lg:px-8 lg:text-[1.05rem]">
              {HERO.cta} <ArrowRight className="h-5 w-5" />
            </button>
            <button onClick={() => scrollToId('how')} className="btn h-13 border-2 border-white/80 px-6 text-base font-bold text-white hover:bg-white/10 lg:h-14 lg:px-7 lg:text-[1.05rem]">
              How to use
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
