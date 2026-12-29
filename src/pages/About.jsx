import { Leaf, Briefcase, Sparkles, BadgeCheck } from 'lucide-react'
import heroBg from '../assets/hero-bg.webp'
import { PRODUCTS, SLOGAN } from '../config/site'
import PageShell from './PageShell'

const WHY = [
  { icon: Leaf, title: 'Nature Inspired', copy: 'Made with carefully selected botanical ingredients.' },
  { icon: Briefcase, title: 'Everyday Convenience', copy: 'Compact and easy to carry wherever you go.' },
  { icon: Sparkles, title: 'Simple Living', copy: 'Bringing a refreshing touch to your daily routine.' },
  { icon: BadgeCheck, title: 'Quality Focused', copy: 'We value quality and thoughtful product creation.' },
]

export default function About() {
  return (
    <PageShell page="about" wide eyebrow="Breathe naturally. Live better." intro="At INHALE, we believe that the little things in life can make a big difference.">
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="space-y-4 text-[1.05rem] leading-relaxed text-[#2f3a30]">
          <p>Our journey began with a simple idea: to bring the refreshing goodness of nature closer to everyday life.</p>
          <p>Inspired by traditional botanical ingredients and the power of nature, INHALE was created to offer a refreshing and convenient experience wherever life takes you.</p>
          <p>Our herbal inhaler is thoughtfully crafted with ingredients such as Mint, Eucalyptus, Tulsi, Camphor, Clove, and Ginger, bringing together nature-inspired freshness in a compact, easy-to-carry design.</p>
        </div>
        <div className="relative overflow-hidden rounded-[24px]">
          <img src={heroBg} alt="" className="aspect-[4/3] w-full object-cover object-[75%_50%]" loading="lazy" />
          <img src={PRODUCTS[0].image} alt="INHALE herbal inhaler jar" className="absolute bottom-4 left-4 w-[26%] drop-shadow-[0_14px_14px_rgba(0,0,0,0.4)]" loading="lazy" />
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-extrabold uppercase text-[#14321c]">Our philosophy</h2>
        <p className="mt-3 max-w-3xl text-[1.05rem] leading-relaxed text-[#2f3a30]">We believe in keeping things simple, natural, and meaningful. We are committed to creating products inspired by nature, with a focus on quality, convenience, and everyday freshness.</p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold uppercase text-[#14321c]">Why INHALE?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ icon: I, title, copy }) => (
            <div key={title} className="rounded-[18px] border border-[#14321c]/10 bg-white p-5">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1f5a24] text-[#f3dc8f]">
                <I className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-[#14321c]">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-[#3a4a3a]">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        <section className="rounded-[22px] bg-[#1f5a24] p-7 text-white">
          <h2 className="text-xl font-extrabold uppercase">Our vision</h2>
          <p className="mt-3 leading-relaxed text-white/85">Our vision is to build a brand that celebrates the goodness of nature and makes nature-inspired everyday wellness experiences accessible to everyone.</p>
        </section>
        <section className="rounded-[22px] bg-[#f3dc8f] p-7 text-[#14321c]">
          <h2 className="text-xl font-extrabold uppercase">Our promise</h2>
          <p className="mt-3 leading-relaxed">At INHALE, we believe every breath is a moment to reconnect with yourself and embrace freshness.</p>
        </section>
      </div>

      <p className="mt-14 text-center font-[family-name:var(--font-script)] text-3xl text-[#2d7a2c]">INHALE – {SLOGAN}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#shop" className="btn h-12 bg-[#1f5a24] px-7 font-bold text-white">Shop now</a>
        <a href="#/bulk" className="btn h-12 border-2 border-[#1f5a24] px-7 font-bold text-[#1f5a24]">Distribution & bulk orders</a>
      </div>
    </PageShell>
  )
}
