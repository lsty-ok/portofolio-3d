import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const categories = [
  { id: 'creative', label: '🎨 Creative', jp: 'クリエイティブ' },
  { id: 'it', label: '💻 IT / Developer', jp: ' 開発者' },
  { id: 'education', label: '📚 Education / Research', jp: '教育・研究' },
  { id: 'business', label: '📊 Business / Marketing', jp: 'ビジネス' },
]

const projects = {
  creative: [
    {
      title: 'Demon Slayer Fan Art NFT Collection',
      desc: 'A 50-piece digital art collection inspired by Kimetsu no Yaiba, minted on OpenSea.',
      tags: ['Adobe CC', 'Procreate', 'Blockchain'],
      link: '#', live: '#',
      accent: '#D4A017',
    },
    {
      title: 'Cinematic Brand Identity – Tengen Agency',
      desc: 'Full visual identity system including logo, color palette, typography, and motion guideline for a talent agency.',
      tags: ['Figma', 'After Effects', 'Branding'],
      link: '#', live: '#',
      accent: '#FFB7C5',
    },
    {
      title: 'Anime Motion Reel 2024',
      desc: 'A 60-second motion reel combining 3D renders, typography animation, and sound design.',
      tags: ['Blender', 'After Effects', 'DaVinci'],
      link: '#', live: '#',
      accent: '#C41E3A',
    },
  ],
  it: [
    {
      title: '3D Portfolio Template (This Site)',
      desc: 'Anime-themed interactive portfolio built with React, Three.js R3F, GSAP, and Framer Motion.',
      tags: ['React', 'Three.js', 'GSAP', 'Vite'],
      link: '#', live: '#',
      accent: '#2E7DC0',
    },
    {
      title: 'E-Commerce Dashboard',
      desc: 'Real-time analytics dashboard with Next.js, Prisma ORM, and PostgreSQL for a local fashion brand.',
      tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Tailwind'],
      link: '#', live: '#',
      accent: '#D4A017',
    },
    {
      title: 'AI Image Classifier App',
      desc: 'Web app using TensorFlow.js to classify anime character styles in real-time via webcam.',
      tags: ['TensorFlow.js', 'React', 'Python', 'FastAPI'],
      link: '#', live: '#',
      accent: '#A8C8E8',
    },
  ],
  education: [
    {
      title: 'Interactive Japanese Kanji Learning App',
      desc: 'Gamified kanji learning app with spaced-repetition algorithm and stroke-order animations.',
      tags: ['React Native', 'SQLite', 'Canvas API'],
      link: '#', live: '#',
      accent: '#D4A017',
    },
    {
      title: 'Research: UX Patterns in Anime-Styled Interfaces',
      desc: 'Published paper exploring how anime visual language improves user engagement in web interfaces.',
      tags: ['Research', 'UX', 'Psychology', 'HCI'],
      link: '#', live: '#',
      accent: '#FFB7C5',
    },
  ],
  business: [
    {
      title: 'Social Media Automation Tool – SakuraPoster',
      desc: 'SaaS tool for scheduling and auto-posting to IG, TikTok, and Twitter with AI caption generation.',
      tags: ['Next.js', 'Puppeteer', 'OpenAI API', 'Railway'],
      link: '#', live: '#',
      accent: '#2E7DC0',
    },
    {
      title: 'Influencer Campaign Analytics Dashboard',
      desc: 'Data visualization platform for tracking 50+ influencer KPIs across multi-platform campaigns.',
      tags: ['React', 'D3.js', 'Google Sheets API', 'Tailwind'],
      link: '#', live: '#',
      accent: '#D4A017',
    },
  ],
}

const slashVariants = {
  initial: { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
  animate: { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } },
  exit: { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)', transition: { duration: 0.3, ease: [0.76, 0, 0.24, 1] } },
}

const Projects = () => {
  const [active, setActive] = useState('creative')
  const [hoveredCard, setHoveredCard] = useState(null)

  return (
    <section
      id="projects"
      data-section="projects"
      style={{
        padding: 'clamp(5rem,8vw,8rem) 0',
        background: 'linear-gradient(180deg, #0A0A0F 0%, #12121A 100%)',
        position: 'relative',
      }}
    >
      {/* Asanoha overlay */}
      <div className="absolute inset-0 pattern-asanoha opacity-20 pointer-events-none" />

      <div className="container mx-auto px-6" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle mb-3">— 作業実績 —</p>
          <h2 className="section-title">Projects</h2>
          <div className="ornament-divider mt-4 mx-auto" style={{ maxWidth: 260 }}>
            <span>🗡️</span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              style={{
                cursor: 'none',
                padding: '0.6rem 1.4rem',
                borderRadius: 8,
                border: active === cat.id
                  ? '1px solid #D4A017'
                  : '1px solid rgba(212,160,23,0.2)',
                background: active === cat.id
                  ? 'rgba(212,160,23,0.15)'
                  : 'transparent',
                color: active === cat.id ? '#D4A017' : '#C8C0B0',
                fontFamily: 'Cinzel, serif',
                fontSize: 12,
                letterSpacing: '0.08em',
                transition: 'all 0.3s',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {cat.label}
              {active === cat.id && (
                <motion.div
                  layoutId="tab-indicator"
                  style={{
                    position: 'absolute', inset: 0,
                    background: 'rgba(212,160,23,0.08)',
                    zIndex: -1,
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Project Cards with slash transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={slashVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(projects[active] || []).map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                onHoverStart={() => setHoveredCard(i)}
                onHoverEnd={() => setHoveredCard(null)}
                className="glass-card p-6 group relative overflow-hidden"
                style={{ cursor: 'none' }}
              >
                {/* Slash accent on hover */}
                <motion.div
                  style={{
                    position: 'absolute',
                    top: -20, left: -20,
                    width: 3,
                    height: 140,
                    background: `linear-gradient(180deg, transparent, ${project.accent}, transparent)`,
                    transform: 'rotate(-20deg)',
                    opacity: 0,
                  }}
                  animate={{ opacity: hoveredCard === i ? 1 : 0, x: hoveredCard === i ? 20 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Accent top bar */}
                <div
                  style={{
                    height: 2,
                    background: `linear-gradient(90deg, ${project.accent}, transparent)`,
                    marginBottom: 16,
                    borderRadius: 1,
                  }}
                />

                <h3
                  style={{
                    fontFamily: 'Cinzel, serif',
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#F5F0E8',
                    marginBottom: 10,
                    lineHeight: 1.4,
                  }}
                >
                  {project.title}
                </h3>
                <p style={{ fontSize: 13, color: '#C8C0B0', lineHeight: 1.7, marginBottom: 14 }}>
                  {project.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: 10,
                        padding: '0.25rem 0.6rem',
                        borderRadius: 999,
                        background: `${project.accent}20`,
                        border: `1px solid ${project.accent}40`,
                        color: project.accent,
                        fontFamily: 'Cinzel, serif',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a href={project.link}
                    style={{ fontSize: 12, color: project.accent, fontFamily: 'Cinzel, serif', textDecoration: 'none', cursor: 'none' }}
                  >
                    GitHub →
                  </a>
                  <a href={project.live}
                    style={{ fontSize: 12, color: '#C8C0B0', fontFamily: 'Cinzel, serif', textDecoration: 'none', cursor: 'none' }}
                  >
                    Live Demo →
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Projects
