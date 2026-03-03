import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const education = [
  {
    year: '2018 – 2022',
    degree: 'Bachelor of Information Technology',
    institution: 'Universitas Teknologi Indonesia',
    field: 'Software Engineering',
    icon: '🎓',
  },
  {
    year: '2023',
    degree: 'UI/UX Design Certification',
    institution: 'Google Coursera',
    field: 'Human-Computer Interaction',
    icon: '✏️',
  },
  {
    year: '2023 – 2024',
    degree: 'Full-Stack Development Bootcamp',
    institution: 'Hacktiv8 Indonesia',
    field: 'MERN Stack & Cloud',
    icon: '💻',
  },
]

const Profile = () => {
  const sectionRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.profile-reveal', {
        opacity: 0,
        y: 50,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })
      gsap.from('.edu-item', {
        opacity: 0,
        x: 60,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.edu-timeline',
          start: 'top 80%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="profile"
      data-section="profile"
      ref={sectionRef}
      className="relative"
      style={{
        padding: 'clamp(5rem,8vw,8rem) 0',
        background: 'linear-gradient(180deg, #12121A 0%, #1C1C28 100%)',
      }}
    >
      {/* Seigaiha pattern */}
      <div className="absolute inset-0 pattern-seigaiha pointer-events-none" />

      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Section header */}
        <div className="text-center mb-16 profile-reveal">
          <p className="section-subtitle mb-3">— 自己紹介 —</p>
          <h2 className="section-title">Profile & Education</h2>
          <div className="ornament-divider mt-4 mx-auto" style={{ maxWidth: 260 }}>
            <span>✦</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left – Profile */}
          <div className="profile-reveal">
            {/* Avatar frame */}
            <div className="relative mb-8 flex justify-center lg:justify-start">
              <div className="relative">
                {/* Seigaiha border frame */}
                <svg
                  className="absolute -inset-3"
                  viewBox="0 0 220 220"
                  style={{ width: 220, height: 220, top: -10, left: -10 }}
                >
                  {['#D4A017', '#8B0000', '#2E7DC0'].map((c, i) => (
                    <circle
                      key={i}
                      cx="110" cy="110"
                      r={95 + i * 8}
                      fill="none"
                      stroke={c}
                      strokeWidth="0.8"
                      strokeDasharray={`${4 + i * 2} ${6 - i}`}
                      opacity={0.5 - i * 0.1}
                    />
                  ))}
                  {/* Flame markers at 4 cardinal points */}
                  {[0, 90, 180, 270].map((deg, i) => {
                    const rad = (deg * Math.PI) / 180
                    const x = 110 + 103 * Math.cos(rad - Math.PI / 2)
                    const y = 110 + 103 * Math.sin(rad - Math.PI / 2)
                    return (
                      <circle key={i} cx={x} cy={y} r="4" fill="#D4A017" opacity="0.9" />
                    )
                  })}
                </svg>

                {/* Profile image placeholder */}
                <div
                  style={{
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #1C1C28, #2D1B4E)',
                    border: '2px solid rgba(212,160,23,0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  {/* Character silhouette SVG */}
                  <svg viewBox="0 0 200 200" style={{ width: 160, height: 160 }}>
                    {/* Simplified haori silhouette */}
                    <circle cx="100" cy="65" r="30" fill="#D4A017" opacity="0.8" />
                    <path d="M60 95 Q65 80 100 90 Q135 80 140 95 L150 180 Q130 170 100 175 Q70 170 50 180 Z"
                      fill="#8B0000" opacity="0.9" />
                    <path d="M60 95 L40 200 L70 185 L80 130" fill="#C41E3A" opacity="0.7" />
                    <path d="M140 95 L160 200 L130 185 L120 130" fill="#C41E3A" opacity="0.7" />
                    {/* Haori pattern */}
                    <path d="M60 100 L80 200 L65 200 L45 100 Z" fill="rgba(212,160,23,0.3)" />
                    {/* Sword */}
                    <rect x="105" y="130" width="4" height="80" rx="2" fill="#C8C0B0" opacity="0.9" />
                    <rect x="98" y="148" width="18" height="6" rx="1" fill="#D4A017" opacity="0.9" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="glass-card p-6 profile-reveal">
              <h3
                style={{
                  fontFamily: 'Cinzel, serif',
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#F5F0E8',
                  marginBottom: 4,
                }}
              >
                Satrio Faiz Alfarizi
              </h3>
              <p style={{ fontFamily: 'Noto Serif JP, serif', fontSize: 12, color: '#D4A017', marginBottom: 16, letterSpacing: '0.2em' }}>
                クリエイティブ & デベロッパー
              </p>
              <p style={{ color: '#C8C0B0', lineHeight: 1.8, fontSize: 15 }}>
                A multidisciplinary developer and creative technologist passionate about building
                immersive digital experiences. I bridge the gap between art and engineering —
                from 3D interactive web applications to brand identities and educational platforms.
              </p>
              <div className="ornament-divider my-4">
                <span>⚔️</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Location', value: 'Surabaya, Indonesia' },
                  { label: 'Focus', value: 'Creative Tech' },
                  { label: 'Experience', value: '2+ Years' },
                  { label: 'Status', value: '🟢 Available' },
                ].map((item) => (
                  <div key={item.label}>
                    <div style={{ fontSize: 10, color: '#8B0000', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Cinzel, serif' }}>
                      {item.label}
                    </div>
                    <div style={{ color: '#F5F0E8', fontSize: 14, marginTop: 2 }}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right – Education Timeline */}
          <div className="edu-timeline">
            <h3
              className="profile-reveal"
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: 20,
                fontWeight: 700,
                color: '#D4A017',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span style={{ fontSize: 22 }}>📖</span> Academic Journey
            </h3>

            <div className="relative" style={{ paddingLeft: 32 }}>
              {/* Vertical line */}
              <div
                style={{
                  position: 'absolute',
                  left: 10,
                  top: 0,
                  bottom: 0,
                  width: 2,
                  background: 'linear-gradient(180deg, #8B0000, #D4A017, transparent)',
                }}
              />

              {education.map((edu, i) => (
                <div key={i} className="edu-item relative mb-8">
                  {/* Marker */}
                  <div
                    style={{
                      position: 'absolute',
                      left: -26,
                      top: 8,
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: '#1C1C28',
                      border: '2px solid #D4A017',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 10,
                      boxShadow: '0 0 10px rgba(212,160,23,0.4)',
                    }}
                  >
                    {edu.icon}
                  </div>

                  <div className="glass-card p-5">
                    <div
                      style={{
                        fontFamily: 'Noto Serif JP, serif',
                        fontSize: 11,
                        color: '#8B0000',
                        letterSpacing: '0.2em',
                        marginBottom: 4,
                      }}
                    >
                      {edu.year}
                    </div>
                    <div style={{ fontFamily: 'Cinzel, serif', fontSize: 15, fontWeight: 700, color: '#F5F0E8', marginBottom: 4 }}>
                      {edu.degree}
                    </div>
                    <div style={{ fontSize: 13, color: '#D4A017', marginBottom: 2 }}>
                      {edu.institution}
                    </div>
                    <div style={{ fontSize: 12, color: '#C8C0B0' }}>
                      {edu.field}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Profile
