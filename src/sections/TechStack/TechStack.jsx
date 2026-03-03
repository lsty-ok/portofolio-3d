import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Text3D, OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'

const techData = [
  { name: 'React', icon: '⚛️', category: 'Frontend', color: '#61DAFB' },
  { name: 'Next.js', icon: '▲', category: 'Frontend', color: '#F5F0E8' },
  { name: 'TypeScript', icon: 'TS', category: 'Frontend', color: '#3178C6' },
  { name: 'Three.js', icon: '🔮', category: '3D/Creative', color: '#D4A017' },
  { name: 'GSAP', icon: '✨', category: '3D/Creative', color: '#88CE02' },
  { name: 'Framer', icon: '🌀', category: '3D/Creative', color: '#0055FF' },
  { name: 'Node.js', icon: '🌿', category: 'Backend', color: '#339933' },
  { name: 'Python', icon: '🐍', category: 'Backend', color: '#3776AB' },
  { name: 'PostgreSQL', icon: '🐘', category: 'Backend', color: '#4169E1' },
  { name: 'Docker', icon: '🐳', category: 'DevOps', color: '#2496ED' },
  { name: 'Figma', icon: '🖊️', category: '3D/Creative', color: '#F24E1E' },
  { name: 'Blender', icon: '🧊', category: '3D/Creative', color: '#FF7043' },
  { name: 'Tailwind', icon: '💨', category: 'Frontend', color: '#06B6D4' },
  { name: 'GLSL', icon: '🎯', category: '3D/Creative', color: '#8B0000' },
  { name: 'AWS', icon: '☁️', category: 'DevOps', color: '#FF9900' },
  { name: 'Vite', icon: '⚡', category: 'Frontend', color: '#646CFF' },
]

const categories = ['All', 'Frontend', 'Backend', '3D/Creative', 'DevOps']
const categoryColors = {
  Frontend: '#2E7DC0',
  Backend: '#339933',
  '3D/Creative': '#D4A017',
  DevOps: '#C41E3A',
}

/* ── Orbiting 3D core ─────────────────────────────────────── */
function TechCore() {
  const groupRef = useRef()
  useFrame((state) => {
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.4
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <torusKnotGeometry args={[0.8, 0.25, 100, 16]} />
        <meshStandardMaterial
          color="#D4A017"
          emissive="#8B0000"
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      {/* Rings */}
      {[1.4, 1.8].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.6, 0, i * 0.4]}>
          <torusGeometry args={[r, 0.02, 8, 60]} />
          <meshStandardMaterial color={i === 0 ? '#D4A017' : '#2E7DC0'} emissive={i === 0 ? '#D4A017' : '#2E7DC0'} emissiveIntensity={1} />
        </mesh>
      ))}
    </group>
  )
}

import { useState } from 'react'

const TechStack = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [hoveredTech, setHoveredTech] = useState(null)

  const filtered = activeFilter === 'All'
    ? techData
    : techData.filter(t => t.category === activeFilter)

  return (
    <section
      id="techstack"
      data-section="techstack"
      style={{
        padding: 'clamp(5rem,8vw,8rem) 0',
        background: 'linear-gradient(180deg, #0A0A0F 0%, #12121A 100%)',
        position: 'relative',
      }}
    >
      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle mb-3">— 技術スタック —</p>
          <h2 className="section-title">Tech Stack</h2>
          <div className="ornament-divider mt-4 mx-auto" style={{ maxWidth: 260 }}>
            <span>⚙️</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-12 items-center">
          {/* Tech icons grid */}
          <div>
            {/* Filter */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center lg:justify-start">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    cursor: 'none',
                    padding: '0.35rem 1rem',
                    borderRadius: 999,
                    border: `1px solid ${activeFilter === cat ? (categoryColors[cat] || '#D4A017') : 'rgba(212,160,23,0.2)'}`,
                    background: activeFilter === cat ? `${categoryColors[cat] || '#D4A01720'}` : 'transparent',
                    color: activeFilter === cat ? (categoryColors[cat] || '#D4A017') : '#C8C0B0',
                    fontFamily: 'Cinzel, serif',
                    fontSize: 11,
                    transition: 'all 0.3s',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
              {filtered.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04, type: 'spring', stiffness: 300 }}
                  onHoverStart={() => setHoveredTech(tech)}
                  onHoverEnd={() => setHoveredTech(null)}
                  whileHover={{ scale: 1.1, y: -4 }}
                  style={{
                    padding: '1rem 0.5rem',
                    borderRadius: 12,
                    background: 'rgba(28,28,40,0.6)',
                    border: `1px solid ${hoveredTech?.name === tech.name ? tech.color : 'rgba(212,160,23,0.1)'}`,
                    backdropFilter: 'blur(8px)',
                    cursor: 'none',
                    textAlign: 'center',
                    transition: 'border-color 0.3s',
                    boxShadow: hoveredTech?.name === tech.name ? `0 0 16px ${tech.color}40` : 'none',
                    position: 'relative',
                  }}
                >
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{tech.icon}</div>
                  <div style={{ fontFamily: 'Cinzel, serif', fontSize: 9, letterSpacing: '0.05em', color: '#C8C0B0' }}>
                    {tech.name}
                  </div>
                  <div style={{ fontSize: 8, color: categoryColors[tech.category] || '#D4A017', marginTop: 2 }}>
                    {tech.category}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3D R3F canvas */}
          <div style={{ height: 320, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(212,160,23,0.15)' }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }} style={{ background: 'rgba(10,10,15,0.8)' }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[3, 3, 3]} intensity={2} color="#D4A017" />
              <pointLight position={[-3, -3, -3]} intensity={1} color="#2E7DC0" />
              <Float speed={2} rotationIntensity={0.5}>
                <TechCore />
              </Float>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
            </Canvas>
          </div>
        </div>

        {/* Hovered tooltip */}
        {hoveredTech && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 glass-card px-6 py-3 z-50 pointer-events-none"
            style={{ borderColor: hoveredTech.color }}
          >
            <span style={{ fontFamily: 'Cinzel, serif', fontSize: 13, color: hoveredTech.color }}>
              {hoveredTech.name}
            </span>
            <span style={{ fontSize: 12, color: '#C8C0B0', marginLeft: 8 }}>
              · {hoveredTech.category}
            </span>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default TechStack
