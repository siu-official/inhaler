import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { leafTexture, softTexture, shadowTexture } from './textures'

const SHAPES = {
  mint: { W: 0.36, L: 0.9, p: 0.75, serr: 0.07 },
  eucalyptus: { W: 0.16, L: 1.25, p: 1.1, serr: 0, sickle: 0.18 },
  bay: { W: 0.22, L: 1.05, p: 0.9, serr: 0 },
  grass: { W: 0.05, L: 2.1, p: 0.35, serr: 0 },
}

const geoCache = {}
export function leafGeometry(kind) {
  if (geoCache[kind]) return geoCache[kind]
  const { W, L, p, serr, sickle = 0 } = SHAPES[kind]
  const N = 48
  const shape = new THREE.Shape()
  const hw = (t) => {
    let w = W * Math.pow(Math.sin(Math.PI * Math.min(1, t * (kind === 'mint' ? 1.08 : 1))), p)
    if (kind === 'mint') w *= 0.85 + 0.25 * (1 - t)
    if (serr) w *= 1 + serr * Math.sign(Math.sin(t * 64)) * Math.min(1, t * 3)
    return Math.max(0, w)
  }
  shape.moveTo(0, 0)
  for (let i = 1; i <= N; i++) {
    const t = i / N
    shape.lineTo(hw(t) + sickle * Math.sin(Math.PI * t) * L * 0.5, t * L)
  }
  for (let i = N - 1; i >= 0; i--) {
    const t = i / N
    shape.lineTo(-hw(t) + sickle * Math.sin(Math.PI * t) * L * 0.5, t * L)
  }
  const g = new THREE.ShapeGeometry(shape, 6)
  const pos = g.attributes.position
  const uv = g.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const v = y / L
    const cx = x - sickle * Math.sin(Math.PI * v) * L * 0.5
    uv.setXY(i, cx / (2 * W) + 0.5, v)
    // cup across width + arch along length
    const z = -Math.pow(cx / W, 2) * W * 0.35 + Math.sin(Math.PI * v) * L * 0.12
    pos.setXYZ(i, x, y - L / 2, z)
  }
  g.computeVertexNormals()
  geoCache[kind] = g
  return g
}

export function Leaf({ kind = 'mint', ...props }) {
  const geo = useMemo(() => leafGeometry(kind), [kind])
  const map = useMemo(() => leafTexture(kind), [kind])
  return (
    <mesh geometry={geo} {...props}>
      <meshStandardMaterial map={map} side={THREE.DoubleSide} roughness={0.55} />
    </mesh>
  )
}

// Mint sprig: a stem with a few leaves
export function MintSprig(props) {
  return (
    <group {...props}>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.012, 0.018, 0.9, 6]} />
        <meshStandardMaterial color="#4c7d2c" />
      </mesh>
      <Leaf kind="mint" position={[0.18, 0.15, 0]} rotation={[0.2, 0.4, -0.9]} scale={0.6} />
      <Leaf kind="mint" position={[-0.18, 0.05, 0]} rotation={[0.2, -0.4, 0.9]} scale={0.6} />
      <Leaf kind="mint" position={[0, 0.38, 0.02]} rotation={[0.25, 0, 0]} scale={0.5} />
    </group>
  )
}

export function Clove(props) {
  return (
    <group {...props}>
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.05, 0.025, 0.45, 8]} />
        <meshStandardMaterial color="#5b3420" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <sphereGeometry args={[0.08, 14, 14]} />
        <meshStandardMaterial color="#6e3d22" roughness={0.8} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.sin((i * Math.PI) / 2) * 0.07, 0.02, Math.cos((i * Math.PI) / 2) * 0.07]} rotation={[Math.cos((i * Math.PI) / 2) * 0.6, 0, -Math.sin((i * Math.PI) / 2) * 0.6]}>
          <coneGeometry args={[0.04, 0.13, 6]} />
          <meshStandardMaterial color="#4d2b18" roughness={0.85} />
        </mesh>
      ))}
    </group>
  )
}

export function Seed(props) {
  return (
    <mesh {...props}>
      <sphereGeometry args={[0.075, 12, 10]} />
      <meshStandardMaterial color="#b78b4f" roughness={0.75} />
    </mesh>
  )
}

export function SeedCluster({ count = 9, ...props }) {
  const pts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = i * 2.4
        const r = 0.08 * Math.sqrt(i + 1)
        return [Math.cos(a) * r, Math.sin(i * 1.7) * 0.06, Math.sin(a) * r]
      }),
    [count],
  )
  return (
    <group {...props}>
      {pts.map((p, i) => (
        <Seed key={i} position={p} />
      ))}
    </group>
  )
}

