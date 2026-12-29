import * as THREE from 'three'

const cache = {}

function canvasTex(key, w, h, draw) {
  if (cache[key]) return cache[key]
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  cache[key] = t
  return t
}

// Leaf texture with midrib + side veins
export const leafTexture = (kind) => {
  const pal = {
    mint: ['#4f9a3c', '#2f7a2a', '#a9d98a'],
    eucalyptus: ['#7fa395', '#58806f', '#c9dccf'],
    bay: ['#5d7f3a', '#3f6224', '#b7cf8b'],
    grass: ['#9cbf4f', '#6f9a33', '#d9eaa0'],
  }[kind]
  return canvasTex('leaf-' + kind, 256, 512, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, w, 0)
    grd.addColorStop(0, pal[1])
    grd.addColorStop(0.5, pal[0])
    grd.addColorStop(1, pal[1])
    g.fillStyle = grd
    g.fillRect(0, 0, w, h)
    // subtle mottling
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(255,255,255,${Math.random() * 0.035})`
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2)
    }
    g.strokeStyle = pal[2]
    g.globalAlpha = 0.85
    g.lineWidth = kind === 'grass' ? 3 : 5
    g.beginPath()
    g.moveTo(w / 2, h)
    g.lineTo(w / 2, 0)
    g.stroke()
    if (kind !== 'grass') {
      g.lineWidth = 2
      g.globalAlpha = 0.5
      for (let y = h * 0.92; y > h * 0.06; y -= kind === 'mint' ? 46 : 38) {
        g.beginPath()
        g.moveTo(w / 2, y)
        g.quadraticCurveTo(w * 0.3, y - 30, w * 0.02, y - 70)
        g.moveTo(w / 2, y)
        g.quadraticCurveTo(w * 0.7, y - 30, w * 0.98, y - 70)
        g.stroke()
      }
    } else {
      g.lineWidth = 1.5
      g.globalAlpha = 0.35
      for (const x of [0.2, 0.35, 0.65, 0.8]) {
        g.beginPath()
        g.moveTo(w * x, h)
        g.lineTo(w * x, 0)
        g.stroke()
      }
    }
  })
}

export const softTexture = () =>
  canvasTex('soft', 128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2)
    r.addColorStop(0, 'rgba(255,255,255,1)')
    r.addColorStop(0.4, 'rgba(255,255,255,0.45)')
    r.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = r
    g.fillRect(0, 0, w, w)
  })

export const shadowTexture = () =>
  canvasTex('shadow', 128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2)
    r.addColorStop(0, 'rgba(20,45,30,0.55)')
    r.addColorStop(0.55, 'rgba(20,45,30,0.18)')
    r.addColorStop(1, 'rgba(20,45,30,0)')
    g.fillStyle = r
    g.fillRect(0, 0, w, w)
  })

// Back label: drawn procedurally so the jar reads well from every angle
export const backLabelTexture = () =>
  canvasTex('backlabel', 1024, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h)
    bg.addColorStop(0, '#fbe84a')
    bg.addColorStop(1, '#f1cf12')
    g.fillStyle = bg
    g.fillRect(0, 0, w, h)
    const leaf = (x, y, r, s, c) => {
      g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s)
      g.fillStyle = c
      g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(34, -36, 34, 30, 0, 60); g.bezierCurveTo(-34, 30, -34, -36, 0, -60); g.fill()
      g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -54); g.lineTo(0, 58); g.stroke()
      g.restore()
    }
    ;[[60,90,-0.6,1,'#3f9a35'],[120,400,0.5,0.9,'#2f8a2c'],[960,120,0.7,1,'#3f9a35'],[900,420,-0.5,0.85,'#2f8a2c'],[300,70,1.2,0.5,'#57ad3f'],[720,460,-1.1,0.55,'#57ad3f']].forEach((a) => leaf(...a))
    g.textAlign = 'center'
    g.font = '900 150px Arial Black, Arial, sans-serif'
    g.lineJoin = 'round'
    g.lineWidth = 26; g.strokeStyle = '#ffffff'; g.strokeText('INHALE', w / 2, 270)
    g.fillStyle = '#1f6b2a'; g.fillText('INHALE', w / 2, 270)
    g.fillStyle = '#1f6b2a'
    const pw = 440, ph = 70
    g.beginPath(); g.roundRect(w / 2 - pw / 2, 300, pw, ph, 35); g.fill()
    g.fillStyle = '#ffffff'; g.font = 'italic 700 46px Arial, sans-serif'; g.fillText('Herbal Inhaler', w / 2, 350)
    g.fillStyle = '#1f6b2a'; g.fillRect(0, h - 40, w, 40)
  })
