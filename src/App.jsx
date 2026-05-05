import { useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'

gsap.registerPlugin(ScrollTrigger)

function MainLayout() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [dark, setDark] = useState(() => {
    return localStorage.getItem('srisabarish-theme') === 'dark'
  })

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark-mode')
    } else {
      document.documentElement.classList.remove('dark-mode')
    }
    localStorage.setItem('srisabarish-theme', dark ? 'dark' : 'light')
  }, [dark])

  const handleLoadComplete = () => {
    setLoading(false)
  }

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      {loading && <Loader onComplete={handleLoadComplete} />}
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
        <Navbar dark={dark} setDark={setDark} />
        <main>
          <Routes>
            <Route path="/" element={<MainLayout />} />
          </Routes>
        </main>
      </div>
    </>
  )
}

export default App
