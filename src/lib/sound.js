// Original, fully generated ambient sound (Web Audio — no audio files).
// OFF by default; only starts after the visitor turns it on.
let ctx = null
let master = null
let enabled = false
const subs = new Set()
const notify = () => subs.forEach((f) => f(enabled))

function noiseBuffer(seconds = 4, brown = true) {
  const len = ctx.sampleRate * seconds
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  let last = 0
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1
    if (brown) {
      last = (last + 0.02 * w) / 1.02
      d[i] = last * 3.5
    } else d[i] = w
  }
  return buf
}

function lfo(rate, depth, target) {
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.frequency.value = rate
  g.gain.value = depth
  o.connect(g).connect(target)
  o.start()
}

function build() {
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)

  // gentle wind: brown noise through a slowly breathing low-pass
  const wind = ctx.createBufferSource()
  wind.buffer = noiseBuffer(6, true)
  wind.loop = true
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 420
  lfo(0.07, 260, lp.frequency)
  const wg = ctx.createGain()
  wg.gain.value = 0.32
  lfo(0.11, 0.12, wg.gain)
  wind.connect(lp).connect(wg).connect(master)
  wind.start()

  // botanical rustle: airy band-passed white noise, very quiet
  const leaves = ctx.createBufferSource()
  leaves.buffer = noiseBuffer(3, false)
  leaves.loop = true
  const bp = ctx.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.value = 2600
  bp.Q.value = 0.8
  const lg = ctx.createGain()
  lg.gain.value = 0.018
  lfo(0.23, 0.014, lg.gain)
  leaves.connect(bp).connect(lg).connect(master)
  leaves.start()
}

export const sound = {
  get on() {
    return enabled
  },
  subscribe(fn) {
    subs.add(fn)
    return () => subs.delete(fn)
  },
  async toggle() {
    if (!ctx) build()
    enabled = !enabled
    const t = ctx.currentTime
    master.gain.cancelScheduledValues(t)
    master.gain.setValueAtTime(master.gain.value, t)
    if (enabled) {
      await ctx.resume()
      master.gain.linearRampToValueAtTime(0.55, t + 1.2)
    } else {
      master.gain.linearRampToValueAtTime(0, t + 0.5)
    }
    notify()
  },
  // soft interaction tick
  blip(freq = 620) {
    if (!enabled) return
    const t = ctx.currentTime
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(freq, t)
    o.frequency.exponentialRampToValueAtTime(freq * 1.5, t + 0.12)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.06, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28)
    o.connect(g).connect(master)
    o.start(t)
    o.stop(t + 0.3)
  },
  // airy transition whoosh
  whoosh() {
    if (!enabled) return
    const t = ctx.currentTime
    const s = ctx.createBufferSource()
    s.buffer = noiseBuffer(1.2, false)
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.Q.value = 1.2
    f.frequency.setValueAtTime(300, t)
    f.frequency.exponentialRampToValueAtTime(2400, t + 0.6)
    f.frequency.exponentialRampToValueAtTime(500, t + 1.1)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.12, t + 0.35)
    g.gain.linearRampToValueAtTime(0, t + 1.1)
    s.connect(f).connect(g).connect(master)
    s.start(t)
  },
}
