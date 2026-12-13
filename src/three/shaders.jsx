// Custom GLSL: organic particle field, procedural fog, light beam.
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { scene } from '../store/scene'

/* ───────────── Particle field ─────────────
 * One draw call (GPU points). Uniform-driven states:
 *  gather → pull into a luminous shell around the origin
 *  align  → morph into a geometric target (rings / lattice)
 *  wave   → a travelling wave of colour + motion
 * Pointer repels particles in screen space.
 */
const pVert = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec4 aRand;
  uniform float uTime, uGather, uAlign, uWave, uSize, uPR, uOpacity, uShell;
  uniform vec2 uMouse;
  varying float vAlpha;
  varying float vMix;
  vec3 drift(vec3 p, float t) {
    return vec3(
      sin(t * 0.31 + p.y * 1.3 + aRand.x * 6.283),
      cos(t * 0.27 + p.x * 1.1 + aRand.y * 6.283),
      sin(t * 0.22 + p.z * 1.7 + aRand.z * 6.283)) * 0.35;
  }
  void main() {
    vec3 p = position + drift(position, uTime) * (1.0 - uAlign);
    vec3 dir = normalize(position + 1e-4);
    vec3 shell = dir * (uShell + aRand.w * 0.9) + drift(position, uTime * 1.4) * 0.14;
    p = mix(p, shell, uGather);
    vec3 tgt = aTarget + vec3(0.0, sin(uTime * 1.2 + aTarget.x * 2.0) * 0.03, 0.0);
    p = mix(p, tgt, uAlign);
    float w = sin(p.x * 1.1 - uTime * 1.8 + p.z * 0.6);
    p.y += uWave * w * 0.45;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vec2 ndc = gl_Position.xy / gl_Position.w;
    vec2 d = ndc - uMouse;
    float md = length(d);
    gl_Position.xy += normalize(d + 1e-4) * smoothstep(0.32, 0.0, md) * 0.09 * gl_Position.w;
    gl_PointSize = uSize * uPR * (0.55 + aRand.x * 0.9) * (16.0 / -mv.z);
    vAlpha = uOpacity * (0.3 + 0.7 * aRand.y) * (0.65 + 0.35 * sin(uTime * 1.7 + aRand.z * 30.0));
    vMix = clamp(uWave * (w * 0.5 + 0.5) + uAlign * 0.6, 0.0, 1.0);
  }
`
const pFrag = /* glsl */ `
  uniform vec3 uColor, uColor2;
  varying float vAlpha;
  varying float vMix;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(mix(uColor, uColor2, vMix), a * vAlpha);
  }
`

function targets(kind, n) {
  const t = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    let x = 0,
      y = 0,
      z = 0
    if (kind === 'rings') {
      const ring = i % 7
      const a = (i / n) * Math.PI * 2 * 7 + ring
      const r = 0.9 + ring * 0.42
      x = Math.cos(a) * r
      y = Math.sin(a) * r * 0.62
      z = -0.4 + Math.sin(a * 3) * 0.05
    } else if (kind === 'lattice') {
      const g = Math.ceil(Math.cbrt(n))
      x = ((i % g) / g - 0.5) * 5
      y = ((Math.floor(i / g) % g) / g - 0.5) * 3.4
      z = (Math.floor(i / (g * g)) / g - 0.5) * 2 - 0.8
    }
    t.set([x, y, z], i * 3)
  }
  return t
}

export function ParticleField({ count = 1500, spread = 8, depth = 0.6, layout = 'cloud', target = 'rings', color = '#DCE6D6', color2 = '#F5F3EB', size = 1, state, shell = 1.7 }) {
  const mat = useRef()
  const { gl } = useThree()
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    const rnd = new Float32Array(count * 4)
    for (let i = 0; i < count; i++) {
      if (layout === 'tunnel') {
        const a = Math.random() * Math.PI * 2
        const r = 1.2 + Math.random() * 3
        pos.set([Math.cos(a) * r, Math.sin(a) * r, -Math.random() * spread], i * 3)
      } else {
        pos.set([(Math.random() - 0.5) * spread, (Math.random() - 0.5) * spread * 0.65, (Math.random() - 0.5) * spread * depth], i * 3)
      }
      rnd.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4)
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 4))
    g.setAttribute('aTarget', new THREE.BufferAttribute(targets(target, count), 3))
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100)
    return g
  }, [count, spread, depth, layout, target])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uGather: { value: 0 },
      uAlign: { value: 0 },
      uWave: { value: 0 },
      uShell: { value: shell },
      uSize: { value: size * 6 },
      uPR: { value: Math.min(gl.getPixelRatio(), 2) },
      uOpacity: { value: 1 },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uColor: { value: new THREE.Color(color) },
      uColor2: { value: new THREE.Color(color2) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )
  useFrame(({ clock }) => {
    const u = mat.current.uniforms
    u.uTime.value = clock.elapsedTime
    if (state) {
      u.uGather.value = state.gather ?? 0
      u.uAlign.value = state.align ?? 0
      u.uWave.value = state.wave ?? 0
      u.uOpacity.value = state.opacity ?? 1
    }
    u.uMouse.value.set(scene.mouse.x, scene.mouse.y)
  })
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={pVert} fragmentShader={pFrag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

/* ───────────── Procedural fog / atmospheric distortion ───────────── */
const fogFrag = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uDensity, uSeed;
  uniform vec3 uColor;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
  }
  float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
  void main(){
    vec2 uv = vUv;
    vec2 q = vec2(fbm(uv * 2.5 + uSeed + uTime * 0.025), fbm(uv * 2.5 - uSeed + uTime * 0.02));
    float n = fbm(uv * 2.2 + q * 1.6 + vec2(uTime * 0.03, -uTime * 0.012));
    float edge = smoothstep(0.0, 0.28, uv.x) * smoothstep(1.0, 0.72, uv.x) * smoothstep(0.0, 0.32, uv.y) * smoothstep(1.0, 0.62, uv.y);
    gl_FragColor = vec4(uColor, smoothstep(0.38, 0.9, n) * edge * uDensity);
  }
`
const basicVert = /* glsl */ `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`

