import { useCallback, useMemo } from 'react'
import Particles from "@tsparticles/react"
import { loadSlim } from "tsparticles-slim"

const KimetsuParticles = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  const options = useMemo(() => ({
    background: { color: 'transparent' },
    fpsLimit: 60,
    interactivity: {
      events: { onHover: { enable: true, mode: 'repulse' } },
      modes: { repulse: { distance: 80 } },
    },
    particles: {
      color: { value: ['#FFB7C5', '#D4A017', '#C41E3A', '#F5C842'] },
      move: {
        direction: 'none',
        enable: true,
        outModes: 'out',
        random: true,
        speed: 0.6,
        straight: false,
      },
      number: { density: { enable: true, area: 1200 }, value: 50 },
      opacity: { value: { min: 0.1, max: 0.5 } },
      shape: { type: 'circle' },
      size: { value: { min: 1, max: 4 } },
    },
    detectRetina: true,
  }), [])

  return (
    <Particles
      id="kimetsu-particles"
      init={particlesInit}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
      options={options}
    />
  )
}

export default KimetsuParticles
