import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Float } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

/* ── Procedural Sun-Breathing Orb ─────────────────────────── */
function SunOrb() {
  const meshRef = useRef()
  const ringsRef = useRef([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.3
      meshRef.current.rotation.z = t * 0.15
      meshRef.current.position.y = Math.sin(t * 0.8) * 0.15
    }
    ringsRef.current.forEach((ring, i) => {
      if (ring) {
        ring.rotation.x = t * (0.4 + i * 0.15)
        ring.rotation.z = t * (0.3 + i * 0.1)
        ring.position.y = Math.sin(t * 0.8 + i * 0.5) * 0.15
      }
    })
  })

  return (
    <group>
      {/* Core orb */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.2, 4]} />
        <meshStandardMaterial
          color="#D4A017"
          emissive="#8B0000"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Inner glow sphere */}
      <mesh>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshStandardMaterial
          color="#F5C842"
          emissive="#D4A017"
          emissiveIntensity={1.5}
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Orbiting rings */}
      {[1.8, 2.4, 3.0].map((r, i) => (
        <mesh
          key={i}
          ref={(el) => (ringsRef.current[i] = el)}
          rotation={[Math.random() * Math.PI, 0, Math.random() * Math.PI]}
        >
          <torusGeometry args={[r, 0.025 + i * 0.01, 8, 80]} />
          <meshStandardMaterial
            color={i === 0 ? '#D4A017' : i === 1 ? '#8B0000' : '#2E7DC0'}
            emissive={i === 0 ? '#D4A017' : i === 1 ? '#8B0000' : '#2E7DC0'}
            emissiveIntensity={1.2}
            transparent
            opacity={0.7 - i * 0.1}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ── Flame Particle System ─────────────────────────────────── */
function FlameParticles() {
  const pointsRef = useRef()
  const count = 200
  const positions = useRef(new Float32Array(count * 3))
  const velocities = useRef(Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * 0.02,
    y: Math.random() * 0.03 + 0.01,
    life: Math.random(),
  })))

  useEffect(() => {
    for (let i = 0; i < count; i++) {
      positions.current[i * 3] = (Math.random() - 0.5) * 6
      positions.current[i * 3 + 1] = (Math.random() - 0.5) * 6
      positions.current[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
  }, [])

  useFrame(() => {
    for (let i = 0; i < count; i++) {
      const v = velocities.current[i]
      v.life += 0.008
      if (v.life > 1) {
        v.life = 0
        positions.current[i * 3] = (Math.random() - 0.5) * 4
        positions.current[i * 3 + 1] = -2.5
        positions.current[i * 3 + 2] = (Math.random() - 0.5) * 4
      }
      positions.current[i * 3] += v.x
      positions.current[i * 3 + 1] += v.y
    }
    if (pointsRef.current) {
      pointsRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#D4A017"
        size={0.06}
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ── Hero Scene (R3F Canvas) ──────────────────────────────── */
function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#D4A017" />
      <pointLight position={[-5, -3, -5]} intensity={1} color="#8B0000" />
      <pointLight position={[0, 0, 3]} intensity={0.5} color="#2E7DC0" />

      <Stars radius={100} depth={60} count={800} factor={4} saturation={0} fade speed={1} />

      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <SunOrb />
      </Float>
      <FlameParticles />

      <EffectComposer>
        <Bloom
          intensity={1.5}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
        />
        <ChromaticAberration offset={[0.001, 0.001]} />
      </EffectComposer>
    </Canvas>
  )
}

/* ── Hero Section ─────────────────────────────────────────── */
const Hero = () => {
  const titleRef = useRef()
  const subtitleRef = useRef()
  const btnRef = useRef()

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2.6 })
    tl.fromTo(titleRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
    tl.fromTo(subtitleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    tl.fromTo(btnRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4')
  }, [])

  return (
    <section
      id="hero"
      data-section="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #12121A 60%, #1C1C28 100%)' }}
    >
      {/* Asanoha background pattern */}
      <div className="absolute inset-0 pattern-asanoha opacity-30 pointer-events-none" />

      {/* 3D Canvas right side */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[55%] opacity-90">
        <HeroScene />
      </div>

      {/* Gradient overlay left */}
      <div
        className="absolute inset-y-0 left-0 w-[60%] pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, #0A0A0F 50%, transparent 100%)',
        }}
      />

      {/* Text content */}
      <div className="relative z-10 container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        <div className="max-w-2xl">
          {/* Japanese subtitle */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.6, duration: 0.6 }}
            className="flex items-center gap-4 mb-4"
          >
            <div style={{ width: 40, height: 1, background: '#D4A017' }} />
            <span
              style={{
                fontFamily: 'Noto Serif JP, serif',
                fontSize: 13,
                color: '#D4A017',
                letterSpacing: '0.4em',
              }}
            >
              鬼滅の刃 ✦ 開発者ポートフォリオ
            </span>
          </motion.div>

          {/* Main title */}
          <div ref={titleRef} style={{ opacity: 0 }}>
            <h1
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                background: 'linear-gradient(135deg, #F5F0E8 0%, #F5C842 40%, #8B0000 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0.5rem',
              }}
            >
              CREATIVE
            </h1>
            <h1
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                background: 'linear-gradient(135deg, #C41E3A 0%, #D4A017 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '1rem',
              }}
            >
              DEVELOPER
            </h1>
            <div
              style={{
                fontFamily: 'Noto Serif JP, serif',
                fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                color: '#C8C0B0',
                letterSpacing: '0.05em',
                marginBottom: '0.5rem',
              }}
            >
              ファイター & デベロッパー
            </div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 3.2, duration: 0.8, ease: 'easeOut' }}
            style={{
              height: 1,
              width: 280,
              background: 'linear-gradient(90deg, #8B0000, #D4A017, transparent)',
              marginBottom: '1.5rem',
              transformOrigin: 'left',
            }}
          />

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            style={{
              opacity: 0,
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
              color: '#C8C0B0',
              lineHeight: 1.8,
              maxWidth: 480,
              marginBottom: '2.5rem',
            }}
          >
            Weaving code and creativity like a Nichirin blade — precise, powerful, and forged with passion.
            Full-stack developer & creative technologist driven by art and innovation.
          </p>

          {/* Buttons */}
          <div ref={btnRef} style={{ opacity: 0, display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="#projects"
              className="btn-primary"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              <span>⚔️ View Projects</span>
            </a>
            <a
              href="#contact"
              className="btn-outline"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              <span>📩 Contact Me</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
      >
        <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: 10, color: '#8B0000', letterSpacing: '0.3em' }}>
          SCROLL
        </span>
        <motion.div
          style={{ width: 1, height: 50, background: 'linear-gradient(180deg, #D4A017, transparent)' }}
          animate={{ scaleY: [1, 0, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}

export default Hero
