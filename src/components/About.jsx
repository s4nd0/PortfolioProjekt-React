function About() {
  return (
    <>
      <section className="page-intro">
        <h2>O mnie</h2>
      </section>

      <section
        className="bento-section projects-pair-grid"
        aria-label="Informacje o studiach i umiejętnościach"
      >
        <div className="bento-card vertical-card">
          <div className="project-info">
            <h3>Gdzie studiuję</h3>
            <p>
              Jestem studentem 3 roku informatyki na Politechnice Lubelskiej,
              gdzie rozwijam swoje umiejętności z zakresu programowania i
              technologii informacyjnych.
            </p>
          </div>
        </div>

        <div className="bento-card vertical-card">
          <div className="project-info">
            <h3>Moje umiejętności</h3>
            <p>
              Pracuję nad różnymi projektami, w tym aplikacjami webowymi i
              stronami internetowymi. Moje zainteresowania obejmują zarówno
              programowanie, jak i design. Poza tworzeniem aplikacji, zajmuję
              się tworzeniem i projektowaniem modeli 3D na drukarce Bambu Lab.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
