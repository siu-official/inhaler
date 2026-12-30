import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { View, PerspectiveCamera, Environment, Lightformer, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import Inhaler from './Inhaler'
import { scene, subscribe, emit } from '../store/scene'
import { INGREDIENTS, MOMENTS } from '../config/site'
import { Leaf, FloatingLeaf, SoftShadow, MintSprig, Clove, SeedCluster, CrystalCluster, OilDrop, Grass, leafGeometry } from './Botanicals'
import { leafTexture } from './textures'
import { ParticleField, Fog, LightBeam, GlowCore } from './shaders'

const ss = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const lerp = (a, b, t) => a + (b - a) * t
const damp = THREE.MathUtils.damp

function Lightforms() {
  return (
    <Environment resolution={128} frames={1}>
      <Lightformer form="rect" intensity={2.4} position={[0, 5, 2]} scale={[8, 3, 1]} rotation-x={Math.PI / 2} />
      <Lightformer form="rect" intensity={1.6} position={[-5, 1, 2]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
      <Lightformer form="rect" intensity={1.2} color="#e6f5d8" position={[5, 1, 1]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
      <Lightformer form="ring" intensity={0.8} position={[0, 0, -6]} scale={4} />
    </Environment>
  )
}

function Studio({ warm = false }) {
  return (
    <>
      <ambientLight intensity={0.55} color={warm ? '#fff2dc' : '#ffffff'} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color={warm ? '#ffe6c2' : '#ffffff'} />
      <directionalLight position={[-5, 3, -4]} intensity={1.3} color="#dff5d0" />
      <Lightforms />
    </>
  )
}

// Point a beam (cylinder, narrow end up) from `from` toward `to`
const DOWN = new THREE.Vector3(0, -1, 0)
function aim(group, from, to) {
  group.position.copy(from)
  const dir = to.clone().sub(from).normalize()
  group.quaternion.setFromUnitVectors(DOWN, dir)
}

/* ═════════════ 01 · INTRO + HERO ═════════════ */
const HERO_LEAVES = [
  ['mint', [-2.4, 1.4, 0.6], 0.5],
  ['eucalyptus', [2.3, 0.8, -0.4], 0.5],
  ['mint', [1.9, -1.5, 1], 0.42],
  ['bay', [-1.8, -1.6, 0.2], 0.4],
  ['mint', [0.4, 2.4, -1.2], 0.36],
]

function HeroScene() {
  const cam = useRef()
  const prod = useRef()
  const key = useRef()
  const rim = useRef()
  const beamG = useRef()
  const st = useRef({ parts: { gather: 0, opacity: 0, wave: 0 }, core: { v: 0 }, beam: { v: 0 }, fog: { v: 1 }, rot: -0.6, mx: 0, my: 0 }).current
  const { scene: s3, size } = useThree()
  const from = useMemo(() => new THREE.Vector3(), [])
  const to = useMemo(() => new THREE.Vector3(0, 0, 0), [])

  useFrame(({ clock }, dt) => {
    const i = scene.introDone ? Math.max(scene.intro, 1) : scene.intro
    const h = scene.hero
    const t = clock.elapsedTime
    const narrow = size.width < 1024
    // timeline: spark → particles gather → light beam → product emerges → settle
    st.core.v = ss(0.0, 0.08, i) * (1 - ss(0.42, 0.6, i)) * 1.3
    st.parts.gather = ss(0.08, 0.4, i) * (1 - ss(0.6, 0.85, i) * 0.72)
    st.parts.opacity = ss(0.03, 0.25, i) * (narrow ? 0.7 : 0.85) * (1 - h * 0.6)
    st.beam.v = ss(0.22, 0.42, i) * (1 - ss(0.7, 0.95, i) * 0.6) * (1 - h)
    const lv = ss(0.38, 0.75, i)
    st.fog.v = 1 - lv * 0.55
    s3.environmentIntensity = 0.06 + lv * 0.9
    key.current.intensity = lv * 60
    rim.current.intensity = lv * 1.6
    // beam sweeps across, then rests as a soft rim from upper-left
    from.set(lerp(5, -3.4, ss(0.22, 0.6, i)), 5.2, -1.5)
    aim(beamG.current, from, to)
    // camera dolly + mouse parallax
    st.mx = damp(st.mx, scene.mouse.x * 0.55, 3, dt)
    st.my = damp(st.my, scene.mouse.y * 0.35, 3, dt)
    const z0 = narrow ? 15 : 13
    cam.current.position.set(st.mx, 0.15 + st.my + h * 0.8, lerp(24, z0, ss(0.05, 0.92, i)) + h * 2.5)
    cam.current.lookAt(0, h * 0.5, 0)
    // product
    if (!scene.reduced) st.rot += dt * 0.22
    prod.current.rotation.set(0.08 + st.my * 0.1, st.rot + h * Math.PI * 1.1, -0.05)
    prod.current.position.y = lerp(-0.4, 0, ss(0.4, 0.85, i)) + Math.sin(t * 0.9) * 0.07 - h * 0.4 - (narrow ? 0.55 : 0)
    prod.current.scale.setScalar(lerp(0.7, 1, ss(0.4, 0.9, i)) * (narrow ? 0.8 : 0.92))
  })

  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={[0, 0, 24]} fov={30} />
      <ambientLight intensity={0.12} color="#cfe8c8" />
      <spotLight ref={key} position={[3, 6, 6]} angle={0.42} penumbra={0.9} decay={2} intensity={0} color="#fff4e2" />
      <directionalLight ref={rim} position={[-4, 2, -5]} color="#DCE6D6" intensity={0} />
      <Lightforms />
      <Fog position={[0, 0, -4]} scale={[26, 14, 1]} color="#78977B" density={0.55} seed={1.3} />
      <group ref={prod}>
        <Inhaler droplets />
      </group>
      <ParticleField count={scene.mobile ? 900 : 2600} spread={18} depth={0.5} state={st.parts} color="#DCE6D6" color2="#F5F3EB" size={scene.mobile ? 1.1 : 0.9} shell={2.1} />
      <GlowCore state={st.core} />
      <group ref={beamG}>
        <LightBeam length={13} radius={2.4} state={st.beam} intensity={0.32} position={[0, -6.5, 0]} />
      </group>
      <Fog position={[0, -1.8, 2]} scale={[16, 5, 1]} color="#DCE6D6" density={0.28} state={st.fog} seed={4.2} />
    </>
  )
}

/* ═════════════ 02 · BOTANICAL TUNNEL ═════════════ */
const TUNNEL_COLORS = ['#193D2D', '#78977B', '#DCE6D6', '#F5F3EB'].map((c) => new THREE.Color(c))
export const tunnelColor = (p, out = new THREE.Color()) => {
  const f = Math.min(0.9999, Math.max(0, p)) * (TUNNEL_COLORS.length - 1)
  const i = Math.floor(f)
  return out.copy(TUNNEL_COLORS[i]).lerp(TUNNEL_COLORS[i + 1], f - i)
}
const TUNNEL_LEN = 64

function LeafSwarm({ kind, count }) {
  const ref = useRef()
  const geo = useMemo(() => leafGeometry(kind), [kind])
  const map = useMemo(() => leafTexture(kind), [kind])
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const a = Math.random() * Math.PI * 2
        const r = 1.9 + Math.random() * 2.2
        return { a, r, z: -Math.random() * TUNNEL_LEN + 4, s: 0.45 + Math.random() * 0.6, rx: Math.random() * 6, ry: Math.random() * 6, sp: 0.2 + Math.random() * 0.5 }
      }),
    [count],
  )
  const m = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    data.forEach((d, i) => {
      const a = d.a + t * 0.05 * d.sp + scene.tunnel * 1.4
      m.position.set(Math.cos(a) * d.r, Math.sin(a) * d.r, d.z)
      m.rotation.set(d.rx + t * d.sp, d.ry + t * d.sp * 0.7, a)
      m.scale.setScalar(d.s)
      m.updateMatrix()
      ref.current.setMatrixAt(i, m.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[geo, null, count]} frustumCulled={false}>
      <meshStandardMaterial map={map} side={THREE.DoubleSide} roughness={0.55} />
    </instancedMesh>
  )
}

