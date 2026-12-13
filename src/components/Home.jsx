import projekt1Img from '../assets/images/projekt1.png'
import TechStack from './TechStack'

const MAIN_TECHNOLOGIES = [
  'HTML5 & CSS3',
  'JavaScript',
  'TypeScript',
  'React / Next.js',
  'Tailwind CSS',
  'C / C++',
  'Python',
  'SQL & Firebase',
  'Git',
]

const FEATURED_PROJECT_TECH = ['Next.js', 'React', 'Firebase']

function Home({ onNavigate }) {
  const handleInternalLink = (event, view) => {
    event.preventDefault()
    onNavigate(view)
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
              Skupiam się na czystym kodzie, wydajności i praktycznych
              rozwiązaniach. Poza programowaniem interesuję się sprzętem
              komputerowym, drukiem 3D i nowoczesnymi technologiami.
            </p>
            <div className="card-actions">
              <a
                href="#about"
                className="btn btn-primary"
                onClick={(e) => handleInternalLink(e, 'about')}
              >
                Poznaj mnie bliżej &rarr;
              </a>
            </div>
          </div>

          <TechStack technologies={MAIN_TECHNOLOGIES} />
        </div>
      </section>

      <section id="wyrozniony-projekt" className="bento-section">
        <div className="section-header">
          <h2>Ostatni projekt</h2>
        </div>

        <div className="bento-card featured-project">
          <div className="project-image">
            <img
              src={projekt1Img}
              alt="Zrzut ekranu aplikacji treningowej"
            />
          </div>
          <div className="project-info">
            <span className="badge">Aplikacja Webowa</span>
            <h3>Aplikacja do śledzenia treningów</h3>
            <p>
              Autorski system pozwalający na zapisywanie postępów w treningu
              siłowym i kalistenice, dostosowany do potrzeb użytkowników, którzy
              chcą zwiększać swoje możliwości fizyczne. Umożliwia monitorowanie
              objętości treningowej oraz analizę wyników w czasie rzeczywistym.
              Projekt został postawiony na domenie{' '}
              <a
                href="https://bicepslog.pl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                bicepslog.pl
              </a>
              .
            </p>
            <div className="skills-pills">
              {FEATURED_PROJECT_TECH.map((tech) => (
                <span key={tech} className="pill">
                  {tech}
                </span>
              ))}
            </div>
            <div className="card-actions">
              <a
                href="https://bicepslog.pl/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Zobacz projekt na żywo &rarr;
              </a>
            </div>
          </div>
        </div>

        <div className="center-action">
          <a
            href="#projects"
            className="btn btn-outline"
            onClick={(e) => handleInternalLink(e, 'projects')}
          >
            Więcej moich projektów &rarr;
          </a>
        </div>
      </section>

      <section id="kontakt" className="bento-section">
        <div className="bento-card contact-box">
          <div className="contact-info">
            <h2>Napisz do mnie</h2>
            <p>
              Masz pytanie dotyczące moich projektów, chcesz nawiązać
              współpracę lub po prostu porozmawiać o technologii? Napisz do mnie
              na adres email lub bezpośrednio na GitHubie.
            </p>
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

export default Home
