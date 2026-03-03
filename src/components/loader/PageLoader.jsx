import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PageLoader = ({ onComplete }) => {
  const [phase, setPhase] = useState(0) // 0=logo, 1=slash, 2=done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1200)
    const t2 = setTimeout(() => setPhase(2), 2000)
    const t3 = setTimeout(() => onComplete?.(), 2400)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase < 2 && (
        <motion.div
          className="fixed inset-0 z-[999999] flex items-center justify-center overflow-hidden"
          style={{ background: '#0A0A0F' }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
        >
          {/* Top half */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 z-10"
            style={{ background: '#0A0A0F' }}
            animate={phase === 1 ? { y: '-100%' } : {}}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
          {/* Bottom half */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 z-10"
            style={{ background: '#0A0A0F' }}
            animate={phase === 1 ? { y: '100%' } : {}}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Central logo */}
          <motion.div
            className="relative z-20 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'backOut' }}
          >
            {/* Japanese kanji circle */}
            <motion.div
              className="relative mx-auto mb-4"
              style={{ width: 120, height: 120 }}
            >
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <circle
                  cx="60" cy="60" r="55"
                  fill="none"
                  stroke="#D4A017"
                  strokeWidth="1.5"
                  strokeDasharray="345"
                  strokeDashoffset="345"
                  style={{
                    animation: 'drawCircle 1s ease forwards',
                  }}
                />
                <text
                  x="60" y="52"
                  textAnchor="middle"
                  fill="#D4A017"
                  fontSize="18"
                  fontFamily="Noto Serif JP, serif"
                  fontWeight="700"
                >
                  鬼
                </text>
                <text
                  x="60" y="80"
                  textAnchor="middle"
                  fill="#8B0000"
                  fontSize="18"
                  fontFamily="Noto Serif JP, serif"
                  fontWeight="700"
                >
                  滅
                </text>
              </svg>
              <style>{`
                @keyframes drawCircle {
                  to { stroke-dashoffset: 0; }
                }
              `}</style>
            </motion.div>

            <motion.p
              className="text-xs tracking-[0.4em] uppercase"
              style={{ color: '#C8C0B0', fontFamily: 'Cinzel, serif' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Loading Portfolio
            </motion.p>

            {/* Slash line */}
            <AnimatePresence>
              {phase === 1 && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    style={{
                      position: 'absolute',
                      width: '200vw',
                      height: 2,
                      background: 'linear-gradient(90deg, transparent, #D4A017, #8B0000, transparent)',
                      boxShadow: '0 0 20px #D4A017, 0 0 40px #8B000080',
                      rotate: '-8deg',
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PageLoader
