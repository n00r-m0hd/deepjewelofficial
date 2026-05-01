"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment, Float } from "@react-three/drei"
import { useState, useEffect } from "react"

function JewelryModel() {
  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <group position={[0, 0, 0]}>
        {/* Main Diamond/Gem */}
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[2.5, 3]} />
          <meshStandardMaterial
            color="#ffd700"
            metalness={0.95}
            roughness={0.05}
            emissive="#ffaa00"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Inner glow sphere */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[2.2, 32, 32]} />
          <meshStandardMaterial color="#ffeb3b" emissive="#ffaa00" emissiveIntensity={0.5} transparent opacity={0.2} />
        </mesh>

        {/* Ring */}
        <mesh position={[0, -1.2, 0]} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[3, 0.5, 16, 32]} />
          <meshStandardMaterial
            color="#c0a080"
            metalness={0.85}
            roughness={0.15}
            emissive="#ffaa00"
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Accent rings */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, -1.2 + i * 0.8, 0]} rotation={[Math.PI / 2.5, 0, i * (Math.PI / 3)]}>
            <torusGeometry args={[2.2 + i * 0.3, 0.3, 16, 32]} />
            <meshStandardMaterial
              color="#e8c547"
              metalness={0.8}
              roughness={0.2}
              emissive="#ffaa00"
              emissiveIntensity={0.1}
            />
          </mesh>
        ))}

        {/* Shimmering particles */}
        {[...Array(20)].map((_, i) => {
          const angle = (i / 20) * Math.PI * 2
          const radius = 3.5
          return (
            <mesh
              key={`particle-${i}`}
              position={[Math.cos(angle) * radius, Math.sin(angle) * 0.5, Math.sin(angle) * radius]}
            >
              <sphereGeometry args={[0.2, 8, 8]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffdd00"
                emissiveIntensity={0.8}
                metalness={1}
                roughness={0}
              />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}

export default function JewelryScene() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  if (!isLoaded) return null

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
    >
      <PerspectiveCamera makeDefault position={[0, 1, 8]} fov={45} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={3}
        rotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />

      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-10, -10, -10]} intensity={0.8} color="#ffaa00" />
      <pointLight position={[0, 5, 10]} intensity={1} color="#ffdd00" />

      {/* Environment */}
      <Environment preset="night" />

      {/* Model */}
      <JewelryModel />
    </Canvas>
  )
}
