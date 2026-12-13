import { useEffect, useRef } from 'react'

// Dot + trailing ring. Grows over interactive elements. Desktop only.
export default function Cursor() {
  const dot = useRef()
  const ring = useRef()
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    document.documentElement.classList.add('has-cursor')
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y,
      raf
    let hover = false
    const move = (e) => {
      x = e.clientX
      y = e.clientY
      const h = !!e.target.closest?.('a, button, [role=radio], [role=tab], [data-cursor]')
      if (h !== hover) {
        hover = h
        ring.current.dataset.hover = h ? '1' : ''
      }
      dot.current.style.opacity = ring.current.style.opacity = '1'
    }
    const leave = () => (dot.current.style.opacity = ring.current.style.opacity = '0')
    const down = () => (ring.current.dataset.down = '1')
    const up = () => (ring.current.dataset.down = '')
    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    loop()
    return () => {
      document.documentElement.classList.remove('has-cursor')
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] hidden mix-blend-difference [@media(pointer:fine)]:block">
      <div ref={dot} className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-white opacity-0" />
      <div
        ref={ring}
        className="absolute -left-5 -top-5 h-10 w-10 rounded-full border border-white opacity-0 transition-[width,height,margin,background-color] duration-300 data-[down='1']:scale-90 data-[hover='1']:-ml-3 data-[hover='1']:-mt-3 data-[hover='1']:h-16 data-[hover='1']:w-16 data-[hover='1']:bg-white/20"
      />
    </div>
  )
}
