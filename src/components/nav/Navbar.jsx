import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { id: 'hero', label: 'Home', jp: 'ホーム' },
  { id: 'profile', label: 'Profile', jp: 'プロフィール' },
  { id: 'skills', label: 'Skills', jp: 'スキル' },
  { id: 'projects', label: 'Projects', jp: 'プロジェクト' },
  { id: 'achievements', label: 'Achievements', jp: '実績' },
  { id: 'techstack', label: 'Tech Stack', jp: '技術' },
  { id: 'contact', label: 'Contact', jp: '連絡' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = document.querySelectorAll('[data-section]')
      sections.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(el.dataset.section)
        }
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(10,10,15,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,160,23,0.15)' : 'none',
        }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between" style={{ maxWidth: '1200px' }}>
          {/* Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-3 group"
            style={{ cursor: 'none' }}
          >
            <div
              className="relative flex items-center justify-center"
              style={{
                width: 44, height: 44,
                border: '1.5px solid rgba(212,160,23,0.6)',
                borderRadius: '50%',
                transition: 'all 0.3s',
              }}
            >
              <span style={{ fontFamily: 'Noto Serif JP, serif', color: '#D4A017', fontSize: 18, fontWeight: 700 }}>
                滅
              </span>
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ boxShadow: '0 0 15px rgba(212,160,23,0.6)' }}
              />
            </div>
            <div className="hidden sm:block">
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: 14, fontWeight: 700, color: '#F5F0E8', letterSpacing: '0.1em' }}>
                SLAYER
              </div>
              <div style={{ fontFamily: 'Noto Serif JP, serif', fontSize: 10, color: '#D4A017', letterSpacing: '0.2em' }}>
                DEV PORTFOLIO
              </div>
            </div>
          </button>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="group relative flex flex-col items-center gap-0.5"
                  style={{ cursor: 'none', background: 'none', border: 'none' }}
                >
                  <span
                    style={{
                      fontFamily: 'Cinzel, serif',
                      fontSize: 11,
                      letterSpacing: '0.15em',
                      fontWeight: active === link.id ? 600 : 400,
                      color: active === link.id ? '#D4A017' : '#C8C0B0',
                      transition: 'color 0.3s',
                    }}
                    className="group-hover:text-yellow-400"
                  >
                    {link.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'Noto Serif JP, serif',
                      fontSize: 8,
                      color: active === link.id ? '#8B0000' : 'transparent',
                      transition: 'color 0.3s',
                    }}
                    className="group-hover:!text-red-900"
                  >
                    {link.jp}
                  </span>
                  {/* Active underline */}
                  <motion.div
                    style={{
                      height: 1,
                      background: 'linear-gradient(90deg, #8B0000, #D4A017)',
                      bottom: -4,
                      left: 0, right: 0,
                      position: 'absolute',
                    }}
                    animate={{ scaleX: active === link.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ cursor: 'none', background: 'none', border: 'none' }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                style={{ width: 24, height: 1.5, background: '#D4A017', borderRadius: 2 }}
                animate={{
                  rotate: menuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                  y: menuOpen ? (i === 0 ? 6.5 : i === 2 ? -6.5 : 0) : 0,
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
                transition={{ duration: 0.3 }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0"
              style={{ background: 'rgba(10,10,15,0.8)' }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-72 flex flex-col justify-center px-8"
              style={{
                background: 'rgba(28,28,40,0.97)',
                borderLeft: '1px solid rgba(212,160,23,0.2)',
              }}
              initial={{ x: 288 }}
              animate={{ x: 0 }}
              exit={{ x: 288 }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            >
              {/* Seigaiha pattern overlay */}
              <div className="absolute inset-0 opacity-5 pattern-seigaiha" />

              <nav className="relative z-10 flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="text-left group"
                    style={{ cursor: 'none', background: 'none', border: 'none' }}
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div
                      style={{
                        fontFamily: 'Cinzel, serif',
                        fontSize: 16,
                        fontWeight: 600,
                        color: active === link.id ? '#D4A017' : '#F5F0E8',
                        letterSpacing: '0.1em',
                      }}
                      className="group-hover:text-yellow-400 transition-colors"
                    >
                      {link.label}
                    </div>
                    <div style={{ fontFamily: 'Noto Serif JP, serif', fontSize: 11, color: '#8B0000' }}>
                      {link.jp}
                    </div>
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
