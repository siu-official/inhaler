import { useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import { MODEL, PRODUCTS } from '../config/site'
import { backLabelTexture } from './textures'

const ss = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// Ribbed cap geometry: a cylinder with radial ridges.
function useCapGeometry(r, h) {
  return useMemo(() => {
    const g = new THREE.CylinderGeometry(r, r, h, 240, 6, true)
    const p = g.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i)
      const a = Math.atan2(v.x, v.z)
      const rib = Math.pow(Math.abs(Math.sin(a * 60)), 0.6) * 0.022
      // soften ribs at the top/bottom edge
      const edge = 1 - Math.pow(Math.abs(v.y / (h / 2)), 8)
      const k = (r + rib * edge) / r
      p.setXYZ(i, v.x * k, v.y, v.z * k)
    }
    g.computeVertexNormals()
    return g
  }, [r, h])
}

function useBodyGeometry(r, h) {
  return useMemo(() => {
    const y0 = -h / 2
    const y1 = h / 2
    const pts = [
      [0, y0],
      [r * 0.86, y0],
      [r * 0.96, y0 + 0.03],
      [r, y0 + 0.12],
      [r, y1 - 0.14],
      [r * 0.985, y1 - 0.06],
      [r * 0.94, y1],
      [r * 0.88, y1 + 0.02],
      [r * 0.88, y1 + 0.26],
      [r * 0.84, y1 + 0.27],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 96)
  }, [r, h])
}

/**
 * Procedural INHALE jar. `state` is a mutable object:
 * { explode: 0..1 } read every frame (no re-renders).
 */
export default function Inhaler({ state, droplets = false, ...props }) {
  const { bodyRadius: R, bodyHeight: H, capRadius: CR, capHeight: CH, bodyColor, capColor } = MODEL
  const label = useLoader(THREE.TextureLoader, PRODUCTS[0].label)
  label.colorSpace = THREE.SRGBColorSpace
  label.anisotropy = 8

  const back = useMemo(() => backLabelTexture(), [])
  const capGeo = useCapGeometry(CR, CH)
  const bodyGeo = useBodyGeometry(R, H)

  const cap = useRef()
  const body = useRef()

  const drops = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const a = -1 + ((i * 0.37) % 1) * 2
        const y = -1 + ((i * 0.61) % 1) * 2
        return { a, y, s: 0.035 + ((i * 7) % 5) * 0.012 }
      }),
    [],
  )
  const capBaseY = H / 2 + 0.27 + CH / 2 - 0.12
  const labelArc = 2.15

  useFrame(() => {
    const e = state ? ss(0, 1, state.explode || 0) : 0
    cap.current.position.y = capBaseY + e * 1.0
    cap.current.rotation.y = -e * 1.8
    cap.current.rotation.z = e * 0.12
    body.current.position.y = -e * 0.25
  })

  return (
    <group {...props}>
      {/* Body */}
      <group ref={body}>
        <mesh geometry={bodyGeo}>
          <meshPhysicalMaterial color={bodyColor} roughness={0.24} clearcoat={1} clearcoatRoughness={0.1} side={THREE.DoubleSide} />
        </mesh>
        {/* Wrapped label */}
        <mesh position={[0, -0.12, 0]}>
          <cylinderGeometry args={[R + 0.006, R + 0.006, H - 0.5, 96, 1, true, -labelArc / 2, labelArc]} />
          <meshPhysicalMaterial map={label} roughness={0.36} clearcoat={0.75} clearcoatRoughness={0.18} />
        </mesh>
        {/* Back band */}
        <mesh position={[0, -0.12, 0]}>
          <cylinderGeometry args={[R + 0.004, R + 0.004, H - 0.5, 96, 1, true, labelArc / 2, Math.PI * 2 - labelArc]} />
          <meshPhysicalMaterial map={back} roughness={0.36} clearcoat={0.75} clearcoatRoughness={0.18} />
        </mesh>
        {droplets &&
          drops.map((d, i) => (
            <mesh key={i} position={[Math.sin(d.a) * (R + 0.02), d.y, Math.cos(d.a) * (R + 0.02)]} rotation={[0, d.a, 0]} scale={[d.s, d.s * 1.25, d.s * 0.45]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial color="#ffffff" roughness={0} metalness={0} clearcoat={1} transparent opacity={0.38} ior={1.33} specularIntensity={1.5} />
            </mesh>
          ))}
        {/* Thread ring on neck */}
        {[0.08, 0.16].map((d) => (
          <mesh key={d} position={[0, H / 2 + d, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[R * 0.885, 0.018, 8, 64]} />
            <meshStandardMaterial color="#cfe9b8" roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Ribbed cap */}
      <group ref={cap}>
        <mesh geometry={capGeo}>
          <meshPhysicalMaterial color={capColor} roughness={0.34} clearcoat={0.9} clearcoatRoughness={0.25} sheen={0.4} sheenColor="#e9ffb0" side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, CH / 2 - 0.02, 0]}>
          <cylinderGeometry args={[CR - 0.02, CR, 0.05, 96]} />
          <meshPhysicalMaterial color={capColor} roughness={0.3} clearcoat={1} />
        </mesh>
        <mesh position={[0, CH / 2 + 0.006, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[CR - 0.03, 0.025, 10, 96]} />
          <meshPhysicalMaterial color="#a6df3a" roughness={0.3} clearcoat={1} />
        </mesh>
      </group>
    </group>
  )
}
