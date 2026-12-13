import { useEffect, useRef, useState } from 'react'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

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
      return (
        <>
          <section className="page-intro">
            <h2>O mnie</h2>
          </section>
          <section
            className="bento-section projects-pair-grid"
            aria-label="Informacje o mnie"
          >
            <div className="bento-card vertical-card">
              <div className="project-info">
                <h3>Widok O mnie</h3>
                <p>Sekcja przygotowana do przeniesienia treści ze starej strony.</p>
              </div>
            </div>
          </section>
        </>
      )
    }

    if (activeView === 'projects') {
      return (
        <>
          <section className="page-intro">
            <h2>Wybrane projekty</h2>
          </section>
          <section className="bento-section" aria-label="Lista projektów">
            <div className="bento-card">
              <div className="project-info">
                <h3>Widok Projekty</h3>
                <p>Sekcja przygotowana do przeniesienia kart projektów.</p>
              </div>
            </div>
          </section>
        </>
      )
    }

    return (
      <>
        <section id="o-mnie-zajawka" className="bento-section">
          <div className="bento-grid-hero">
            <div className="bento-card hero-intro">
              <h2>
                Cześć, jestem Piotr. Tworzę nowoczesne aplikacje webowe i strony
                internetowe.
              </h2>
              <p>
                Strona główna przygotowana w układzie Bento Grid z przełączaniem
                widoków opartym o stan React.
              </p>
            </div>
            <div className="bento-card hero-skills">
              <h3>Główne technologie</h3>
              <div className="skills-pills">
                <span className="pill">React</span>
                <span className="pill">JavaScript</span>
                <span className="pill">CSS3</span>
              </div>
            </div>
          </div>
        </section>

        <section id="kontakt" className="bento-section">
          <div className="bento-card contact-box">
            <div className="contact-info">
              <h2>Napisz do mnie</h2>
              <p>Sekcja kontaktowa dostępna bezpośrednio z nawigacji.</p>
            </div>
            <div className="contact-info">
              <div className="contact-links">
                <a
                  href="mailto:piotr.piasko09@gmail.com"
                  className="contact-link"
                >
                  <i className="fa-solid fa-envelope" aria-hidden="true"></i>{' '}
                  piotr.piasko09@gmail.com
                </a>
                <a
                  href="https://github.com/s4nd0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <i className="fa-brands fa-github" aria-hidden="true"></i>{' '}
                  github.com/s4nd0
                </a>
              </div>
            </div>
          </div>
        </section>
      </>
    )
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