function TunnelScene() {
  const { size } = useThree()
  const cam = useRef()
  const prod = useRef()
  const fog = useRef()
  const st = useRef({ mx: 0, my: 0, parts: { opacity: 0.8 } }).current
  useFrame((_, dt) => {
    const p = scene.tunnel
    const e = p * p * (3 - 2 * p)
    const z = lerp(6, -TUNNEL_LEN + 14, e)
    st.mx = damp(st.mx, scene.mouse.x * 0.4, 3, dt)
    st.my = damp(st.my, scene.mouse.y * 0.3, 3, dt)
    cam.current.position.set(Math.sin(p * 6) * 0.35 + st.mx, Math.cos(p * 5) * 0.25 + st.my, z)
    cam.current.lookAt(Math.sin(p * 6 + 0.6) * 0.3, 0, z - 10)
    cam.current.rotateZ(Math.sin(p * 3.2) * 0.12)
    // the inhaler travels ahead of the camera through the tunnel
    prod.current.position.set(Math.sin(p * 7) * 0.9, Math.cos(p * 5) * 0.45 - 0.1, z - 7)
    prod.current.rotation.set(Math.sin(p * 5) * 0.3, p * Math.PI * 4, Math.sin(p * 4) * 0.15)
    tunnelColor(p, fog.current.color)
  })
  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={[0, 0, 6]} fov={48} />
      <fog ref={fog} attach="fog" args={['#193D2D', 4, 24]} />
      <Studio />
      <group ref={prod} scale={size.width < 1024 ? 0.38 : 0.62}>
        <Inhaler />
      </group>
      <LeafSwarm kind="mint" count={scene.mobile ? 50 : 120} />
      <LeafSwarm kind="eucalyptus" count={scene.mobile ? 30 : 80} />
      <ParticleField layout="tunnel" count={scene.mobile ? 700 : 1800} spread={TUNNEL_LEN} state={st.parts} color="#F5F3EB" color2="#DCE6D6" size={1.2} />
    </>
  )
}

