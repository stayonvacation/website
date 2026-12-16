import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const C = { forest: '#174B3A', emerald: '#26815C', ivory: '#FAF8F2', beige: '#F0E9DC', gold: '#D9A441', water: '#5fd0d8' }

function Palm({ position = [0, 0, 0], scale = 1 }) {
  const ref = useRef()
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.8 + position[0]) * 0.03 })
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 1.8, 8]} />
        <meshStandardMaterial color="#8a6a45" roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[Math.cos((i / 5) * Math.PI * 2) * 0.42, 1.85, Math.sin((i / 5) * Math.PI * 2) * 0.42]} rotation={[0.9 * Math.sin((i / 5) * Math.PI * 2), 0, -0.9 * Math.cos((i / 5) * Math.PI * 2)]}>
          <coneGeometry args={[0.16, 1.0, 5]} />
          <meshStandardMaterial color={C.emerald} roughness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

function Pool() {
  const mat = useRef()
  useFrame(({ clock }) => { if (mat.current) mat.current.emissiveIntensity = 0.25 + Math.sin(clock.elapsedTime * 1.5) * 0.08 })
  return (
    <group position={[1.7, 0.02, 1.7]}>
      <mesh receiveShadow>
        <boxGeometry args={[2.8, 0.08, 1.5]} />
        <meshStandardMaterial color={C.beige} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[2.5, 0.05, 1.2]} />
        <meshStandardMaterial ref={mat} color={C.water} emissive={C.water} emissiveIntensity={0.3} roughness={0.1} metalness={0.2} />
      </mesh>
    </group>
  )
}

function VillaModel() {
  const group = useRef()
  const windows = useMemo(() => [-1.9, -0.7, 0.5], [])
  return (
    <group ref={group}>
      {/* Ground plinth */}
      <mesh position={[0, -0.08, 0.4]} receiveShadow>
        <cylinderGeometry args={[3.9, 4.0, 0.16, 48]} />
        <meshStandardMaterial color="#cfe6d4" roughness={1} />
      </mesh>
      {/* Main block */}
      <mesh position={[-0.6, 0.9, 0]} castShadow>
        <boxGeometry args={[3.6, 1.8, 1.9]} />
        <meshStandardMaterial color={C.ivory} roughness={0.55} />
      </mesh>
      {/* Upper floor, offset for architectural feel */}
      <mesh position={[0.1, 2.15, -0.1]} castShadow>
        <boxGeometry args={[2.8, 1.0, 1.7]} />
        <meshStandardMaterial color={C.beige} roughness={0.5} />
      </mesh>
      {/* Roof slabs */}
      <mesh position={[-0.6, 1.84, 0.05]} castShadow>
        <boxGeometry args={[4.1, 0.1, 2.3]} />
        <meshStandardMaterial color={C.forest} roughness={0.4} />
      </mesh>
      <mesh position={[0.1, 2.7, -0.1]} castShadow>
        <boxGeometry args={[3.2, 0.1, 2.1]} />
        <meshStandardMaterial color={C.forest} roughness={0.4} />
      </mesh>
      {/* Glass windows */}
      {windows.map((x, i) => (
        <mesh key={i} position={[x, 0.95, 0.96]}>
          <boxGeometry args={[0.95, 1.15, 0.04]} />
          <meshStandardMaterial color="#9fe0e6" emissive={C.gold} emissiveIntensity={0.35} roughness={0.1} metalness={0.4} />
        </mesh>
      ))}
      <mesh position={[0.1, 2.15, 0.78]}>
        <boxGeometry args={[2.3, 0.7, 0.04]} />
        <meshStandardMaterial color="#9fe0e6" emissive={C.gold} emissiveIntensity={0.4} roughness={0.1} metalness={0.4} />
      </mesh>
      {/* Gold entrance */}
      <mesh position={[1.4, 0.7, 0.98]}>
        <boxGeometry args={[0.5, 1.3, 0.05]} />
        <meshStandardMaterial color={C.gold} metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Terrace + pool */}
      <mesh position={[1.7, 0.02, 1.7]} receiveShadow><boxGeometry args={[0.001, 0.001, 0.001]} /><meshBasicMaterial visible={false} /></mesh>
      <Pool />
      <Palm position={[-3, 0, 1.4]} scale={1.1} />
      <Palm position={[3.2, 0, 0]} scale={0.9} />
      <Palm position={[-2.2, 0, -1.8]} scale={0.8} />
    </group>
  )
}

function Rig({ parallax }) {
  useFrame(({ camera, pointer, clock }) => {
    if (!parallax) return
    const t = clock.elapsedTime
    const tx = pointer.x * 1.4 + Math.sin(t * 0.25) * 0.5
    const ty = 2.6 + pointer.y * 0.5
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, 8.5 + tx, 0.04)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 11.5, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, ty + 2.2, 0.04)
    camera.lookAt(0, 1.2, 0.3)
  })
  return null
}

export default function Villa3D({ interactive = false, className = '', lowPower = false }) {
  return (
    <Canvas
      className={className}
      shadows={!lowPower}
      dpr={lowPower ? 1 : [1, 1.6]}
      camera={{ position: [8.5, 5, 11.5], fov: 38 }}
      gl={{ antialias: !lowPower, alpha: true, powerPreference: 'high-performance' }}
      frameloop="always"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[6, 9, 5]} intensity={1.6} castShadow={!lowPower} shadow-mapSize={[1024, 1024]} color="#fff3d6" />
        <pointLight position={[-4, 2, 3]} intensity={0.6} color={C.gold} />
        <Float speed={1.1} rotationIntensity={interactive ? 0 : 0.12} floatIntensity={0.35}>
          <VillaModel />
        </Float>
        {!lowPower && <Sparkles count={28} scale={[10, 5, 10]} size={3} speed={0.35} color={C.gold} opacity={0.7} />}
        {/* Floating orbs */}
        {[[-4.5, 3.2, -1], [4.8, 3.8, -2], [-3.5, 4.4, 2]].map((p, i) => (
          <Float key={i} speed={1.5 + i * 0.4} floatIntensity={1.2}>
            <mesh position={p}>
              <icosahedronGeometry args={[0.28 + i * 0.06, 1]} />
              <meshStandardMaterial color={i % 2 ? C.gold : C.emerald} roughness={0.25} metalness={0.5} flatShading />
            </mesh>
          </Float>
        ))}
        {interactive ? (
          <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2.1} autoRotate autoRotateSpeed={1.2} target={[0, 1.2, 0.3]} />
        ) : (
          <Rig parallax />
        )}
      </Suspense>
    </Canvas>
  )
}
