import { ArrowRight } from 'lucide-react'
import exploded from '../assets/exploded.webp'
import { ANATOMY } from '../config/site'
import { scrollToId } from '../lib/scroll'
import { SectionHead } from '../components/Section'
import { rd } from '../lib/reveal'

// Where each numbered marker sits on the exploded image (percent of its height).
const MARKS = [12, 21, 36, 74]

// "Inside the jar": exploded view with numbered parts and a matching list.
export default function Film() {
  return (
    <section id="film" className="bg-[#F5F3EB] py-14 lg:py-28">
      <div className="mx-auto max-w-[1100px] px-5 lg:px-8">
        <SectionHead dark={false} eyebrow="Inside the jar" title="Every layer, crafted for freshness" />
        <div className="mt-8 grid grid-cols-[40%_1fr] items-center gap-3 md:grid-cols-[0.9fr_1.1fr] md:gap-10 lg:mt-16 lg:gap-16">
          <div data-reveal className="relative mx-auto w-full max-w-[20rem]">
            <img src={exploded} alt="The INHALE jar taken apart: cap, aroma filter, botanicals and jar" loading="lazy" width="509" height="1149" className="w-full scale-[1.35] sm:scale-100" />
            {MARKS.map((y, i) => (
              <span key={i} aria-hidden="true" className="absolute -left-1 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-[#14501b] text-xs font-extrabold text-[#f3dc8f] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.5)] sm:-left-8 sm:h-8 sm:w-8 sm:text-sm" style={{ top: `${y}%` }}>
                {i + 1}
              </span>
            ))}
          </div>
          <ol className="space-y-2.5 sm:space-y-5">
            {ANATOMY.map((a, i) => (
              <li key={a.title} data-reveal style={rd(i)} className="lift flex gap-2.5 rounded-[14px] border border-[#14321c]/10 bg-white p-3 shadow-[0_14px_30px_-24px_rgba(20,50,28,0.6)] sm:gap-4 sm:rounded-[18px] sm:p-5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#14501b] text-xs font-extrabold text-[#f3dc8f] sm:h-9 sm:w-9 sm:text-sm">{i + 1}</span>
                <div>
                  <h3 className="text-[0.9rem] font-extrabold leading-tight text-[#14321c] sm:text-lg">{a.title.replace('\n', ' ')}</h3>
                  <p className="mt-0.5 text-[0.75rem] leading-snug text-[#3a4a3a] sm:mt-1 sm:text-[0.95rem]">{a.copy.replace('\n', ' ')}</p>
                </div>
              </li>
            ))}
            <li data-reveal style={rd(4)} className="pt-2">
              <button onClick={() => scrollToId('shop')} className="btn h-11 bg-[#14501b] px-5 text-sm font-bold text-white hover:bg-[#1d6a25] sm:h-12 sm:px-7 sm:text-base">
                Pick your pack <ArrowRight className="h-4 w-4" />
              </button>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