/* ═════════════ 03 · BENEFITS — five studio set-ups ═════════════ */
// per-environment lighting rigs (blended by scroll)
const RIGS = [
  { key: '#ffffff', keyI: 70, rim: '#DCE6D6', rimI: 1.0, amb: 0.55, env: 1.0, shadow: 0.55, keyPos: [3, 6, 6] }, // 01 ivory
  { key: '#e8f4ee', keyI: 55, rim: '#9fd0b0', rimI: 2.6, amb: 0.18, env: 0.45, shadow: 0.8, keyPos: [2, 7, 5] }, // 02 forest mist
  { key: '#f2f7ef', keyI: 60, rim: '#DCE6D6', rimI: 2.2, amb: 0.2, env: 0.55, shadow: 0.85, keyPos: [0, 7, 5] }, // 03 sage/charcoal
  { key: '#ffd8a6', keyI: 85, rim: '#ffe7c6', rimI: 1.2, amb: 0.6, env: 1.0, shadow: 0.5, keyPos: [-5, 4, 5] }, // 04 sunrise
  { key: '#dfe9ff', keyI: 50, rim: '#ffdcb4', rimI: 2.0, amb: 0.2, env: 0.5, shadow: 0.8, keyPos: [4, 5, 4] }, // 05 dusk travel
].map((r) => ({ ...r, keyC: new THREE.Color(r.key), rimC: new THREE.Color(r.rim) }))

