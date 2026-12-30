import { useEffect, useRef } from 'react'
import { gsap, registerWipe } from '../lib/scroll'
import { sound } from '../lib/sound'
import { Logo } from './Art'

// Organic liquid wipe used for long navigation jumps.
const enter = (y, c) => `M0 100 L100 100 L100 ${y} Q50 ${c} 0 ${y} Z`
const leave = (y, c) => `M0 0 L100 0 L100 ${y} Q50 ${c} 0 ${y} Z`

export default function PageWipe() {
  const root = useRef()
  const path = useRef()
  const mark = useRef()
  useEffect(() => {
    registerWipe((midway) => {
      sound.whoosh()
      const p = { y: 100, c: 100 }
      const draw = (fn) => () => path.current.setAttribute('d', fn(p.y, p.c))
      const tl = gsap.timeline({ onStart: () => (root.current.style.visibility = 'visible'), onComplete: () => (root.current.style.visibility = 'hidden') })
      tl.to(p, { y: 0, c: -20, duration: 0.65, ease: 'power3.in', onUpdate: draw(enter) })
        .fromTo(mark.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35 }, 0.45)
        .add(() => {
          midway()
          p.y = 100
          p.c = 100
          path.current.setAttribute('d', leave(100, 100))
        })
        .to(mark.current, { opacity: 0, duration: 0.25 }, '+=0.15')
        .to(p, { y: 0, c: 0, duration: 0.75, ease: 'power3.inOut', onUpdate: draw(leave) }, '<')
    })
    return () => registerWipe(null)
  }, [])
  return (
    <div ref={root} className="pointer-events-none fixed inset-0 z-[150]" style={{ visibility: 'hidden' }} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path ref={path} d={enter(100, 100)} fill="#193D2D" />
      </svg>
      <div ref={mark} className="absolute inset-0 grid place-items-center opacity-0">
        <div className="relative text-ivory">
          <Logo light />
        </div>
      </div>
    </div>
  )
}
