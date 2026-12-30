import { Leaf, Briefcase, Sparkles, BadgeCheck } from 'lucide-react'
import { PRODUCTS, SLOGAN } from '../config/site'
import { SectionHead } from '../components/Section'
import { rd } from '../lib/reveal'

const WHY = [
  { icon: Leaf, title: 'Nature Inspired', copy: 'Made with carefully selected botanical ingredients.' },
  { icon: Briefcase, title: 'Everyday Convenience', copy: 'Compact and easy to carry wherever you go.' },
  { icon: Sparkles, title: 'Simple Living', copy: 'Bringing a refreshing touch to your daily routine.' },
  { icon: BadgeCheck, title: 'Quality Focused', copy: 'We value quality and thoughtful product creation.' },
]

export default function About() {
  return (
    <section id="about" className="bg-[#F5F3EB] py-14 lg:py-24">
      <div className="mx-auto max-w-[1140px] px-5 lg:px-8">
        <SectionHead dark={false} eyebrow="About us" title="Breathe naturally. Live better." />
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr] lg:mt-12 lg:gap-14">
          <div data-reveal className="space-y-4 text-[1rem] leading-relaxed text-[#2f3a30] lg:text-[1.05rem]">
            <p>At INHALE, we believe that the little things in life can make a big difference. Our journey began with a simple idea: to bring the refreshing goodness of nature closer to everyday life.</p>
            <p>Inspired by traditional botanical ingredients and the power of nature, INHALE was created to offer a refreshing and convenient experience wherever life takes you.</p>
            <p>Our herbal inhaler is thoughtfully crafted with ingredients such as Mint, Eucalyptus, Tulsi, Camphor, Clove, and Ginger, bringing together nature-inspired freshness in a compact, easy-to-carry design.</p>
            <p className="font-semibold text-[#14321c]">We believe in keeping things simple, natural, and meaningful — with a focus on quality, convenience, and everyday freshness.</p>
          </div>
          <div data-reveal className="relative mx-auto w-[min(60vw,16rem)]">
            <div className="absolute inset-[6%] rounded-full bg-[#1f5a24]/10" />
            <img src={PRODUCTS[0].image} alt="INHALE herbal inhaler jar" loading="lazy" className="float relative w-full drop-shadow-[0_24px_22px_rgba(0,0,0,0.3)]" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-4">
          {WHY.map(({ icon: I, title, copy }, i) => (
            <div key={title} data-reveal style={rd(i)} className="lift rounded-[18px] border border-[#14321c]/10 bg-white p-4 lg:p-5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#1f5a24] text-[#f3dc8f]">
                <I className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-[0.95rem] font-extrabold text-[#14321c] lg:text-lg">{title}</h3>
              <p className="mt-1 text-[0.8rem] leading-snug text-[#3a4a3a] lg:text-sm">{copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div data-reveal className="rounded-[20px] bg-[#1f5a24] p-6 text-white">
            <h3 className="text-lg font-extrabold uppercase">Our vision</h3>
            <p className="mt-2 leading-relaxed text-white/85">To build a brand that celebrates the goodness of nature and makes nature-inspired everyday wellness experiences accessible to everyone.</p>
          </div>
          <div data-reveal style={rd(1)} className="rounded-[20px] bg-[#f3dc8f] p-6 text-[#14321c]">
            <h3 className="text-lg font-extrabold uppercase">Our promise</h3>
            <p className="mt-2 leading-relaxed">At INHALE, we believe every breath is a moment to reconnect with yourself and embrace freshness.</p>
          </div>
        </div>
        <p data-reveal className="mt-10 text-center font-[family-name:var(--font-script)] text-2xl text-[#2d7a2c] lg:text-3xl">INHALE – {SLOGAN}</p>
      </div>
    </section>
  )
}