function Streaks({ state, count = 28 }) {
  const ref = useRef()
  const data = useMemo(() => Array.from({ length: count }, () => ({ x: Math.random() * 16 - 8, y: Math.random() * 5 - 2.2, z: -2 - Math.random() * 5, sp: 3 + Math.random() * 5, l: 0.6 + Math.random() * 1.6 })), [count])
  const m = useMemo(() => new THREE.Object3D(), [])
  useFrame((_, dt) => {
    data.forEach((d, i) => {
      d.x -= dt * d.sp
      if (d.x < -9) d.x = 9
      m.position.set(d.x, d.y, d.z)
      m.scale.set(d.l, 0.006, 1)
      m.updateMatrix()
      ref.current.setMatrixAt(i, m.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.material.opacity = state.v * 0.22
  })
  return (
    <instancedMesh ref={ref} args={[null, null, count]} frustumCulled={false}>
      <planeGeometry />
      <meshBasicMaterial color="#f3ead8" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  )
}

function BenefitsScene() {
  const cam = useRef()
  const prod = useRef()
  const key = useRef()
  const rim = useRef()
  const amb = useRef()
  const shadow = useRef()
  const euca = useRef()
  const st = useRef({ rot: -0.4, mist: { v: 0 }, parts: { opacity: 0, gather: 0 }, streak: { v: 0 }, kc: new THREE.Color(), rc: new THREE.Color() }).current
  const { size, scene: s3 } = useThree()
  useFrame(({ clock }, dt) => {
    const P = scene.benefit
    const t = clock.elapsedTime
    const narrow = size.width < 1024
    // blend lighting rigs
    const ws = RIGS.map((_, i) => Math.max(0, 1 - Math.abs(P - i)))
    const sum = ws.reduce((a, b) => a + b, 0) || 1
    let keyI = 0, rimI = 0, ambI = 0, env = 0, sh = 0
    const kp = [0, 0, 0]
    st.kc.setRGB(0, 0, 0)
    st.rc.setRGB(0, 0, 0)
    RIGS.forEach((r, i) => {
      const w = ws[i] / sum
      keyI += r.keyI * w
      rimI += r.rimI * w
      ambI += r.amb * w
      env += r.env * w
      sh += r.shadow * w
      kp[0] += r.keyPos[0] * w
      kp[1] += r.keyPos[1] * w
      kp[2] += r.keyPos[2] * w
      st.kc.r += r.keyC.r * w; st.kc.g += r.keyC.g * w; st.kc.b += r.keyC.b * w
      st.rc.r += r.rimC.r * w; st.rc.g += r.rimC.g * w; st.rc.b += r.rimC.b * w
    })
    key.current.intensity = keyI
    key.current.color.copy(st.kc)
    key.current.position.set(...kp)
    rim.current.intensity = rimI
    rim.current.color.copy(st.rc)
    amb.current.intensity = ambI
    s3.environmentIntensity = env
    const sm = shadow.current?.children?.[0]?.material
    if (sm) sm.opacity = sh * 0.9
    // product: slow turntable + scroll-driven camera dolly within each chapter
    if (!scene.reduced) st.rot += dt * 0.18
    const local = P - Math.round(P) // -0.5..0.5 inside a chapter
    const travel = ws[4] / sum
    prod.current.rotation.set(0.04, st.rot + P * 0.9, travel * Math.sin(t * 2.4) * 0.03)
    const py = (narrow ? 0.6 : 0.2) + Math.sin(t * 0.8) * 0.04 + travel * Math.sin(t * 5) * 0.02
    const sc = narrow ? 0.72 : 0.9
    prod.current.position.y = py
    prod.current.scale.setScalar(sc)
    if (shadow.current) shadow.current.position.y = py - 1.33 * sc - 0.22
    cam.current.position.set(local * 0.9 + scene.mouse.x * 0.25, 2.1 + local * 0.25 + scene.mouse.y * 0.15, (narrow ? 14 : 12.6) - Math.abs(local) * 0.8)
    cam.current.lookAt(0, narrow ? 0.45 : -0.05, 0)
    // atmospheres
    st.mist.v = ws[1] / sum
    euca.current.scale.setScalar(Math.max(0.001, ws[1] / sum))
    euca.current.children.forEach((g, i) => {
      g.rotation.z = Math.sin(t * 0.3 + i) * 0.3 + i
      g.position.y = Math.sin(t * 0.4 + i * 2) * 0.2 + (i - 1) * 0.9
    })
    st.parts.opacity = (ws[2] / sum) * 0.75
    st.streak.v = ws[4] / sum
  })
  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={[0, 0.45, 10.6]} fov={28} />
      <ambientLight ref={amb} intensity={0.5} />
      <spotLight ref={key} position={[3, 6, 6]} angle={0.5} penumbra={0.9} decay={2} intensity={60} />
      <directionalLight ref={rim} position={[-4, 3, -5]} intensity={1} />
      <directionalLight position={[0, -2, 4]} intensity={0.25} />
      <Lightforms />
      <group ref={prod}>
        <Inhaler />
      </group>
      <ContactShadows ref={shadow} position={[0, -1.72, 0]} scale={7} blur={2.6} far={3.2} resolution={512} opacity={0.6} color="#0b1a12" />
      {/* 02 · mist + eucalyptus behind the product */}
      <group ref={euca} position={[0, 0.4, -3]}>
        {[-2.6, 2.4, -1.4].map((x, i) => (
          <group key={i} position={[x, 0, -i * 0.6]}>
            <Leaf kind="eucalyptus" scale={0.9} />
          </group>
        ))}
      </group>
      <Fog position={[0, -0.6, -2]} scale={[14, 6, 1]} color="#DCE6D6" density={0.55} state={st.mist} seed={2.1} />
      <Fog position={[0, -1.4, 1.5]} scale={[12, 3, 1]} color="#ffffff" density={0.35} state={st.mist} seed={5.4} />
      {/* 03 · subtle light particles */}
      <ParticleField count={scene.mobile ? 400 : 900} spread={11} depth={0.6} state={st.parts} color="#DCE6D6" color2="#ffffff" size={0.7} />
      {/* 05 · passing light streaks */}
      <Streaks state={st.streak} count={scene.mobile ? 16 : 30} />
    </>
  )
}

/* ═════════════ 04 · INGREDIENT LAB (orbital) ═════════════ */
const ING_EL = {
  satpodina: <MintSprig scale={1.2} />,
  bhimsaini: <CrystalCluster tint="#efe8d4" scale={1.4} />,
  eucalyptus: (
    <group>
      <Leaf kind="eucalyptus" scale={0.75} rotation={[0, 0, 0.5]} />
      <OilDrop position={[0.32, -0.32, 0.2]} scale={0.75} />
    </group>
  ),
  camphor: <CrystalCluster tint="#fbfbf7" scale={1.25} />,
  lemongrass: <Grass scale={0.55} rotation={[0, 0, -0.3]} />,
  lavang: (
    <group>
      <Clove scale={1.2} rotation={[0, 0, 0.6]} />
      <Clove scale={1} position={[0.28, 0.05, -0.1]} rotation={[0.4, 0, -0.5]} />
    </group>
  ),
  coriander: <SeedCluster count={12} scale={1.4} />,
  tejpatta: <Leaf kind="bay" scale={0.9} rotation={[0.3, 0, 1.2]} />,
}
const ING_KEYS = INGREDIENTS.filter((i) => ING_EL[i.key]).map((i) => i.key)

function IngredientsScene() {
  const cam = useRef()
  const refs = useRef({})
  const st = useRef({ phi: 0, core: { gather: 1, opacity: 0.9 } }).current
  const { size } = useThree()
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock, camera }, dt) => {
    const t = clock.elapsedTime
    const narrow = size.width < 1024
    const R = narrow ? 1.75 : 2.35
    const ai = ING_KEYS.indexOf(scene.ingredient)
    const n = ING_KEYS.length
    if (ai >= 0) {
      let target = -(ai / n) * Math.PI * 2
      let d = ((target - st.phi + Math.PI) % (Math.PI * 2)) - Math.PI
      if (d < -Math.PI) d += Math.PI * 2
      st.phi += d * Math.min(1, dt * 3.2)
    } else st.phi += dt * 0.15
    ING_KEYS.forEach((k, i) => {
      const g = refs.current[k]
      if (!g) return
      const a = (i / n) * Math.PI * 2 + st.phi
      const on = k === scene.ingredient
      g.position.set(Math.sin(a) * R, Math.sin(t * 0.8 + i) * 0.1 + (on ? 0.15 : -0.05), Math.cos(a) * R)
      const s = damp(g.scale.x, on ? 2 : scene.ingredient === 'excipients' ? 1.25 : 1.05, 6, dt)
      g.scale.setScalar(s)
      g.rotation.y += dt * (on ? 0.8 : 0.2)
    })
    // camera orbits gently
    cam.current.position.set(Math.sin(t * 0.12) * 0.8 + scene.mouse.x * 0.4, 1.4 + scene.mouse.y * 0.3, narrow ? 8.6 : 7)
    cam.current.lookAt(0, -0.1, 0)
    // screen-space anchor for the DOM connector line
    const el = scene.refs.ingredients?.current
    const g = refs.current[scene.ingredient]
    if (el && g) {
      g.getWorldPosition(v).project(camera)
      const r = el.getBoundingClientRect()
      scene.ingAnchor = { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height }
    }
  })
  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={[0, 1.5, 8.2]} fov={32} />
      <Studio />
      {ING_KEYS.map((k) => (
        <group key={k} ref={(el) => (refs.current[k] = el)}>
          {ING_EL[k]}
        </group>
      ))}
      <ParticleField count={scene.mobile ? 300 : 700} spread={3} state={st.core} shell={0.55} color="#DCE6D6" color2="#ffffff" size={0.9} />
      <ParticleField count={scene.mobile ? 120 : 260} spread={8} depth={0.6} color="#78977B" color2="#78977B" size={0.7} state={{ opacity: 0.5 }} />
    </>
  )
}

