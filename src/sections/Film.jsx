import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import base from '../assets/ing/base.webp'
import heading from '../assets/ing/heading.webp'
import camphor from '../assets/ing/camphor.webp'
import tulsi from '../assets/ing/tulsi.webp'
import cinnamon from '../assets/ing/cinnamon.webp'
import anantmool from '../assets/ing/anantmool.webp'
import curry from '../assets/ing/curry.webp'
import clove from '../assets/ing/clove.webp'
import pepper from '../assets/ing/pepper.webp'
import menthol from '../assets/ing/menthol.webp'
import { scrollToId } from '../lib/scroll'

// The client's ingredients artwork, split into layers: the jar stays put and each
// botanical flies out of the jar to its place, then keeps gently floating.
// Positions are in the original artwork's pixels (1047 × 1502).
const W = 1047
const H = 1502
const JAR = { x: 523, y: 760 } // centre of the jar

// clockwise from the top, so they burst out in a circle
const PIECES = [
  { src: camphor, name: 'Camphor', x: 346, y: 282, w: 172, h: 181 },
  { src: tulsi, name: 'Tulsi', x: 578, y: 250, w: 160, h: 212 },
  { src: cinnamon, name: 'Cinnamon', x: 740, y: 478, w: 210, h: 119 },
  { src: anantmool, name: 'Anantmool', x: 780, y: 626, w: 214, h: 184 },
  { src: curry, name: 'Curry Leaves', x: 785, y: 834, w: 213, h: 188 },
  { src: clove, name: 'Clove', x: 57, y: 842, w: 181, h: 172 },
  { src: pepper, name: 'Black Pepper', x: 46, y: 642, w: 204, h: 163 },
  { src: menthol, name: 'Menthol', x: 114, y: 404, w: 173, h: 194 },
]

const pct = (v, of) => `${(v / of) * 100}%`

export default function Film() {
  const ref = useRef(null)
  const [go, setGo] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setGo(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="film" aria-label="Ingredients" className="bg-[#fbf6df] py-10 lg:py-16">
      <div className="mx-auto max-w-[640px] px-5 text-center">
        <div
          ref={ref}
          role="img"
          aria-label="Made with the goodness of essential oils and ancient Indian herbs and crystals: menthol, camphor, tulsi, cinnamon, black pepper, anantmool, clove and curry leaves"
          className={`ing relative mx-auto w-full ${go ? 'ing-go' : ''}`}
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <img src={base} alt="" loading="lazy" decoding="async" width={W} height={H} className="absolute inset-0 h-full w-full" />

          {/* soft rings rising from the jar */}
          <span className="ing-ring" style={{ left: pct(JAR.x, W), top: pct(JAR.y, H) }} />
          <span className="ing-ring" style={{ left: pct(JAR.x, W), top: pct(JAR.y, H), animationDelay: '1.6s' }} />

          <img
            src={heading}
            alt=""
            loading="lazy"
            decoding="async"
            className="ing-head absolute"
            style={{ left: pct(162, W), top: pct(114, H), width: pct(720, W) }}
          />

          {PIECES.map((p, i) => (
            <span
              key={p.name}
              className="ing-piece absolute"
              style={{
                left: pct(p.x, W),
                top: pct(p.y, H),
                width: pct(p.w, W),
                // distance back to the jar, in % of the piece's own size
                '--dx': `${((JAR.x - (p.x + p.w / 2)) / p.w) * 100}%`,
                '--dy': `${((JAR.y - (p.y + p.h / 2)) / p.h) * 100}%`,
                '--i': i,
              }}
            >
              <img src={p.src} alt="" loading="lazy" decoding="async" className="ing-bob block w-full" style={{ animationDelay: `${-i * 0.7}s` }} />
            </span>
          ))}
        </div>

        <button data-reveal onClick={() => scrollToId('shop')} className="btn mt-6 h-12 bg-[#14501b] px-7 font-bold text-white hover:bg-[#1d6a25]">
          Shop now <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
