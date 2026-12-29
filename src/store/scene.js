// Tiny shared mutable store between DOM sections (GSAP) and the
// lazily-loaded 3D experience. Values are read inside useFrame, so
// updating them never triggers React re-renders.
const listeners = new Set()

export const scene = {
  refs: {}, // DOM elements the 3D views track
  intro: 0, // 0..1 cinematic intro timeline
  introDone: false,
  hero: 0, // 0..1 hero scroll-out progress
  tunnel: 0, // 0..1 botanical tunnel progress
  film: 0, // 0..1 product film progress
  packJars: 2,
  moment: 0,
  momentP: 0, // 0..6 scroll position through the moments
  benefit: 0, // 0..4 position through the benefits chapters
  mouse: { x: 0, y: 0 }, // normalised pointer
  ingAnchor: null, // screen position of the focused ingredient
  ingredient: 'satpodina',
  ready: false,
  mobile: typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  reduced: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
}

const trackers = {}
// Stable ref callbacks so re-renders don't re-register views.
export const setTrack = (name) =>
  (trackers[name] ||= (el) => {
    if (el && scene.refs[name]?.current !== el) {
      scene.refs[name] = { current: el }
      emit()
    }
  })

export const emit = () => listeners.forEach((l) => l())
export const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