/* ═════════════ 05 · PRODUCT FILM (exterior only) ═════════════ */
function BotanicalRing({ show, radius = 2.6 }) {
  const g = useRef()
  const items = useMemo(() => [<MintSprig key="m" />, <CrystalCluster key="k" tint="#f1eee2" />, <Leaf key="e" kind="eucalyptus" scale={0.7} />, <Grass key="l" scale={0.45} />, <Clove key="c" scale={1.1} />, <SeedCluster key="s" />, <Leaf key="b" kind="bay" scale={0.7} />, <OilDrop key="o" scale={0.9} />], [])
  useFrame(({ clock }) => {
    const v = show()
    g.current.scale.setScalar(Math.max(0.0001, v))
    g.current.rotation.y = clock.elapsedTime * 0.25
    g.current.children.forEach((c, i) => {
      c.rotation.y = clock.elapsedTime * 0.5 + i
      c.position.y = Math.sin(clock.elapsedTime * 0.9 + i * 1.7) * 0.25 + (i % 2 ? 0.45 : -0.35)
    })
  })
  return (
    <group rotation={[0.3, 0, 0]}>
      <group ref={g}>
        {items.map((el, i) => {
          const a = (i / items.length) * Math.PI * 2
          return (
            <group key={i} position={[Math.cos(a) * radius, 0, Math.sin(a) * radius]}>
              {el}
            </group>
          )
        })}
      </group>
    </group>
  )
}

