import { useLayoutEffect, useRef, useState } from 'react'
import { scene, setTrack } from '../store/scene'
import { ScrollTrigger } from '../lib/scroll'
import SplitReveal from '../components/SplitReveal'

// colour journey: dark forest → botanical → mint → ivory (matches the 3D fog)
const STOPS = ['#193D2D', '#78977B', '#DCE6D6', '#F5F3EB'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)))
const mix = (p) => {
  const f = Math.min(0.9999, Math.max(0, p)) * (STOPS.length - 1)
  const i = Math.floor(f)
  const k = f - i
  const c = STOPS[i].map((v, n) => Math.round(v + (STOPS[i + 1][n] - v) * k))
  return `rgb(${c.join(',')})`
}

export default function Tunnel() {
  const root = useRef()
  const bg = useRef()
  const l1 = useRef()
  const l2 = useRef()
  const bar = useRef()
  const [a, setA] = useState(false)
  const [b, setB] = useState(false)
  const [dark, setDark] = useState(true)

  useLayoutEffect(() => {
    let sa = false,
      sb = false,
      sd = true
    const apply = (p) => {
      scene.tunnel = p
      bg.current.style.backgroundColor = mix(p)
      // "INSPIRED BY NATURE." scales down from cinematic size
      const k1 = Math.min(1, Math.max(0, (p - 0.06) / 0.3))
      l1.current.style.transform = `scale(${1.5 - k1 * 0.5})`
      l1.current.style.opacity = String(1 - Math.max(0, (p - 0.44) / 0.08))
      l2.current.style.transform = `translateY(${(1 - Math.min(1, Math.max(0, (p - 0.5) / 0.2))) * 40}px)`
      bar.current.style.transform = `scaleX(${p})`
      const na = p > 0.08 && p < 0.5
      const nb = p > 0.52
      const nd = p < 0.6
      if (na !== sa) setA((sa = na))
      if (nb !== sb) setB((sb = nb))
      if (nd !== sd) {
        sd = nd
        setDark(nd)
        root.current.dataset.dark = String(nd)
      }
    }
    apply(0)
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => apply(s.progress) })
    return () => st.kill()
  }, [])

  return (
    <section id="experience" ref={root} data-dark="true" className="relative h-[380vh]" aria-label="Enter the botanical world">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={bg} className="absolute inset-0" style={{ backgroundColor: '#193D2D' }} />
        <div ref={setTrack('tunnel')} className="absolute inset-0" />

        <div className={`pointer-events-none absolute inset-0 z-10 grid place-items-center px-6 text-center transition-colors duration-700 ${dark ? 'text-ivory' : 'text-forest'}`}>
          <div ref={l1} className="absolute will-change-transform">
            <SplitReveal as="h2" text="Inspired by Nature." play={a} stagger={0.03} weight className="display vskew text-[clamp(2.8rem,9vw,9.5rem)] uppercase leading-[0.9] tracking-[-0.03em]" />
          </div>
          <div ref={l2} className="absolute">
            <SplitReveal as="h2" text={'Designed for\nyour moments.'} play={b} stagger={0.022} className="display vskew text-[clamp(2.6rem,8vw,8.5rem)] uppercase italic leading-[0.92] tracking-[-0.02em]" />
          </div>
        </div>

        <div className={`absolute inset-x-6 bottom-28 z-10 flex items-center gap-4 text-[0.65rem] font-semibold uppercase tracking-[0.3em] lg:inset-x-10 lg:bottom-10 ${dark ? 'text-ivory/50' : 'text-forest/50'}`}>
          <span>Enter the botanical world</span>
          <span className={`relative h-px flex-1 ${dark ? 'bg-ivory/15' : 'bg-forest/15'}`}>
            <span ref={bar} className={`absolute inset-0 origin-left ${dark ? 'bg-lime' : 'bg-forest'}`} style={{ transform: 'scaleX(0)' }} />
          </span>
        </div>
      </div>
    </section>
  )
}
