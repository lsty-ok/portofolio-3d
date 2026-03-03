import { useState, Suspense } from 'react'
import './index.css'
import './tailwind.css'
import CustomCursor from './components/cursor/CustomCursor'
import PageLoader from './components/loader/PageLoader'
import Navbar from './components/nav/Navbar'
import KimetsuParticles from './components/particles/KimetsuParticles'
import Hero from './sections/Hero/Hero'
import Profile from './sections/Profile/Profile'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import Achievements from './sections/Achievements/Achievements'
import TechStack from './sections/TechStack/TechStack'
import Contact from './sections/Contact/Contact'

function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {/* Page Loader */}
      <PageLoader onComplete={() => setLoaded(true)} />

      {/* Custom Cursor (desktop only) */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* Floating particle background */}
      <KimetsuParticles />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Suspense fallback={null}>
          <Hero />
        </Suspense>
        <Profile />
        <Skills />
        <Projects />
        <Achievements />
        <Suspense fallback={null}>
          <TechStack />
        </Suspense>
        <Contact />
      </main>
    </>
  )
}

export default App