function FilmScene() {
  const cam = useRef()
  const prod = useRef()
  const key = useRef()
  const fill = useRef()
  const beamG = useRef()
  const shadow = useRef()
  const st = useRef({ cap: { explode: 0 }, beam: { v: 0 }, parts: { opacity: 0, gather: 0.25 } }).current
  const { scene: s3, size } = useThree()
  const from = useMemo(() => new THREE.Vector3(), [])
  const to = useMemo(() => new THREE.Vector3(0, 0.3, 0), [])
  useFrame(() => {
    const p = scene.film
    const narrow = size.width < 1024
    const lv = ss(0.0, 0.1, p) // S1 emerge from darkness
    const photo = ss(0.88, 0.98, p) // S8 clean photography environment
    key.current.intensity = lv * 55 + photo * 20
    fill.current.intensity = lv * 0.6 + photo * 1.4
    s3.environmentIntensity = 0.05 + lv * 0.7 + photo * 0.4
    // camera: S2 extreme close-up → S3 pull back → hold → S8 settle
    const close = ss(0.12, 0.24, p) * (1 - ss(0.26, 0.34, p))
    const zFar = narrow ? 13.5 : 10
    const z = lerp(lerp(16, zFar, ss(0, 0.12, p)), narrow ? 5 : 3.3, close)
    // S3 cap separates · S6 returns
    st.cap.explode = ss(0.33, 0.42, p) - ss(0.7, 0.8, p)
    const lift = st.cap.explode
    cam.current.position.set(lerp(0, 0.7, close), 0.2 + close * 0.1 + lift * 0.5, z + ss(0.3, 0.42, p) * 2.2 + photo * 2.6)
    cam.current.lookAt(lerp(0, 0.35, close), lerp(0.3, -0.1, close) + lift * 0.75 + photo * 1.1, 0)
    // S4 exterior rotation + light sweep · S7 settle
    prod.current.rotation.set(0.06, -0.6 + ss(0.12, 0.3, p) * 0.7 + ss(0.42, 0.56, p) * Math.PI * 2 + ss(0.8, 0.9, p) * Math.PI * 0.5 - 0.1, 0)
    prod.current.position.y = lerp(-0.3, 0, lv) + ss(0.32, 0.42, p) * 0.2 * (1 - ss(0.7, 0.8, p))
    st.beam.v = ss(0.42, 0.48, p) * (1 - ss(0.54, 0.6, p)) + lv * 0.25 * (1 - photo)
    from.set(lerp(-4, 4, ss(0.42, 0.58, p)), 5.5, 1)
    aim(beamG.current, from, to)
    st.parts.opacity = lv * 0.55 * (1 - photo)
    shadow.current.material.opacity = photo * 0.8
  })
  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={[0, 0.2, 16]} fov={30} />
      <ambientLight intensity={0.15} />
      <spotLight ref={key} position={[3, 6, 6]} angle={0.45} penumbra={0.85} intensity={0} color="#fff6e8" />
      <directionalLight ref={fill} position={[-5, 2, 3]} intensity={0} color="#e8f5dd" />
      <Lightforms />
      <group ref={prod}>
        <Inhaler state={st.cap} />
      </group>
      <mesh ref={shadow} position={[0, -1.85, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={3.6}>
        <planeGeometry />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} color="#000" alphaMap={useMemo(() => {
          const c = document.createElement('canvas')
          c.width = c.height = 64
          const g = c.getContext('2d')
          const r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
          r.addColorStop(0, '#666')
          r.addColorStop(1, '#000')
          g.fillStyle = r
          g.fillRect(0, 0, 64, 64)
          return new THREE.CanvasTexture(c)
        }, [])} />
      </mesh>
      <BotanicalRing show={() => ss(0.55, 0.62, scene.film) * (1 - ss(0.72, 0.8, scene.film))} />
      <group ref={beamG}>
        <LightBeam length={13} radius={2.6} state={st.beam} intensity={0.4} position={[0, -6.5, 0]} />
      </group>
      <ParticleField count={scene.mobile ? 500 : 1200} spread={12} depth={0.5} state={st.parts} color="#DCE6D6" color2="#F5F3EB" size={0.9} shell={2.6} />
    </>
  )
}

