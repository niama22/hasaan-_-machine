import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text3D, Center, Environment, Lightformer } from '@react-three/drei'
import font from 'three/examples/fonts/helvetiker_bold.typeface.json'

const BLUE = '#1d4ed8'

/** Emblème : disque bleu laqué, « H » en relief, aiguille et anneau de fil. */
function Emblem({ follow }) {
  const g = useRef()
  const ring = useRef()
  useFrame((state, d) => {
    const t = state.clock.elapsedTime
    g.current.rotation.y = Math.sin(t * 0.7) * 0.45 + (follow ? state.pointer.x * 0.4 : 0)
    g.current.rotation.x = follow ? -state.pointer.y * 0.25 : Math.sin(t * 0.5) * 0.08
    ring.current.rotation.z += d * 1.1
  })
  return (
    <group ref={g}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 0.34, 96]} />
        <meshPhysicalMaterial color="#1a3fc4" metalness={0.05} roughness={0.25} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={0.55} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.25, 0.06, 24, 96]} />
        <meshStandardMaterial color="#dbe4f3" metalness={1} roughness={0.15} />
      </mesh>
      <Center position={[0, 0, 0.32]}>
        <Text3D font={font} size={1.05} height={0.28} depth={0.28} bevelEnabled bevelSize={0.03} bevelThickness={0.04} curveSegments={10}>
          H
          <meshPhysicalMaterial color="#ffffff" metalness={0.1} roughness={0.15} clearcoat={1} />
        </Text3D>
      </Center>
      {/* aiguille */}
      <group rotation={[0, 0, -0.75]} position={[0, 0, 0.6]}>
        <mesh>
          <cylinderGeometry args={[0.045, 0.012, 3.1, 16]} />
          <meshStandardMaterial color="#e5e9f0" metalness={1} roughness={0.12} />
        </mesh>
        <mesh position={[0, 1.38, 0]}>
          <torusGeometry args={[0.06, 0.02, 8, 24]} />
          <meshStandardMaterial color="#e5e9f0" metalness={1} roughness={0.12} />
        </mesh>
      </group>
      {/* fil qui tourne */}
      <group rotation={[1.15, 0.2, 0]}>
        <mesh ref={ring}>
          <torusGeometry args={[1.62, 0.025, 12, 128, Math.PI * 1.6]} />
          <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={0.6} roughness={0.4} />
        </mesh>
      </group>
    </group>
  )
}

export default function Logo3D({ size = 52, follow = false }) {
  return (
    <div className="logo3d" style={{ width: size, height: size }} aria-hidden>
      <Canvas camera={{ position: [0, 0, 5.4], fov: 38 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.25} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} />
        <Environment resolution={64}>
          <Lightformer intensity={1.6} position={[0, 4, 4]} scale={[6, 1.2, 1]} />
          <Lightformer intensity={0.8} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} />
          <Lightformer intensity={1} color="#93c5fd" position={[5, -2, 2]} rotation-y={-Math.PI / 2} scale={[6, 6, 1]} />
        </Environment>
        <Suspense fallback={null}>
          <Emblem follow={follow} />
        </Suspense>
      </Canvas>
    </div>
  )
}
