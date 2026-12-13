import { useEffect, useState } from 'react'

function Navbar({ activeView, onNavigate, onContactClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() =>
    localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const handleNavClick = (event, view) => {
    event.preventDefault()
    onNavigate(view)
    setIsMenuOpen(false)
  }

  const handleContactLinkClick = (event) => {
    event.preventDefault()
    onContactClick()
    setIsMenuOpen(false)
  }

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev)
  }

  return (
    <header className="main-header">
      <h1 className="logo">
        <a
          href="#home"
          aria-label="Przejdź do strony głównej"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          Portfolio
        </a>
      </h1>

      <nav
        className={`nav-links${isMenuOpen ? ' active' : ''}`}
        id="nav-links"
        aria-label="Główna nawigacja"
      >
        <a
          href="#home"
          className={activeView === 'home' ? 'active' : undefined}
          aria-current={activeView === 'home' ? 'page' : undefined}
          onClick={(e) => handleNavClick(e, 'home')}
        >
          Strona główna
        </a>
        <a
          href="#about"
          className={activeView === 'about' ? 'active' : undefined}
          aria-current={activeView === 'about' ? 'page' : undefined}
          onClick={(e) => handleNavClick(e, 'about')}
        >
          O mnie
        </a>
        <a
          href="#projects"
          className={activeView === 'projects' ? 'active' : undefined}
          aria-current={activeView === 'projects' ? 'page' : undefined}
          onClick={(e) => handleNavClick(e, 'projects')}
        >
          Projekty
        </a>
        <a href="#kontakt" onClick={handleContactLinkClick}>
          Kontakt
        </a>
      </nav>

      <div className="header-actions">
        <button
          id="theme-toggle"
          type="button"
          className="theme-toggle"
          aria-label="Zmień motyw kolorystyczny"
          aria-pressed={theme === 'dark'}
          onClick={handleThemeToggle}
        >
          <i
            id="theme-icon"
            className={theme === 'dark' ? 'fa-regular fa-moon' : 'fa-regular fa-sun'}
            aria-hidden="true"
          ></i>
        </button>

        <button
          id="hamburger-btn"
          type="button"
          className="hamburger-btn"
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          aria-controls="nav-links"
          onClick={handleMenuToggle}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
