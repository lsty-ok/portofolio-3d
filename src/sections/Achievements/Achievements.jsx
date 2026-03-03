import { useRef } from 'react'
import { motion } from 'framer-motion'

const achievements = [
  { icon: '🏆', title: '1st Place – National UI/UX Hackathon 2023', desc: 'Among 200+ teams, won best design for an AI-powered mental health companion app.', year: '2023', type: 'award' },
  { icon: '⭐', title: 'Google Developer Expert Nominee', desc: 'Nominated for contributions to the Indonesian web dev community and open-source projects.', year: '2023', type: 'honor' },
  { icon: '🎯', title: 'Featured on Awwwards SOTD', desc: 'Portfolio featured as Site of the Day for innovative use of Three.js and anime aesthetics.', year: '2024', type: 'feature' },
  { icon: '🔥', title: '10K+ GitHub Stars', desc: 'Three.js animation starter kit reached 10K stars, adopted by studios worldwide.', year: '2024', type: 'open-source' },
]

const certifications = [
  { title: 'Google UX Design Professional Certificate', issuer: 'Google / Coursera', year: '2023', color: '#4285F4' },
  { title: 'Meta Front-End Developer Certificate', issuer: 'Meta / Coursera', year: '2023', color: '#0866FF' },
  { title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', year: '2024', color: '#FF9900' },
  { title: 'Certified Scrum Master (CSM)', issuer: 'Scrum Alliance', year: '2023', color: '#009CDE' },
  { title: 'TensorFlow Developer Certificate', issuer: 'Google Brain', year: '2024', color: '#FF6F00' },
  { title: 'Adobe Certified Expert – Illustrator', issuer: 'Adobe', year: '2022', color: '#FF9A00' },
]

const typeColors = {
  award: '#D4A017',
  honor: '#2E7DC0',
  feature: '#FFB7C5',
  'open-source': '#8B0000',
}

const Achievements = () => {
  return (
    <section
      id="achievements"
      data-section="achievements"
      style={{
        padding: 'clamp(5rem,8vw,8rem) 0',
        background: 'linear-gradient(180deg, #12121A 0%, #0A0A0F 100%)',
        position: 'relative',
      }}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='52'%3E%3Cpath d='M15 2 L28 9 L28 23 L15 30 L2 23 L2 9 Z' fill='none' stroke='rgba(212,160,23,0.3)' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle mb-3">— 実績と認定 —</p>
          <h2 className="section-title">Achievements & Certifications</h2>
          <div className="ornament-divider mt-4 mx-auto" style={{ maxWidth: 260 }}>
            <span>🏆</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Achievements */}
          <div>
            <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: 18, color: '#D4A017', marginBottom: '2rem' }}>
              ⚔️ Honors & Milestones
            </h3>
            <div className="space-y-4">
              {achievements.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  whileHover={{ x: 6, boxShadow: `0 0 20px ${typeColors[item.type]}40` }}
                  className="glass-card p-5 flex gap-4"
                  style={{ borderColor: `${typeColors[item.type]}30`, cursor: 'none' }}
                >
                  <div
                    style={{
                      fontSize: 28,
                      minWidth: 48, height: 48,
                      borderRadius: '50%',
                      background: `${typeColors[item.type]}20`,
                      border: `1px solid ${typeColors[item.type]}40`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Cinzel, serif', fontSize: 13, fontWeight: 700, color: '#F5F0E8', marginBottom: 4 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12, color: '#C8C0B0', lineHeight: 1.6, marginBottom: 6 }}>
                      {item.desc}
                    </div>
                    <span
                      style={{
                        fontSize: 10, padding: '0.2rem 0.6rem', borderRadius: 999,
                        background: `${typeColors[item.type]}20`, color: typeColors[item.type],
                        fontFamily: 'Cinzel, serif',
                      }}
                    >
                      {item.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: 18, color: '#D4A017', marginBottom: '2rem' }}>
              📜 Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                  whileHover={{ scale: 1.04, boxShadow: `0 0 20px ${cert.color}40` }}
                  style={{
                    padding: '1.25rem',
                    borderRadius: 12,
                    background: 'rgba(28,28,40,0.6)',
                    border: `1px solid ${cert.color}30`,
                    backdropFilter: 'blur(12px)',
                    cursor: 'none',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Circular badge background */}
                  <div
                    style={{
                      position: 'absolute', top: -20, right: -20,
                      width: 80, height: 80, borderRadius: '50%',
                      background: `${cert.color}15`,
                      border: `1px solid ${cert.color}30`,
                    }}
                  />

                  <div
                    style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: `${cert.color}25`,
                      border: `2px solid ${cert.color}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 14, marginBottom: 10,
                    }}
                  >
                    📋
                  </div>
                  <div style={{ fontFamily: 'Cinzel, serif', fontSize: 12, fontWeight: 700, color: '#F5F0E8', marginBottom: 4, lineHeight: 1.4 }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: 11, color: cert.color, marginBottom: 2 }}>
                    {cert.issuer}
                  </div>
                  <div style={{ fontSize: 10, color: '#C8C0B0' }}>
                    {cert.year}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements
