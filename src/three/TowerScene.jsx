// 3D glass tower (navy glass, bronze accents, lit windows). Lazy-loaded from the hero (React.lazy),
// only on desktop with motion allowed. Mobile / reduced motion show the poster image instead.
// Colours: tweak the constants below (they mirror the Tailwind brand palette).
import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NAVY = '#0b3442'
const BRONZE = '#AA784E'
const BRONZE_LIGHT = '#C99A6B'
const BG = '#051D24'

function makeWindowTexture(cols, rows, seed = 1) {
  const cw = 32, ch = 28
  const c = document.createElement('canvas')
  c.width = cols * cw
  c.height = rows * ch
  const g = c.getContext('2d')
  let s = seed
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  g.fillStyle = '#04161c'
  g.fillRect(0, 0, c.width, c.height)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const r = rand()
      const lit = r < 0.34
      g.fillStyle = lit
        ? ['#ffd9a0', '#f3c98b', '#e7b57a', '#fff1d6'][Math.floor(rand() * 4)]
        : r < 0.5 ? '#0d3a48' : '#072530'
      g.globalAlpha = lit ? 0.55 + rand() * 0.45 : 1
      g.fillRect(x * cw + 4, y * ch + 4, cw - 8, ch - 8)
    }
  }
  g.globalAlpha = 1
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function Block({ size, position, seed, cols, rows }) {
  const tex = useMemo(() => makeWindowTexture(cols, rows, seed), [cols, rows, seed])
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshPhysicalMaterial
        color={NAVY} map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={1.15}
        metalness={0.35} roughness={0.18} clearcoat={1} clearcoatRoughness={0.1}
      />
    </mesh>
  )
}

function Tower() {
  const group = useRef()
  const H = 7.2, W = 1.7
  const bands = useMemo(() => Array.from({ length: 13 }, (_, i) => -H / 2 + 0.3 + i * (H / 12.5)), [])
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.12
    const { x, y } = state.pointer
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, y * 0.05, 0.05)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -x * 0.04, 0.05)
  })

  return (
    <group ref={group} position={[0, -0.6, 0]}>
      <Block size={[W, H, W]} position={[0, 0, 0]} seed={7} cols={8} rows={34} />
      <Block size={[W * 0.72, 1.6, W * 0.72]} position={[0, H / 2 + 0.8, 0]} seed={13} cols={6} rows={7} />
      {/* bronze floor bands */}
      {bands.map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[W + 0.04, 0.035, W + 0.04]} />
          <meshStandardMaterial color={BRONZE} metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
      {/* bronze corner fins */}
      {corners.map(([cx, cz]) => (
        <mesh key={`${cx}${cz}`} position={[cx * (W / 2 + 0.03), 0, cz * (W / 2 + 0.03)]}>
          <boxGeometry args={[0.06, H + 0.1, 0.06]} />
          <meshStandardMaterial color={BRONZE_LIGHT} metalness={0.95} roughness={0.25} />
        </mesh>
      ))}
      {/* crown + spire */}
      <mesh position={[0, H / 2 + 1.65, 0]}>
        <boxGeometry args={[W * 0.8, 0.08, W * 0.8]} />
        <meshStandardMaterial color={BRONZE} metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, H / 2 + 2.5, 0]}>
        <cylinderGeometry args={[0.015, 0.04, 1.6, 8]} />
        <meshStandardMaterial color={BRONZE_LIGHT} emissive={BRONZE} emissiveIntensity={0.6} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* podium */}
      <mesh position={[0, -H / 2 - 0.25, 0]}>
        <boxGeometry args={[W * 1.9, 0.5, W * 1.9]} />
        <meshStandardMaterial color="#082B36" metalness={0.4} roughness={0.5} />
      </mesh>
    </group>
  )
}

export default function TowerScene({ active = true }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 1.4, 19], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <fog attach="fog" args={[BG, 17, 28]} />
      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#6f8f9a', BG, 0.5]} />
      <directionalLight position={[6, 8, 5]} intensity={1.6} color={BRONZE_LIGHT} />
      <directionalLight position={[-6, 2, -4]} intensity={0.6} color="#4b7c8c" />
      <pointLight position={[0, -4, 4]} intensity={8} distance={12} color={BRONZE} />
      <Tower />
    </Canvas>
  )
}
