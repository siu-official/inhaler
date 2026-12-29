import imgBefore from '../assets/ba-before.webp'
import imgAfter from '../assets/ba-after.webp'
import nose from '../assets/ba-nose.webp'
import fog from '../assets/ba-fog.webp'
import dizzy from '../assets/ba-dizzy.webp'
import breath from '../assets/ba-breath.webp'
import leaves from '../assets/ba-leaves.webp'
import organic from '../assets/ba-organic.webp'
import { BEFORE_AFTER } from '../config/site'
import { Ribbon } from '../components/Garden'
import { SectionHead } from '../components/Section'
import { rd } from '../lib/reveal'

const ICON = { nose, fog, dizzy, breath, leaves, organic }

function Panel({ side, data, img, alt, i }) {
  const after = side === 'after'
  const label = Array.isArray(data.label) ? data.label.join(' ') : data.label
  return (
    <article data-reveal style={rd(i, 140)} className={`lift group overflow-hidden rounded-[18px] border-2 sm:rounded-[24px] ${after ? 'border-[#dcbf72] bg-[#1f5a24]' : 'border-white/15 bg-[#3d4143]'} shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]`}>
      <div className="relative overflow-hidden">
        <img src={img} alt={alt} loading="lazy" className={`aspect-[4/5] w-full object-cover transition-transform sm:aspect-[4/3] duration-700 group-hover:scale-[1.04] ${after ? 'object-[35%_25%]' : 'object-[60%_25%] saturate-[0.6]'}`} />
        <p className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.04em] sm:left-4 sm:top-4 sm:px-4 sm:py-1.5 sm:text-sm ${after ? 'bg-[#f3dc8f] text-[#14501b]' : 'bg-[#2a2d2f]/85 text-white'}`}>{label}</p>
      </div>
      <ul className="space-y-2 p-2.5 sm:space-y-3 sm:p-5 lg:p-6">
        {data.items.map((it) => (
          <li key={it.icon} className={`flex items-center gap-2 rounded-[12px] p-1.5 pr-2 sm:gap-4 sm:rounded-[14px] sm:p-2 sm:pr-4 ${after ? 'bg-white' : 'bg-white/90'}`}>
            <img src={ICON[it.icon]} alt="" loading="lazy" className="h-8 w-8 shrink-0 rounded-full sm:h-12 sm:w-12" />
            <span className={`text-[0.72rem] font-extrabold leading-tight sm:text-[1rem] ${after ? 'text-[#183a20]' : 'text-[#1f2223]'}`}>{it.title.replace('\n', ' ')}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

// Before / with INHALE, side by side (stacked on phones).
export default function BeforeAfter() {
  const { before, after } = BEFORE_AFTER
  return (
    <section id="compare" className="bg-[#E9EEE3] py-14 lg:py-28" aria-label="Before and after INHALE">
      <div className="mx-auto max-w-[1100px] px-5 lg:px-8">
        <SectionHead dark={false} eyebrow="Feel the difference" title="Before & with INHALE" />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:mt-16 lg:gap-8">
          <Panel i={0} side="before" data={before} img={imgBefore} alt="Tired woman at her office desk" />
          <Panel i={1} side="after" data={after} img={imgAfter} alt="Woman smiling as she breathes in the INHALE aroma" />
        </div>
        <div data-reveal className="mt-8 flex justify-center lg:mt-12">
          <Ribbon>{BEFORE_AFTER.ribbon}</Ribbon>
        </div>
      </div>
    </section>
  )
}
