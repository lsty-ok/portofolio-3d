import { useEffect, useRef, useState } from 'react'

const CustomCursor = () => {
  const cursorRef = useRef(null)
  const trailRef = useRef(null)
  const [section, setSection] = useState('default')
  const pos = useRef({ x: 0, y: 0 })
  const trailPos = useRef({ x: 0, y: 0 })
  const frameRef = useRef(null)

  const cursorColors = {
    default: '#D4A017',
    hero: '#F5C842',
    skills: '#2E7DC0',
    projects: '#C41E3A',
    contact: '#FFB7C5',
  }

  useEffect(() => {
    const moveCursor = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', moveCursor)

    const animate = () => {
      trailPos.current.x += (pos.current.x - trailPos.current.x) * 0.12
      trailPos.current.y += (pos.current.y - trailPos.current.y) * 0.12

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x - 6}px, ${pos.current.y - 6}px)`
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trailPos.current.x - 20}px, ${trailPos.current.y - 20}px)`
      }
      frameRef.current = requestAnimationFrame(animate)
    }
    frameRef.current = requestAnimationFrame(animate)

    // Detect section for aura color change
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-section]')
      sections.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setSection(el.dataset.section || 'default')
        }
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frameRef.current)
    }
  }, [])

  const color = cursorColors[section] || cursorColors.default

  return (
    <>
      {/* Main dot cursor */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: color,
          pointerEvents: 'none',
          zIndex: 99999,
          boxShadow: `0 0 10px ${color}, 0 0 20px ${color}80`,
          transition: 'background 0.3s, box-shadow 0.3s',
          willChange: 'transform',
        }}
      />
      {/* Trail aura ring */}
      <div
        ref={trailRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: `1.5px solid ${color}80`,
          pointerEvents: 'none',
          zIndex: 99998,
          boxShadow: `0 0 15px ${color}40`,
          transition: 'border-color 0.3s, box-shadow 0.3s',
          willChange: 'transform',
        }}
      />
    </>
  )
}

export default CustomCursor
