import iMint from '../assets/feat-mint.webp'
import iBotanicals from '../assets/feat-botanicals.webp'
import iClove from '../assets/feat-clove.webp'
import iOrganic from '../assets/feat-organic.webp'
import { FEATURES, PRODUCTS } from '../config/site'
import { GardenBackdrop, Ribbon } from '../components/Garden'
import { SectionHead } from '../components/Section'
import { rd } from '../lib/reveal'

const ICON = { mint: iMint, botanicals: iBotanicals, clove: iClove, organic: iOrganic }

function Card({ f, i }) {
  return (
    <article data-reveal style={rd(i)} className="lift flex h-full flex-col items-center gap-2 rounded-[18px] border border-[#d9bb6e]/70 bg-[#fbf7ec] p-3.5 text-center shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] lg:flex-row lg:gap-4 lg:p-5 lg:text-left">
      <img src={ICON[f.key]} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-full lg:h-20 lg:w-20" />
      <div>
        <h3 className="text-[0.88rem] font-extrabold uppercase leading-tight text-[#14321c] lg:text-[1.2rem]">{f.title.replace('\n', ' ')}</h3>
        <p className="mt-1 text-[0.78rem] leading-snug text-[#3a4a3a] lg:text-[0.92rem]">{f.copy}</p>
      </div>
    </article>
  )
}

// What makes it special: the jar on a wood slice with the four key points around it.
export default function Features() {
  const left = FEATURES.items.filter((f) => f.side === 'left')
  const right = FEATURES.items.filter((f) => f.side === 'right')
  return (
    <section id="experience" className="relative overflow-hidden bg-[#2b5a22] py-14 lg:py-28">
      <GardenBackdrop focus="0% 50%" />
      <div className="relative mx-auto max-w-[1240px] px-5 lg:px-8">
        <SectionHead eyebrow="The product" title={FEATURES.title} sub={FEATURES.subtitle} />
        <div className="mt-10 grid items-center gap-6 lg:mt-16 lg:grid-cols-[1fr_minmax(16rem,22rem)_1fr] lg:gap-10">
          <div className="hidden gap-6 lg:grid">
            {left.map((f, i) => (
              <Card key={f.key} f={f} i={i} />
            ))}
          </div>
          <div data-reveal className="relative mx-auto w-[min(48vw,12rem)] lg:w-full">
            <img src={PRODUCTS[0].image} alt="INHALE herbal inhaler jar" loading="lazy" className="float relative z-10 mx-auto w-[78%] drop-shadow-[0_26px_24px_rgba(0,0,0,0.45)]" />
            <div className="relative -mt-[10%] w-full rounded-[50%] bg-[radial-gradient(60%_60%_at_50%_40%,#c99a63,#8a5a32_70%,#5a3a1e)] shadow-[0_24px_34px_-12px_rgba(0,0,0,0.6)]" style={{ aspectRatio: '5 / 1' }} />
          </div>
          <div className="hidden gap-6 lg:grid">
            {right.map((f, i) => (
              <Card key={f.key} f={f} i={i + 1} />
            ))}
          </div>
          {/* phones & tablets: all four in a 2×2 grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
            {FEATURES.items.map((f, i) => (
              <Card key={f.key} f={f} i={i % 2} />
            ))}
          </div>
        </div>
        <div data-reveal className="mt-8 flex justify-center lg:mt-12">
          <Ribbon>{FEATURES.ribbon.join(' • ')}</Ribbon>
        </div>
      </div>
    </section>
  )
}
