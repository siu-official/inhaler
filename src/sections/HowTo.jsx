import { ArrowRight } from 'lucide-react'
import s1 from '../assets/how-1.webp'
import s2 from '../assets/how-2.webp'
import s3 from '../assets/how-3.webp'
import { HOWTO } from '../config/site'
import { GardenBackdrop, Ribbon } from '../components/Garden'
import { SectionHead } from '../components/Section'
<<<<<<< HEAD
import AutoRail from '../components/AutoRail'

const IMG = [s1, s2, s3]

// Three steps: a self-scrolling row on phones, three columns from tablet up.
=======
import Swipe from '../components/Swipe'
import { rd } from '../lib/reveal'

const IMG = [s1, s2, s3]

// Three steps, all visible at once.
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
export default function HowTo() {
  return (
    <section id="how" className="relative overflow-hidden bg-[#244d1f] py-14 text-white lg:py-28">
      <GardenBackdrop focus="100% 50%" />
      <div className="relative mx-auto max-w-[1240px] px-5 lg:px-8">
        <SectionHead eyebrow={HOWTO.subtitle} title={HOWTO.title} />
<<<<<<< HEAD
        <div data-reveal className="mt-6 lg:mt-16">
          <AutoRail label="How to use INHALE" item="w-[86%] sm:w-[60%] md:w-auto" className="md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:pt-0 lg:gap-8">
            {HOWTO.steps.map((s, i) => (
              <div key={s.title} className="group relative h-full">
                <div className="lift flex h-full flex-row-reverse overflow-hidden rounded-[22px] border-2 border-[#dcbf72] bg-[#fdf6eb] shadow-[0_26px_50px_-28px_rgba(0,0,0,0.7)] md:flex-col">
                  <div className="flex flex-1 flex-col items-start gap-3 p-4 md:flex-row md:gap-4 md:p-5 lg:p-6">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff3c4,#e6c46e_45%,#a87a26)] text-lg font-extrabold text-[#3a2a12] md:h-12 md:w-12">{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-extrabold uppercase leading-tight text-[#173a22] md:text-xl">{s.title}</h3>
                      <p className="mt-1.5 text-[0.95rem] leading-snug text-[#2a2f28]">{s.copy}</p>
                    </div>
                  </div>
                  <img src={IMG[i]} alt={`Step ${i + 1}: ${s.title}`} loading="lazy" className="aspect-[18/25] w-[40%] shrink-0 object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.03] md:w-full" />
                </div>
                {i < 2 && (
                  <span aria-hidden="true" className="absolute -right-5 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#f3dc8f] text-[#14501b] shadow md:grid lg:-right-6">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                )}
              </div>
            ))}
          </AutoRail>
=======
        <div className="mt-8 lg:mt-16">
          <Swipe label="Steps" gridClass="md:grid-cols-3" item="w-[78%] sm:w-[46%]">
          {HOWTO.steps.map((s, i) => (
            <div key={s.title} data-reveal style={rd(i, 120)} className="group relative h-full">
              <div className="lift flex h-full flex-col overflow-hidden rounded-[22px] border-2 border-[#dcbf72] bg-[#fdf6eb] shadow-[0_26px_50px_-28px_rgba(0,0,0,0.7)]">
              <div className="flex flex-1 items-start gap-4 p-5 lg:p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff3c4,#e6c46e_45%,#a87a26)] text-lg font-extrabold text-[#3a2a12]">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-extrabold uppercase leading-tight text-[#173a22]">{s.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-snug text-[#2a2f28]">{s.copy}</p>
                </div>
              </div>
              <img src={IMG[i]} alt={`Step ${i + 1}: ${s.title}`} loading="lazy" className="aspect-[18/25] w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
              {i < 2 && (
                <span aria-hidden="true" className="absolute -right-5 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#f3dc8f] text-[#14501b] shadow md:grid lg:-right-6">
                  <ArrowRight className="h-5 w-5" />
                </span>
              )}
            </div>
          ))}
          </Swipe>
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
        </div>
        <div data-reveal className="mt-8 flex justify-center lg:mt-12">
          <Ribbon>{HOWTO.ribbon}</Ribbon>
        </div>
      </div>
    </section>
  )
}
