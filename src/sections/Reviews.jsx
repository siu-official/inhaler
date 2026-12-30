import { Star, BadgeCheck } from 'lucide-react'
import { PRODUCTS, REVIEWS } from '../config/site'
import { GardenBackdrop, Ribbon } from '../components/Garden'
import { SectionHead } from '../components/Section'
<<<<<<< HEAD
import AutoRail from '../components/AutoRail'
=======
import Swipe from '../components/Swipe'
import { rd } from '../lib/reveal'
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c

const SAMPLES = [0, 1, 2].map((i) => ({
  name: 'Customer name',
  text: 'A real customer review will appear here. Add reviews in REVIEWS inside src/config/site.js.',
  rating: 0,
  sample: true,
  key: i,
}))

function Stars({ rating, size = 'h-5 w-5' }) {
  return (
    <div className="flex gap-1" aria-label={rating ? `${rating.toFixed(1)} out of 5 stars` : 'No rating yet'}>
      {[0, 1, 2, 3, 4].map((k) => {
        const fill = Math.min(1, Math.max(0, rating - k))
        return (
          <span key={k} className={`relative inline-block ${size}`}>
            <Star className={`absolute inset-0 h-full w-full ${rating ? 'text-[#e0b545]/40' : 'text-[#b9b4a4]'}`} strokeWidth={1.6} />
            {fill > 0 && (
              <span className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${(1 - fill) * 100}% 0 0)` }}>
                <Star className="h-full w-full fill-[#f3bd2f] text-[#e0a91d]" strokeWidth={1.2} />
              </span>
            )}
          </span>
        )
      })}
    </div>
  )
}

function Avatar({ r }) {
  if (r.photo) return <img src={r.photo} alt={r.name} className="h-full w-full rounded-full object-cover" />
  const initials = r.sample ? '?' : r.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  return <span className={`grid h-full w-full place-items-center rounded-full text-xl font-extrabold ${r.sample ? 'bg-[#efeadb] text-[#a29a82]' : 'bg-[#1f5a24] text-[#f6e2a4]'}`}>{initials}</span>
}

<<<<<<< HEAD
function Card({ r }) {
  return (
    <article className={`lift relative flex h-full items-start gap-4 rounded-[20px] border-2 bg-[#fbf7ec] p-5 shadow-[0_22px_44px_-26px_rgba(0,0,0,0.7)] ${r.sample ? 'border-dashed border-[#c9bd95]' : 'border-[#dcbf72]'}`}>
=======
function Card({ r, i }) {
  return (
    <article data-reveal style={rd(i, 110)} className={`lift relative flex h-full items-start gap-4 rounded-[20px] border-2 bg-[#fbf7ec] p-5 shadow-[0_22px_44px_-26px_rgba(0,0,0,0.7)] ${r.sample ? 'border-dashed border-[#c9bd95]' : 'border-[#dcbf72]'}`}>
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
      {r.sample && <span className="absolute -top-2.5 left-5 rounded-full bg-[#7c7559] px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white">Sample — not a real review</span>}
      <div className="h-14 w-14 shrink-0 rounded-full bg-[#e6c46e] p-[3px]">
        <Avatar r={r} />
      </div>
      <div className="min-w-0 flex-1">
        <Stars rating={r.rating} />
        <p className={`mt-2 text-[0.98rem] leading-snug ${r.sample ? 'italic text-[#8d8771]' : 'text-[#1c211c]'}`}>{r.text}</p>
        <p className="mt-2 text-sm">
          <span className={`font-extrabold ${r.sample ? 'text-[#8d8771]' : 'text-[#173a22]'}`}>— {r.name}</span>
          {r.verified && (
            <span className="ml-2 inline-flex items-center gap-1 align-middle text-[0.85em] text-[#3a4a3a]">
              <BadgeCheck className="h-4 w-4 text-[#2d7a2c]" /> Verified buyer
            </span>
          )}
        </p>
      </div>
    </article>
  )
}

export default function Reviews() {
  const real = REVIEWS.items.filter((r) => r && r.text && r.name)
  const list = real.length ? real.slice(0, 3) : SAMPLES
  const avg = real.length ? real.reduce((a, r) => a + (Number(r.rating) || 0), 0) / real.length : 0

  return (
    <section id="reviews" className="relative overflow-hidden bg-[#2b5a22] py-14 text-white lg:py-28" aria-label="Customer reviews">
      <GardenBackdrop />
      <div className="relative mx-auto max-w-[1240px] px-5 lg:px-8">
        <SectionHead eyebrow="Reviews" title={REVIEWS.title} />
        {real.length > 0 && (
          <div className="mt-4 flex flex-col items-center gap-2">
            <Stars rating={avg} size="h-7 w-7" />
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#f3dc8f]">
              {avg.toFixed(1)}/5 average · {real.length} review{real.length > 1 ? 's' : ''}
            </p>
          </div>
        )}
        <div className="mt-8 grid items-center gap-10 lg:mt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal className="relative mx-auto hidden w-[min(50vw,13rem)] lg:block lg:w-[min(22vw,18rem)]">
            <img src={PRODUCTS[0].image} alt="INHALE herbal inhaler jar" loading="lazy" className="float relative z-10 w-full drop-shadow-[0_26px_24px_rgba(0,0,0,0.45)]" />
            <div className="relative -mt-[9%] w-[130%] -translate-x-[11.5%] rounded-[50%] bg-[radial-gradient(60%_60%_at_50%_40%,#c99a63,#8a5a32_70%,#5a3a1e)] shadow-[0_24px_34px_-12px_rgba(0,0,0,0.6)]" style={{ aspectRatio: '5 / 1' }} />
            <div className="absolute -right-[30%] top-[2%] z-20 grid aspect-square w-[clamp(5rem,8vw,7.5rem)] place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff3c4,#e6c46e_45%,#a87a26)] p-[6%] shadow-[0_14px_26px_-10px_rgba(0,0,0,0.6)]">
              <span className="grid h-full w-full place-items-center rounded-full bg-[#1f5a24] text-center text-[clamp(0.55rem,0.8vw,0.75rem)] font-extrabold uppercase leading-[1.1] text-white">
                <span>
                  {REVIEWS.seal.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </span>
            </div>
          </div>
<<<<<<< HEAD
          <div data-reveal className="min-w-0">
            <AutoRail label="Customer reviews" item="w-[88%] sm:w-[62%] lg:w-auto" className="lg:mx-0 lg:flex-col lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
              {list.map((r, i) => (
                <Card key={r.key ?? r.name + i} r={r} />
              ))}
            </AutoRail>
          </div>
=======
          <Swipe label="Reviews" gridClass="md:grid-cols-1 md:gap-6" item="w-[85%]">
            {list.map((r, i) => (
              <Card key={r.key ?? r.name + i} r={r} i={i} />
            ))}
          </Swipe>
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
        </div>
        <div data-reveal className="mt-8 flex justify-center lg:mt-12">
          <Ribbon>{REVIEWS.ribbon}</Ribbon>
        </div>
      </div>
    </section>
  )
}