/* ═════════════ STUDIO PRODUCT SHOTS (Moments, Shop) ═════════════ */
const WARM = new THREE.Color('#ffe2bd')
const COOL = new THREE.Color('#ffffff')
// Scroll-driven camera orbit: each moment is a new angle on the product.
const M_ANGLES = [
  { az: -0.35, el: 0.18, d: 12.2, h: 0.0 }, // work — classic three-quarter
  { az: 0.55, el: 0.42, d: 11.0, h: 0.1 }, // study — high, looking down
  { az: 1.4, el: 0.08, d: 12.8, h: -0.1 }, // commute — low side profile
  { az: 2.3, el: 0.25, d: 11.6, h: 0.0 }, // travel
  { az: 3.1, el: 0.05, d: 10.6, h: -0.2 }, // gym — low, heroic
  { az: 3.9, el: 0.3, d: 12.4, h: 0.1 }, // late night
  { az: 4.9, el: 0.2, d: 11.8, h: 0.0 }, // social
]
function MomentsScene() {
  const cam = useRef()
  const prod = useRef()
  const key = useRef()
  const rim = useRef()
  const shadow = useRef()
  const st = useRef({ az: M_ANGLES[0].az, el: M_ANGLES[0].el, d: M_ANGLES[0].d, h: 0 }).current
  const { size, scene: s3 } = useThree()
  useFrame(({ clock }, dt) => {
    const P = Math.max(0, Math.min(M_ANGLES.length - 1, scene.momentP || 0))
    const i0 = Math.floor(P)
    const i1 = Math.min(M_ANGLES.length - 1, i0 + 1)
    const f = P - i0
    const e = f * f * (3 - 2 * f)
    const A = M_ANGLES[i0]
    const B = M_ANGLES[i1]
    // eased blend between angles, then damped for a camera-crane feel
    st.az = damp(st.az, lerp(A.az, B.az, e), 4, dt)
    st.el = damp(st.el, lerp(A.el, B.el, e), 4, dt)
    st.d = damp(st.d, lerp(A.d, B.d, e) * (size.width < 520 ? 1.15 : 1), 4, dt)
    st.h = damp(st.h, lerp(A.h, B.h, e), 4, dt)
    const t = clock.elapsedTime
    const az = st.az + Math.sin(t * 0.25) * 0.04 + scene.mouse.x * 0.08
    cam.current.position.set(Math.sin(az) * st.d * Math.cos(st.el), 0.3 + Math.sin(st.el) * st.d, Math.cos(az) * st.d * Math.cos(st.el))
    cam.current.lookAt(0, st.h, 0)
    prod.current.position.y = 0.2 + Math.sin(t * 0.9) * 0.04
    // light per moment
    const m = MOMENTS[scene.moment] || MOMENTS[0]
    const dark = !!m.dark
    const warm = m.key === 'study' || m.key === 'social'
    key.current.color.lerp(warm ? WARM : COOL, Math.min(1, dt * 3))
    key.current.intensity = damp(key.current.intensity, dark ? 75 : 60, 3, dt)
    // key light stays camera-relative (always lighting the visible face)
    key.current.position.set(Math.sin(az + 0.7) * 8, 6.5, Math.cos(az + 0.7) * 8)
    rim.current.position.set(Math.sin(az + Math.PI - 0.6) * 6, 3, Math.cos(az + Math.PI - 0.6) * 6)
    rim.current.intensity = damp(rim.current.intensity, dark ? 2.8 : 1.1, 3, dt)
    s3.environmentIntensity = damp(s3.environmentIntensity ?? 1, dark ? 0.45 : 1, 3, dt)
    const sm = shadow.current?.children?.[0]?.material
    if (sm) sm.opacity = damp(sm.opacity, dark ? 0.85 : 0.55, 3, dt)
  })
  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={[0, 2.4, 12.2]} fov={26} />
      <ambientLight intensity={0.45} />
      <spotLight ref={key} position={[3, 6, 6]} angle={0.5} penumbra={0.9} decay={2} intensity={60} />
      <directionalLight ref={rim} position={[-4, 3, -5]} color="#DCE6D6" intensity={1} />
      <Lightforms />
      <group ref={prod} position={[0, 0.2, 0]}>
        <Inhaler />
      </group>
      <ContactShadows ref={shadow} position={[0, -1.3, 0]} scale={6} blur={2.4} far={3} resolution={512} opacity={0.55} color="#0b1a12" />
    </>
  )
}

