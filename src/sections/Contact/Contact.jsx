import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

const socials = [
  { label: 'GitHub', icon: '🐙', href: 'https://github.com/lsty-ok', color: '#F5F0E8' },
  { label: 'LinkedIn', icon: '💼', href: 'https://www.linkedin.com/in/satrio-faiz-alfarizi-0a9301307/', color: '#0A66C2' },
  { label: 'Instagram', icon: '📸', href: 'https://instagram.com', color: '#E1306C' },
  { label: 'Dribbble', icon: '🏀', href: 'https://dribbble.com', color: '#EA4C89' },
]

/* ── Canvas Water Ripple Background ───────────────────────── */
const RippleCanvas = () => {
  const canvasRef = useRef()
  const ripplesRef = useRef([])

  const addRipple = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    ripplesRef.current.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 0, alpha: 0.8 })
  }

  const startRef = useRef(false)
  if (!startRef.current && typeof window !== 'undefined') {
    startRef.current = true
    setTimeout(() => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      const animate = () => {
        canvas.width = canvas.offsetWidth
        canvas.height = canvas.offsetHeight
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ripplesRef.current = ripplesRef.current.filter((r) => r.alpha > 0.02)
        ripplesRef.current.forEach((r) => {
          r.r += 2.5
          r.alpha *= 0.94
          ctx.beginPath()
          ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(46,125,192,${r.alpha})`
          ctx.lineWidth = 1.5
          ctx.stroke()
        })
        requestAnimationFrame(animate)
      }
      animate()
    }, 100)
  }

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={addRipple}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: 'none' }}
    />
  )
}

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const btnRef = useRef()

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    gsap.to(btnRef.current, {
      scale: 0.95, duration: 0.1, yoyo: true, repeat: 1,
      onComplete: () => setSent(true),
    })
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(28,28,40,0.6)',
    border: 'none',
    borderBottom: '1px solid rgba(212,160,23,0.3)',
    color: '#F5F0E8',
    fontFamily: 'Inter, sans-serif',
    fontSize: 14,
    padding: '0.75rem 0',
    outline: 'none',
    transition: 'border-color 0.3s',
    cursor: 'none',
  }

  return (
    <section
      id="contact"
      data-section="contact"
      style={{
        padding: 'clamp(5rem,8vw,8rem) 0',
        background: 'linear-gradient(180deg, #12121A 0%, #0A0A0F 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RippleCanvas />

      {/* Decorative glow blobs */}
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(139,0,0,0.08)', filter: 'blur(80px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '15%', left: '3%', width: 250, height: 250, borderRadius: '50%', background: 'rgba(30,77,123,0.1)', filter: 'blur(70px)', pointerEvents: 'none' }} />

      <div className="container mx-auto px-6 relative z-10" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle mb-3">— 連絡先 —</p>
          <h2 className="section-title">Get In Touch</h2>
          <div className="ornament-divider mt-4 mx-auto" style={{ maxWidth: 260 }}>
            <span>📩</span>
          </div>
          <p style={{ color: '#C8C0B0', fontSize: 15, marginTop: 16, maxWidth: 480, margin: '16px auto 0' }}>
            Whether it&apos;s a creative project, collaboration, or just to say こんにちは — my inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 text-center"
              >
                <div style={{ fontSize: 60, marginBottom: 16 }}>⚔️</div>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: 22, color: '#D4A017', marginBottom: 12 }}>
                  Message Delivered!
                </h3>
                <p style={{ color: '#C8C0B0', fontSize: 14 }}>
                  Your message has been sent. I&apos;ll respond swifter than a Thunderclap & Flash.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-8 flex flex-col gap-8">
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: 18, color: '#D4A017' }}>
                  Send a Message
                </h3>

                {/* Name */}
                <div>
                  <label style={{ fontSize: 10, color: '#8B0000', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'Cinzel, serif' }}>
                    Name 名前
                  </label>
                  <input
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name..."
                    required
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderBottomColor = '#D4A017')}
                    onBlur={e => (e.target.style.borderBottomColor = 'rgba(212,160,23,0.3)')}
                  />
                </div>

                {/* Email */}
                <div>
                  <label style={{ fontSize: 10, color: '#8B0000', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'Cinzel, serif' }}>
                    Email メール
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderBottomColor = '#D4A017')}
                    onBlur={e => (e.target.style.borderBottomColor = 'rgba(212,160,23,0.3)')}
                  />
                </div>

                {/* Message */}
                <div>
                  <label style={{ fontSize: 10, color: '#8B0000', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'Cinzel, serif' }}>
                    Message メッセージ
                  </label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    rows={4}
                    required
                    style={{ ...inputStyle, resize: 'none' }}
                    onFocus={e => (e.target.style.borderBottomColor = '#D4A017')}
                    onBlur={e => (e.target.style.borderBottomColor = 'rgba(212,160,23,0.3)')}
                  />
                </div>

                <button
                  ref={btnRef}
                  type="submit"
                  className="btn-primary"
                  style={{ alignSelf: 'flex-start' }}
                >
                  <span>🔥 Send Message</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center gap-8"
          >
            {/* Direct contacts */}
            <div className="glass-card p-6">
              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: 16, color: '#D4A017', marginBottom: 20 }}>
                Direct Channels
              </h3>
              {[
                { label: 'Email', value: 'faizalfarizi207@gmail.com', icon: '📧' },
                { label: 'WhatsApp', value: '+62 812-4937-4136', icon: '📱' },
                { label: 'Location', value: 'Surabaya, Indonesia 🇮🇩', icon: '📍' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4 mb-4 last:mb-0">
                  <div style={{ fontSize: 22, minWidth: 36, textAlign: 'center' }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 10, color: '#8B0000', letterSpacing: '0.2em', fontFamily: 'Cinzel, serif' }}>{item.label}</div>
                    <div style={{ fontSize: 14, color: '#F5F0E8' }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: 16, color: '#D4A017', marginBottom: 16 }}>
                Follow Me
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, boxShadow: `0 0 15px ${s.color}50` }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '0.75rem 1rem',
                      borderRadius: 10,
                      background: 'rgba(28,28,40,0.6)',
                      border: `1px solid ${s.color}30`,
                      textDecoration: 'none',
                      cursor: 'none',
                      color: '#F5F0E8',
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{s.icon}</span>
                    <span style={{ fontFamily: 'Cinzel, serif', fontSize: 12, color: s.color }}>
                      {s.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '1rem 1.5rem',
                borderRadius: 10,
                background: 'rgba(0,150,50,0.1)',
                border: '1px solid rgba(0,200,60,0.2)',
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#00C840', boxShadow: '0 0 8px #00C840' }} />
              <div>
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: 13, color: '#00C840' }}>Available for Work</div>
                <div style={{ fontSize: 11, color: '#C8C0B0', marginTop: 2 }}>Open to freelance & full-time roles</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20 pt-10" style={{ borderTop: '1px solid rgba(212,160,23,0.1)' }}>
          <p style={{ fontFamily: 'Noto Serif JP, serif', fontSize: 12, color: '#8B0000', marginBottom: 8 }}>
            全集中・常中 — Total Concentration: Constant
          </p>
          <p style={{ fontSize: 12, color: '#C8C0B0' }}>
            © 2024 · Built with ⚔️ & 💻 · Demon Slayer-inspired
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
