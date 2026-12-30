import { scene } from '../store/scene'
import { sound } from './sound'

// Global pointer tracking (normalised -1..1), used by 3D parallax & shaders.
// Magnetic buttons and interaction sounds via event delegation.
export function initMotion() {
  const fine = window.matchMedia('(pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onMove = (e) => {
    scene.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    scene.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    if (!fine || reduced) return
    const el = e.target.closest?.('[data-magnetic], .btn')
    if (magnet && magnet !== el) release(magnet)
    if (el) {
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.28
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.36
      el.style.transition = 'translate .25s cubic-bezier(.22,1,.36,1)'
      el.style.translate = `${dx}px ${dy}px`
      magnet = el
    }
  }
  let magnet = null
  const release = (el) => {
    el.style.transition = 'translate .6s cubic-bezier(.22,1,.36,1)'
    el.style.translate = '0px 0px'
    magnet = null
  }
  const onClick = (e) => {
    if (e.target.closest?.('button, a')) sound.blip()
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('click', onClick)
  return () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('click', onClick)
  }
}
