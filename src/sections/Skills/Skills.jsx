import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const mainSkills = [
  { name: 'React.js', icon: '⚛️', level: 92, type: 'water' },
  { name: 'Next.js', icon: '▲', level: 85, type: 'water' },
  { name: 'Three.js', icon: '🔮', level: 80, type: 'ember' },
  { name: 'UI/UX Design', icon: '🎨', level: 88, type: 'sakura' },
  { name: 'Node.js', icon: '🌿', level: 82, type: 'water' },
  { name: 'GSAP', icon: '✨', level: 85, type: 'ember' },
  { name: 'Figma', icon: '🖊️', level: 90, type: 'sakura' },
  { name: 'TypeScript', icon: '📘', level: 78, type: 'water' },
  { name: 'Python', icon: '🐍', level: 75, type: 'water' },
  { name: 'Blender/3D', icon: '🧊', level: 70, type: 'ember' },
  { name: 'Branding', icon: '💎', level: 85, type: 'sakura' },
  { name: 'Video Edit', icon: '🎬', level: 80, type: 'sakura' },
]

const crossSkills = [
  'Design Thinking', 'Agile/Scrum', 'SEO Optimization', 'Copywriting',
  'Content Strategy', 'Digital Marketing', 'AR/VR Prototyping', 'Data Viz',
  'Photography', 'Motion Design', 'Game Design', 'Sound Design',
]

const typeColors = {
  water: { bg: 'rgba(30,77,123,0.2)', border: 'rgba(46,125,192,0.4)', glow: '#2E7DC0', text: '#A8C8E8' },
  ember: { bg: 'rgba(212,160,23,0.15)', border: 'rgba(212,160,23,0.4)', glow: '#D4A017', text: '#F5C842' },
  sakura: { bg: 'rgba(255,183,197,0.1)', border: 'rgba(255,183,197,0.3)', glow: '#FFB7C5', text: '#FFB7C5' },
}

const SkillCard = ({ skill, i }) => {
  const colors = typeColors[skill.type]
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.07, duration: 0.5 }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 20px ${colors.glow}60, 0 0 40px ${colors.glow}30`,
        borderColor: colors.glow,
      }}
      style={{
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: '1.25rem',
        cursor: 'none',
        transition: 'all 0.3s',
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 8 }}>{skill.icon}</div>
      <div style={{ fontFamily: 'Cinzel, serif', fontSize: 12, fontWeight: 600, color: '#F5F0E8', marginBottom: 8 }}>
        {skill.name}
      </div>
      {/* Level bar */}
      <div style={{ height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07 + 0.3, duration: 0.8, ease: 'easeOut' }}
          style={{ height: '100%', background: `linear-gradient(90deg, ${colors.glow}, ${colors.text})`, borderRadius: 2 }}
        />
      </div>
      <div style={{ fontSize: 10, color: colors.text, marginTop: 4, textAlign: 'right' }}>
        {skill.level}%
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const sectionRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skills-header', {
        opacity: 0, y: 40, duration: 0.8,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      data-section="skills"
      ref={sectionRef}
      style={{ padding: 'clamp(5rem,8vw,8rem) 0', background: 'linear-gradient(180deg, #1C1C28 0%, #0A0A0F 100%)', position: 'relative' }}
    >
      {/* Kikkō pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='86.6'%3E%3Cpolygon points='25,0 50,14.4 50,43.3 25,57.7 0,43.3 0,14.4' fill='none' stroke='rgba(139,0,0,0.06)' stroke-width='0.8'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="text-center mb-16 skills-header">
          <p className="section-subtitle mb-3">— スキルと専門知識 —</p>
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="ornament-divider mt-4 mx-auto" style={{ maxWidth: 260 }}>
            <span>⚔️</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-10 flex-wrap">
          {Object.entries(typeColors).map(([type, c]) => (
            <div key={type} className="flex items-center gap-2">
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: c.glow }} />
              <span style={{ fontFamily: 'Cinzel, serif', fontSize: 11, color: '#C8C0B0', letterSpacing: '0.1em' }}>
                {type === 'water' ? '水 Technical' : type === 'ember' ? '炎 Creative' : '🌸 Design'}
              </span>
            </div>
          ))}
        </div>

        {/* Main skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4 mb-16">
          {mainSkills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} i={i} />
          ))}
        </div>

        {/* Cross-discipline */}
        <div className="text-center mb-8">
          <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: 18, color: '#D4A017', marginBottom: 8 }}>
            Cross-Discipline Abilities
          </h3>
          <p style={{ fontSize: 13, color: '#C8C0B0', fontFamily: 'Noto Serif JP, serif' }}>
            リンクする能力 — Skills that cross boundaries
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {crossSkills.map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.08, boxShadow: '0 0 15px rgba(139,0,0,0.5)' }}
              style={{
                padding: '0.4rem 1.2rem',
                background: 'rgba(139,0,0,0.1)',
                border: '1px solid rgba(139,0,0,0.3)',
                borderRadius: 999,
                fontFamily: 'Inter, sans-serif',
                fontSize: 13,
                color: '#C8C0B0',
                cursor: 'none',
                transition: 'all 0.3s',
              }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
