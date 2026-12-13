import { useEffect, useRef, useState } from 'react'
import About from './components/About'
import Footer from './components/Footer'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Projects from './components/Projects'

const VIEW_TITLES = {
  home: 'Portfolio - Piotr Piasko',
  about: 'O mnie | Portfolio - Piotr Piasko',
  projects: 'Projekty | Portfolio - Piotr Piasko',
}

function App() {
  const [activeView, setActiveView] = useState('home')
  const pendingScrollTargetRef = useRef(null)

  useEffect(() => {
    document.title = VIEW_TITLES[activeView] || VIEW_TITLES.home
  }, [activeView])

  useEffect(() => {
    if (activeView === 'home' && pendingScrollTargetRef.current) {
      const targetElement = document.getElementById(pendingScrollTargetRef.current)
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' })
      }
      pendingScrollTargetRef.current = null
    }
  }, [activeView])

  const handleNavigate = (view) => {
    pendingScrollTargetRef.current = null
    setActiveView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleContactClick = () => {
    if (activeView === 'home') {
      const targetElement = document.getElementById('kontakt')
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' })
      }
      return
    }
    pendingScrollTargetRef.current = 'kontakt'
    setActiveView('home')
  }

  const renderView = () => {
    if (activeView === 'about') {
      return <About />
    }

    if (activeView === 'projects') {
      return <Projects />
    }

    return <Home onNavigate={handleNavigate} />
  }

  return (
    <>
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        onContactClick={handleContactClick}
      />
      <main className="container">{renderView()}</main>
      <Footer />
    </>
  )
}

export default App