export function Crystal({ tint = '#f4f3ec', ...props }) {
  return (
    <mesh {...props}>
      <dodecahedronGeometry args={[0.14, 0]} />
      <meshPhysicalMaterial color={tint} roughness={0.12} clearcoat={1} transparent opacity={0.92} ior={1.4} specularIntensity={1} />
    </mesh>
  )
}

export function CrystalCluster({ tint, ...props }) {
  return (
    <group {...props}>
      <Crystal tint={tint} />
      <Crystal tint={tint} position={[0.17, -0.05, 0.04]} scale={0.7} rotation={[0.6, 0.3, 0]} />
      <Crystal tint={tint} position={[-0.13, -0.07, 0.08]} scale={0.6} rotation={[0.2, 1, 0.4]} />
    </group>
  )
}

export function OilDrop(props) {
  const geo = useMemo(() => {
    const pts = []
    for (let i = 0; i <= 24; i++) {
      const t = i / 24
      const a = Math.PI * t
      const r = Math.sin(a) * (0.5 + 0.5 * t) * 0.22
      pts.push(new THREE.Vector2(r, -Math.cos(a) * 0.26 - t * t * 0.18))
    }
    return new THREE.LatheGeometry(pts, 40)
  }, [])
  return (
    <mesh geometry={geo} rotation={[Math.PI, 0, 0]} {...props}>
      <meshPhysicalMaterial color="#d8c45e" roughness={0.04} clearcoat={1} transparent opacity={0.78} ior={1.45} />
    </mesh>
  )
}

export function Grass(props) {
  return (
    <group {...props}>
      <Leaf kind="grass" rotation={[0.1, 0, 0.12]} />
      <Leaf kind="grass" position={[0.06, -0.1, 0.02]} rotation={[0.1, 0.5, -0.1]} scale={0.85} />
      <Leaf kind="grass" position={[-0.05, -0.15, -0.02]} rotation={[0.05, -0.4, 0.25]} scale={0.75} />
    </group>
  )
}

// Gentle mist: drifting soft sprites
export function Mist({ count = 14, radius = 1.6, height = 3, opacity = 0.32, color = '#ffffff', level }) {
  const map = useMemo(() => softTexture(), [])
  const group = useRef()
  const seeds = useMemo(
    () => Array.from({ length: count }, (_, i) => ({ a: (i / count) * Math.PI * 2, s: 0.6 + ((i * 7) % 5) * 0.18, o: i / count })),
    [count],
  )
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.children.forEach((sp, i) => {
      const d = seeds[i]
      const k = (t * 0.06 + d.o) % 1
      const a = d.a + t * 0.12
      sp.position.set(Math.cos(a) * radius * (0.7 + k * 0.5), -height / 2 + k * height, Math.sin(a) * radius * 0.6)
      const sc = d.s * (1.2 + k * 1.6)
      sp.scale.set(sc, sc, 1)
      sp.material.opacity = Math.sin(Math.PI * k) * opacity * (level ? level.v : 1)
    })
  })
  return (
    <group ref={group}>
      {seeds.map((_, i) => (
        <sprite key={i}>
          <spriteMaterial map={map} color={color} transparent depthWrite={false} opacity={0} />
        </sprite>
      ))}
    </group>
  )
}

export function Particles({ count = 120, spread = 6, color = '#7fbf5a', size = 0.05 }) {
  const ref = useRef()
  const map = useMemo(() => softTexture(), [])
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * spread
      a[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7
      a[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.5
    }
    return a
  }, [count, spread])
  useFrame((_, dt) => {
    const p = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      let y = p.getY(i) + dt * (0.08 + (i % 5) * 0.03)
      if (y > spread * 0.35) y = -spread * 0.35
      p.setY(i, y)
    }
    p.needsUpdate = true
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={map} color={color} size={size} sizeAttenuation transparent depthWrite={false} opacity={0.85} />
    </points>
  )
}

export function SoftShadow({ y = -1.9, scale = 3.2, opacity = 1 }) {
  const map = useMemo(() => shadowTexture(), [])
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
      <planeGeometry />
      <meshBasicMaterial map={map} transparent depthWrite={false} opacity={opacity} />
    </mesh>
  )
}

// A leaf that drifts and tumbles around an anchor point
export function FloatingLeaf({ kind = 'mint', position, speed = 1, scale = 0.6, phase = 0 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase
    ref.current.position.set(position[0] + Math.sin(t * 0.7) * 0.15, position[1] + Math.sin(t) * 0.22, position[2] + Math.cos(t * 0.5) * 0.12)
    ref.current.rotation.set(Math.sin(t * 0.6) * 0.6 + 0.4, t * 0.35, Math.cos(t * 0.8) * 0.5)
  })
  return (
    <group ref={ref} scale={scale}>
      <Leaf kind={kind} />
    </group>
  )
}