function ShopScene() {
  const shadow = useRef()
  const jars = useRef([])
  const group = useRef()
  const { size } = useThree()
  useFrame(({ clock }, dt) => {
    const n = scene.packJars || 1
    const t = clock.elapsedTime
    const gap = 1.62
    jars.current.forEach((g, i) => {
      if (!g) return
      const on = i < n
      const c = i - (n - 1) / 2
      g.position.x = damp(g.position.x, c * gap, 5, dt)
      g.position.z = damp(g.position.z, -Math.abs(c) * 0.55, 5, dt)
      g.position.y = damp(g.position.y, on ? 0 : -3.5, on ? 6 : 4, dt)
      g.scale.setScalar(damp(g.scale.x, on ? 1 : 0.001, 6, dt))
      g.rotation.y = -c * 0.32 + Math.sin(t * 0.4 + i) * 0.08 - 0.25
    })
    const fit = (size.width / size.height < 0.9 ? 0.62 : 1) / (1 + (n - 1) * 0.24)
    group.current.scale.setScalar(damp(group.current.scale.x, fit, 4, dt))
    if (shadow.current) shadow.current.position.y = -1.32 * group.current.scale.x - 0.08
    group.current.rotation.y = Math.sin(t * 0.25) * 0.08 + scene.mouse.x * 0.06
  })
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2.4, 11]} fov={26} onUpdate={(c) => c.lookAt(0, -0.1, 0)} />
      <ambientLight intensity={0.5} />
      <spotLight position={[3, 7, 7]} angle={0.55} penumbra={0.9} decay={2} intensity={80} />
      <directionalLight position={[-5, 3, -4]} color="#DCE6D6" intensity={1.1} />
      <Lightforms />
      <group ref={group}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} ref={(el) => (jars.current[i] = el)} scale={0.001}>
            <Inhaler />
          </group>
        ))}
      </group>
      <ContactShadows ref={shadow} position={[0, -1.32, 0]} scale={10} blur={2.4} far={3} resolution={512} opacity={0.5} color="#0b1a12" />
    </>
  )
}

function Ready() {
  const n = useRef(0)
  useFrame(() => {
    n.current++
    if (n.current === 3 && !scene.ready) {
      scene.ready = true
      emit()
    }
  })
  return null
}

const VIEWS = {
  hero: HeroScene,
  tunnel: TunnelScene,
  moments: MomentsScene,
  benefits: BenefitsScene,
  ingredients: IngredientsScene,
  film: FilmScene,
  shop: ShopScene,
}

export default function Experience() {
  const [, force] = useState(0)
  useEffect(() => subscribe(() => force((x) => x + 1)), [])
  const dpr = scene.mobile ? [1, 1.5] : [1, 1.75]
  return (
    <Canvas
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 1 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping
        gl.toneMappingExposure = 1
      }}
    >
      <Suspense fallback={null}>
        {Object.entries(VIEWS).map(([k, Comp], i) =>
          scene.refs[k] ? (
            <View key={k} track={scene.refs[k]} index={i + 1}>
              <Comp />
            </View>
          ) : null,
        )}
        <Ready />
      </Suspense>
    </Canvas>
  )
}