export function Fog({ color = '#DCE6D6', density = 0.6, state, seed = 0, ...props }) {
  const mat = useRef()
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uDensity: { value: density }, uSeed: { value: seed }, uColor: { value: new THREE.Color(color) } }), [])
  useFrame(({ clock }) => {
    mat.current.uniforms.uTime.value = clock.elapsedTime
    mat.current.uniforms.uDensity.value = density * (state ? state.v : 1)
  })
  return (
    <mesh {...props}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial ref={mat} vertexShader={basicVert} fragmentShader={fogFrag} uniforms={uniforms} transparent depthWrite={false} />
    </mesh>
  )
}

/* ───────────── Volumetric-looking light beam (soft light scattering) ───────────── */
const beamVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;
  void main(){
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`
const beamFrag = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;
  uniform float uIntensity, uTime;
  uniform vec3 uColor;
  void main(){
    float core = pow(abs(dot(vN, vV)), 2.2);
    float along = smoothstep(0.0, 0.25, vUv.y) * (0.35 + 0.65 * vUv.y);
    float dust = 0.85 + 0.15 * sin(vUv.y * 40.0 - uTime * 2.0 + vUv.x * 12.0);
    gl_FragColor = vec4(uColor, core * along * dust * uIntensity);
  }
`
export function LightBeam({ color = '#F5F3EB', length = 12, radius = 2.2, state, intensity = 0.35, ...props }) {
  const mat = useRef()
  const uniforms = useMemo(() => ({ uIntensity: { value: 0 }, uTime: { value: 0 }, uColor: { value: new THREE.Color(color) } }), [])
  useFrame(({ clock }) => {
    mat.current.uniforms.uTime.value = clock.elapsedTime
    mat.current.uniforms.uIntensity.value = intensity * (state ? state.v : 1)
  })
  return (
    <mesh {...props}>
      <cylinderGeometry args={[0.05, radius, length, 48, 1, true]} />
      <shaderMaterial ref={mat} vertexShader={beamVert} fragmentShader={beamFrag} uniforms={uniforms} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}

/* Glowing core sprite (the "tiny illuminated particle") */
export function GlowCore({ state, color = '#F5F3EB', ...props }) {
  const ref = useRef()
  const map = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    r.addColorStop(0, 'rgba(255,255,255,1)')
    r.addColorStop(0.15, 'rgba(255,255,240,0.8)')
    r.addColorStop(0.5, 'rgba(200,240,190,0.18)')
    r.addColorStop(1, 'rgba(200,240,190,0)')
    g.fillStyle = r
    g.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(c)
  }, [])
  useFrame(({ clock }) => {
    const v = state ? state.v : 1
    const s = (0.6 + Math.sin(clock.elapsedTime * 3) * 0.08) * v
    ref.current.scale.set(s, s, 1)
    ref.current.material.opacity = Math.min(1, v)
  })
  return (
    <sprite ref={ref} {...props}>
      <spriteMaterial map={map} color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </sprite>
  )
}
